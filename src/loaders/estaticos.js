'use strict';
/* Archivos de la carpeta public: se leen y se comprimen (brotli y gzip) una vez y quedan en memoria */
const fsp = require('node:fs/promises');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');
const { PUBLICO } = require('../config');

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml; charset=utf-8'
};
const COMPRIMIBLES = new Set(['.html', '.css', '.js', '.json', '.txt', '.svg']);
const cache = new Map();

async function cargar(ruta) {
  const st = await fsp.stat(ruta);
  if (!st.isFile()) throw Object.assign(new Error('No es un archivo'), { code: 'ENOENT' });
  const previo = cache.get(ruta);
  if (previo && previo.mtime === st.mtimeMs) return previo;
  const cuerpo = await fsp.readFile(ruta);
  const ext = path.extname(ruta).toLowerCase();
  const e = {
    mtime: st.mtimeMs,
    ext,
    cuerpo,
    tipo: TIPOS[ext] || 'application/octet-stream',
    etag: '"' + crypto.createHash('sha1').update(cuerpo).digest('base64url').slice(0, 27) + '"'
  };
  if (COMPRIMIBLES.has(ext) && cuerpo.length > 1024) {
    e.br = zlib.brotliCompressSync(cuerpo, {
      params: {
        [zlib.constants.BROTLI_PARAM_QUALITY]: 9,
        [zlib.constants.BROTLI_PARAM_SIZE_HINT]: cuerpo.length
      }
    });
    e.gz = zlib.gzipSync(cuerpo, { level: 9 });
  }
  cache.set(ruta, e);
  return e;
}

function cacheControl(ext, rel) {
  if (ext === '.html') return 'no-cache';
  if (rel && rel.startsWith('/app/')) return 'public, max-age=31536000, immutable';
  if (rel && /^\/(scripts|styles)\//.test(rel)) return 'no-cache';   // modo desarrollo: archivos sueltos
  if (ext === '.woff2') return 'public, max-age=31536000, immutable';
  return 'public, max-age=3600';
}

async function servirArchivo(req, res, rel) {
  let p;
  try { p = decodeURIComponent(rel); } catch { return false; }
  if (p.includes('\0')) return false;
  const ruta = path.normalize(path.join(PUBLICO, p));
  if (ruta !== PUBLICO && !ruta.startsWith(PUBLICO + path.sep)) return false;
  let e;
  try { e = await cargar(ruta); } catch (err) {
    if (err.code === 'ENOENT' || err.code === 'EISDIR' || err.code === 'ENOTDIR') return false;
    throw err;
  }
  res.setHeader('Content-Type', e.tipo);
  res.setHeader('Cache-Control', cacheControl(e.ext, rel));
  res.setHeader('ETag', e.etag);
  if (e.gz) res.setHeader('Vary', 'Accept-Encoding');
  if (req.headers['if-none-match'] === e.etag) {
    res.statusCode = 304;
    res.end();
    return true;
  }
  const acepta = String(req.headers['accept-encoding'] || '');
  let cuerpo = e.cuerpo;
  if (e.br && /\bbr\b/.test(acepta)) { cuerpo = e.br; res.setHeader('Content-Encoding', 'br'); }
  else if (e.gz && /\bgzip\b/.test(acepta)) { cuerpo = e.gz; res.setHeader('Content-Encoding', 'gzip'); }
  res.setHeader('Content-Length', cuerpo.length);
  res.statusCode = 200;
  res.end(req.method === 'HEAD' ? undefined : cuerpo);
  return true;
}

const indice = () => cargar(path.join(PUBLICO, 'index.html'));

module.exports = { cargar, servirArchivo, indice };
