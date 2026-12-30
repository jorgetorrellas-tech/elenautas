'use strict';
/* Correo de bienvenida para las cuentas nuevas: texto distinto para profesorado y alumnado. */
const { SITIO_URL, PUERTO, LEGAL } = require('../config');
const { enviarAnotado } = require('./correo');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Solo la primera palabra del nombre y solo letras: quien se registra escribe el nombre y también la dirección
   de destino, así que nadie debe poder usar este correo para mandar texto o enlaces suyos a otra persona. */
const nombrePila = (s) => (String(s || '').trim().split(/\s+/)[0].match(/^[\p{L}\p{M}'’-]{2,24}$/u) || [''])[0];

const PASOS = {
  profesor: {
    intro: 'Tu cuenta de profesor ya está lista. Para empezar:',
    pasos: [
      ['Crea tu primera clase', 'en «Mi cuenta» y comparte su código con tus alumnos.'],
      ['Entra en el aula virtual', 'para usar el chat, los equipos, las salas con pizarra y la biblioteca.'],
      ['Envía una tarea', 'a toda la clase, a un equipo o a un solo alumno, y corrígela con nota y comentario.']
    ],
    boton: 'Crear mi primera clase'
  },
  alumno: {
    intro: 'Tu cuenta de alumno ya está lista. Para empezar:',
    pasos: [
      ['Únete a tu clase', 'con el código que te dé tu profesor, en «Mi cuenta › Mis clases».'],
      ['Habla con tu clase', 'en el chat del aula virtual. Verás un aviso cuando tengas mensajes nuevos.'],
      ['Practica a tu ritmo', 'con lecturas, gramática, juegos y pódcasts de A1 a C2. Tus puntos se guardan en tu cuenta.']
    ],
    boton: 'Entrar en mi cuenta'
  }
};

function componer(u) {
  // la dirección sale de la configuración y nunca de la petición: la cabecera Host se puede falsificar
  const base = SITIO_URL || 'http://localhost:' + PUERTO;
  const T = PASOS[u.tipo] || PASOS.alumno, nombre = nombrePila(u.nombre);
  const hola = nombre ? '¡Hola, ' + nombre + '!' : '¡Hola!';
  const url = base + '/cuenta', priv = base + '/privacidad';
  const ayuda = LEGAL.correo ? 'Si no has creado tú esta cuenta, escríbenos a ' + LEGAL.correo + ' y la borraremos.' : 'Si no has creado tú esta cuenta, avísanos desde ' + base + '/contacto y la borraremos.';
  const texto = [hola, '', 'Te damos la bienvenida a ELEnautas. ' + T.intro, '',
    ...T.pasos.map((p, i) => (i + 1) + '. ' + p[0] + ' ' + p[1]), '', T.boton + ': ' + url, '',
    '--', 'Recibes este mensaje porque se ha creado una cuenta en ELEnautas con esta dirección. ' + ayuda, 'Privacidad: ' + priv, '', 'Instagram y TikTok: @elenautas', '© ' + new Date().getFullYear() + ' ELEnautas'].join('\n');
  const html = '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Te damos la bienvenida a ELEnautas</title></head>'
    + '<body style="margin:0;background:#fff6e5;font-family:Verdana,Arial,sans-serif;color:#2a2340"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">'
    + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-top:6px solid #e4002b">'
    + '<tr><td style="padding:28px 28px 8px;font-size:22px;font-weight:bold;color:#c8102e">ELEnautas</td></tr>'
    + '<tr><td style="padding:0 28px"><h1 style="margin:8px 0 12px;font-size:24px;line-height:1.25">' + esc(hola) + '</h1><p style="margin:0 0 16px;font-size:16px;line-height:1.6">Te damos la bienvenida a ELEnautas. ' + esc(T.intro) + '</p>'
    + '<ol style="margin:0 0 20px;padding-left:22px;font-size:16px;line-height:1.6">' + T.pasos.map((p) => '<li style="margin-bottom:10px"><b>' + esc(p[0]) + '</b> ' + esc(p[1]) + '</li>').join('') + '</ol>'
    + '<p style="margin:0 0 28px"><a href="' + esc(url) + '" style="display:inline-block;background:#c8102e;color:#ffffff;text-decoration:none;font-weight:bold;font-size:16px;padding:13px 22px;border-radius:8px">' + esc(T.boton) + '</a></p></td></tr>'
    + '<tr><td style="padding:16px 28px 24px;border-top:1px solid #e6dfd0;font-size:13px;line-height:1.5;color:#5c5670">Recibes este mensaje porque se ha creado una cuenta en ELEnautas con esta dirección. ' + esc(ayuda) + ' <a href="' + esc(priv) + '" style="color:#5c5670">Aviso de privacidad</a><br><br>Síguenos en <a href="https://www.instagram.com/elenautas/" style="color:#5c5670">Instagram</a> y <a href="https://www.tiktok.com/@elenautas" style="color:#5c5670">TikTok</a>: @elenautas<br>© ' + new Date().getFullYear() + ' ELEnautas</td></tr>'
    + '</table></td></tr></table></body></html>';
  return { para: u.correo, asunto: nombre ? nombre + ', te damos la bienvenida a ELEnautas' : 'Te damos la bienvenida a ELEnautas', texto, html };
}

/* Queda anotado en la tabla correos; «id» es el del primer intento cuando se reintenta */
const enviarBienvenida = (u, id) => enviarAnotado(componer(u), 'bienvenida', u.id, id);

module.exports = { componer, enviarBienvenida };
