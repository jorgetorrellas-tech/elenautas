'use strict';
/* POST /api/conversar · «Conversa con los personajes»: réplica del personaje en su nivel y correcciones del mensaje.
   Usa el modelo del asistente Eñe (OLLAMA_URL). Solo mismo origen, con cupo por conexión (IP) y por sesión, y con un tope
   de conversaciones que esperan a la vez al modelo. Si la persona cancela o cierra la página, se deja de ocupar el modelo.
   No guarda nada: ni el texto ni el historial. */
const { CUENTAS, CONVERSAR_POR_HORA, CONVERSAR_POR_SESION } = require('../../config');
const conv = require('../../services/conversar');
const { json, soloMetodos } = require('../middlewares/respuestas');
const { cuerpoJSON } = require('../middlewares/seguridad');
const { cupo } = require('../middlewares/cupos');
const { ipDe } = require('../middlewares/red');
const { usuarioDe } = require('../middlewares/sesion');

/* sesión: la cuenta, si la persona ha entrado; si no, el identificador de conversación que genera la página */
function sesionDe(req, d) {
  if (CUENTAS) { try { const u = usuarioDe(req); if (u && u.id) return 'u:' + u.id; } catch { /* sin cuentas disponibles */ } }
  const s = String(d.sesion || '');
  return /^[a-z0-9]{8,40}$/i.test(s) ? 's:' + s : '';
}

module.exports = async function rutaConversar(req, res) {
  if (!soloMetodos(req, res, ['POST'])) return;
  if (!conv.activo()) return json(res, 501, { error: 'Este servidor no tiene un modelo de lenguaje configurado.', sinIA: true });
  const d = await cuerpoJSON(req, res);
  if (!d) return;
  const v = conv.validar(d);
  if (v.error) return json(res, 400, { error: v.error });
  /* con el modelo ocupado no se gasta cupo: se pide a la persona que lo intente en unos segundos */
  if (conv.lleno()) { res.setHeader('Retry-After', '5'); return json(res, conv.OCUPADO.estado, conv.OCUPADO.datos); }
  if (!cupo('conv:' + ipDe(req), CONVERSAR_POR_HORA)) return json(res, 429, { error: 'Has enviado muchos mensajes seguidos. Descansa un rato o practica con los guiones sin IA.' });
  const s = sesionDe(req, d);
  if (s && !cupo('convs:' + s, CONVERSAR_POR_SESION)) return json(res, 429, { error: 'Has llegado al máximo de mensajes de esta hora. Descansa un rato o practica con los guiones sin IA.' });
  /* si la conexión se cierra antes de responder (botón «Cancelar», cambio de tema o página cerrada), se corta la petición al modelo */
  const corte = new AbortController();
  const alCerrar = () => { if (!res.writableEnded) corte.abort(); };
  res.on('close', alCerrar);
  let r;
  try { r = await conv.conversar(v, { signal: corte.signal }); } finally { res.off('close', alCerrar); }
  if (corte.signal.aborted || res.destroyed) return;
  if (r.estado === 503) res.setHeader('Retry-After', '5');
  return json(res, r.estado, r.datos);
};
