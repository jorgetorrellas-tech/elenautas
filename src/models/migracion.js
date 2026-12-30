'use strict';
/* La primera vez que se crea la base de datos (o que se pasa a una versión nueva) se copia en ella lo que ELEnautas guardaba antes en archivos.
   Los archivos no se borran: se apartan en datos/copia-antes-de-la-base-de-datos. */
const fs = require('node:fs');
const path = require('node:path');
const { DATOS } = require('../config');
const bd = require('./bd');

const CARPETA = path.join(DATOS, 'copia-antes-de-la-base-de-datos');

/* Un archivo que existe pero no se puede leer detiene el arranque: seguir sería perder esos datos sin avisar */
function leer(nombre, hechos) {
  let s;
  try { s = fs.readFileSync(path.join(DATOS, nombre), 'utf8'); } catch (e) { if (e.code === 'ENOENT') return null; throw e; }
  try { const d = JSON.parse(s); hechos.push(nombre); return d; } catch (e) { throw new Error('No se puede leer datos/' + nombre + ' para pasarlo a la base de datos: ' + e.message); }
}

/* Se ejecuta dentro de la transacción que crea las tablas de cada versión: o se copia todo o no se copia nada */
function copiar(version) {
  if (version === 2) return copiarContacto();
  if (version !== 1) return [];
  const cuenta = require('./cuenta'), chats = require('./chats'), hechos = [];
  const c = leer('cuentas.json', hechos);
  if (c) cuenta.guardarCuentas({ usuarios: c.usuarios || [], clases: (c.clases || []).map((x) => Object.assign({}, x, { alumnos: [...new Set(x.alumnos || [])] })) });
  const usuarios = new Map(((c && c.usuarios) || []).map((u) => [u.id, u]));
  const t = leer('tareas.json', hechos);
  if (t) {
    const tareas = t.tareas || [];
    cuenta.guardarTareas({ tareas });
    for (const x of tareas) for (const [aid, e] of Object.entries(x.estados || {})) {
      if (e.entrega) cuenta.anotarEntrega(x.id, aid, aid, e.entrega);
      if (e.revision) cuenta.anotarRevision(x.id, aid, (usuarios.get(x.de) || {}).tipo === 'alumno' ? x.para : x.de, e.revision);
    }
  }
  const s = leer('sesiones.json', hechos);
  if (s) cuenta.guardarSesiones(s);
  const a = leer('aula.json', hechos);
  if (a) { chats.guardarAulas({ clases: a.clases || {} }); if (a.leidosDesde) bd.ponerAjuste('leidosDesde', a.leidosDesde); }
  const m = leer('aula-mensajes.json', hechos);
  if (m) for (const cid of Object.keys(m)) for (const canal of Object.keys(m[cid])) for (const x of m[cid][canal]) chats.guardarMensaje(cid, canal, x);
  const p = leer('aula-pizarras.json', hechos);
  if (p) chats.guardarPizarras(p);
  return hechos;
}
/* Versión 2: los mensajes del formulario de contacto pasan de datos/mensajes.jsonl a la tabla contacto */
function copiarContacto() {
  let s;
  try { s = fs.readFileSync(path.join(DATOS, 'mensajes.jsonl'), 'utf8'); } catch (e) { if (e.code === 'ENOENT') return []; throw e; }
  for (const l of s.split('\n')) {
    if (!l.trim()) continue;
    let m; try { m = JSON.parse(l); } catch { continue; }   // una línea cortada (por ejemplo, por un apagón) no detiene las demás
    if (!m || !m.mensaje) continue;
    bd.insertar('contacto', { fecha: Date.parse(m.fecha) || 0, nombre: m.nombre, correo: m.correo, perfil: m.perfil, motivo: m.motivo, mensaje: String(m.mensaje) });
  }
  return ['mensajes.jsonl'];
}
function apartar(nombres) {
  if (!nombres.length) return;
  try {
    fs.mkdirSync(CARPETA, { recursive: true });
    for (const n of nombres) fs.renameSync(path.join(DATOS, n), path.join(CARPETA, n));
    console.log('Los datos de ' + nombres.join(', ') + ' están ahora en la base de datos. Los archivos originales quedan en ' + CARPETA + '.');
  } catch (e) { console.error('Los datos ya están en la base de datos, pero no se han podido apartar los archivos JSON antiguos: ' + e.message); }
}

module.exports = { copiar, apartar };
