'use strict';
/* Cada 15 minutos se olvidan los contadores de peticiones que ya han caducado */
const cupos = require('../api/middlewares/cupos');

module.exports = {
  nombre: 'limpiar-cupos',
  cada: cupos.VENTANA_MS,
  tarea: () => cupos.limpiar()
};
