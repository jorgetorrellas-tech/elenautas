'use strict';
/* Modelo de los ejercicios: cada respuesta que da una persona con cuenta en cualquier ejercicio, juego o texto de la web,
   y cada petición al asistente Eñe. Los manda la página por lotes (client/scripts/services/registro-de-ejercicios.js). */
const bd = require('./bd');

const MAX_LOTE = 60;
const texto = (v, max) => { const s = String(v == null ? '' : v).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, ' ').trim().slice(0, max); return s || null; };
const entero = (v, max) => { const n = Math.floor(Number(v)); return v == null || v === '' || !Number.isFinite(n) ? null : Math.max(0, Math.min(max, n)); };

/* La página dice hace cuántos milisegundos ocurrió (hace): así no importa que el reloj del ordenador esté mal */
const cuando = (x, ahora) => ahora - (entero(x.hace, 7 * 864e5) || 0);

function guardar(uid, lista) {
  const L = (Array.isArray(lista) ? lista : []).slice(0, MAX_LOTE).filter((x) => x && typeof x === 'object'), ahora = Date.now();
  let n = 0;
  bd.transaccion(() => {
    for (const x of L) {
      const tipo = texto(x.tipo, 40); if (!tipo) continue;
      const fecha = cuando(x, ahora);
      if (tipo === 'asistente') bd.insertar('asistente', { usuario: uid, fecha, herramienta: texto(x.clave, 80), peticion: texto(x.enunciado, 8000), respuesta: texto(x.respuesta, 12000) });
      else bd.insertar('ejercicios', { usuario: uid, fecha, pagina: texto(x.pagina, 200), titulo: texto(x.titulo, 200), tipo, clave: texto(x.clave, 160),
        enunciado: texto(x.enunciado, 1500), respuesta: texto(x.respuesta, 12000), solucion: texto(x.solucion, 1500),
        correcta: x.correcta === true ? 1 : x.correcta === false ? 0 : null, aciertos: entero(x.aciertos, 1e5), total: entero(x.total, 1e5), puntos: entero(x.puntos, 1e5) });
      n++;
    }
  });
  return n;
}
const deUsuario = (uid) => bd.todas('SELECT fecha, pagina, titulo, tipo, clave, enunciado, respuesta, solucion, correcta, aciertos, total, puntos FROM ejercicios WHERE usuario = ? ORDER BY id', uid);
const asistenteDe = (uid) => bd.todas('SELECT fecha, herramienta, peticion, respuesta FROM asistente WHERE usuario = ? ORDER BY id', uid);

module.exports = { MAX_LOTE, guardar, deUsuario, asistenteDe };
