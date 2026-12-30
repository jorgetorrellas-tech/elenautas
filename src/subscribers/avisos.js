'use strict';
/* Avisos en la consola para la persona que administra el servidor. */
const eventos = require('./eventos');
const hora = () => new Date().toISOString();

eventos.on('contacto:recibido', (m) => console.log(hora(), 'Nuevo mensaje de contacto' + (m.motivo ? ' (' + m.motivo + ')' : '') + ': léelo con «npm run mensajes».'));
eventos.on('anuncio:propuesto', () => console.log(hora(), 'Nuevo anuncio en el tablón pendiente de aprobar: «npm run tablon».'));
eventos.on('ofertas:actualizadas', (n) => console.log(hora(), 'Ofertas de trabajo actualizadas' + (typeof n === 'number' ? ': ' + n + ' en total.' : '.')));
