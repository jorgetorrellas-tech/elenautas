'use strict';
/* GET /api/voz?v=voz&r=velocidad&t=texto · audio de la voz neuronal (se guarda en caché) */
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const { VOZ_POR_HORA } = require('../../config');
const voz = require('../../services/voz');
const { json, fallo, soloMetodos } = require('../middlewares/respuestas');
const { cupo } = require('../middlewares/cupos');
const { ipDe } = require('../middlewares/red');

module.exports = async function rutaVoz(req, res, url) {
  if (!soloMetodos(req, res, ['GET', 'HEAD'])) return;
  if (!voz.info().activa) return json(res, 501, { error: 'La voz neuronal no está instalada en este servidor.' });
  const texto = String(url.searchParams.get('t') || '');
  if (!texto.trim() || texto.length > 600) return json(res, 400, { error: 'Texto vacío o demasiado largo.' });
  if (!cupo('vozt:' + ipDe(req), 6000)) return json(res, 429, { error: 'Demasiadas peticiones de audio. Espera un poco.' });
  try {
    // los audios ya generados se sirven sin límite práctico; los nuevos cuentan para el cupo por hora (VOZ_POR_HORA)
    const a = await voz.audio(String(url.searchParams.get('v') || ''), texto, url.searchParams.get('r'), () => cupo('voz:' + ipDe(req), VOZ_POR_HORA));
    const st = await fsp.stat(a.archivo);
    res.statusCode = 200;
    res.setHeader('Content-Type', a.ext === 'mp3' ? 'audio/mpeg' : 'audio/wav');
    res.setHeader('Cache-Control', 'public, max-age=2592000');
    res.setHeader('Content-Length', st.size);
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(a.archivo).pipe(res);
  } catch (e) { return fallo(res, e); }
};
