'use strict';
/* Titulos y descripciones con las palabras que la gente escribe en Google. Ninguno promete algo que la pagina no tenga. */
exports.FECHA = '2027-01-02';
const HUBS = {
  '/clases': ['300 clases de español listas para dar, de A1 a C2', '300 clases de español completas y gratis, 50 por nivel: vídeo, lectura, gramática, ejercicios, juego e infografía. Elige tema y da la clase hoy. Sin registro.'],
  '/clases-online': ['60 clases de español online con PowerPoint y juegos'],
  '/conversacion': ['Temas de conversación en español: 60 clases con preguntas', 'Temas de conversación en español de A1 a C2 con tarjetas de preguntas, expresiones útiles, juego de rol y debate. 60 clases listas para usar, gratis y sin registro.'],
  '/gramatica-funcional': ['Cómo se dice en español: pedir, invitar, disculparse y más', 'Frases útiles de A1 a C2 para cada situación: pedir un favor, dar una opinión, disculparse o hablar por teléfono. Con ejercicios y juego de rol.'],
  '/gramatica-inductiva': ['Gramática inductiva: descubre la regla en 60 lecciones'],
  '/gramatica': ['Gramática española fácil: 120 temas explicados, A1-C2', 'Por y para, ser y estar, los pasados, el subjuntivo… 120 temas de gramática española con la regla, ejemplos y el error más frecuente. Gratis, de A1 a C2.'],
  '/fichas': ['Fichas de gramática española para imprimir, con ejercicios'],
  '/herencia': ['Español como lengua de herencia: 100 actividades gratis'],
  '/juegos': ['Juegos para clase de español: rosco, bingo, escape room', 'Cinco juegos para la clase de español: memoria, rosco contra el reloj, reto por equipos, escape room y bingo para imprimir. Proyéctalos o juega desde el móvil, gratis.'],
  '/infografias': ['621 infografías de español para descargar gratis', 'Infografías de vocabulario y gramática para la clase de español, de A1 a C2. Descárgalas gratis en PNG o SVG, con versión para el alumno y para el profesor.'],
  '/actividades': ['Actividades de español para hablar, leer, escribir y escuchar'],
  '/prueba': ['Test de nivel de español gratis: descubre si eres A2, B1 o C1', 'Haz gratis el test de nivel de español: comprensión auditiva, escritura y expresión oral. Al terminar recibes un informe con tu nivel orientativo, de A1 a C2.'],
  '/podcast': ['Pódcast para aprender español, con transcripción (A1-C2)'],
  '/dictado': ['Dictados en español con audio y corrección automática'],
  '/cuestionarios': ['Quiz de español por niveles, para jugar solo o en equipos'],
  '/ccse': ['Prueba CCSE: cómo es y preguntas para practicar gratis', 'Prepara la prueba CCSE para la nacionalidad española: 25 preguntas, 45 minutos y 15 aciertos para el apto. Practica gratis con preguntas explicadas.'],
  '/siele': ['Examen SIELE: cómo es, puntuación y práctica gratis', 'Cómo es el SIELE Global, cómo se puntúa de 0 a 1000 y qué nivel te da. Practica gratis las cuatro pruebas con ejercicios originales.'],
  '/dele': ['Examen DELE: simulacros gratis de A1 a C2 y consejos', 'Prepara el DELE gratis: estructura del examen, tiempos, calificación, consejos y simulacro para cada nivel, de A1 a C2. Sin registro.'],
  '/escolares': ['DELE para escolares: estructura y simulacros gratis'],
  '/autoaprendizaje': ['Aprender español gratis: 600 ejercicios de A1 a C2'],
  '/infantil': ['Español para niños: juegos, rimas y palabras con dibujos'],
  '/pronunciacion': ['Pronunciación del español: trucos según tu lengua'],
  '/contrastiva': ['Errores en español según tu lengua y cómo evitarlos'],
  '/paises': ['Países hispanohablantes: mapa, cultura y actividades'],
  '/variedades': ['¿Cómo se dice en cada país? Variedades del español', '¿Autobús o guagua? 43 palabras cotidianas comparadas en siete zonas del español, con los rasgos de cada variedad.'],
  '/refranero': ['Refranes españoles con significado y actividades (B2-C2)'],
  '/cine': ['20 películas para aprender español, con actividades'],
  '/musica': ['120 canciones para aprender español, con ejercicios', '120 canciones en español, 20 por nivel, elegidas por lo que enseñan: gustar, los pasados, el subjuntivo… Cada una con ejercicios y actividades para clase. Gratis.'],
  '/literatura': ['Lecturas en español por niveles: novela, teatro y poesía'],
  '/materiales': ['300 actividades para clase de español, de A1 a C2', '300 actividades para la clase de español, 50 por nivel, con tiempo, agrupación e instrucciones. Elige una y úsala hoy: gramática, vocabulario, juegos y más. Gratis.'],
  '/auxiliares': ['Auxiliares de conversación: actividades listas para clase'],
  '/lectores': ['Lectorado de español: 4 cursos de 30 horas ya preparados'],
  '/comics': ['Cómics para aprender español: 42 obras con ejercicios', 'De Mafalda a la novela gráfica actual: 42 cómics en español con resumen, expresiones útiles, actividades para clase y diez ejercicios cada uno.'],
  '/aicle': ['AICLE / CLIL en español: unidades listas para el aula'],
  '/lengua': ['Historia del español, palabras, gestos y sonidos'],
  '/academico': ['Español académico: cómo escribir un TFG, ensayo o ponencia'],
  '/efe': ['Español profesional: salud, turismo, negocios y derecho'],
  '/tareas': ['Tareas para clase de español con ficha, de A1 a C2'],
  '/alfabetizacion': ['Alfabetización de adultos en español: 24 actividades'],
  '/lenguas-contacto': ['Spanglish, llanito y silbo gomero: lenguas en contacto'],
  '/senas': ['Enseñar español a personas sordas: recursos y actividades']
};
/* de qué va cada tema de gramática, cuando el título del libro no es lo que se busca */
const GRAM = { 'a1-articulo': 'Un o el', 'a1-ser-estar': 'Ser y estar', 'a1-hay': 'Hay o está', 'a1-presente': 'Presente de indicativo', 'a1-gustar': 'Verbo gustar', 'a1-sujeto': 'Yo, tú, él: cuándo se dicen', 'a1-demostrativos': 'Este, ese, aquel', 'a1-ira': 'Ir a + infinitivo', 'a1-muy': 'Muy o mucho', 'a1-interrog': 'Qué, cuál, dónde, cómo', 'a1-posesivos': 'Posesivos: mi, tu, su, mío', 'a1-adjetivo': 'El adjetivo en español', 'a1-irregulares': 'Presente irregular: e-ie, o-ue', 'a1-tusted': 'Tú o usted', 'a1-preplugar': 'Preposiciones a, en, de',
  'a2-perfecto': 'Pretérito perfecto', 'a2-indefinido': 'Pretérito indefinido', 'a2-imperfecto': 'Pretérito imperfecto', 'a2-gerundio': 'Estar + gerundio', 'a2-pronombres': 'Lo, la, le, se lo', 'a2-pronominales': 'Verbos con se', 'a2-comparar': 'Comparativos: más, menos, tan', 'a2-imperativo': 'Imperativo afirmativo', 'a2-porpara': 'Por y para', 'a2-ya': 'Ya y todavía', 'a2-indefinidos': 'Algo, alguien, algún, ningún', 'a2-superlativo': 'Superlativo: el más, -ísimo', 'a2-futuro': 'Futuro simple', 'a2-estar-part': 'Estar + participio', 'a2-a-personal': 'La «a» con personas',
  'b1-contraste': 'Indefinido o imperfecto', 'b1-pluscuam': 'Pluscuamperfecto', 'b1-probabilidad': 'Futuro de probabilidad', 'b1-subjuntivo': 'Presente de subjuntivo', 'b1-cuando': 'Cuando + subjuntivo', 'b1-condicional': 'Condicional simple', 'b1-relativas': 'Oraciones de relativo', 'b1-estiloind': 'Estilo indirecto', 'b1-se': 'Se impersonal y pasiva refleja', 'b1-imperativo-neg': 'Imperativo negativo', 'b1-serestar-adj': 'Ser o estar + adjetivo', 'b1-finales': 'Para o para que', 'b1-perf-subj': 'Perfecto de subjuntivo', 'b1-clit-pos': 'Posición de los pronombres', 'b1-cambio': 'Verbos de cambio: ponerse, volverse',
  'b2-opinion': 'Creo que o no creo que', 'b2-si': 'Oraciones condicionales con si', 'b2-aunque': 'Aunque + subjuntivo', 'b2-estind2': 'Estilo indirecto en pasado', 'b2-pasiva': 'Voz pasiva en español', 'b2-perifrasis': 'Perífrasis verbales', 'b2-se-inv': 'Se me olvidó, se me cayó', 'b2-relativos': 'Relativos: el que, quien, cuyo', 'b2-irreal': 'Si hubiera sabido', 'b2-comosi': 'Como si + subjuntivo', 'b2-llevar': 'Llevar + gerundio', 'c1-modales': 'Deber o deber de', 'c1-pormucho': 'Por mucho que, por más que' };
const DESTR = /\(([^,]+), ([^,]+), (\d+) minutos\): (.+)$/;
const elige = (v) => v.find((t) => t && t.length <= 61) || v[v.length - 1];
const mas = (x, t) => x + (/[?!.…]$/.test(x) ? ' ' + t[0].toUpperCase() + t.slice(1) : x.includes(':') ? ' (' + t + ')' : ': ' + t);
const min = (s) => (/^[A-ZÁÉÍÓÚÑ]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1));
const GRATIS = ' Gratis y sin registro.';

function titulo(p, n, x, s, k) {
  const e = 'español ' + n, c = x.replace(/ \(\d{4}\)$/, '');
  switch (s) {
    case 'clases': return elige([mas(x, 'clase de ' + e + ' con ejercicios'), mas(x, 'clase de ' + e), x + ' · ELE ' + n]);
    case 'infografias': return n ? elige([mas(x, (/vocabulario/.test(p.d) ? 'vocabulario' : 'infografía') + ' de ' + e + ' (infografía)').replace('infografía de ' + e + ' (infografía)', 'infografía de ' + e + ' gratis'), mas(x, 'infografía de ' + e), x + ' · ELE ' + n]) : elige([mas(x, 'infografía gratis para clase'), x]);
    case 'gramatica': { const g = GRAM[k] || c.split(':')[0]; return elige([mas(g, 'regla, ejemplos y errores típicos (' + n + ')'), mas(g, 'regla y ejemplos (' + n + ')'), g + ' (' + n + ')']); }
    case 'gramatica-inductiva': { const g = GRAM[k] || c.split(':')[0]; return elige([mas(g, '21 ejercicios para descubrir la regla (' + n + ')'), mas(g, '21 ejercicios de ' + e), g + ' · 21 ejercicios ' + n]); }
    case 'gramatica-funcional': return elige([p.d.split(':')[0] + ': frases de A1 a C2', p.d.split(':')[0]]);
    case 'conversacion': return elige([mas(x, 'preguntas para conversar en ' + e), mas(x, 'conversación en ' + e), x + ' · Conversación ' + n]);
    case 'clases-online': return elige([mas(x, 'clase de ' + e + ' con PowerPoint'), mas(x, 'clase online ' + n)]);
    case 'canciones': { const q = c.replace(/ \([^()]*\)$/, ''); return elige([mas(x, 'ejercicios de ' + e), mas(q, 'canción con ejercicios de ' + e), mas(q, 'ejercicios ' + n)]); }
    case 'artistas': return elige([mas(x, 'canciones y ejercicios para aprender español'), mas(x, 'canciones para clase de español')]);
    case 'fichas-de-aula': { const m = DESTR.exec(p.d); return elige([m && mas(x, 'actividad de ' + min(m[1]) + ' en ' + e + ' (' + m[3] + ' min)'), mas(x, 'actividad para clase de ' + e), mas(x, 'actividad ' + n)]); }
    case 'comics': { const a = /», de (.+?) \(/.exec(p.d); return elige([a && mas(c + ', de ' + a[1], 'ejercicios de ' + e), mas(c, 'cómic con ejercicios de ' + e), mas(c, 'cómic ' + n)]); }
    case 'lecturas': return elige([mas(x, 'texto adaptado ' + n + ' y actividades'), mas(x, 'texto adaptado ' + n)]);
    case 'cine': return elige([mas(c, 'película con actividades de ' + e), mas(c, 'actividades ' + n)]);
    case 'tareas': return elige([mas(x, 'tarea de ' + e + ' lista para clase'), mas(x, 'tarea de ' + e)]);
    case 'podcast': return elige([mas(x, 'pódcast en ' + e + ' con transcripción'), mas(x, 'pódcast en ' + e), x + ' · Pódcast ' + n]);
    case 'dictado': return elige([mas(x, 'dictado de ' + e + ' con audio').replace(/^(Dictado.*): dictado de (.*)$/, '$1 ($2)'), x + ' (' + n + ')']);
    case 'herencia': return n ? elige([x + ' · Español como lengua de herencia ' + n, x + ' · Lengua de herencia ' + n]) : '';
    case 'aicle': return elige([mas(x, 'unidad AICLE en ' + e), x + ' · AICLE ' + n]);
    case 'paises': return elige([mas(x, 'cultura, historia, comida y español para clase'), mas(x, 'cultura y español para clase')]);
    case 'dele': { const q = x.replace(/ ·.*$/, ''); return elige([mas(q, 'simulacro gratis, tiempos y consejos'), mas(q, 'simulacro gratis')]); }
    case 'errores': return '40 errores típicos en ' + e + ' y cómo corregirlos';
    case 'fichas': return elige([mas(x, 'ficha con 10 ejercicios para imprimir (' + n + ')'), mas(x, '10 ejercicios para imprimir (' + n + ')')]);
    case 'musica': return n ? '20 canciones para aprender ' + e + ', con ejercicios' : '';
    case 'materiales': return n ? '50 actividades para clase de ' + e + ', listas para usar' : '';
    case 'niveles': return n ? mas('E' + e.slice(1), 'gramática, ejercicios, lecturas y canciones') : '';
    case 'efe': return elige([mas('Español ' + (/^(Español|Jur|Acad)/.test(x) ? '' : 'para ') + min(x).replace(/^español /, ''), 'vocabulario y 30 actividades'), mas('Español ' + (/^(Jur|Acad)/.test(x) ? '' : 'para ') + min(x).split(' ')[0], 'vocabulario y 30 actividades')]);
  }
  return '';
}
function descripcion(p, n, x, s) {
  let m;
  if (s === 'clases' && (m = /^Clase completa de español (\w\d) sobre .*: ([^:]+?)\. Con vídeo/.exec(p.d))) return 'Clase de español ' + n + ' lista para dar: ' + m[2] + '. Con vídeo, lectura, gramática, ejercicios, juego e infografía. Gratis.';
  if (s === 'infografias' && n) return 'Infografía de español ' + n + ' sobre «' + x + '», con ' + (/vocabulario/.test(p.d) ? 'vocabulario y ' : '') + 'frases útiles. Descárgala gratis en PNG o SVG para proyectar o imprimir.';
  if (s === 'fichas-de-aula' && (m = DESTR.exec(p.d))) return m[4].replace(/\.$/, '') + '. Actividad de ' + min(m[1]) + ' para clase de español ' + n + ': ' + m[3] + ' minutos, ' + m[2] + ', con ejercicios. Gratis.';
  const gen = ' Material de ELEnautas para aprender y enseñar español, con actividades y explicaciones.';
  if (p.d.includes(gen)) return p.d.replace(gen, ({ artistas: ' Su historia, sus canciones y ejercicios para la clase de español.', puentes: ' Lectura y vídeos para la clase de español.', tareas: ' Tarea de español ' + n + ' con secuencia, ejercicios y evaluación.', flamenco: ' Conoce este palo flamenco en la clase de español.', presentaciones: ' Presentación para la clase de español.', academico: ' Con estructura, frases útiles, errores frecuentes y un modelo.' })[s] || gen);
  p.d = p.d.replace(/([?!])\./g, '$1');
  return p.d.length > 168 ? p.d.slice(0, 160).replace(/[\s,;:]+\S*$/, '') + '…' : p.d;
}
/* antes de dar nombre definitivo a las paginas */
exports.aplicar = (pages) => {
  const vistos = new Set();
  for (const p of pages) {
    const P = p.p.split('/'), s = P[1], k = P[2] || '', n = (/\b(A1|A2|B1|B2|C1|C2)\b/.exec(p.t) || [])[1] || '';
    const c = p.corto || p.t, x = c.replace(/ · .*$/, '').replace(/ \((A1|A2|B1|B2|C1|C2)\)$/, '');
    const d = descripcion(p, n, x, s);
    let t = HUBS[p.p] ? HUBS[p.p][0] : k ? titulo(p, n, x, s, k) : '';
    if (HUBS[p.p] && HUBS[p.p][1]) p.d = HUBS[p.p][1]; else if (k) p.d = d;
    if (t && vistos.has(t)) t = '';
    if (t) p.t = t;
    if (vistos.has(p.t)) p.t += ' (2)';
    vistos.add(p.t);
  }
};
