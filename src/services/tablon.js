'use strict';
/* Tablón de profesores y alumnos: los anuncios llegan como pendientes y solo se publican cuando el administrador los aprueba. */
const crypto = require('node:crypto');
const { leerJSON, guardarJSON, limpio } = require('../models/almacen');

const { ARCHIVO, DIAS, validar } = require('../models/anuncio');

function leer() {
  const d = leerJSON(ARCHIVO, null);
  return d && Array.isArray(d.publicados) && Array.isArray(d.pendientes) ? d : { publicados: [], pendientes: [] };
}
const guardar = (d) => guardarJSON(ARCHIVO, d);

function vigentes(d) {
  const limite = Date.now() - DIAS * 864e5;
  return d.publicados.filter((a) => (a.pub || 0) >= limite);
}

async function proponer(anuncio) {
  const d = leer();
  if (d.pendientes.length >= 500) throw Object.assign(new Error('Demasiados anuncios pendientes'), { estado: 503 });
  const id = crypto.randomBytes(5).toString('hex');
  d.pendientes.push(Object.assign({ id, env: Date.now() }, anuncio));
  await guardar(d);
  return id;
}

async function aprobar(id) {
  const d = leer();
  const i = d.pendientes.findIndex((a) => a.id === id);
  if (i < 0) return null;
  const [a] = d.pendientes.splice(i, 1);
  a.pub = Date.now();
  d.publicados.push(a);
  await guardar(d);
  return a;
}

async function rechazar(id) {
  const d = leer();
  const i = d.pendientes.findIndex((a) => a.id === id);
  if (i < 0) return null;
  const [a] = d.pendientes.splice(i, 1);
  await guardar(d);
  return a;
}

async function borrar(id) {
  const d = leer();
  const i = d.publicados.findIndex((a) => a.id === id);
  if (i < 0) return null;
  const [a] = d.publicados.splice(i, 1);
  await guardar(d);
  return a;
}

async function purgar() {
  const d = leer();
  const antes = d.publicados.length;
  d.publicados = vigentes(d);
  if (d.publicados.length !== antes) await guardar(d);
  return antes - d.publicados.length;
}

module.exports = { DIAS, leer, validar, vigentes, proponer, aprobar, rechazar, borrar, purgar };
