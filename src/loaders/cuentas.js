'use strict';
/* Cuentas y aula virtual: carga los datos y conecta los dos servicios mediante el bus de eventos */
const { CUENTAS } = require('../config');
const cuentas = require('../services/cuentas');
const aula = require('../services/aula');
const oauth = require('../services/oauth');
const correo = require('../services/correo');
const eventos = require('../subscribers/eventos');

module.exports = function cargarCuentas() {
  cuentas.ganchos({
    equipo: (cid, eid) => aula.equipoMiembros(cid, eid),
    alRegistrar: (u) => eventos.emit('usuario:registrado', { id: u.id, nombre: u.nombre, correo: u.correo, tipo: u.tipo }),
    alEntrarEnClase: (cid, uid) => eventos.emit('clase:alta', cid, uid),
    alBorrarUsuario: (uid) => eventos.emit('usuario:borrado', uid),
    alBorrarClase: (cid) => eventos.emit('clase:borrada', cid),
    datosExtra: (uid) => Object.assign(aula.datosDe(uid), { tablero: require('../services/tablero').dePersona(uid) })
  });
  if (!CUENTAS) return;
  cuentas.cargar();
  const pr = oauth.activos();
  console.log('Cuentas activas. Entrar con: correo' + Object.keys(pr).filter((k) => pr[k]).map((k) => ', ' + oauth.nombres[k]).join(''));
  console.log(correo.activo() ? 'Correo de bienvenida activo (desde ' + correo.remitente().dir + ').' : 'Correo de bienvenida sin configurar: rellena SMTP_HOST y CORREO_DE (ver .env.example).');
};
