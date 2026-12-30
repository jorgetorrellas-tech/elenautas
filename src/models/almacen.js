'use strict';
/* Lectura y escritura segura de archivos JSON en la carpeta de datos (se escribe en un temporal y se renombra). */
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');

const { DATOS } = require('../config');

function ruta(nombre) { return path.join(DATOS, nombre); }

function leerJSON(nombre, porDefecto) {
  try { return JSON.parse(fs.readFileSync(ruta(nombre), 'utf8')); } catch { return porDefecto; }
}

async function guardarJSON(nombre, datos) {
  await fsp.mkdir(DATOS, { recursive: true });
  const destino = ruta(nombre);
  const tmp = destino + '.' + process.pid + '.' + Date.now() + '.tmp';
  await fsp.writeFile(tmp, JSON.stringify(datos, null, 1), 'utf8');
  await fsp.rename(tmp, destino);
}

const limpio = (v, max) => String(v == null ? '' : v)
  .replace(/[\u0000-\u001F\u007F]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, max);

module.exports = { DATOS, ruta, leerJSON, guardarJSON, limpio };
