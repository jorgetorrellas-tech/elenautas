'use strict';
/* POST /api/contacto · formulario «Enviar al equipo» */
const { CONTACTO } = require('../../config');
const mensaje = require('../../models/mensaje');
const contacto = require('../../services/contacto');
const { json, soloMetodos } = require('../middlewares/respuestas');
const { mismoOrigen, leerCuerpo } = require('../middlewares/seguridad');
const { demasiados, anotar } = require('../middlewares/cupos');
const { ipDe } = require('../middlewares/red');

module.exports = async function rutaContacto(req, res) {
  if (!CONTACTO) return json(res, 404, { error: 'El formulario de contacto está desactivado.' });
  if (!soloMetodos(req, res, ['POST'])) return;
  if (!mismoOrigen(req)) return json(res, 403, { error: 'Origen no permitido.' });
  if (!/^application\/json\b/i.test(String(req.headers['content-type'] || ''))) {
    return json(res, 415, { error: 'El mensaje debe enviarse en formato JSON.' });
  }
  const ip = ipDe(req);
  if (demasiados(ip)) {
    return json(res, 429, { error: 'Has enviado varios mensajes seguidos. Espera unos minutos y vuelve a intentarlo.' });
  }
  let d;
  try { d = JSON.parse(await leerCuerpo(req)); } catch (e) {
    return json(res, e.estado || 400, { error: e.estado === 413 ? 'El mensaje es demasiado largo.' : 'No se ha podido leer el mensaje.' });
  }
  if (!d || typeof d !== 'object') return json(res, 400, { error: 'No se ha podido leer el mensaje.' });
  // Campo trampa: las personas no lo ven; los robots lo rellenan
  if (mensaje.limpio(d.web, 200)) return json(res, 201, { ok: true });
  const m = mensaje.crear(d);
  if (m.error) return json(res, 400, { error: m.error });
  await contacto.guardar(m.mensaje);
  anotar(ip);
  return json(res, 201, { ok: true });
};
