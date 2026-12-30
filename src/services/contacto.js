'use strict';
/* Formulario de contacto: guarda cada mensaje en la base de datos (tabla contacto) y avisa a los suscriptores.
   Se leen con «npm run mensajes». */
const bd = require('../models/bd');
const eventos = require('../subscribers/eventos');

async function guardar(m) {
  bd.insertar('contacto', { fecha: Date.parse(m.fecha) || Date.now(), nombre: m.nombre, correo: m.correo, perfil: m.perfil, motivo: m.motivo, mensaje: m.mensaje });
  eventos.emit('contacto:recibido', m);
}

module.exports = { guardar };
