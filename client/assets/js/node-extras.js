/* ELEnautas · funciones de la versión Node.js
   Si el servidor tiene activo el formulario de contacto, añade el botón «Enviar al equipo»
   y manda el mensaje a /api/contacto. También conecta el tablón de profesores (/api/tablon),
   las ofertas de trabajo (/api/ofertas) y, si existe, el modelo propio del asistente Eñe (/api/ia).
   Si no hay servidor, la página funciona igual que siempre. */
(function () {
  'use strict';
  var api = false;
  var $ = function (s) { return document.querySelector(s); };
  var valor = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; };

  function ajustarTextos() {
    var nota = $('#ctnote');
    if (nota) nota.innerHTML = 'Escribe tu mensaje y pulsa «Enviar al equipo»: llegará directamente a ELEnautas. También puedes escribirnos a <a href="mailto:info@elenautas.com">info@elenautas.com</a>.';
    var aviso = document.querySelector('[data-view="contacto"] form p.mini:last-of-type');
    if (aviso) aviso.textContent = 'Al pulsar «Enviar al equipo», tu mensaje se guarda en el servidor de ELEnautas para que el equipo pueda leerlo y responderte. No se usa para nada más.';
  }

  function preparar() {
    if (!api) return;
    var form = document.querySelector('[data-view="contacto"] form');
    if (!form) return;
    if (!document.getElementById('ctsendb')) {
      var fila = form.querySelector('.row');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.id = 'ctsendb';
      b.textContent = '✉️ Enviar al equipo';
      b.addEventListener('click', enviar);
      fila.insertBefore(b, fila.firstChild);
      // Campo trampa para robots: invisible para las personas
      var t = document.createElement('input');
      t.type = 'text';
      t.id = 'ctweb';
      t.name = 'web';
      t.tabIndex = -1;
      t.autocomplete = 'off';
      t.setAttribute('aria-hidden', 'true');
      t.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
      form.appendChild(t);
    }
    ajustarTextos();
  }

  function estado(clase, texto) {
    var st = $('#ctst');
    if (!st) return;
    st.className = 'fb' + (clase ? ' ' + clase : '');
    st.textContent = texto;
  }

  function enviar() {
    var b = document.getElementById('ctsendb');
    var datos = {
      nombre: valor('ctnom'),
      correo: valor('ctcor'),
      perfil: valor('ctper'),
      motivo: valor('ctmot'),
      mensaje: valor('ctmsg'),
      web: valor('ctweb')
    };
    if (datos.mensaje.length < 10) {
      estado('bad', 'Escribe un poco más: al menos 10 caracteres.');
      var m = document.getElementById('ctmsg'); if (m) m.focus();
      return;
    }
    if (datos.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)) {
      estado('bad', 'Revisa el correo electrónico: parece incompleto.');
      var c = document.getElementById('ctcor'); if (c) c.focus();
      return;
    }
    b.disabled = true;
    estado('', 'Enviando…');
    fetch('/api/contacto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.ok) {
          estado('good', '¡Gracias! Tu mensaje ha llegado al equipo de ELEnautas.');
          var msg = document.getElementById('ctmsg'); if (msg) msg.value = '';
        } else {
          estado('bad', j.error || 'No se ha podido enviar. Inténtalo más tarde o copia el mensaje.');
        }
      });
    }).catch(function () {
      estado('bad', 'No hay conexión con el servidor. Copia el mensaje y envíalo por otro canal.');
    }).then(function () { b.disabled = false; });
  }

  /* Tablón de profesores y ofertas de trabajo: los sirve este servidor */
  window.ELENODE = { tablon: true, ofertas: true };

  /* Asistente Eñe: si el servidor tiene un modelo propio (Ollama), la web lo usa a través de /api/ia */
  function activarIA() {
    window.LEIA = function (prompt) {
      return fetch('/api/ia', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: prompt }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'error'); return j.text; }); });
    };
  }

  fetch('/api/salud', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j) return;
      if (j.contacto) { api = true; preparar(); }
      if (j.tablon === false) window.ELENODE.tablon = false;
      if (j.ia) activarIA();
      window.ELENODE.cuentas = !!j.cuentas;
      window.ELENODE.proveedores = j.proveedores || {};
      window.ELENODE.voz = j.voz || false;
      window.ELENODE.legal = j.legal || {};
      try { window.dispatchEvent(new Event('lenode')); } catch (e) {}
    })
    .catch(function () {});
  window.addEventListener('hashchange', function () { setTimeout(preparar, 80); });
  window.addEventListener('leroute', function () { setTimeout(preparar, 80); });
})();
