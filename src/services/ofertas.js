'use strict';
/*
 * Ofertas de trabajo de ELE: lee fuentes RSS o Atom gratuitas, filtra lo que tiene que ver con
 * la enseñanza del español o la investigación relacionada, quita las ofertas vencidas y guarda el resultado.
 * Las fuentes están en src/config/ofertas-fuentes.json y se pueden cambiar sin tocar el código.
 */
const fs = require('node:fs');
const path = require('node:path');
const { leerJSON, guardarJSON, limpio } = require('../models/almacen');

const { ARCHIVO, MAX, DIAS_SIN_FECHA, TIPOS, FILTRO_POR_DEFECTO } = require('../models/oferta');
const { OFERTAS_SEMILLA: SEMILLA, OFERTAS_FUENTES: FUENTES } = require('../config');

const hoy = () => new Date().toISOString().slice(0, 10);

function leerFuentes() {
  try {
    const f = JSON.parse(fs.readFileSync(FUENTES, 'utf8'));
    return Array.isArray(f.fuentes) ? f.fuentes.filter((x) => x && /^https:\/\//.test(x.url)) : [];
  } catch { return []; }
}

function semilla() {
  try { return JSON.parse(fs.readFileSync(SEMILLA, 'utf8')); } catch { return { actualizado: '', items: [] }; }
}

/* Lo que se sirve en /api/ofertas: solo ofertas vigentes con enlace directo a su publicación original */
function leer() {
  const d = leerJSON(ARCHIVO, null);
  const base = d && Array.isArray(d.items) ? d : semilla();
  const h = hoy(), lista = intermediarios();
  return {
    actualizado: base.actualizado || '', fuente: base.fuente || '',
    items: base.items.filter((x) => (!x.pl || x.pl >= h) && !esIntermediario(x.u, lista)).map((x) => Object.assign({}, x, { f: dominio(x.u) || x.f }))
  };
}

/* ¿Quedan ofertas guardadas que enlazan con un portal intermediario? (entonces hay que actualizar ya) */
function quedanIntermediarios() {
  const d = leerJSON(ARCHIVO, null), lista = intermediarios();
  return !!(d && Array.isArray(d.items) && d.items.some((x) => esIntermediario(x.u, lista)));
}

/* --- RSS y Atom sin dependencias --- */
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
function texto(s) {
  return String(s || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') { const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : ' '; }
      return ENT[e.toLowerCase()] != null ? ENT[e.toLowerCase()] : m;
    })
    .replace(/\s+/g, ' ')
    .trim();
}
function etiqueta(bloque, nombre) {
  const m = new RegExp('<' + nombre + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + nombre + '>', 'i').exec(bloque);
  return m ? texto(m[1]) : '';
}
function enlaceAtom(bloque) {
  const m = /<link\b[^>]*href="([^"]+)"[^>]*\/?>/i.exec(bloque);
  return m ? texto(m[1]) : '';
}
function fecha(s) {
  s = String(s || '').trim();
  let m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
  if (m) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
  m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
  if (m) return m[0];
  return '';
}
function tipoDe(t) {
  if (/ph\.?d|doctora|research|investigaci|fellowship|postdoc|beca/i.test(t)) return 'inv';
  if (/professor|lecturer|instructor|faculty|universit|catedr|teaching assistant professor/i.test(t)) return 'uni';
  if (/school|teacher|lyc[ée]e|colegio|instituto|academy|\bIB\b|MYP|\bDP\b|secondary|high school|MFL/i.test(t)) return 'col';
  if (/academia|language school|escuela de idiomas|\bELE\b/i.test(t)) return 'aca';
  return 'aca';
}

/* --- Enlace directo: las ofertas de portales intermediarios (todoELE…) se sustituyen por el enlace a su publicación original --- */
const RUIDO = /facebook\.|twitter\.|(^|\.)x\.com$|instagram\.|youtube\.|youtu\.be|whatsapp\.|wa\.me|t\.me|pinterest\.|google\.|addtoany\.|creativecommons\.|drupal\.org|tiktok\.|flickr\.|vimeo\.|spotify\.|bsky\.|threads\.net|feedburner|wiley\.com|madgex|cloudflare\.com|w3\.org/i;
const BOLSAS = /(^|\.)(tes\.com|linkedin\.com|indeed\.[a-z.]+|glassdoor\.[a-z.]+|schrole\.com|seek\.[a-z.]+|jobs\.ac\.uk|higheredjobs\.com|insidehighered\.com|chronicle\.com|eteach\.com|teachaway\.com|searchassociates\.com)$/i;
function intermediarios() {
  try { const f = JSON.parse(fs.readFileSync(FUENTES, 'utf8')); return (Array.isArray(f.intermediarios) ? f.intermediarios : []).map((d) => String(d).toLowerCase()).filter(Boolean); } catch { return []; }
}
function esIntermediario(u, lista = intermediarios()) {
  try { const h = new URL(u).hostname.toLowerCase(); return lista.some((d) => h === d || h.endsWith('.' + d)); } catch { return true; }
}
const dominio = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
/* puntuación de un enlace candidato: mejor si parece la propia oferta en la web de quien contrata */
function puntos(u, i) {
  const x = new URL(u), ruta = x.pathname.replace(/\/+$/, '') + x.search;
  let p = 0;
  if (/job|vacan|career|carrera|empleo|trabajo|oferta|annonce|stellen|apply|interfolio|workday|position|recruit|solicitud|convocatoria|plaza|opportunit|talent/i.test(x.hostname + ruta)) p += 5;
  if (ruta.split('/').filter(Boolean).length >= 2) p += 2;
  if (/\d{3,}/.test(ruta)) p += 1;
  if (!ruta || /^\/(es|en|fr|de|it|pt)$/i.test(ruta)) p -= 4;
  if (/\.pdf($|\?)/i.test(ruta)) p -= 1;
  if (BOLSAS.test(x.hostname)) p -= 3;
  if (/benefit|quickguide|forschung|projekt|subjects|department|about|contact(?!\/career)/i.test(ruta)) p -= 2;
  if (/(^|\.)(boe\.es|eur-lex\.europa\.eu|legifrance\.gouv\.fr|wikipedia\.org)$/i.test(x.hostname)) p -= 8; // leyes y referencias citadas en el texto, no la oferta
  return p - i * 0.01;
}
/* Lee la página de la oferta en el portal intermediario y devuelve el enlace a la publicación original ('' si no lo hay) */
function elegirEnlace(html, lista = intermediarios()) {
  // en todoELE el enlace está en el cuerpo de la oferta; en otras páginas solo vale un enlace que parezca claramente una oferta
  let zona = html, minimo = -Infinity;
  const cuerpo = html.search(/field--name-body/i);
  if (cuerpo >= 0) zona = html.slice(cuerpo, cuerpo + 60000);
  else { const i = html.search(/<article\b|<main\b/i); if (i >= 0) zona = html.slice(i, i + 60000); zona = zona.replace(/<footer\b[\s\S]*$/i, ''); minimo = 5; }
  const vistos = new Set(), cand = [];
  for (const m of zona.matchAll(/<a\b[^>]*\bhref\s*=\s*"([^"]+)"/gi)) {
    const u = texto(m[1]).trim();
    if (!/^https?:\/\//i.test(u) || vistos.has(u)) continue;
    vistos.add(u);
    let h; try { h = new URL(u).hostname; } catch { continue; }
    if (RUIDO.test(h) || esIntermediario(u, lista)) continue;
    cand.push(u);
  }
  if (!cand.length) return '';
  const mejor = cand.map((u, k) => [u, puntos(u, k)]).sort((a, b) => b[1] - a[1])[0];
  return mejor[1] >= minimo ? mejor[0].replace(/^http:\/\//i, 'https://') : '';
}
async function enlaceDirecto(u, lista) {
  try { return elegirEnlace(await descargar(u, 'text/html,application/xhtml+xml'), lista); } catch { return ''; }
}

function analizar(xml, fuente) {
  const items = [];
  const bloques = xml.match(/<item\b[\s\S]*?<\/item>/gi) || xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  for (const b of bloques) {
    const titulo = etiqueta(b, 'title');
    const desc = etiqueta(b, 'description') || etiqueta(b, 'summary') || etiqueta(b, 'content');
    let u = etiqueta(b, 'link') || enlaceAtom(b) || etiqueta(b, 'guid');
    if (!/^https:\/\//i.test(u)) continue;
    let t = titulo, c = '';
    if (fuente.formato === 'todoele') {
      // En este RSS el título es «puesto + centro», la descripción es el centro y pubDate es la fecha límite
      c = desc;
      if (c && t.endsWith(c)) t = t.slice(0, -c.length).trim();
    } else {
      c = limpio(etiqueta(b, 'author') || etiqueta(b, 'dc:creator') || '', 140);
    }
    const pl = fuente.formato === 'todoele' ? fecha(etiqueta(b, 'pubDate')) : fecha(etiqueta(b, 'closingDate') || etiqueta(b, 'deadline'));
    items.push({ t: limpio(t, 200), c: limpio(c, 140), p: limpio(fuente.pais || '', 60), ty: TIPOS.includes(fuente.tipo) ? fuente.tipo : tipoDe(t + ' ' + c), pl, u: limpio(u, 500), o: limpio(u, 500), f: dominio(u), txt: (titulo + ' ' + desc).slice(0, 2000) });
  }
  return items;
}

async function descargar(url, acepta) {
  const ctrl = new AbortController();
  const tm = setTimeout(() => ctrl.abort(), 25000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers: { 'User-Agent': 'ELEnautas/16 (ofertas de trabajo de ELE)', Accept: acepta || 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.5' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const t = await r.text();
    return t.slice(0, 3 * 1024 * 1024);
  } finally { clearTimeout(tm); }
}

/* Descarga todas las fuentes, mezcla con lo que había y guarda. Devuelve un resumen. */
async function actualizar(log = console.log) {
  const previo = leerJSON(ARCHIVO, null) || semilla();
  const porEnlace = new Map();
  const h = hoy(), lista = intermediarios();
  // Lo anterior que sigue vigente (la clave es el enlace con el que llegó la oferta: así no se vuelve a buscar su enlace directo)
  const directoDe = new Map();
  for (const x of previo.items || []) {
    if (x.pl && x.pl < h) continue;
    if (!x.pl && x.vis && (Date.now() - Date.parse(x.vis)) > DIAS_SIN_FECHA * 864e5) continue;
    const clave = x.o || x.u;
    if (x.o && !esIntermediario(x.u, lista)) directoDe.set(x.o, x.u);
    porEnlace.set(clave, Object.assign({ vis: x.vis || h }, x, { o: clave }));
  }
  const resumen = { fuentes: [], nuevas: 0, total: 0, errores: [], sinEnlace: 0 };
  for (const f of leerFuentes()) {
    try {
      const filtro = new RegExp(f.filtro || FILTRO_POR_DEFECTO, 'i');
      const lista = analizar(await descargar(f.url), f).filter((x) => filtro.test(x.txt));
      let n = 0;
      for (const x of lista) {
        delete x.txt;
        if (x.pl && x.pl < h) continue;
        const ya = porEnlace.get(x.o);
        if (ya) { porEnlace.set(x.o, Object.assign({}, x, { p: ya.p || x.p, ty: ya.ty || x.ty, vis: ya.vis || h })); continue; }
        porEnlace.set(x.o, Object.assign(x, { vis: h }));
        n++;
      }
      resumen.nuevas += n;
      resumen.fuentes.push(f.nombre + ': ' + lista.length + ' ofertas (' + n + ' nuevas)');
    } catch (e) {
      resumen.errores.push(f.nombre + ': ' + (e.name === 'AbortError' ? 'sin respuesta' : e.message));
    }
  }
  // Enlace directo: lo que llega de un portal intermediario se sustituye por la publicación original; si no la tiene, se descarta
  const pendientes = [...porEnlace.values()].filter((x) => esIntermediario(x.u, lista));
  for (const x of pendientes) if (directoDe.has(x.o)) { x.u = directoDe.get(x.o); x.f = dominio(x.u); }
  const buscar = pendientes.filter((x) => esIntermediario(x.u, lista));
  for (let i = 0; i < buscar.length; i += 4) {
    await Promise.all(buscar.slice(i, i + 4).map(async (x) => {
      const d = await enlaceDirecto(x.o || x.u, lista);
      if (d) { x.u = limpio(d, 500); x.f = dominio(x.u); } else { porEnlace.delete(x.o); resumen.sinEnlace++; }
    }));
  }
  const items = [...porEnlace.values()]
    .filter((x) => x.t && /^https:\/\//.test(x.u) && !esIntermediario(x.u, lista))
    .sort((a, b) => (a.pl || '9999') < (b.pl || '9999') ? -1 : (a.pl || '9999') > (b.pl || '9999') ? 1 : 0)
    .slice(0, MAX);
  resumen.total = items.length;
  await guardarJSON(ARCHIVO, { actualizado: new Date().toISOString(), fuente: 'Actualización automática del servidor', items });
  if (log) log('Ofertas: ' + items.length + ' en total, ' + resumen.nuevas + ' nuevas, todas con enlace directo a su publicación' + (resumen.sinEnlace ? ' (' + resumen.sinEnlace + ' descartadas por no tener enlace propio)' : '') + '.' + (resumen.errores.length ? ' Fuentes sin respuesta: ' + resumen.errores.join('; ') : ''));
  return resumen;
}

/* Edad en horas del archivo guardado (Infinity si no existe) */
function edadHoras() {
  const d = leerJSON(ARCHIVO, null);
  const t = d && Date.parse(d.actualizado);
  return Number.isFinite(t) ? (Date.now() - t) / 36e5 : Infinity;
}

module.exports = { leer, actualizar, edadHoras, analizar, leerFuentes, elegirEnlace, enlaceDirecto, esIntermediario, quedanIntermediarios, dominio };
