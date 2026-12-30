'use strict';
/* Modelo de los correos: cada correo que envía la web queda en la tabla correos con su texto, a quién iba,
   cuántas veces se ha intentado y si el servidor de correo lo ha aceptado. Se consultan con «npm run datos -- correos». */
const bd = require('./bd');

/* Lo apunta antes de enviarlo: si el servidor se apaga a mitad, se sabe que quedó pendiente */
function anotar(m, tipo, usuario) {
  return Number(bd.insertar('correos', { tipo, para: m.para, usuario: usuario || null, asunto: m.asunto, texto: m.texto, estado: 'pendiente', intentos: 0, creado: Date.now() }).lastInsertRowid);
}
function resultado(id, error) {
  if (error) bd.ejecutar("UPDATE correos SET intentos = intentos + 1, estado = 'fallido', error = ? WHERE id = ?", String(error).slice(0, 500), id);
  else bd.ejecutar("UPDATE correos SET intentos = intentos + 1, estado = 'enviado', error = NULL, enviado = ? WHERE id = ?", Date.now(), id);
}
const dePersona = (uid, correo) => bd.todas('SELECT tipo, para, asunto, texto, estado, creado, enviado FROM correos WHERE usuario = ? OR (? IS NOT NULL AND para = ?) ORDER BY id', uid, correo || null, correo || null);
function purgarUsuario(uid, correo) { bd.ejecutar('DELETE FROM correos WHERE usuario = ? OR (? IS NOT NULL AND para = ?)', uid, correo || null, correo || null); }

module.exports = { anotar, resultado, dePersona, purgarUsuario };
