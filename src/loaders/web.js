'use strict';
/* La web: mapa del sitio, robots.txt, redirecciones, archivos estáticos y páginas con dirección propia
   (/clases/…, /gramatica/…, /infografias/…) con su título, descripción y resumen para los buscadores */
const paginas = require('../services/paginas');
const { servirArchivo, indice } = require('./estaticos');
const { noEncontrado } = require('../api/middlewares/respuestas');
const { baseDe } = require('../api/middlewares/red');

async function atenderWeb(req, res, url, ruta) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.statusCode = 405;
    return res.end();
  }
  // Mapa del sitio y robots.txt para los buscadores
  if (ruta === '/sitemap.xml' || ruta === '/robots.txt') {
    const cuerpo = Buffer.from(ruta === '/robots.txt' ? paginas.robots(baseDe(req)) : paginas.sitemap(baseDe(req)));
    res.statusCode = 200;
    res.setHeader('Content-Type', ruta === '/robots.txt' ? 'text/plain; charset=utf-8' : 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('Content-Length', cuerpo.length);
    return res.end(req.method === 'HEAD' ? undefined : cuerpo);
  }
  if (ruta === '/index.html') { res.statusCode = 301; res.setHeader('Location', '/' + url.search); return res.end(); }
  if (ruta.length > 1 && ruta.endsWith('/')) { res.statusCode = 301; res.setHeader('Location', ruta.replace(/\/+$/, '') + url.search); return res.end(); }
  // Archivos: tienen extensión o están en las carpetas de recursos
  if (/\.[a-z0-9]{1,12}$/i.test(ruta) || /^\/(app|fonts|js|scripts|styles)\//.test(ruta)) {
    if (await servirArchivo(req, res, ruta)) return;
    return noEncontrado(req, res);
  }
  // Páginas: cada apartado tiene su dirección
  const pg = paginas.pagina(ruta);
  const otra = !pg && paginas.canonica(ruta);
  if (otra) { res.statusCode = 301; res.setHeader('Location', otra + url.search); return res.end(); }
  if (pg || ruta === '/' || paginas.plausible(ruta)) {
    const e = await indice();
    const tpl = paginas.plantilla(e.cuerpo.toString('utf8'), e.etag);
    return paginas.servir(req, res, tpl, pg, baseDe(req), 200, !pg && ruta !== '/');
  }
  return noEncontrado(req, res);
}

module.exports = { atenderWeb };
