'use strict';
/* /api/galeria · trabajos de las clases que el profesor ha publicado (sin nombres); /api/galeria/:id/foto · su foto */
const tablero = require('../../services/tablero');
const { json, soloMetodos } = require('../middlewares/respuestas');
const { servir } = require('../../services/subidas');

module.exports = async function rutaGaleria(req, res, url, ruta) {
  if (!soloMetodos(req, res, ['GET', 'HEAD'])) return;
  if (ruta === '/api/galeria') return json(res, 200, { trabajos: tablero.galeria() });
  const a = ruta.match(/^\/api\/galeria\/([0-9a-f]{12})\/foto$/);
  if (!a) return json(res, 404, { error: 'No existe esta dirección de la API.' });
  const x = tablero.fotoPublica(a[1]);
  return servir(req, res, x.ruta, { nombre: x.nombre, tipo: x.tipo, ext: x.ext, verEnLinea: true, cache: 'public, max-age=3600' });
};
