#!/usr/bin/env node
'use strict';
/* Comprueba el correo enviando una bienvenida de prueba: npm run correo -- tu@correo.com [profesor|alumno] */
const correo = require('../src/services/correo');
const { enviarBienvenida } = require('../src/services/bienvenida');

const [para, tipo] = process.argv.slice(2);
if (!para) { console.error('Indica a qué dirección se envía la prueba: npm run correo -- tu@correo.com'); process.exit(1); }
if (!correo.activo()) { console.error('El correo no está configurado: copia .env.example como .env y rellena SMTP_HOST, SMTP_USUARIO, SMTP_CLAVE y CORREO_DE.'); process.exit(1); }
enviarBienvenida({ nombre: 'Prueba', correo: para, tipo: tipo === 'profesor' ? 'profesor' : 'alumno' })
  .then(() => console.log('Enviado a ' + para + '. Si no lo ves, mira en la carpeta de correo no deseado.'))
  .catch((e) => { console.error('No se ha podido enviar: ' + e.message); process.exitCode = 1; });
