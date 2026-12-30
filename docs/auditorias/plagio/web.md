# Auditoría de plagio: prosa copiada de la web (área "web")

Fecha: 2026-12-13
Proyecto: client

## Método

1. Extracción automática (script `extract.js` / `extract2.js` en esta carpeta) de las frases de 12 o más palabras
   de cada área, con un muestreo repartido por archivo. Se hicieron pasadas adicionales de 16 y 22 o más palabras en las
   áreas enciclopédicas (paises, arte, puentes, aicle, lenguas-en-contacto, clases-tematicas), que son las que más
   se parecen a Wikipedia, CVC, RAE o webs de museos.
2. Búsqueda en la web, con WebSearch, de 126 frases distintivas como frase exacta entre comillas. Se registró como
   coincidencia cualquier resultado que contuviera la frase literal o casi literal (mismo orden y mismas palabras,
   con cambios mínimos).
3. En los casos dudosos se revisó el texto completo del archivo, para ver si el pasaje que rodeaba la frase era original.

Herramienta: el buscador devuelve títulos y URL y un resumen de los resultados. En cada consulta, el resumen indica
de forma explícita si algún resultado contiene la frase exacta. En ninguna de las 126 consultas hubo coincidencia
literal ni casi literal.

## Resultado

**No se ha encontrado prosa copiada de la web en las áreas auditadas.** Por tanto, no se ha editado ningún archivo
y no hay originales guardados en `orig\` por parte de esta área.

Las frases tratan hechos conocidos: fechas, nombres, inscripciones de la Unesco, datos de museos, reglas de la RAE
y descriptores del MCER. Es normal que coincidan en contenido con Wikipedia, la Unesco, la RAE o las webs de los
museos. La redacción, en cambio, es propia en todos los casos comprobados. Los hechos no tienen derechos de autor;
la redacción sí.

## Frases comprobadas por área (todas sin coincidencia literal)

| Área | Archivo | Nº | Ejemplos de frases buscadas | Resultado |
|---|---|---|---|---|
| paises | data\paises\paises.js | 5 | "torres humanas que la Unesco declaró patrimonio"; "el diminutivo -tico, que dio a los costarricenses el nombre de ticos"; "El cacique lenca Lempira resistió a la conquista"; "Panamá Viejo, fundada en 1519, fue clave en la ruta"; "Una cocina de maíz, frijol y chile que la Unesco reconoce como patrimonio" | Original. El contenido coincide con ich.unesco.org y Wikipedia, pero la redacción no. |
| arte | data\arte\obras.js, museos.js | 17 | Guernica (pabellón de 1937), Teatro-Museo Dalí (cúpula geodésica), Piedra del Sol, orfebres de Costa Rica, donación Botero, Taller Torres García, MAPR/Hospital de Santurce, Berni «pan y trabajo», inscripción de 1488 (Ghirlandaio), estudio de Frida (caballete de Rockefeller), poporo quimbaya, mantos Paracas, sala Mae West, Justa y Rufina, Meninas de Picasso (58 obras), vasos mayas | Original. Las webs de los museos (museoreinasofia.es, banrep.gov.co, museofridakahlo.org.mx, museupicassobcn.cat, mapr.org) dan los mismos hechos con otra redacción. |
| puentes | data\puentes\puentes.js | 14 | colonos galeses del Mimosa; Turguénev «Hamlet y Don Quijote»; Guillermo Brown; escritores latinoamericanos en París; Humboldt y Bonpland en La Coruña; pastores vascos; coreanos de México y Cuba; frontera Uruguay-Brasil; La Nueve; Pehr Löfling; Saramago y Pilar del Río; Diego de Pantoja; Garcilaso en Nápoles; Carlos I en Gante | Original. |
| aicle | data\aicle\unidades.js | 8 | atrapanieblas/camanchaca; mayas (glifos, calendario, cero); Chacaltaya; precio de equilibrio; cubismo; manzanas abiertas (Cerdà); Ebbinghaus; bilingüismo y reserva cognitiva | Original. La definición de precio de equilibrio es una paráfrasis propia; no coincide con economipedia.com ni con libretexts. |
| lenguas-en-contacto | data\lenguas-en-contacto\variedades-nuevas.js, sections\lenguas-en-contacto\lenguas-en-contacto.js | 8 | cocoliche y los Podestá; judeoespañol/djudezmo; llanito; silbo gomero; partículas del chabacano ta/ya/ay; definición de spanglish; portuñol en Rivera/Artigas/Chuy; Palenque (champeta y bullerengue) | Original. La descripción del silbo no copia la ficha de la Unesco. La definición de spanglish no copia la del DLE. |
| clases-tematicas | data\clases-tematicas\*.js | 9 | Museo Atlántico de Lanzarote; torneos de debate; influencers; «te tengo dicho»; leísmo de cortesía; Ingreso Mínimo Vital; Ramón y Cajal; fecha de caducidad y de consumo preferente | Original. |
| efe | data\efe\areas.js, situaciones-profesionales.js | 5 | cultura empresarial hispana; carta de reclamación «Les rogamos…»; app «Sobras»; respuesta a una reseña negativa; consejo médico sobre la sal | Original. |
| examenes | data\examenes\dele.js, sections\examenes\ccse.js | 9 | entrevista «Nuria Sola, guía de montaña»; robot solar de playa; novela rusa retraducida; «Traducir es elegir qué perder»; conferencia sobre la memoria (pasaje completo revisado); descriptor DELE A1; doble nivel B2/C1; mediación; definición de Constitución (CCSE); pregunta CCSE sobre la circunscripción | Original. Los textos de las tareas DELE son de creación propia y no aparecen en los modelos de examenes.cervantes.es. El banco CCSE se declara original (comentario en la línea 9 de ccse.js). Sus preguntas son datos de hecho formulados de manera genérica, sin redacción copiada de la Guía CCSE. |
| tareas | data\tareas\tareas-con-ficha.js | 2 | "Puede presentarse y presentar a otras personas…"; "Puede describir hábitos, personas y lugares de su pasado…" | Original. Son descriptores de tipo "puede hacer" inspirados en el MCER, pero no reproducen el texto oficial (cvc.cervantes.es/ensenanza/biblioteca_ele/marco). Un documento de ODU usa una fórmula parecida ("Puedo presentarme y presentar a otras personas, proporcionando información personal básica…"), pero la frase no es la misma. Es una formulación genérica y no hay copia. |
| lectores | data\lectores\*.js | 5 | silencio finlandés; filipinismos; tradición académica y memorización; r/l en mandarín; pular; usted en Ghana | Original. |
| materiales | data\materiales\actividades.js, sections\materiales\fichas-de-materiales.js | 4 | tarjetas azul/rosa; titulares económicos; refranes; informativos y seseo | Original. |
| autoaprendizaje | data\autoaprendizaje\bancos.js | 5 | coma entre sujeto y verbo; pausas y entonación; tercer espacio; malentendidos interculturales; tomar notas | Original. La regla de la coma se explica con palabras propias; no copia rae.es/buen-uso-español. |
| accesibilidad | data\accesibilidad\unidades-especiales.js | 2 | goalball (cascabeles); subtítulos en el tren y contraste a pleno sol | Original. |
| variedades | data\variedades\variedades.js | 2 | ahorita; distinción s/z y vosotros | Original. |
| index.html | client\index.html | 7 | revistas del corazón; lengua de herencia (dos frases); huella de la lengua materna; flamenco (Unesco 2010); «lengua oficial en veinte países y en Puerto Rico»; muro del grupo | Original. |
| gramatica (solo informe) | data\gramatica\*.js | 5 | estar + gerundio «como un zoom»; negar un verbo de decir; el indicativo declara; el condicional se aleja; se me cayó | Original. No hay coincidencias con rae.es, quillbot ni libretexts. |
| gramatica-inductiva (solo informe) | data\gramatica-inductiva\*.js | 6 | ojalá + imperfecto; valores de «para»; Rosa y el bebé; perfecto andino; concesiva con aunque; preposición regida | Original. |
| gramatica-funcional (solo informe) | data\gramatica-funcional\funciones.js | 0 (muestreado y revisado a mano) | consignas «En grupo: …» | Consignas propias y repetitivas. No hacía falta buscarlas. |
| contrastiva (solo informe) | data\contrastiva\*.js | 3 | perfeito simples; reducción vocálica; r/l en mandarín (perfiles) | Original. |

Total: 126 búsquedas de frase exacta.

## Observaciones (no son plagio, pero conviene revisarlas)

Durante la verificación aparecieron algunas posibles imprecisiones de contenido. Se dejan como nota para el
responsable de cada área. No forman parte de esta auditoría y no se han corregido:

- data\clases-tematicas\nuevas-c2.js: "…Mario Vargas Llosa, en 2010, el más reciente a finales de 2026." Conviene
  comprobar que la frase sigue siendo cierta en la fecha de publicación. (Carpeta editable, pero fuera del alcance
  de plagio.)
- data\arte\obras.js (Piedra del Sol): "más de tres metros y medio" es correcto (3,58-3,60 m). Sin cambios.
- data\examenes\dele.js y otros: sin observaciones.

## Acciones realizadas

- Ninguna edición: no se ha encontrado ningún pasaje copiado.
- No se han modificado archivos de las carpetas restringidas (gramatica, gramatica-inductiva, gramatica-funcional,
  contrastiva, comics, videos, sections\comics), y tampoco hay nada que informar sobre plagio en ellas.

## Confirmación independiente (segundo revisor, 13-12-2026)

**Veredicto: se confirma la conclusión del área web.** No he encontrado prosa copiada de la web. No hay falsos positivos que marcar, porque el informe no señala ningún plagio. Esta área no editó ningún archivo, así que no hay correcciones que revisar ni archivos que pasar por `node --check`. Yo tampoco he editado ninguno.

### 1. Nueva búsqueda de frases ya comprobadas (frase exacta entre comillas)
| Archivo | Frase | Resultado |
|---|---|---|
| data\arte\museos.js:11 | "convirtió el antiguo teatro municipal en un gran objeto surrealista" | Sin coincidencia literal. Mismos hechos que thedali.org y designingbuildings.co.uk, con otra redacción. |
| data\paises\paises.js:82 | "Panamá Viejo, fundada en 1519, fue clave en la ruta de la plata" | Sin coincidencia literal. Mismos hechos que Wikipedia, revistasumma.com y prensa.com. |
| data\clases-tematicas\nuevas-c2.js:352 | "el Ingreso Mínimo Vital, aprobado en 2020, no es universal" | Sin coincidencia literal. lamoncloa.gob.es e inclusion.gob.es lo cuentan con otra redacción. |

### 2. Muestra nueva de áreas que el informe no cubría (podcast, gamificacion, lengua, niveles, cine, auxiliares, lecturas, dictados y sections de academico, alfabetizacion, filipinas-y-estados-unidos, formacion, lengua-de-herencia, lenguas, infantil, misiones, prueba-de-nivel, asistente y comunidad)
Saqué las frases con `extract2.js` (MINW=16-18) y busqué en la web la frase exacta de 11 de ellas. En ninguna hubo coincidencia literal:
- data\podcast\episodios.js: "el futuro consiste en aprender a trabajar con la máquina, sin competir con ella" y "Ponemos un altar con fotos de los que ya no están, flores de cempasúchil". Hay ideas parecidas en eluniversal.com.mx y expansion.mx, pero no la misma redacción.
- data\lengua\lengua-por-dentro.js: "Íberos, celtas, tartesios y vascones dejaron palabras" y "la mexicana termina con subidas suaves, la rioplatense recuerda al italiano".
- sections\lengua\lengua-por-dentro.js: "la sinalefa une vocales entre palabras y, si el verso termina en palabra aguda". Es una regla de métrica general, explicada con palabras propias (otra redacción que ub.edu, educa.jcyl.es y lifeder).
- data\gamificacion\retos-misiones-y-rangos.js: "fundó el Instituto de Señoritas, el primer centro de educación superior para mujeres".
- data\cine\peliculas.js: "alcalde decide disfrazar el pueblo de pueblo andaluz" y "Mientras ruedan, estalla en la ciudad la Guerra del Agua".
- sections\auxiliares\por-paises.js: "Junior Cycle de tres años, un Transition Year opcional". Los datos son los de Eurydice; la redacción es otra.
- sections\formacion\formacion.js: "Jornadas didácticas, talleres y cursos de verano para profesorado de español". Hay programas de educacionfpydeportes.gob.es sobre lo mismo, sin el mismo texto.
- sections\comunidad\ofertas-de-trabajo.js: "Ayudas para graduados y estudiantes de último curso que colaboran en clases de español". La ficha 998188 de educacionfpydeportes.gob.es da los mismos datos (800 euros, 14 horas) con otra redacción.
- Revisión local: no hay citas «…» de 50 caracteres o más en gamificacion, lengua (data y sections), podcast ni lenguas. En gamificacion, los retos de «verso» y «poema» remiten a textos de ELEnautas o a títulos de canciones («Alfonsina y el mar», «Guantanamera»), sin letras.

### 3. Revisión específica de data\niveles\niveles-mcer-pcic.js (no se cambia)
Los descriptores `glob`, `aud`, `lec`, etc. resumen y parafrasean la escala global y la tabla de autoevaluación del MCER, en la traducción del Instituto Cervantes. Algunos fragmentos se parecen mucho: "discursos y conferencias extensos", "estructural o lingüísticamente complejos" o "aunque no estén claramente estructurados y las relaciones estén solo implícitas". Aun así, no hay ningún descriptor completo copiado literalmente. Las frases están condensadas y la página que las muestra (sections\niveles\practica-a1-c2.js:59) las atribuye con claridad: «Síntesis orientativa elaborada por ELEnautas a partir del MCER y de los Niveles de referencia del PCIC (Centro Virtual Cervantes)», con enlaces a cvc.cervantes.es. Es una síntesis atribuida y no plagio. Riesgo bajo.

### 4. Observaciones nuevas (no son plagio; solo se informa)
- data\gamificacion\retos-misiones-y-rangos.js:115 (bio de Salomé Ureña): llama al Instituto de Señoritas (1881) «el primer centro de educación superior para mujeres del país». Algunas fuentes lo describen como el primer centro femenino de **secundaria completa** y escuela normal (acento.com.do; redalyc). Se podría escribir «el primer centro de enseñanza secundaria y normal para mujeres del país». Lo decide el responsable del contenido.

### 5. Límites de esta confirmación
- Hice 14 búsquedas de frase exacta: 3 de frases ya comprobadas y 11 de frases nuevas. Después se agotó el cupo de búsquedas compartido de la sesión. Quedaron sin buscar en la web "Artículos de didáctica del español y de lengua y cultura hispánicas…" (sections\formacion\formacion.js) y "Su fuerte de piedra, el Castillo de San Marcos, se construyó con coquina" (sections\filipinas-y-estados-unidos). Por su forma (descripción breve de una asociación y un dato histórico) el riesgo es bajo, pero conviene buscarlas cuando haya cupo.
- Siguen sin muestreo web específico, dentro de sections: accesibilidad, aula-virtual, cuenta, pasaporte, portada y comunidad (salvo ofertas-de-trabajo). Son sobre todo textos de interfaz.