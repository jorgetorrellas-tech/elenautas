'use strict';
/* GET /api/salud · estado del servidor y funciones activas (la página lo consulta al cargar) */
const C = require('../../config');
const voz = require('../../services/voz');
const oauth = require('../../services/oauth');
const ia = require('../../services/ia');
const { json, soloMetodos } = require('../middlewares/respuestas');

module.exports = async function salud(req, res) {
  if (!soloMetodos(req, res, ['GET', 'HEAD'])) return;
  const vz = voz.info();
  return json(res, 200, { ok: true, version: C.version, contacto: C.CONTACTO, tablon: C.TABLON, ofertas: true, ia: ia.activo(), cuentas: C.CUENTAS, aula: C.CUENTAS, proveedores: C.CUENTAS ? oauth.activos() : {}, voz: vz.activa ? { formato: vz.formato, voces: vz.lista } : false, legal: C.LEGAL });
};
