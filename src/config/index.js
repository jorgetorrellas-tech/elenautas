'use strict';
/*
 * Configuración de ELEnautas: variables de entorno y rutas de las carpetas.
 * Todas las variables son opcionales. Se pueden escribir en un archivo .env en la raíz (ver .env.example).
 *
 *   PORT, HOST          puerto (3000) e interfaz de red (0.0.0.0)
 *   DATOS               carpeta de datos (./datos): cuentas, tablón, ofertas, mensajes, aula, caché de voz
 *   SITIO_URL           dirección pública sin barra final (https://elenautas.es): canónicas y mapa del sitio
 *   TRUST_PROXY=1       detrás de nginx u otro proxy (usa X-Forwarded-For y X-Forwarded-Proto)
 *   LOG=1               una línea por petición en la consola
 *   CONTACTO=no         desactiva el formulario de contacto
 *   TABLON=no           desactiva el tablón de profesores
 *   CUENTAS=no          desactiva las cuentas y el aula virtual
 *   OFERTAS_HORAS       cada cuántas horas se actualizan las ofertas de trabajo (48; 0 = nunca)
 *   OLLAMA_URL, OLLAMA_MODEL   modelo propio para el asistente Eñe (llama3.1 por defecto)
 *   IA_POR_HORA, VOZ_POR_HORA  cupos por conexión y hora (30 y 1200)
 *   CONVERSAR_POR_HORA, CONVERSAR_POR_SESION   cupos por hora de «Conversa con los personajes» (120 por conexión y 60 por sesión); usa el mismo modelo que Eñe
 *   CONVERSAR_A_LA_VEZ  conversaciones que pueden esperar a la vez la respuesta del modelo (4)
 *   VOZ_DIR, PYTHON, VOZ_CACHE_MB   voz neuronal (ver services/voz.js)
 *   TITULAR, TITULAR_NIF, TITULAR_DOMICILIO, TITULAR_CORREO (por omisión info@elenautas.com), ALOJAMIENTO   datos del aviso legal
 *   GOOGLE_CLIENT_ID/SECRET, MICROSOFT_CLIENT_ID/SECRET, FACEBOOK_APP_ID/SECRET   entrar con esos servicios (services/oauth.js)
 *   SMTP_HOST, SMTP_PORT (587), SMTP_USUARIO, SMTP_CLAVE, CORREO_DE   correo de bienvenida (services/correo.js)
 *   STUN_URL, TURN_URL, TURN_USUARIO, TURN_CLAVE   videollamada del aula virtual (services/aula.js)
 *   ARCHIVO_MB, ARCHIVOS_MB_CLASE   tamaño de los archivos del aula y de las entregas (models/aula.js)
 *   CHAT_DIAS (30)      días que se guardan los mensajes de los chats y las conversaciones con Eñe (jobs/limpiar-chats.js)
 *   TABLON_DIAS (90), OFERTAS_MAX (120)   vida de los anuncios y número de ofertas (models/anuncio.js y models/oferta.js)
 */
const path = require('node:path');

const RAIZ = path.resolve(__dirname, '..', '..');
// Lo que ya esté en el entorno tiene prioridad sobre el archivo .env (Node.js 20.12 o posterior)
try { process.loadEnvFile(path.join(RAIZ, '.env')); } catch (e) { if (e.code && e.code !== 'ENOENT') console.error('No se ha podido leer .env:', e.message); }
const E = process.env;
const { version } = require(path.join(RAIZ, 'package.json'));

const LEGAL = Object.fromEntries(Object.entries({
  titular: E.TITULAR, nif: E.TITULAR_NIF, domicilio: E.TITULAR_DOMICILIO,
  correo: E.TITULAR_CORREO || 'info@elenautas.com', alojamiento: E.ALOJAMIENTO
}).filter(([, v]) => v && String(v).trim()).map(([k, v]) => [k, String(v).trim().slice(0, 200)]));

const DATOS = path.resolve(E.DATOS || path.join(RAIZ, 'datos'));

module.exports = {
  version,
  RAIZ,
  PUERTO: Number(E.PORT) || 3000,
  HOST: E.HOST || '0.0.0.0',
  /* carpetas y archivos */
  PUBLICO: path.join(RAIZ, 'public'),
  DATOS,
  SEO_PAGINAS: path.join(RAIZ, 'seo', 'paginas.json'),
  VOZ_DIR: path.resolve(E.VOZ_DIR || path.join(RAIZ, 'voz')),
  VOZ_TRABAJADOR: path.join(RAIZ, 'scripts', 'voz_trabajador.py'),
  OFERTAS_FUENTES: path.join(__dirname, 'ofertas-fuentes.json'),
  OFERTAS_SEMILLA: path.join(RAIZ, 'src', 'models', 'semillas', 'ofertas.json'),
  /* funciones que se pueden activar o desactivar */
  CONTACTO: E.CONTACTO !== 'no',
  TABLON: E.TABLON !== 'no',
  CUENTAS: E.CUENTAS !== 'no',
  TRUST_PROXY: E.TRUST_PROXY === '1',
  LOG: E.LOG === '1',
  OFERTAS_HORAS: E.OFERTAS_HORAS == null ? 48 : Number(E.OFERTAS_HORAS),
  OLLAMA_URL: (E.OLLAMA_URL || '').replace(/\/+$/, ''),
  OLLAMA_MODEL: E.OLLAMA_MODEL || 'llama3.1',
  SITIO_URL: (E.SITIO_URL || '').replace(/\/+$/, ''),
  IA_POR_HORA: Number(E.IA_POR_HORA) || 30,
  /* «Conversa con los personajes» (POST /api/conversar): mensajes por hora por conexión y por sesión */
  CONVERSAR_POR_HORA: Number(E.CONVERSAR_POR_HORA) || 120,
  CONVERSAR_POR_SESION: Number(E.CONVERSAR_POR_SESION) || 60,
  /* conversaciones que esperan a la vez la respuesta del modelo; las demás reciben un «inténtalo en unos segundos» */
  CONVERSAR_A_LA_VEZ: Math.max(1, Math.floor(Number(E.CONVERSAR_A_LA_VEZ)) || 4),
  CHAT_DIAS: Math.max(1, Number(E.CHAT_DIAS) || 30),
  VOZ_POR_HORA: Number(E.VOZ_POR_HORA) || 1200,
  /* correo saliente (bienvenida) */
  CORREO: { host: (E.SMTP_HOST || '').trim(), puerto: Number(E.SMTP_PORT) || 587, usuario: (E.SMTP_USUARIO || '').trim(), clave: E.SMTP_CLAVE || '', de: (E.CORREO_DE || '').trim() },
  LEGAL
};
