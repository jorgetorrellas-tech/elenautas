'use strict';
/* /api/tareas… · tareas en los dos sentidos: el profesor las envía, el alumno las entrega (con texto, enlace y archivos)
   y el profesor las revisa. Cada versión y cada corrección quedan en el historial. */
const cuentas = require('../../services/cuentas');
const { json } = require('../middlewares/respuestas');
const { post, mismoOrigen } = require('../middlewares/seguridad');
const { servir } = require('../../services/subidas');
const { necesitaUsuario } = require('../middlewares/sesion');
const { cupo } = require('../middlewares/cupos');

module.exports = async function rutaTareas(req, res, url, ruta) {
  const u = necesitaUsuario(req, res); if (!u) return;
  if (ruta === '/api/tareas') {
    if (req.method === 'GET') return json(res, 200, { tareas: cuentas.tareasDe(u) });
    const d = await post(req, res); if (!d) return;
    if (!cupo('tar:' + u.id, 120)) return json(res, 429, { error: 'Demasiadas tareas en poco tiempo.' });
    cuentas.crearTarea(u, d);
    return json(res, 201, { tareas: cuentas.tareasDe(u) });
  }
  // archivos de la entrega: subir (el cuerpo es el archivo), abrir, quitar; e historial de versiones y correcciones
  const f = ruta.match(/^\/api\/tareas\/([0-9a-f]{12})\/(archivos|historial)(?:\/([0-9a-f]{12})(?:\/(quitar))?)?$/);
  if (f) {
    const [, tid, sec, fid, acc] = f;
    if (sec === 'historial') return json(res, 200, { historial: cuentas.historialEntrega(u, tid, url.searchParams.get('alumno')) });
    if (!fid) {
      if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return json(res, 405, { error: 'Método no permitido.' }); }
      if (!mismoOrigen(req)) return json(res, 403, { error: 'Origen no permitido.' });
      if (!cupo('ent-sub:' + u.id, 120)) return json(res, 429, { error: 'Has subido muchos archivos seguidos. Espera un poco.' });
      return json(res, 201, { archivo: await cuentas.subirArchivoEntrega(u, tid, req) });
    }
    if (acc) { const d = await post(req, res); if (!d) return; cuentas.quitarArchivoEntrega(u, tid, fid); return json(res, 200, { tareas: cuentas.tareasDe(u) }); }
    const x = cuentas.archivoDeEntrega(u, tid, fid);
    return servir(req, res, x.ruta, { nombre: x.nombre, tipo: x.tipo, ext: x.ext, verEnLinea: url.searchParams.get('ver') === '1' });
  }
  const a = ruta.match(/^\/api\/tareas\/([0-9a-f]{12})\/(entrega|revision|borrar)$/);
  if (a) {
    const d = await post(req, res); if (!d) return;
    if (a[2] === 'entrega') cuentas.entregar(u, a[1], d);
    else if (a[2] === 'revision') cuentas.revisar(u, a[1], d);
    else cuentas.borrarTarea(u, a[1]);
    return json(res, 200, { tareas: cuentas.tareasDe(u), usuario: cuentas.publico(u) });
  }
  return json(res, 404, { error: 'No existe esta dirección de la API.' });
};
