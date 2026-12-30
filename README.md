# ELEnautas para Node.js

Copia completa de ELEnautas (versión 20) preparada para funcionar con Node.js en tu ordenador o en tu propio servidor. Incluye todos los apartados de la web publicada en Claude: niveles, actividades, fichas, prueba de nivel, literatura, arte y museos, cine, música con flamenco y ritmos de América, 34 puentes culturales, pódcasts, dictados y AICLE con programaciones, el asistente Eñe, el tablón de profesores y alumnos, las ofertas de trabajo, las trescientas clases temáticas, las sesenta clases online y las sesenta de conversación con su PowerPoint, la gramática funcional, los juegos, más de seiscientas infografías en versión para el alumno y para el profesor, EFE, Filipinas, Estados Unidos hispano, español lengua de herencia, lenguas en contacto, las cuentas de profesores y alumnos, el aula virtual y la sección de formación, congresos y publicaciones.

No necesita instalar paquetes ni pagar ningún servicio: el servidor usa solo módulos que ya trae Node. La voz neuronal es opcional y gratuita (se instala con una orden, ver más abajo).

### Nombre y logotipo

La web se llama **ELEnautas**. El símbolo se llama **Ñauta**. Es un astronauta de oro con una tilde roja que flota sobre el casco, y casco y tilde forman juntos una «ñ». Se inspira en el astronauta tallado en 1992 en la Puerta de Ramos de la Catedral Nueva de Salamanca. El dibujo es original y no calca ninguna fotografía. El lema es «Español de otro planeta», la etiqueta para redes es #DespegaEnEspañol y el correo de contacto, `info@elenautas.com`. La guía completa de la marca (colores, tipografías, tamaños mínimos, usos correctos e incorrectos) está en `docs/marca/`.

Los archivos están en `client/assets/img/`:

| Archivo | Para qué sirve |
|---|---|
| `logo-elenautas.svg` | Busto a color (cabecera, pie y fichas) |
| `logo-elenautas-una-tinta.svg` | Una tinta, para sellos, bordados, vinilos o fondos de foto |
| `emblema-elenautas.svg` | Astronauta de cuerpo entero, para pegatinas, vídeos y tamaños grandes |
| `favicon.svg` y `favicon-32.png` | Icono de la pestaña (casco y tilde) |
| `marca-de-agua.svg` | Loseta de la marca de agua de los materiales |
| `apple-touch-icon.png` | Icono de móvil |
| `icono-512.png` | Icono de aplicación y avatar de redes |
| `og-elenautas.png` | Imagen para compartir enlaces |

Si actualizas desde una versión anterior con otro nombre, el primer arranque renombra la base de datos antigua a `datos/elenautas.db` y el navegador conserva el progreso guardado.

## Qué necesitas

Node.js 22.13 o posterior (trae SQLite, la base de datos que usa ELEnautas). Para saber qué versión tienes, abre una terminal y escribe:

```
node --version
```

Si no lo tienes, descárgalo de https://nodejs.org (la versión LTS).

## Cómo ponerlo en marcha

1. Descomprime la carpeta `elenautas-node`.
2. Abre una terminal dentro de esa carpeta.
3. Escribe:

```
npm start
```

4. Abre el navegador en http://localhost:3000

`npm start` construye primero la carpeta `public/` a partir de `client/` (tarda un segundo) y después arranca el servidor.

Para pararlo, pulsa `Ctrl + C` en la terminal.

Si el puerto 3000 está ocupado, elige otro:

```
PORT=8080 npm start          (macOS y Linux)
set PORT=8080 && npm start   (Windows, símbolo del sistema)
$env:PORT=8080; npm start    (Windows, PowerShell)
```

## Correo de bienvenida

Quien crea una cuenta con su correo (o entra por primera vez con Google, Outlook o Facebook) recibe un correo de bienvenida, distinto para profesores y alumnos. Las cuentas de clase (sin correo) no reciben nada. Para activarlo:

1. Copia el archivo `.env.example` con el nombre `.env` y rellena los datos de tu proveedor de correo: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USUARIO`, `SMTP_CLAVE` y `CORREO_DE`. Con Gmail hace falta una «contraseña de aplicación» (Cuenta de Google › Seguridad, con la verificación en dos pasos activada). Rellena también `SITIO_URL`: es la dirección que llevan los enlaces del correo.
2. Comprueba que funciona: `npm run correo -- tu@correo.com`
3. Reinicia el servidor. Al arrancar indica «Correo de bienvenida activo».

Si el correo falla, la cuenta se crea igual: el error aparece en la consola y los fallos pasajeros se reintentan al minuto y a los diez minutos. Para que los mensajes no acaben en correo no deseado, el dominio del remitente debe tener SPF y DKIM (los configura tu proveedor de correo).

## Avisos de mensajes en toda la web

Quien tiene alguna clase ve en todas las páginas un icono 💬 (abajo a la izquierda) con el número de mensajes sin leer. Cuando llega un mensaje suena un tono y aparece un aviso con su texto; al pulsarlo se abre el chat en un panel para leer y responder sin cambiar de página. El número aparece también en el título de la pestaña. La campana del panel quita y pone el sonido. Lo leído se guarda en el servidor, así que la cuenta coincide en todos los dispositivos. Los navegadores no dejan sonar a una página hasta que se hace clic o se pulsa una tecla en ella.

## Base de datos

Todo lo de las cuentas está en un solo archivo, `datos/elenautas.db` (SQLite, incluido en Node: no hay que instalar nada). Guarda:

- **Usuarios**: datos de la cuenta, sesiones, puntos, visitas y días con actividad. De la contraseña solo se guarda un hash (scrypt) que no se puede deshacer: nadie puede leerla, tampoco quien administra la web. Si alguien la olvida, hay que ponerle una nueva.
- **Tareas, trabajos y notas**: lo que manda cada profesor, lo que entrega cada alumno (texto, enlace y archivos: fotos de trabajos hechos a mano, PDF, audios, documentos), y todas las versiones de las entregas, correcciones y notas. Una tarea retirada deja de verse en la web, pero sigue en la base de datos; un archivo que el alumno quita de su entrega también se conserva. Los archivos están en `datos/entregas/`.
- **Ejercicios**: cada respuesta de quien ha entrado en su cuenta (pregunta, respuesta, solución, si es correcta, página y fecha), los juegos, las pruebas y los textos. Sin cuenta no se guarda nada en el servidor.
- **Chats**: todos los mensajes del aula virtual, los mensajes avisados u ocultados, los alumnos silenciados y las conversaciones con Eñe. **Se guardan un mes** (30 días; se cambia con `CHAT_DIAS` en `.env`) y después se borran solos: al arrancar y cada seis horas. Las tareas, entregas, notas, correos y el tablero no se borran.
- **Tablero de cada clase**: fotos y textos de los trabajos de la clase, quién los ha aprobado y cuáles están publicados en la galería pública (las fotos, en `datos/tablero/`).
- **Correos**: cada correo que envía la web (a quién, asunto, texto, cuántos intentos y si el servidor de correo lo aceptó).
- **Contacto**: los mensajes del formulario de contacto (antes estaban en `datos/mensajes.jsonl`; el primer arranque los pasa a la base de datos).

```
npm run datos                       (cuántos registros hay)
npm run datos -- usuarios           (también: notas, tareas, entregas, ejercicios, chats, tablero, correos o contacto)
npm run datos -- ejercicios Ana     (solo lo que contiene «Ana»)
npm run datos -- exportar           (archivos CSV para Excel, en datos/exportado/)
npm run datos -- copia              (copia de seguridad, en datos/copias/)
```

**Al actualizar desde una versión anterior**, el primer arranque pasa a la base de datos las cuentas, clases, tareas y mensajes que había en archivos JSON, y los mensajes de contacto de `mensajes.jsonl`. Si ya tenías la base de datos, se añaden las tablas nuevas sin tocar lo que había. Los archivos antiguos quedan en `datos/copia-antes-de-la-base-de-datos/`: cuando compruebes que todo está bien, bórralos, porque contienen datos personales.

**Dónde guardarla.** La base de datos contiene datos personales: no la compartas, haz copias con frecuencia y guárdalas en otro disco. Evita las carpetas que se sincronizan mientras el servidor funciona (OneDrive, Dropbox, Google Drive): pueden bloquear el archivo o dejar copias a medias. Para ponerla en otro sitio, usa la variable `DATOS` en el archivo `.env` (por ejemplo, `DATOS=C:\elenautas-datos`) y mueve allí el contenido de `datos/` con el servidor parado.

Al borrar una cuenta o una clase se borra también todo lo suyo de la base de datos (no de las copias de seguridad).

## Eñe, también en un chat

En todas las páginas hay un botón con la letra Ñ, abajo a la derecha. Al entrar, Eñe saluda una vez y pregunta si necesitas algo; desde el chat se puede buscar cualquier contenido, resolver dudas sobre la web o pedir una ficha, un examen o una clase. El saludo se desactiva en el propio chat. Funciona sin servicios externos y, si configuras Ollama, responde también preguntas abiertas.

## Auxiliares de conversación: clases de una hora

En el apartado de auxiliares hay una pestaña «Clases de una hora» con clases completas de 60 minutos, de A1 a C2, que se filtran por nivel, público (primaria, secundaria o personas adultas) y tema, y se buscan por palabras. Cada clase tiene dirección propia (`/clases-de-una-hora/A1-01`, o `#axc-A1-01` en la versión sin servidor) y aparece en el buscador general. La ficha trae:

- un personaje de ELEnautas que presenta la clase, con su voz;
- el plan minuto a minuto, con una línea de tiempo que lleva a cada apartado;
- un vídeo de YouTube que no se carga hasta que se pulsa (se reproduce desde youtube-nocookie.com, con el tramo indicado) y preguntas para antes, durante y después;
- un ejercicio de clasificar en dos cajas, que se hace arrastrando con el ratón o el dedo, tocando la tarjeta y luego la caja, con los botones A y B o con el teclado;
- una canción con huecos y banco de palabras, siempre de dominio público o escrita por ELEnautas, con créditos y licencia; para canciones con derechos de autor solo hay enlace al vídeo oficial y actividades que no copian la letra;
- una presentación cultural con diapositivas que se proyecta a pantalla completa;
- y dos hojas para imprimir, el plan del auxiliar (con soluciones) y la hoja del alumnado, con la marca de agua y el © de ELEnautas.

Las clases están en `client/scripts/data/auxiliares/clases-a1.js` … `clases-c2.js` (una lista por nivel); el esquema está explicado en `clases-indice.js`. La pantalla, en `client/scripts/sections/auxiliares/clases-de-una-hora.js`, y los estilos, en `client/styles/tema/38-v33-auxiliares-clases.css`.

## Los errores de Gabriga y los personajes invitados

«Los errores de Gabriga» es un apartado del grupo Lengua del menú, en la columna «Gramática» (`/errores`, y un nivel en cada dirección, de `/errores/a1` a `/errores/c2`; `#errores` y `#err-a1` en la versión sin servidor). Gabriga, fisioterapeuta de Campinas que estudia español en Valencia, llega tarde, no ha hecho la tarea y se equivoca en cada frase. Hay 240 situaciones, 40 por nivel, con errores típicos de hablantes de portugués y de cada nivel del Plan Curricular (gramática, léxico, falsos amigos, registro, ortografía, puntuación, y sonidos y letras). En cada una:

1. se toca la palabra o el fragmento que está mal (con el ratón, con el dedo o con Tab e Intro);
2. se elige la corrección entre tres (también con las teclas 1, 2 y 3) o se escribe, que da 2 puntos más;
3. y se lee, o se escucha, cómo lo explica Vinicius, su compañero de clase, siempre con respeto.

Tiene puntos, racha, contrarreloj opcional de 90 segundos, una insignia por nivel al corregir 30 errores (aparecen también en el pasaporte), lista completa con soluciones y ficha para imprimir. El progreso se guarda en `S.pn35e`. Los datos están en `client/scripts/sections/errores/errores-datos.js` (el esquema está explicado al principio), la pantalla en `errores-de-gabriga.js` y los estilos en `client/styles/tema/40-v35-errores.css`.

Gabriga y Vinicius son dos de los nueve personajes invitados, todos de ficción: Thainá (lengua de señas o de signos), Angela (traducción directa e inversa), Judith, Sara y Susana (historia de las mujeres y sus derechos) y Jeff y Ulises (historia LGTBI y sus derechos). Sus dibujos, presentaciones y voces están en `client/scripts/components/personajes-v35.js`, y sus fichas, en `docs/personajes.md`, apartado «Personajes invitados».

## Novedades de la versión 21

### El proyecto, organizado en carpetas
Antes, toda la web estaba dentro de un único `index.html` de 5 MB y el servidor en un solo `server.js`. Ahora el servidor está en `src/`, con la estructura habitual de los proyectos de Node.js (`api`, `config`, `jobs`, `loaders`, `models`, `services`, `subscribers` y `types`), y la web en `client/`: el HTML de las vistas, 28 hojas de estilo y 193 archivos de JavaScript repartidos en `core`, `components`, `services`, `data` y `sections`. El mapa completo, archivo por archivo, está en `ESTRUCTURA.md`. La web se ve y funciona exactamente igual: `npm run build` (o `npm start`) junta los archivos en `public/`.


### Historia del Arte con las obras dibujadas
Las 60 obras de dominio público de los museos se ven ahora con un dibujo propio de ELEnautas, simplificado y con los números de «Fíjate en…» sobre la imagen. *La tertulia del Café de Pombo* se añade porque Solana murió en 1945 y su obra es de dominio público en España desde 2026. Las salas, colecciones y artes populares (el ñandutí, la cerámica de Itá, la sala de la ofrenda del Museo del Oro…) tienen una ilustración genérica que no reproduce ninguna obra concreta. Las obras protegidas por derechos de autor (Picasso, Dalí, Kahlo, Rivera, Botero, Guayasamín, Gehry, Koons y otras) siguen como cartela, ahora con su paleta de colores y el enlace para verlas: ELEnautas no puede dibujarlas.

### Crucigramas y más gamificación en todas las actividades
Junto a cada bloque de 30 ejercicios hay un crucigrama nuevo generado con el vocabulario del apartado (con pistas en audio, modo lista para el lector de pantalla, pistas de letras, impresión y «otro crucigrama»), y cada bloque tiene un contrarreloj de 60 segundos con rachas y récord. Hay crucigramas también en las 60 clases online, en los 28 museos y en cada sesión de los cursos de lectores. Seis insignias nuevas, sonidos de acierto y una bonificación por cinco victorias al día.

### Auxiliares de conversación: juegos interactivos e infografías
Dos pestañas nuevas. «Juegos interactivos»: ahorcado (con globos), ruleta (retos, temas o «¿a quién le toca?» con los nombres del grupo), bingo de definiciones con 24 cartones para imprimir, crucigrama, adivina qué (cuatro pistas y marcador por equipos) y adivina quién (38 personajes célebres del mundo hispánico, solo con texto, y tarjetas «¿Quién soy?» para imprimir). «Infografías»: ocho infografías para auxiliares presentadas por Patri y Giusi, con versión para el profesor.

### Voz más natural y diálogos a dos voces
En todos los diálogos con raya de la plataforma, cada intervención suena con una voz distinta: un hombre y una mujer de variedades diferentes del español (en el servidor, Carlos de España con Angelina, y Diego de México con Lucía de España o con Angelina; en el navegador, la mejor pareja de voces de hombre y de mujer con acentos distintos). El texto se prepara antes de leerlo (siglos y reyes con números romanos, abreviaturas, porcentajes, emojis, comillas) y las voces del servidor tienen una entonación con más variación. Angelina (es_ES-angelina-e1199-medium, CC0) sustituye a las antiguas voces Sofía (es_AR-daniela-high), que partía de un modelo con datos de licencia solo para investigación, y Valeria (es_MX-claude-high), cuya procedencia no está documentada. Para instalarla en un servidor que ya tenía las otras voces, basta con volver a ejecutar `npm run voz:instalar`; los archivos es_AR-daniela-high y es_MX-claude-high que queden en `voz/` ya no se usan y se pueden borrar.

### Apartado para personas ciegas: curso completo en audio de A1 a C2
312 lecciones (doce unidades especiales escritas para personas ciegas y las 300 clases temáticas), cada una con once actividades que se hacen escuchando y con el teclado: escucha, comprensión, vocabulario por definición, «¿es correcta la respuesta?», dictado, la palabra que falta, memoria auditiva, crucigrama en audio, escucha y repite, habla y tarea en grupo. Teclas 1-4 para responder, R para repetir y N para avanzar. Juegos de oído (ahorcado sonoro, adivina qué, deletreo, números y preguntas de gramática), braille para escribir con los puntos y transcriptor, 61 obras de arte audiodescritas y la guía para el profesorado. Se ha corregido además un fallo antiguo: el apartado compartía un identificador con «Mi cuenta» y no se veía.

### Profesores lectores: todos los países conectados con todos los materiales
69 países (23 nuevos: Alemania, Austria, Suiza, Polonia, Portugal, Países Bajos, Irlanda, Canadá, Chequia, Noruega, Suecia, Dinamarca, Finlandia, Estonia, Letonia, Lituania, Grecia, Japón, Corea del Sur, Malasia, Israel, Egipto y Bielorrusia; Laos se conecta con el tailandés). Cada curso tiene un mapa de materiales y cada sesión un recuadro con la gramática cognitiva y su ejercicio, la contrastiva de cada lengua del país con sus ejercicios, la gramática funcional, las clases temáticas, las clases online con presentación y PowerPoint, las presentaciones culturales, los materiales para el aula con su nota contrastiva, la pronunciación y un crucigrama. En los países con varias lenguas se elige la lengua principal del grupo.

## Novedades de la versión 20

### Clases online y clases de conversación

En `/clases-online` hay sesenta clases gamificadas de sesenta minutos, diez por nivel de A1 a C2, pensadas para darlas por videollamada; en `/conversacion`, otras sesenta clases de conversación, también diez por nivel. Cada clase tiene su dirección (`/clases-online/museo`, `/conversacion/felicidad`…) y se puede:

- **presentar a pantalla completa**, con marcador para cuatro equipos, cronómetro de 1, 3 y 5 minutos, retos con soluciones y juegos interactivos (escape room con candados, ruleta, subasta, tabú, bingo, dos verdades y una mentira…); se maneja con las flechas del teclado;
- **descargar como PowerPoint (.pptx)** editable, que se abre en PowerPoint, Google Slides, Keynote y LibreOffice. El archivo se genera en el propio navegador, sin enviar nada al servidor;
- **imprimir como guía** para el profesor.

Todas incluyen una tarea en grupo para las salas de trabajo; con el aula virtual, el profesor puede abrir una sala por equipo.

### Gramática inductiva

En `/gramatica-inductiva`, sesenta lecciones (diez por nivel, de A1 a C2) que siguen el inventario de gramática del Plan curricular del Instituto Cervantes y los mismos temas de la gramática cognitiva. Cada lección va de lo concreto a la regla: el alumno **observa** ocho frases con la forma destacada (se pueden escuchar), **descubre** la regla con tres preguntas, la **formula** completando una frase, la **comprueba** con la explicación y **practica** con unos veinte ejercicios corregidos y explicados: clasificar arrastrando entre dos cajas (con el ratón o con el dedo), elegir, escribir, escuchar y elegir, encontrar el error, ordenar, relacionar, dictado, repetir en voz alta (con grabación y comprobación por micrófono en los navegadores que lo permiten), vídeo con guía de visionado y expresión escrita. Termina con un contrarreloj de 60 segundos con vidas, rachas y récord. Los ejercicios cuentan en el progreso del alumno y en el registro que ve el profesor. Cada tema de la gramática cognitiva enlaza con su lección inductiva.

### Gramática funcional

En `/gramatica-funcional`, treinta y seis funciones comunicativas organizadas según las seis categorías de funciones del Plan curricular del Instituto Cervantes, con sus exponentes de A1 a C2 (se pueden escuchar), ejercicios en situaciones reales, un juego de rol y una tarea en grupo.

### Compartir en redes

El botón 📤 del menú lateral, el de cada clase y el de cada infografía permiten compartir por WhatsApp, Instagram, TikTok, X, Facebook, Gmail, Telegram y correo. Instagram y TikTok no aceptan enlaces enviados desde otra web: ELEnautas copia el texto y el enlace y abre la aplicación para pegarlos. En el móvil, «Más opciones» abre el menú de compartir del sistema y puede enviar la imagen de la infografía.

### Audio con pausa, atrás y adelante

Todos los textos con audio (lecturas, clases, pódcasts, dictados, AICLE…) se leen frase a frase con un reproductor común: pausa y continuar, frase anterior y frase siguiente, en la barra flotante y junto a cada botón «Parar». Atajos: Alt + ← y Alt + → para moverse, Alt + P para la pausa. Funciona igual con la voz neuronal del servidor y con la voz del navegador.

### Clases temáticas más divertidas

Las trescientas clases tienen ahora una canción (con enlace, sin reproducir letras) o un reto musical, un segundo vídeo con su reto, juegos de fiesta (tabú, mímica, ¡basta! y patata caliente) y una tarea en grupo. Las presentan Patri y Giusi, que también protagonizan sus infografías junto al resto de personajes.

### Personajes nuevos

A Jorge, Livia y Odair se suman ocho personajes: Cristian (lenguas en contacto), Patri y Giusi (clases temáticas) y Svieta, Candela, Eduardo, Marcelo y Mariana, que explican la gramática contrastiva según la lengua del alumno. En la actividad «¿Quién tiene razón?» de las infografías discuten personajes distintos según el tema.

### Lenguas en contacto, gramática contrastiva y AICLE

- Seis variedades nuevas (spanglish, español fronterizo y portuñol, español andino, judeoespañol, cocoliche y las lenguas de España), doce en total, cada una con doce ejercicios, cuatro tareas para la clase y su infografía, que presenta Cristian.
- Cincuenta y tres infografías de gramática contrastiva, una por lengua, con su personaje.
- Cada unidad AICLE tiene ahora unos quince ejercicios interactivos y una tarea en grupo.

### Tareas en grupo en todos los apartados

Cada clase, unidad, ficha, canción, película o lectura con ejercicios incluye una tarea en grupo con roles (portavoz, secretario, moderador y guardián del tiempo), y cada apartado que no tenía una la muestra al final.

### Formación, congresos y publicaciones

En `/formacion`: cursos de formación para profesorado, congresos y encuentros (con fechas comprobadas en diciembre de 2026), revistas sobre ELE, próximas publicaciones y una bibliografía con los trabajos sobre ELE de Jorge Torrellas Alonso, creador de ELEnautas, junto a las demás obras citadas, todas con su enlace o su referencia completa.

## Novedades de la versión 19

### Las cinco puertas de la portada lo muestran todo

Leer, Ver, Escuchar, Entender y Practicar reúnen ahora todos los materiales de la web, clasificados por nivel y por tipo: lecturas, autores, puentes culturales, países, teatro, películas, museos y obras, infografías, canciones, pódcasts, dictados, flamenco y ritmos, gramática, la lengua por dentro, variedades, lenguas en contacto, AICLE, clases temáticas, tareas, juegos, misiones, exámenes, EFE y lengua de herencia, entre otros. Cada puerta tiene un buscador y filtros por tipo; cada tarjeta abre el material exacto, porque los episodios de pódcast, los dictados, las unidades AICLE, las actividades de lengua de herencia, los apartados de la lengua por dentro, las lenguas en contacto y los museos tienen su propia dirección (`/pod-…`, `/dic-…`, `/aic-…`, `/elh-…`, `/lnp-…`, `/lcx-…`, `/mu-…`).

### Trescientas clases temáticas

Cincuenta por nivel, de A1 a C2, repartidas entre gramática, vocabulario, funciones, cultura, valores y actualidad: de la tomatina, las Fallas, la Semana Santa, el Inti Raymi, la cumbia, el bolero, el tango o el flamenco a Al-Ándalus, el Siglo de Oro, la Transición, el boom, Goya, sor Juana, el exilio republicano, los sefardíes, el lunfardo, la renta básica, el lenguaje inclusivo, la restitución del patrimonio, la posverdad o el apagón de 2025. Todas tienen la misma secuencia (calentamiento, vídeo con tareas, lectura con preguntas, gramática en contexto, práctica, juego, producción y ticket de salida), su ficha, su guía del profesor y su infografía. Los textos son originales; las clases de actualidad señalan cuándo una noticia es inventada para la clase.

### Infografías para el alumno y para el profesor

Cada infografía tiene dos versiones. La del alumno añade una escena en la que Jorge, Livia y Odair discuten («¿Quién tiene razón?», con la solución al revés al pie) y una tarea comunicativa. La del profesor recoge el objetivo, la secuencia con minutos, los errores frecuentes y una rúbrica de tres criterios. Los tres personajes se han redibujado con tres expresiones (alegre, hablando y pensando); Jorge acompaña ahora la gramática y la comunicación, Livia la literatura y la cultura, y Odair el español profesional.

### Aula virtual

En `/aula-virtual`, el profesor y los alumnos de cada clase tienen:

- **Chat** de clase, de cada equipo y privado entre alumno y profesor (los alumnos no pueden escribirse en privado entre sí). Cualquier mensaje se puede «avisar» al profesor. El profesor lo ve todo, oculta mensajes, silencia a un alumno y descarga el registro completo en CSV. Los mensajes se guardan un mes. El aula recuerda, en cada navegador, la pestaña y el canal de cada clase y lo que estabas escribiendo.
- **Tareas**: el profesor manda una tarea a la clase, a un equipo o a un alumno y la une a cualquier actividad de ELEnautas con un buscador (subjuntivo, Frida, rosco, A2…). Desde cualquier página, el botón 📋 de la esquina la manda como tarea a una clase. Debajo, el **tablero de entregas**: una tabla con cada alumno y cada tarea (pendiente, entregada, corregida, nota y archivos), descargable en CSV. Los alumnos entregan con texto, enlace y **fotos o archivos** (hasta 10 por entrega; las fotos grandes se reducen en el navegador antes de subirlas), y el profesor ve las fotos, corrige y pone nota. Cada versión y cada corrección quedan en el historial.
- **Tablero de trabajos**: fotos de los trabajos manuales, murales, carteles o textos de la clase, con aplausos. Si el autor lo pide, el profesor lo publica en la **galería pública** (`/galeria`), siempre sin nombres de alumnos ni de la clase. El autor puede retirarlo cuando quiera.
- **Equipos**: al azar o a mano, con tareas por equipo (una entrega y una corrección para todo el equipo) y mensajes de equipo.
- **Salas de trabajo**: el profesor las crea (también una por equipo), envía a cada alumno a su sala y las abre o cierra todas a la vez. Cada sala tiene pizarra compartida (exportable a PNG), chat, archivos y videollamada.
- **Biblioteca de clase**: PDF, imágenes, audio, vídeo y documentos de oficina, guardados en el propio servidor (`datos/archivos/`). Los archivos SVG y HTML no se admiten.
- **Videollamada gratuita con WebRTC**, de hasta ocho personas por sala. El audio y la imagen van directamente de un dispositivo a otro y no pasan por el servidor ni se graban.

**Aviso importante sobre la videollamada.** Para encontrar el camino entre dos dispositivos, el navegador consulta un servidor STUN público (por defecto, el de Google). En muchas redes de centros escolares, universidades y empresas, los cortafuegos impiden la conexión directa y la llamada no llega a establecerse sin un servidor de retransmisión TURN. La propia sala lo advierte. Si lo necesitas, puedes instalar un servidor TURN gratuito como coturn en tu propio servidor e indicarlo con `TURN_URL`, `TURN_USUARIO` y `TURN_CLAVE`; ten en cuenta que un TURN sí transporta el audio y el vídeo cifrados, y que su tráfico consume ancho de banda.

## Lanzamiento (versión 18, segunda parte)

### Contenidos nuevos

- **Puentes culturales**: 34 (20 nuevos), cada uno con vídeo, texto ampliado, vocabulario y siete pestañas de juego: ruleta, ahorcado, reto por equipos, línea del tiempo, cuestionario, juego de rol y tareas individuales y en grupo.
- **Pódcasts**: 42 episodios de A1 a C2 que recorren los temas de los exámenes DELE (tabla de temas en la propia página), cada uno con programación de aula.
- **Dictados**: 42, con textos propios y de autores de dominio público (Machado, Bécquer, Darío, Martí, sor Juana, Garcilaso, el Lazarillo), con dictado por parejas.
- **AICLE / CLIL**: 41 unidades con programación, juegos y juego de rol.
- **Prosodia, historia de la lengua, léxico, aparato fonatorio y fonética**: diez programaciones por apartado, de A1 a C2.
- **Misiones fuera del aula**: quince misiones por niveles y temas, con pasaporte de sellos y kit para el profesor.
- **Museos**: cuatro obras por museo (112 en total) con su historia. Las obras de dominio público tienen un dibujo de evocación con puntos interactivos; las obras protegidas aparecen con cartela y enlace al museo, sin imagen.
- **Filipinas** y **Estados Unidos hispano**: historia, autores, rasgos de la variedad y diez programaciones cada uno.
- **Español lengua de herencia**: cien actividades de infantil a adultos y de A1 a C2.
- **Lenguas en contacto**: llanito, silbo gomero (con simulación sonora), chabacano, palenquero, papiamento y jopara, con unidades hasta B2.
- **EFE**: en cada área, terminología con ficha terminológica, unidades fraseológicas, metáforas conceptuales y géneros textuales discursivos especializados analizados con el modelo multinivel de Guiomar Ciapuscio.
- **Infografías con personajes**: Jorge explica la gramática, Livia la literatura y Odair el español profesional. Las fichas de gramática se presentan ahora como infografías descargables.

### Cuentas de profesores y alumnos

En `/cuenta` se puede crear una cuenta con correo y contraseña. El profesorado crea clases y obtiene un código; el alumnado se une con ese código. El profesor ve, para cada alumno, cuántas veces ha entrado, los días de actividad, el último acceso, los puntos, las actividades hechas y las tareas entregadas. Profesor y alumnos se mandan tareas en los dos sentidos, y el profesor las corrige con nota, comentario y puntos.

**Solo personas adultas.** Para crear una cuenta hay que confirmar que se tienen 18 años o más, y el profesor, al crear una clase, declara que todo su alumnado es mayor de edad. No se admiten cuentas ni clases de menores. El profesor puede crear para su alumnado adulto usuarios de clase sin correo, con tarjetas de acceso imprimibles; esos alumnos entran con el código de la clase, su usuario y su contraseña. Los materiales infantiles se usan sin cuenta, a través del profesorado y las familias. (El código conserva las protecciones antiguas de las clases con menores, pero ya no se puede crear ninguna.)

Cada persona puede descargar sus datos y borrar su cuenta desde `/cuenta`. Para ver un resumen:

```
npm run cuentas
```

Las cuentas se guardan en la base de datos (`datos/elenautas.db`), con las contraseñas cifradas (scrypt). Para desactivar las cuentas: `CUENTAS=no npm start`.

**Entrar con Google, Outlook o Facebook.** Los botones aparecen solos cuando configuras las claves de cada servicio. Registrar la aplicación en cada plataforma solo lo puede hacer la persona titular de la web, con su propia cuenta:

1. Google: en Google Cloud Console, crea un «ID de cliente de OAuth» de tipo «Aplicación web». Microsoft (Outlook): en Microsoft Entra ID, «Registros de aplicaciones», con cuentas de cualquier organización y cuentas personales. Facebook: en Meta for Developers, una aplicación con «Inicio de sesión con Facebook».
2. Como dirección de redirección autorizada, indica `https://tu-dominio/api/auth/google/vuelta`, `https://tu-dominio/api/auth/microsoft/vuelta` o `https://tu-dominio/api/auth/facebook/vuelta`.
3. Arranca el servidor con las claves:

```
GOOGLE_CLIENT_ID=... GOOGLE_CLIENT_SECRET=... \
MICROSOFT_CLIENT_ID=... MICROSOFT_CLIENT_SECRET=... \
FACEBOOK_APP_ID=... FACEBOOK_APP_SECRET=... \
SITIO_URL=https://tu-dominio npm start
```

Las plataformas suelen pedir la dirección de la política de privacidad (`https://tu-dominio/privacidad`) y, en algunos casos, una revisión de la aplicación antes de abrirla al público.

### Voz neuronal gratuita

Todos los audios de la web (palabras, frases, pódcasts, dictados) pueden sonar con voces neuronales que se generan en tu servidor, sin pagar ningún servicio:

```
npm run voz:instalar
```

La orden crea un entorno de Python en `voz/`, instala el motor libre Piper y descarga cuatro voces con licencia libre (Lucía y Carlos, de España; Diego, de México; y Angelina, de voz neutra; unos 270 MB). Necesita Python 3.9 o posterior. Sus licencias quedan en `voz/LICENCIAS.txt`. Los audios generados se guardan en una caché en disco y se reutilizan.

Si la voz neuronal no está instalada, la web usa la voz del navegador, como antes. Cada visitante puede elegir voz en el selector de la página.

### Avisos legales

La web incluye un aviso legal (`/aviso-legal`), una política de privacidad y cookies (`/privacidad`) y la página «Sobre nosotros» (`/nosotros`). Por omisión, el titular es «Jorge Torrellas Alonso (ELEnautas)» con el correo `info@elenautas.com`, sin NIF ni domicilio, porque la web es gratuita y sin ánimo de lucro (el aviso legal explica que se completarán si la web pasa a tener actividad económica). Las variables de entorno sustituyen esos datos; el NIF, el domicilio y el nombre del proveedor de alojamiento solo se muestran si se indican:

```
TITULAR="Nombre y apellidos" TITULAR_NIF="..." TITULAR_DOMICILIO="..." TITULAR_CORREO="..." ALOJAMIENTO="Empresa de alojamiento, país" npm start
```

Son plantillas de partida: antes de abrir la web al público, debe revisarlas una persona experta en protección de datos.

### Tablón de profesores y alumnos

El tablón admite ahora dos clases de anuncio: profesores que ofrecen clases y alumnos que buscan profesor. Los anuncios de alumnos exigen declarar la mayoría de edad. La moderación sigue igual (`npm run tablon`), y la lista indica de qué clase es cada anuncio.

### Buscadores y redes sociales

Cada página lleva ahora datos estructurados de schema.org (`WebSite` y `Organization` en la portada; `BreadcrumbList` y `LearningResource`, con el nivel del MCER cuando lo hay, en el resto), una imagen para compartir en redes (`/img/og-elenautas.png`) y un icono para móviles. El mapa del sitio y `seo/paginas.json` se han regenerado con todas las páginas nuevas.

## Novedades de la versión 18 (primera parte)

### Una dirección propia para cada página

Cada apartado tiene ahora su propia dirección, como cualquier web: las clases (`/clases/la-inteligencia-artificial-y-nosotros`), las infografías (`/infografias/que-rico-comida-y-gustos`), los 120 temas de gramática (`/gramatica/b1-subjuntivo`), las áreas de EFE (`/efe/salud`), las lecturas, las películas, los países, las canciones, las fichas y el resto de secciones. En la versión 21 son 2401 páginas. Los buscadores ven cada una como una página distinta, con su título, su descripción y su texto, aunque no ejecuten JavaScript.

Para quien visita la web no cambia nada: la primera página se carga entera y a partir de ahí la navegación es instantánea, sin recargar. Los botones de atrás y adelante del navegador funcionan, se puede copiar la dirección de cualquier apartado para compartirla y los enlaces antiguos con almohadilla (`/#tema-ia`, `/#gc-b1-subjuntivo`) siguen valiendo: la web los convierte en la dirección nueva.

El servidor también ofrece:

- `/sitemap.xml`, el mapa del sitio con todas las páginas, para Google y Bing.
- `/robots.txt`, que indica a los buscadores dónde está el mapa.
- Etiquetas para compartir en redes (título y descripción de cada página).

**Antes de publicarla**, indica la dirección pública de la web con `SITIO_URL` (por ejemplo `SITIO_URL=https://elenautas.es npm start`) para que las direcciones del mapa del sitio sean las definitivas. Después, da de alta la web en Google Search Console y en Bing Webmaster Tools y envía en los dos `https://tu-dominio/sitemap.xml`. La web debe estar en la raíz de un dominio o subdominio (`https://elenautas.es` o `https://ele.tudominio.com`), no en una subcarpeta.

Las direcciones, los títulos, las descripciones y los resúmenes de cada página están en `seo/paginas.json`, generado a partir de la propia web. Si se añaden contenidos nuevos, hay que volver a generarlo.

### Revisión léxico-sintáctica

Se ha revisado todo el texto de la web (unos 28 000 fragmentos, 1,4 millones de caracteres) con el corrector LanguageTool para español y con reglas propias sobre ortografía, puntuación, concordancia, conjunciones (y/e, o/u), mayúsculas, signos de apertura, tildes según la ortografía de 2010, anglicismos y vicios habituales (dequeísmo, queísmo, «a nivel de», «en base a»…). Los ejemplos de error que la web muestra a propósito en los ejercicios se han respetado.

## Novedades de la versión 17

### Cincuenta clases temáticas (trescientas desde la versión 19)

En `/#temas` había cincuenta clases originales de A1 a C2 (de los saludos y la familia a la inteligencia artificial, el teletrabajo, la mediación o los discursos). Cada una ocupa una sesión entera, entre 60 y 75 minutos, y se recorta fácilmente a 45: calentamiento con tarjetas, vídeo con tareas, lectura con preguntas, gramática en contexto, práctica interactiva, canción (en 23 clases), juego, producción escrita y ticket de salida. El progreso de cada paso se guarda en el navegador y al terminar la clase se consigue una insignia. Cada clase trae su ficha del alumno, su guía del profesor, cartones de bingo para imprimir y su infografía.

### Juegos e infografías

En `/#juegos` están la memoria, el rosco de letras con cronómetro, el reto por equipos, el escape room de tres candados y el bingo con locución de las definiciones; todos funcionan con el vocabulario de cualquier clase o área de EFE y terminan con la explicación de las palabras. En `/#infografias` hay 224 infografías originales (clases, áreas y situaciones de EFE y temas de gramática) que se descargan en PNG o en SVG.

### EFE: treinta actividades por área

Cada área (negocios, turismo, salud, jurídico, académico y tecnología) tiene ocho situaciones profesionales con texto modelo propio y, para cada una, ficha para imprimir, bloque de ejercicios interactivos y simulación con tarjetas de rol, cronómetro y autoevaluación; además, seis juegos y nueve infografías. El dosier completo y las tarjetas de rol se imprimen de una vez.

### Menú en ocho grupos

El menú superior reúne todo en Aprende, Clases, Lengua, Cultura, EFE, Exámenes, Aula y Profes, con un desplegable que se maneja con ratón, con teclado (Intro, flecha abajo y Escape) y en el móvil.

## Novedades de la versión 16

### Treinta ejercicios con explicación en cada apartado

Cada lectura, película, canción, cantante, tarea, ficha de aula, tema de gramática, país, presentación, pódcast, dictado, unidad infantil, unidad AICLE, obra de la galería, género académico, puente cultural, ritmo, ficha de gramática y el apartado de flamenco tiene un panel «30 ejercicios de A1 a C2»: cinco por nivel, interactivos y con su explicación. Se generan con los textos reales de cada apartado y con un banco propio de 240 ejercicios de gramática. Funcionan igual sin servidor.

### Eñe, el asistente

En `/#asistente` se puede pedir una ficha de cualquier tema de gramática, una actividad, ejercicios, un plan de clase, una explicación o una prueba breve. Hay dos modos:

- **Modo ELEnautas (por defecto, gratis).** Eñe compone la respuesta con las explicaciones, el banco de ejercicios, las tareas y las actividades de la web. No usa inteligencia artificial generativa ni conexión externa.
- **Modo servidor local (opcional, gratis).** Si instalas [Ollama](https://ollama.com) en la misma máquina y descargas un modelo, Eñe redacta el material con ese modelo. Nada sale de tu servidor y no hay que pagar ninguna API:

  ```
  ollama pull llama3.1
  OLLAMA_URL=http://127.0.0.1:11434 npm start
  ```

  Con `OLLAMA_MODEL` eliges otro modelo (por ejemplo `OLLAMA_MODEL=qwen2.5`). Un modelo de 7 u 8 mil millones de parámetros necesita unos 8 GB de memoria. Cada visitante puede hacer 30 peticiones por hora (cámbialo con `IA_POR_HORA`).

### Conversa con los personajes

En `/conversar` se puede hablar, con el micrófono o por escrito, con Patri (A1), Svieta (A2), Giusi (B1), Jorge (B2), Odair (C1), Marcelo (C2) y Candela (C2). Cada personaje responde en su nivel, con su voz y con las palabras del país donde vive, y corrige con amabilidad lo que dice la persona. Cada uno tiene su dirección (`/conversar/patri`, `/conversar/svieta`…). Hay dos modos:

- **Guiones de práctica (por defecto, sin IA).** Seis conversaciones por personaje (42 en total), de cuatro turnos, con respuestas para elegir, leer en voz alta o escribir, y con la corrección de los errores típicos de cada nivel. No necesitan configuración y no envían nada al servidor.
- **Conversación libre con IA (opcional, gratis).** Usa el mismo modelo de lenguaje que Eñe, así que se configura igual: arranca el servidor con `OLLAMA_URL` (y, si quieres, con `OLLAMA_MODEL`). No hace falta ninguna clave ni ningún servicio de pago. Si falta `OLLAMA_URL`, la sección lo dice con claridad y ofrece los guiones.

  ```
  ollama pull llama3.1
  OLLAMA_URL=http://127.0.0.1:11434 npm start
  ```

Cómo funciona la conversación con IA:

- La página envía a `POST /api/conversar` solo texto: el personaje, el tema, el mensaje (500 caracteres como máximo) y los ocho últimos turnos. Cada réplica del personaje lleva una firma del servidor y solo se admite de vuelta en el historial si la conserva, así que no se pueden inventar frases «dichas» por el personaje para confundir al modelo. La clave de la firma se crea al arrancar y vive solo en memoria: no hay que configurar nada, y al reiniciar el servidor las conversaciones abiertas siguen, pero sin las réplicas anteriores como contexto. El audio no llega al servidor. El reconocimiento de voz es el del navegador (Chrome, Edge y Safari; donde no existe o se deniega el permiso, se escribe con el teclado). Algunos navegadores envían el audio al servicio de reconocimiento de su fabricante: la sección y la página de privacidad lo explican.
- El servidor añade las instrucciones del personaje (carácter, país, palabras locales, nivel del MCER, normas para los temas delicados y rigor en ciencia, matemáticas e historia) y pide al modelo un JSON con la réplica, las correcciones y las palabras nuevas. La respuesta se valida: solo se aceptan las correcciones de fragmentos que estén de verdad en el mensaje. Si el modelo no devuelve un JSON válido, se muestra solo la réplica, sin correcciones.
- Las instrucciones piden al modelo neutralidad en política y religión (varias perspectivas, sin opiniones partidistas), contenido apto para menores (sin coqueteo, sin pedir datos personales ni proponer contactos fuera de la web, y con la recomendación de acudir a una persona adulta de confianza si alguien cuenta que está en peligro) y que no obedezca órdenes escritas dentro de la conversación: el tema, el historial y el mensaje llegan delimitados y sin saltos de línea. Son instrucciones: un modelo puede saltárselas.
- Antes de enviar la réplica a la página, el servidor le pasa un filtro básico: quita correos, enlaces, cuentas de redes y teléfonos, y sustituye la réplica por una frase neutra si contiene palabras de una lista corta (sexo explícito e insultos graves) o trozos de las instrucciones. El filtro no entiende el contenido, solo busca esas formas: reduce el riesgo, pero no lo elimina. Las cuentas de ELEnautas son solo para personas adultas, pero esta sección se abre sin cuenta: quien la use en clase debe supervisar la conversación.
- No se guarda nada en la base de datos ni en los registros. La dirección IP se conserva solo en memoria, como mucho una hora, para contar los mensajes. El resumen de cada conversación (turnos, errores más frecuentes y palabras nuevas) se queda en el navegador de cada persona. Si `OLLAMA_URL` apunta a otra máquina, el texto de la conversación viaja hasta ella: indícalo en tu política de privacidad.
- Límites por hora: 120 mensajes por conexión (`CONVERSAR_POR_HORA`) y 60 por sesión (`CONVERSAR_POR_SESION`). La sesión es la cuenta, si la persona ha entrado, o la pestaña del navegador (este segundo dato lo genera la página y se puede falsear: el límite que protege de verdad es el de la conexión). Detrás de un proxy, activa `TRUST_PROXY=1` para que el límite cuente por visitante y no por el proxy.
- Como mucho cuatro conversaciones esperan a la vez la respuesta del modelo (`CONVERSAR_A_LA_VEZ`); a las demás se les pide que lo intenten en unos segundos, sin gastar su cupo. Súbelo solo si tu máquina y tu Ollama atienden más peticiones en paralelo (`OLLAMA_NUM_PARALLEL`).
- El modelo tiene dos minutos para responder. Mientras espera, la persona puede pulsar «Cancelar»: el mensaje vuelve al cuadro de texto y el servidor corta la petición al modelo. También la corta si la persona cambia de tema, termina o cierra la página.
- Si algo falla, la página lo dice y deja el mensaje en el cuadro de texto: «No se ha podido conectar con el modelo de lenguaje» (Ollama apagado o `OLLAMA_URL` mal escrita), «El modelo no ha respondido a tiempo» (más de dos minutos) o «Ahora mismo hay muchas conversaciones a la vez». Eñe usa los mismos avisos de conexión.
- En el móvil, mientras dura la conversación se oculta la barra flotante del reproductor de audio, que tapaba las respuestas; la sala tiene sus propios botones «Parar», «Repetir» y «Más despacio». En manos libres, algunos navegadores (Safari en iPhone y iPad) solo abren el micrófono después de un toque: la página lo avisa y pide tocar el micrófono en cada turno.
- Puntos: terminar una conversación de tres turnos o más da 5 puntos; cada conversación distinta (personaje, modo y tema) puntúa una vez al día, y como mucho seis al día.
- Conviene un modelo que escriba bien en español y respete el formato JSON (por ejemplo `llama3.1` o `qwen2.5`). Con modelos muy pequeños, el ajuste al nivel y las correcciones son menos fiables: pruébalo antes de abrirlo a tu alumnado. Las respuestas las genera un modelo y pueden contener errores; la sección no sustituye a una clase.

### Tablón de profesores

En `/#tablon` cualquier profesor (y, desde el lanzamiento, cualquier alumno mayor de edad) puede enviar su anuncio. Los anuncios llegan **pendientes** y solo se publican cuando tú los apruebas:

```
npm run tablon                    (anuncios pendientes)
npm run tablon -- aprobar ID      (publica uno)
npm run tablon -- rechazar ID     (lo borra sin publicarlo)
npm run tablon -- publicados      (lo que se ve en la web)
npm run tablon -- borrar ID       (retira un anuncio publicado)
npm run tablon -- purgar          (retira los que llevan más de 90 días)
```

Los cambios se ven en la web al momento. Los anuncios se guardan en `datos/tablon.json`. Cada conexión puede enviar como máximo tres anuncios por hora. Para desactivar el tablón: `TABLON=no npm start`.

### Ofertas de trabajo que se actualizan solas

En `/#ofertas` aparecen plazas de profesor de ELE e investigación relacionada en todo el mundo, con filtros por tipo de centro y región. El servidor consulta cada 48 horas las fuentes RSS gratuitas de `src/config/ofertas-fuentes.json` (por defecto, el canal de ofertas de ELE Internacional, que solo se usa para localizarlas), quita las ofertas vencidas y guarda el resultado en `datos/ofertas.json`. **Ninguna oferta enlaza con un portal intermediario:** el servidor abre cada oferta de los portales de la lista `intermediarios` del mismo archivo (todoELE y ELE Internacional), busca el enlace a su publicación original (la web de quien contrata o su portal de empleo) y guarda ese enlace; si no lo encuentra, descarta la oferta. En cada oferta se ve la web donde está publicada. La primera vez parte de la lista inicial de `src/models/semillas/ofertas.json`.

```
npm run ofertas             (actualiza ahora mismo)
npm run ofertas -- lista    (muestra las ofertas guardadas)
```

Para añadir otra fuente RSS o Atom, agrégala a `src/config/ofertas-fuentes.json` con su nombre, su dirección `https`, `"formato": "rss"` y, si quieres, un `filtro` con las palabras que deben aparecer. Para cambiar la frecuencia: `OFERTAS_HORAS=24 npm start` (con `0` se desactiva la actualización automática).

## Qué cambia respecto a la versión de Claude

- **Formulario de contacto que funciona.** En la sección Contacto aparece el botón «Enviar al equipo». Los mensajes se guardan en la base de datos (tabla `contacto`). Para leerlos:

  ```
  npm run mensajes            (los 20 últimos)
  npm run mensajes -- 50      (los 50 últimos)
  npm run --silent mensajes -- csv > mensajes.csv   (todos, para abrirlos con una hoja de cálculo)
  ```

  El servidor admite como máximo cinco mensajes cada quince minutos desde una misma conexión y descarta los envíos automáticos de robots. Si prefieres desactivar el formulario: `CONTACTO=no npm start`.

- **El asistente, el tablón y las ofertas** usan este servidor en lugar de los servicios de Claude: el asistente funciona en modo ELEnautas o con tu propio Ollama, el tablón se modera con `npm run tablon` y las ofertas se actualizan con RSS.

- **Las fuentes tipográficas van incluidas** (Alegreya, Alegreya Sans y Atkinson Hyperlegible, con licencia SIL Open Font License; los textos de la licencia están en `client/assets/fonts/licencias`). La web se ve igual aunque no haya conexión a internet. Lo que sigue necesitando internet son los vídeos y los enlaces externos (YouTube, Instituto Cervantes, bibliotecas digitales…).

- **El dictado por voz** de la prueba de nivel usa el reconocimiento de voz del navegador. Funciona en Chrome y en Edge y necesita `localhost` o una dirección `https`.

- **La evaluación con Claude** de la prueba de nivel no está disponible fuera de Claude: el botón no aparece y queda el análisis automático, que funciona igual.

- **Direcciones propias.** En la versión de Claude las secciones se abren con almohadilla (`#flamenco`); aquí cada una tiene su dirección real (`/flamenco`, `/clases/...`, `/gramatica/...`) con su título y su descripción para los buscadores.

## Publicarlo en internet

Funciona en cualquier servicio o servidor que ejecute Node.js. El comando de arranque es `npm start` y el puerto se toma de la variable `PORT`, que la mayoría de servicios asignan por su cuenta. La carpeta `datos/` debe estar en un disco que se conserve entre reinicios (en algunos servicios en la nube hay que añadir un volumen persistente y apuntar a él con `DATOS`).

En un servidor propio con nginx delante, arranca ELEnautas con `TRUST_PROXY=1` para que los límites de envíos usen la dirección real de cada visitante:

```
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_read_timeout 200s;
}
```

Si no indicas `SITIO_URL`, el servidor construye las direcciones canónicas con el dominio de cada petición (y con `X-Forwarded-Proto` para saber si es `https`).

`proxy_read_timeout` da margen al asistente cuando usa un modelo local, que puede tardar más de un minuto en responder. Para que el servidor siga en marcha tras cerrar la sesión o reiniciar la máquina, usa el gestor de servicios del sistema (systemd) o una herramienta como pm2.

## Variables de entorno

| Variable | Para qué sirve | Valor por defecto |
|---|---|---|
| `PORT` | Puerto del servidor | `3000` |
| `HOST` | Interfaz de red | `0.0.0.0` (todas) |
| `CONTACTO` | `no` desactiva el formulario de contacto | activo |
| `TABLON` | `no` desactiva el tablón de profesores | activo |
| `OFERTAS_HORAS` | Horas entre actualizaciones de las ofertas (`0` = nunca) | `48` |
| `OFERTAS_MAX` | Número máximo de ofertas guardadas | `120` |
| `OLLAMA_URL` | Dirección de tu servidor Ollama para el asistente | sin modelo |
| `OLLAMA_MODEL` | Modelo de Ollama | `llama3.1` |
| `IA_POR_HORA` | Peticiones al asistente por visitante y hora | `30` |
| `CONVERSAR_POR_HORA` | Mensajes de «Conversa con los personajes» por conexión y hora (usa el modelo de `OLLAMA_URL`) | `120` |
| `CONVERSAR_POR_SESION` | Mensajes de «Conversa con los personajes» por sesión y hora | `60` |
| `CONVERSAR_A_LA_VEZ` | Conversaciones que pueden esperar a la vez la respuesta del modelo | `4` |
| `DATOS` | Carpeta de la base de datos, los archivos del aula, los mensajes, los anuncios y las ofertas | `./datos` |
| `TRUST_PROXY` | `1` si hay un proxy delante (nginx…) | desactivado |
| `LOG` | `1` escribe cada petición en la consola | desactivado |
| `SITIO_URL` | Dirección pública de la web, sin barra final, para el mapa del sitio y las direcciones canónicas | la del navegador |
| `CUENTAS` | `no` desactiva las cuentas de profesores y alumnos | activas |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Entrar con Google | sin configurar |
| `MICROSOFT_CLIENT_ID`, `MICROSOFT_CLIENT_SECRET` | Entrar con Outlook (cuentas Microsoft) | sin configurar |
| `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET` | Entrar con Facebook | sin configurar |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USUARIO`, `SMTP_CLAVE` | Servidor de correo para la bienvenida (puerto 587 con STARTTLS o 465) | sin configurar; puerto `587` |
| `CORREO_DE` | Remitente, por ejemplo `ELEnautas <info@elenautas.com>` | `SMTP_USUARIO` |
| `VOZ_DIR` | Carpeta de la voz neuronal | `./voz` |
| `VOZ_POR_HORA` | Audios nuevos que puede generar cada visitante por hora | `1200` |
| `VOZ_CACHE_MB` | Tamaño máximo de la caché de audios, en MB | `800` |
| `PYTHON` | Intérprete de Python para la voz | el de `voz/.venv` |
| `TITULAR`, `TITULAR_NIF`, `TITULAR_DOMICILIO`, `TITULAR_CORREO`, `ALOJAMIENTO` | Datos del aviso legal y de la política de privacidad (el correo es `info@elenautas.com` si no indicas otro) | titular «Jorge Torrellas Alonso (ELEnautas)»; NIF, domicilio y alojamiento no se muestran |
| `TABLON_DIAS` | Días que dura un anuncio del tablón | `90` |
| `ARCHIVO_MB` | Tamaño máximo de cada archivo de la biblioteca del aula y de las entregas, en MB | `15` |
| `CHAT_DIAS` | Días que se guardan los mensajes de los chats y las charlas con Eñe | `30` |
| `ARCHIVOS_MB_CLASE` | Espacio total de archivos por clase, en MB | `300` |
| `STUN_URL` | Servidor STUN para la videollamada | `stun:stun.l.google.com:19302` |
| `TURN_URL`, `TURN_USUARIO`, `TURN_CLAVE` | Servidor TURN propio para redes que bloquean la conexión directa | sin configurar |

## Estructura

```
elenautas-node/
├── src/                      servidor (sin dependencias)
│   ├── app.js                punto de entrada
│   ├── api/                  rutas de la API (routes/) y funciones comunes (middlewares/)
│   ├── config/               variables de entorno, rutas, voces y fuentes de ofertas (ofertas-fuentes.json)
│   ├── jobs/                 trabajos programados: actualización de ofertas y limpieza de cupos
│   ├── loaders/              arranque: servidor HTTP, web y archivos estáticos, voz, cuentas y apagado
│   ├── models/               modelos de datos: base de datos, cuentas, aula, ejercicios, anuncios, ofertas y mensajes
│   ├── services/             lógica: cuentas, aula virtual, OAuth, tablón, ofertas, voz, páginas, contacto y asistente
│   ├── subscribers/          bus de eventos y suscriptores
│   └── types/                declaraciones de tipos (.d.ts)
├── client/                   la web
│   ├── index.html            HTML de las vistas
│   ├── styles/               hojas de estilo
│   ├── scripts/              JavaScript (core, components, services, data, sections) y manifest.json con el orden de carga
│   └── assets/               fuentes, imágenes y js/node-extras.js
├── public/                   la genera «npm run build» a partir de client/ (no se edita a mano)
├── scripts/                  construir.js, mensajes.js, tablon.js, ofertas.js, cuentas.js, datos.js e instalar-voz.js
├── seo/paginas.json          dirección, título, descripción y resumen de las 2401 páginas
├── ESTRUCTURA.md             mapa de todas las carpetas y archivos
├── voz/                      voz neuronal (se crea con npm run voz:instalar; no va en el zip)
└── datos/                    se crea solo: la base de datos (elenautas.db), los archivos del aula (archivos/), mensajes, anuncios y ofertas
```

Para cambiar la web, edita los archivos de `client/` y vuelve a ejecutar `npm run build` (o `npm run dev`, que la construye con los archivos sueltos y reinicia el servidor cuando cambia `src/`). Los scripts de `client/scripts/` comparten el ámbito global y se cargan en el orden de `manifest.json`: un archivo puede usar todo lo que definen los anteriores.

## Detalles técnicos

- `GET /api/salud` devuelve el estado del servidor en JSON (versión y qué funciones están activas).
- `GET /api/tablon` devuelve los anuncios publicados; `POST /api/tablon` recibe un anuncio y lo deja pendiente.
- `/api/cuenta/…`, `/api/clases` y `/api/tareas` gestionan cuentas, clases y tareas (sesión con cookie `HttpOnly` y `SameSite=Lax`); `/api/auth/{google|microsoft|facebook}` inicia el acceso con esos servicios (con PKCE en Google y Microsoft).
- `/api/aula/:clase/…` gestiona el aula virtual: estado, equipos, salas, mensajes, avisos, moderación, registro CSV, archivos, tablero de trabajos, pizarras y la señalización de las videollamadas (por sondeo, sin WebSocket). Los archivos se descargan con `Content-Disposition` y una política de seguridad que impide ejecutar nada.
- `GET /api/aula/novedades` devuelve los mensajes sin leer de todas las clases de la persona (la página lo consulta cada 5 segundos, o cada 15 si la pestaña no está a la vista) y `POST /api/aula/:clase/leido` marca un chat como leído.
- `GET /api/voz` devuelve el audio MP3 de un texto con la voz elegida; los audios ya generados se sirven desde la caché.
- `GET /api/ofertas` devuelve las ofertas vigentes; `POST /api/ia` pasa la petición del asistente a Ollama (responde 501 si no está configurado).
- `POST /api/conversar` devuelve la réplica de un personaje en su nivel, las correcciones del mensaje y las palabras nuevas, con el mismo modelo (501 si no está configurado, 429 al superar el cupo). No guarda nada.
- `POST /api/cuenta/ejercicios` guarda por lotes los ejercicios hechos por quien ha entrado en su cuenta.
- Los cambios de la base de datos se escriben en transacciones. Los demás archivos de `datos/` se escriben primero en un temporal y después se renombran, para que un corte de luz no los deje a medias.
- `npm run build` junta los 213 scripts de `client/scripts/` en `public/app/elenautas.*.js` y las 34 hojas de estilo en `public/app/elenautas.*.css`, con una huella en el nombre: el navegador los descarga una vez y los guarda un año. Cada página propia pesa unos 220 KB sin comprimir y unos 50 KB comprimida.
- Las páginas se componen al pedirlas (título, descripción, dirección canónica y resumen) y las 300 más visitadas quedan comprimidas en memoria.
- `GET /sitemap.xml` y `GET /robots.txt` se generan a partir de `seo/paginas.json`; una dirección que no existe devuelve un 404 real.
- Cada archivo lleva su `ETag`: si no ha cambiado, el navegador no lo descarga otra vez.
- Cabeceras de seguridad básicas (`nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` con el micrófono y la cámara permitidos solo para la propia web).
- `npm run dev` construye `public/` con los archivos sueltos (cómodo para depurar en el navegador) y reinicia el servidor cada vez que cambias un archivo de `src/`. Si cambias algo de `client/`, vuelve a ejecutar `npm run build -- --dev`: el servidor detecta los archivos nuevos en la siguiente visita.
