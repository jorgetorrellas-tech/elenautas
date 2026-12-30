'use strict';
/* Los mensajes de los chats del aula virtual y las charlas con Eñe se guardan CHAT_DIAS días (30 por defecto).
   Al arrancar y luego cada seis horas se borran los más antiguos. Las tareas, entregas, notas y correos no se borran. */
const { CUENTAS, CHAT_DIAS } = require('../config');

module.exports = {
  nombre: 'limpiar-chats',
  cada: 6 * 3600e3,
  alArrancar: 15e3,
  activo: () => CUENTAS,
  tarea: () => {
    const n = require('../services/aula').olvidarAntiguos(Date.now() - CHAT_DIAS * 864e5);
    if (n.mensajes || n.ene) console.log(new Date().toISOString(), 'Chats: borrados ' + n.mensajes + ' mensajes y ' + n.ene + ' charlas con Eñe de hace más de ' + CHAT_DIAS + ' días.');
  }
};
