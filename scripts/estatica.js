'use strict';
/*
 * Version sin servidor (GitHub Pages) con una pagina propia para cada direccion.
 * Se ejecuta despues de construir.js: node scripts/construir.js && node scripts/estatica.js
 * Cada pagina lleva solo su texto; las vistas de la aplicacion se cargan aparte.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const Module = require('node:module');

const RAIZ = path.join(__dirname, '..');
const PUB = path.join(RAIZ, 'public');
const BASE = 'https://elenautas.com';
const CLAVE = 'b7e41c0d95f24a6c8e13d7a2f6905c3b'; // IndexNow: es publica
const NIV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const DATOS = JSON.parse(fs.readFileSync(path.join(RAIZ, 'seo', 'paginas.json'), 'utf8'));

/* paginas.js del servidor, con su funcion componer() a la vista */
const fPag = path.join(RAIZ, 'src', 'services', 'paginas.js');
const mod = new Module(fPag, module);
mod.filename = fPag;
mod.paths = Module._nodeModulePaths(path.dirname(fPag));
mod._compile(fs.readFileSync(fPag, 'utf8') + '\nmodule.exports.componer = componer;', fPag);
const pag = mod.exports;
pag.cargar();

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const huella = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
const guardar = (f, s) => { const d = path.join(PUB, f); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, s); };
const nivelDe = (p) => (/\b(A1|A2|B1|B2|C1|C2)\b/.exec(p.t) || [])[1] || '';
const seg = (p) => p.p.split('/')[1];
const li = (p) => '<li><a href="' + esc(p.p) + '">' + esc(p.corto) + '</a></li>';

/* ---------- titulos y descripciones con las palabras que se buscan ---------- */
const CAMBIOS = [
  [/ · Clase de español (\w\d)$/, ' · Clase ELE $1'],
  [/ · Clase online de español (\w\d)$/, ' · Clase online ELE $1'],
  [/ · Clase de conversación en español (\w\d)$/, ' · Conversación ELE $1'],
  [/ · Actividad de español (\w\d)$/, ' · Actividad ELE $1'],
  [/^Infografía: (.+) \((\w\d)\)$/, '$1 · Infografía ELE $2']
];
const SIN_INDICE = new Set(['/cuenta', '/aula-virtual', '/tablon', '/ofertas', '/galeria', '/privacidad']);
const vistos = new Map();
for (const p of DATOS.pages) {
  p.corto = p.t.replace(/\s*·\s*ELEnautas$/, '').replace(/^Infografía: /, '');
  for (const [a, b] of CAMBIOS) p.t = p.t.replace(a, b);
  if (/^\/museos\//.test(p.p)) { const c = /\(([^)]+)\):/.exec(p.d); if (c && !p.t.includes(c[1])) p.t = p.t.replace(' · Museo', ' (' + c[1] + ') · Museo'); }
  p.d = p.d.replace(/( sobre )([^:¡!¿]+)!/, '$1¡$2!').replace(/( sobre )([^:¡¿?]+)\?/, '$1¿$2?');
  if (/^\/lenguas-contacto\//.test(p.p)) p.d = 'Unidad ' + nivelDe(p) + '. ' + p.d;
  if (vistos.has(p.t)) p.t += ' (' + (vistos.get(p.t) + 1) + ')';
  vistos.set(p.t, (vistos.get(p.t) || 0) + 1);
}
require('./titulos').aplicar(DATOS.pages);
require('./guias').enlaces(DATOS.pages);
const TODAS = new Map(DATOS.pages.map((p) => [p.p, p]));
const N = (s) => DATOS.pages.filter((p) => seg(p) === s && p.p !== '/' + s).length;
const inicio = TODAS.get('/');
inicio.t = 'ELEnautas · Material ELE gratis: clases, fichas y ejercicios de español';
inicio.d = 'Material gratis para aprender y enseñar español de A1 a C2: ' + N('clases') + ' clases completas, ' + N('infografias') + ' infografías, gramática, dictados, pódcasts y juegos. Sin registro.';

/* ---------- enlaces entre paginas ---------- */
const HUB = { lecturas: '/literatura', presentaciones: '/auxiliares', 'gramatica-visual': '/gramatica', canciones: '/musica', 'fichas-de-aula': '/materiales', artistas: '/musica', museos: '/arte' };
const hijas = new Map(), hermanas = new Map();
const mete = (m, k, v) => { if (!m.has(k)) m.set(k, []); m.get(k).push(v); };
for (const p of DATOS.pages) {
  const P = p.p.split('/');
  if (P.length < 3) continue;
  p.hub = HUB[P[1]] || '/' + P[1];
  mete(hijas, p.hub, p);
  mete(hermanas, P[1] + nivelDe(p), p);
  const nv = /^(A1|A2|B1|B2|C1|C2)-/.exec(P[2]);
  if (nv && P[1] === 'fichas-de-aula') mete(hijas, '/materiales/' + nv[1], p);
  if (nv && P[1] === 'canciones') mete(hijas, '/musica/' + nv[1], p);
}
function listado(ps) {
  const g = new Map();
  ps.forEach((p) => mete(g, nivelDe(p), p));
  return [...g].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([n, x]) => (n ? '<h3>Nivel ' + n + '</h3>' : '') + '<ul>' + x.map(li).join('') + '</ul>').join('');
}
function cuerpo(p) {
  let h = '';
  if (p.hub) h += '<p class="mini"><a href="/">Inicio</a> › ' + (TODAS.has(p.hub) ? '<a href="' + p.hub + '">' + esc(TODAS.get(p.hub).corto) + '</a>' : '') + '</p>';
  h += p.h;
  if (hijas.has(p.p)) h += '<h2>Todo el material de esta sección</h2>' + listado(hijas.get(p.p));
  if (p.hub) {
    const H = hermanas.get(seg(p) + nivelDe(p)), i = H.indexOf(p), r = [];
    for (let k = 1; k < H.length && r.length < 8; k++) r.push(H[(i + k) % H.length]);
    if (r.length) h += '<h2>Más material como este</h2><ul>' + r.map(li).join('') + '</ul>';
  }
  return h;
}

/* ---------- plantilla ligera ---------- */
let html = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8').replace(/<script src="\/js\/node-extras\.js" defer><\/script>\n?/, '');
fs.rmSync(path.join(PUB, 'js'), { recursive: true, force: true });
const jsViejo = /<script src="\/app\/([^"]+\.js)"><\/script>/.exec(html);
let js = fs.readFileSync(path.join(PUB, 'app', jsViejo[1]), 'utf8');
const META = "const lpApplyMeta=()=>{";
if (!js.includes(META)) throw new Error('No encuentro lpApplyMeta');
js = js.replace(META, () => META + 'const pre=window.ELEPRE;if(pre&&pre.p===location.pathname&&!location.hash){document.title=pre.t;return}');
[js, html] = require('./empleo').app(js, html, DATOS.pages);
const jsNuevo = 'elenautas.' + huella(js) + '.js';
fs.rmSync(path.join(PUB, 'app', jsViejo[1]));
guardar('app/' + jsNuevo, js);

const LISTAS = [
  ['clases', 'clases-ele', 'Clases de español ELE', 'clases completas', 'Cada una es una sesión entera, con calentamiento, vídeo, lectura, gramática en contexto, ejercicios con corrección, juego y producción, además de infografía y ficha para imprimir.'],
  ['infografias', 'infografias-ele', 'Infografías ELE', 'infografías', 'Se descargan gratis en PNG o SVG, con una versión para el alumno y otra para el profesor, para proyectar o imprimir.'],
  ['gramatica', 'gramatica-ele', 'Gramática ELE', 'explicaciones de gramática', 'Cada una explica por qué la forma funciona así, reúne sus usos, da ejemplos, señala el error más frecuente y termina con una prueba.']
];
const enlaceExt = (u, t) => '<a href="' + BASE + u + '">' + t + '</a>';
const porNivel = '<div><h2>Material ELE por nivel</h2><ul><li>' + LISTAS.map(([, u, t]) => t + ': ' + NIV.map((n) => enlaceExt('/' + u + '-' + n.toLowerCase(), n)).join(' · ')).join('</li><li>') + '</li><li>' + enlaceExt('/ejercicios-de-espanol-con-soluciones', 'Ejercicios con soluciones') + ' · ' + enlaceExt('/trabajo-profesor-ele', 'Trabajo de ELE') + ' · ' + enlaceExt('/material-ele-gratis', 'Material ELE gratis') + ' · ' + enlaceExt('/en', 'English') + ' · ' + enlaceExt('/pt', 'Português') + ' · ' + enlaceExt('/fr', 'Français') + '</li></ul></div>';
const pie = '<div class="wrap fcopy">';
if (html.split(pie).length !== 2) throw new Error('No encuentro el pie');
html = html.replace(pie, () => '<div class="wrap">' + porNivel + '</div>\n ' + pie);

html = pag.plantilla(html, 'todo').html;
const MAIN = '<main id="main" tabindex="-1">';
const a = html.indexOf(MAIN) + MAIN.length, z = html.indexOf('</main>');
const vistas = html.slice(a, z), V = '<div class="view" data-view="';
const i1 = vistas.indexOf(V), i2 = vistas.indexOf(V, i1 + 5);
if (a < MAIN.length || !vistas.startsWith(V + 'inicio">', i1)) throw new Error('La plantilla ha cambiado');
const suelta = (s) => { const f = 'app/vistas.' + huella(s) + '.html'; guardar(f, s); return '/' + f; };
const resto = suelta(vistas.slice(i2));
const todo = suelta(vistas.replace(V + 'inicio">', V + 'inicio" hidden>'));
const arranque = (f) => '<script>fetch("' + f + '").then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(t){document.getElementById("main").insertAdjacentHTML("beforeend",t);var s=document.createElement("script");s.src="/app/' + jsNuevo + '";document.body.appendChild(s)})</script>';
const tpl = (dentro, f) => ({ html: (html.slice(0, a) + dentro + html.slice(z)).replace(/<script src="\/app\/[^"]+"><\/script>/, () => arranque(f)).replace('</head>', () => '<link rel="preload" as="script" href="/app/' + jsNuevo + '">\n</head>') });
const T_INICIO = tpl(vistas.slice(0, i2), resto), T_PAGINA = tpl('', todo);

function escribir(p, f, noindex) {
  let h = pag.componer(p.p === '/' ? T_INICIO : T_PAGINA, p, BASE, noindex);
  if (p.p !== '/') h = h.replace(/<div id="seo-pre"[\s\S]*?(?=<\/main>)/, () => '').replace(MAIN, () => MAIN + '<div id="seo-pre" class="wrap band">' + cuerpo(p) + '</div>');
  h = h.replace(/<title>([^<]*)<\/title>/, (m, t) => (t.length > 65 ? '<title>' + t.replace(/ · ELEnautas$/, '') + '</title>' : m));
  const t = /<title>([^<]*)<\/title>/.exec(h)[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  if (!noindex) h = h.replace('<script>window.ELEPATHS=1</script>', () => '<script>window.ELEPATHS=1;window.ELEPRE=' + JSON.stringify({ p: p.p, t }).replace(/</g, '\\u003c') + '</script>');
  guardar(f, h);
}
const urls = [];
for (const p of DATOS.pages) {
  const no = SIN_INDICE.has(p.p);
  escribir(p, p.p === '/' ? 'index.html' : p.p.slice(1) + '.html', no);
  if (!no) urls.push(p.p);
}
/* misiones y ejercicios sueltos que se enlazan: abren la aplicacion, y para Google cuentan como su apartado */
const sueltos = new Set((DATOS.pages.map((p) => p.h).join('') + T_INICIO.html).match(/(?<=href=")\/(?:misiones|autoaprendizaje)\/[\w-]+(?=")/g));
for (const u of sueltos) if (!TODAS.has(u)) escribir(TODAS.get('/' + u.split('/')[1]), u.slice(1) + '.html', false);
escribir({ p: '/404', t: 'Página no encontrada', d: '', v: 'x', h: '<h1>Un momento…</h1><p>Si la página no aparece, es que la dirección ha cambiado. Prueba en el <a href="/">inicio</a>, en las <a href="/clases">clases</a> o en las <a href="/actividades">actividades</a>.</p>' }, '404.html', true);

/* ---------- paginas de entrada, sin la aplicacion: rapidas y con todos los enlaces ---------- */
const CSS = 'body{margin:0;font:18px/1.6 system-ui,sans-serif;color:#151a33;background:#fffaf0}a{color:#1e40af}header{background:#ffd200;border-bottom:4px solid #151a33}header div,main,footer{max-width:900px;margin:auto;padding:16px 20px}header a{color:#151a33;margin-right:18px;font-weight:600}.m{font-size:1.5rem;font-weight:800;text-decoration:none}.m b{color:#c8102e}h1{font-size:2.1rem;line-height:1.2}li{margin:.55em 0}li span{display:block;color:#454b66;font-size:.94em}.n{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:10px}.n li{margin:0}.n a{display:block;padding:6px 14px;border:2px solid #151a33;border-radius:9px;background:#fff;text-decoration:none;font-weight:600}footer{border-top:2px solid #151a33;font-size:.92em}';
const IDIOMAS = [['es', '/'], ['en', '/en'], ['pt', '/pt'], ['fr', '/fr']];
function entrada(u, lang, t, d, h, lista) {
  const url = BASE + u, alt = IDIOMAS.some((x) => x[1] === u) ? IDIOMAS.map(([l, x]) => '<link rel="alternate" hreflang="' + l + '" href="' + BASE + x + '">').join('') + '<link rel="alternate" hreflang="x-default" href="' + BASE + '/">' : '';
  const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: t, description: d, url, inLanguage: lang, isAccessibleForFree: true, publisher: { '@type': 'Organization', name: 'ELEnautas', url: BASE + '/', logo: BASE + '/img/icono-512.png' } };
  if (lista) ld.mainEntity = { '@type': 'ItemList', numberOfItems: lista.length, itemListElement: lista.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.corto, url: BASE + p.p })) };
  guardar(u.slice(1) + '.html', '<!DOCTYPE html>\n<html lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + esc(t) + '</title><meta name="description" content="' + esc(d) + '"><link rel="canonical" href="' + url + '">' + alt + '<link rel="icon" href="/img/favicon.svg"><meta property="og:type" content="website"><meta property="og:site_name" content="ELEnautas"><meta property="og:title" content="' + esc(t) + '"><meta property="og:description" content="' + esc(d) + '"><meta property="og:url" content="' + url + '"><meta property="og:image" content="' + BASE + '/img/og-elenautas.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><style>' + CSS + '</style><script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script></head><body><header><div><a class="m" href="/"><b>ELE</b>nautas</a> <a href="/clases">Clases</a> <a href="/gramatica">Gramática</a> <a href="/actividades">Actividades</a> <a href="/juegos">Juegos</a> <a href="/material-ele-gratis">Material ELE</a></div></header><main>' + h + '</main><footer>© ELEnautas · <a href="/nosotros">Sobre nosotros</a> · <a href="/contacto">Contacto</a> · <a href="/aviso-legal">Aviso legal</a> · <a href="/en">English</a> · <a href="/pt">Português</a> · <a href="/fr">Français</a></footer></body></html>\n');
  urls.push(u);
}
for (const [s, u, t, que, frase] of LISTAS) for (const n of NIV) {
  const L = DATOS.pages.filter((p) => seg(p) === s && p.hub && nivelDe(p) === n), k = '-' + n.toLowerCase();
  entrada('/' + u + k, 'es', t + ' ' + n + ': ' + L.length + ' gratis para clase', L.length + ' ' + que + ' de español de nivel ' + n + ', gratis y sin registro, para profesores de ELE y estudiantes. Ordenadas según el MCER y el Plan Curricular.',
    '<h1>' + t + ' ' + n + '</h1><p>Aquí tienes ' + L.length + ' ' + que + ' de español como lengua extranjera para el nivel ' + n + '. ' + frase + ' Todo es gratis y no hace falta registrarse.</p><ul class="n">' + NIV.map((x) => '<li><a href="/' + u + '-' + x.toLowerCase() + '">' + x + '</a></li>').join('') + '</ul><ul>' + L.map((p) => '<li><a href="' + p.p + '">' + esc(p.corto.replace(/ · .*$/, '').replace(/ \(\w\d\)$/, '')) + '</a><span>' + esc(p.d) + '</span></li>').join('') + '</ul><h2>Más material de nivel ' + n + '</h2><ul>' + LISTAS.filter((x) => x[1] !== u).map((x) => '<li><a href="/' + x[1] + k + '">' + x[2] + ' ' + n + '</a></li>').join('') + '<li><a href="/materiales/' + n + '">Actividades de aula ' + n + '</a></li><li><a href="/musica/' + n + '">Canciones para la clase ' + n + '</a></li><li><a href="/niveles/' + n + '">Todo el nivel ' + n + '</a></li></ul>', L);
}
const TIPOS = [['/clases', 'clases', 'Clases completas', 'Complete lessons', 'Aulas completas', 'Cours complets'], ['/infografias', 'infografias', 'Infografías para imprimir', 'Printable infographics', 'Infográficos para imprimir', 'Infographies à imprimer'], ['/materiales', 'fichas-de-aula', 'Actividades de aula', 'Classroom activities', 'Atividades para a aula', 'Activités de classe'], ['/gramatica', 'gramatica', 'Gramática explicada con ejercicios', 'Grammar with exercises', 'Gramática com exercícios', 'Grammaire avec exercices'], ['/musica', 'canciones', 'Canciones con ficha didáctica', 'Songs with worksheets', 'Canções com ficha didática', 'Chansons avec fiche pédagogique'], ['/conversacion', 'conversacion', 'Clases de conversación', 'Conversation lessons', 'Aulas de conversação', 'Cours de conversation'], ['/clases-online', 'clases-online', 'Clases online', 'Online lessons', 'Aulas online', 'Cours en ligne'], ['/podcast', 'podcast', 'Pódcasts con transcripción', 'Podcasts with transcripts', 'Podcasts com transcrição', 'Podcasts avec transcription'], ['/dictado', 'dictado', 'Dictados con corrección', 'Dictations with correction', 'Ditados com correção', 'Dictées corrigées'], ['/aicle', 'aicle', 'Unidades AICLE', 'CLIL units', 'Unidades CLIL', 'Unités EMILE'], ['/literatura', 'lecturas', 'Lecturas adaptadas', 'Adapted readings', 'Leituras adaptadas', 'Lectures adaptées'], ['/cine', 'cine', 'Cine en español', 'Films in Spanish', 'Cinema em espanhol', 'Cinéma en espagnol']];
const SUELTAS = [['/juegos', 'Juegos', 'Games', 'Jogos', 'Jeux'], ['/dele', 'Examen DELE', 'DELE exam', 'Exame DELE', 'Examen DELE'], ['/siele', 'Examen SIELE', 'SIELE exam', 'Exame SIELE', 'Examen SIELE'], ['/efe', 'Español para fines específicos', 'Spanish for specific purposes', 'Espanhol para fins específicos', 'Espagnol sur objectifs spécifiques'], ['/infantil', 'Español para niños', 'Spanish for children', 'Espanhol para crianças', 'Espagnol pour enfants'], ['/prueba', 'Prueba de nivel', 'Level test', 'Teste de nível', 'Test de niveau']];
const TEXTOS = [
  ['/material-ele-gratis', 'es', 0, 'Material ELE gratis: clases, fichas y actividades de A1 a C2', 'Material gratis para profesores de español: clases completas, infografías, actividades, canciones, dictados y juegos de A1 a C2. Sin registro y listo para el aula.', 'Material ELE gratis para profesores y estudiantes', 'ELEnautas reúne material original para la clase de español como lengua extranjera. Todo es gratis, se usa sin registrarse y está ordenado por los niveles del MCER y los contenidos del Plan Curricular del Instituto Cervantes. Sirve para clases presenciales, clases online, clases particulares y colegios.', 'Por tipo de material', 'Por nivel', 'Preparar una clase en un minuto', 'Elige nivel, duración y foco en la <a href="/clase">clase exprés</a> y tendrás una sesión completa, con los tiempos de cada fase y el enlace a cada actividad.'],
  ['/en', 'en', 1, 'Free Spanish lessons, worksheets and exercises (A1–C2)', 'Free materials to learn and teach Spanish: complete lessons, printable infographics, grammar, podcasts, dictations and games for levels A1 to C2. No sign-up.', 'Free Spanish lessons and teaching materials, A1 to C2', 'ELEnautas is a free website for learning and teaching Spanish as a foreign language. The materials are original, written in Spanish and organised by CEFR level. You do not need an account.', 'By type', 'By level', 'New to Spanish?', 'Start with <a href="/niveles/A1">level A1</a>, or take the <a href="/prueba">level test</a> if you already know some Spanish.'],
  ['/pt', 'pt', 2, 'Material de espanhol grátis: aulas, fichas e exercícios A1–C2', 'Material grátis para aprender e ensinar espanhol: aulas completas, infográficos, gramática, podcasts, ditados e jogos do A1 ao C2. Sem cadastro.', 'Material de espanhol grátis para professores e alunos', 'ELEnautas é um site gratuito para aprender e ensinar espanhol como língua estrangeira. Os materiais são originais, estão em espanhol e seguem os níveis do Quadro Europeu (MCER). Não é preciso fazer cadastro.', 'Por tipo de material', 'Por nível', 'Está começando?', 'Comece pelo <a href="/niveles/A1">nível A1</a> ou faça o <a href="/prueba">teste de nível</a> se já sabe um pouco de espanhol.'],
  ['/fr', 'fr', 3, 'Espagnol gratuit : cours, fiches et exercices A1–C2', 'Ressources gratuites pour apprendre et enseigner l’espagnol : cours complets, infographies, grammaire, podcasts, dictées et jeux du A1 au C2. Sans inscription.', 'Cours d’espagnol et ressources ELE gratuites, du A1 au C2', 'ELEnautas est un site gratuit pour apprendre et enseigner l’espagnol langue étrangère. Les ressources sont originales, rédigées en espagnol et classées selon les niveaux du CECRL. Aucune inscription n’est nécessaire.', 'Par type de ressource', 'Par niveau', 'Vous débutez ?', 'Commencez par le <a href="/niveles/A1">niveau A1</a> ou passez le <a href="/prueba">test de niveau</a> si vous connaissez déjà un peu l’espagnol.']
];
for (const [u, l, k, t, d, h1, p1, s1, s2, h3, p3] of TEXTOS) entrada(u, l, t, d, '<h1>' + h1 + '</h1><p>' + p1 + '</p><h2>' + s2 + '</h2><ul class="n">' + NIV.map((n) => '<li><a href="/niveles/' + n + '">' + n + '</a></li>').join('') + '</ul><h2>' + s1 + '</h2><ul>' + TIPOS.map((x) => '<li><a href="' + x[0] + '">' + x[2 + k] + '</a> (' + N(x[1]) + ')</li>').join('') + SUELTAS.map((x) => '<li><a href="' + x[0] + '">' + x[1 + k] + '</a></li>').join('') + '</ul>' + (k ? '' : LISTAS.map((x) => '<h3>' + x[2] + '</h3><ul class="n">' + NIV.map((n) => '<li><a href="/' + x[1] + '-' + n.toLowerCase() + '">' + n + '</a></li>').join('') + '</ul>').join('')) + '<h2>' + h3 + '</h2><p>' + p3 + '</p>');

require('./empleo')({ entrada, esc });
require('./guias').crear({ entrada, esc, PUB, BASE });
/* ---------- buscadores y asistentes ---------- */
const dia = require('./titulos').FECHA;
guardar('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map((u) => '<url><loc>' + esc(BASE + u) + '</loc><lastmod>' + dia + '</lastmod></url>').join('\n') + '\n</urlset>\n');
guardar('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + BASE + '/sitemap.xml\n');
guardar(CLAVE + '.txt', CLAVE);
guardar('llms.txt', '# ELEnautas\n\n> Web gratuita para aprender y enseñar español como lengua extranjera (ELE), de A1 a C2. Material original, sin registro. Creador: Jorge Torrellas Alonso.\n\n## Material\n\n' + TIPOS.map((x) => '- [' + x[2] + '](' + BASE + x[0] + '): ' + N(x[1])).join('\n') + '\n' + SUELTAS.map((x) => '- [' + x[1] + '](' + BASE + x[0] + ')').join('\n') + '\n\n## Por nivel\n\n' + NIV.map((n) => '- [Nivel ' + n + '](' + BASE + '/niveles/' + n + ')').join('\n') + '\n');
fs.writeFileSync(path.join(RAIZ, 'indexnow.json'), JSON.stringify({ host: 'elenautas.com', key: CLAVE, keyLocation: BASE + '/' + CLAVE + '.txt', urlList: urls.map((u) => BASE + u) }));
console.log(urls.length + ' direcciones en el mapa del sitio.');
