'use strict';
/* /api/auth/(google|facebook|microsoft)[/vuelta] · entrar con Google, Facebook u Outlook (OAuth 2.0) */
const cuentas = require('../../services/cuentas');
const oauth = require('../../services/oauth');
const { json } = require('../middlewares/respuestas');
const { ponerSesion, usuarioDe } = require('../middlewares/sesion');
const { baseDe } = require('../middlewares/red');

const redirigir = (res, destino) => { res.statusCode = 302; res.setHeader('Location', destino); return res.end(); };

module.exports = async function rutaAuth(req, res, url, ruta) {
  const a = ruta.match(/^\/api\/auth\/(google|facebook|microsoft)(\/vuelta)?$/);
  if (!a) return json(res, usuarioDe(req) ? 404 : 401, { error: usuarioDe(req) ? 'No existe esta dirección de la API.' : 'Entra en tu cuenta para continuar.' });
  if (!a[2]) {
    const destino = oauth.inicio(a[1], baseDe(req));
    if (!destino) return json(res, 404, { error: 'Este inicio de sesión no está activado.' });
    return redirigir(res, destino);
  }
  try {
    const perfil = await oauth.vuelta(a[1], url.searchParams, baseDe(req));
    const nu = cuentas.conProveedor(a[1], perfil);
    ponerSesion(req, res, cuentas.crearSesion(nu));
    return redirigir(res, '/cuenta' + (nu.tipo && nu.aviso ? '' : '?completar=1'));
  } catch (e) {
    return redirigir(res, '/cuenta?error=' + encodeURIComponent(e.message || 'No se ha podido entrar.'));
  }
};
