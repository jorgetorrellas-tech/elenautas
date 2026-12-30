'use strict';
/* Modelo de las ofertas de trabajo: colección, límites y tipos.
   Archivo de datos: datos/ofertas.json → { actualizado, fuente, items: Oferta[] } (ver types/index.d.ts).
   Tipos: uni (universidad), col (colegio o instituto), aca (academia), inv (investigación), bec (beca), ong. */
const ARCHIVO = 'ofertas.json';
const MAX = Number(process.env.OFERTAS_MAX) || 120;
const DIAS_SIN_FECHA = 60;
const TIPOS = ['uni', 'col', 'aca', 'inv', 'bec', 'ong'];
const FILTRO_POR_DEFECTO = 'spanish|español|espanol|espagnol|spagnolo|spanisch|hispan|castellano|\\bele\\b|lector|latin american|latinoamerican|iberian|ib[eé]rico';

module.exports = { ARCHIVO, MAX, DIAS_SIN_FECHA, TIPOS, FILTRO_POR_DEFECTO };
