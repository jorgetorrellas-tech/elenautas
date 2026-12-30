'use strict';
/* Arranque de ELEnautas dividido en módulos: suscriptores, páginas, voz, cuentas, servidor, trabajos y apagado */
const C = require('../config');
const paginas = require('../services/paginas');
const { indice } = require('./estaticos');
const servidorHTTP = require('./servidor');
const cargarVoz = require('./voz');
const cargarCuentas = require('./cuentas');
const prepararApagado = require('./apagado');
const jobs = require('../jobs');

async function iniciar() {
  require('../subscribers');
  // Precarga: las direcciones de todas las páginas y la página principal
  console.log('Páginas con dirección propia: ' + paginas.cargar());
  cargarVoz();
  cargarCuentas();
  try { await indice(); } catch (e) { console.error('No encuentro public/index.html (ejecuta «npm run build»):', e.message); process.exit(1); }
  const servidor = servidorHTTP.crear();
  await new Promise((ok) => servidor.listen(C.PUERTO, C.HOST, ok));
  const local = C.HOST === '0.0.0.0' || C.HOST === '::' ? 'localhost' : C.HOST;
  console.log('ELEnautas ' + C.version + ' funcionando en http://' + local + ':' + C.PUERTO);
  console.log(C.CONTACTO ? 'Formulario de contacto activo: los mensajes se guardan en la base de datos (npm run mensajes)' : 'Formulario de contacto desactivado.');
  console.log(C.TABLON ? 'Tablón de profesores activo: aprueba los anuncios con «npm run tablon».' : 'Tablón de profesores desactivado.');
  console.log(C.OLLAMA_URL ? 'Asistente Eñe conectado a Ollama (' + C.OLLAMA_MODEL + ').' : 'Asistente Eñe en modo ELEnautas (sin modelo de lenguaje).');
  jobs.programar();
  console.log('Para pararlo, pulsa Ctrl + C.');
  prepararApagado(servidor);
  return servidor;
}

module.exports = { iniciar };
