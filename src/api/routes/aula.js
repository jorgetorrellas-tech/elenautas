'use strict';
/* /api/aula/novedades · mensajes sin leer de todas las clases de la persona
   /api/aula/:clase[/sección[/id[/acción]]] · aula virtual: estado, equipos, salas, mensajes, leídos, avisos,
   moderación, registro, archivos, tablero de trabajos, pizarra y señalización de la videollamada */
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const cuentas = require('../../services/cuentas');
const aula = require('../../services/aula');
const { json, fallo } = require('../middlewares/respuestas');
const { post: postJSON, mismoOrigen } = require('../middlewares/seguridad');
const { usuarioDe } = require('../middlewares/sesion');
const { cupo } = require('../middlewares/cupos');
const tablero = require('../../services/tablero');
const { servir } = require('../../services/subidas');

const RUTA = /^\/api\/aula\/([0-9a-f]{12})(?:\/(equipos|salas|mensajes|leido|avisar|moderar|registro|archivos|tablero|pizarra|llamada)(?:\/([0-9a-f]{12}))?(?:\/(borrar|aprobar|publicar|retirar|aplaudir|pedir-publicar|no-publicar|foto))?)?$/;

module.exports = async function rutaAula(req, res, url, ruta) {
  cuentas.cargar(); aula.cargar();
  const u = usuarioDe(req), m = req.method;
  if (!u) return json(res, 401, { error: 'Entra en tu cuenta para usar el aula virtual.' });
  if (ruta === '/api/aula/novedades') { try { return json(res, 200, aula.novedades(u)); } catch (e) { return fallo(res, e); } }
  const a = ruta.match(RUTA);
  if (!a) return json(res, 404, { error: 'No existe esta dirección de la API.' });
  const [, cid, sec, sub, acc] = a;
  const post = () => postJSON(req, res);
  try {
    if (!sec) return json(res, 200, aula.estado(u, cid));
    if (sec === 'equipos') { const d = await post(); if (!d) return; return json(res, 200, aula.equipos(u, cid, d)); }
    if (sec === 'salas') { const d = await post(); if (!d) return; return json(res, 200, aula.salas(u, cid, d)); }
    if (sec === 'mensajes') {
      if (m === 'GET') return json(res, 200, { mensajes: aula.mensajes(u, cid, String(url.searchParams.get('canal') || 'clase'), url.searchParams.get('desde')), ahora: Date.now() });
      const d = await post(); if (!d) return;
      if (!cupo('chat:' + u.id, 600)) return json(res, 429, { error: 'Has escrito muchos mensajes seguidos. Espera un poco.' });
      return json(res, 201, { mensaje: aula.enviar(u, cid, d) });
    }
    if (sec === 'leido') { const d = await post(); if (!d) return; if (!cupo('lei:' + u.id, 2000)) return json(res, 429, { error: 'Demasiadas actualizaciones.' }); return json(res, 200, aula.leido(u, cid, d)); }
    if (sec === 'avisar') { const d = await post(); if (!d) return; if (!cupo('avi:' + u.id, 60)) return json(res, 429, { error: 'Demasiados avisos seguidos.' }); return json(res, 200, aula.avisar(u, cid, d)); }
    if (sec === 'moderar') { const d = await post(); if (!d) return; return json(res, 200, aula.moderar(u, cid, d)); }
    if (sec === 'registro') {
      const csv = Buffer.from('﻿' + aula.registro(u, cid), 'utf8');
      res.statusCode = 200; res.setHeader('Content-Type', 'text/csv; charset=utf-8'); res.setHeader('Content-Disposition', 'attachment; filename="registro-del-aula.csv"'); res.setHeader('Cache-Control', 'no-store');
      return res.end(csv);
    }
    if (sec === 'archivos') {
      if (!sub) {
        if (m !== 'POST') { res.setHeader('Allow', 'POST'); return json(res, 405, { error: 'Método no permitido.' }); }
        if (!mismoOrigen(req)) return json(res, 403, { error: 'Origen no permitido.' });
        if (!cupo('sub:' + u.id, 120)) return json(res, 429, { error: 'Has subido muchos archivos seguidos. Espera un poco.' });
        return json(res, 201, { archivo: await aula.subir(u, cid, req, { ambito: url.searchParams.get('ambito') }) });
      }
      if (acc === 'borrar' || acc === 'aprobar') { const d = await post(); if (!d) return; return json(res, 200, await aula.gestionarArchivo(u, cid, sub, acc)); }
      if (acc) return json(res, 404, { error: 'No existe esta dirección de la API.' });
      const f = aula.archivo(u, cid, sub);
      const st = await fsp.stat(f.ruta);
      res.statusCode = 200;
      res.setHeader('Content-Type', f.tipo);
      res.setHeader('Content-Length', st.size);
      res.setHeader('Cache-Control', 'private, no-store');
      res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'; sandbox");
      res.setHeader('Content-Disposition', (f.enLinea && url.searchParams.get('ver') === '1' ? 'inline' : 'attachment') + "; filename*=UTF-8''" + encodeURIComponent(f.nombre));
      if (m === 'HEAD') return res.end();
      return fs.createReadStream(f.ruta).pipe(res);
    }
    if (sec === 'tablero') {
      if (!sub) {
        if (m === 'GET') return json(res, 200, tablero.lista(u, cid));
        if (m !== 'POST') { res.setHeader('Allow', 'GET, POST'); return json(res, 405, { error: 'Método no permitido.' }); }
        if (!mismoOrigen(req)) return json(res, 403, { error: 'Origen no permitido.' });
        if (!cupo('tab:' + u.id, 60)) return json(res, 429, { error: 'Has subido muchos trabajos seguidos. Espera un poco.' });
        const json_ = /^application\/json\b/i.test(String(req.headers['content-type'] || ''));
        const q = json_ ? await post() : Object.fromEntries(url.searchParams);
        if (!q) return;
        return json(res, 201, { entrada: await tablero.crear(u, cid, req, Object.assign({}, q, { conFoto: !json_ })) });
      }
      if (acc === 'foto') { const x = tablero.foto(u, cid, sub); return servir(req, res, x.ruta, { nombre: x.nombre, tipo: x.tipo, ext: x.ext, verEnLinea: true, cache: 'private, max-age=3600' }); }
      if (!acc) return json(res, 404, { error: 'No existe esta dirección de la API.' });
      const d = await post(); if (!d) return;
      return json(res, 200, tablero.accion(u, cid, sub, acc, d));
    }
    if (sec === 'pizarra' && sub) {
      if (m === 'GET') return json(res, 200, aula.pizarra(u, cid, sub, url.searchParams.get('desde')));
      const d = await post(); if (!d) return;
      if (!cupo('piz:' + u.id, 6000)) return json(res, 429, { error: 'Demasiados trazos seguidos.' });
      return json(res, 200, aula.pizarraAccion(u, cid, sub, d));
    }
    if (sec === 'llamada' && sub) {
      if (m === 'GET') return json(res, 200, aula.llamada(u, cid, sub, null));
      const d = await post(); if (!d) return;
      return json(res, 200, aula.llamada(u, cid, sub, d));
    }
    return json(res, 404, { error: 'No existe esta dirección de la API.' });
  } catch (e) { return fallo(res, e); }
};
