#!/usr/bin/env node
'use strict';
/*
 * Consulta de la base de datos (datos/elenautas.db). Se puede usar con el servidor en marcha.
 *
 *   npm run datos                        → cuántas filas hay de cada cosa
 *   npm run datos -- usuarios            → las últimas 30 filas: usuarios, notas, tareas, entregas, ejercicios, chats, tablero, correos o contacto
 *   npm run datos -- ejercicios Ana      → solo las filas en las que aparece «Ana»
 *   npm run datos -- exportar            → un archivo CSV de cada cosa, para Excel, en datos/exportado/
 *   npm run datos -- copia               → copia de seguridad completa en datos/copias/
 *
 * Las contraseñas no se muestran ni se exportan: solo existe su hash, que no se puede deshacer.
 */
const fs = require('node:fs');
const path = require('node:path');
const bd = require('../src/models/bd');
const { DATOS, CHAT_DIAS } = require('../src/config');

const VISTAS = ['usuarios', 'notas', 'tareas', 'entregas', 'ejercicios', 'chats', 'tablero', 'correos', 'contacto'];
const [orden = 'resumen', ...resto] = process.argv.slice(2);
const contiene = (f, q) => Object.values(f).some((v) => v != null && String(v).toLowerCase().includes(q));
// un texto que empieza por = + - @ se ejecutaría como fórmula en la hoja de cálculo
const celda = (v) => { let s = v == null ? '' : String(v); if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };

if (!bd.existe()) {
  console.error('Todavía no hay base de datos: se crea la primera vez que arranca el servidor (npm start).');
  process.exit(1);
}
try {
  if (orden === 'resumen') {
    const n = (t, donde) => bd.una('SELECT count(*) AS n FROM ' + t + (donde ? ' WHERE ' + donde : '')).n;
    console.log('Base de datos: ' + bd.ARCHIVO + ' (' + (fs.statSync(bd.ARCHIVO).size / 1048576).toFixed(1) + ' MB)\n');
    for (const [t, v] of [
      ['Personas', n('usuarios') + ' (profesores: ' + n('usuarios', "tipo = 'profesor'") + ', alumnos: ' + n('usuarios', "tipo = 'alumno'") + ')'],
      ['Clases', n('clases')], ['Tareas', n('tareas') + ' (retiradas: ' + n('tareas', 'borrada IS NOT NULL') + ')'],
      ['Entregas y correcciones', n('tarea_historial')], ['Tareas corregidas', n('tarea_estados', 'revision_fecha IS NOT NULL')],
      ['Ejercicios respondidos', n('ejercicios', 'correcta IS NOT NULL') + ' · textos, partidas y puntos: ' + n('ejercicios', 'correcta IS NULL')],
      ['Archivos entregados', n('entrega_archivos') + ' (' + (bd.una('SELECT coalesce(sum(bytes), 0) AS b FROM entrega_archivos').b / 1048576).toFixed(1) + ' MB)'],
      ['Peticiones al asistente', n('asistente')], ['Mensajes de chat', n('mensajes') + ' (se guardan ' + CHAT_DIAS + ' días)'], ['Avisos y moderación', n('chat_eventos')],
      ['Tablero de las clases', n('tablero') + ' (en la galería pública: ' + n('tablero', 'publicado IS NOT NULL') + ')'],
      ['Correos enviados', n('correos', "estado = 'enviado'") + ' (con fallos: ' + n('correos', "estado = 'fallido'") + ', pendientes: ' + n('correos', "estado = 'pendiente'") + ')'],
      ['Mensajes de contacto', n('contacto')]
    ]) console.log('  ' + t.padEnd(26) + v);
    console.log('\nPara ver las filas: npm run datos -- ' + VISTAS.join(' | '));
  } else if (VISTAS.includes(orden)) {
    const q = resto.join(' ').toLowerCase(), L = bd.todas('SELECT * FROM ver_' + orden).filter((f) => !q || contiene(f, q));
    for (const f of L.slice(-30)) console.log(Object.entries(f).filter(([, v]) => v != null && v !== '').map(([k, v]) => k + ': ' + v).join(' · ') + '\n');
    console.log(L.length + (L.length === 1 ? ' fila' : ' filas') + (L.length > 30 ? ' (se ven las últimas 30; «npm run datos -- exportar» las saca todas)' : '') + '.');
  } else if (orden === 'exportar') {
    const dir = path.join(DATOS, 'exportado');
    fs.mkdirSync(dir, { recursive: true });
    for (const v of VISTAS) {
      const L = bd.todas('SELECT * FROM ver_' + v), cab = bd.todas('SELECT name FROM pragma_table_info(?)', 'ver_' + v).map((c) => c.name);
      fs.writeFileSync(path.join(dir, v + '.csv'), '﻿' + [cab.map(celda).join(';')].concat(L.map((f) => cab.map((c) => celda(f[c])).join(';'))).join('\r\n') + '\r\n');
      console.log('  ' + v + '.csv: ' + L.length + ' filas');
    }
    console.log('En ' + dir + '. Contienen datos personales: bórralos cuando no los necesites.');
  } else if (orden === 'copia') {
    const dir = path.join(DATOS, 'copias');
    fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, 'elenautas-' + new Date().toISOString().slice(0, 19).replace('T', '-').replace(/:/g, '') + '.db');
    bd.copia(f);
    console.log('Copia guardada en ' + f + '.\nPara recuperarla: para el servidor y cópiala encima de ' + bd.ARCHIVO + '. Los archivos están aparte: los de las clases en datos/archivos/, los de las entregas en datos/entregas/ y las fotos del tablero en datos/tablero/.');
  } else {
    console.error('Orden desconocida: ' + orden + '. Usa ' + VISTAS.join(', ') + ', exportar o copia.');
    process.exitCode = 1;
  }
} finally { bd.cerrar(); }
