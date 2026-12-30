'use strict';
/*
 * Direcciones propias para cada apartado de ELEnautas (/clases/…, /gramatica/…, /infografias/…)
 *
 * seo/paginas.json se genera a partir de la propia web y contiene, para cada página,
 * su dirección, su título, su descripción y un resumen en HTML sencillo. Con eso el servidor
 * entrega a los buscadores una página distinta para cada dirección, con su título y su texto,
 * aunque no ejecuten JavaScript. Para las personas la web funciona igual: al cargar, el
 * programa de la página toma el control y la navegación ya no recarga la página.
 */
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');

const { SEO_PAGINAS: ARCHIVO } = require('../config');
let DATOS = { gen: '', pre: [], views: [], pages: [] };
let PORRUTA = new Map();   // ruta interna (tema-ia) -> página
let PORPATH = new Map();   // dirección (/clases/...) -> página

function cargar() {
  try {
    DATOS = JSON.parse(fs.readFileSync(ARCHIVO, 'utf8'));
  } catch (e) {
    console.error('No se ha podido leer seo/paginas.json: las páginas se servirán sin título propio.', e.message);
    DATOS = { gen: '', pre: [], views: [], pages: [] };
  }
  PORRUTA = new Map(DATOS.pages.map((p) => [p.r, p]));
  PORPATH = new Map(DATOS.pages.map((p) => [p.p, p]));
  return DATOS.pages.length;
}

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* misma regla que la página: ruta interna -> dirección */
function rutaAPath(h) {
  if (!h || h === 'inicio') return '/';
  const p = PORRUTA.get(h);
  if (p) return p.p;
  for (const [pre, seg] of DATOS.pre) if (h.startsWith(pre) && h.length > pre.length) return '/' + seg + '/' + encodeURIComponent(h.slice(pre.length));
  if (h === 'clase' || DATOS.views.includes(h)) return '/' + encodeURIComponent(h);
  return null;
}

/* ¿la dirección corresponde a algo que la página sabe mostrar aunque no esté en el mapa? */
function plausible(ruta) {
  let s = ruta;
  try { s = decodeURIComponent(ruta); } catch { return false; }
  const P = s.replace(/\/+$/, '').slice(1).split('/');
  if (P.length === 1) return P[0] === 'clase' || DATOS.views.includes(P[0]);
  if (P.length === 2) return DATOS.pre.some(([, seg]) => seg === P[0]) && /^[\w.-]{1,80}$/.test(P[1]);
  return false;
}

/* dirección antigua o alternativa de una página que ya tiene otra (/temas -> /clases) */
function canonica(ruta) {
  let s = ruta;
  try { s = decodeURIComponent(ruta); } catch { return null; }
  const P = s.replace(/\/+$/, '').slice(1).split('/');
  if (P.length !== 1 || !P[0]) return null;
  const pg = PORRUTA.get(P[0]);
  return pg && pg.p !== s ? pg.p : null;
}

function pagina(ruta) {
  let s = ruta;
  try { s = decodeURIComponent(ruta); } catch { return null; }
  return PORPATH.get(s) || PORPATH.get(encodeURI(s)) || null;
}

/* ---------- plantilla: el HTML de la página con los enlaces internos convertidos en direcciones ---------- */
let PLANTILLA = null;
function plantilla(html, etag) {
  if (PLANTILLA && PLANTILLA.etag === etag) return PLANTILLA;
  const h = html.replace(/href="#([^"#]+)"/g, (m, r) => {
    let k = r;
    try { k = decodeURIComponent(r); } catch { /* se deja igual */ }
    const p = rutaAPath(k);
    return p ? 'href="' + p + '"' : m;
  });
  PLANTILLA = { etag, html: h };
  cache.clear();
  return PLANTILLA;
}

/* ---------- datos estructurados (schema.org) para los buscadores ---------- */
const NIVELES = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const TIPO_RECURSO = { infografia: 'Infografía', tema: 'Clase', tarea: 'Tarea', ficha: 'Ficha', fichas: 'Ficha de gramática', podcast: 'Pódcast', dictado: 'Dictado', juegos: 'Juego', cuestionarios: 'Cuestionario', efe: 'Unidad didáctica', aicle: 'Unidad didáctica', herencia: 'Actividad', misiones: 'Tarea', puentes: 'Unidad didáctica' };
function ldJson(o) { return '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>'; }
function datosEstructurados(pg, base, url, titulo) {
  const org = { '@type': 'Organization', '@id': base + '/#organizacion', name: 'ELEnautas', url: base + '/', logo: base + '/img/icono-512.png', sameAs: ['https://www.instagram.com/elenautas/', 'https://www.tiktok.com/@elenautas'], founder: { '@type': 'Person', name: process.env.TITULAR || 'Jorge Torrellas Alonso' } };
  if (!pg || pg.p === '/') {
    return ldJson({ '@context': 'https://schema.org', '@graph': [org, { '@type': 'WebSite', '@id': base + '/#web', name: 'ELEnautas', alternateName: 'ELEnautas', url: base + '/', inLanguage: 'es', description: pg && pg.d ? pg.d : 'Español como lengua extranjera de A1 a C2', publisher: { '@id': base + '/#organizacion' } }] });
  }
  const partes = pg.p.split('/').filter(Boolean);
  const migas = [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: base + '/' }];
  if (partes.length > 1) {
    const sec = PORPATH.get('/' + partes[0]);
    if (sec) migas.push({ '@type': 'ListItem', position: 2, name: sec.t.replace(/\s*·\s*ELEnautas$/, ''), item: base + sec.p });
  }
  migas.push({ '@type': 'ListItem', position: migas.length + 1, name: pg.t.replace(/\s*·\s*ELEnautas$/, ''), item: url });
  const niveles = NIVELES.filter((n) => new RegExp('\\b' + n + '\\b').test(pg.t + ' ' + (pg.d || '')));
  const recurso = { '@type': 'LearningResource', '@id': url + '#recurso', name: pg.t.replace(/\s*·\s*ELEnautas$/, ''), url, inLanguage: 'es', isAccessibleForFree: true, about: { '@type': 'Thing', name: 'Español como lengua extranjera' }, audience: { '@type': 'EducationalAudience', educationalRole: ['student', 'teacher'] }, publisher: { '@id': base + '/#organizacion' } };
  if (pg.d) recurso.description = pg.d;
  if (niveles.length) recurso.educationalLevel = niveles.map((n) => 'MCER ' + n);
  if (TIPO_RECURSO[pg.v]) recurso.learningResourceType = TIPO_RECURSO[pg.v];
  return ldJson({ '@context': 'https://schema.org', '@graph': [org, { '@type': 'BreadcrumbList', itemListElement: migas }, recurso] });
}

/* ---------- página concreta ---------- */
const cache = new Map();
const MAX_CACHE = 300;

function componer(tpl, pg, base, noindex) {
  let h = tpl.html;
  const url = base + (pg ? pg.p : '/');
  const titulo = pg ? (/ELEnautas/.test(pg.t) ? pg.t : pg.t + ' · ELEnautas') : 'ELEnautas';
  h = h.replace(/<title>[^<]*<\/title>/, () => '<title>' + esc(titulo) + '</title>');
  if (pg && pg.d) h = h.replace(/<meta name="description" content="[^"]*">/, () => '<meta name="description" content="' + esc(pg.d) + '">');
  const meta = [
    noindex ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + esc(url) + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="ELEnautas">',
    '<meta property="og:locale" content="es_ES">',
    '<meta property="og:title" content="' + esc(titulo) + '">',
    pg && pg.d ? '<meta property="og:description" content="' + esc(pg.d) + '">' : '',
    '<meta property="og:url" content="' + esc(url) + '">',
    '<meta property="og:image" content="' + esc(base + '/img/og-elenautas.png') + '">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="ELEnautas: aprende y enseña español de A1 a C2">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">',
    noindex ? '' : datosEstructurados(pg, base, url, titulo)
  ].filter(Boolean).join('\n');
  h = h.replace('<script>window.ELEPATHS=1</script>', () => '<script>window.ELEPATHS=1</script>\n' + meta);
  if (pg && pg.v && pg.v !== 'inicio') {
    // sin JavaScript se ve directamente el apartado pedido, con su resumen arriba
    h = h.replace('<div class="view" data-view="inicio">', '<div class="view" data-view="inicio" hidden>');
    h = h.replace('<div class="view" data-view="' + pg.v + '" hidden>', '<div class="view" data-view="' + pg.v + '">');
    if (pg.h) h = h.replace('<main id="main" tabindex="-1">', () => '<main id="main" tabindex="-1">\n<div id="seo-pre" class="wrap band">' + pg.h + '</div>');
  }
  return h;
}

function servir(req, res, tpl, pg, base, estado, noindex) {
  const clave = (noindex ? 'x' : '') + base + '|' + (pg ? pg.p : req.url);
  let e = cache.get(clave);
  if (!e) {
    const cuerpo = Buffer.from(componer(tpl, pg, base, noindex));
    e = {
      cuerpo,
      etag: '"' + crypto.createHash('sha1').update(tpl.etag + clave).digest('base64url').slice(0, 27) + '"',
      br: zlib.brotliCompressSync(cuerpo, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 6, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: cuerpo.length } }),
      gz: zlib.gzipSync(cuerpo, { level: 6 })
    };
    cache.set(clave, e);
    if (cache.size > MAX_CACHE) cache.delete(cache.keys().next().value);
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Vary', 'Accept-Encoding');
  res.setHeader('ETag', e.etag);
  if (estado === 200 && req.headers['if-none-match'] === e.etag) { res.statusCode = 304; return res.end(); }
  const acepta = String(req.headers['accept-encoding'] || '');
  let cuerpo = e.cuerpo;
  if (/\bbr\b/.test(acepta)) { cuerpo = e.br; res.setHeader('Content-Encoding', 'br'); }
  else if (/\bgzip\b/.test(acepta)) { cuerpo = e.gz; res.setHeader('Content-Encoding', 'gzip'); }
  res.setHeader('Content-Length', cuerpo.length);
  res.statusCode = estado;
  res.end(req.method === 'HEAD' ? undefined : cuerpo);
}

/* ---------- mapa del sitio y robots.txt ---------- */
function sitemap(base) {
  const fecha = (DATOS.gen || new Date().toISOString()).slice(0, 10);
  const urls = DATOS.pages.map((p) => '<url><loc>' + esc(base + p.p) + '</loc><lastmod>' + fecha + '</lastmod>' + (p.p === '/' ? '<priority>1.0</priority>' : '') + '</url>');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n';
}
function robots(base) {
  return 'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ' + base + '/sitemap.xml\n';
}

module.exports = { cargar, pagina, canonica, plausible, plantilla, servir, sitemap, robots, rutaAPath, total: () => DATOS.pages.length };
