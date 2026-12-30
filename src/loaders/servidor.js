'use strict';
/* Servidor HTTP: cabeceras comunes, API y web, registro de peticiones y errores */
const http = require('node:http');
const { LOG } = require('../config');
const { atenderAPI } = require('../api');
const { atenderWeb } = require('./web');
const { cabecerasComunes } = require('../api/middlewares/seguridad');
const { json } = require('../api/middlewares/respuestas');

async function atender(req, res) {
  cabecerasComunes(res);
  const url = new URL(req.url, 'http://x');
  const ruta = url.pathname;
  if (await atenderAPI(req, res, url, ruta)) return;
  return atenderWeb(req, res, url, ruta);
}

function crear() {
  const servidor = http.createServer((req, res) => {
    const t0 = Date.now();
    if (LOG) res.on('finish', () => console.log(new Date().toISOString(), req.method, req.url, res.statusCode, (Date.now() - t0) + ' ms'));
    atender(req, res).catch((err) => {
      console.error('Error al atender', req.method, req.url, err);
      if (!res.headersSent) json(res, 500, { error: 'Error interno del servidor.' });
      else res.destroy();
    });
  });
  servidor.keepAliveTimeout = 65000;
  return servidor;
}

module.exports = { crear };
