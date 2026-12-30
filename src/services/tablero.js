'use strict';
/*
 * Tablero de trabajos de cada clase: fotos de trabajos manuales hechos en clase, carteles, murales, textos…
 * Lo ven el profesor y los alumnos de la clase. Si el autor lo pide y el profesor lo aprueba, se publica en la
 * galería pública de la web, sin ningún nombre (ni del alumno ni de la clase).
 *
 * Reglas de cuidado:
 * - En las clases con menores, lo que suben los alumnos no se ve hasta que el profesor lo aprueba, y para publicarlo
 *   el profesor confirma que en la foto no salen caras ni nombres.
 * - El autor puede retirar su trabajo de la galería, o borrarlo, cuando quiera.
 * Filas en la tabla tablero (models/bd.js); fotos en datos/tablero/<clase>/<id>.<ext>.
 */
const fs = require('node:fs');
const path = require('node:path');
const { DATOS } = require('../config');
const { limpio } = require('../models/almacen');
const bd = require('../models/bd');
const cuentas = require('./cuentas');
const subidas = require('./subidas');

const CARPETA = path.join(DATOS, 'tablero');
const MAX_MB = 10, MAX_POR_CLASE = 2000;
const err = (estado, mensaje) => Object.assign(new Error(mensaje), { estado });
const rutaFoto = (f) => path.join(CARPETA, f.clase, f.id + '.' + f.foto_ext);
const tipoFoto = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };

function contexto(u, cid) {
  const c = cuentas.claseInfo(cid);
  if (!u || !c || (c.profesor !== u.id && !c.alumnos.includes(u.id))) throw err(404, 'No encuentro esa clase.');
  return { c, profe: c.profesor === u.id };
}
const entrada = (cid, id) => bd.una('SELECT * FROM tablero WHERE clase = ? AND id = ?', cid, id) || null;
function vista(f, u, profe) {
  const aplausos = bd.todas('SELECT usuario FROM tablero_aplausos WHERE entrada = ?', f.id).map((x) => x.usuario);
  return {
    id: f.id, titulo: f.titulo, texto: f.texto || '', foto: !!f.foto_ext, fecha: f.fecha, tarea: f.tarea || null,
    autor: { id: f.autor, nombre: cuentas.nombreDe(f.autor) || '' }, mio: f.autor === u.id,
    aprobado: !!f.aprobado, pidePublicar: !!f.pide_publicar, publicado: !!f.publicado,
    aplausos: aplausos.length, aplaudido: aplausos.includes(u.id), puedeGestionar: profe || f.autor === u.id
  };
}

function lista(u, cid) {
  const { c, profe } = contexto(u, cid);
  const L = bd.todas('SELECT * FROM tablero WHERE clase = ? AND (? OR aprobado IS NOT NULL OR autor = ?) ORDER BY fecha DESC LIMIT 500', cid, profe ? 1 : 0, u.id);
  return { entradas: L.map((f) => vista(f, u, profe)), profesor: profe, menores: c.menores, maxMB: MAX_MB };
}

/* El cuerpo es la foto (con titulo, texto y publicar en la dirección) o un JSON sin foto */
async function crear(u, cid, req, q) {
  const { c, profe } = contexto(u, cid);
  if (bd.una('SELECT count(*) AS n FROM tablero WHERE clase = ?', cid).n >= MAX_POR_CLASE) throw err(400, 'El tablero de esta clase está lleno. Borra trabajos antiguos.');
  const titulo = limpio(q.titulo, 120), texto = limpio(String(q.texto || '').replace(/\r\n?/g, '\n'), 1500);
  if (titulo.length < 2) throw err(400, 'Pon un título al trabajo.');
  const tarea = /^[0-9a-f]{12}$/.test(String(q.tarea || '')) ? q.tarea : null;
  const fila = { id: require('node:crypto').randomBytes(6).toString('hex'), clase: cid, autor: u.id, titulo, texto, tarea, fecha: Date.now(),
    aprobado: profe || !c.menores ? Date.now() : null, pide_publicar: q.publicar === true || q.publicar === '1' ? 1 : 0, publicado: null, revisado_por: profe ? u.id : null };
  if (q.conFoto) {
    const f = await subidas.recibir(req, path.join(CARPETA, cid), { maxMB: MAX_MB, soloImagenes: true });
    // la foto se guarda con el id de la entrada
    fs.renameSync(path.join(CARPETA, cid, f.id + '.' + f.ext), path.join(CARPETA, cid, fila.id + '.' + f.ext));
    Object.assign(fila, { foto_tipo: f.tipo, foto_ext: f.ext, foto_bytes: f.bytes });
  } else if (texto.length < 2) throw err(400, 'Sube una foto o escribe un texto.');
  // el profesor publica lo suyo directamente si lo pide (salvo en clases con menores, donde confirma antes)
  if (profe && fila.pide_publicar && !c.menores) fila.publicado = Date.now();
  try { bd.insertar('tablero', fila); } catch (e) { if (fila.foto_ext) fs.rmSync(rutaFoto(fila), { force: true }); throw e; }
  return vista(fila, u, profe);
}

function accion(u, cid, id, acc, d) {
  const { c, profe } = contexto(u, cid);
  const f = entrada(cid, id);
  if (!f || !(profe || f.aprobado || f.autor === u.id)) throw err(404, 'No encuentro ese trabajo.');
  const mio = f.autor === u.id;
  if (acc === 'aplaudir') {
    if (bd.una('SELECT 1 AS x FROM tablero_aplausos WHERE entrada = ? AND usuario = ?', id, u.id)) bd.ejecutar('DELETE FROM tablero_aplausos WHERE entrada = ? AND usuario = ?', id, u.id);
    else bd.insertar('tablero_aplausos', { entrada: id, usuario: u.id });
  } else if (acc === 'aprobar') {
    if (!profe) throw err(403, 'Solo el profesor puede aprobar.');
    bd.ejecutar('UPDATE tablero SET aprobado = ?, revisado_por = ? WHERE id = ?', Date.now(), u.id, id);
  } else if (acc === 'pedir-publicar' || acc === 'no-publicar') {
    if (!mio && !profe) throw err(403, 'Solo el autor puede decidirlo.');
    // si el autor ya no quiere, sale también de la galería
    bd.ejecutar('UPDATE tablero SET pide_publicar = ?, publicado = CASE WHEN ? THEN publicado ELSE NULL END WHERE id = ?', acc === 'pedir-publicar' ? 1 : 0, acc === 'pedir-publicar' ? 1 : 0, id);
  } else if (acc === 'publicar') {
    if (!profe) throw err(403, 'Solo el profesor puede publicar en la galería.');
    if (!mio && !f.pide_publicar) throw err(400, 'El autor no ha pedido publicarlo.');
    if (c.menores && d.confirmo !== true) throw err(400, 'Confirma que en la foto no salen caras, nombres ni datos de los alumnos.');
    bd.ejecutar('UPDATE tablero SET publicado = ?, aprobado = coalesce(aprobado, ?), pide_publicar = 1, revisado_por = ? WHERE id = ?', Date.now(), Date.now(), u.id, id);
  } else if (acc === 'retirar') {
    if (!profe && !mio) throw err(403, 'No puedes retirarlo.');
    bd.ejecutar('UPDATE tablero SET publicado = NULL WHERE id = ?', id);
  } else if (acc === 'borrar') {
    if (!profe && !mio) throw err(403, 'Solo puedes borrar tus trabajos.');
    borrarFilas('id = ?', id);
    return lista(u, cid);
  } else throw err(400, 'Acción desconocida.');
  return lista(u, cid);
}

function foto(u, cid, id) {
  const { profe } = contexto(u, cid);
  const f = entrada(cid, id);
  if (!f || !f.foto_ext || !(profe || f.aprobado || f.autor === u.id)) throw err(404, 'No encuentro esa foto.');
  return { ruta: rutaFoto(f), nombre: (f.titulo || 'trabajo') + '.' + f.foto_ext, tipo: tipoFoto[f.foto_ext], ext: f.foto_ext };
}

/* ---------- galería pública: sin nombres ---------- */
function galeria() {
  return bd.todas('SELECT id, titulo, texto, foto_ext, publicado FROM tablero WHERE publicado IS NOT NULL ORDER BY publicado DESC LIMIT 300')
    .map((f) => ({ id: f.id, titulo: f.titulo, texto: f.texto || '', foto: !!f.foto_ext, fecha: f.publicado }));
}
function fotoPublica(id) {
  const f = bd.una('SELECT * FROM tablero WHERE id = ? AND publicado IS NOT NULL', id);
  if (!f || !f.foto_ext) throw err(404, 'No encuentro esa foto.');
  return { ruta: rutaFoto(f), nombre: 'elenautas-' + f.id + '.' + f.foto_ext, tipo: tipoFoto[f.foto_ext], ext: f.foto_ext };
}

/* ---------- bajas ---------- */
function borrarFilas(donde, ...p) {
  bd.transaccion(() => {
    for (const f of bd.todas('SELECT * FROM tablero WHERE ' + donde, ...p)) if (f.foto_ext) { try { fs.rmSync(rutaFoto(f), { force: true }); } catch { /* sigue con las demás */ } }
    bd.ejecutar('DELETE FROM tablero_aplausos WHERE entrada IN (SELECT id FROM tablero WHERE ' + donde + ')', ...p);
    bd.ejecutar('DELETE FROM tablero WHERE ' + donde, ...p);
  });
}
function purgarUsuario(uid) { borrarFilas('autor = ?', uid); bd.ejecutar('DELETE FROM tablero_aplausos WHERE usuario = ?', uid); }
function purgarClase(cid) { borrarFilas('clase = ?', cid); fs.rmSync(path.join(CARPETA, cid), { recursive: true, force: true }); }
const dePersona = (uid) => bd.todas('SELECT titulo, texto, fecha, publicado FROM tablero WHERE autor = ? ORDER BY fecha', uid);

module.exports = { lista, crear, accion, foto, galeria, fotoPublica, purgarUsuario, purgarClase, dePersona, MAX_MB };
