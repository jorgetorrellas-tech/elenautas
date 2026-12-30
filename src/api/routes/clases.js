'use strict';
/* /api/clases… · clases del profesorado: crear, ver, alumnos, quitar, nueva contraseña y borrar */
const cuentas = require('../../services/cuentas');
const { json } = require('../middlewares/respuestas');
const { post } = require('../middlewares/seguridad');
const { necesitaUsuario } = require('../middlewares/sesion');

module.exports = async function rutaClases(req, res, url, ruta) {
  const u = necesitaUsuario(req, res); if (!u) return;
  const m = req.method;
  if (ruta === '/api/clases') {
    if (m === 'GET') { const p = cuentas.publico(u); return json(res, 200, { clases: p.clases }); }
    const d = await post(req, res); if (!d) return;
    const c = cuentas.crearClase(u, d);
    return json(res, 201, { clase: cuentas.resumenClase(u, c.id) });
  }
  const a = ruta.match(/^\/api\/clases\/([0-9a-f]{12})(?:\/(alumnos|quitar|clave|borrar))?$/);
  if (a) {
    if (!a[2]) { if (m !== 'GET') return json(res, 405, { error: 'Método no permitido.' }); return json(res, 200, { clase: cuentas.resumenClase(u, a[1]) }); }
    const d = await post(req, res); if (!d) return;
    if (a[2] === 'alumnos') return json(res, 201, cuentas.crearAlumnos(u, a[1], d.nombres));
    if (a[2] === 'quitar') { cuentas.quitarAlumno(u, a[1], String(d.alumno || '')); return json(res, 200, { clase: cuentas.resumenClase(u, a[1]) }); }
    if (a[2] === 'clave') return json(res, 200, cuentas.nuevaClaveAlumno(u, a[1], String(d.alumno || '')));
    if (a[2] === 'borrar') { cuentas.borrarClase(u, a[1]); return json(res, 200, { ok: true }); }
  }
  return json(res, 404, { error: 'No existe esta dirección de la API.' });
};
