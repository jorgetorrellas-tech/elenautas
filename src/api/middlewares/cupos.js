'use strict';
/* Límites de peticiones por conexión: el formulario de contacto (5 mensajes cada 15 minutos)
   y cupos por hora para el tablón, el asistente, la voz, las cuentas y el aula. */
const VENTANA_MS = 15 * 60 * 1000;
const MAX_POR_VENTANA = 5;
const envios = new Map();
const cupos = new Map();

// Solo cuentan los mensajes guardados: corregir un error de escritura no gasta intentos
function demasiados(ip) {
  const ahora = Date.now();
  const lista = (envios.get(ip) || []).filter((t) => ahora - t < VENTANA_MS);
  envios.set(ip, lista);
  return lista.length >= MAX_POR_VENTANA;
}
function anotar(ip) {
  envios.get(ip).push(Date.now());
}

function cupo(clave, max) {
  const ahora = Date.now();
  const lista = (cupos.get(clave) || []).filter((t) => ahora - t < 3600e3);
  cupos.set(clave, lista);
  if (lista.length >= max) return false;
  lista.push(ahora);
  return true;
}

/* La usa el trabajo programado jobs/limpiar-cupos.js */
function limpiar() {
  const ahora = Date.now();
  for (const [ip, lista] of envios) if (!lista.some((t) => ahora - t < VENTANA_MS)) envios.delete(ip);
  for (const [k, lista] of cupos) if (!lista.some((t) => ahora - t < 3600e3)) cupos.delete(k);
}

module.exports = { demasiados, anotar, cupo, limpiar, VENTANA_MS };
