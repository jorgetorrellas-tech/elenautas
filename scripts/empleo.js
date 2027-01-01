'use strict';
/*
 * Paginas de empleo para profesores de ELE. Las ofertas estan en seo/empleo.json.
 * Las vencidas desaparecen solas: la web se vuelve a montar cada dia.
 */
const fs = require('node:fs');
const path = require('node:path');
const D = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'seo', 'empleo.json'), 'utf8'));
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const TIPO = { uni: 'Universidad', col: 'Colegio', aca: 'Academia', inv: 'Investigación', bec: 'Programa', ong: 'ONG' };
const hoy = new Date().toISOString().slice(0, 10);
const fecha = (s) => { const [a, m, d] = s.split('-'); return +d + ' de ' + MES[m - 1] + ' de ' + a; };
const vivas = D.ofertas.filter((o) => !o.pl || o.pl >= hoy).sort((a, b) => (a.pl || '9') < (b.pl || '9') ? -1 : 1);
const mes = MES[+hoy.slice(5, 7) - 1] + ' de ' + hoy.slice(0, 4);
const ext = (u, t) => '<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>';
const dias = (pl) => Math.round((Date.parse(pl) - Date.parse(hoy)) / 864e5);

const PAGS = [
  ['/trabajo-profesor-ele', 'Ofertas de trabajo ELE'],
  ['/cuanto-gana-un-profesor-de-ele', 'Cuánto gana un profesor de ELE'],
  ['/trabajar-de-profesor-de-espanol-en-el-extranjero', 'Enseñar español en el extranjero'],
  ['/trabajar-de-ele-sin-experiencia', 'Empezar sin experiencia'],
  ['/entrevista-profesor-ele', 'Preguntas de entrevista'],
  ['/curriculum-profesor-ele', 'Currículum de profesor de ELE']
];
const nav = (u) => '<h2>Sigue por aquí</h2><ul class="n">' + PAGS.filter((x) => x[0] !== u).map((x) => '<li><a href="' + x[0] + '">' + x[1] + '</a></li>').join('') + '</ul>';
const CSS = '<style>table{border-collapse:collapse;width:100%;font-size:.95em}td,th{border:1px solid #151a33;padding:8px 10px;text-align:left;vertical-align:top}th{background:#ffd200}blockquote{margin:0;padding:6px 20px;background:#fff;border-left:6px solid #ffd200}</style>';
const miga = (t) => CSS + '<p><a href="/">Inicio</a> › <a href="/trabajo-profesor-ele">Trabajo ELE</a>' + (t ? ' › ' + t : '') + '</p>';
const comprobado = '<p>Comprobado el ' + fecha(D.comprobado) + '. Confirma siempre las condiciones en la publicación original antes de enviar nada.</p>';

const L = {
  aecid: 'https://www.pap.hacienda.gob.es/bdnstrans/GE/es/convocatoria/877514/document/1377254',
  visit: 'https://www.educacionfpydeportes.gob.es/servicios-al-ciudadano/catalogo/general/05/051070/ficha/051070-2027.html',
  aux: 'https://www.educacionfpydeportes.gob.es/servicios-al-ciudadano/catalogo/general/05/050520/ficha/050520-2026-2027.html',
  auxEs: 'https://www.educacionfpydeportes.gob.es/servicios-al-ciudadano/catalogo/general/99/998188/ficha/998188-2026-2027.html',
  ic: 'https://cervantes.org/es/aprender-ensenar/formacion-profesores/ser-profesor-ic',
  sede: 'https://cervantes.sede.gob.es'
};

module.exports = function ({ entrada, esc }) {
  const ficha = (o) => '<li><a href="' + esc(o.u) + '" target="_blank" rel="noopener"><b>' + esc(o.t) + '</b></a><span>' + esc(o.c) + ' · ' + esc(o.p) + ' · ' + TIPO[o.ty] + '</span>' + (o.s ? '<span><b>Sueldo: ' + esc(o.s) + '</b></span>' : '') + '<span>' + (o.pl ? 'Plazo: ' + fecha(o.pl) + (dias(o.pl) === 0 ? ' · <b>es hoy</b>' : dias(o.pl) <= 10 ? ' · <b>' + (dias(o.pl) === 1 ? 'queda 1 día' : 'quedan ' + dias(o.pl) + ' días') + '</b>' : '') : 'Sin fecha de cierre') + (o.n ? '. ' + esc(o.n) : '') + '</span></li>';
  const grupos = [['Universidades', ['uni', 'inv']], ['Colegios', ['col']], ['Academias, ONG y programas', ['aca', 'ong', 'bec']]]
    .map(([t, k]) => [t, vivas.filter((o) => k.includes(o.ty))]).filter((g) => g[1].length)
    .map(([t, x]) => '<h3>' + t + '</h3><ul>' + x.map(ficha).join('') + '</ul>').join('');
  const conSueldo = vivas.filter((o) => o.s), n = vivas.length;
  const paises = new Set(vivas.map((o) => o.p)).size;

  entrada('/trabajo-profesor-ele', 'es',
    n ? 'Trabajo de profesor de ELE: ' + n + (n === 1 ? ' plaza abierta' : ' plazas abiertas') + ' (' + mes + ')' : 'Trabajo de profesor de ELE: dónde buscar y cuándo (' + mes + ')',
    (n ? n + ' ofertas de profesor de español para extranjeros comprobadas una a una en ' + paises + ' países' + (conSueldo.length ? ', ' + conSueldo.length + ' con el sueldo a la vista' : '') + '. ' : '') + 'Con enlace directo a quien contrata y sin registro.',
    miga('') + '<h1>Trabajo de profesor de ELE: ' + (n ? 'las plazas que siguen abiertas hoy' : 'dónde buscar') + '</h1><p>Aquí no hay ofertas caducadas. Cada plaza de profesor de español para extranjeros se ha abierto y leído en la web de quien contrata, y desaparece de la lista cuando vence. ' + (conSueldo.length ? 'Cuando la oferta publica el sueldo, lo ponemos.' : '') + '</p>' + (n ? '<h2>' + n + ' ofertas de trabajo ELE abiertas</h2>' + grupos : '') + comprobado +
    '<h2>La que se escapa por un día: los lectorados de enero</h2><p>En los dos últimos cursos, la AECID abrió el plazo de sus lectorados de español en universidades extranjeras <b>del 13 al 30 de enero</b>. La última edición ofrecía 150 plazas en 74 países. Aún no hemos visto publicada la convocatoria 2027-2028, así que revisa ya ' + ext('https://www.aecid.es', 'la web de la AECID') + ' y prepara los papeles. <a href="/trabajar-de-profesor-de-espanol-en-el-extranjero">Requisitos y fechas de este y otros programas oficiales</a>.</p>' +
    '<h2>Dónde buscar más ofertas de ELE</h2><ul><li>' + ext('https://todoele.net/ofertas-trabajo', 'todoELE') + '<span>La bolsa clásica del sector, con ofertas de academias y universidades.</span></li><li>' + ext(L.sede, 'Instituto Cervantes') + '<span>Plazas y procesos de selección, en la sede electrónica y en la web de cada centro.</span></li><li>' + ext('https://joblist.mla.org/jobs/spanish/', 'MLA Job List') + '<span>Plazas de español en universidades de Norteamérica.</span></li><li>' + ext('https://www.jobs.ac.uk/search/?keywords=spanish', 'jobs.ac.uk') + '<span>Universidades británicas y de otros países.</span></li><li>' + ext('https://euraxess.ec.europa.eu/jobs/search', 'EURAXESS') + '<span>Investigación en Europa.</span></li></ul>' +
    '<h2>¿Buscas profesor de español?</h2><p>Publicar una oferta en ELEnautas es gratis. Escribe a <a href="mailto:info@elenautas.com">info@elenautas.com</a> con el puesto, la ciudad, el sueldo, los requisitos y la fecha límite. Las ofertas con sueldo salen destacadas.</p>' +
    '<h2>Prepárate la clase de prueba</h2><p>En muchas selecciones te pedirán dar una clase. Tienes <a href="/clases">300 clases completas</a> gratis, de A1 a C2, y una <a href="/clase">clase exprés</a> que se monta según el nivel y el tiempo que te den.</p>' + nav('/trabajo-profesor-ele'));

  entrada('/cuanto-gana-un-profesor-de-ele', 'es', '¿Cuánto gana un profesor de ELE? Sueldos reales (' + hoy.slice(0, 4) + ')',
    'De una ayuda de 800 euros al mes a 88.000 dólares por nueve meses: lo que pagan de verdad por enseñar español, con ofertas reales y enlazadas.',
    miga('Sueldos') + '<h1>¿Cuánto gana un profesor de ELE? Lo que dicen las ofertas, sin maquillar</h1><p>Entre la cifra más baja y la más alta de esta página hay un abismo, y las dos son por enseñar español. La diferencia está en el país, en el título que te piden y en si es un contrato, una ayuda o trabajo por horas. Estas cantidades salen de convocatorias y ofertas publicadas, en bruto.</p>' +
    '<h2>Sueldos publicados en ofertas reales</h2><table><tr><th>Puesto</th><th>Cuánto</th><th>Qué piden</th></tr>' +
    '<tr><td>' + ext('https://apply.interfolio.com/197871', 'Coordinación adjunta de español, Boston College (EE. UU.)') + '</td><td>85.000-88.000 dólares por nueve meses</td><td>Máster o doctorado en didáctica o lingüística aplicada</td></tr>' +
    '<tr><td>' + ext('https://apply.interfolio.com/197874', 'Profesor visitante de lengua, Boston College (EE. UU.)') + '</td><td>80.000-83.000 dólares por nueve meses</td><td>Máster o doctorado</td></tr>' +
    '<tr><td>' + ext('https://gvsu.wd1.myworkdayjobs.com/en-US/careers/job/Allendale-MI/Affiliate-Faculty-of-Spanish---Department-of-Modern-Languages-and-Literatures_R105197', 'Profesor de español, Grand Valley State (EE. UU.)') + '</td><td>Desde 53.000 dólares al año</td><td>Permiso de trabajo en EE. UU.</td></tr>' +
    '<tr><td>' + ext('https://indiana.peopleadmin.com/postings/34848', 'Lecturer in Spanish, Indiana University (EE. UU.)') + '</td><td>50.000-51.000 dólares al año</td><td>Máster y 3 o 4 años de docencia universitaria</td></tr>' +
    '<tr><td>' + ext(L.auxEs, 'Auxiliar de conversación extranjero en España') + '</td><td>800 euros al mes por 14 horas semanales</td><td>Es una ayuda, sin contrato laboral. Para personas de países con acuerdo</td></tr></table>' + comprobado +
    '<h2>Cómo leer un sueldo de ELE sin llevarte un susto</h2><ul><li><b>Dólares no son euros, y Boston no es Granada.</b><span>Antes de comparar, mira el alquiler, el seguro médico y los impuestos de la ciudad.</span></li><li><b>«Nueve meses» no significa que no cobres en verano.</b><span>En las dos plazas de Boston College, el sueldo de nueve meses se reparte en doce pagas.</span></li><li><b>Si cobras por hora, cuenta las que no se ven.</b><span>Una hora de clase incluye preparar, corregir y desplazarte. Si te pagan 15 euros y preparas media hora, en realidad son 10 euros por hora de trabajo.</span></li><li><b>Si te piden ser autónomo, resta la cuota.</b><span>También las vacaciones y las bajas, que nadie te paga.</span></li></ul>' +
    '<h2>Cinco preguntas que debes hacer antes de aceptar</h2><ol><li>¿Cuántas horas de clase a la semana están garantizadas?</li><li>¿Se paga la preparación, la corrección y las reuniones?</li><li>¿Qué pasa si un alumno cancela?</li><li>¿Es contrato laboral, mercantil o autónomo?</li><li>¿Quién paga el visado, el viaje y el alojamiento?</li></ol><p>Si una oferta no dice el sueldo, pregúntalo antes de la clase de prueba.</p>' + nav('/cuanto-gana-un-profesor-de-ele'));

  entrada('/trabajar-de-profesor-de-espanol-en-el-extranjero', 'es', 'Enseñar español en el extranjero: 5 vías oficiales y sus fechas',
    'Lectorados AECID, profesores visitantes, auxiliares e Instituto Cervantes: requisitos, plazas y en qué mes se abre cada convocatoria. Una suele abrir en enero.',
    miga('En el extranjero') + '<h1>Te pagan por enseñar español en otro país: 5 vías oficiales y cuándo se abren</h1><p>Enterarse de una convocatoria con el plazo cerrado da mucha rabia. Por eso aquí lo importante va primero: el mes. Apúntalo en el calendario y ten los documentos listos antes.</p>' +
    '<h2>1. Lectorados MAEC-AECID en universidades · suele abrir en enero</h2><p>Das clase de español en una universidad extranjera durante un curso. La edición 2026-2027 ofrecía 150 plazas en 74 países y el plazo para plazas nuevas y vacantes fue del 13 al 30 de enero de 2026; el curso anterior coincidieron las fechas.</p><ul><li><b>Requisitos:</b> nacionalidad española y menos de 38 años al empezar el lectorado.</li><li><b>Título:</b> hay tres opciones, y una de ellas es un máster universitario en enseñanza de español como lengua extranjera.</li><li><b>Dinero:</b> depende del destino, así que mira el anexo de la convocatoria.</li></ul><p>' + ext(L.aecid, 'Convocatoria 2026-2027 completa') + ' · ' + ext('https://www.aecid.es', 'AECID') + '</p>' +
    '<h2>2. Auxiliares de conversación en el extranjero · otoño</h2><p>Ayudas a un profesor en la clase de español de un colegio o instituto. Los destinos de 2026-2027 eran Alemania, Australia, Austria, Bélgica, Brasil, Canadá, Estados Unidos, Estonia, Francia, Irlanda, Italia, Malta, Noruega, Nueva Zelanda, Portugal, Reino Unido, Suiza y Tailandia. Se publicó el 28 de noviembre de 2025 y el plazo acabó el 15 de enero de 2026.</p><ul><li><b>Requisitos:</b> nacionalidad española y un título de la lista oficial, o estar en el último curso.</li></ul><p>' + ext(L.aux, 'Ficha del Ministerio') + '</p>' +
    '<h2>3. Profesorado visitante en EE. UU., Canadá, Alemania y China · noviembre y diciembre</h2><p>Trabajas como un profesor más del colegio, con condiciones como las del profesorado del país. Para 2027-2028 se convocaron 570 plazas: 540 en Estados Unidos, 20 en Canadá, 6 en Alemania y 4 en China. <b>El plazo ya está cerrado</b>; la próxima oportunidad, si se mantiene el calendario, será a finales de año.</p><ul><li><b>Ojo:</b> piden experiencia docente previa en enseñanza reglada. En la edición anterior eran dos años a jornada completa.</li></ul><p>' + ext(L.visit, 'Ficha del Ministerio') + '</p>' +
    '<h2>4. Instituto Cervantes · durante todo el año</h2><p>Hay dos puertas: las plazas fijas, que salen en convocatoria pública, y las colaboraciones, que gestiona cada centro. Mira la sede electrónica y también la web del centro que te interese.</p><p>' + ext(L.ic, 'Ser profesor del Instituto Cervantes') + ' · ' + ext(L.sede, 'Sede electrónica') + '</p>' +
    '<h2>5. Auxiliares extranjeros en España · mayo y junio</h2><p>Si no eres español, este es tu programa: 800 euros al mes por 14 horas semanales en centros públicos, para personas de países con acuerdo bilateral. En 2026 la inscripción fue del 2 al 30 de junio. Es una ayuda y no un contrato de trabajo.</p><p>' + ext(L.auxEs, 'Ficha del Ministerio') + '</p>' + comprobado +
    '<h2>Lo que puedes dejar listo esta semana</h2><ul><li>Título y certificado de notas escaneados.</li><li>DNI o pasaporte en vigor y certificado digital para firmar.</li><li>Certificados de idiomas.</li><li>Un <a href="/curriculum-profesor-ele">currículum de profesor de ELE</a> de una página.</li><li>Una clase de 20 minutos preparada para la <a href="/entrevista-profesor-ele">entrevista</a>.</li></ul><p>¿Prefieres un colegio o una universidad? Mira <a href="/trabajo-profesor-ele">las plazas abiertas ahora</a>.</p>' + nav('/trabajar-de-profesor-de-espanol-en-el-extranjero'));

  entrada('/trabajar-de-ele-sin-experiencia', 'es', 'Trabajar de profesor de ELE sin experiencia: por dónde empezar',
    'Te piden experiencia y nadie te da la primera. Seis formas de romper ese círculo y conseguir tu primer trabajo de profesor de español para extranjeros.',
    miga('Sin experiencia') + '<h1>«Se requiere experiencia»: 6 formas de conseguir tu primer trabajo de ELE</h1><p>Es el círculo de siempre: sin experiencia no te contratan y sin contrato no tienes experiencia. Se puede romper, y casi nunca se rompe mandando cien currículums iguales.</p>' +
    '<h2>1. Hazte auxiliar de conversación</h2><p>Es la vía pensada para quien empieza: basta con estar en el último curso de una carrera de la lista oficial o tener el título. Sales con meses de aula en otro país. <a href="/trabajar-de-profesor-de-espanol-en-el-extranjero">Fechas y requisitos</a>.</p>' +
    '<h2>2. Da clase de voluntario donde hace falta de verdad</h2><p>Las entidades que trabajan con personas migrantes y refugiadas suelen buscar apoyo para sus clases de español. Son grupos difíciles, con niveles mezclados y a veces sin lectura ni escritura, y eso vale mucho en una entrevista. Pide un certificado con las horas. Para prepararte, tienes una sección de <a href="/alfabetizacion">alfabetización</a>.</p>' +
    '<h2>3. Empieza con un solo alumno</h2><p>Un alumno particular durante tres meses da para contar un caso completo: de dónde partía, qué hicisteis y qué sabe hacer ahora. Empieza con la <a href="/prueba">prueba de nivel</a> y sigue con las <a href="/clases">clases de su nivel</a>.</p>' +
    '<h2>4. Exprime las prácticas del máster</h2><p>Pide dar clases, no solo observarlas. Guarda las programaciones, pide una carta a tu tutor y pregunta si buscan profesores para el verano.</p>' +
    '<h2>5. Apunta al verano</h2><p>Las escuelas de español reciben más alumnos en verano y amplían plantilla. Escribe entre febrero y abril, cuando todavía están formando el equipo.</p>' +
    '<h2>6. Enseña lo que sabes hacer</h2><p>Graba diez minutos de clase, o prepara una unidad completa, y pon el enlace en el currículum. Quien selecciona podrá verte enseñar sin tener que fiarse de una lista.</p>' +
    '<h2>¿Y el título?</h2><p>Ser nativo no basta. Lo que más abre puertas es un máster de ELE o una carrera de Filología, Lenguas Modernas o Traducción. Un curso corto ayuda a empezar, pero lee antes qué título exige el puesto que quieres: en los programas oficiales la lista está cerrada.</p>' +
    '<h2>Tu plan para los próximos 30 días</h2><ol><li>Semana 1: rehaz el <a href="/curriculum-profesor-ele">currículum</a> y graba una miniclase.</li><li>Semana 2: escribe a diez escuelas y a dos entidades sociales, cada una con su mensaje.</li><li>Semana 3: consigue un alumno particular y haz la prueba de nivel.</li><li>Semana 4: ensaya las <a href="/entrevista-profesor-ele">preguntas de entrevista</a> y vuelve a escribir a quien no contestó.</li></ol>' + nav('/trabajar-de-ele-sin-experiencia'));

  const Q = [
    ['¿Por qué quieres enseñar español?', 'Evita «me encantan las culturas». Cuenta una escena: el día que un alumno dijo algo que no podía decir antes.'],
    ['¿Con qué enfoque trabajas?', 'Nombra uno y enséñalo funcionando: «Trabajo por tareas; en A2, por ejemplo, organizan una cena y para eso necesitan el futuro con ir a».'],
    ['Explícame ser y estar como a un A1.', 'No recites la lista de usos. Empieza con dos frases y un dibujo: «Ana es simpática. Ana está cansada». Luego pide ejemplos. Aquí tienes más ideas en <a href="/gramatica">la gramática explicada</a>.'],
    ['¿Cómo corriges los errores?', 'Distingue: en una actividad de fluidez, apuntas y comentas al final; en una de precisión, corriges en el momento. Añade que no corriges todo.'],
    ['Un alumno no habla nunca. ¿Qué haces?', 'Primero averigua por qué. Después, parejas, tiempo para preparar y preguntas con respuesta corta antes de pedirle un discurso.'],
    ['Otro habla todo el rato. ¿Y ahora?', 'Dale un papel: que tome notas, que modere o que resuma lo que han dicho los demás.'],
    ['Tienes A2 y B2 en la misma clase.', 'El mismo texto con dos tareas distintas. Lleva un ejemplo concreto preparado.'],
    ['Se va internet a mitad de clase.', 'Cuenta una actividad sin pantalla que te funcione siempre. Si no tienes ninguna, prepárala hoy: hay <a href="/materiales">actividades de aula</a> que no necesitan nada.'],
    ['¿Usas la lengua de los alumnos en clase?', 'No hay una respuesta única. Explica cuándo te ahorra tiempo y cuándo les quita práctica.'],
    ['¿Cómo preparas a alguien para el DELE?', 'Demuestra que conoces las pruebas y los tiempos. Repasa la estructura del <a href="/dele">DELE</a> y del <a href="/siele">SIELE</a> antes de ir.'],
    ['¿Cómo sabes que han aprendido?', 'Habla de lo que ya saben hacer: reservar, quejarse, contar qué pasó. Un examen es solo una de las pruebas.'],
    ['¿Usas inteligencia artificial?', 'Di para qué y dónde paras: adaptar un texto sí, darlo por bueno sin revisarlo no.'],
    ['Háblame de una clase que te salió mal.', 'Elige una de verdad. Lo que miran es qué cambiaste al día siguiente.'],
    ['¿Qué materiales usas?', 'Nombra un manual, una web y algo tuyo. Explica por qué eliges cada uno.'],
    ['¿Tienes alguna pregunta?', 'Siempre sí: niveles, número de alumnos por grupo, materiales, horas garantizadas y sueldo.']
  ];
  entrada('/entrevista-profesor-ele', 'es', 'Entrevista de profesor de ELE: 15 preguntas y cómo responderlas',
    '«Explícame ser y estar como a un A1». 15 preguntas de entrevista para profesor de español, con ideas para responder y una clase de prueba de 20 minutos.',
    miga('Entrevista') + '<h1>«Explícame ser y estar»: 15 preguntas de entrevista de ELE y cómo salir vivo</h1><p>La tercera deja en blanco a mucha gente que sabe la respuesta de sobra. Saber gramática y explicársela a alguien que lleva dos semanas con el español son cosas distintas, y en la entrevista miran la segunda.</p><ol>' + Q.map(([q, r]) => '<li><b>' + q + '</b><span>' + r + '</span></li>').join('') + '</ol>' +
    '<h2>La clase de prueba: 20 minutos que funcionan</h2><ul><li><b>Minutos 0-3.</b><span>Una imagen y una pregunta. Que hablen ellos antes que tú.</span></li><li><b>Minutos 3-8.</b><span>Un texto o un audio corto con la forma que vas a trabajar.</span></li><li><b>Minutos 8-12.</b><span>Que descubran la regla con dos preguntas tuyas. Tú solo la ordenas.</span></li><li><b>Minutos 12-18.</b><span>Una tarea en parejas con un resultado: una lista, una decisión, un plan.</span></li><li><b>Minutos 18-20.</b><span>Cada pareja cuenta algo y tú devuelves un acierto y una mejora.</span></li></ul><p>El error más común es hablar tú dieciocho de los veinte minutos. Si no sabes por dónde empezar, coge una de las <a href="/clases">300 clases de ELEnautas</a> y quédate con una sola parte.</p>' +
    '<h2>La noche anterior</h2><ul><li>Mira qué cursos da la escuela y con qué manual.</li><li>Ensaya en voz alta la explicación de ser y estar, y la del subjuntivo.</li><li>Lleva la clase impresa, por si falla el proyector.</li></ul>' + nav('/entrevista-profesor-ele'));

  entrada('/curriculum-profesor-ele', 'es', 'Currículum de profesor de ELE: modelo y 7 errores que te descartan',
    'Modelo de currículum para profesor de español como lengua extranjera, con frases listas para adaptar y los 7 errores que hacen que nadie te llame.',
    miga('Currículum') + '<h1>Currículum de profesor de ELE: 7 errores que te dejan fuera y un modelo para copiar</h1><p>Quien selecciona busca tres cosas muy deprisa: qué título tienes, a quién has enseñado y desde cuándo puedes empezar. Si no están arriba, sigue con el siguiente.</p>' +
    '<h2>Los 7 errores</h2><ol><li><b>Poner «español: nativo» y ya está.</b><span>Ser nativo no explica que sepas enseñar.</span></li><li><b>Escribir «clases de español» sin más.</b><span>Di niveles, edades, tamaño del grupo y horas.</span></li><li><b>Esconder el máster de ELE en la segunda página.</b><span>Va arriba, junto al nombre.</span></li><li><b>Listar diez cursos de dos horas.</b><span>Deja tres, los que tengan que ver con el puesto.</span></li><li><b>Mandar el mismo a una academia y a una universidad.</b><span>La academia quiere horas de aula; la universidad, además, publicaciones y coordinación.</span></li><li><b>No decir si tienes permiso de trabajo.</b><span>En Estados Unidos muchas plazas lo exigen desde el primer día.</span></li><li><b>No enseñar nada tuyo.</b><span>Un enlace a una clase o a una ficha vale más que cinco adjetivos.</span></li></ol>' +
    '<h2>Modelo para adaptar</h2><blockquote><p><b>Nombre Apellido</b><br>Profesora de ELE · Máster en Enseñanza de Español como Lengua Extranjera<br>Ciudad · correo · teléfono · disponible desde septiembre de 2027 · permiso de trabajo en la UE</p><p><b>Perfil.</b> Profesora de español con 400 horas de aula con adultos de A1 a B2. Trabajo por tareas y preparo para el DELE. Ejemplo de clase: [enlace].</p><p><b>Experiencia.</b> Academia X, Málaga (2025-2026). Grupos de 8 a 12 adultos, A1-B1, 15 horas semanales. Diseñé el curso de conversación de B1.</p><p><b>Formación.</b> Máster en ELE, Universidad X (2025). Grado en Filología Hispánica, Universidad X (2023).</p><p><b>Idiomas.</b> Español, nativo. Inglés, C1. Portugués, B1.</p><p><b>Materiales.</b> Unidad «Buscar piso» para A2: [enlace].</p></blockquote>' +
    '<h2>Verbos que dicen algo</h2><p>Diseñé, coordiné, evalué, adapté, preparé para el DELE, formé. Evita «colaboré en» si no cuentas qué hiciste exactamente.</p>' +
    '<h2>El correo que lo acompaña</h2><blockquote><p>Hola, [nombre]:</p><p>He visto que buscáis profesor de ELE para [curso]. He dado clase a [perfil parecido] en niveles [A1-B1] y puedo empezar el [fecha]. Os dejo mi currículum y una clase de 20 minutos que podéis ver aquí: [enlace].</p><p>¿Os viene bien que hablemos esta semana?</p></blockquote><p>¿Listo? Mira <a href="/trabajo-profesor-ele">las plazas abiertas ahora</a> y prepara <a href="/entrevista-profesor-ele">la entrevista</a>.</p>' + nav('/curriculum-profesor-ele'));
};
/* lista de la aplicacion, textos de la portada, pie y apartado /ofertas */
module.exports.app = function (js, html, paginas) {
  const cambia = (t, a, b) => { if (!(a instanceof RegExp ? a.test(t) : t.includes(a))) throw new Error('No encuentro: ' + a); return t.replace(a, () => b); };
  const items = vivas.map((o) => ({ t: o.t, c: o.c, p: o.p, ty: o.ty, pl: o.pl, u: o.u, f: new URL(o.u).hostname.replace(/^www\./, '') }));
  js = cambia(js, /const OFSEED=\{[^\n]*\};/, 'const OFSEED=' + JSON.stringify({ actualizado: D.comprobado, items }) + ';');
  js = cambia(js, "+'La lista se renueva cada dos días.'", "+'Cada oferta se comprueba en la web de quien contrata.'");
  js = cambia(js, ' · lista de diciembre de 2026', ' · comprobadas en la web de quien contrata');
  js = cambia(js, 'Solicitud en Profex 2; el plazo es de quince días hábiles desde el día siguiente a la publicación.', 'El plazo ya está cerrado.');
  html = cambia(html, 'La lista se renueva cada dos días.', 'Cada oferta se comprueba en la web de quien contrata.');
  html = cambia(html, 'Plazas de ELE en todo el mundo, actualizadas cada dos días.', 'Plazas de ELE abiertas, sueldos y consejos para conseguirlas.');
  html = cambia(html, 'La lista se actualiza sola cada dos días a partir de portales públicos de empleo; las ofertas con el plazo vencido desaparecen.', 'Cada oferta se comprueba en la web de quien contrata y las que tienen el plazo vencido desaparecen. Mira también <a href="/trabajo-profesor-ele">sueldos, convocatorias oficiales y consejos para la entrevista</a>.');
  html = cambia(html, '<b id="ofhn">60</b>', '<b id="ofhn">' + vivas.length + '</b>');
  html = cambia(html, '<div class="wrap fcopy">', '<div class="wrap"><div><h2>Trabajo de profesor de ELE</h2><p>' + PAGS.map((x) => '<a href="https://elenautas.com' + x[0] + '">' + x[1] + '</a>').join(' · ') + '</p></div></div>\n <div class="wrap fcopy">');
  const o = paginas.find((p) => p.p === '/ofertas');
  if (o) o.h = '<h1>Ofertas de trabajo de ELE</h1><p>Las plazas abiertas, los sueldos y las convocatorias oficiales están en <a href="/trabajo-profesor-ele">Trabajo de profesor de ELE</a>.</p>';
  return [js, html];
};
