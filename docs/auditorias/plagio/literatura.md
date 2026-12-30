# Auditoría de plagio y derechos: área LITERATURA

Fecha: 2026-12-13. Criterio: LPI española, disposición transitoria 4.ª (autores fallecidos antes del 7-12-1987: 80 años p. m.; en 2026 son de dominio público los fallecidos en 1945 o antes) y art. 32.1 (cita breve con fines docentes, análisis y atribución).
Fuente legal: https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930

Copias de los originales: (temporal)\plagio\orig\ (lecturas.js, retratos-y-lecturas-nuevas.js)

## Problemas encontrados y corregidos

| Archivo | Ubicación | Problema | Evidencia | Acción |
|---|---|---|---|---|
| client/scripts/data/lecturas/lecturas.js | unidad `platero` (tx, ejercicios, dictado, enlaces) | Más o menos la mitad del capítulo I de *Platero y yo* (dos párrafos, unas 110 palabras). Juan Ramón Jiménez murió el 29-5-1958 y su obra está protegida en España hasta el 1-1-2039. Las ediciones actuales indican «© Herederos de Juan Ramón Jiménez». | https://es.wikipedia.org/wiki/Juan_Ram%C3%B3n_Jim%C3%A9nez ; https://alianzaeditorial.es/primer_capitulo/platero-y-yo.pdf | Convertida en guía de lectura (`guia:true`), como las unidades de Cortázar y García Márquez. Texto original de ELEnautas con una cita de 5 palabras atribuida («Platero es pequeño, peludo, suave»). Dictado, clasificación y vocabulario reescritos sin el texto de JRJ. Se quita el enlace a Wikisource (allí está el texto, protegido en España) y se pone en su lugar una búsqueda en bibliotecas y la ficha oficial de la Casa Museo (spain.info). |
| client/scripts/data/lecturas/retratos-y-lecturas-nuevas.js | unidad `mistral` | Poema COMPLETO «Dame la mano» (*Ternura*, 1924). Gabriela Mistral murió el 10-1-1957 y su obra está protegida en España hasta el 1-1-2038 (en Chile, hasta 2028, con autorizaciones de la Orden Franciscana). | https://es.wikipedia.org/wiki/Gabriela_Mistral ; https://www.latercera.com/culto/noticia/legado-de-gabriela-mistral-diputados-oficiaran-a-editoriales-y-buscan-extender-sus-derechos-de-autor-por-una-decada/ | Guía de lectura original con una cita de un verso (el primero). El ejercicio de ordenar la estrofa pasa a ordenar las imágenes del poema, contadas con palabras propias. El dictado tiene frases nuevas y las retroalimentaciones ya no citan versos. Enlace a Memoria Chilena (Biblioteca Nacional de Chile). |
| client/scripts/data/lecturas/retratos-y-lecturas-nuevas.js | unidad `ibarbourou` | Poema COMPLETO «La hora» (*Las lenguas de diamante*, 1919), 24 versos. Juana de Ibarbourou murió el 15-7-1979 y su obra está protegida en España hasta 2060. El enlace llevaba a un PDF de terceros (biblioteca.org.ar). | https://es.wikipedia.org/wiki/Juana_de_Ibarbourou | Guía de lectura original con una cita del verso inicial. Vocabulario, clasificación y dictado reescritos. El enlace al PDF de terceros se cambia por la búsqueda de la Biblioteca Virtual Miguel de Cervantes. |
| client/scripts/data/lecturas/retratos-y-lecturas-nuevas.js | unidad `neruda` | 11 de los 32 versos del «Poema 20» más el verso final, con elipsis: es una parte sustancial de una obra protegida. Neruda murió el 23-9-1973 y su obra está protegida en España hasta 2054. Los derechos los gestiona la Fundación Pablo Neruda. | https://es.wikipedia.org/wiki/Pablo_Neruda | Guía de lectura original con dos versos citados y atribuidos, que son los que se analizan (cita del art. 32.1). Clasificación, dictado, vocabulario y retroalimentaciones reescritos sin versos. |

Las cuatro unidades conservan el id, el nivel, la misión y la ficha gramatical, y siguen teniendo 5 actividades. Se ha comprobado que los índices de respuesta son coherentes. `node --check` y una carga en vm terminan sin errores.

## Revisado sin problemas (dominio público o contenido original)

- lecturas.js: Bécquer (†1870), Martí (†1895), *Lazarillo* (anónimo), Machado (†1939), Cervantes, Darío (†1916), Storni (†1938, en dominio público en España desde 2019), Calderón, Garcilaso, sor Juana y Vallejo (†1938). La versión adaptada del *Lazarillo* es de dominio público.
- retratos-y-lecturas-nuevas.js: Florencia Pinar, santa Teresa, María de Zayas, Avellaneda (†1873), Rosalía (†1885), Pardo Bazán (†1921), Zamudio (†1928), Salomé Ureña (†1897), Matto de Turner (†1909), Agustini (†1914), Lorca (†1936, en dominio público desde 2017), Lope, Tirso y Ana Caro. Las unidades de Cortázar y García Márquez ya eran guías sin texto.
- dictados.js: los «dictados de autor» (Cervantes, Martí, Darío, Machado, Bécquer, *Lazarillo*, sor Juana, Garcilaso) son de dominio público y llevan atribución. Los demás dictados son originales.
- literatura/ (teatro-siglo-xx, escritores-actuales, guinea-ecuatorial): solo fichas y resúmenes propios, sin texto reproducido.
- sections/literatura: el refranero son paremias tradicionales y del *Quijote*, más dos versos de Machado (dominio público). En teatro-siglo-de-oro hay 6 versos del *Arte nuevo* de Lope (dominio público).
- autores.js: biografías redactadas por ELEnautas.
- podcast/episodios.js: guiones dialogados originales. Solo hay citas breves y proverbiales (Ortega, «yo soy yo y mi circunstancia»; Umberto Eco, en paráfrasis).
- puentes, paises, arte: solo mencionan obras y autores, sin reproducir textos. La Alhambra (Ibn Zamrak) es de dominio público.
- index.html: sin textos literarios reproducidos, salvo el verso de Machado (dominio público).

## Solo se informa (fuera de mi área de edición o de otra naturaleza)

- data/gramatica/gramatica-ampliada.js y data/gramatica/imagenes-clave.js citan «Platero es pequeño, peludo, suave» (JRJ, protegido). Es una cita de 5 palabras con atribución y fin docente: válida según el art. 32.1. No requiere cambios.
- data/arte/obras.js: varias obras tienen `pd:0` (Kahlo, †1954; Rivera, †1957; y otras). Es una cuestión de imágenes y no de textos literarios: debe comprobarla el equipo de imágenes y arte.
- Los enlaces de vídeo son búsquedas o vídeos de YouTube de recitados y canciones. Su revisión corresponde al equipo de vídeos.

## Verificación independiente (2026-12-13)

Revisé de nuevo cada hallazgo, comparé el original con la versión actual mediante una carga en vm y busqué en una muestra nueva.

**Hallazgos confirmados (4 de 4, ningún falso positivo):**
- `platero`: confirmado. Juan Ramón Jiménez murió en 1958, así que la obra es de dominio público en España a partir del 1-1-2039. La guía es original, solo cita 5 palabras y parafrasea el resto (frutas, ojos de azabache, hombres del pueblo) sin copiar frases. El enlace de spain.info existe y es la ficha oficial de la Casa Museo.
- `mistral`: confirmado. Gabriela Mistral murió en 1957 (dominio público en España a partir de 2038). La guía es original y solo cita el primer verso. El enlace de Memoria Chilena (w3-article-100846) existe y lleva a la ficha de *Ternura* (1924/1945). Quedan dos frases cortas cercanas al poema («Te llamas Rosa y yo me llamo Esperanza», en el dictado, y «Tú ___ mi nombre»): son fragmentos mínimos con fin docente, aceptables.
- `ibarbourou`: confirmado. Juana de Ibarbourou murió en 1979 (dominio público en 2060). La guía es original y solo cita el primer verso. Las demás imágenes están parafraseadas. El buscador de cervantesvirtual.com responde 403 a los robots, pero es una URL de búsqueda pública y válida.
- `neruda`: confirmado. Neruda murió en 1973 (dominio público en 2054). La guía es original y cita dos versos.
- Solo cambiaron esas 4 unidades: las otras 29 son idénticas al original. Las cuatro tienen 5 actividades y sus índices de respuesta son coherentes.

**Correcciones adicionales del verificador** (copias previas en orig\lecturas.pre-verificacion.js y orig\retratos-y-lecturas-nuevas.pre-verificacion.js):
1. retratos-y-lecturas-nuevas.js, `neruda`, tx: el texto decía que «Yo la quise, y a veces ella también me quiso» usa «el mismo verbo en dos pasados», pero ese verso tiene dos indefinidos. Se cambia la cita por el verso que de verdad contrasta los dos tiempos: «Ella me quiso, a veces yo también la quería» (sigue siendo una cita de un verso, art. 32.1). Fuente: https://www.culturagenial.com/es/poema-20-de-pablo-neruda/
2. retratos-y-lecturas-nuevas.js, `neruda`, ctx: «con veinte años» pasa a «con diecinueve años». El libro salió en junio de 1924 y Neruda nació el 12-7-1904. Este error ya estaba en el original.
3. lecturas.js, `platero`, tx: «Al final del capítulo sabemos qué fruta le gusta» pasa a «Después sabemos qué frutas le gustan y, al final del capítulo, cómo lo miran…». Las frutas aparecen en mitad del capítulo, no al final.
Después de los cambios, `node --check` da 0 en los dos archivos, la carga en vm funciona y el check.js del auditor sale correcto (bad:0).

**Muestra nueva sin problemas:**
- En todo client/, fuera de las carpetas de otros equipos: ninguna cita entre «» de más de 70 caracteres es de un autor protegido. Solo hay textos propios y un verso de santa Teresa (dominio público).
- Las citas de autores protegidos fuera de lecturas son breves y llevan atribución: Ortega («Yo soy yo y mi circunstancia»), García Márquez («un vallenato de 350 páginas») y títulos de obras.
- dictados.js: los 8 «dictados de autor» son de dominio público y tienen `src`.
- En lecturas, las unidades de Vallejo y Storni (†1938, dominio público desde 2019), Agustini, Zamudio, Matto y Pardo Bazán (solo la primera frase) son de dominio público. La unidad `gabo` (guía) parafrasea la primera frase de *Cien años de soledad* sin copiarla.
- Observación no bloqueante: el tx de `gabo` atribuye el salto temporal al «condicional», pero la novela usa la perífrasis «había de recordar». Es una cuestión didáctica y no de plagio, así que no lo he tocado.