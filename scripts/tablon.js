'use strict';
/*
 * Moderación del tablón de profesores.
 *
 *   npm run tablon                    → anuncios pendientes de revisión
 *   npm run tablon -- publicados      → anuncios publicados
 *   npm run tablon -- aprobar ID      → publica un anuncio pendiente
 *   npm run tablon -- rechazar ID     → borra un anuncio pendiente sin publicarlo
 *   npm run tablon -- borrar ID       → retira un anuncio publicado
 *   npm run tablon -- purgar          → retira los anuncios publicados hace más de 90 días
 *
 * Los cambios se ven en la web al momento: no hace falta reiniciar el servidor.
 */
const t = require('../src/services/tablon');

const [orden = 'pendientes', id] = process.argv.slice(2);
const fecha = (ms) => ms ? new Date(ms).toLocaleString('es-ES') : '';
const ficha = (a) => [
  '  ' + a.id + ' · ' + (a.clase === 'alumno' ? '[busca profesor] ' : '[ofrece clases] ') + a.nombre + ' · ' + a.tipo + ' · ' + a.modalidad + (a.lugar ? ' · ' + a.lugar : ''),
  '     Niveles: ' + (a.niveles || []).join(', ') + (a.idiomas ? ' · Idiomas: ' + a.idiomas : '') + (a.precio ? ' · Precio: ' + a.precio : ''),
  '     ' + a.perfil,
  '     Contacto: ' + a.contacto + ' · ' + (a.pub ? 'publicado el ' + fecha(a.pub) : 'enviado el ' + fecha(a.env))
].join('\n');

(async () => {
  const d = t.leer();
  if (orden === 'pendientes') {
    if (!d.pendientes.length) return console.log('No hay anuncios pendientes.');
    console.log(d.pendientes.length + ' pendiente(s):\n');
    d.pendientes.forEach((a) => console.log(ficha(a) + '\n'));
    console.log('Para publicar uno: npm run tablon -- aprobar ID');
  } else if (orden === 'publicados') {
    const v = t.vigentes(d);
    if (!v.length) return console.log('No hay anuncios publicados.');
    console.log(v.length + ' publicado(s):\n');
    v.forEach((a) => console.log(ficha(a) + '\n'));
  } else if (['aprobar', 'rechazar', 'borrar'].includes(orden)) {
    if (!id) { console.error('Falta el identificador. Ejemplo: npm run tablon -- ' + orden + ' 3f9a2c1b7e'); process.exit(1); }
    const a = await t[orden](id);
    if (!a) { console.error('No encuentro el anuncio ' + id + (orden === 'borrar' ? ' entre los publicados.' : ' entre los pendientes.')); process.exit(1); }
    console.log({ aprobar: 'Publicado', rechazar: 'Rechazado', borrar: 'Retirado' }[orden] + ': ' + a.nombre + ' (' + a.id + ').');
  } else if (orden === 'purgar') {
    const n = await t.purgar();
    console.log(n ? 'Retirados ' + n + ' anuncios caducados.' : 'No había anuncios caducados.');
  } else {
    console.error('Orden desconocida: ' + orden + '. Usa pendientes, publicados, aprobar, rechazar, borrar o purgar.');
    process.exit(1);
  }
})();
