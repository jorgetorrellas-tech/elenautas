'use strict';
/* Modelo de las cuentas: constantes y paso entre los objetos del servidor y las tablas de la base de datos (models/bd.js).
   La forma de cada objeto está en types/index.d.ts. */
const fs = require('node:fs');
const path = require('node:path');
const { DATOS } = require('../config');
const bd = require('./bd');

const DIAS_SESION = 30;
const VERSION_AVISO = '2026-12';

/* ---------- usuarios y clases ---------- */
function leerCuentas() {
  const prov = {}, dias = {}, alumnos = {};
  for (const p of bd.leerTabla('usuario_proveedores')) (prov[p.usuario] = prov[p.usuario] || {})[p.proveedor] = p.identificador;
  for (const d of bd.leerTabla('usuario_dias')) (dias[d.usuario] = dias[d.usuario] || []).push(d.dia);
  for (const a of bd.leerTabla('clase_alumnos')) (alumnos[a.clase] = alumnos[a.clase] || []).push(a.alumno);
  return {
    usuarios: bd.leerTabla('usuarios').map((f) => ({
      id: f.id, tipo: f.tipo, nombre: f.nombre, correo: f.correo, usuario: f.usuario_clase, clave: f.clave_hash, menor: !!f.menor, creadoPor: f.creado_por,
      creado: f.creado, pts: f.puntos, hechas: f.hechas, visitas: f.visitas, ultimo: f.ultima_visita, dias: dias[f.id] || [], proveedores: prov[f.id] || {},
      aviso: f.aviso_version ? { version: f.aviso_version, fecha: f.aviso_fecha } : null
    })),
    clases: bd.leerTabla('clases').map((f) => ({
      id: f.id, codigo: f.codigo, nombre: f.nombre, profesor: f.profesor, centro: f.centro || '', menores: !!f.menores, creado: f.creado,
      alumnos: alumnos[f.id] || [], declaracion: f.declaracion ? JSON.parse(f.declaracion) : null
    }))
  };
}
function guardarCuentas({ usuarios, clases }) {
  bd.sincronizar({
    usuarios: usuarios.map((u) => ({
      id: u.id, tipo: u.tipo, nombre: u.nombre || '', correo: u.correo, usuario_clase: u.usuario, clave_hash: u.clave, menor: !!u.menor, creado_por: u.creadoPor,
      creado: u.creado || 0, puntos: u.pts || 0, hechas: u.hechas || 0, visitas: u.visitas || 0, ultima_visita: u.ultimo,
      aviso_version: (u.aviso || {}).version, aviso_fecha: (u.aviso || {}).fecha
    })),
    usuario_proveedores: usuarios.flatMap((u) => Object.entries(u.proveedores || {}).map(([proveedor, identificador]) => ({ usuario: u.id, proveedor, identificador }))),
    usuario_dias: usuarios.flatMap((u) => (u.dias || []).map((dia) => ({ usuario: u.id, dia }))),
    clases: clases.map((c) => ({
      id: c.id, codigo: c.codigo, nombre: c.nombre, profesor: c.profesor, centro: c.centro, menores: !!c.menores, creado: c.creado || 0,
      declaracion: c.declaracion ? JSON.stringify(c.declaracion) : null
    })),
    clase_alumnos: clases.flatMap((c) => c.alumnos.map((alumno) => ({ clase: c.id, alumno })))
  });
}

/* ---------- tareas, entregas y notas ---------- */
function leerTareas() {
  const estados = {};
  for (const f of bd.leerTabla('tarea_estados', 'tarea IN (SELECT id FROM tareas WHERE borrada IS NULL)')) {
    const e = { estado: f.estado };
    if (f.entrega_fecha) { e.entrega = { texto: f.entrega_texto || '', enlace: f.entrega_enlace || '', fecha: f.entrega_fecha }; if (f.entrega_por) e.entrega.por = f.entrega_por; }
    if (f.revision_fecha) e.revision = { comentario: f.comentario || '', nota: f.nota || '', pts: f.puntos || 0, fecha: f.revision_fecha };
    (estados[f.tarea] = estados[f.tarea] || {})[f.alumno] = e;
  }
  return {
    tareas: bd.leerTabla('tareas', 'borrada IS NULL').map((f) => {
      const t = { id: f.id, de: f.autor, titulo: f.titulo, texto: f.texto || '', enlace: f.enlace || '', limite: f.limite, fecha: f.fecha, clase: f.clase, para: f.para, estados: estados[f.id] || {} };
      if (f.equipo) t.equipo = { clase: f.equipo_clase, id: f.equipo, nombre: f.equipo_nombre || '' };
      return t;
    })
  };
}
function guardarTareas({ tareas }) {
  bd.sincronizar({
    tareas: tareas.map((t) => ({
      id: t.id, autor: t.de, clase: t.clase, para: t.para, equipo: (t.equipo || {}).id, equipo_clase: (t.equipo || {}).clase, equipo_nombre: (t.equipo || {}).nombre,
      titulo: t.titulo || '', texto: t.texto, enlace: t.enlace, limite: t.limite, fecha: t.fecha || 0, borrada: null
    })),
    tarea_estados: tareas.flatMap((t) => Object.entries(t.estados || {}).map(([alumno, e]) => {
      const n = e.entrega || {}, r = e.revision || {};
      return { tarea: t.id, alumno, estado: e.estado || 'pendiente', entrega_texto: n.texto, entrega_enlace: n.enlace, entrega_fecha: n.fecha, entrega_por: n.por,
        nota: r.nota, comentario: r.comentario, puntos: r.pts, revision_fecha: r.fecha };
    }))
  });
}
/* Cada entrega y cada revisión se añade al historial: las anteriores no se pierden cuando se corrige o se repite */
function anotarEntrega(tarea, alumno, autor, e, archivos) {
  bd.insertar('tarea_historial', { tarea, alumno, autor, tipo: 'entrega', texto: e.texto, enlace: e.enlace, fecha: e.fecha || 0, archivos: archivos && archivos.length ? archivos.map((f) => f.nombre).join(' | ') : null });
}

/* ---------- archivos de las entregas (en datos/entregas/<tarea>/<id>.<ext>) ----------
   Un archivo quitado por el alumno deja de verse en la entrega, pero sigue guardado con el resto del historial. */
const CARPETA_ENTREGAS = path.join(DATOS, 'entregas');
const rutaArchivo = (f) => path.join(CARPETA_ENTREGAS, f.tarea, f.id + '.' + f.ext);
function anotarArchivo(f) { bd.insertar('entrega_archivos', f); }
const archivosDe = (tarea, alumnos) => alumnos.length ? bd.todas(`SELECT * FROM entrega_archivos WHERE tarea = ? AND quitado IS NULL AND alumno IN (${alumnos.map(() => '?').join(', ')}) ORDER BY fecha`, tarea, ...alumnos) : [];
const archivoEntrega = (tarea, id) => bd.una('SELECT * FROM entrega_archivos WHERE tarea = ? AND id = ?', tarea, id) || null;
function quitarArchivo(id) { bd.ejecutar('UPDATE entrega_archivos SET quitado = ? WHERE id = ?', Date.now(), id); }
const usoArchivos = (tarea, alumno) => bd.una('SELECT coalesce(sum(bytes), 0) AS b, count(*) AS n FROM entrega_archivos WHERE tarea = ? AND alumno = ?', tarea, alumno);
/* borra filas y archivos; se llama dentro de las bajas */
function borrarArchivos(donde, ...p) {
  for (const f of bd.todas('SELECT tarea, id, ext FROM entrega_archivos WHERE ' + donde, ...p)) { try { fs.rmSync(rutaArchivo(f), { force: true }); } catch { /* se intenta con los demás */ } }
  bd.ejecutar('DELETE FROM entrega_archivos WHERE ' + donde, ...p);
}
function anotarRevision(tarea, alumno, autor, r) { bd.insertar('tarea_historial', { tarea, alumno, autor, tipo: 'revision', texto: r.comentario, nota: r.nota, puntos: r.pts, fecha: r.fecha || 0 }); }
/* Una tarea retirada deja de verse en la web, pero la tarea, las entregas y las notas siguen en la base de datos */
function retirarTarea(id) {
  bd.ejecutar('UPDATE tareas SET borrada = ? WHERE id = ?', Date.now(), id);
  bd.soltar('tareas', (k) => k[0] === id);
  bd.soltar('tarea_estados', (k) => k[0] === id);
}

/* ---------- sesiones ---------- */
function leerSesiones() {
  const S = {};
  for (const f of bd.leerTabla('sesiones')) S[f.token_hash] = { u: f.usuario, exp: f.caduca };
  return S;
}
function guardarSesiones(S) { bd.sincronizar({ sesiones: Object.entries(S).map(([token_hash, s]) => ({ token_hash, usuario: s.u, caduca: s.exp })) }); }

/* ---------- baja de una persona o de una clase: se borra también lo que no está en memoria ---------- */
const borrarTareas = (donde, ...p) => {
  borrarArchivos(`tarea IN (SELECT id FROM tareas WHERE ${donde})`, ...p);
  for (const t of bd.todas('SELECT id FROM tareas WHERE ' + donde, ...p)) { try { fs.rmSync(path.join(CARPETA_ENTREGAS, t.id), { recursive: true, force: true }); } catch { /* sigue */ } }
  for (const t of ['tarea_historial', 'tarea_estados']) bd.ejecutar(`DELETE FROM ${t} WHERE tarea IN (SELECT id FROM tareas WHERE ${donde})`, ...p);
  bd.ejecutar('DELETE FROM tareas WHERE ' + donde, ...p);
};
function purgarUsuario(uid) {
  bd.transaccion(() => {
    borrarTareas('autor = ? OR para = ?', uid, uid);
    borrarArchivos('alumno = ? OR autor = ?', uid, uid);
    bd.ejecutar('DELETE FROM tarea_historial WHERE alumno = ? OR autor = ?', uid, uid);
    bd.ejecutar('DELETE FROM tarea_estados WHERE alumno = ?', uid);
    bd.ejecutar('DELETE FROM ejercicios WHERE usuario = ?', uid);
    bd.ejecutar('DELETE FROM asistente WHERE usuario = ?', uid);
  });
}
function purgarClase(cid) { bd.transaccion(() => borrarTareas('clase = ? OR equipo_clase = ?', cid, cid)); }
const historialDe = (uid) => bd.todas('SELECT h.tipo, t.titulo AS tarea, h.texto, h.enlace, h.archivos, h.nota, h.puntos, h.fecha FROM tarea_historial h JOIN tareas t ON t.id = h.tarea WHERE h.alumno = ? OR h.autor = ? ORDER BY h.id', uid, uid);
/* Historial de una entrega: cada versión entregada y cada corrección, de la más antigua a la más reciente */
const historialEntrega = (tarea, alumno) => bd.todas('SELECT h.tipo, h.texto, h.enlace, h.archivos, h.nota, h.puntos, h.fecha, u.nombre AS por FROM tarea_historial h LEFT JOIN usuarios u ON u.id = h.autor WHERE h.tarea = ? AND h.alumno = ? ORDER BY h.id', tarea, alumno);
const archivosDePersona = (uid) => bd.todas('SELECT f.nombre, f.bytes, f.fecha, t.titulo AS tarea FROM entrega_archivos f LEFT JOIN tareas t ON t.id = f.tarea WHERE f.autor = ? ORDER BY f.fecha', uid);

module.exports = { DIAS_SESION, VERSION_AVISO, leerCuentas, guardarCuentas, leerTareas, guardarTareas, anotarEntrega, anotarRevision,
  CARPETA_ENTREGAS, rutaArchivo, anotarArchivo, archivosDe, archivoEntrega, quitarArchivo, usoArchivos, historialEntrega, archivosDePersona, retirarTarea, leerSesiones, guardarSesiones, purgarUsuario, purgarClase, historialDe };
