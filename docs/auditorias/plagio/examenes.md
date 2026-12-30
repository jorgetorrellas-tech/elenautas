# Auditoría de plagio: área EXÁMENES (DELE, SIELE, CCSE, EFE, AICLE, lectores)

Fecha: 2026-12-13. Archivos revisados (11):
- client/scripts/data/examenes/dele.js
- client/scripts/sections/examenes/ccse.js, dele.js, siele.js
- client/scripts/data/efe/areas.js, situaciones-profesionales.js
- client/scripts/data/aicle/unidades.js
- client/scripts/data/lectores/cursos.js, paises-nuevos.js, perfiles-ampliados.js, perfiles-de-grupo.js

Ninguno de estos archivos está en las carpetas reservadas a otros equipos.

## Método
1. **CCSE.** Descargué el manual oficial del Instituto Cervantes 2025 (archivo `Manual CCSE 2025_1.pdf`, © Instituto Cervantes 2025, NIPO 110-24-054-5), copia de Wayback Machine de https://examenes.cervantes.es/sites/default/files/Manual%20CCSE%202025_1.pdf. También descargué el manual 2016 (copia en https://www.elnacional.cat/uploads/s1/24/69/71/manual_ccse.pdf).
   - El enlace oficial al manual 2026 (https://examenes.cervantes.es/sites/default/files/manual-ccse-2026-def.pdf) ahora redirige a cervantes.org, y Wayback devolvió un error 429. Las fuentes de terceros dicen que el banco 2026 sigue al de 2025.
   - Extraje el texto de los PDF con pdfjs-dist y analicé las 377 preguntas del manual 2025. Comparé de forma automática los 99 ítems del banco CCB de ELEnautas: similitud de bigramas en el enunciado y coincidencia del conjunto de opciones. Scripts: scratchpad/plagio/tools/cmpccse.cjs y cmp2.cjs.
2. **DELE, SIELE, AICLE, EFE y lectores.** Lectura completa. Busqué con grep URLs, imágenes externas, ©, citas largas entre comillas latinas, autores, poemas, canciones y letras. Busqué en la web frases literales de los textos más extensos y característicos.

## Hallazgos

### 1. sections/examenes/ccse.js: banco CCSE (CCB). CORREGIDO
- **Diagnóstico general.** La plataforma NO reproduce el banco oficial: ningún bloque ni secuencia de preguntas está copiado. Las preguntas de ELEnautas están redactadas por la plataforma y casi todas tienen distractores distintos.
- **Ítems problemáticos.** 11 de 99 ítems coincidían de forma literal o casi literal con ítems concretos del manual 2025. En algunos coincidía el enunciado; en otros, el conjunto completo de opciones. Son datos de hecho con muy poca originalidad, así que el riesgo jurídico era bajo. Pero contradecían el aviso de la propia página («no reproducen el manual oficial»), así que los reescribí:

| Ítem ELEnautas (antes) | Ítem del manual CCSE 2025 | Nueva redacción |
|---|---|---|
| T1 «¿Quién es el rey de España desde 2014?» Felipe VI / Juan Carlos I / Alfonso XIII | 1069 «¿Cómo se llama el rey de España?» mismas 3 opciones | «¿Qué rey subió al trono en 2014, tras la abdicación de su padre?» Felipe VI / Carlos III / Amadeo I |
| T1 «¿Cuántos diputados tiene el Congreso?» 350/300/400 | 1116 «¿Cuántos miembros tiene el Congreso de los Diputados?» 300/350/400 | «En total, el Congreso de los Diputados reúne…» 350 / 208 / 500 escaños |
| T1 «¿En qué año se aprobó la Constitución española vigente?» | 1046 «¿En qué año se aprobó la Constitución española?» | «Los españoles votaron en referéndum la Constitución que hoy está en vigor en…» 1978/1931/1986 |
| T1 «Según la Constitución, la soberanía nacional reside en…» | 1003, enunciado casi idéntico (es el texto del art. 1.2 CE) | «El artículo 1 de la Constitución atribuye la soberanía nacional a…» |
| T2 «En España hay una religión oficial del Estado.» (F) | 2021 «En España hay una religión oficial.» | «El Estado español tiene una iglesia oficial a la que deben pertenecer todos los ciudadanos.» (F) |
| T2 «La mayoría de edad en España empieza a los 16 años.» (F) | 2001 «La mayoría de edad en España es a los 16 años.» | «Con diecisiete años, una persona ya es mayor de edad en España.» (F) |
| T3 «¿Cuántas comunidades autónomas hay en España?» | 1027, enunciado idéntico | «Además de Ceuta y Melilla, el mapa autonómico de España incluye…» 17/12/22 comunidades autónomas |
| T3 «¿En qué mar están las islas Baleares?» Mediterráneo/Cantábrico/Atlántico | 3003 «¿Dónde están las islas Baleares?» mismas 3 opciones | «¿Qué cuatro islas principales forman el archipiélago balear?» |
| T3 «¿Dónde están las islas Canarias?» mismas 3 opciones | 3003 (ítem gemelo) | «Las islas Canarias se encuentran en el océano Atlántico, frente a la costa de…» África/Portugal/Galicia |
| T3 «¿Cuál es la capital de Galicia?» Santiago/A Coruña/Vigo | 3009 «La capital de la Comunidad Autónoma de Galicia es…» mismas 3 opciones | «¿En qué ciudad tienen su sede el Parlamento y la Xunta de Galicia?» Santiago/Lugo/Ourense |
| T3 «¿Qué río desemboca en el Mediterráneo formando un gran delta?» Ebro/Tajo/Duero | 3021 «El principal río que desemboca en el mar Mediterráneo es el…» Ebro/Duero/Tajo | «¿Qué río forma un gran delta en la costa de la provincia de Tarragona?» Ebro/Segura/Júcar |

- **Coincidencias que se mantienen.** Tras los cambios solo quedan coincidencias de 2–3 opciones en preguntas DISTINTAS: por ejemplo, el Teide como pico más alto de España, frente a la montaña más alta de la península en el manual; o el Museo del Prado frente a la sede del Gobierno. No son copia.
- **Textos explicativos de las tareas (CCT) y glosario (CCG).** Son originales. Solo comparten con el manual frases de la Constitución (arts. 1, 16, 31 CE), y los textos legales no tienen protección (art. 13 LPI).
- **Integridad.** El tamaño del banco no cambia (30, 18, 15, 15, 21). Todos los ítems tienen la estructura [pregunta, correcta, 2 distractores] o [afirmación, 0/1], las opciones no se repiten y las respuestas son coherentes. `node --check` correcto. Copia del original: scratchpad/plagio/orig/ccse.js.
- **Pendiente.** public/app/elenautas.511ee007c4.js es el paquete compilado y todavía contiene el banco antiguo. Hay que regenerarlo con el build habitual.
- **Recomendación.** Cuando se pueda acceder al PDF 2026 (ahora redirige), repetir cmp2.cjs con él.

### 2. data/examenes/dele.js y sections/examenes/dele.js (simulacros DELE A1–C2 y escolares). SIN PROBLEMAS
- Los textos de lectura, las transcripciones, los ítems, las tareas de expresión y los modelos son de redacción propia. La página ya avisa: «No reproducen exámenes oficiales».
- Busqué en la web frases literales de B1 («el solar abandonado de la calle Esperanza»), C1 («Durante siglos, el silencio fue un privilegio de monasterios…») y C2 («Traducir es elegir qué perder»): 0 resultados.
- B2, «La semana laboral de cuatro días ha dejado de ser una utopía»: coincide solo esa frase hecha con un artículo de El Cronista (https://www.cronista.com/espana/economia-finanzas/trabajan-solo-cuatro-dias-por-semana-y-no-piensan-volver-hasta-las-empresas-estan-de-acuerdo). El resto del texto (hospitales, supermercados, escuelas, organización de las horas) no aparece en ese artículo. Es una coincidencia de cliché, no plagio. Sin acción.
- Las referencias a obras protegidas son menciones sin reproducción: la reseña modelo de «Las niñas» (Pilar Palomero) es un texto crítico original; también se menciona a Funes de Borges.
- La estructura de las pruebas (duración, tareas, ítems) son datos de hecho e incluyen enlace oficial. Las ilustraciones son SVG propios (dlScene).

### 3. sections/examenes/siele.js. SIN PROBLEMAS
Textos breves de redacción propia: avisos, correo de Tomás, perros en la oficina, opinión sobre la lectura, audios. Busqué la frase de la tarea 4: 0 resultados literales. Tiene aviso de originalidad y enlace a siele.org.

### 4. data/efe (áreas y situaciones profesionales). SIN PROBLEMAS
Modelos, glosarios, fórmulas y diálogos de redacción propia. No hay URLs, imágenes externas ni citas de terceros. Las fórmulas administrativas («EXPONE / SOLICITA», «En virtud de lo dispuesto…») son lenguaje jurídico estándar y no protegible.

### 5. data/aicle/unidades.js (41 unidades). SIN PROBLEMAS
Textos divulgativos breves (350–580 caracteres) de redacción propia. Busqué frases literales de «glaciares» (Chacaltaya) y «ensanche» (Cerdà): 0 coincidencias literales. Solo menciona obras (Rayuela de Cortázar, el manifiesto de Breton, Las Meninas, la DUDH art. 1 parafraseado) sin reproducirlas.

### 6. data/lectores (cursos, países, perfiles). SIN PROBLEMAS
Son orientaciones didácticas propias. Las referencias a Lorca, Cortázar, García Márquez, canciones y refranes son solo propuestas de actividad, sin textos ni letras reproducidos.

## Resumen
- Problemas detectados: 1 (CCSE, 11 ítems con coincidencia literal o casi literal con el manual oficial).
- Corregidos: 1 (11 ítems reescritos en ccse.js).
- Solo informados: hay que regenerar el bundle public/app; repetir el cotejo con el manual 2026 cuando esté accesible.

---

## Verificación independiente (2026-12-13)

### Hallazgos del auditor: comprobación
- **CCSE, 11 ítems: CONFIRMADOS (11 de 11).** Volví a sacar del texto del manual 2025 (dl/ccse/m2025.txt) los ítems 1069, 1116, 1046, 1003, 2021, 2001, 1027, 3003, 3009 y 3021. Los enunciados y opciones coinciden con lo que cita la tabla. No hay falsos positivos.
- **Calidad de las reescrituras: CORRECTA.** Las 11 son español original, natural y adecuado al nivel (A2-B1). Los datos son correctos: referéndum de 1978; Felipe VI en 2014; 350 escaños; art. 1.2 CE; Estado aconfesional; mayoría de edad a los 18; 17 comunidades autónomas más 2 ciudades autónomas; Mallorca, Menorca, Ibiza y Formentera; Canarias frente a África; Parlamento y Xunta en Santiago; delta del Ebro en Tarragona. La respuesta correcta sigue en la posición 1, que es la que usan `ccItems` y `fb`. Las opciones no se repiten. Los tamaños se mantienen (30, 18, 15, 15, 21).
- **Volví a ejecutar cmp2.cjs y cmpccse.cjs con el archivo actual.** Ya no queda ningún ítem con el mismo enunciado y el mismo conjunto de opciones que el manual 2025. Las coincidencias que quedan son de 2 opciones en preguntas distintas, o frases que copian el texto de la Constitución (art. 27.4, 43, 54 CE). El texto de la Constitución no está protegido (art. 13 LPI).
- **DELE B2, «La semana laboral de cuatro días ha dejado de ser una utopía»: CONFIRMADO como cliché.** La búsqueda devuelve el mismo titular de El Cronista (https://www.cronista.com/espana/economia-finanzas/trabajan-solo-cuatro-dias-por-semana-y-no-piensan-volver-hasta-las-empresas-estan-de-acuerdo). El resto del texto de ELEnautas es distinto. No hace falta cambiarlo.
- **DELE C1, «Durante siglos, el silencio fue un privilegio»: CONFIRMADO, 0 resultados literales.**
- **`node --check` de sections/examenes/ccse.js: correcto** (antes y después de mis cambios).
- **El «pendiente» sobre el bundle está desfasado.** El archivo public/app/elenautas.511ee007c4.js ya no existe. El paquete actual es public/app/elenautas.5751c3fd0a.js (13/12/2026 20:24) y ya trae el banco corregido por el auditor. Al buscar «Qué rey subió al trono en 2014» aparece, y la redacción antigua no. Hay que volver a generarlo para incluir los 2 cambios de abajo.

### Lo que faltaba (nueva muestra)
1. **CCSE frente al manual 2016 (no se había cotejado ítem por ítem).** El manual 2016 (dl/ccse/m_elnac.txt) está maquetado en tabla y el script del auditor solo leyó 103 ítems. Hice un cotejo por n-gramas de los enunciados (tools/ngram16.cjs) y salieron 2 ítems con el mismo enunciado que el banco 2016:
   - T3#5 «¿Cuál es el pico más alto de España?» Teide / Mulhacén / Aneto. El manual 2016 tiene «El pico más alto de España es el…» con las mismas tres opciones: a) Mulhacén (Sierra Nevada), b) Aneto (Pirineos), c) Teide (Tenerife). © Instituto Cervantes 2016; copia en https://www.elnacional.cat/uploads/s1/24/69/71/manual_ccse.pdf. **CORREGIDO** → «La cumbre más alta de España, un volcán, se encuentra en…» la isla de Tenerife / Sierra Nevada / los Pirineos.
   - T4#11 «¿En qué ciudad se celebran los Sanfermines?» En Pamplona / En Bilbao / En Zaragoza. El manual 2016 tiene el mismo enunciado, con la opción «b) En Pamplona». **CORREGIDO** → «Con los encierros de julio, Pamplona celebra las fiestas de…» San Fermín / San Isidro / la Merced.
   - Antes de editar guardé el archivo en orig/ccse.verificacion-antes.js. orig/ccse.js sigue siendo el original de antes de la auditoría. `node --check` correcto. Estructura correcta: tamaños 30, 18, 15, 15, 21; 0 ítems mal formados.
   - Otras coincidencias de n-gramas con el manual 2016 que dejo sin cambiar: «la forma política del Estado español» y «Todos los españoles son iguales ante la ley» son texto de la Constitución (art. 1.3 y 14). «Don Quijote de la Mancha» es un título. «¿En qué ciudad se celebran las Fallas?» solo comparte la fórmula genérica «en qué ciudad se celebran».
2. **Archivos del área que el auditor no revisó.** Son sections/efe/banco-de-actividades.js, sections/efe/terminologia-y-generos.js, sections/efe/efe.js, sections/aicle/aicle.js, sections/aicle/quince-ejercicios.js, sections/lectores/*.js y sections/prueba-de-nivel/prueba-de-nivel.js. **SIN PROBLEMAS:**
   - Casi todo es código que genera ejercicios a partir de los datos.
   - terminologia-y-generos.js trae terminología, fraseología y metáforas, y resume con palabras propias el modelo multinivel de Ciapuscio y Kuguel, citando la bibliografía. No reproduce sus textos. Detalle sin importancia: falta el año y la publicación de la tercera referencia de Ciapuscio.
   - prueba-de-nivel.js: los 18 audios son frases breves originales («A buenas horas, mangas verdes» es un refrán de dominio público). PNDESC resume en segunda persona la escala global del MCER y no copia la traducción del Instituto Cervantes. El informe ya dice «basada en los descriptores del MCER». No hace falta cambiarlo.
3. **Búsquedas web de frases nuevas.** DELE B2 escolar, «Llevamos en el bolsillo una memoria externa capaz de guardar miles de imágenes»: 0 resultados literales. AICLE, «Un autorretrato es mucho más que una imagen de la cara»: 0 resultados literales. Se acabó el cupo de búsquedas web, así que no pude buscar más frases: SIELE «Te escribo desde Cartagena…», DELE B1 «Irene Duarte / biblioteca municipal» y los textos de efe/situaciones-profesionales. En la lectura no muestran indicios de copia, pero no están verificados en la web.

### Resultado de la verificación
- Hallazgos confirmados: 11 de 11 ítems CCSE, más los 2 casos de «sin acción» (B2 y C1). Falsos positivos: 0.
- Correcciones nuevas: 2 ítems CCSE (T3#5 y T4#11), que coincidían con el manual 2016.
- Pendiente: regenerar public/app/elenautas.*.js para incluir T3#5 y T4#11. Cotejar con el manual 2026 cuando esté disponible. Buscar en la web las frases que quedaron sin verificar.
