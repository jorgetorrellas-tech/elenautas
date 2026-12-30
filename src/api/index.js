'use strict';
/*
 * API de ELEnautas: tabla de rutas → controladores (carpeta routes).
 * Cada controlador recibe (req, res, url, ruta) y responde en JSON.
 */
const { CUENTAS } = require('../config');
const cuentas = require('../services/cuentas');
const { json, fallo } = require('./middlewares/respuestas');

/* Rutas exactas */
const EXACTAS = {
  '/api/salud': require('./routes/salud'),
  '/api/tablon': require('./routes/tablon'),
  '/api/ofertas': require('./routes/ofertas'),
  '/api/ia': require('./routes/ia'),
  '/api/conversar': require('./routes/conversar'),
  '/api/contacto': require('./routes/contacto'),
  '/api/voz': require('./routes/voz')
};
/* Rutas por prefijo (solo si las cuentas están activas) */
const conCuentas = (ctrl) => async (req, res, url, ruta) => {
  cuentas.cargar();
  try { return await ctrl(req, res, url, ruta); } catch (e) { return fallo(res, e); }
};
const PREFIJOS = [
  ['/api/aula/', require('./routes/aula')],
  ['/api/auth/', conCuentas(require('./routes/auth'))],
  ['/api/cuenta', conCuentas(require('./routes/cuenta'))],
  ['/api/clases', conCuentas(require('./routes/clases'))],
  ['/api/tareas', conCuentas(require('./routes/tareas'))],
  ['/api/galeria', conCuentas(require('./routes/galeria'))]
];

/* Devuelve true si la petición era para la API (y ya se ha respondido) */
async function atenderAPI(req, res, url, ruta) {
  if (!ruta.startsWith('/api/')) return false;
  const exacta = EXACTAS[ruta];
  if (exacta) { await exacta(req, res, url, ruta); return true; }
  if (CUENTAS) for (const [p, ctrl] of PREFIJOS) if (ruta.startsWith(p)) { await ctrl(req, res, url, ruta); return true; }
  json(res, 404, { error: 'No existe esta dirección de la API.' });
  return true;
}

module.exports = { atenderAPI };
