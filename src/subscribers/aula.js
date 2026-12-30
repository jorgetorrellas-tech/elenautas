'use strict';
/* Cuando se borra una cuenta o una clase, el aula virtual borra sus mensajes, pizarras, archivos y trabajos del tablero.
   Cuando alguien entra en una clase, lo que ya estaba escrito no le cuenta como mensajes sin leer. */
const eventos = require('./eventos');
const aula = require('../services/aula');

const tablero = require('../services/tablero');

eventos.on('clase:alta', (cid, uid) => aula.alta(cid, uid));
eventos.on('usuario:borrado', (uid) => {
  aula.olvidar(uid).catch((e) => console.error('Aula:', e.message));
  try { tablero.purgarUsuario(uid); } catch (e) { console.error('Tablero:', e.message); }
});
eventos.on('clase:borrada', (cid) => {
  aula.borrarClase(cid).catch((e) => console.error('Aula:', e.message));
  try { tablero.purgarClase(cid); } catch (e) { console.error('Tablero:', e.message); }
});
