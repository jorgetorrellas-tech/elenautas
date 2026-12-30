'use strict';
/*
 * Cuentas de ELEnautas: profesores y alumnos, clases con código, puntos, visitas y tareas.
 *
 * - Solo personas adultas (18 años o más): cuenta con correo y contraseña, o con Google, Facebook u Outlook.
 *   Para registrarse hay que confirmar la mayoría de edad.
 * - El profesor, al crear una clase, declara que todo su alumnado es mayor de edad. Puede generar para sus
 *   alumnos adultos un usuario y una contraseña de clase (sin correo).
 * - No se admiten cuentas ni clases de menores. Los campos «menor» y «menores» se conservan solo para
 *   leer datos antiguos: ya no se puede crear nada con ellos.
 *
 * El servidor trabaja con los datos en memoria y guarda cada cambio al momento en la base de datos (models/cuenta.js).
 * De las contraseñas solo se guarda el resultado de scrypt, que no se puede deshacer: nadie puede leerlas.
 */
const crypto = require('node:crypto');
const { limpio } = require('../models/almacen');
const bd = require('../models/bd');
const modelo = require('../models/cuenta');
const ejercicio = require('../models/ejercicio');

const { DIAS_SESION, VERSION_AVISO } = modelo;

let DB = null;   // { usuarios: [], clases: [] }
let TA = null;   // { tareas: [] }
let SE = null;   // { [hashToken]: { u, exp } }
/* c: cuentas y clases · t: tareas · s: sesiones. «ademas» se guarda en la misma transacción.
   Si falla (disco lleno, archivo bloqueado), lo que no se ha guardado se vuelve a intentar con el siguiente cambio. */
function persistir(k, ademas) {
  try {
    bd.transaccion(() => {
      if (k === 'c') modelo.guardarCuentas(DB); else if (k === 't') modelo.guardarTareas(TA); else modelo.guardarSesiones(SE);
      if (ademas) ademas();
    });
  } catch (e) { console.error('No se han podido guardar las cuentas:', e.message); }
}
function guardarTodo() { if (DB) for (const k of ['c', 't', 's']) persistir(k); }
function cargar() {
  if (DB) return;
  bd.abrir();
  TA = modelo.leerTareas();
  SE = modelo.leerSesiones();
  DB = modelo.leerCuentas();
  const ahora = Date.now();
  for (const k of Object.keys(SE)) if (!SE[k] || SE[k].exp < ahora) delete SE[k];
}

/* ---------- enganches con el aula virtual (equipos, borrado de datos) ---------- */
const H = { equipo: () => null, alRegistrar: () => {}, alEntrarEnClase: () => {}, alBorrarUsuario: () => {}, alBorrarClase: () => {}, datosExtra: () => ({}) };
function ganchos(o) { Object.assign(H, o); }

/* ---------- utilidades ---------- */
const id = (n) => crypto.randomBytes(n || 6).toString('hex');
const hoy = () => new Date().toISOString().slice(0, 10);
const esCorreo = (s) => /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[a-z]{2,24}$/i.test(s);
const sha = (s) => crypto.createHash('sha256').update(String(s)).digest('base64url');
const ALFA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const codigoAleatorio = (n) => { let s = ''; const b = crypto.randomBytes(n); for (let i = 0; i < n; i++) s += ALFA[b[i] % ALFA.length]; return s; };
const err = (estado, mensaje) => Object.assign(new Error(mensaje), { estado });

function hashClave(clave) {
  const sal = crypto.randomBytes(16);
  const h = crypto.scryptSync(String(clave), sal, 64, { N: 16384, r: 8, p: 1 });
  return 'scrypt$' + sal.toString('base64url') + '$' + h.toString('base64url');
}
function comprobarClave(clave, guardada) {
  if (!guardada || !guardada.startsWith('scrypt$')) return false;
  const [, s, h] = guardada.split('$');
  const calc = crypto.scryptSync(String(clave), Buffer.from(s, 'base64url'), 64, { N: 16384, r: 8, p: 1 });
  const dada = Buffer.from(h, 'base64url');
  return dada.length === calc.length && crypto.timingSafeEqual(dada, calc);
}
const claveValida = (c) => typeof c === 'string' && c.length >= 8 && c.length <= 200;

/* ---------- consultas ---------- */
const usuario = (uid) => DB.usuarios.find((u) => u.id === uid) || null;
const porCorreo = (c) => DB.usuarios.find((u) => u.correo && u.correo === String(c).toLowerCase()) || null;
const clase = (cid) => DB.clases.find((c) => c.id === cid) || null;
const porCodigo = (cod) => DB.clases.find((c) => c.codigo === String(cod || '').toUpperCase().replace(/[^A-Z0-9]/g, '')) || null;

/* Datos de un usuario que puede ver él mismo */
function publico(u) {
  if (!u) return null;
  const clases = u.tipo === 'profesor'
    ? DB.clases.filter((c) => c.profesor === u.id).map((c) => ({ id: c.id, nombre: c.nombre, codigo: c.codigo, menores: c.menores, alumnos: c.alumnos.length }))
    : DB.clases.filter((c) => c.alumnos.includes(u.id)).map((c) => ({ id: c.id, nombre: c.nombre, profesor: (usuario(c.profesor) || {}).nombre || '', profesorId: c.profesor }));
  return {
    id: u.id, tipo: u.tipo || null, nombre: u.nombre, correo: u.correo || null, usuario: u.usuario || null, menor: !!u.menor,
    pts: u.pts || 0, hechas: u.hechas || 0, visitas: u.visitas || 0, dias: (u.dias || []).length, creado: u.creado,
    proveedores: Object.keys(u.proveedores || {}), clases, aviso: u.aviso || null
  };
}

/* ---------- sesiones ---------- */
function crearSesion(u) {
  const token = crypto.randomBytes(32).toString('base64url');
  SE[sha(token)] = { u: u.id, exp: Date.now() + DIAS_SESION * 864e5 };
  persistir('s');
  return token;
}
function deSesion(token) {
  cargar();
  if (!token) return null;
  const s = SE[sha(token)];
  if (!s || s.exp < Date.now()) return null;
  const u = usuario(s.u);
  if (!u) return null;
  // renovación deslizante: si queda menos de la mitad, se amplía
  if (s.exp - Date.now() < (DIAS_SESION / 2) * 864e5) { s.exp = Date.now() + DIAS_SESION * 864e5; persistir('s'); }
  return u;
}
function cerrarSesion(token) { cargar(); if (token && SE[sha(token)]) { delete SE[sha(token)]; persistir('s'); } }
function cerrarTodas(uid) { for (const k of Object.keys(SE)) if (SE[k].u === uid) delete SE[k]; persistir('s'); }

/* Cada visita cuenta una vez cada 30 minutos; también se anota el día */
function anotarVisita(u) {
  const ahora = Date.now();
  if (!u.ultimo || ahora - u.ultimo > 30 * 60e3) u.visitas = (u.visitas || 0) + 1;
  u.ultimo = ahora;
  const d = hoy();
  u.dias = u.dias || [];
  if (!u.dias.includes(d)) { u.dias.push(d); if (u.dias.length > 4000) u.dias.shift(); }
  persistir('c');
}

/* ---------- registro y entrada ---------- */
function registrar(x) {
  cargar();
  const tipo = x.tipo === 'profesor' ? 'profesor' : x.tipo === 'alumno' ? 'alumno' : null;
  const nombre = limpio(x.nombre, 80);
  const correo = limpio(x.correo, 200).toLowerCase();
  const fallos = [];
  if (!tipo) fallos.push('si eres profesor o alumno');
  if (nombre.length < 2) fallos.push('tu nombre');
  if (!esCorreo(correo)) fallos.push('un correo válido');
  if (!claveValida(x.clave)) fallos.push('una contraseña de al menos 8 caracteres');
  if (x.adulto !== true) fallos.push('confirmar que eres mayor de edad (18 años o más)');
  if (x.acepto !== true) fallos.push('aceptar el aviso de privacidad');
  if (fallos.length) throw err(400, 'Falta: ' + fallos.join(', ') + '.');
  if (porCorreo(correo)) throw err(409, 'Ya hay una cuenta con ese correo. Entra con tu contraseña o recupérala desde el aviso de la página.');
  const u = { id: id(), tipo, nombre, correo, clave: hashClave(x.clave), creado: Date.now(), pts: 0, hechas: 0, visitas: 0, dias: [], proveedores: {}, aviso: { version: VERSION_AVISO, fecha: Date.now() } };
  DB.usuarios.push(u);
  persistir('c');
  H.alRegistrar(u);
  return u;
}
function entrar(correo, clave) {
  cargar();
  const u = porCorreo(limpio(correo, 200));
  if (!u || !u.clave || !comprobarClave(clave, u.clave)) throw err(401, 'El correo o la contraseña no son correctos.');
  return u;
}
function entrarClase(codigo, usuarioClase, clave) {
  cargar();
  const c = porCodigo(codigo);
  const nom = limpio(usuarioClase, 40).toLowerCase();
  const u = c && DB.usuarios.find((x) => x.usuario === nom && c.alumnos.includes(x.id));
  if (!u || !comprobarClave(clave, u.clave)) throw err(401, 'El código de clase, el usuario o la contraseña no son correctos.');
  return u;
}

/* Inicio con Google, Facebook u Outlook */
function conProveedor(prov, perfil) {
  cargar();
  const sub = String(perfil.sub || '');
  if (!sub) throw err(400, 'El proveedor no ha devuelto un identificador.');
  let u = DB.usuarios.find((x) => x.proveedores && x.proveedores[prov] === sub);
  const correo = esCorreo(String(perfil.email || '')) ? String(perfil.email).toLowerCase() : '';
  if (!u && correo && perfil.verificado) {
    u = porCorreo(correo);
    if (u && !u.menor) { u.proveedores = u.proveedores || {}; u.proveedores[prov] = sub; }
    else u = null;
  }
  if (!u) {
    u = { id: id(), tipo: null, nombre: limpio(perfil.name, 80) || 'Persona usuaria', correo: correo || null, clave: null, creado: Date.now(), pts: 0, hechas: 0, visitas: 0, dias: [], proveedores: { [prov]: sub }, aviso: null };
    DB.usuarios.push(u);
  }
  persistir('c');
  return u;
}
/* Tras entrar con una red social por primera vez: elegir perfil y aceptar el aviso */
function completar(u, x) {
  if (u.tipo && u.aviso) return u;
  const tipo = x.tipo === 'profesor' ? 'profesor' : x.tipo === 'alumno' ? 'alumno' : null;
  if (!tipo) throw err(400, 'Elige si eres profesor o alumno.');
  if (x.adulto !== true) throw err(400, 'Confirma que eres mayor de edad (18 años o más). ELEnautas solo admite cuentas de personas adultas.');
  if (x.acepto !== true) throw err(400, 'Acepta el aviso de privacidad para continuar.');
  u.tipo = tipo;
  u.aviso = { version: VERSION_AVISO, fecha: Date.now() };
  persistir('c');
  H.alRegistrar(u);
  return u;
}

/* ---------- contraseña olvidada ----------
   Se manda por correo un enlace de un solo uso que caduca en una hora. En la base de datos solo se guarda la huella
   (sha-256) del enlace, en la tabla ajustes con la clave «rec:<huella>». Cada petición nueva anula las anteriores. */
const REC_MIN = 60;
function limpiarRecuperaciones(uid) {
  const ahora = Date.now();
  for (const f of bd.todas("SELECT clave, valor FROM ajustes WHERE clave LIKE 'rec:%'")) {
    let v = null; try { v = JSON.parse(f.valor); } catch (e) { /* valor dañado: se borra */ }
    if (!v || v.exp < ahora || (uid && v.u === uid)) bd.ejecutar('DELETE FROM ajustes WHERE clave = ?', f.clave);
  }
}
/* Devuelve { u, token } si hay una cuenta con correo y contraseña propia o de red social; si no, null.
   Quien llama responde siempre lo mismo, para no revelar qué correos tienen cuenta. */
function pedirRecuperacion(correo) {
  cargar();
  const c = limpio(correo, 200).toLowerCase();
  if (!esCorreo(c)) throw err(400, 'Escribe un correo válido.');
  const u = porCorreo(c);
  limpiarRecuperaciones(u ? u.id : null);
  if (!u || u.usuario) return null;
  const token = crypto.randomBytes(32).toString('base64url');
  bd.ponerAjuste('rec:' + sha(token), JSON.stringify({ u: u.id, exp: Date.now() + REC_MIN * 60e3 }));
  return { u, token };
}
function restablecer(token, nueva) {
  cargar();
  const k = 'rec:' + sha(String(token || ''));
  let v = null; try { v = JSON.parse(bd.ajuste(k) || 'null'); } catch (e) { v = null; }
  const u = v && v.exp > Date.now() ? usuario(v.u) : null;
  if (!u) { if (v) bd.ejecutar('DELETE FROM ajustes WHERE clave = ?', k); throw err(400, 'El enlace no es válido o ha caducado. Pide uno nuevo desde «¿Has olvidado tu contraseña?».'); }
  if (!claveValida(nueva)) throw err(400, 'La nueva contraseña debe tener al menos 8 caracteres.');
  u.clave = hashClave(nueva);
  cerrarTodas(u.id);
  persistir('c', () => limpiarRecuperaciones(u.id));
  return u;
}

async function cambiarClave(u, actual, nueva) {
  if (u.clave && !comprobarClave(actual, u.clave)) throw err(401, 'La contraseña actual no es correcta.');
  if (!claveValida(nueva)) throw err(400, 'La nueva contraseña debe tener al menos 8 caracteres.');
  u.clave = hashClave(nueva);
  cerrarTodas(u.id);
  persistir('c');
}

/* ---------- clases ---------- */
function crearClase(prof, x) {
  if (prof.tipo !== 'profesor') throw err(403, 'Solo el profesorado puede crear clases.');
  const nombre = limpio(x.nombre, 80);
  if (nombre.length < 2) throw err(400, 'Pon un nombre a la clase.');
  if (x.menores === true) throw err(400, 'ELEnautas solo admite cuentas de personas adultas: no se pueden crear clases con menores de edad.');
  if (x.adultos !== true) throw err(400, 'Confirma que todo el alumnado de esta clase es mayor de edad.');
  const menores = false;
  const centro = limpio(x.centro, 120);
  if (DB.clases.filter((c) => c.profesor === prof.id).length >= 60) throw err(400, 'Has llegado al máximo de 60 clases.');
  let codigo;
  do codigo = codigoAleatorio(6); while (porCodigo(codigo));
  const c = { id: id(), codigo, nombre, profesor: prof.id, centro, menores, creado: Date.now(), alumnos: [],
    declaracion: { adultos: true, fecha: Date.now(), version: VERSION_AVISO } };
  DB.clases.push(c);
  persistir('c');
  return c;
}
function claseInfo(cid) { cargar(); return clase(cid); }
function clasesDe(uid) { cargar(); return DB.clases.filter((c) => c.profesor === uid || c.alumnos.includes(uid)); }
function nombreDe(uid) { const u = usuario(uid); return u ? u.nombre : ''; }
function claseDe(prof, cid) {
  const c = clase(cid);
  if (!c || c.profesor !== prof.id) throw err(404, 'No encuentro esa clase.');
  return c;
}
/* Genera cuentas de clase (sin correo) para una lista de nombres o alias */
function crearAlumnos(prof, cid, nombres) {
  const c = claseDe(prof, cid);
  const lista = (Array.isArray(nombres) ? nombres : []).map((n) => limpio(n, 60)).filter((n) => n.length >= 2).slice(0, 60);
  if (!lista.length) throw err(400, 'Escribe al menos un nombre (uno por línea).');
  if (c.alumnos.length + lista.length > 200) throw err(400, 'Una clase puede tener como máximo 200 alumnos.');
  const creados = [];
  for (const nombre of lista) {
    const base = nombre.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '').slice(0, 12) || 'alumno';
    let usu; do usu = base + '.' + codigoAleatorio(3).toLowerCase(); while (DB.usuarios.some((u) => u.usuario === usu));
    const clave = codigoAleatorio(4).toLowerCase() + '-' + codigoAleatorio(4).toLowerCase();
    const u = { id: id(), tipo: 'alumno', nombre, correo: null, usuario: usu, clave: hashClave(clave), menor: !!c.menores, creadoPor: prof.id, creado: Date.now(), pts: 0, hechas: 0, visitas: 0, dias: [], proveedores: {}, aviso: c.menores ? null : null };
    DB.usuarios.push(u);
    c.alumnos.push(u.id);
    H.alEntrarEnClase(c.id, u.id);
    creados.push({ nombre, usuario: usu, clave });
  }
  persistir('c');
  return { codigo: c.codigo, creados };
}
function unirse(alumno, codigo) {
  if (alumno.tipo !== 'alumno') throw err(403, 'Solo los alumnos pueden unirse a una clase.');
  const c = porCodigo(codigo);
  if (!c) throw err(404, 'Ese código de clase no existe. Revísalo con tu profesor.');
  if (c.menores && !alumno.menor) throw err(403, 'Esta clase ya no admite incorporaciones.');
  if (!c.alumnos.includes(alumno.id)) { c.alumnos.push(alumno.id); persistir('c'); H.alEntrarEnClase(c.id, alumno.id); }
  return c;
}
function quitarAlumno(prof, cid, aid) {
  const c = claseDe(prof, cid);
  c.alumnos = c.alumnos.filter((x) => x !== aid);
  const u = usuario(aid);
  // las cuentas de clase sin correo se borran con sus datos
  if (u && u.creadoPor === prof.id && !u.correo) borrarUsuario(u);
  persistir('c');
}
function nuevaClaveAlumno(prof, cid, aid) {
  const c = claseDe(prof, cid);
  const u = usuario(aid);
  if (!u || !c.alumnos.includes(aid) || u.creadoPor !== prof.id) throw err(404, 'Solo puedes cambiar la contraseña de las cuentas de clase que has creado tú.');
  const clave = codigoAleatorio(4).toLowerCase() + '-' + codigoAleatorio(4).toLowerCase();
  u.clave = hashClave(clave);
  cerrarTodas(u.id);
  persistir('c');
  return { usuario: u.usuario, clave };
}
function borrarClase(prof, cid) {
  const c = claseDe(prof, cid);
  for (const aid of c.alumnos.slice()) { const u = usuario(aid); if (u && u.creadoPor === prof.id && !u.correo) borrarUsuario(u); }
  DB.clases = DB.clases.filter((x) => x.id !== c.id);
  TA.tareas = TA.tareas.filter((t) => t.clase !== c.id && !(t.equipo && t.equipo.clase === c.id));
  modelo.purgarClase(c.id);
  H.alBorrarClase(c.id);
  persistir('c'); persistir('t');
}

/* Resumen de la clase para el profesor: visitas, días, puntos y tareas de cada alumno */
function resumenClase(prof, cid) {
  const c = claseDe(prof, cid);
  const tareas = TA.tareas.filter((t) => t.de === prof.id && (t.clase === c.id || c.alumnos.includes(t.para) || (t.equipo && t.equipo.clase === c.id)));
  const alumnos = c.alumnos.map(usuario).filter(Boolean).map((u) => {
    const mias = tareas.filter((t) => t.clase === c.id || t.para === u.id || (t.equipo && destinatarios(t).includes(u.id)));
    const est = mias.map((t) => (t.estados || {})[u.id] || { estado: 'pendiente' });
    const env = TA.tareas.filter((t) => t.de === u.id && t.para === prof.id).length;
    return {
      id: u.id, nombre: u.nombre, usuario: u.usuario || null, correo: u.correo ? u.correo.replace(/^(.).*(@.*)$/, '$1…$2') : null, menor: !!u.menor,
      visitas: u.visitas || 0, dias: (u.dias || []).length, ultimo: u.ultimo || null, pts: u.pts || 0, hechas: u.hechas || 0,
      tareas: { total: mias.length, entregadas: est.filter((e) => e.estado !== 'pendiente').length, revisadas: est.filter((e) => e.estado === 'revisada').length },
      enviadas: env
    };
  });
  return { id: c.id, nombre: c.nombre, codigo: c.codigo, centro: c.centro, menores: c.menores, declaracion: c.declaracion, creado: c.creado, alumnos };
}

/* ---------- progreso: puntos y actividades hechas que suma la página ---------- */
function progreso(u, x) {
  const mas = Math.max(0, Math.min(200, Math.floor(Number(x.mas) || 0)));
  const hechas = Math.max(0, Math.min(20, Math.floor(Number(x.hechas) || 0)));
  u.pts = (u.pts || 0) + mas;
  u.hechas = (u.hechas || 0) + hechas;
  persistir('c');
  return { pts: u.pts, hechas: u.hechas };
}

/* ---------- tareas en los dos sentidos ---------- */
const enlaceInterno = (s) => { const e = limpio(s, 300); return /^\/[\w\-./%]*$/.test(e) ? e : ''; };
function destinatarios(t) {
  if (t.clase) { const c = clase(t.clase); return c ? c.alumnos.slice() : []; }
  if (t.equipo) { const e = H.equipo(t.equipo.clase, t.equipo.id); return e ? e.miembros.slice() : []; }
  return [t.para];
}
function crearTarea(u, x) {
  const titulo = limpio(x.titulo, 120), texto = limpio(x.texto, 3000), enlace = enlaceInterno(x.enlace);
  if (titulo.length < 3) throw err(400, 'Pon un título a la tarea.');
  const limite = /^\d{4}-\d{2}-\d{2}$/.test(String(x.limite || '')) ? x.limite : null;
  const t = { id: id(), de: u.id, titulo, texto, enlace, limite, fecha: Date.now(), clase: null, para: null, estados: {} };
  const dest = String(x.para || '');
  if (u.tipo === 'profesor') {
    if (dest.startsWith('clase:')) { const c = claseDe(u, dest.slice(6)); t.clase = c.id; }
    else if (dest.startsWith('equipo:')) {
      const [, cid, eid] = dest.split(':'); const c = claseDe(u, cid); const e = H.equipo(c.id, eid);
      if (!e) throw err(404, 'No encuentro ese equipo.');
      t.equipo = { clase: c.id, id: eid, nombre: e.nombre };
    }
    else if (dest.startsWith('alumno:')) {
      const aid = dest.slice(7);
      if (!DB.clases.some((c) => c.profesor === u.id && c.alumnos.includes(aid))) throw err(404, 'Ese alumno no está en tus clases.');
      t.para = aid;
    } else throw err(400, 'Elige a quién va la tarea: una clase o un alumno.');
  } else {
    // el alumno envía su trabajo a uno de sus profesores
    const pid = dest.startsWith('profesor:') ? dest.slice(9) : '';
    if (!DB.clases.some((c) => c.profesor === pid && c.alumnos.includes(u.id))) throw err(404, 'Solo puedes enviar tareas a un profesor de tus clases.');
    t.para = pid;
  }
  TA.tareas.push(t);
  persistir('t');
  return t;
}
function visibleTarea(u, t) {
  return t.de === u.id || t.para === u.id || (t.clase && (clase(t.clase) || { alumnos: [] }).alumnos.includes(u.id)) || (!!t.equipo && destinatarios(t).includes(u.id));
}
function vistaTarea(u, t) {
  const autor = usuario(t.de) || {};
  const base = { id: t.id, titulo: t.titulo, texto: t.texto, enlace: t.enlace, limite: t.limite, fecha: t.fecha, de: { id: t.de, nombre: autor.nombre || '', tipo: autor.tipo || '' }, mia: t.de === u.id,
    para: t.clase ? { clase: t.clase, nombre: (clase(t.clase) || {}).nombre || '' } : t.equipo ? { equipo: t.equipo.id, nombre: 'Equipo ' + ((H.equipo(t.equipo.clase, t.equipo.id) || t.equipo).nombre || '') } : { id: t.para, nombre: (usuario(t.para) || {}).nombre || '' } };
  const deAlumno = autor.tipo === 'alumno' && !t.clase && !t.equipo;
  // archivos entregados: en una tarea de equipo, los de todo el equipo
  const todos = modelo.archivosDe(t.id, deAlumno ? [t.de] : destinatarios(t)).map(vistaArchivo);
  const de = (aid) => t.equipo ? todos : todos.filter((f) => f.alumno === aid);
  if (deAlumno) base.estado = Object.assign({}, t.estados[t.de] || { estado: 'enviada' }, { archivos: de(t.de) });            // trabajo que un alumno manda a su profesor
  else if (t.de === u.id) base.estados = destinatarios(t).map((aid) => Object.assign({ id: aid, nombre: (usuario(aid) || {}).nombre || '' }, t.estados[aid] || { estado: 'pendiente' }, { archivos: de(aid) }));
  else base.estado = Object.assign({}, t.estados[u.id] || { estado: 'pendiente' }, { archivos: de(u.id) });
  base.deAlumno = deAlumno;
  return base;
}
const vistaArchivo = (f) => ({ id: f.id, nombre: f.nombre, ext: f.ext, bytes: f.bytes, fecha: f.fecha, alumno: f.alumno, deNombre: (usuario(f.autor) || {}).nombre || '' });

/* ---------- archivos de las entregas: fotos de trabajos hechos a mano, documentos, audios… ---------- */
const MAX_ARCHIVOS = 10, MAX_MB_ENTREGA = 60;
/* Quien corrige: el que mandó la tarea, o el profesor que recibe el trabajo de un alumno */
const esProfeDeTarea = (u, t) => t.de === u.id || (t.para === u.id && u.tipo === 'profesor' && !t.clase && !t.equipo);
/* A nombre de quién guarda la entrega esta persona, o error si no le toca entregar */
function alumnoDeEntrega(u, t) {
  const deAlumno = (usuario(t.de) || {}).tipo === 'alumno' && !t.clase && !t.equipo;
  if (deAlumno && t.de === u.id) return u.id;
  if (t.de !== u.id && visibleTarea(u, t) && destinatarios(t).includes(u.id)) return u.id;
  throw err(404, 'No encuentro esa tarea.');
}
async function subirArchivoEntrega(u, tid, req) {
  cargar();
  const t = TA.tareas.find((y) => y.id === tid);
  if (!t) throw err(404, 'No encuentro esa tarea.');
  const aid = alumnoDeEntrega(u, t);
  const uso = modelo.usoArchivos(t.id, aid);
  if (uso.n >= MAX_ARCHIVOS * 3) throw err(400, 'Has subido demasiados archivos a esta tarea.');
  if (modelo.archivosDe(t.id, [aid]).length >= MAX_ARCHIVOS) throw err(400, 'Como máximo, ' + MAX_ARCHIVOS + ' archivos por entrega. Quita alguno antes.');
  const resto = MAX_MB_ENTREGA - uso.b / 1048576;
  if (resto < 0.1) throw err(413, 'Ya has subido ' + MAX_MB_ENTREGA + ' MB a esta tarea.');
  const { MAX_MB } = require('../models/aula');
  const f = await require('./subidas').recibir(req, require('node:path').join(modelo.CARPETA_ENTREGAS, t.id), { maxMB: Math.min(MAX_MB, Math.floor(resto * 10) / 10) });
  const fila = { id: f.id, tarea: t.id, alumno: aid, autor: u.id, nombre: f.nombre, tipo: f.tipo, ext: f.ext, bytes: f.bytes, fecha: Date.now() };
  try { modelo.anotarArchivo(fila); } catch (e) { require('node:fs').rmSync(modelo.rutaArchivo(fila), { force: true }); throw e; }
  return vistaArchivo(fila);
}
/* Lo pueden abrir el alumno (y su equipo) y quien mandó o recibió la tarea */
function archivoDeEntrega(u, tid, fid) {
  cargar();
  const t = TA.tareas.find((y) => y.id === tid);
  const f = t && modelo.archivoEntrega(t.id, fid);
  if (!f) throw err(404, 'No encuentro ese archivo.');
  const grupo = t.equipo ? destinatarios(t) : [f.alumno];
  const profe = esProfeDeTarea(u, t);
  if (!profe && !(grupo.includes(u.id) && visibleTarea(u, t))) throw err(404, 'No encuentro ese archivo.');
  return { ruta: modelo.rutaArchivo(f), nombre: f.nombre, tipo: f.tipo, ext: f.ext };
}
function quitarArchivoEntrega(u, tid, fid) {
  cargar();
  const t = TA.tareas.find((y) => y.id === tid);
  const f = t && modelo.archivoEntrega(t.id, fid);
  if (!f || f.quitado || f.autor !== u.id) throw err(404, 'No encuentro ese archivo.');
  if ((t.estados[f.alumno] || {}).estado === 'revisada') throw err(400, 'Esta entrega ya está corregida: el archivo se queda con ella.');
  modelo.quitarArchivo(f.id);
}
/* Todas las versiones entregadas y las correcciones de un alumno en una tarea */
function historialEntrega(u, tid, alumno) {
  cargar();
  const t = TA.tareas.find((y) => y.id === tid);
  if (!t || !visibleTarea(u, t)) throw err(404, 'No encuentro esa tarea.');
  const profe = esProfeDeTarea(u, t);
  const aid = profe ? String(alumno || (t.para === u.id ? t.de : '')) : u.id;
  if (profe && !(destinatarios(t).includes(aid) || aid === t.de)) throw err(404, 'Esa persona no tiene esta tarea.');
  return modelo.historialEntrega(t.id, aid);
}
function tareasDe(u) {
  return TA.tareas.filter((t) => visibleTarea(u, t)).sort((a, b) => b.fecha - a.fecha).slice(0, 300).map((t) => vistaTarea(u, t));
}
function entregar(u, tid, x) {
  const t = TA.tareas.find((y) => y.id === tid);
  if (!t || t.de === u.id || !visibleTarea(u, t)) throw err(404, 'No encuentro esa tarea.');
  if ((usuario(t.de) || {}).tipo === 'alumno' && !t.clase) throw err(400, 'Para responder al trabajo de un alumno, usa «Revisar».');
  const texto = limpio(x.texto, 5000), enlace = enlaceInterno(x.enlace) || (/^https:\/\/[^\s<>"']{4,300}$/i.test(String(x.enlace || '')) ? String(x.enlace) : '');
  const quienes = t.equipo ? destinatarios(t) : [u.id];
  const archivos = modelo.archivosDe(t.id, quienes);
  if (texto.length < 2 && !enlace && !archivos.length) throw err(400, 'Escribe tu respuesta, añade un enlace o sube un archivo.');
  const prev = t.estados[u.id] || {};
  for (const aid of quienes) t.estados[aid] = Object.assign({}, t.estados[aid] || {}, { estado: 'entregada', entrega: { texto, enlace, fecha: Date.now(), por: t.equipo ? u.nombre : undefined } });
  if (!prev.entrega) { u.hechas = (u.hechas || 0) + 1; persistir('c'); }
  persistir('t', () => { for (const aid of quienes) modelo.anotarEntrega(t.id, aid, u.id, t.estados[aid].entrega, archivos); });
  return t.estados[u.id];
}
function revisar(u, tid, x) {
  const t = TA.tareas.find((y) => y.id === tid);
  if (!t) throw err(404, 'No encuentro esa tarea.');
  let aid;
  if (t.para === u.id && u.tipo === 'profesor' && !t.clase) aid = t.de;          // el profesor revisa el trabajo que le ha enviado un alumno
  else if (t.de === u.id) { aid = String(x.alumno || ''); if (!destinatarios(t).includes(aid)) throw err(404, 'Esa persona no tiene esta tarea.'); }
  else throw err(404, 'Solo el profesor puede revisar esta tarea.');
  const pts = u.tipo === 'profesor' ? Math.max(0, Math.min(100, Math.floor(Number(x.pts) || 0))) : 0;
  const revision = { comentario: limpio(x.comentario, 3000), nota: limpio(x.nota, 20), pts, fecha: Date.now() };
  let e = null;
  const quienes = t.equipo ? destinatarios(t) : [aid];
  for (const qid of quienes) {
    const eq = t.estados[qid] || { estado: qid === t.de ? 'enviada' : 'pendiente' };
    const antes = eq.revision && eq.revision.pts || 0;
    eq.estado = 'revisada'; eq.revision = Object.assign({}, revision);
    t.estados[qid] = eq;
    const al = usuario(qid);
    if (al && pts !== antes) { al.pts = Math.max(0, (al.pts || 0) + pts - antes); persistir('c'); }
    if (qid === aid) e = eq;
  }
  persistir('t', () => { for (const qid of quienes) modelo.anotarRevision(t.id, qid, u.id, revision); });
  return e;
}
function borrarTarea(u, tid) {
  const n = TA.tareas.length;
  TA.tareas = TA.tareas.filter((t) => !(t.id === tid && t.de === u.id));
  if (TA.tareas.length === n) throw err(404, 'No encuentro esa tarea.');
  modelo.retirarTarea(tid);
}

/* ---------- ejercicios hechos en la web y peticiones al asistente ---------- */
function anotarEjercicios(u, x) { return { guardados: ejercicio.guardar(u.id, x.lista) }; }

/* ---------- derechos: copia de los datos y baja ---------- */
function exportar(u) {
  return { cuenta: publico(u), tareas: tareasDe(u), historial: modelo.historialDe(u.id), archivosEntregados: modelo.archivosDePersona(u.id), correos: require('../models/correos').dePersona(u.id, u.correo), ejercicios: ejercicio.deUsuario(u.id), asistente: ejercicio.asistenteDe(u.id), aula: H.datosExtra(u.id), exportado: new Date().toISOString() };
}
function borrarUsuario(u) {
  H.alBorrarUsuario(u.id);
  modelo.purgarUsuario(u.id);
  require('../models/correos').purgarUsuario(u.id, u.correo);
  DB.usuarios = DB.usuarios.filter((x) => x.id !== u.id);
  for (const c of DB.clases) c.alumnos = c.alumnos.filter((x) => x !== u.id);
  if (u.tipo === 'profesor') {
    for (const c of DB.clases.filter((c) => c.profesor === u.id)) {
      for (const aid of c.alumnos) { const a = usuario(aid); if (a && a.creadoPor === u.id && !a.correo) { H.alBorrarUsuario(aid); modelo.purgarUsuario(aid); cerrarTodas(aid); DB.usuarios = DB.usuarios.filter((x) => x.id !== aid); } }
      modelo.purgarClase(c.id);
      H.alBorrarClase(c.id);
    }
    DB.clases = DB.clases.filter((c) => c.profesor !== u.id);
  }
  TA.tareas = TA.tareas.filter((t) => t.de !== u.id && t.para !== u.id);
  for (const t of TA.tareas) if (t.estados) delete t.estados[u.id];
  cerrarTodas(u.id);
  persistir('c'); persistir('t');
}
function darseDeBaja(u, clave) {
  if (u.clave && !comprobarClave(clave, u.clave)) throw err(401, 'La contraseña no es correcta.');
  if (u.creadoPor) throw err(403, 'Las cuentas de clase las borra el profesor.');
  borrarUsuario(u);
}

function resumenAdmin() {
  cargar();
  return { usuarios: DB.usuarios.length, profesores: DB.usuarios.filter((u) => u.tipo === 'profesor').length, alumnos: DB.usuarios.filter((u) => u.tipo === 'alumno').length, menores: DB.usuarios.filter((u) => u.menor).length, clases: DB.clases.length, tareas: TA.tareas.length };
}

module.exports = {
  cargar, guardarTodo, registrar, entrar, entrarClase, conProveedor, completar, cambiarClave, pedirRecuperacion, restablecer, crearSesion, deSesion, cerrarSesion, anotarVisita, publico,
  crearClase, crearAlumnos, unirse, quitarAlumno, nuevaClaveAlumno, borrarClase, resumenClase, progreso,
  crearTarea, tareasDe, entregar, revisar, borrarTarea, subirArchivoEntrega, archivoDeEntrega, quitarArchivoEntrega, historialEntrega, anotarEjercicios, exportar, darseDeBaja, resumenAdmin, VERSION_AVISO,
  ganchos, claseInfo, clasesDe, nombreDe
};
