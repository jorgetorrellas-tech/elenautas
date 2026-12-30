'use strict';
/* Modelo de los mensajes del formulario de contacto.
   Se guardan en la base de datos, tabla contacto (services/contacto.js). Se leen con «npm run mensajes». */
const limpio = (v, max) => String(v == null ? '' : v)
  .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
  .trim()
  .slice(0, max);

/* Devuelve { mensaje } si es válido o { error } con el motivo */
function crear(d) {
  const m = {
    fecha: new Date().toISOString(),
    nombre: limpio(d.nombre, 80),
    correo: limpio(d.correo, 120),
    perfil: limpio(d.perfil, 60),
    motivo: limpio(d.motivo, 60),
    mensaje: String(d.mensaje == null ? '' : d.mensaje).replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').trim().slice(0, 3000)
  };
  if (m.mensaje.length < 10) return { error: 'Escribe un poco más: al menos 10 caracteres.' };
  if (m.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.correo)) return { error: 'Revisa el correo electrónico: parece incompleto.' };
  return { mensaje: m };
}

module.exports = { crear, limpio };
