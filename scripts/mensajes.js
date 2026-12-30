'use strict';
/*
 * Muestra los mensajes recibidos por el formulario de contacto (están en la base de datos, tabla contacto).
 *
 *   npm run mensajes            → los 20 últimos
 *   npm run mensajes -- 50      → los 50 últimos
 *   npm run mensajes -- csv     → todos, en formato CSV (para abrir con una hoja de cálculo)
 *
 * Para guardar el CSV en un archivo:  npm run --silent mensajes -- csv > mensajes.csv
 */
const bd = require('../src/models/bd');

const arg = process.argv[2] || '20';
if (!bd.existe()) { console.log('Todavía no ha llegado ningún mensaje (aún no hay base de datos: se crea al arrancar el servidor).'); process.exit(0); }

try {
  const mensajes = bd.todas('SELECT fecha, nombre, correo, perfil, motivo, mensaje FROM contacto ORDER BY fecha, id');
  if (arg === 'csv') {
    const campos = ['fecha', 'nombre', 'correo', 'perfil', 'motivo', 'mensaje'];
    // un texto que empieza por = + - @ se ejecutaría como fórmula en la hoja de cálculo
    const celda = (v) => { let s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    console.log(campos.join(';'));
    for (const m of mensajes) console.log(campos.map((c) => celda(c === 'fecha' ? new Date(m.fecha).toISOString() : m[c])).join(';'));
  } else {
    const n = Math.max(1, parseInt(arg, 10) || 20);
    const ultimos = mensajes.slice(-n);
    console.log(mensajes.length + ' mensaje(s) en total. Últimos ' + ultimos.length + ':\n');
    for (const m of ultimos) {
      console.log('──────────────────────────────────────────');
      console.log(new Date(m.fecha).toLocaleString('es-ES') + ' · ' + (m.motivo || 'sin motivo') + ' · ' + (m.perfil || ''));
      console.log('De: ' + (m.nombre || 'sin nombre') + (m.correo ? ' <' + m.correo + '>' : ''));
      console.log('');
      console.log(m.mensaje);
      console.log('');
    }
  }
} finally { bd.cerrar(); }
