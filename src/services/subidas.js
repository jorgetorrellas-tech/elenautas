'use strict';
/* Recepción de archivos subidos desde la página: el cuerpo de la petición es el archivo tal cual,
   con su tipo en Content-Type y su nombre (codificado con encodeURIComponent) en la cabecera X-Nombre.
   Se usa para las entregas de las tareas y para el tablero de trabajos de cada clase. */
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { limpio } = require('../models/almacen');
const { TIPOS_ARCHIVO } = require('../models/aula');

const err = (estado, mensaje) => Object.assign(new Error(mensaje), { estado });
const IMAGENES = new Set(['png', 'jpg', 'webp', 'gif']);
const EN_LINEA = new Set(['pdf', 'png', 'jpg', 'webp', 'gif', 'mp3', 'm4a', 'ogg', 'wav', 'weba', 'mp4', 'webm', 'txt']);

/* Guarda el archivo en «carpeta» como <id>.<ext>. «soloImagenes»: para el tablero. Devuelve { id, nombre, ext, tipo, bytes } */
async function recibir(req, carpeta, { maxMB, soloImagenes }) {
  const tipo = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  const ext = TIPOS_ARCHIVO[tipo];
  if (!ext || (soloImagenes && !IMAGENES.has(ext))) {
    throw err(415, soloImagenes ? 'Sube una foto (JPG, PNG, WebP o GIF).' : 'Ese tipo de archivo no se admite. Sube PDF, fotos, audio, vídeo corto, texto o documentos de oficina.');
  }
  let nombre = '';
  try { nombre = decodeURIComponent(String(req.headers['x-nombre'] || '')); } catch { nombre = ''; }
  nombre = limpio(nombre.replace(/[\\/:*?"<>|]/g, '_'), 120) || ('archivo.' + ext);
  const max = maxMB * 1048576;
  if (Number(req.headers['content-length'] || 0) > max) throw err(413, 'El archivo supera los ' + maxMB + ' MB.');
  const id = crypto.randomBytes(6).toString('hex');
  await fsp.mkdir(carpeta, { recursive: true });
  const destino = path.join(carpeta, id + '.' + ext);
  const bytes = await new Promise((resolve, reject) => {
    let n = 0; const ws = fs.createWriteStream(destino, { flags: 'wx' });
    req.on('data', (b) => { n += b.length; if (n > max) { req.destroy(); ws.destroy(); reject(err(413, 'El archivo supera los ' + maxMB + ' MB.')); } });
    req.on('error', reject); ws.on('error', reject);
    req.pipe(ws); ws.on('finish', () => resolve(n));
  }).catch(async (e) => { await fsp.rm(destino, { force: true }); throw e; });
  if (!bytes) { await fsp.rm(destino, { force: true }); throw err(400, 'El archivo está vacío.'); }
  // una «foto» que no lo es no se guarda: se mira la firma de los primeros bytes
  if (IMAGENES.has(ext) && !(await esImagen(destino, ext))) { await fsp.rm(destino, { force: true }); throw err(415, 'El archivo no parece una imagen.'); }
  return { id, nombre, ext, tipo, bytes };
}
async function esImagen(ruta, ext) {
  const fh = await fsp.open(ruta, 'r');
  try {
    const b = Buffer.alloc(12); await fh.read(b, 0, 12, 0);
    if (ext === 'png') return b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    if (ext === 'jpg') return b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
    if (ext === 'gif') return b.toString('latin1', 0, 4) === 'GIF8';
    if (ext === 'webp') return b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP';
    return false;
  } finally { await fh.close(); }
}

/* Envía un archivo guardado sin que el navegador pueda ejecutar nada de él */
async function servir(req, res, ruta, { nombre, tipo, ext, verEnLinea, cache }) {
  let st;
  try { st = await fsp.stat(ruta); } catch { throw err(404, 'Ese archivo ya no está.'); }
  res.statusCode = 200;
  res.setHeader('Content-Type', tipo);
  res.setHeader('Content-Length', st.size);
  res.setHeader('Cache-Control', cache || 'private, no-store');
  res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'; sandbox");
  res.setHeader('Content-Disposition', (verEnLinea && EN_LINEA.has(ext) ? 'inline' : 'attachment') + "; filename*=UTF-8''" + encodeURIComponent(nombre));
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(ruta).pipe(res);
}

module.exports = { recibir, servir, IMAGENES };
