'use strict';
/*
 * Envío de correo por SMTP, sin dependencias (solo node:net y node:tls).
 * Se activa si están SMTP_HOST y un remitente (CORREO_DE o un SMTP_USUARIO que sea una dirección).
 *
 * - Puerto 465: conexión cifrada desde el principio. Cualquier otro: STARTTLS si el servidor lo ofrece.
 * - La contraseña nunca se envía por una conexión sin cifrar (salvo a un servidor en la misma máquina).
 */
const net = require('node:net');
const tls = require('node:tls');
const crypto = require('node:crypto');
const { CORREO } = require('../config');

const ESPERA_MS = 20000;
const unaLinea = (s) => String(s == null ? '' : s).replace(/[\r\n\u0000]+/g, ' ').trim();
const DIRECCION = /^[^\s@<>",;:\\]+@[^\s@<>",;:\\]+$/;

/* «ELEnautas <info@elenautas.com>» o solo la dirección */
function remitente() {
  const s = unaLinea(CORREO.de || CORREO.usuario);
  const m = s.match(/^"?([^"<]*?)"?\s*<([^<>]+)>$/);
  const dir = (m ? m[2] : s).trim();
  return DIRECCION.test(dir) ? { nombre: (m && m[1].trim()) || 'ELEnautas', dir } : null;
}
const activo = () => !!(CORREO.host && remitente());

/* ---------- mensaje MIME ---------- */
const b64 = (s) => Buffer.from(s, 'utf8').toString('base64').replace(/.{76}(?=.)/g, '$&\r\n');
/* RFC 2047: cada palabra codificada tiene como máximo 75 caracteres y no parte ninguna letra */
function cabecera(s) {
  s = unaLinea(s);
  if (/^[\x20-\x7e]*$/.test(s)) return s;
  const trozos = [''];
  for (const c of s) {
    if (Buffer.byteLength(trozos[trozos.length - 1] + c) > 42) trozos.push('');
    trozos[trozos.length - 1] += c;
  }
  return trozos.map((t) => '=?UTF-8?B?' + Buffer.from(t, 'utf8').toString('base64') + '?=').join('\r\n ');
}
function componer(de, m) {
  const sep = 'le-' + crypto.randomBytes(12).toString('hex');
  const parte = (tipo, s) => ['--' + sep, 'Content-Type: ' + tipo + '; charset=utf-8', 'Content-Transfer-Encoding: base64', '', b64(s)];
  return [
    'From: ' + (/^[\w .-]+$/.test(de.nombre) ? '"' + de.nombre + '"' : cabecera(de.nombre)) + ' <' + de.dir + '>',
    'To: <' + m.para + '>',
    'Subject: ' + cabecera(m.asunto),
    'Date: ' + new Date().toUTCString().replace('GMT', '+0000'),
    'Message-ID: <' + crypto.randomUUID() + '@' + de.dir.split('@')[1] + '>',
    'Auto-Submitted: auto-generated',
    'MIME-Version: 1.0',
    'Content-Type: multipart/alternative; boundary="' + sep + '"',
    '',
    ...parte('text/plain', m.texto),
    ...parte('text/html', m.html),
    '--' + sep + '--', ''
  ].join('\r\n');
}

/* ---------- conversación SMTP ---------- */
function lector(s) {
  let buf = '', lineas = [], espera = null, fallo = null;
  const mirar = () => {
    if (!espera) return;
    const i = lineas.findIndex((l) => /^\d{3}(?: |$)/.test(l));   // «250-…» continúa; «250 …» es la última línea
    const e = espera;
    if (i >= 0) { espera = null; const r = lineas.splice(0, i + 1); e.ok({ codigo: Number(r[i].slice(0, 3)), lineas: r.map((l) => l.slice(4)) }); }
    else if (fallo) { espera = null; e.mal(fallo); }
  };
  const alLlegar = (b) => {
    buf += b.toString('utf8');
    let k;
    while ((k = buf.indexOf('\n')) >= 0) { lineas.push(buf.slice(0, k).replace(/\r$/, '')); buf = buf.slice(k + 1); }
    mirar();
  };
  const alFallar = (e) => { fallo = fallo || e; mirar(); };
  const alCerrar = () => alFallar(new Error('El servidor de correo ha cerrado la conexión.'));
  const alCaducar = () => s.destroy(new Error('El servidor de correo no responde.'));
  s.on('data', alLlegar); s.on('error', alFallar); s.on('close', alCerrar);
  s.setTimeout(ESPERA_MS, alCaducar);
  return {
    leer: () => new Promise((ok, mal) => { espera = { ok, mal }; mirar(); }),
    soltar: () => { s.setTimeout(0); s.off('timeout', alCaducar); s.off('data', alLlegar); s.off('close', alCerrar); }
  };
}

async function enviar(m) {
  const de = remitente();
  if (!activo()) throw Object.assign(new Error('El correo no está configurado (SMTP_HOST y CORREO_DE).'), { permanente: true });
  if (!DIRECCION.test(m.para) || !/^[\x21-\x7e]+$/.test(m.para)) throw Object.assign(new Error('Dirección de destino no admitida.'), { permanente: true });
  const { host, puerto, usuario, clave } = CORREO;
  const nombreTLS = net.isIP(host) ? {} : { servername: host };
  const local = host === 'localhost' || host === '127.0.0.1' || host === '::1';
  let cifrada = puerto === 465;
  let s = cifrada ? tls.connect({ host, port: puerto, ...nombreTLS }) : net.connect({ host, port: puerto });
  let canal = lector(s);

  const pedir = async (orden, esperado, que) => {
    if (orden != null) s.write(orden + '\r\n');
    const r = await canal.leer();
    if (!esperado.includes(r.codigo)) throw Object.assign(new Error((que || 'El servidor de correo ha rechazado el envío') + ' (' + r.codigo + ' ' + r.lineas.join(' ').slice(0, 200) + ')'), { permanente: r.codigo >= 500 });
    return r;
  };
  const yo = de.dir.split('@')[1];
  const saludar = async () => (await pedir('EHLO ' + yo, [250])).lineas.map((l) => l.toUpperCase());

  try {
    await pedir(null, [220]);
    let ext = await saludar();
    if (!cifrada && ext.includes('STARTTLS')) {
      await pedir('STARTTLS', [220]);
      canal.soltar();                       // lo que llegue sin cifrar a partir de aquí se descarta
      s = tls.connect({ socket: s, ...(nombreTLS.servername ? nombreTLS : { host }) });
      canal = lector(s);
      cifrada = true;
      ext = await saludar();
    }
    if (usuario && clave) {
      if (!cifrada && !local) throw Object.assign(new Error('El servidor de correo no ofrece conexión cifrada: no se envía la contraseña.'), { permanente: true });
      const auth = (ext.find((l) => l.startsWith('AUTH')) || '').split(/[ =]/);
      const malo = 'El servidor de correo no acepta el usuario o la contraseña';
      if (auth.includes('LOGIN') && !auth.includes('PLAIN')) {
        await pedir('AUTH LOGIN', [334], malo);
        await pedir(Buffer.from(usuario).toString('base64'), [334], malo);
        await pedir(Buffer.from(clave).toString('base64'), [235], malo);
      } else await pedir('AUTH PLAIN ' + Buffer.from('\u0000' + usuario + '\u0000' + clave).toString('base64'), [235], malo);
    }
    await pedir('MAIL FROM:<' + de.dir + '>', [250]);
    await pedir('RCPT TO:<' + m.para + '>', [250, 251]);
    await pedir('DATA', [354]);
    await pedir(componer(de, m).replace(/^\./gm, '..') + '.', [250]);
    s.write('QUIT\r\n');
  } finally { s.end(); setTimeout(() => s.destroy(), 2000).unref(); }
}

/* Envía y deja constancia en la base de datos (tabla correos). «id»: el del primer intento, para que los reintentos
   cuenten en la misma fila. Devuelve el id; si falla, el error lo lleva en e.idCorreo. */
async function enviarAnotado(m, tipo, usuario, id) {
  const registro = require('../models/correos');
  let n = id;
  try { if (!n) n = registro.anotar(m, tipo, usuario); } catch (e) { console.error('No se ha podido anotar el correo en la base de datos:', e.message); }
  try { await enviar(m); } catch (e) {
    if (n) try { registro.resultado(n, e.message); } catch { /* el correo es lo importante */ }
    throw Object.assign(e, { idCorreo: n });
  }
  if (n) try { registro.resultado(n, null); } catch { /* ya se ha enviado */ }
  return n;
}

module.exports = { activo, enviar, enviarAnotado, remitente };
