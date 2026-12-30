'use strict';
/* POST /api/ia · petición al modelo propio del asistente Eñe (si OLLAMA_URL está configurada) */
const { IA_POR_HORA } = require('../../config');
const ia = require('../../services/ia');
const { json, soloMetodos } = require('../middlewares/respuestas');
const { cuerpoJSON } = require('../middlewares/seguridad');
const { cupo } = require('../middlewares/cupos');
const { ipDe } = require('../middlewares/red');

module.exports = async function rutaIA(req, res) {
  if (!soloMetodos(req, res, ['POST'])) return;
  if (!ia.activo()) return json(res, 501, { error: 'Este servidor no tiene un modelo de lenguaje configurado.' });
  const d = await cuerpoJSON(req, res);
  if (!d) return;
  const prompt = String(d.prompt || '').slice(0, 8000);
  if (prompt.length < 10) return json(res, 400, { error: 'Petición vacía.' });
  if (!cupo('ia:' + ipDe(req), IA_POR_HORA)) return json(res, 429, { error: 'Demasiadas peticiones seguidas. Espera un rato.' });
  const r = await ia.preguntar(prompt);
  return json(res, r.estado, r.datos);
};
