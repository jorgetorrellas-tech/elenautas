#!/usr/bin/env node
'use strict';
/*
 * Instala la voz neuronal gratuita de ELEnautas (Piper):
 *   1. crea un entorno de Python en voz/.venv e instala piper-tts;
 *   2. descarga cuatro voces en español (unos 270 MB) en la carpeta voz/.
 * Uso: npm run voz:instalar
 */
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const DIR = path.resolve(process.env.VOZ_DIR || path.join(__dirname, '..', 'voz'));
const BASE = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/';
/* Las rutas que empiezan por https:// se descargan tal cual (voces publicadas fuera de rhasspy/piper-voices). */
const MODELOS = [
  ['es/es_ES/sharvard/medium/', 'es_ES-sharvard-medium'],
  ['es/es_ES/davefx/medium/', 'es_ES-davefx-medium'],
  ['es/es_MX/ald/medium/', 'es_MX-ald-medium'],
  ['https://huggingface.co/Dancenteno/piper-es-angelina/resolve/main/', 'es_ES-angelina-e1199-medium']
];
const LICENCIAS = `Voces neuronales de ELEnautas (Piper, https://github.com/rhasspy/piper)

Lucía (España) · es_ES-sharvard-medium, hablante F. Datos: corpus Sharvard (Aubanel, García Lecumberri, Cooke y Wolf, 2014),
  Universidad de Edimburgo, licencia Creative Commons Reconocimiento 3.0 (https://creativecommons.org/licenses/by/3.0/).
Carlos (España) · es_ES-davefx-medium. Datos con licencia CC0.
Diego (México) · es_MX-ald-medium. Datos con licencia Unlicense (dominio público).
Angelina · es_ES-angelina-e1199-medium (https://huggingface.co/Dancenteno/piper-es-angelina). Licencia CC0 1.0 (dominio público).
  Grabaciones de Karen Savage leyendo «Angelina», de Rafael Delgado, en LibriVox (https://librivox.org/angelina-by-rafael-delgado/,
  dominio público). Ajuste fino a partir de es_ES-davefx-medium (CC0).
`;

function paso(t) { console.log('\n▸ ' + t); }
function ejecutar(cmd, args) { const r = spawnSync(cmd, args, { stdio: 'inherit' }); return r.status === 0; }

async function main() {
  fs.mkdirSync(DIR, { recursive: true });
  const venv = path.join(DIR, '.venv');
  const py = process.platform === 'win32' ? path.join(venv, 'Scripts', 'python.exe') : path.join(venv, 'bin', 'python');
  if (!fs.existsSync(py)) {
    paso('Creando el entorno de Python en ' + venv);
    const base = process.platform === 'win32' ? 'python' : 'python3';
    if (!ejecutar(base, ['-m', 'venv', venv])) { console.error('No se ha podido crear el entorno. Instala Python 3.9 o posterior (en Debian/Ubuntu: sudo apt install python3-venv).'); process.exit(1); }
  }
  paso('Instalando piper-tts');
  if (!ejecutar(py, ['-m', 'pip', 'install', '--upgrade', 'pip', 'piper-tts'])) { console.error('No se ha podido instalar piper-tts.'); process.exit(1); }
  for (const [ruta, nombre] of MODELOS) {
    for (const ext of ['.onnx', '.onnx.json']) {
      const destino = path.join(DIR, nombre + ext);
      if (fs.existsSync(destino) && fs.statSync(destino).size > 1000) continue;
      paso('Descargando ' + nombre + ext);
      const r = await fetch((/^https:\/\//.test(ruta) ? '' : BASE) + ruta + nombre + ext);
      if (!r.ok) { console.error('No se ha podido descargar ' + nombre + ext + ' (' + r.status + ')'); process.exit(1); }
      fs.writeFileSync(destino + '.parcial', Buffer.from(await r.arrayBuffer()));
      fs.renameSync(destino + '.parcial', destino);
    }
  }
  fs.writeFileSync(path.join(DIR, 'LICENCIAS.txt'), LICENCIAS);
  paso('Listo. Reinicia el servidor (npm start): la voz neuronal se activará sola.');
  const ff = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' }).status === 0;
  if (!ff) console.log('  Consejo: instala ffmpeg para que los audios se guarden en MP3, que ocupan diez veces menos.');
}
main().catch((e) => { console.error(e); process.exit(1); });
