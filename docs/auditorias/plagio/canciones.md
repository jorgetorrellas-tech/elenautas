# Auditoría de plagio · Área «canciones» (letras de canciones y contenido audiovisual)

Fecha: 2026-12-13
Alcance (25 archivos, unos 1,4 MB):
- client\scripts\data\musica\ (canciones-y-cantantes.js, flamenco.js, folcloricas.js)
- client\scripts\sections\musica\ (canciones.js, fichas-canciones-cantantes.js, flamenco.js, ritmos-de-america.js)
- client\scripts\data\cine\peliculas.js
- client\scripts\sections\cine\ (cine.js, cine-por-niveles.js)
- client\scripts\data\clases-tematicas\ (9 archivos)
- client\scripts\data\clases-online\ (5 archivos)
- client\scripts\data\auxiliares\fichas-juegos-y-presentaciones.js

## Resultado: no se ha encontrado ninguna reproducción de letras, diálogos de películas ni guiones de televisión. No se ha editado ningún archivo.

## Método
1. Lectura completa de todos los archivos de música y cine y de auxiliares.
2. Extracción de todas las entradas de canción de las clases temáticas (35 entradas con el formato [título, intérprete, actividad]). Todas tienen solo el título, el intérprete y una actividad original. Ninguna tiene versos.
3. Script que lista todas las citas «…» de 30 caracteres o más que no aparecen en el texto de lectura del mismo archivo (scratchpad\plagio\tools\quotes.js). Se revisaron unas 200 citas: son diálogos o ejemplos inventados, refranes tradicionales, títulos de obras o un íncipit de dominio público (Cervantes).
4. Búsqueda de palabras clave en contexto (canción, estribillo, película, escena, poema, verso, serie, guion, discurso, y nombres de autores protegidos como Neruda, Benedetti, Borges, Cortázar, García Márquez, Mistral, Paz, Sabina, Serrat o Quino) con scratchpad\plagio\tools\kwic.js. Solo aparecen como datos (títulos, premios, fechas), nunca con texto citado.
5. Búsqueda de frases célebres de unas 30 letras muy conocidas («llueva café en el campo», «frente marchita», «veinte años no es nada», «que me ha dado tanto», «canta y no llores», «como si fuera esta noche», «tengo la camisa negra», «estas son las mañanitas», etc.) en todo client\. Solo coinciden títulos de canciones, nunca versos.
6. Comprobación externa por muestreo de frases distintivas con búsqueda de la frase exacta en la web. No hay ninguna coincidencia, lo que indica textos originales:
   - Sinopsis de Los olvidados («arrastra a Pedro, un niño que quiere ser bueno»): sin coincidencias.
   - Sinopsis de Mujeres al borde… («Pepa, actriz de doblaje… espera la llamada de Iván»): sin coincidencias.
   - Texto de la clase «rutina» («Me llamo Sofía y soy panadera…»): sin coincidencias.
   - Coplas de FLCO («camina mi corazón / sin farol y sin candela», «Llorando de noche / se me fue la luna»): sin coincidencias. Ya están señaladas en el código como «coplas originales de ELEnautas».

## Hallazgos por archivo

| Archivo | Ubicación | Situación | Evidencia | Acción |
|---|---|---|---|---|
| data\musica\canciones-y-cantantes.js | MUS (120 canciones), CANT (60 artistas) | Sin letras: solo título, intérprete, año, país, foco gramatical y actividad original. El comentario de la línea 3 dice «sin letras: se escuchan en las plataformas». | Revisión completa | Ninguna |
| sections\musica\fichas-canciones-cantantes.js | canHTML / canPaper | El aviso «Las letras no se reproducen aquí…» está presente. Los dictados salen de los ejemplos gramaticales propios (GD), no de las letras. | Línea 15 | Ninguna |
| data\musica\flamenco.js | FLCO | Las coplas de soleá, seguiriya y sevillanas son originales (sin coincidencias en la web). FLT de C1 remite a leer la conferencia «Juego y teoría del duende» de Lorca (dominio público, sin reproducirla). | Búsqueda web de frase exacta | Ninguna |
| data\musica\folcloricas.js | FKH/FKF/FKC | Textos biográficos propios. Solo cita títulos de coplas, sin letras. | Revisión completa | Ninguna |
| sections\musica\ritmos-de-america.js | RIT[vallenato].h | Atribución breve a García Márquez de «un vallenato de 350 páginas» (cita corta con atribución, art. 32 LPI). El resto son textos propios e iconos SVG dibujados en el código. | Línea 57 | Ninguna |
| data\cine\peliculas.js | FILMS (20 películas) | Sinopsis, contexto y actividades propios. Única cita del filme: «milana bonita» (2 palabras, Los santos inocentes), muy por debajo del límite de una cita breve. No hay diálogos ni escenas transcritos. | Búsqueda web de frase exacta | Ninguna |
| data\clases-tematicas\*.js | Campo song de TM | 35 canciones citadas solo por título e intérprete, con actividad propia («Escucha la canción y anota…»). Ninguna actividad de huecos se basa en la letra. | Extracción por expresión regular | Ninguna |
| data\clases-tematicas\nuevas-b1.js:285 | Cita del Quijote | «En un lugar de la Mancha…»: Cervantes, dominio público. | — | Ninguna |
| data\clases-online\c1-c2.js:67 | on-micro, ejemplo «Cuando despertó, el wifi todavía no funcionaba.» | Parodia u homenaje reconocible del microrrelato «El dinosaurio» de Augusto Monterroso (protegido, †2003). No reproduce la obra: la transforma con intención humorística, y la parodia está permitida por el art. 39 LPI. No es plagio. Mejora opcional: el profesor puede mencionar el original al presentarla. | Conocimiento literario general | Ninguna (observación) |
| data\clases-online\c1-c2.js:53-57, 131-135 | Ejemplos de retórica | Frases inventadas. «Paz, pan y trabajo» y «Ni olvido ni perdón» son consignas históricas genéricas de pocas palabras, no obras protegibles. En la línea 135 el propio texto aclara que son «frases inventadas de políticos ficticios». | — | Ninguna |
| data\clases-online\a1-a2.js:130, conversacion-a1-b1.js:123 | Adivina la serie o película | Solo títulos (La casa de papel, Coco, Élite, Roma, El rey león, Frozen…) y descripciones propias de una línea. | — | Ninguna |
| data\auxiliares\fichas-juegos-y-presentaciones.js:58 | GAMI «Adivina la canción» | Es una instrucción para el profesor (escuchar 10 s en clase y adivinar). La web no reproduce ninguna letra. | — | Ninguna |
| data\auxiliares\fichas-juegos-y-presentaciones.js:73 | GAMI «Doblaje» | El profesor usa en clase un fragmento de vídeo sin sonido y los alumnos escriben diálogos nuevos. La web no aloja ni transcribe nada. | — | Ninguna |
| data\auxiliares\fichas-juegos-y-presentaciones.js:91 | PRES p15 Cuba | Menciona que los Versos sencillos de Martí inspiraron «Guantanamera», sin reproducir versos (además, Martí es de dominio público). | — | Ninguna |

## Fuera de mi área (solo para informar)
- data\tareas\tareas-con-ficha.js: las líneas 29 y 47 solo citan títulos de canciones ({can:'Hoy no me puedo levantar'}, {can:'Me colé en una fiesta'}), sin letra. Sin problema.
- En los directorios protegidos por otros equipos (gramatica*, contrastiva, comics, videos, sections\comics) no se ha hecho nada.

## Archivos editados
Ninguno, así que no hay copias en scratchpad\plagio\orig\.

---

## Confirmación independiente (verificador, 2026-12-13)

**Veredicto: confirmo la auditoría.** No hay letras, diálogos, guiones, textos de examen ni imágenes copiados en el área «canciones». No hacía falta ningún arreglo y no he editado ningún archivo.

### Hallazgos de la tabla, comprobados uno a uno
| Hallazgo | Comprobación | Resultado |
|---|---|---|
| canciones-y-cantantes.js (MUS/CANT sin letras) | Línea 3: el comentario «sin letras» está presente. Los retratos de CANT se generan en el código con `MP(...)` (SVG). No hay URL de imágenes ni archivos .jpg/.png/.webp en ningún archivo del área. | Confirmado |
| fichas-canciones-cantantes.js:15 | El aviso «Las letras no se reproducen…» está presente. | Confirmado |
| flamenco.js FLCO (coplas) | Busqué en la web la frase exacta de las tres coplas («camina mi corazón» + «sin farol»; «llorando de noche» + «se me fue la luna»; «Por el puente de Triana» + «pasa la feria»). No hay ninguna coincidencia. «Por el puente de Triana» es una fórmula de arranque muy común y no es protegible. FLT C1 solo remite a la conferencia de Lorca, que es de dominio público (†1936). | Confirmado |
| folcloricas.js | Solo hay títulos y biografías propias. | Confirmado |
| ritmos-de-america.js:57 | Es una cita de 5 palabras atribuida a García Márquez («un vallenato de 350 páginas»), es decir, una cita breve con atribución (art. 32 LPI). | Confirmado |
| peliculas.js | La única cita del filme es «milana bonita» (líneas 108, 112 y 117). Busqué en la web dos frases de sinopsis más («Mari inventa juegos para él con cuerdas» y «decide disfrazar el pueblo de pueblo andaluz»). No hay coincidencias: son textos propios. | Confirmado |
| clases-tematicas (campo song) | Solo 3 actividades llevan comillas: «me gusta», «Todos los días me levanto…» y «Ojalá que…». Son fórmulas gramaticales, no versos. | Confirmado |
| nuevas-b1.js:285 (Quijote) | Es de dominio público. | Confirmado |
| clases-online/c1-c2.js:67 (Monterroso) | Es una parodia transformadora de 7 palabras (art. 39 LPI), no una reproducción. Comparto la observación. | Confirmado (no es plagio) |
| clases-online/c1-c2.js:53-57 y 135 | Son frases retóricas inventadas. **Pequeña errata del informe:** «Paz, pan y trabajo» no aparece en este archivo, solo «Ni olvido ni perdón: memoria.» (línea 57). No cambia la conclusión. | Confirmado (con corrección) |
| a1-a2.js:130 y conversacion-a1-b1.js:123 | Solo hay títulos de series y películas. | Confirmado |
| fichas-juegos-y-presentaciones.js:58, 73 y 91 | Son instrucciones para el profesor. Guantanamera y Martí son de dominio público y no se reproducen versos. | Confirmado |

**Falsos positivos:** ninguno. El auditor no marcó nada como problema y todas sus conclusiones de «sin problema» se sostienen.

### Muestra nueva (lo que el auditor podía haber pasado por alto)
1. Script propio en scratchpad\plagio\tools\verif-canciones.js:
   - Modo `authors`: busca autores o intérpretes protegidos (unos 50 nombres: Neruda, Benedetti, Borges, Cortázar, García Márquez, Mistral, Juan Ramón, Alberti, Gloria Fuertes, Galeano, Monterroso, Quino, Sabina, Serrat, Silvio, Mercedes Sosa, Violeta Parra, Víctor Jara, Camarón, Mecano, Shakira, Bad Bunny…) con una cita «…» de 25 caracteres o más en un radio de unos 250 caracteres. Solo hay 2 resultados, y los dos son correctos: la cita del vallenato y el título de Almodóvar.
   - Modo `quotes`: todas las citas «…» de 45 caracteres o más del área. Revisé a mano las 98: son diálogos, anuncios y ejemplos inventados, salvo el íncipit del Quijote. Resultado guardado en scratchpad\plagio\tools\verif-quotes.txt.
2. Búsqueda de citas con barras de verso (« … / … ») como posibles letras: solo aparece «Me gusta / No me gusta».
3. Búsqueda en la web de la frase exacta de un párrafo de lectura de nuevas-b2.js:230 (realismo mágico, «Sus personajes no se sorprenden cuando llueve durante cuatro años»). No hay coincidencias: es un texto propio que resume la obra sin copiarla.
4. Imágenes: no hay ninguna imagen externa en el área. Retratos e iconos son SVG generados en el código.
5. `node --check` en los 25 archivos del área: 0 errores. En scratchpad\plagio\orig\ no hay ninguna copia de archivos de esta área, lo que confirma que no se editó nada.

### Acciones del verificador
Ninguna edición: no se encontró ningún problema que arreglar.