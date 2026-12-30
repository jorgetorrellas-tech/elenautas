'use strict';
/* Correo de bienvenida al crear una cuenta. Va aparte del registro: si el correo falla, la cuenta se crea igual.
   Los fallos pasajeros se reintentan al cabo de un minuto y de diez. */
const eventos = require('./eventos');
const correo = require('../services/correo');
const { enviarBienvenida } = require('../services/bienvenida');

const REINTENTOS = [60e3, 600e3];

/* Cada intento queda anotado en la tabla correos, en la misma fila */
function intentar(u, n, id) {
  enviarBienvenida(u, id).catch((e) => {
    const otra = !e.permanente && n < REINTENTOS.length;
    console.error(new Date().toISOString(), 'No se ha podido enviar un correo de bienvenida: ' + e.message + (otra ? ' Se volverá a intentar.' : ''));
    if (otra) setTimeout(intentar, REINTENTOS[n], u, n + 1, e.idCorreo).unref();
  });
}

eventos.on('usuario:registrado', (u) => { if (u.correo && correo.activo()) intentar(u, 0); });
