'use strict';
/* GET /api/ofertas · ofertas de trabajo vigentes */
const ofertas = require('../../services/ofertas');
const { json, soloMetodos } = require('../middlewares/respuestas');

module.exports = async function rutaOfertas(req, res) {
  if (!soloMetodos(req, res, ['GET', 'HEAD'])) return;
  const o = ofertas.leer();
  return json(res, 200, { actualizado: o.actualizado, fuente: o.fuente, items: o.items.map(({ t, c, p, ty, pl, u, f }) => ({ t, c, p, ty, pl, u, f })) });
};
