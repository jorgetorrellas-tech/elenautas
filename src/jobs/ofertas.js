'use strict';
/* Ofertas de trabajo: al arrancar (a los 10 s) y después cada hora se comprueba su edad;
   si tienen más de OFERTAS_HORAS, se descargan de nuevo de las fuentes RSS o Atom. */
const { OFERTAS_HORAS } = require('../config');
const ofertas = require('../services/ofertas');
const eventos = require('../subscribers/eventos');

let actualizando = false;

module.exports = {
  nombre: 'ofertas',
  cada: 3600e3,
  alArrancar: 10000,
  activo: () => OFERTAS_HORAS > 0,
  alDesactivado: () => console.log('Actualización automática de ofertas desactivada.'),
  alProgramar: () => console.log('Ofertas de trabajo: actualización automática cada ' + OFERTAS_HORAS + ' horas.'),
  async tarea() {
    if (actualizando || !(OFERTAS_HORAS > 0) || (ofertas.edadHoras() < OFERTAS_HORAS && !ofertas.quedanIntermediarios())) return;
    actualizando = true;
    try {
      await ofertas.actualizar((m) => console.log(new Date().toISOString(), m));
      eventos.emit('ofertas:actualizadas', ofertas.leer().items.length);
    } catch (e) { console.error('No se han podido actualizar las ofertas:', e.message); }
    finally { actualizando = false; }
  }
};
