'use strict';
/*
 * ELEnautas · servidor Node.js (punto de entrada)
 * Sin dependencias externas: solo módulos que trae Node.
 *
 *   npm run build   → genera public/ a partir de client/ (lo hace también npm start)
 *   npm start       → http://localhost:3000
 *   npm run dev     → archivos de la web sin empaquetar y reinicio automático
 *
 * La configuración (variables de entorno) está en src/config/index.js.
 */
require('./loaders').iniciar().catch((e) => {
  console.error('ELEnautas no ha podido arrancar:', e);
  process.exit(1);
});
