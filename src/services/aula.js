'use strict';
/*
 * Aula virtual de ELEnautas: chat de clase, de equipo, de sala y privado alumno-profesor; equipos;
 * salas de trabajo con pizarra compartida, archivos y videollamada (WebRTC); biblioteca de clase.
 *
 * Reglas de cuidado (hay clases con menores de 14 años):
 * - El profesor de la clase puede leer todos los canales, también los privados con cada alumno.
 * - No hay mensajes privados entre alumnos.
 * - Cualquier persona puede avisar al profesor de un mensaje; el profesor puede ocultarlo y silenciar a un alumno.
 * - En las clases con menores, la videollamada empieza desactivada y el profesor solo la activa
 *   si confirma que las familias la han autorizado; los archivos de los alumnos no se ven hasta que él los aprueba.
 */
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { DATOS, limpio } = require('../models/almacen');
const bd = require('../models/bd');
const chats = require('../models/chats');
const cuentas = require('./cuentas');

const { MAX_MB, CLASE_MB, MAX_MENSAJES, MAX_TRAZOS, TIPOS_ARCHIVO } = require('../models/aula');
const CARPETA = path.join(DATOS, 'archivos');
const EN_LINEA = new Set(['pdf', 'png', 'jpg', 'webp', 'gif', 'mp3', 'm4a', 'ogg', 'wav', 'weba', 'mp4', 'webm', 'txt']);
const COLORES = ['#e4002b', '#1f6fd1', '#14b86a', '#ff7a00', '#9b3fd1', '#00a3a3', '#c2185b', '#8d6e00'];

let A = null, M = null, P = null;
const temporizadores = {};
/* Los mensajes se guardan en la base de datos al enviarlos. El estado del aula (a) y las pizarras (p), que cambian
   muchas veces seguidas, se guardan como mucho cada 1,2 segundos. */
function escribir(k) {
  clearTimeout(temporizadores[k]); delete temporizadores[k];
  try { if (k === 'a') chats.guardarAulas(A); else chats.guardarPizarras(P); } catch (e) { console.error('No se ha podido guardar el aula:', e.message); }
}
function guardar(k) { if (!temporizadores[k]) temporizadores[k] = setTimeout(() => escribir(k), 1200); }
function cargar() {
  if (A) return;
  P = chats.leerPizarras();
  M = chats.leerMensajes(MAX_MENSAJES);
  A = chats.leerAulas();
  // la primera vez que se cuentan los mensajes sin leer, los anteriores se dan por leídos
  if (!A.leidosDesde) { A.leidosDesde = Date.now(); bd.ponerAjuste('leidosDesde', A.leidosDesde); }
}
const err = (estado, mensaje) => Object.assign(new Error(mensaje), { estado });
const nid = () => crypto.randomBytes(6).toString('hex');
const texto = (s, max) => String(s == null ? '' : s).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);

/* ---------- estructura de cada clase ---------- */
function aulaDe(cid) {
  if (!A.clases[cid]) A.clases[cid] = { equipos: [], salas: [], avisos: [], silenciados: [], archivos: [], videoAutorizado: false };
  return A.clases[cid];
}
function contexto(u, cid) {
  cargar();
  const c = cuentas.claseInfo(cid);
  if (!u || !c) throw err(404, 'No encuentro esa clase.');
  const profe = c.profesor === u.id;
  if (!profe && !c.alumnos.includes(u.id)) throw err(404, 'No encuentro esa clase.');
  const au = aulaDe(cid);
  // los alumnos que han salido de la clase dejan de estar en equipos y salas
  for (const g of au.equipos.concat(au.salas)) g.miembros = g.miembros.filter((x) => c.alumnos.includes(x));
  return { c, au, profe };
}
const equipoDe = (au, uid) => au.equipos.find((e) => e.miembros.includes(uid)) || null;
const salaDe = (au, uid) => au.salas.find((s) => s.abierta && s.miembros.includes(uid)) || null;
function puedeCanal(x, u, canal) {
  const { c, au, profe } = x;
  if (canal === 'clase') return true;
  let m = canal.match(/^eq:([0-9a-f]{12})$/);
  if (m) { const e = au.equipos.find((y) => y.id === m[1]); return !!e && (profe || e.miembros.includes(u.id)); }
  m = canal.match(/^sala:([0-9a-f]{12})$/);
  if (m) { const s = au.salas.find((y) => y.id === m[1]); return !!s && (profe || (s.abierta && s.miembros.includes(u.id))); }
  m = canal.match(/^priv:([0-9a-f]{12})$/);
  if (m) return c.alumnos.includes(m[1]) && (profe || m[1] === u.id);
  return false;
}
function canalesDe(x, u) {
  const { c, au, profe } = x;
  const L = [{ id: 'clase', nombre: 'Toda la clase', tipo: 'clase' }];
  if (profe) {
    au.equipos.forEach((e) => L.push({ id: 'eq:' + e.id, nombre: 'Equipo ' + e.nombre, tipo: 'equipo', color: e.color }));
    au.salas.forEach((s) => L.push({ id: 'sala:' + s.id, nombre: 'Sala ' + s.nombre, tipo: 'sala', abierta: s.abierta }));
    c.alumnos.forEach((aid) => L.push({ id: 'priv:' + aid, nombre: (cuentas.nombreDe(aid) || 'Alumno') + ' (privado)', tipo: 'privado' }));
  } else {
    const e = equipoDe(au, u.id); if (e) L.push({ id: 'eq:' + e.id, nombre: 'Mi equipo: ' + e.nombre, tipo: 'equipo', color: e.color });
    const s = salaDe(au, u.id); if (s) L.push({ id: 'sala:' + s.id, nombre: 'Mi sala: ' + s.nombre, tipo: 'sala', abierta: true });
    L.push({ id: 'priv:' + u.id, nombre: 'Privado con el profesor', tipo: 'privado' });
  }
  const mc = M[c.id] || {};
  L.forEach((k) => { const l = mc[k.id]; k.ultimo = l && l.length ? l[l.length - 1].t : 0; k.sinLeer = sinLeer(x, u.id, k.id).length; });
  return L;
}

/* ---------- mensajes sin leer ----------
   La base de datos guarda, por persona y canal, la hora del último mensaje leído: así la cuenta es la misma en todos sus dispositivos.
   «*» es el punto de partida: el momento en que entró en la clase. */
const leidosDe = (au, uid) => { au.leidos = au.leidos || {}; return au.leidos[uid] = au.leidos[uid] || {}; };
function marcaDe(au, uid, canal) { const l = (au.leidos || {})[uid] || {}; return Math.max(l[canal] || 0, l['*'] || 0, A.leidosDesde || 0); }
function sinLeer(x, uid, canal) {
  const L = (M[x.c.id] || {})[canal] || [], d = marcaDe(x.au, uid, canal), R = [];
  for (let i = L.length - 1; i >= 0 && L[i].t > d; i--) if (L[i].de !== uid && (x.profe || !L[i].oc)) R.push(L[i]);
  return R;
}
function alta(cid, uid) { cargar(); aulaDe(cid).leidos = Object.assign({}, aulaDe(cid).leidos, { [uid]: { '*': Date.now() } }); guardar('a'); }
function leido(u, cid, d) {
  const x = contexto(u, cid), canal = String(d.canal || '');
  if (!puedeCanal(x, u, canal)) throw err(404, 'No tienes acceso a ese canal.');
  const hasta = Math.min(Number(d.hasta) || 0, Date.now() + 1000);
  if (hasta > marcaDe(x.au, u.id, canal)) { leidosDe(x.au, u.id)[canal] = hasta; guardar('a'); }
  return { sinLeer: sinLeer(x, u.id, canal).length };
}
/* Resumen de todos los chats de la persona, en todas sus clases: lo consulta el aviso de mensajes de la página.
   «rx» es la hora del último mensaje de otra persona: cuando crece, ha llegado un mensaje nuevo. */
function novedades(u) {
  cargar();
  const L = [];
  for (const c of cuentas.clasesDe(u.id)) {
    const x = contexto(u, c.id);
    for (const k of canalesDe(x, u)) {
      const l = (M[c.id] || {})[k.id] || [], visible = (y) => x.profe || !y.oc;
      const m = l.findLast(visible), otro = l.findLast((y) => y.de !== u.id && visible(y));
      if (!m && k.tipo !== 'clase' && (x.profe || k.tipo !== 'privado')) continue;   // los canales vacíos se abren desde el aula
      L.push({ cid: c.id, clase: c.nombre, canal: k.id, nombre: k.nombre, tipo: k.tipo, sinLeer: k.sinLeer, t: m ? m.t : 0, rx: otro ? otro.t : 0,
        ultimo: m ? { n: m.n, tx: m.tx.slice(0, 90), mio: m.de === u.id } : null, aviso: otro ? { n: otro.n, tx: otro.tx.slice(0, 90) } : null });
    }
  }
  L.sort((a, b) => b.t - a.t);
  return { total: L.reduce((n, k) => n + k.sinLeer, 0), canales: L.filter((k, i) => k.sinLeer || i < 30), ahora: Date.now() };
}
function iceServers() {
  const L = [{ urls: process.env.STUN_URL || 'stun:stun.l.google.com:19302' }];
  if (process.env.TURN_URL) L.push({ urls: process.env.TURN_URL, username: process.env.TURN_USUARIO || '', credential: process.env.TURN_CLAVE || '' });
  return L;
}
const persona = (uid) => ({ id: uid, nombre: cuentas.nombreDe(uid) || '' });
function estado(u, cid) {
  const x = contexto(u, cid), { c, au, profe } = x;
  const miembros = [{ id: c.profesor, nombre: cuentas.nombreDe(c.profesor) || 'Profesor', tipo: 'profesor' }].concat(c.alumnos.map((a) => Object.assign(persona(a), { tipo: 'alumno', silenciado: au.silenciados.includes(a) })));
  const salas = au.salas.filter((s) => profe || (s.abierta && s.miembros.includes(u.id))).map((s) => ({ id: s.id, nombre: s.nombre, abierta: s.abierta, video: s.video, miembros: s.miembros.map(persona), enLlamada: presentes(s.id).length }));
  return {
    clase: { id: c.id, nombre: c.nombre, menores: c.menores, profesor: profe, videoAutorizado: au.videoAutorizado },
    yo: { id: u.id, nombre: u.nombre, profesor: profe, silenciado: au.silenciados.includes(u.id) },
    miembros, canales: canalesDe(x, u),
    equipos: au.equipos.filter((e) => profe || e.miembros.includes(u.id)).map((e) => ({ id: e.id, nombre: e.nombre, color: e.color, miembros: e.miembros.map(persona) })),
    salas, archivos: archivosVisibles(x, u), avisos: profe ? au.avisos.filter((v) => !v.resuelto).slice(-100) : [],
    usoMB: Math.round(au.archivos.reduce((n, f) => n + f.bytes, 0) / 1048576 * 10) / 10, limiteMB: CLASE_MB, maxMB: MAX_MB,
    ice: iceServers()
  };
}

/* ---------- equipos y salas (solo el profesor) ---------- */
function soloProfe(x) { if (!x.profe) throw err(403, 'Solo el profesor de la clase puede hacer esto.'); }
function equipos(u, cid, d) {
  const x = contexto(u, cid); soloProfe(x);
  const { c, au } = x, acc = String(d.accion || '');
  if (acc === 'crear') {
    if (au.equipos.length >= 30) throw err(400, 'Como máximo, treinta equipos por clase.');
    const nombre = limpio(d.nombre, 40) || String(au.equipos.length + 1);
    au.equipos.push({ id: nid(), nombre, color: COLORES[au.equipos.length % COLORES.length], miembros: [] });
  } else if (acc === 'azar') {
    const n = Math.max(2, Math.min(10, Math.floor(Number(d.tam) || 4)));
    const L = c.alumnos.slice().sort(() => Math.random() - 0.5), k = Math.max(1, Math.round(L.length / n));
    au.equipos = Array.from({ length: k }, (_, i) => ({ id: nid(), nombre: String(i + 1), color: COLORES[i % COLORES.length], miembros: [] }));
    L.forEach((a, i) => au.equipos[i % k].miembros.push(a));
  } else {
    const e = au.equipos.find((y) => y.id === d.equipo);
    if (acc === 'asignar') {
      const aid = String(d.alumno || '');
      if (!c.alumnos.includes(aid)) throw err(404, 'Ese alumno no está en la clase.');
      au.equipos.forEach((y) => { y.miembros = y.miembros.filter((z) => z !== aid); });
      if (e) e.miembros.push(aid);
    } else if (!e) throw err(404, 'No encuentro ese equipo.');
    else if (acc === 'renombrar') e.nombre = limpio(d.nombre, 40) || e.nombre;
    else if (acc === 'borrar') au.equipos = au.equipos.filter((y) => y !== e);
    else throw err(400, 'Acción desconocida.');
  }
  guardar('a');
  return estado(u, cid);
}
function salas(u, cid, d) {
  const x = contexto(u, cid); soloProfe(x);
  const { c, au } = x, acc = String(d.accion || '');
  if (acc === 'crear') {
    if (au.salas.length >= 20) throw err(400, 'Como máximo, veinte salas por clase.');
    au.salas.push({ id: nid(), nombre: limpio(d.nombre, 40) || String(au.salas.length + 1), abierta: false, video: false, miembros: [] });
  } else if (acc === 'desde-equipos') {
    au.salas = au.equipos.map((e) => ({ id: nid(), nombre: e.nombre, abierta: false, video: false, miembros: e.miembros.slice() }));
  } else if (acc === 'abrir-todas' || acc === 'cerrar-todas') {
    au.salas.forEach((s) => { s.abierta = acc === 'abrir-todas'; });
  } else if (acc === 'autorizar-video') {
    if (c.menores && d.confirmo !== true) throw err(400, 'Confirma que las familias han autorizado las videollamadas.');
    au.videoAutorizado = d.valor === true;
    if (!au.videoAutorizado) au.salas.forEach((s) => { s.video = false; });
  } else {
    const s = au.salas.find((y) => y.id === d.sala);
    if (acc === 'asignar') {
      const aid = String(d.alumno || '');
      if (!c.alumnos.includes(aid)) throw err(404, 'Ese alumno no está en la clase.');
      au.salas.forEach((y) => { y.miembros = y.miembros.filter((z) => z !== aid); });
      if (s) s.miembros.push(aid);
    } else if (!s) throw err(404, 'No encuentro esa sala.');
    else if (acc === 'abrir') s.abierta = true;
    else if (acc === 'cerrar') s.abierta = false;
    else if (acc === 'video') {
      if (d.valor === true && c.menores && !au.videoAutorizado) throw err(400, 'En una clase con menores, activa antes la autorización de videollamadas.');
      s.video = d.valor === true;
    } else if (acc === 'renombrar') s.nombre = limpio(d.nombre, 40) || s.nombre;
    else if (acc === 'borrar') { au.salas = au.salas.filter((y) => y !== s); delete P[s.id]; guardar('p'); }
    else throw err(400, 'Acción desconocida.');
  }
  guardar('a');
  return estado(u, cid);
}

/* ---------- mensajes ---------- */
function vistaMensaje(m, profe) {
  if (m.oc && !profe) return { id: m.id, de: m.de, n: m.n, t: m.t, tx: '', oculto: true };
  return { id: m.id, de: m.de, n: m.n, t: m.t, tx: m.tx, oculto: !!m.oc, profe: !!m.p };
}
function mensajes(u, cid, canal, desde) {
  const x = contexto(u, cid);
  if (!puedeCanal(x, u, canal)) throw err(404, 'No tienes acceso a ese canal.');
  const L = ((M[cid] || {})[canal] || []);
  const d = Number(desde) || 0;
  return (d ? L.filter((m) => m.t > d || (m.e && m.e > d)) : L.slice(-200)).map((m) => vistaMensaje(m, x.profe));
}
function enviar(u, cid, d) {
  const x = contexto(u, cid), canal = String(d.canal || '');
  if (!puedeCanal(x, u, canal)) throw err(404, 'No tienes acceso a ese canal.');
  if (!x.profe && x.au.silenciados.includes(u.id) && !canal.startsWith('priv:')) throw err(403, 'El profesor ha pausado tus mensajes en este canal. Puedes escribirle en privado.');
  const tx = texto(d.texto, 2000);
  if (!tx) throw err(400, 'Escribe un mensaje.');
  M[cid] = M[cid] || {}; M[cid][canal] = M[cid][canal] || [];
  const L = M[cid][canal];
  // horas siempre crecientes: dos mensajes en el mismo milisegundo se confundirían al contar los no leídos
  const t = Math.max(Date.now(), L.length ? L[L.length - 1].t + 1 : 0);
  const m = { id: nid(), de: u.id, n: u.nombre, tx, t, p: x.profe ? 1 : 0 };
  chats.guardarMensaje(cid, canal, m);   // si no se puede guardar, tampoco se da por enviado
  L.push(m);
  if (L.length > MAX_MENSAJES) L.splice(0, L.length - MAX_MENSAJES);   // solo en memoria
  return vistaMensaje(m, x.profe);
}
function avisar(u, cid, d) {
  const x = contexto(u, cid), canal = String(d.canal || '');
  if (!puedeCanal(x, u, canal)) throw err(404, 'No tienes acceso a ese canal.');
  const m = ((M[cid] || {})[canal] || []).find((y) => y.id === d.id);
  if (!m) throw err(404, 'No encuentro ese mensaje.');
  if (!x.au.avisos.some((v) => v.msg === m.id && v.por === u.id && !v.resuelto)) {
    x.au.avisos.push({ id: nid(), msg: m.id, canal, autor: m.de, autorNombre: m.n, texto: m.tx.slice(0, 300), por: u.id, porNombre: u.nombre, motivo: limpio(d.motivo, 200), fecha: Date.now(), resuelto: false });
    if (x.au.avisos.length > 500) x.au.avisos.shift();
    chats.anotar(cid, 'aviso', u.id, { canal, mensaje: m.id, afectado: m.de, detalle: limpio(d.motivo, 200) });
    guardar('a');
  }
  return { ok: true };
}
function moderar(u, cid, d) {
  const x = contexto(u, cid); soloProfe(x);
  const acc = String(d.accion || ''), au = x.au;
  if (acc === 'ocultar' || acc === 'mostrar') {
    const canal = String(d.canal || ''), m = ((M[cid] || {})[canal] || []).find((y) => y.id === d.id);
    if (!m) throw err(404, 'No encuentro ese mensaje.');
    const cuando = Date.now();
    bd.transaccion(() => { chats.ocultarMensaje(m.id, acc === 'ocultar', cuando); chats.anotar(cid, acc, u.id, { canal, mensaje: m.id, afectado: m.de }); });
    m.oc = acc === 'ocultar' ? 1 : 0; m.e = cuando;
  } else if (acc === 'resolver') { const v = au.avisos.find((y) => y.id === d.aviso); if (v) { v.resuelto = true; chats.anotar(cid, 'aviso-resuelto', u.id, { canal: v.canal, mensaje: v.msg, afectado: v.autor }); } }
  else if (acc === 'silenciar' || acc === 'permitir') {
    const aid = String(d.alumno || '');
    if (!x.c.alumnos.includes(aid)) throw err(404, 'Ese alumno no está en la clase.');
    au.silenciados = au.silenciados.filter((y) => y !== aid);
    if (acc === 'silenciar') au.silenciados.push(aid);
    chats.anotar(cid, acc, u.id, { afectado: aid });
  } else throw err(400, 'Acción desconocida.');
  guardar('a');
  return estado(u, cid);
}
function registro(u, cid) {
  const x = contexto(u, cid); soloProfe(x);
  const filas = [['canal', 'fecha', 'autor', 'oculto', 'mensaje']];
  for (const m of chats.deClase(cid)) filas.push([m.canal, new Date(m.fecha).toISOString(), m.autor_nombre || '', m.oculto ? 'sí' : '', m.texto]);
  return filas.map((f) => f.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(';')).join('\n');
}

/* ---------- biblioteca de clase ---------- */
function puedeAmbito(x, u, ambito) { return ambito === 'clase' || puedeCanal(x, u, ambito); }
function vistaArchivo(f) { return { id: f.id, nombre: f.nombre, ext: f.ext, bytes: f.bytes, ambito: f.ambito, de: f.de, deNombre: f.deNombre, fecha: f.fecha, aprobado: f.aprobado }; }
function archivosVisibles(x, u) {
  return x.au.archivos.filter((f) => puedeAmbito(x, u, f.ambito) && (x.profe || f.aprobado || f.de === u.id)).map(vistaArchivo).reverse();
}
async function subir(u, cid, req, cab) {
  const x = contexto(u, cid);
  const ambito = String(cab.ambito || 'clase');
  if (!puedeAmbito(x, u, ambito)) throw err(404, 'No puedes subir archivos ahí.');
  const tipo = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  const ext = TIPOS_ARCHIVO[tipo];
  if (!ext) throw err(415, 'Ese tipo de archivo no se admite. Sube PDF, imágenes, audio, vídeo corto, texto o documentos de oficina.');
  let nombre = '';
  try { nombre = decodeURIComponent(String(req.headers['x-nombre'] || '')); } catch { nombre = ''; }
  nombre = limpio(nombre.replace(/[\\/:*?"<>|]/g, '_'), 120) || ('archivo.' + ext);
  const largo = Number(req.headers['content-length'] || 0);
  const max = MAX_MB * 1048576;
  if (largo > max) throw err(413, 'El archivo supera los ' + MAX_MB + ' MB.');
  const uso = x.au.archivos.reduce((n, f) => n + f.bytes, 0);
  if (uso + largo > CLASE_MB * 1048576) throw err(413, 'La biblioteca de la clase está llena (' + CLASE_MB + ' MB). Borra algún archivo antes.');
  const fid = nid();
  const dir = path.join(CARPETA, cid);
  await fsp.mkdir(dir, { recursive: true });
  const destino = path.join(dir, fid + '.' + ext);
  const bytes = await new Promise((resolve, reject) => {
    let n = 0; const ws = fs.createWriteStream(destino, { flags: 'wx' });
    req.on('data', (b) => { n += b.length; if (n > max) { req.destroy(); ws.destroy(); reject(err(413, 'El archivo supera los ' + MAX_MB + ' MB.')); } });
    req.on('error', reject); ws.on('error', reject);
    req.pipe(ws); ws.on('finish', () => resolve(n));
  }).catch(async (e) => { await fsp.rm(destino, { force: true }); throw e; });
  if (!bytes) { await fsp.rm(destino, { force: true }); throw err(400, 'El archivo está vacío.'); }
  const f = { id: fid, nombre, ext, tipo, bytes, ambito, de: u.id, deNombre: u.nombre, fecha: Date.now(), aprobado: x.profe || !x.c.menores };
  x.au.archivos.push(f);
  guardar('a');
  return vistaArchivo(f);
}
function archivo(u, cid, fid) {
  const x = contexto(u, cid);
  const f = x.au.archivos.find((y) => y.id === fid);
  if (!f || !puedeAmbito(x, u, f.ambito) || !(x.profe || f.aprobado || f.de === u.id)) throw err(404, 'No encuentro ese archivo.');
  return { ruta: path.join(CARPETA, cid, f.id + '.' + f.ext), nombre: f.nombre, tipo: f.tipo, enLinea: EN_LINEA.has(f.ext) };
}
async function gestionarArchivo(u, cid, fid, acc) {
  const x = contexto(u, cid);
  const f = x.au.archivos.find((y) => y.id === fid);
  if (!f) throw err(404, 'No encuentro ese archivo.');
  if (acc === 'aprobar') { soloProfe(x); f.aprobado = true; }
  else if (acc === 'borrar') {
    if (!x.profe && f.de !== u.id) throw err(403, 'Solo puedes borrar tus archivos.');
    x.au.archivos = x.au.archivos.filter((y) => y !== f);
    await fsp.rm(path.join(CARPETA, cid, f.id + '.' + f.ext), { force: true });
  } else throw err(400, 'Acción desconocida.');
  guardar('a');
  return estado(u, cid);
}

/* ---------- pizarra compartida ---------- */
function salaAccesible(x, u, sid) {
  const s = x.au.salas.find((y) => y.id === sid);
  if (!s || !(x.profe || (s.abierta && s.miembros.includes(u.id)))) throw err(404, 'No tienes acceso a esa sala.');
  return s;
}
function pizarra(u, cid, sid, desde) {
  const x = contexto(u, cid); salaAccesible(x, u, sid);
  const pz = P[sid] || { v: 0, gen: 0, t: [] };
  const d = Math.max(0, Math.floor(Number(desde) || 0));
  return { gen: pz.gen, v: pz.t.length, trazos: pz.t.slice(d) };
}
function pizarraAccion(u, cid, sid, d) {
  const x = contexto(u, cid); salaAccesible(x, u, sid);
  const pz = P[sid] = P[sid] || { gen: 0, t: [] };
  const acc = String(d.accion || '');
  if (acc === 'trazo') {
    const t = d.trazo || {};
    const p = Array.isArray(t.p) ? t.p.slice(0, 800).map((v) => Math.max(0, Math.min(1000, Math.round(Number(v) || 0)))) : [];
    if (p.length < 2) throw err(400, 'Trazo vacío.');
    const color = /^#[0-9a-f]{6}$/i.test(String(t.c || '')) ? t.c : '#22203a';
    const tx = t.tx ? limpio(t.tx, 120) : '';
    pz.t.push({ id: nid(), de: u.id, c: color, w: Math.max(1, Math.min(40, Number(t.w) || 4)), p, tx });
    if (pz.t.length > MAX_TRAZOS) throw err(400, 'La pizarra está llena: bórrala para seguir.');
  } else if (acc === 'deshacer') {
    for (let i = pz.t.length - 1; i >= 0; i--) if (pz.t[i].de === u.id) { pz.t.splice(i, 1); pz.gen++; break; }
  } else if (acc === 'borrar') {
    soloProfe(x); pz.t = []; pz.gen++;
  } else throw err(400, 'Acción desconocida.');
  guardar('p');
  return { gen: pz.gen, v: pz.t.length };
}

/* ---------- videollamada: señalización WebRTC (en memoria) ---------- */
const PRES = new Map();   // sala -> Map(uid -> último latido)
const COLA = new Map();   // sala:uid -> [señales]
function presentes(sid) {
  const m = PRES.get(sid); if (!m) return [];
  const ahora = Date.now();
  for (const [k, t] of m) if (ahora - t > 15000) m.delete(k);
  return [...m.keys()];
}
function llamada(u, cid, sid, d) {
  const x = contexto(u, cid); const s = salaAccesible(x, u, sid);
  if (!s.video) throw err(403, 'La videollamada no está activada en esta sala.');
  const acc = String((d && d.accion) || 'latido');
  if (!PRES.has(sid)) PRES.set(sid, new Map());
  const m = PRES.get(sid);
  if (acc === 'salir') { m.delete(u.id); COLA.delete(sid + ':' + u.id); return { ok: true }; }
  if (acc === 'entrar' || acc === 'latido') {
    if (acc === 'entrar' && !m.has(u.id) && presentes(sid).length >= 8) throw err(400, 'La llamada ya tiene ocho personas: es el máximo para que funcione bien.');
    if (acc === 'latido' && !m.has(u.id)) return { presentes: presentes(sid).map(persona), senales: [] };
    m.set(u.id, Date.now());
  } else if (acc === 'senal') {
    const para = String(d.para || '');
    if (!presentes(sid).includes(para)) return { ok: false };
    const tipo = ['offer', 'answer', 'ice'].includes(d.tipo) ? d.tipo : null;
    if (!tipo) throw err(400, 'Señal desconocida.');
    const datos = JSON.stringify(d.datos || null);
    if (datos.length > 20000) throw err(413, 'Señal demasiado grande.');
    const k = sid + ':' + para, q = COLA.get(k) || [];
    q.push({ de: u.id, tipo, datos: JSON.parse(datos), t: Date.now() });
    if (q.length > 200) q.shift();
    COLA.set(k, q);
    return { ok: true };
  }
  const k = sid + ':' + u.id, q = (COLA.get(k) || []).filter((y) => Date.now() - y.t < 60000);
  COLA.delete(k);
  return { presentes: presentes(sid).map(persona), senales: q };
}

/* ---------- datos personales: copia y baja ---------- */
function datosDe(uid) {
  cargar();
  const L = chats.dePersona(uid).map((m) => ({ clase: m.clase, canal: m.canal, fecha: new Date(m.fecha).toISOString(), mensaje: m.texto }));
  const F = [];
  for (const cid of Object.keys(A.clases)) for (const f of A.clases[cid].archivos) if (f.de === uid) F.push({ clase: cid, nombre: f.nombre, fecha: new Date(f.fecha).toISOString() });
  return { mensajes: L, archivos: F };
}
async function olvidar(uid) {
  cargar();
  chats.purgarUsuario(uid);
  for (const cid of Object.keys(M)) for (const canal of Object.keys(M[cid])) M[cid][canal] = M[cid][canal].filter((m) => m.de !== uid);
  for (const cid of Object.keys(A.clases)) {
    const au = A.clases[cid];
    for (const f of au.archivos.filter((y) => y.de === uid)) await fsp.rm(path.join(CARPETA, cid, f.id + '.' + f.ext), { force: true });
    au.archivos = au.archivos.filter((y) => y.de !== uid);
    for (const g of au.equipos.concat(au.salas)) g.miembros = g.miembros.filter((x) => x !== uid);
    au.silenciados = au.silenciados.filter((x) => x !== uid);
    au.avisos = au.avisos.filter((v) => v.autor !== uid && v.por !== uid);
    if (au.leidos) delete au.leidos[uid];
  }
  guardar('a');
}
async function borrarClase(cid) {
  cargar();
  chats.purgarClase(cid);
  for (const s of (A.clases[cid] || { salas: [] }).salas) delete P[s.id];
  delete A.clases[cid]; delete M[cid];
  await fsp.rm(path.join(CARPETA, cid), { recursive: true, force: true });
  guardar('a'); guardar('p');
}
/* Borra los mensajes anteriores a «antes» (milisegundos), en la base de datos y en la memoria, y los avisos sobre ellos */
function olvidarAntiguos(antes) {
  cargar();
  const n = chats.purgarAntiguos(antes);
  for (const cid of Object.keys(M)) for (const canal of Object.keys(M[cid])) {
    M[cid][canal] = M[cid][canal].filter((m) => m.t >= antes);
    if (!M[cid][canal].length) delete M[cid][canal];
  }
  let cambio = false;
  for (const au of Object.values(A.clases)) {
    const k = au.avisos.length;
    au.avisos = au.avisos.filter((v) => v.fecha >= antes);
    if (au.avisos.length !== k) cambio = true;
  }
  if (cambio) guardar('a');
  return n;
}
function equipoMiembros(cid, eid) { cargar(); const au = A.clases[cid]; const e = au && au.equipos.find((y) => y.id === eid); return e ? { nombre: e.nombre, miembros: e.miembros.slice() } : null; }
function vaciar() { if (A) { escribir('a'); escribir('p'); } }
function resumen() { cargar(); return { clases: Object.keys(A.clases).length, mensajes: chats.total(), archivos: Object.values(A.clases).reduce((n, c) => n + c.archivos.length, 0) }; }

module.exports = { cargar, estado, novedades, leido, alta, equipos, salas, mensajes, enviar, avisar, moderar, registro, subir, archivo, gestionarArchivo, pizarra, pizarraAccion, llamada, datosDe, olvidar, olvidarAntiguos, borrarClase, equipoMiembros, vaciar, resumen };
