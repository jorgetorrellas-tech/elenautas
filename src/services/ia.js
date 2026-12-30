'use strict';
/* Asistente Eñe con un modelo de lenguaje propio (Ollama), opcional y gratuito. */
const { OLLAMA_URL, OLLAMA_MODEL } = require('../config');

const activo = () => !!OLLAMA_URL;

/* Devuelve { estado, datos } para responder a la página.
   op (opcional, lo usa «Conversa con los personajes»): { system: instrucciones de sistema, temperatura, tiempo: ms de espera máxima,
   signal: AbortSignal para dejar de esperar (y de ocupar el modelo) si la persona cancela o cierra la página }.
   Estados de error: 499 cancelada · 502 el modelo responde mal · 503 no se puede conectar · 504 no responde a tiempo */
async function preguntar(prompt, op) {
  op = op || {};
  const ctrl = new AbortController();
  let agotado = false;
  const tm = setTimeout(() => { agotado = true; ctrl.abort(); }, op.tiempo || 180000);
  const corta = () => ctrl.abort();
  if (op.signal) { if (op.signal.aborted) ctrl.abort(); else op.signal.addEventListener('abort', corta, { once: true }); }
  const cuerpo = { model: OLLAMA_MODEL, prompt, format: 'json', stream: false, options: { temperature: op.temperatura == null ? 0.4 : op.temperatura } };
  if (op.system) cuerpo.system = op.system;
  let conectado = false;
  try {
    const r = await fetch(OLLAMA_URL + '/api/generate', { method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
    conectado = true;
    if (!r.ok) return { estado: 502, datos: { error: 'El modelo no ha respondido (' + r.status + ').' } };
    const j = await r.json();
    return { estado: 200, datos: { text: String(j.response || '') } };
  } catch (e) {
    if (op.signal && op.signal.aborted) return { estado: 499, datos: { error: 'Petición cancelada.' } };
    if (agotado) return { estado: 504, datos: { error: 'El modelo no ha respondido a tiempo.' } };
    if (conectado) return { estado: 502, datos: { error: 'El modelo no ha dado una respuesta válida.' } };
    return { estado: 503, datos: { error: 'No se ha podido conectar con el modelo de lenguaje. Inténtalo dentro de un rato.' } };
  } finally {
    clearTimeout(tm);
    if (op.signal) op.signal.removeEventListener('abort', corta);
  }
}

module.exports = { activo, preguntar };
