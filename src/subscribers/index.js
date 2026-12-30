'use strict';
/* Registra todos los suscriptores (se cargan una vez al arrancar). */
require('./aula');
require('./avisos');
require('./correo');
module.exports = require('./eventos');
