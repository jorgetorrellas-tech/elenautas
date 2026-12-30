'use strict';
/* Modelo de los anuncios del tablón de profesores y alumnos: colección, valores permitidos y validación.
   Archivo de datos: datos/tablon.json → { publicados: Anuncio[], pendientes: Anuncio[] } (ver types/index.d.ts) */
const { limpio } = require('./almacen');

const ARCHIVO = 'tablon.json';
const DIAS = Number(process.env.TABLON_DIAS) || 90;
const TIPOS = ['Clases individuales', 'Clases en grupo', 'Curso intensivo', 'Preparación DELE o SIELE', 'Español profesional (EFE)', 'Conversación', 'Taller o seminario', 'Clases para niños'];
const MODALIDADES = ['En línea', 'Presencial', 'Mixta'];
const NIVELES = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const esCorreo = (s) => /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[a-z]{2,24}$/i.test(s);
const esEnlace = (s) => /^https:\/\/[^\s<>"']+$/i.test(s);

/* Devuelve { anuncio } si es válido o { errores: [...] } */
function validar(x) {
  const a = {
    clase: x.clase === 'alumno' ? 'alumno' : 'profe',   // profe: ofrece clases · alumno: busca profesor
    nombre: limpio(x.nombre, 80),
    perfil: limpio(x.perfil, 600),
    tipo: TIPOS.includes(x.tipo) ? x.tipo : TIPOS[0],
    modalidad: MODALIDADES.includes(x.modalidad) ? x.modalidad : MODALIDADES[0],
    lugar: limpio(x.lugar, 90),
    niveles: (Array.isArray(x.niveles) ? x.niveles : []).filter((n) => NIVELES.includes(n)),
    idiomas: limpio(x.idiomas, 90),
    precio: limpio(x.precio, 60),
    contacto: limpio(x.contacto, 140)
  };
  const errores = [];
  if (a.nombre.length < 2) errores.push('el nombre');
  if (a.perfil.length < 20) errores.push('la formación y experiencia (al menos 20 caracteres)');
  if (!a.niveles.length) errores.push('al menos un nivel');
  if (!(esCorreo(a.contacto) || esEnlace(a.contacto))) errores.push('un correo o un enlace https de contacto');
  if (a.clase === 'alumno' && !x.mayor) errores.push('la declaración de mayoría de edad');
  return errores.length ? { errores } : { anuncio: a };
}

module.exports = { ARCHIVO, DIAS, TIPOS, MODALIDADES, NIVELES, esCorreo, esEnlace, validar };
