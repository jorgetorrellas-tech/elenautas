'use strict';
/* Modelo del aula en la base de datos: mensajes de todos los chats, lo que se hace con ellos, y el estado de cada aula y cada pizarra.
   Los mensajes se guardan todos durante CHAT_DIAS días (30); en la memoria del servidor solo están los últimos de cada canal. */
const bd = require('./bd');

const deFila = (f) => { const m = { id: f.id, de: f.autor, n: f.autor_nombre || '', tx: f.texto, t: f.fecha, p: f.de_profesor }; if (f.oculto) m.oc = 1; if (f.cambiado) m.e = f.cambiado; return m; };

/* ---------- mensajes ---------- */
function leerMensajes(maximo) {
  const M = {};
  const L = bd.todas('SELECT * FROM (SELECT *, row_number() OVER (PARTITION BY clase, canal ORDER BY fecha DESC) AS orden FROM mensajes) WHERE orden <= ? ORDER BY fecha', maximo);
  for (const f of L) { const c = M[f.clase] = M[f.clase] || {}; (c[f.canal] = c[f.canal] || []).push(deFila(f)); }
  return M;
}
function guardarMensaje(clase, canal, m) {
  bd.insertar('mensajes', { id: m.id, clase, canal, autor: m.de, autor_nombre: m.n, texto: m.tx, fecha: m.t, de_profesor: m.p ? 1 : 0, oculto: m.oc ? 1 : 0, cambiado: m.e });
}
function ocultarMensaje(id, oculto, cuando) { bd.ejecutar('UPDATE mensajes SET oculto = ?, cambiado = ? WHERE id = ?', oculto ? 1 : 0, cuando, id); }
const deClase = (cid) => bd.todas('SELECT canal, fecha, autor_nombre, oculto, texto FROM mensajes WHERE clase = ? ORDER BY canal, fecha', cid);
const dePersona = (uid) => bd.todas('SELECT clase, canal, fecha, texto FROM mensajes WHERE autor = ? ORDER BY fecha', uid);
const total = () => bd.una('SELECT count(*) AS n FROM mensajes').n;

/* Avisos al profesor, mensajes ocultados o recuperados y personas silenciadas */
function anotar(clase, tipo, autor, x) { bd.insertar('chat_eventos', Object.assign({ clase, tipo, autor, fecha: Date.now() }, x)); }

/* ---------- equipos, salas, archivos y pizarras ---------- */
function leerAulas() {
  const clases = {};
  for (const f of bd.leerTabla('aula')) clases[f.clase] = JSON.parse(f.datos);
  return { clases, leidosDesde: Number(bd.ajuste('leidosDesde')) || 0 };
}
function guardarAulas(A) { bd.sincronizar({ aula: Object.entries(A.clases).map(([clase, d]) => ({ clase, datos: JSON.stringify(d) })) }); }
function leerPizarras() { const P = {}; for (const f of bd.leerTabla('pizarras')) P[f.sala] = JSON.parse(f.datos); return P; }
function guardarPizarras(P) { bd.sincronizar({ pizarras: Object.entries(P).map(([sala, d]) => ({ sala, datos: JSON.stringify(d) })) }); }

/* ---------- bajas ---------- */
function purgarUsuario(uid) {
  bd.transaccion(() => {
    bd.ejecutar('DELETE FROM chat_eventos WHERE autor = ? OR afectado = ? OR mensaje IN (SELECT id FROM mensajes WHERE autor = ?)', uid, uid, uid);
    bd.ejecutar('DELETE FROM mensajes WHERE autor = ?', uid);
  });
}
function purgarClase(cid) {
  bd.transaccion(() => { bd.ejecutar('DELETE FROM chat_eventos WHERE clase = ?', cid); bd.ejecutar('DELETE FROM mensajes WHERE clase = ?', cid); });
}

/* Retención: los mensajes de los chats, lo que se hizo con ellos y las charlas con Eñe se guardan CHAT_DIAS días */
function purgarAntiguos(antes) {
  return bd.transaccion(() => ({
    eventos: Number(bd.ejecutar('DELETE FROM chat_eventos WHERE fecha < ? OR mensaje IN (SELECT id FROM mensajes WHERE fecha < ?)', antes, antes).changes),
    mensajes: Number(bd.ejecutar('DELETE FROM mensajes WHERE fecha < ?', antes).changes),
    ene: Number(bd.ejecutar("DELETE FROM asistente WHERE fecha < ? AND herramienta LIKE 'chat%'", antes).changes)
  }));
}

module.exports = { purgarAntiguos, leerMensajes, guardarMensaje, ocultarMensaje, deClase, dePersona, total, anotar, leerAulas, guardarAulas, leerPizarras, guardarPizarras, purgarUsuario, purgarClase };
