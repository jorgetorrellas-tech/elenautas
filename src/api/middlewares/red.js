'use strict';
/* Dirección IP y dirección pública de cada petición (respetando el proxy si TRUST_PROXY=1) */
const { TRUST_PROXY, SITIO_URL } = require('../../config');

function ipDe(req) {
  if (TRUST_PROXY) {
    const xff = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (xff) return xff;
  }
  return req.socket.remoteAddress || 'desconocida';
}

function baseDe(req) {
  if (SITIO_URL) return SITIO_URL;
  const proto = (TRUST_PROXY && String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim()) || (req.socket.encrypted ? 'https' : 'http');
  const host = String((TRUST_PROXY && req.headers['x-forwarded-host']) || req.headers.host || 'localhost').split(',')[0].trim().replace(/[^\w.:-]/g, '');
  return proto + '://' + host;
}

function esSeguro(req) {
  if (SITIO_URL.startsWith('https://')) return true;
  if (TRUST_PROXY && String(req.headers['x-forwarded-proto'] || '').startsWith('https')) return true;
  return !!req.socket.encrypted;
}

module.exports = { ipDe, baseDe, esSeguro };
