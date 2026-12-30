/* Tipos de ELEnautas (servidor). Sirven de documentación y para la comprobación de tipos del editor
   (con «// @ts-check» al principio de un archivo .js o con checkJs en jsconfig.json). */
import type { IncomingMessage, ServerResponse } from 'node:http';

/* ---------- Configuración (src/config) ---------- */
export interface Config {
  version: string;
  RAIZ: string;
  PUERTO: number;
  HOST: string;
  PUBLICO: string;
  DATOS: string;
  SEO_PAGINAS: string;
  VOZ_DIR: string;
  VOZ_TRABAJADOR: string;
  OFERTAS_FUENTES: string;
  OFERTAS_SEMILLA: string;
  CONTACTO: boolean;
  TABLON: boolean;
  CUENTAS: boolean;
  TRUST_PROXY: boolean;
  LOG: boolean;
  OFERTAS_HORAS: number;
  OLLAMA_URL: string;
  OLLAMA_MODEL: string;
  SITIO_URL: string;
  IA_POR_HORA: number;
  VOZ_POR_HORA: number;
  /** días que se guardan los mensajes de chat y las charlas con Eñe (30) */
  CHAT_DIAS: number;
  CORREO: { host: string; puerto: number; usuario: string; clave: string; de: string };
  LEGAL: Partial<Record<'titular' | 'nif' | 'domicilio' | 'correo' | 'alojamiento', string>>;
}

export interface Voz {
  modelo: string;
  hablante: number | null;
  nombre: string;
  zona: 'España' | 'México' | 'Argentina' | string;
  g: 'f' | 'm';
}

/* ---------- Cuentas (src/models/cuenta.js, tablas de datos/elenautas.db) ---------- */
export type TipoUsuario = 'profesor' | 'alumno';

export interface Usuario {
  id: string;
  tipo: TipoUsuario | null;
  nombre: string;
  correo?: string;
  /** contraseña con scrypt: «scrypt$sal$hash» */
  clave?: string;
  creado: number;
  pts: number;
  hechas: number;
  visitas: number;
  dias: string[];
  proveedores: Partial<Record<'google' | 'facebook' | 'microsoft', string>>;
  aviso: { version: string; fecha: number } | null;
  /** alumnos creados por el profesor (clases con menores): usuario dentro de la clase */
  usuarioClase?: string;
  clases?: string[];
}

export interface Clase {
  id: string;
  /** código de seis letras y números para unirse */
  codigo: string;
  nombre: string;
  profesor: string;
  centro: string;
  /** clase con menores de 14 años (alumnos sin correo, videollamada desactivada al principio) */
  menores: boolean;
  creado: number;
  alumnos: string[];
}

export interface Tarea {
  id: string;
  /** id del profesor o del alumno que la crea */
  de: string;
  titulo: string;
  texto: string;
  /** enlace interno de ELEnautas (/clases/…) */
  enlace: string;
  limite: string;
  fecha: number;
  clase: string | null;
  para: string | null;
  estados: Record<string, { entregada?: number; texto?: string; nota?: string; comentario?: string; revisada?: number }>;
}

export interface Sesion { u: string; exp: number; }

/** archivo de una entrega (tabla entrega_archivos; el archivo, en datos/entregas/<tarea>/<id>.<ext>) */
export interface ArchivoEntrega {
  id: string; tarea: string; alumno: string; autor: string; nombre: string; tipo: string; ext: string; bytes: number; fecha: number;
  /** fecha en que el alumno lo quitó de la entrega: deja de verse, pero se conserva */
  quitado: number | null;
}

/** trabajo del tablero de una clase (tabla tablero; la foto, en datos/tablero/<clase>/<id>.<ext>) */
export interface EntradaTablero {
  id: string; clase: string; autor: string; titulo: string; texto: string; tarea: string | null;
  foto_tipo: string | null; foto_ext: string | null; foto_bytes: number | null;
  /** fecha de aprobación (en clases con menores, lo de los alumnos empieza sin aprobar) */
  aprobado: number | null;
  pide_publicar: 0 | 1;
  /** fecha de publicación en la galería pública (sin nombres) */
  publicado: number | null;
  revisado_por: string | null; fecha: number;
}

/** correo enviado por la web (tabla correos) */
export interface Correo { id: number; tipo: string; para: string; usuario: string | null; asunto: string; texto: string; estado: 'pendiente' | 'enviado' | 'fallido'; intentos: number; error: string | null; creado: number; enviado: number | null; }

/* ---------- Tablón (src/models/anuncio.js, datos/tablon.json) ---------- */
export interface Anuncio {
  id: string;
  pub?: string;
  /** profe: ofrece clases · alumno: busca profesor */
  clase: 'profe' | 'alumno';
  nombre: string;
  perfil: string;
  tipo: string;
  modalidad: 'En línea' | 'Presencial' | 'Mixta';
  lugar: string;
  niveles: Array<'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'>;
  idiomas: string;
  precio: string;
  contacto: string;
}

/* ---------- Ofertas de trabajo (src/models/oferta.js, datos/ofertas.json) ---------- */
export interface Oferta {
  /** título */ t: string;
  /** centro */ c: string;
  /** país */ p: string;
  /** tipo: uni, col, aca, inv, bec, ong */ ty: string;
  /** plazo AAAA-MM-DD */ pl: string;
  /** enlace directo a la publicación original (nunca a un portal intermediario) */ u: string;
  /** web donde está publicada (dominio del enlace) */ f: string;
  /** solo en el servidor: enlace con el que llegó la oferta desde la fuente */ o?: string;
}
export interface Ofertas { actualizado: string; fuente: string; items: Oferta[]; }

/* ---------- Contacto (src/models/mensaje.js, datos/mensajes.jsonl) ---------- */
export interface MensajeContacto {
  fecha: string;
  nombre: string;
  correo: string;
  perfil: string;
  motivo: string;
  mensaje: string;
}

/* ---------- Páginas con dirección propia (seo/paginas.json) ---------- */
export interface Pagina {
  /** ruta interna (#clave) */ r: string;
  /** dirección pública (/clases/…) */ p: string;
  /** título */ t: string;
  /** descripción */ d: string;
  /** vista */ v: string;
  /** resumen HTML para los buscadores */ h: string;
}

/* ---------- Eventos (src/subscribers) ---------- */
export interface Eventos {
  /** cuenta nueva, con su perfil elegido y el aviso de privacidad aceptado */
  'usuario:registrado': [usuario: Pick<Usuario, 'nombre' | 'correo' | 'tipo'>];
  /** un alumno entra en una clase */
  'clase:alta': [cid: string, uid: string];
  'usuario:borrado': [uid: string];
  'clase:borrada': [cid: string];
  'contacto:recibido': [mensaje: MensajeContacto];
  'anuncio:propuesto': [anuncio: Anuncio];
  'ofertas:actualizadas': [total: number];
}

/* ---------- Trabajos programados (src/jobs) ---------- */
export interface Trabajo {
  nombre: string;
  /** cada cuántos milisegundos */
  cada: number;
  /** espera antes de la primera vez (ms) */
  alArrancar?: number;
  activo?: () => boolean;
  alProgramar?: () => void;
  alDesactivado?: () => void;
  tarea: () => unknown | Promise<unknown>;
}

/* ---------- Controladores de la API (src/api/routes) ---------- */
export type Controlador = (req: IncomingMessage, res: ServerResponse, url: URL, ruta: string) => Promise<unknown>;
