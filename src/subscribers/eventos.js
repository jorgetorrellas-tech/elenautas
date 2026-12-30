'use strict';
/* Bus de eventos de ELEnautas: los servicios avisan de lo que pasa y los suscriptores reaccionan
   (tareas asíncronas que no deben retrasar la respuesta a la página).
   Eventos: usuario:registrado, usuario:borrado, clase:alta, clase:borrada, contacto:recibido, anuncio:propuesto, ofertas:actualizadas */
const { EventEmitter } = require('node:events');

const eventos = new EventEmitter();
eventos.setMaxListeners(50);

module.exports = eventos;
