'use strict';
/*
 * Ofertas de trabajo de ELE.
 *
 *   npm run ofertas                 → actualiza ahora mismo desde las fuentes de src/config/ofertas-fuentes.json
 *   npm run ofertas -- lista        → muestra las ofertas guardadas
 *
 * El servidor ya las actualiza solo cada 48 horas; esta orden sirve para forzarlo.
 */
const o = require('../src/services/ofertas');

(async () => {
  if (process.argv[2] === 'lista') {
    const d = o.leer();
    console.log((d.actualizado ? 'Actualizado: ' + d.actualizado + '\n' : '') + d.items.length + ' ofertas vigentes:\n');
    d.items.forEach((x) => console.log('  ' + (x.pl || 'sin fecha') + ' · ' + x.t + ' · ' + x.c + (x.p ? ' · ' + x.p : '') + '\n     ' + x.u));
    return;
  }
  const f = o.leerFuentes();
  if (!f.length) { console.error('No hay fuentes en src/config/ofertas-fuentes.json.'); process.exit(1); }
  console.log('Consultando ' + f.length + ' fuente(s)…');
  const r = await o.actualizar(null);
  r.fuentes.forEach((x) => console.log('  ✓ ' + x));
  r.errores.forEach((x) => console.log('  ✗ ' + x));
  console.log('Total: ' + r.total + ' ofertas vigentes (' + r.nuevas + ' nuevas).');
})().catch((e) => { console.error('Error:', e.message); process.exit(1); });
