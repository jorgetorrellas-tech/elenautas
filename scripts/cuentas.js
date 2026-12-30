#!/usr/bin/env node
'use strict';
/* Resumen de las cuentas: npm run cuentas (para ver los datos, npm run datos) */
if (!require('../src/models/bd').existe()) {
  console.error('Todavía no hay base de datos: se crea la primera vez que arranca el servidor (npm start).');
  process.exit(1);
}
const cuentas = require('../src/services/cuentas');
const r = cuentas.resumenAdmin();
console.log('Cuentas de ELEnautas');
console.log('  Personas usuarias: ' + r.usuarios + ' (profesores: ' + r.profesores + ', alumnos: ' + r.alumnos + ', de ellos menores de 14 con cuenta de clase: ' + r.menores + ')');
console.log('  Clases: ' + r.clases + ' · Tareas: ' + r.tareas);
