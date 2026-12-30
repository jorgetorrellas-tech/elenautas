'use strict';
/*
 * Construye la carpeta public/ (la que sirve el servidor) a partir de client/.
 *
 *   npm run build          → producción: un solo archivo de JavaScript y uno de CSS, con huella en el nombre
 *                            (el navegador los guarda en caché un año y los vuelve a pedir cuando cambian)
 *   npm run build -- --dev → desarrollo: los archivos sueltos de client/scripts y client/styles, tal cual
 *
 * Los scripts se cargan en el orden de client/scripts/manifest.json y comparten el ámbito global:
 * cada archivo puede usar las constantes y funciones de los anteriores. No cambies el orden sin comprobar
 * que lo que se usa al cargar un archivo ya está definido en otro anterior.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const RAIZ = path.join(__dirname, '..');
const CLI = path.join(RAIZ, 'client');
const PUB = path.join(RAIZ, 'public');
const DEV = process.argv.includes('--dev');

const leer = (f) => fs.readFileSync(f, 'utf8');
const huella = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);

/* 1. carpeta limpia y recursos estáticos (fuentes, imágenes y el script de la versión con servidor) */
for (const d of ['app', 'scripts', 'styles', 'fonts', 'img', 'js']) fs.rmSync(path.join(PUB, d), { recursive: true, force: true });
fs.mkdirSync(PUB, { recursive: true });
fs.cpSync(path.join(CLI, 'assets'), PUB, { recursive: true });

/* 2. HTML, CSS y JavaScript */
let html = leer(path.join(CLI, 'index.html'));
const { scripts } = JSON.parse(leer(path.join(CLI, 'scripts', 'manifest.json')));
const faltan = scripts.filter((s) => !fs.existsSync(path.join(CLI, 'scripts', s.archivo)));
if (faltan.length) { console.error('Faltan scripts del manifest:', faltan.map((s) => s.archivo).join(', ')); process.exit(1); }
const ENLACE = /<link rel="stylesheet" href="\/(styles\/[^"]+\.css)">\n?/g;
const hojas = [...html.matchAll(ENLACE)].map((m) => m[1]);
const MARCA = '<!-- ELENAUTAS:SCRIPTS -->';
if (!html.includes(MARCA)) { console.error('client/index.html no tiene la marca ' + MARCA); process.exit(1); }

if (DEV) {
  fs.cpSync(path.join(CLI, 'styles'), path.join(PUB, 'styles'), { recursive: true });
  fs.cpSync(path.join(CLI, 'scripts'), path.join(PUB, 'scripts'), { recursive: true, filter: (f) => !f.endsWith('manifest.json') });
  html = html.replace(MARCA, scripts.map((s) => '<script src="/scripts/' + s.archivo + '"></script>').join('\n'));
} else {
  fs.mkdirSync(path.join(PUB, 'app'), { recursive: true });
  const css = hojas.map((h) => '/* ' + h + ' */\n' + leer(path.join(CLI, h))).join('\n');
  const js = scripts.map((s) => '/* ' + s.archivo + ' */\n' + leer(path.join(CLI, 'scripts', s.archivo))).join('\n');
  const nc = 'elenautas.' + huella(css) + '.css', nj = 'elenautas.' + huella(js) + '.js';
  fs.writeFileSync(path.join(PUB, 'app', nc), css);
  fs.writeFileSync(path.join(PUB, 'app', nj), js);
  let primera = true;
  html = html.replace(ENLACE, () => { if (!primera) return ''; primera = false; return '<link rel="stylesheet" href="/app/' + nc + '">\n'; });
  html = html.replace(MARCA, '<script src="/app/' + nj + '"></script>');
}
fs.writeFileSync(path.join(PUB, 'index.html'), html);
console.log('public/ construida (' + (DEV ? 'desarrollo: ' + scripts.length + ' scripts y ' + hojas.length + ' hojas de estilo sueltos' : 'producción: un archivo de JavaScript y uno de CSS') + ').');
