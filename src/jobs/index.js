'use strict';
/*
 * Trabajos programados de ELEnautas (sin dependencias: temporizadores de Node).
 * Cada trabajo: { nombre, cada (ms), alArrancar (ms de espera para la primera vez, opcional), activo(), tarea() }.
 * Los temporizadores no impiden que el proceso termine (unref).
 */
const TRABAJOS = [require('./ofertas'), require('./limpiar-cupos'), require('./limpiar-chats')];

function programar() {
  for (const t of TRABAJOS) {
    if (t.activo && !t.activo()) { if (t.alDesactivado) t.alDesactivado(); continue; }
    if (t.alProgramar) t.alProgramar();
    const ejecutar = () => Promise.resolve().then(t.tarea).catch((e) => console.error('Trabajo «' + t.nombre + '»:', e.message));
    if (t.alArrancar != null) setTimeout(ejecutar, t.alArrancar).unref();
    setInterval(ejecutar, t.cada).unref();
  }
}

module.exports = { programar, TRABAJOS };
