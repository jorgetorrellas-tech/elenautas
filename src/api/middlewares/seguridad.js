'use strict';
/* Cabeceras de seguridad, comprobación del origen y lectura segura del cuerpo de las peticiones */
const { json } = require('./respuestas');

const LIMITE_CUERPO = 20 * 1024;

function cabecerasComunes(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  // El micrófono se usa en la prueba de nivel, los dictados y el grabador de pódcast
  res.setHeader('Permissions-Policy', 'microphone=(self), camera=(self), geolocation=()');
}

function mismoOrigen(req) {
  const origen = req.headers.origin;
  if (!origen) return true;
  try { return new URL(origen).host === req.headers.host; } catch { return false; }
}

function leerCuerpo(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const partes = [];
    req.on('data', (c) => {
      total += c.length;
      if (total > LIMITE_CUERPO) { reject(Object.assign(new Error('Demasiado largo'), { estado: 413 })); req.destroy(); return; }
      partes.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(partes).toString('utf8')));
    req.on('error', reject);
  });
}

/* Lee un cuerpo JSON del mismo origen; si algo falla, responde y devuelve null */
async function cuerpoJSON(req, res) {
  if (!mismoOrigen(req)) { json(res, 403, { error: 'Origen no permitido.' }); return null; }
  if (!/^application\/json\b/i.test(String(req.headers['content-type'] || ''))) { json(res, 415, { error: 'Envía los datos en formato JSON.' }); return null; }
  try { const d = JSON.parse(await leerCuerpo(req)); if (d && typeof d === 'object') return d; } catch (e) {
    json(res, e.estado || 400, { error: e.estado === 413 ? 'Demasiado largo.' : 'No se han podido leer los datos.' }); return null;
  }
  json(res, 400, { error: 'No se han podido leer los datos.' });
  return null;
}

/* Solo acepta POST con cuerpo JSON */
async function post(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); json(res, 405, { error: 'Método no permitido.' }); return null; }
  return cuerpoJSON(req, res);
}

module.exports = { cabecerasComunes, mismoOrigen, leerCuerpo, cuerpoJSON, post };
