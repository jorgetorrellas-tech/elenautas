'use strict';
/* Cierre ordenado: para la voz, guarda lo pendiente, cierra la base de datos y cierra el servidor */
const voz = require('../services/voz');
const aula = require('../services/aula');
const cuentas = require('../services/cuentas');
const bd = require('../models/bd');

module.exports = function prepararApagado(servidor) {
  function apagar(senal) {
    console.log('\n' + senal + ' recibido: cerrando ELEnautas…');
    voz.cerrar();
    aula.vaciar(); cuentas.guardarTodo();
    servidor.close(() => { bd.cerrar(); process.exit(0); });
    setTimeout(() => { bd.cerrar(); process.exit(0); }, 3000).unref();
  }
  process.on('SIGINT', () => apagar('SIGINT'));
  process.on('SIGTERM', () => apagar('SIGTERM'));
};
