'use strict';
/* Voces neuronales de ELEnautas (Piper): clave pública → modelo, hablante, nombre, zona y género.
   Los modelos se descargan con «npm run voz:instalar» (ver scripts/instalar-voz.js y voz/LICENCIAS.txt). */
/* Voces disponibles: clave pública -> modelo y hablante */
const VOCES = {
  'lucia': { modelo: 'es_ES-sharvard-medium', hablante: 1, nombre: 'Lucía', zona: 'España', g: 'f' },
  'carlos': { modelo: 'es_ES-davefx-medium', hablante: null, nombre: 'Carlos', zona: 'España', g: 'm' },
  'diego': { modelo: 'es_MX-ald-medium', hablante: null, nombre: 'Diego', zona: 'México', g: 'm' },
  'angelina': { modelo: 'es_ES-angelina-e1199-medium', hablante: null, nombre: 'Angelina', zona: 'Español neutro', g: 'f' }
};
/* Parámetros de entonación (v21): algo más de variación en el ritmo y la melodía para que suene menos mecánica */
const PROSODIA = { ruido: 0.72, ruidoDuracion: 0.9, pausa: 0.32, lento: 1.03 };

module.exports = { VOCES, PROSODIA };
