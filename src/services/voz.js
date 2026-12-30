'use strict';
/*
 * Voz neuronal gratuita para todos los audios de ELEnautas (Piper).
 *
 * Se activa sola si en la carpeta voz/ están los modelos (npm run voz:instalar los descarga)
 * y Python tiene instalado piper-tts. Si falta algo, la página usa la mejor voz del navegador.
 * Cada frase generada se guarda en datos/voz-cache para no volver a calcularla.
 */
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawn, spawnSync } = require('node:child_process');
const { DATOS, VOZ_DIR, VOZ_TRABAJADOR } = require('../config');

const CARPETA = VOZ_DIR;
const CACHE = path.join(DATOS, 'voz-cache');
const VENV_PY = process.platform === 'win32' ? path.join(CARPETA, '.venv', 'Scripts', 'python.exe') : path.join(CARPETA, '.venv', 'bin', 'python');
const PYTHON = process.env.PYTHON || (fs.existsSync(VENV_PY) ? VENV_PY : (process.platform === 'win32' ? 'python' : 'python3'));
const MAX_CACHE_MB = Number(process.env.VOZ_CACHE_MB) || 800;

const { VOCES, PROSODIA } = require('../config/voces');

let estado = { activa: false, motivo: 'sin comprobar', voces: [] };
let ffmpeg = false;
let trab = null, listo = null, pendientes = new Map(), buffer = '';

function comprobar() {
  const voces = Object.entries(VOCES).filter(([, v]) => fs.existsSync(path.join(CARPETA, v.modelo + '.onnx'))).map(([k]) => k);
  if (!voces.length) { estado = { activa: false, motivo: 'faltan los modelos de voz (npm run voz:instalar)', voces: [] }; return estado; }
  const py = spawnSync(PYTHON, ['-c', 'import piper_tts'], { encoding: 'utf8', timeout: 20000 });
  const py2 = py.status === 0 ? py : spawnSync(PYTHON, ['-c', 'import piper'], { encoding: 'utf8', timeout: 20000 });
  if (py2.status !== 0) { estado = { activa: false, motivo: 'falta piper-tts en Python (npm run voz:instalar)', voces: [] }; return estado; }
  ffmpeg = spawnSync('ffmpeg', ['-version'], { timeout: 10000 }).status === 0;
  estado = { activa: true, motivo: '', voces, formato: ffmpeg ? 'mp3' : 'wav' };
  return estado;
}

function arrancar() {
  if (trab) return listo;
  trab = spawn(PYTHON, [VOZ_TRABAJADOR, CARPETA], { stdio: ['pipe', 'pipe', 'inherit'] });
  listo = new Promise((ok, mal) => {
    const t = setTimeout(() => mal(new Error('La voz no ha arrancado a tiempo.')), 60000);
    trab.stdout.on('data', (d) => {
      buffer += d.toString('utf8');
      let i;
      while ((i = buffer.indexOf('\n')) >= 0) {
        const linea = buffer.slice(0, i); buffer = buffer.slice(i + 1);
        let j; try { j = JSON.parse(linea); } catch { continue; }
        if (j.listo) { clearTimeout(t); ok(); continue; }
        const p = pendientes.get(j.id);
        if (p) { pendientes.delete(j.id); j.ok ? p.ok() : p.mal(new Error(j.error || 'Error de voz')); }
      }
    });
  });
  trab.on('exit', () => {
    for (const p of pendientes.values()) p.mal(new Error('El proceso de voz se ha cerrado.'));
    pendientes.clear(); trab = null; listo = null; buffer = '';
  });
  return listo;
}

/* Una sola síntesis a la vez para no saturar el procesador; las peticiones esperan su turno */
let turno = Promise.resolve();
function sintetizar(v, texto, velocidad, salida) {
  const trabajo = turno.then(async () => {
    await arrancar();
    const id = crypto.randomBytes(6).toString('hex');
    await new Promise((ok, mal) => {
      pendientes.set(id, { ok, mal });
      trab.stdin.write(JSON.stringify({ id, voz: v.modelo, hablante: v.hablante, texto, salida, velocidad, prosodia: PROSODIA }) + '\n');
      setTimeout(() => { if (pendientes.has(id)) { pendientes.delete(id); mal(new Error('La voz ha tardado demasiado.')); } }, 60000);
    });
  });
  turno = trabajo.catch(() => {});
  return trabajo;
}

function aMp3(wav, mp3) {
  return new Promise((ok, mal) => {
    const p = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '48k', mp3], { stdio: 'ignore' });
    p.on('exit', (c) => (c === 0 ? ok() : mal(new Error('ffmpeg ha fallado'))));
    p.on('error', mal);
  });
}

const normalizar = (t) => String(t || '').replace(/\s+/g, ' ').trim().slice(0, 600);

/* Devuelve la ruta del archivo de audio (generándolo si hace falta) */
async function audio(clave, texto, velocidad, puedeGenerar) {
  if (!estado.activa) throw Object.assign(new Error('La voz neuronal no está instalada.'), { estado: 501 });
  const v = VOCES[clave] && estado.voces.includes(clave) ? VOCES[clave] : VOCES[estado.voces[0]];
  const t = normalizar(texto);
  if (!t) throw Object.assign(new Error('No hay texto.'), { estado: 400 });
  const vel = Math.max(0.6, Math.min(1.4, Number(velocidad) || 1));
  const ext = ffmpeg ? 'mp3' : 'wav';
  const nombre = crypto.createHash('sha1').update(['v21', clave, vel.toFixed(2), t].join('|')).digest('hex');
  const dir = path.join(CACHE, nombre.slice(0, 2));
  const final = path.join(dir, nombre + '.' + ext);
  try { await fsp.access(final); return { archivo: final, ext }; } catch { /* hay que generarlo */ }
  if (puedeGenerar && !puedeGenerar()) throw Object.assign(new Error('Demasiadas peticiones de audio nuevas. Espera un poco.'), { estado: 429 });
  await fsp.mkdir(dir, { recursive: true });
  const wav = path.join(dir, nombre + '.wav');
  await sintetizar(v, t, vel, wav);
  if (ffmpeg) { await aMp3(wav, final); await fsp.unlink(wav).catch(() => {}); }
  limpiarCache();
  return { archivo: final, ext };
}

/* Si la caché supera el máximo, se borran los audios más antiguos */
let limpiando = false, ultimaLimpieza = 0;
async function limpiarCache() {
  if (limpiando || Date.now() - ultimaLimpieza < 10 * 60e3) return;
  limpiando = true; ultimaLimpieza = Date.now();
  try {
    const todos = [];
    for (const d of await fsp.readdir(CACHE).catch(() => [])) {
      for (const f of await fsp.readdir(path.join(CACHE, d)).catch(() => [])) {
        const r = path.join(CACHE, d, f); const s = await fsp.stat(r).catch(() => null);
        if (s) todos.push({ r, t: s.atimeMs, b: s.size });
      }
    }
    let total = todos.reduce((a, x) => a + x.b, 0);
    todos.sort((a, b) => a.t - b.t);
    while (total > MAX_CACHE_MB * 1048576 && todos.length) { const x = todos.shift(); total -= x.b; await fsp.unlink(x.r).catch(() => {}); }
  } finally { limpiando = false; }
}

function info() { return Object.assign({}, estado, { lista: estado.voces.map((k) => ({ id: k, nombre: VOCES[k].nombre, zona: VOCES[k].zona, g: VOCES[k].g })) }); }
function cerrar() { if (trab) try { trab.kill(); } catch { /* nada */ } }

module.exports = { comprobar, audio, info, cerrar, VOCES };
