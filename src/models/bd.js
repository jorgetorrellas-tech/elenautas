'use strict';
/*
 * Base de datos de ELEnautas: SQLite, incluida en Node.js (no hay que instalar nada).
 * Un solo archivo, datos/elenautas.db, que se puede abrir con cualquier programa para SQLite (por ejemplo, DB Browser).
 *
 *   usuarios, usuario_proveedores, usuario_dias, sesiones   personas (de la contraseña solo se guarda el hash)
 *   clases, clase_alumnos                                   clases y quién está en cada una
 *   tareas, tarea_estados, tarea_historial                  lo que se manda, lo que se entrega, las notas y cada versión anterior
 *   ejercicios                                              cada respuesta a un ejercicio, un juego o un texto de la web
 *   asistente                                               lo que se pide al asistente Eñe y lo que contesta
 *   mensajes, chat_eventos                                  todos los mensajes de todos los chats y lo que se hace con ellos
 *   aula, pizarras                                          equipos, salas, archivos y pizarras (JSON)
 *   entrega_archivos                                        fotos y documentos que acompañan cada entrega (los archivos, en datos/entregas/)
 *   tablero, tablero_aplausos                               muro de trabajos de cada clase y lo que se publica en la galería (fotos en datos/tablero/)
 *   correos                                                 cada correo que envía la web: a quién, asunto, texto y si ha llegado al servidor de correo
 *   contacto                                                mensajes del formulario de contacto
 *   ver_notas, ver_tareas, ver_entregas, ver_ejercicios, ver_chats, ver_usuarios, ver_correos, ver_contacto, ver_tablero
 *                                                           vistas con nombres y fechas legibles
 *
 * Los mensajes de chat se guardan durante CHAT_DIAS días (30 si no se indica) y luego se borran solos (jobs/limpiar-chats.js).
 * Las fechas son milisegundos desde 1970, como en JavaScript.
 */
const fs = require('node:fs');
const path = require('node:path');
const { DATOS } = require('../config');

const ARCHIVO = path.join(DATOS, 'elenautas.db');
/* La web se llamaba antes LetraELE: si queda la base de datos con el nombre antiguo, se renombra al abrir (con sus archivos auxiliares) */
const ANTIGUO = path.join(DATOS, 'letraele.db');
function renombrarAntiguo() {
  if (fs.existsSync(ARCHIVO) || !fs.existsSync(ANTIGUO)) return;
  for (const s of ['', '-journal', '-wal', '-shm']) if (fs.existsSync(ANTIGUO + s)) fs.renameSync(ANTIGUO + s, ARCHIVO + s);
  console.log('Base de datos renombrada: datos/letraele.db → datos/elenautas.db');
}
const VERSION = 2;

const fechaLegible = (c) => `strftime('%Y-%m-%d %H:%M:%S', ${c} / 1000, 'unixepoch', 'localtime')`;
const ESQUEMA = `
CREATE TABLE ajustes (clave TEXT PRIMARY KEY, valor TEXT);
CREATE TABLE usuarios (
  id TEXT PRIMARY KEY, tipo TEXT, nombre TEXT NOT NULL, correo TEXT, usuario_clase TEXT, clave_hash TEXT,
  menor INTEGER NOT NULL DEFAULT 0, creado_por TEXT, creado INTEGER NOT NULL, puntos INTEGER NOT NULL DEFAULT 0, hechas INTEGER NOT NULL DEFAULT 0,
  visitas INTEGER NOT NULL DEFAULT 0, ultima_visita INTEGER, aviso_version TEXT, aviso_fecha INTEGER);
CREATE INDEX i_usuarios_correo ON usuarios (correo);
CREATE TABLE usuario_proveedores (usuario TEXT NOT NULL, proveedor TEXT NOT NULL, identificador TEXT NOT NULL, PRIMARY KEY (usuario, proveedor));
CREATE TABLE usuario_dias (usuario TEXT NOT NULL, dia TEXT NOT NULL, PRIMARY KEY (usuario, dia));
CREATE TABLE sesiones (token_hash TEXT PRIMARY KEY, usuario TEXT NOT NULL, caduca INTEGER NOT NULL);
CREATE TABLE clases (
  id TEXT PRIMARY KEY, codigo TEXT NOT NULL, nombre TEXT NOT NULL, profesor TEXT NOT NULL, centro TEXT,
  menores INTEGER NOT NULL DEFAULT 0, creado INTEGER NOT NULL, declaracion TEXT);
CREATE TABLE clase_alumnos (clase TEXT NOT NULL, alumno TEXT NOT NULL, PRIMARY KEY (clase, alumno));
CREATE TABLE tareas (
  id TEXT PRIMARY KEY, autor TEXT NOT NULL, clase TEXT, para TEXT, equipo TEXT, equipo_clase TEXT, equipo_nombre TEXT,
  titulo TEXT NOT NULL, texto TEXT, enlace TEXT, limite TEXT, fecha INTEGER NOT NULL, borrada INTEGER);
CREATE TABLE tarea_estados (
  tarea TEXT NOT NULL, alumno TEXT NOT NULL, estado TEXT NOT NULL,
  entrega_texto TEXT, entrega_enlace TEXT, entrega_fecha INTEGER, entrega_por TEXT,
  nota TEXT, comentario TEXT, puntos INTEGER, revision_fecha INTEGER, PRIMARY KEY (tarea, alumno));
CREATE TABLE tarea_historial (
  id INTEGER PRIMARY KEY, tarea TEXT NOT NULL, alumno TEXT NOT NULL, autor TEXT NOT NULL, tipo TEXT NOT NULL,
  texto TEXT, enlace TEXT, nota TEXT, puntos INTEGER, fecha INTEGER NOT NULL);
CREATE INDEX i_historial ON tarea_historial (tarea, alumno);
CREATE TABLE ejercicios (
  id INTEGER PRIMARY KEY, usuario TEXT NOT NULL, fecha INTEGER NOT NULL, pagina TEXT, titulo TEXT, tipo TEXT NOT NULL, clave TEXT,
  enunciado TEXT, respuesta TEXT, solucion TEXT, correcta INTEGER, aciertos INTEGER, total INTEGER, puntos INTEGER);
CREATE INDEX i_ejercicios ON ejercicios (usuario, fecha);
CREATE TABLE asistente (id INTEGER PRIMARY KEY, usuario TEXT NOT NULL, fecha INTEGER NOT NULL, herramienta TEXT, peticion TEXT, respuesta TEXT);
CREATE INDEX i_asistente ON asistente (usuario, fecha);
CREATE TABLE mensajes (
  id TEXT PRIMARY KEY, clase TEXT NOT NULL, canal TEXT NOT NULL, autor TEXT NOT NULL, autor_nombre TEXT, texto TEXT NOT NULL,
  fecha INTEGER NOT NULL, de_profesor INTEGER NOT NULL DEFAULT 0, oculto INTEGER NOT NULL DEFAULT 0, cambiado INTEGER);
CREATE INDEX i_mensajes ON mensajes (clase, canal, fecha);
CREATE INDEX i_mensajes_autor ON mensajes (autor);
CREATE TABLE chat_eventos (
  id INTEGER PRIMARY KEY, clase TEXT NOT NULL, canal TEXT, mensaje TEXT, tipo TEXT NOT NULL, autor TEXT NOT NULL, afectado TEXT, detalle TEXT, fecha INTEGER NOT NULL);
CREATE INDEX i_chat_eventos ON chat_eventos (clase, fecha);
CREATE TABLE aula (clase TEXT PRIMARY KEY, datos TEXT NOT NULL);
CREATE TABLE pizarras (sala TEXT PRIMARY KEY, datos TEXT NOT NULL);

CREATE VIEW ver_usuarios AS SELECT id, tipo, nombre, correo, usuario_clase, menor, puntos, hechas, visitas, ${fechaLegible('ultima_visita')} AS ultima_visita,
  ${fechaLegible('creado')} AS creado FROM usuarios ORDER BY creado;
CREATE VIEW ver_notas AS SELECT a.nombre AS alumno, t.titulo AS tarea, c.nombre AS clase, e.estado, e.nota, e.puntos, e.comentario,
  ${fechaLegible('e.entrega_fecha')} AS entregada, ${fechaLegible('e.revision_fecha')} AS revisada
  FROM tarea_estados e JOIN tareas t ON t.id = e.tarea LEFT JOIN usuarios a ON a.id = e.alumno LEFT JOIN clases c ON c.id = coalesce(t.clase, t.equipo_clase)
  ORDER BY coalesce(e.revision_fecha, e.entrega_fecha, t.fecha);
CREATE VIEW ver_tareas AS SELECT ${fechaLegible('t.fecha')} AS fecha, u.nombre AS autor, u.tipo AS perfil,
  coalesce(c.nombre, 'Equipo ' || t.equipo_nombre, p.nombre) AS para, t.titulo, t.texto, t.enlace, t.limite, ${fechaLegible('t.borrada')} AS borrada, t.id
  FROM tareas t LEFT JOIN usuarios u ON u.id = t.autor LEFT JOIN usuarios p ON p.id = t.para LEFT JOIN clases c ON c.id = t.clase ORDER BY t.fecha;
CREATE VIEW ver_ejercicios AS SELECT ${fechaLegible('e.fecha')} AS fecha, u.nombre AS usuario, e.pagina, e.titulo, e.tipo, e.enunciado, e.respuesta, e.solucion,
  CASE e.correcta WHEN 1 THEN 'sí' WHEN 0 THEN 'no' END AS correcta, e.aciertos, e.total, e.puntos
  FROM ejercicios e LEFT JOIN usuarios u ON u.id = e.usuario ORDER BY e.fecha, e.id;
CREATE VIEW ver_chats AS SELECT ${fechaLegible('m.fecha')} AS fecha, c.nombre AS clase,
  CASE WHEN m.canal = 'clase' THEN 'toda la clase' WHEN m.canal LIKE 'priv:%' THEN 'privado de ' || coalesce(a.nombre, '?') WHEN m.canal LIKE 'eq:%' THEN 'equipo' ELSE 'sala' END AS chat,
  m.autor_nombre AS autor, m.texto, CASE m.oculto WHEN 1 THEN 'sí' ELSE '' END AS oculto
  FROM mensajes m LEFT JOIN clases c ON c.id = m.clase LEFT JOIN usuarios a ON a.id = substr(m.canal, 6) AND m.canal LIKE 'priv:%' ORDER BY m.fecha;
`;
/* Versión 2: correos enviados, formulario de contacto, archivos de las entregas y tablero de trabajos de cada clase */
const ESQUEMA_2 = `
CREATE TABLE IF NOT EXISTS correos (
  id INTEGER PRIMARY KEY, tipo TEXT NOT NULL, para TEXT NOT NULL, usuario TEXT, asunto TEXT, texto TEXT,
  estado TEXT NOT NULL, intentos INTEGER NOT NULL DEFAULT 0, error TEXT, creado INTEGER NOT NULL, enviado INTEGER);
CREATE INDEX IF NOT EXISTS i_correos ON correos (creado);
CREATE TABLE IF NOT EXISTS contacto (
  id INTEGER PRIMARY KEY, fecha INTEGER NOT NULL, nombre TEXT, correo TEXT, perfil TEXT, motivo TEXT, mensaje TEXT NOT NULL, usuario TEXT, leido INTEGER);
CREATE TABLE IF NOT EXISTS entrega_archivos (
  id TEXT PRIMARY KEY, tarea TEXT NOT NULL, alumno TEXT NOT NULL, autor TEXT NOT NULL, nombre TEXT NOT NULL, tipo TEXT NOT NULL, ext TEXT NOT NULL,
  bytes INTEGER NOT NULL, fecha INTEGER NOT NULL, quitado INTEGER);
CREATE INDEX IF NOT EXISTS i_entrega_archivos ON entrega_archivos (tarea, alumno);
ALTER TABLE tarea_historial ADD COLUMN archivos TEXT;
CREATE TABLE IF NOT EXISTS tablero (
  id TEXT PRIMARY KEY, clase TEXT NOT NULL, autor TEXT NOT NULL, titulo TEXT NOT NULL, texto TEXT, tarea TEXT,
  foto_tipo TEXT, foto_ext TEXT, foto_bytes INTEGER, aprobado INTEGER, pide_publicar INTEGER NOT NULL DEFAULT 0, publicado INTEGER,
  revisado_por TEXT, fecha INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS i_tablero ON tablero (clase, fecha);
CREATE INDEX IF NOT EXISTS i_tablero_publico ON tablero (publicado);
CREATE TABLE IF NOT EXISTS tablero_aplausos (entrada TEXT NOT NULL, usuario TEXT NOT NULL, PRIMARY KEY (entrada, usuario));

CREATE VIEW IF NOT EXISTS ver_correos AS SELECT ${fechaLegible('creado')} AS fecha, tipo, para, asunto, estado, intentos, error, ${fechaLegible('enviado')} AS enviado
  FROM correos ORDER BY creado;
CREATE VIEW IF NOT EXISTS ver_contacto AS SELECT ${fechaLegible('fecha')} AS fecha, nombre, correo, perfil, motivo, mensaje FROM contacto ORDER BY fecha;
CREATE VIEW IF NOT EXISTS ver_entregas AS SELECT ${fechaLegible('h.fecha')} AS fecha, a.nombre AS alumno, t.titulo AS tarea, h.tipo, h.texto, h.enlace, h.archivos, h.nota, h.puntos,
  u.nombre AS por FROM tarea_historial h JOIN tareas t ON t.id = h.tarea LEFT JOIN usuarios a ON a.id = h.alumno LEFT JOIN usuarios u ON u.id = h.autor ORDER BY h.fecha, h.id;
CREATE VIEW IF NOT EXISTS ver_tablero AS SELECT ${fechaLegible('b.fecha')} AS fecha, c.nombre AS clase, u.nombre AS autor, b.titulo, b.texto,
  CASE WHEN b.foto_ext IS NOT NULL THEN 'sí' ELSE '' END AS foto, CASE WHEN b.aprobado IS NOT NULL THEN 'sí' ELSE 'pendiente' END AS aprobado,
  CASE WHEN b.publicado IS NOT NULL THEN 'sí' WHEN b.pide_publicar = 1 THEN 'lo pide' ELSE '' END AS publico,
  (SELECT count(*) FROM tablero_aplausos x WHERE x.entrada = b.id) AS aplausos
  FROM tablero b LEFT JOIN clases c ON c.id = b.clase LEFT JOIN usuarios u ON u.id = b.autor ORDER BY b.fecha;
`;
/* MEJORAS[n] lleva la base de datos de la versión n a la n + 1 */
const MEJORAS = [ESQUEMA, ESQUEMA_2];

let D = null, enMarcha = false;
const preparadas = new Map();

const existe = () => fs.existsSync(ARCHIVO) || fs.existsSync(ANTIGUO);

/* Abre la base de datos y, la primera vez, la crea y copia en ella lo que hubiera en los archivos JSON de antes */
function abrir() {
  renombrarAntiguo();
  if (D) return D;
  let sqlite;
  try { sqlite = require('node:sqlite'); } catch { throw new Error('ELEnautas necesita Node.js 22.13 o posterior para la base de datos (tienes la ' + process.version + ').'); }
  fs.mkdirSync(DATOS, { recursive: true });
  const d = new sqlite.DatabaseSync(ARCHIVO);
  try {
    // sin archivos auxiliares permanentes: así la carpeta de datos se puede copiar o sincronizar
    d.exec('PRAGMA busy_timeout = 5000; PRAGMA journal_mode = TRUNCATE; PRAGMA secure_delete = ON;');
    const v = d.prepare('PRAGMA user_version').get().user_version;
    if (v > VERSION) throw new Error('La base de datos es de una versión más nueva de ELEnautas (' + v + ').');
    D = d;
    if (v < VERSION) {
      // cada paso, todo o nada; los archivos antiguos solo se apartan cuando sus datos ya están guardados
      let copiados = [];
      transaccion(() => {
        // primero todas las tablas, luego los datos: lo que se copia ya usa las columnas de la última versión
        for (let n = v; n < VERSION; n++) d.exec(MEJORAS[n]);
        for (let n = v; n < VERSION; n++) copiados = copiados.concat(require('./migracion').copiar(n + 1));
        d.exec('PRAGMA user_version = ' + VERSION);
      });
      require('./migracion').apartar(copiados);
    }
  } catch (e) { D = null; preparadas.clear(); memoria.clear(); d.close(); throw e; }
  return D;
}
function cerrar() { if (D) { const d = D; D = null; preparadas.clear(); memoria.clear(); d.close(); } }

/* ---------- consultas ---------- */
function preparar(sql) {
  abrir();
  let s = preparadas.get(sql);
  if (!s) preparadas.set(sql, s = D.prepare(sql));
  return s;
}
const todas = (sql, ...p) => preparar(sql).all(...p);
const una = (sql, ...p) => preparar(sql).get(...p);
const ejecutar = (sql, ...p) => preparar(sql).run(...p);
const valor = (v) => v === undefined || v === null ? null : typeof v === 'boolean' ? (v ? 1 : 0) : v;

/* Todo o nada. Si ya hay una en marcha, se une a ella */
function transaccion(f) {
  abrir();
  if (enMarcha) return f();
  D.exec('BEGIN IMMEDIATE'); enMarcha = true;
  try { const r = f(); D.exec('COMMIT'); return r; } catch (e) { try { D.exec('ROLLBACK'); } catch { /* SQLite ya la había deshecho */ } throw e; } finally { enMarcha = false; }
}
function insertar(tabla, fila) {
  const c = Object.keys(fila);
  return ejecutar(`INSERT INTO ${tabla} (${c.join(', ')}) VALUES (${c.map(() => '?').join(', ')})`, ...c.map((k) => valor(fila[k])));
}

/* ---------- colecciones que el servidor tiene en memoria ----------
   «sincronizar» compara las filas con las de la última vez y solo escribe las que han cambiado, en una transacción.
   claves: columnas que identifican cada fila; todas las filas de una tabla llevan las mismas columnas. */
const CLAVES = {
  usuarios: ['id'], usuario_proveedores: ['usuario', 'proveedor'], usuario_dias: ['usuario', 'dia'], sesiones: ['token_hash'],
  clases: ['id'], clase_alumnos: ['clase', 'alumno'], tareas: ['id'], tarea_estados: ['tarea', 'alumno'], aula: ['clase'], pizarras: ['sala']
};
const memoria = new Map();   // tabla → Map(clave → fila en JSON)
const claveDe = (t, f) => JSON.stringify(CLAVES[t].map((k) => f[k]));
const enJSON = (f) => JSON.stringify(Object.keys(f).sort().map((k) => valor(f[k])));

/* Filas tal como están en la base de datos; quedan apuntadas como ya guardadas */
function leerTabla(tabla, donde) {
  const L = todas(`SELECT * FROM ${tabla}${donde ? ' WHERE ' + donde : ''} ORDER BY rowid`);
  memoria.set(tabla, new Map(L.map((f) => [claveDe(tabla, f), enJSON(f)])));
  return L;
}
function sincronizar(tablas) {
  const nuevas = [];
  transaccion(() => {
    for (const [tabla, filas] of Object.entries(tablas)) {
      const antes = memoria.get(tabla) || new Map(), ahora = new Map(), cambios = [];
      for (const f of filas) {
        const k = claveDe(tabla, f), j = enJSON(f);
        ahora.set(k, j);
        if (antes.get(k) !== j) cambios.push(f);
      }
      const ks = CLAVES[tabla];
      for (const k of antes.keys()) if (!ahora.has(k)) ejecutar(`DELETE FROM ${tabla} WHERE ${ks.map((c) => c + ' = ?').join(' AND ')}`, ...JSON.parse(k));
      for (const f of cambios) {
        const c = Object.keys(f), resto = c.filter((x) => !ks.includes(x));
        ejecutar(`INSERT INTO ${tabla} (${c.join(', ')}) VALUES (${c.map(() => '?').join(', ')}) ON CONFLICT (${ks.join(', ')}) DO `
          + (resto.length ? 'UPDATE SET ' + resto.map((x) => x + ' = excluded.' + x).join(', ') : 'NOTHING'), ...c.map((x) => valor(f[x])));
      }
      nuevas.push([tabla, ahora]);
    }
  });
  // solo se dan por guardadas cuando la transacción ha terminado bien
  for (const [t, m] of nuevas) memoria.set(t, m);
}
/* La fila se queda en la base de datos aunque desaparezca de la memoria (tareas retiradas) */
function soltar(tabla, cumple) {
  const m = memoria.get(tabla); if (!m) return;
  for (const k of [...m.keys()]) if (cumple(JSON.parse(k))) m.delete(k);
}

const ajuste = (clave) => { const f = una('SELECT valor FROM ajustes WHERE clave = ?', clave); return f ? f.valor : null; };
const ponerAjuste = (clave, v) => ejecutar('INSERT INTO ajustes (clave, valor) VALUES (?, ?) ON CONFLICT (clave) DO UPDATE SET valor = excluded.valor', clave, String(v));

/* Copia completa y coherente aunque el servidor esté funcionando */
function copia(destino) { ejecutar('VACUUM INTO ?', destino); }

module.exports = { ARCHIVO, existe, abrir, cerrar, todas, una, ejecutar, insertar, transaccion, leerTabla, sincronizar, soltar, ajuste, ponerAjuste, copia };
