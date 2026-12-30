'use strict';
/* Correo para restablecer la contraseña olvidada: enlace de un solo uso que caduca en una hora */
const { SITIO_URL, PUERTO } = require('../config');
const { enviar } = require('./correo');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function componer(u, token) {
  // la dirección sale de la configuración y nunca de la petición: la cabecera Host se puede falsificar
  const base = SITIO_URL || 'http://localhost:' + PUERTO;
  const url = base + '/cuenta?restablecer=' + encodeURIComponent(token);
  const aviso = 'Si no lo has pedido tú, no hagas nada: tu contraseña no cambia y el enlace caduca solo.';
  const texto = ['Hola:', '', 'Alguien ha pedido restablecer la contraseña de tu cuenta de ELEnautas. Para elegir una contraseña nueva, abre este enlace en la próxima hora:', '', url, '', aviso, '', '--', 'ELEnautas · elenautas.com · Instagram y TikTok: @elenautas'].join('\n');
  const html = '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Restablece tu contraseña de ELEnautas</title></head>'
    + '<body style="margin:0;background:#f4f6ff;font-family:Verdana,Arial,sans-serif;color:#151a33"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">'
    + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-top:6px solid #e4002b">'
    + '<tr><td style="padding:28px 28px 8px;font-size:22px;font-weight:bold;color:#c8102e">ELEnautas</td></tr>'
    + '<tr><td style="padding:0 28px"><h1 style="margin:8px 0 12px;font-size:24px;line-height:1.25">Restablece tu contraseña</h1><p style="margin:0 0 16px;font-size:16px;line-height:1.6">Alguien ha pedido restablecer la contraseña de tu cuenta. Para elegir una nueva, pulsa el botón en la próxima hora.</p>'
    + '<p style="margin:0 0 24px"><a href="' + esc(url) + '" style="display:inline-block;background:#c8102e;color:#ffffff;text-decoration:none;font-weight:bold;font-size:16px;padding:13px 22px;border-radius:8px">Elegir una contraseña nueva</a></p>'
    + '<p style="margin:0 0 24px;font-size:14px;line-height:1.5;color:#4b5172">Si el botón no funciona, copia esta dirección en tu navegador:<br><span style="word-break:break-all">' + esc(url) + '</span></p></td></tr>'
    + '<tr><td style="padding:16px 28px 24px;border-top:1px solid #e6dfd0;font-size:13px;line-height:1.5;color:#5c5670">' + esc(aviso) + '<br><br>© ' + new Date().getFullYear() + ' ELEnautas · Instagram y TikTok: @elenautas</td></tr>'
    + '</table></td></tr></table></body></html>';
  return { para: u.correo, asunto: 'Restablece tu contraseña de ELEnautas', texto, html };
}

/* Queda anotado en la tabla correos como los demás, pero con el enlace oculto: quien lea el registro no debe poder usarlo */
async function enviarRecuperacion(u, token) {
  const registro = require('../models/correos');
  const m = componer(u, token);
  let n = null;
  try { n = registro.anotar({ ...m, texto: m.texto.split(token).join('[enlace oculto]') }, 'recuperar', u.id); } catch (e) { console.error('No se ha podido anotar el correo en la base de datos:', e.message); }
  try { await enviar(m); } catch (e) { if (n) try { registro.resultado(n, e.message); } catch { /* el correo es lo importante */ } throw e; }
  if (n) try { registro.resultado(n, null); } catch { /* ya se ha enviado */ }
}

module.exports = { componer, enviarRecuperacion };
