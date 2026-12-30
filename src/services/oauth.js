'use strict';
/*
 * Entrar con Google, Facebook u Outlook (Microsoft).
 * Cada proveedor se activa solo si están sus dos variables de entorno:
 *   GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET
 *   FACEBOOK_APP_ID y FACEBOOK_APP_SECRET
 *   MICROSOFT_CLIENT_ID y MICROSOFT_CLIENT_SECRET
 * La dirección de vuelta que hay que registrar en cada proveedor es:
 *   https://TU-DOMINIO/api/auth/google/vuelta   (y lo mismo con facebook y microsoft)
 */
const crypto = require('node:crypto');

const E = process.env;
const P = {
  google: {
    nombre: 'Google', id: E.GOOGLE_CLIENT_ID, secreto: E.GOOGLE_CLIENT_SECRET, pkce: true,
    auth: E.OAUTH_GOOGLE_AUTH || 'https://accounts.google.com/o/oauth2/v2/auth',
    token: E.OAUTH_GOOGLE_TOKEN || 'https://oauth2.googleapis.com/token',
    perfil: E.OAUTH_GOOGLE_PERFIL || 'https://openidconnect.googleapis.com/v1/userinfo',
    scope: 'openid email profile',
    leer: (j) => ({ sub: j.sub, email: j.email, verificado: j.email_verified === true || j.email_verified === 'true', name: j.name })
  },
  microsoft: {
    nombre: 'Outlook', id: E.MICROSOFT_CLIENT_ID, secreto: E.MICROSOFT_CLIENT_SECRET, pkce: true,
    auth: E.OAUTH_MICROSOFT_AUTH || 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
    token: E.OAUTH_MICROSOFT_TOKEN || 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
    perfil: E.OAUTH_MICROSOFT_PERFIL || 'https://graph.microsoft.com/oidc/userinfo',
    scope: 'openid email profile',
    // Microsoft no confirma siempre el correo: se usa para el nombre, no para unir cuentas
    leer: (j) => ({ sub: j.sub, email: j.email, verificado: false, name: j.name })
  },
  facebook: {
    nombre: 'Facebook', id: E.FACEBOOK_APP_ID, secreto: E.FACEBOOK_APP_SECRET, pkce: false,
    auth: E.OAUTH_FACEBOOK_AUTH || 'https://www.facebook.com/v19.0/dialog/oauth',
    token: E.OAUTH_FACEBOOK_TOKEN || 'https://graph.facebook.com/v19.0/oauth/access_token',
    perfil: E.OAUTH_FACEBOOK_PERFIL || 'https://graph.facebook.com/me?fields=id,name,email',
    scope: 'email public_profile',
    leer: (j) => ({ sub: j.id, email: j.email, verificado: !!j.email, name: j.name })
  }
};

const activos = () => Object.fromEntries(Object.entries(P).map(([k, v]) => [k, !!(v.id && v.secreto)]));
const estados = new Map();   // state -> { prov, verifier, exp }
setInterval(() => { const a = Date.now(); for (const [k, v] of estados) if (v.exp < a) estados.delete(k); }, 60e3).unref();

const b64 = (b) => b.toString('base64url');

function inicio(prov, base) {
  const p = P[prov];
  if (!p || !p.id || !p.secreto) return null;
  const state = b64(crypto.randomBytes(24));
  const verifier = b64(crypto.randomBytes(32));
  estados.set(state, { prov, verifier, exp: Date.now() + 10 * 60e3 });
  const q = new URLSearchParams({ client_id: p.id, redirect_uri: base + '/api/auth/' + prov + '/vuelta', response_type: 'code', scope: p.scope, state });
  if (p.pkce) { q.set('code_challenge', b64(crypto.createHash('sha256').update(verifier).digest())); q.set('code_challenge_method', 'S256'); }
  if (prov === 'google') q.set('prompt', 'select_account');
  return p.auth + (p.auth.includes('?') ? '&' : '?') + q.toString();
}

async function vuelta(prov, query, base) {
  const p = P[prov];
  if (!p || !p.id) throw Object.assign(new Error('Proveedor no disponible.'), { estado: 404 });
  const st = estados.get(String(query.get('state') || ''));
  estados.delete(String(query.get('state') || ''));
  if (!st || st.prov !== prov || st.exp < Date.now()) throw Object.assign(new Error('La sesión de inicio ha caducado. Vuelve a intentarlo.'), { estado: 400 });
  if (query.get('error')) throw Object.assign(new Error('Has cancelado el inicio de sesión.'), { estado: 400 });
  const code = String(query.get('code') || '');
  if (!code) throw Object.assign(new Error('Falta el código del proveedor.'), { estado: 400 });
  const cuerpo = new URLSearchParams({ client_id: p.id, client_secret: p.secreto, code, redirect_uri: base + '/api/auth/' + prov + '/vuelta', grant_type: 'authorization_code' });
  if (p.pkce) cuerpo.set('code_verifier', st.verifier);
  const rt = await fetch(p.token, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' }, body: cuerpo, signal: AbortSignal.timeout(15000) });
  const jt = await rt.json().catch(() => ({}));
  if (!rt.ok || !jt.access_token) throw Object.assign(new Error('El proveedor no ha aceptado el inicio de sesión.'), { estado: 502 });
  const rp = await fetch(p.perfil, { headers: { Authorization: 'Bearer ' + jt.access_token, Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
  const jp = await rp.json().catch(() => ({}));
  if (!rp.ok) throw Object.assign(new Error('No se ha podido leer el perfil.'), { estado: 502 });
  return p.leer(jp);
}

module.exports = { activos, inicio, vuelta, nombres: Object.fromEntries(Object.entries(P).map(([k, v]) => [k, v.nombre])) };
