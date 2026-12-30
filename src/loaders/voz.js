'use strict';
/* Voz neuronal: comprueba al arrancar si están los modelos y Piper */
const voz = require('../services/voz');

module.exports = function cargarVoz() {
  const vzi = voz.comprobar();
  console.log(vzi.activa ? 'Voz neuronal activa: ' + vzi.voces.join(', ') + ' (' + vzi.formato + ')' : 'Voz neuronal desactivada: ' + vzi.motivo + '. Se usará la voz del navegador.');
};
