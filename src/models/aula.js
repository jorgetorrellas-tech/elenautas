'use strict';
/* Modelo del aula virtual: límites y tipos de archivo permitidos.
   Los mensajes, los equipos, las salas y las pizarras están en la base de datos (models/chats.js);
   los archivos de la biblioteca de clase, en datos/archivos/. */
const MAX_MB = Number(process.env.ARCHIVO_MB) || 15;
const CLASE_MB = Number(process.env.ARCHIVOS_MB_CLASE) || 300;
const MAX_MENSAJES = 1500;      // por canal, en la memoria del servidor (en la base de datos están todos)
const MAX_TRAZOS = 4000;        // por sala
const TIPOS_ARCHIVO = {
  'application/pdf': 'pdf', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif',
  'audio/mpeg': 'mp3', 'audio/mp4': 'm4a', 'audio/x-m4a': 'm4a', 'audio/ogg': 'ogg', 'audio/wav': 'wav', 'audio/webm': 'weba',
  'video/mp4': 'mp4', 'video/webm': 'webm', 'text/plain': 'txt',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
  'application/vnd.oasis.opendocument.text': 'odt', 'application/vnd.oasis.opendocument.presentation': 'odp', 'application/vnd.oasis.opendocument.spreadsheet': 'ods'
};

module.exports = { MAX_MB, CLASE_MB, MAX_MENSAJES, MAX_TRAZOS, TIPOS_ARCHIVO };
