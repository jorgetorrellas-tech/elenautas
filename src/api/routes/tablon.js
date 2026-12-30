'use strict';
/* /api/tablon · GET: anuncios publicados · POST: propuesta de anuncio (queda pendiente de aprobación) */
const { TABLON } = require('../../config');
const tablon = require('../../services/tablon');
const eventos = require('../../subscribers/eventos');
const { json, soloMetodos } = require('../middlewares/respuestas');
const { cuerpoJSON } = require('../middlewares/seguridad');
const { cupo } = require('../middlewares/cupos');
const { ipDe } = require('../middlewares/red');
const { limpio } = require('../../models/mensaje');

async function recibirAnuncio(req, res) {
  const d = await cuerpoJSON(req, res);
  if (!d) return;
  if (limpio(d.web, 200)) return json(res, 201, { ok: true });   // campo trampa para robots
  const v = tablon.validar(d);
  if (v.errores) return json(res, 400, { error: 'Revisa: ' + v.errores.join(', ') + '.' });
  if (!cupo('tb:' + ipDe(req), 3)) return json(res, 429, { error: 'Has enviado varios anuncios seguidos. Espera un rato.' });
  try { await tablon.proponer(v.anuncio); } catch (e) { return json(res, e.estado || 500, { error: 'No se ha podido guardar el anuncio.' }); }
  eventos.emit('anuncio:propuesto', v.anuncio);
  return json(res, 201, { ok: true, pendiente: true });
}

module.exports = async function rutaTablon(req, res) {
  if (!TABLON) return json(res, 404, { error: 'El tablón está desactivado.' });
  if (req.method === 'GET' || req.method === 'HEAD') {
    const items = tablon.vigentes(tablon.leer()).map(({ id, pub, clase, nombre, perfil, tipo, modalidad, lugar, niveles, idiomas, precio, contacto }) => ({ id, pub, clase: clase || 'profe', nombre, perfil, tipo, modalidad, lugar, niveles, idiomas, precio, contacto }));
    return json(res, 200, { items });
  }
  if (req.method === 'POST') return recibirAnuncio(req, res);
  return soloMetodos(req, res, ['GET', 'HEAD', 'POST']);
};
