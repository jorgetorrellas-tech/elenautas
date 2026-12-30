'use strict';
/* /api/cuenta… · registro, entrada, contraseña olvidada, salida, datos, perfil, contraseña, progreso, ejercicios hechos, unirse a una clase y baja */
const cuentas = require('../../services/cuentas');
const oauth = require('../../services/oauth');
const { json, soloMetodos } = require('../middlewares/respuestas');
const { post, mismoOrigen } = require('../middlewares/seguridad');
const { ponerSesion, tokenDe, usuarioDe } = require('../middlewares/sesion');
const { cupo } = require('../middlewares/cupos');
const { ipDe } = require('../middlewares/red');
const correo = require('../../services/correo');
const { enviarRecuperacion } = require('../../services/recuperar');

module.exports = async function rutaCuenta(req, res, url, ruta) {
  const ip = ipDe(req), u = usuarioDe(req);
  if (ruta === '/api/cuenta') {
    if (u) cuentas.anotarVisita(u);
    return json(res, 200, { usuario: cuentas.publico(u), proveedores: oauth.activos(), aviso: cuentas.VERSION_AVISO });
  }
  if (ruta === '/api/cuenta/registro') {
    const d = await post(req, res); if (!d) return;
    if (!cupo('reg:' + ip, 10)) return json(res, 429, { error: 'Demasiados registros desde esta conexión. Prueba más tarde.' });
    const nu = cuentas.registrar(d);
    ponerSesion(req, res, cuentas.crearSesion(nu)); cuentas.anotarVisita(nu);
    return json(res, 201, { usuario: cuentas.publico(nu) });
  }
  if (ruta === '/api/cuenta/entrar' || ruta === '/api/cuenta/entrar-clase') {
    const d = await post(req, res); if (!d) return;
    if (!cupo('ent:' + ip, 30)) return json(res, 429, { error: 'Demasiados intentos. Espera un rato y vuelve a probar.' });
    const nu = ruta.endsWith('clase') ? cuentas.entrarClase(d.codigo, d.usuario, d.clave) : cuentas.entrar(d.correo, d.clave);
    ponerSesion(req, res, cuentas.crearSesion(nu)); cuentas.anotarVisita(nu);
    return json(res, 200, { usuario: cuentas.publico(nu) });
  }
  /* contraseña olvidada: la respuesta es la misma haya o no cuenta con ese correo */
  if (ruta === '/api/cuenta/olvido') {
    const d = await post(req, res); if (!d) return;
    if (!cupo('olv:' + ip, 6)) return json(res, 429, { error: 'Demasiadas peticiones desde esta conexión. Prueba dentro de una hora.' });
    const activo = correo.activo();
    if (activo) {
      const r = cuentas.pedirRecuperacion(d.correo);
      if (r && cupo('olvc:' + r.u.id, 3)) enviarRecuperacion(r.u, r.token).catch((e) => console.error('Correo de recuperación:', e.message));
    }
    return json(res, 200, { ok: true, correo: activo });
  }
  if (ruta === '/api/cuenta/restablecer') {
    const d = await post(req, res); if (!d) return;
    if (!cupo('res:' + ip, 20)) return json(res, 429, { error: 'Demasiados intentos. Espera un rato y vuelve a probar.' });
    const nu = cuentas.restablecer(d.token, d.clave);
    ponerSesion(req, res, cuentas.crearSesion(nu)); cuentas.anotarVisita(nu);
    return json(res, 200, { usuario: cuentas.publico(nu) });
  }
  if (ruta === '/api/cuenta/salir') {
    if (req.method !== 'POST') return json(res, 405, { error: 'Método no permitido.' });
    if (!mismoOrigen(req)) return json(res, 403, { error: 'Origen no permitido.' });
    cuentas.cerrarSesion(tokenDe(req)); ponerSesion(req, res, '');
    return json(res, 200, { ok: true });
  }
  if (!u) return json(res, 401, { error: 'Entra en tu cuenta para continuar.' });
  if (ruta === '/api/cuenta/datos') {
    const cuerpo = Buffer.from(JSON.stringify(cuentas.exportar(u), null, 1));
    res.statusCode = 200; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Disposition', 'attachment; filename="mis-datos-elenautas.json"');
    return res.end(cuerpo);
  }
  if (ruta === '/api/cuenta/completar') { const d = await post(req, res); if (!d) return; return json(res, 200, { usuario: cuentas.publico(cuentas.completar(u, d)) }); }
  if (ruta === '/api/cuenta/clave') { const d = await post(req, res); if (!d) return; await cuentas.cambiarClave(u, d.actual, d.nueva); ponerSesion(req, res, cuentas.crearSesion(u)); return json(res, 200, { ok: true }); }
  if (ruta === '/api/cuenta/progreso') { const d = await post(req, res); if (!d) return; if (!cupo('pro:' + u.id, 600)) return json(res, 429, { error: 'Demasiadas actualizaciones.' }); return json(res, 200, cuentas.progreso(u, d)); }
  if (ruta === '/api/cuenta/ejercicios') { const d = await post(req, res); if (!d) return; if (!cupo('eje:' + u.id, 900)) return json(res, 429, { error: 'Demasiados ejercicios seguidos.' }); return json(res, 200, cuentas.anotarEjercicios(u, d)); }
  if (ruta === '/api/cuenta/unirse') { const d = await post(req, res); if (!d) return; const c = cuentas.unirse(u, d.codigo); return json(res, 200, { clase: { id: c.id, nombre: c.nombre }, usuario: cuentas.publico(u) }); }
  if (ruta === '/api/cuenta/baja') { const d = await post(req, res); if (!d) return; cuentas.darseDeBaja(u, d.clave); ponerSesion(req, res, ''); return json(res, 200, { ok: true }); }
  return json(res, 404, { error: 'No existe esta dirección de la API.' });
};
