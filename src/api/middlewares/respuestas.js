'use strict';
/* Respuestas comunes de la API y de la web */
const fs = require('node:fs');
const path = require('node:path');

function json(res, estado, datos) {
  const cuerpo = Buffer.from(JSON.stringify(datos));
  res.statusCode = estado;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Length', cuerpo.length);
  res.end(cuerpo);
}

/* Errores de los servicios: los que traen «estado» se cuentan a la persona; los demás, solo en la consola */
function fallo(res, e) {
  if (e && e.estado) return json(res, e.estado, { error: e.message });
  console.error('Error en el servidor:', e);
  return json(res, 500, { error: 'Ha habido un problema en el servidor. Inténtalo de nuevo.' });
}

function soloMetodos(req, res, metodos) {
  if (metodos.includes(req.method)) return true;
  res.setHeader('Allow', metodos.join(', '));
  json(res, 405, { error: 'Método no permitido.' });
  return false;
}

const PAGINA_404 = fs.readFileSync(path.join(__dirname, '404.html'));
function noEncontrado(req, res) {
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Content-Length', PAGINA_404.length);
  res.end(req.method === 'HEAD' ? undefined : PAGINA_404);
}

function enviarArchivo(res, cuerpo, tipo, nombre) {
  res.statusCode = 200;
  res.setHeader('Content-Type', tipo);
  res.setHeader('Cache-Control', 'no-store');
  if (nombre) res.setHeader('Content-Disposition', 'attachment; filename="' + nombre + '"');
  res.end(cuerpo);
}

module.exports = { json, fallo, soloMetodos, noEncontrado, enviarArchivo };
