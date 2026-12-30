/* Variables globales de la web (client/scripts) que usa la versión con servidor. */
interface ElenautasNode {
  /** respuesta de GET /api/salud */
  voz?: { formato: 'mp3' | 'wav'; voces: Array<{ id: string; nombre: string; zona: string; g: 'f' | 'm' }> } | false;
  cuentas?: boolean;
  aula?: boolean;
  tablon?: boolean;
  contacto?: boolean;
  ia?: boolean;
  legal?: Record<string, string>;
}
interface Window {
  /** la página sabe que el servidor entiende las direcciones propias (/clases/…) */
  ELEPATHS?: 1;
  /** funciones activas en el servidor (lo rellena scripts/services/node-extras.js) */
  ELENODE?: ElenautasNode;
  /** API de la página para el servidor de páginas: ir a una ruta, su título y su resumen */
  ELENAUTAS?: { go(ruta: string): void; meta(ruta: string): { t: string; d: string }; snap(ruta: string): { v: string; html: string }; path(ruta: string): string };
}
