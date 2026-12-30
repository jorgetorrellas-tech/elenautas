'use strict';
/* Sesión de la cuenta en una cookie HttpOnly (elenautas_s).
   COOKIE0 es el nombre de versiones anteriores: se sigue leyendo para no cerrar sesiones abiertas y se borra en cuanto el servidor vuelve a escribir la sesión. */
const COOKIE = 'elenautas_s', COOKIE0 = 'le_s';
const cuentas = require('../../services/cuentas');
const { esSeguro } = require('./red');
const { json } = require('./respuestas');

function leerCookie(req, nombre) {
  const c = String(req.headers.cookie || '');
  for (const p of c.split(';')) { const i = p.indexOf('='); if (i > 0 && p.slice(0, i).trim() === nombre) return decodeURIComponent(p.slice(i + 1).trim()); }
  return '';
}
function ponerSesion(req, res, token) {
  const partes = [COOKIE + '=' + (token ? encodeURIComponent(token) : ''), 'Path=/', 'HttpOnly', 'SameSite=Lax', token ? 'Max-Age=' + 30 * 86400 : 'Max-Age=0'];
  if (esSeguro(req)) partes.push('Secure');
  const c = [partes.join('; ')];
  if (leerCookie(req, COOKIE0)) c.push(COOKIE0 + '=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
  res.setHeader('Set-Cookie', c);
}
const tokenDe = (req) => leerCookie(req, COOKIE) || leerCookie(req, COOKIE0);
function usuarioDe(req) { return cuentas.deSesion(tokenDe(req)); }

/* Devuelve el usuario o responde 401 */
function necesitaUsuario(req, res, mensaje) {
  const u = usuarioDe(req);
  if (!u) json(res, 401, { error: mensaje || 'Entra en tu cuenta para continuar.' });
  return u;
}

module.exports = { leerCookie, ponerSesion, tokenDe, usuarioDe, necesitaUsuario };
