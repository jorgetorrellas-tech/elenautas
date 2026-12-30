# Estructura del proyecto ELEnautas

El proyecto tiene dos partes: el **servidor** (`src/`, con la estructura de carpetas habitual en Node.js) y la **web** (`client/`: lo que antes estaba todo dentro de `index.html`). `npm run build` junta la web en `public/`, que es lo que sirve el servidor.

```
elenautas/
├── src/                      servidor
│   ├── app.js                punto de entrada
│   ├── api/                  rutas de la API: controladores (routes/) y funciones comunes (middlewares/)
│   ├── config/               variables de entorno, rutas, voces y fuentes de ofertas
│   ├── jobs/                 trabajos programados (ofertas de trabajo, limpieza de cupos)
│   ├── loaders/              arranque dividido en módulos (servidor HTTP, web, estáticos, voz, cuentas, apagado)
│   ├── models/               modelos de datos: colecciones, constantes y validación
│   ├── services/             lógica de negocio (cuentas, aula, tablón, ofertas, voz, páginas, contacto, asistente)
│   ├── subscribers/          bus de eventos y suscriptores (tareas asíncronas)
│   └── types/                declaraciones de tipos (.d.ts)
├── client/                   la web
│   ├── index.html            solo el HTML de las vistas
│   ├── styles/               hojas de estilo (y tema/, el tema folclórico por versiones)
│   ├── scripts/              JavaScript, en el orden de manifest.json
│   │   ├── core/             utilidades, estado, navegación, enrutador y arranque
│   │   ├── components/       piezas reutilizables: ejercicios, juegos, crucigramas, infografías, personajes…
│   │   ├── services/         voz y conexión con el servidor (cuentas, aula virtual)
│   │   ├── data/             contenidos: lecturas, gramática, clases, museos, países…
│   │   └── sections/         la lógica y las pantallas de cada apartado
│   └── assets/               fuentes, imágenes y node-extras.js (se copian tal cual a public/)
├── public/                   generada por «npm run build» (no se edita a mano)
├── scripts/                  órdenes de npm: construir, mensajes, tablón, ofertas, cuentas, base de datos (datos), probar el correo, instalar la voz
├── seo/paginas.json          títulos, descripciones y resúmenes de las páginas para los buscadores
├── voz/                      modelos de la voz neuronal (npm run voz:instalar)
└── datos/                    base de datos (elenautas.db) y demás datos del servidor (se crea solo)
```

## Servidor (`src/`)

| Archivo | Qué hace |
|---|---|
| `app.js` | Punto de entrada: llama a los loaders |

### api/

| Archivo | Qué hace |
|---|---|
| `api/index.js` | API de ELEnautas: tabla de rutas → controladores (carpeta routes). |

### api/routes/ (controladores)

| Archivo | Qué hace |
|---|---|
| `api/routes/aula.js` | /api/aula/:clase[/sección[/id[/acción]]] · aula virtual: estado, equipos, salas, mensajes, avisos, |
| `api/routes/auth.js` | /api/auth/(google\|facebook\|microsoft)[/vuelta] · entrar con Google, Facebook u Outlook (OAuth 2.0) |
| `api/routes/clases.js` | /api/clases… · clases del profesorado: crear, ver, alumnos, quitar, nueva contraseña y borrar |
| `api/routes/contacto.js` | POST /api/contacto · formulario «Enviar al equipo» |
| `api/routes/conversar.js` | POST /api/conversar · «Conversa con los personajes»: réplica del personaje en su nivel y correcciones (mismo origen, cupo por conexión y por sesión; no guarda nada) |
| `api/routes/cuenta.js` | /api/cuenta… · registro, entrada, salida, datos, perfil, contraseña, progreso, ejercicios, unirse a una clase y baja |
| `api/routes/ia.js` | POST /api/ia · petición al modelo propio del asistente Eñe (si OLLAMA_URL está configurada) |
| `api/routes/ofertas.js` | GET /api/ofertas · ofertas de trabajo vigentes |
| `api/routes/salud.js` | GET /api/salud · estado del servidor y funciones activas (la página lo consulta al cargar) |
| `api/routes/tablon.js` | /api/tablon · GET: anuncios publicados · POST: propuesta de anuncio (queda pendiente de aprobación) |
| `api/routes/tareas.js` | /api/tareas… · tareas en los dos sentidos: el profesor las envía, el alumno las entrega y el profesor las revisa |
| `api/routes/voz.js` | GET /api/voz?v=voz&r=velocidad&t=texto · audio de la voz neuronal (se guarda en caché) |

### api/middlewares/

| Archivo | Qué hace |
|---|---|
| `api/middlewares/cupos.js` | Límites de peticiones por conexión: el formulario de contacto (5 mensajes cada 15 minutos) |
| `api/middlewares/red.js` | Dirección IP y dirección pública de cada petición (respetando el proxy si TRUST_PROXY=1) |
| `api/middlewares/respuestas.js` | Respuestas comunes de la API y de la web |
| `api/middlewares/seguridad.js` | Cabeceras de seguridad, comprobación del origen y lectura segura del cuerpo de las peticiones |
| `api/middlewares/sesion.js` | Sesión de la cuenta en una cookie HttpOnly (elenautas_s) |

### config/

| Archivo | Qué hace |
|---|---|
| `config/index.js` | Configuración de ELEnautas: variables de entorno y rutas de las carpetas. |
| `config/voces.js` | Voces neuronales de ELEnautas (Piper): clave pública → modelo, hablante, nombre, zona y género. |

### jobs/

| Archivo | Qué hace |
|---|---|
| `jobs/index.js` | Trabajos programados de ELEnautas (sin dependencias: temporizadores de Node). |
| `jobs/limpiar-cupos.js` | Cada 15 minutos se olvidan los contadores de peticiones que ya han caducado |
| `jobs/ofertas.js` | Ofertas de trabajo: al arrancar (a los 10 s) y después cada hora se comprueba su edad; |

### loaders/

| Archivo | Qué hace |
|---|---|
| `loaders/apagado.js` | Cierre ordenado: para la voz, guarda el aula y cierra el servidor |
| `loaders/cuentas.js` | Cuentas y aula virtual: carga los datos y conecta los dos servicios mediante el bus de eventos |
| `loaders/estaticos.js` | Archivos de la carpeta public: se leen y se comprimen (brotli y gzip) una vez y quedan en memoria |
| `loaders/index.js` | Arranque de ELEnautas dividido en módulos: suscriptores, páginas, voz, cuentas, servidor, trabajos y apagado |
| `loaders/servidor.js` | Servidor HTTP: cabeceras comunes, API y web, registro de peticiones y errores |
| `loaders/voz.js` | Voz neuronal: comprueba al arrancar si están los modelos y Piper |
| `loaders/web.js` | La web: mapa del sitio, robots.txt, redirecciones, archivos estáticos y páginas con dirección propia |

### models/

| Archivo | Qué hace |
|---|---|
| `models/almacen.js` | Lectura y escritura segura de archivos JSON en la carpeta de datos (se escribe en un temporal y se renombra). |
| `models/bd.js` | Base de datos SQLite (datos/elenautas.db): tablas, vistas, transacciones y copias de seguridad. |
| `models/anuncio.js` | Modelo de los anuncios del tablón de profesores y alumnos: colección, valores permitidos y validación. |
| `models/aula.js` | Modelo del aula virtual: colecciones, límites y tipos de archivo permitidos. |
| `models/cuenta.js` | Modelo de las cuentas: colecciones y constantes. |
| `models/chats.js` | Mensajes del aula virtual y sus incidencias (avisados, ocultados, silencios). |
| `models/ejercicio.js` | Ejercicios hechos y conversaciones con Eñe. |
| `models/migracion.js` | Paso de los archivos JSON antiguos (y de mensajes.jsonl) a la base de datos, en el primer arranque o al pasar a la versión 2. |
| `models/mensaje.js` | Modelo de los mensajes del formulario de contacto. |
| `models/oferta.js` | Modelo de las ofertas de trabajo: colección, límites y tipos. |

### services/

| Archivo | Qué hace |
|---|---|
| `services/aula.js` | Aula virtual de ELEnautas: chat de clase, de equipo, de sala y privado alumno-profesor; equipos; |
| `services/bienvenida.js` | Correo de bienvenida para las cuentas nuevas: texto distinto para profesorado y alumnado. |
| `services/contacto.js` | Formulario de contacto: guarda cada mensaje en la base de datos (tabla contacto) y avisa a los suscriptores. |
| `services/conversar.js` | «Conversa con los personajes»: instrucciones de cada personaje (carácter, país, palabras locales y nivel del MCER), límites de texto e historial, y validación del JSON que devuelve el modelo de `services/ia.js`. |
| `services/subidas.js` | Recepción de archivos subidos (entregas y tablero): tipo, tamaño, firma de las imágenes, y envío seguro al navegador. |
| `services/tablero.js` | Tablero de trabajos de cada clase y galería pública: subir fotos, aprobar, aplaudir, publicar sin nombres y retirar. |
| `models/correos.js` | Registro de cada correo enviado (tabla correos). |
| `jobs/limpiar-chats.js` | Borra los mensajes de chat y las charlas con Eñe de hace más de CHAT_DIAS días (30). |
| `api/routes/galeria.js` | /api/galeria: trabajos publicados y sus fotos, sin nombres. |
| `services/correo.js` | Envío de correo por SMTP, sin dependencias. |
| `services/cuentas.js` | Cuentas de ELEnautas: profesores y alumnos, clases con código, puntos, visitas y tareas. |
| `services/ia.js` | Asistente Eñe con un modelo de lenguaje propio (Ollama), opcional y gratuito. |
| `services/oauth.js` | Entrar con Google, Facebook u Outlook (Microsoft). |
| `services/ofertas.js` | Ofertas de trabajo de ELE: lee fuentes RSS o Atom gratuitas, filtra lo que tiene que ver con |
| `services/paginas.js` | Direcciones propias para cada apartado de ELEnautas (/clases/…, /gramatica/…, /infografias/…) |
| `services/tablon.js` | Tablón de profesores y alumnos: los anuncios llegan como pendientes y solo se publican cuando el administrador los aprueba. |
| `services/voz.js` | Voz neuronal gratuita para todos los audios de ELEnautas (Piper). |

### subscribers/

| Archivo | Qué hace |
|---|---|
| `subscribers/aula.js` | Cuando se borra una cuenta o una clase, el aula virtual borra sus mensajes, pizarras y archivos. |
| `subscribers/avisos.js` | Avisos en la consola para la persona que administra el servidor. |
| `subscribers/correo.js` | Correo de bienvenida al crear una cuenta, con reintentos. |
| `subscribers/eventos.js` | Bus de eventos de ELEnautas: los servicios avisan de lo que pasa y los suscriptores reaccionan |
| `subscribers/index.js` | Registra todos los suscriptores (se cargan una vez al arrancar). |

### types/

| Archivo | Qué hace |
|---|---|
| `types/cliente.d.ts` | Variables globales de la web (client/scripts) que usa la versión con servidor. |
| `types/index.d.ts` | Tipos de ELEnautas (servidor). Sirven de documentación y para la comprobación de tipos del editor |

## Web (`client/`)

Los scripts comparten el ámbito global y se cargan en el orden de `client/scripts/manifest.json`: cada archivo puede usar lo que definen los anteriores. En producción se juntan en un solo archivo (`public/app/elenautas.<huella>.js`); con `npm run dev` se cargan sueltos, para depurar.

### scripts/core/ · núcleo

| Orden | Archivo | Qué contiene | KB |
|---|---|---|---|
| 1 | `utilidades-dom.js` | Atajos para el DOM ($, $$), enlaces de búsqueda y escape de HTML | 0 |
| 2 | `estado-y-puntos.js` | Estado de la persona usuaria, guardado en el navegador, puntos y rachas | 2 |
| 3 | `utilidades-texto.js` | Utilidades de texto, azar con semilla y vídeos | 2 |
| 4 | `navegacion-universos.js` | Navegación por universos y azulejos de la portada | 9 |
| 5 | `eventos-v11.js` | Eventos del DELE, el autoaprendizaje, la alfabetización y el buscador | 6 |
| 6 | `idiomas-interfaz.js` | Interfaz en 13 lenguas y traducción de explicaciones | 19 |
| 7 | `selector-lengua-pais.js` | Selector global de lengua y país | 3 |
| 8 | `eventos-v12.js` | Eventos de las secciones de la versión 12 | 5 |
| 9 | `navegacion.js` | Navegación: migas, mapa de secciones, botones flotantes y portada | 8 |
| 10 | `menu-y-contacto.js` | Menú superior, contacto y despacho de acciones | 9 |
| 11 | `navegacion-musica.js` | Navegación de los apartados de Música | 1 |
| 12 | `navegacion-comunidad.js` | Navegación de Comunidad | 2 |
| 13 | `direcciones.js` | Direcciones propias de cada página, títulos y resúmenes para buscadores | 20 |
| 14 | `menu-principal.js` | Menú principal en ocho grupos | 10 |
| 15 | `enganches-v17.js` | Enganches de la versión 17 | 1 |
| 16 | `enganches-v18.js` | Enganches de la versión 18 | 1 |
| 17 | `enganches-v20.js` | Enganches de la versión 20 | 1 |
| 18 | `enganches-v21.js` | Enganches de la versión 21 | 0 |
| 19 | `enrutador.js` | Vistas, títulos y enrutador | 22 |
| 20 | `arranque.js` | Arranque de la página | 1 |

### scripts/components/ · componentes reutilizables

| Orden | Archivo | Qué contiene | KB |
|---|---|---|---|
| 21 | `ejercicios.js` | Ejercicios autocorregibles (elegir, ordenar, escribir) | 7 |
| 22 | `reproductor-audio.js` | Reproductor único de audio con pausa, atrás y adelante | 9 |
| 23 | `logo.js` | Logotipo de ELEnautas en SVG | 1 |
| 24 | `marca.js` | Marca: redes sociales (@elenautas), aviso de copyright y marca de agua de fichas, infografías y PowerPoint | 3 |
| 25 | `listas-de-ejercicios.js` | Listas de ejercicios y enlaces a vídeos | 0 |
| 26 | `generador-preguntas.js` | Utilidades para generar preguntas | 1 |
| 27 | `buscador.js` | Buscador global | 15 |
| 28 | `cuestionarios.js` | Cuestionarios gamificados | 13 |
| 29 | `motor-de-ritmo.js` | Motor de ritmo con Web Audio | 4 |
| 30 | `treinta-ejercicios.js` | Treinta ejercicios con explicación en cada apartado | 42 |
| 31 | `juegos.js` | Juegos reutilizables: memoria, rosco, reto por equipos, escape room, bingo | 17 |
| 32 | `infografias.js` | Infografías: dibujo, descarga en PNG y SVG | 9 |
| 33 | `programaciones-con-juegos.js` | Programaciones con juegos: ruleta, ahorcado, reto, línea del tiempo, juego de rol | 16 |
| 34 | `personajes.js` | Personajes de ELEnautas (dibujos originales) | 12 |
| 35 | `infografias-con-personajes.js` | Infografías con personajes | 7 |
| 36 | `infografias-actividad.js` | Infografías: actividad con personajes y versión para el profesor | 13 |
| 37 | `personajes-nuevos.js` | Ocho personajes nuevos | 15 |
| 38 | `elenco-en-secciones.js` | Los personajes presentan cada sección | 20 |
| 39 | `compartir.js` | Compartir en redes y por correo | 5 |
| 40 | `modo-presentacion.js` | Modo presentación a pantalla completa | 4 |
| 41 | `powerpoint.js` | PowerPoint (.pptx) generado en el navegador | 17 |
| 42 | `tareas-en-grupo.js` | Tareas en grupo en todos los apartados | 6 |
| 43 | `infografias-v20.js` | Infografías de contrastiva y lenguas en contacto | 5 |
| 44 | `crucigramas.js` | Crucigramas | 14 |
| 45 | `contrarreloj.js` | Contrarreloj en los bloques de ejercicios | 3 |
| 46 | `rachas-y-sonidos.js` | Rachas de juego, sonidos e insignias nuevas | 2 |
| 47 | `juegos-interactivos.js` | Juegos interactivos: ahorcado, ruleta, bingo y adivina qué | 17 |
| 48 | `adivina-quien.js` | Adivina quién y constructores de los juegos | 7 |
| 52 ter | `personajes-v35.js` | Nueve personajes invitados (Thainá, Angela, Gabriga, Vinicius, Judith, Sara, Susana, Jeff y Ulises): dibujos, presentaciones y voces. Se carga después de `services/voces-personajes.js` | 17 |

### scripts/services/ · voz y conexión con el servidor

| Orden | Archivo | Qué contiene | KB |
|---|---|---|---|
| 49 | `voz-navegador.js` | Voces del navegador: detección y calidad | 1 |
| 50 | `voz-servidor.js` | Voz neuronal del servidor (Piper) | 1 |
| 51 | `cuentas.js` | Cuentas: conexión con el servidor y puntos | 2 |
| 52 | `aula-virtual.js` | Aula virtual: conexión con el servidor | 3 |
| 53 | `voz-natural-y-dialogos.js` | Voz más natural y diálogos a dos voces | 5 |
| 52 bis | `voces-personajes.js` | Voces de los personajes: cada uno con la variedad del país donde vive, su tono y su velocidad (chHabla, chHablaDialogo) | 12 |
| 54 | `registro-de-ejercicios.js` | Registro de ejercicios: guarda en la cuenta cada respuesta | 4 |
| 55 | `avisos-de-mensajes.js` | Avisos de mensajes: icono con los mensajes sin leer, sonido y chat rápido | 11 |

### scripts/data/ · contenidos

| Orden | Archivo | Qué contiene | KB |
|---|---|---|---|
| 56 | `lecturas/niveles.js` | Niveles del MCER con sus colores y descripciones | 1 |
| 57 | `lecturas/autores.js` | Autores, emblemas y vídeos de las lecturas | 20 |
| 58 | `lecturas/lecturas.js` | Lecturas literarias de A2 a C1 | 61 |
| 59 | `gramatica/imagenes-clave.js` | Imágenes clave de la gramática con sus pruebas | 5 |
| 60 | `gramatica/gramatica-cognitiva.js` | Gramática cognitiva: los temas de A1 a C2 | 27 |
| 61 | `contrastiva/lenguas.js` | Gramática contrastiva: lenguas y temas | 49 |
| 62 | `contrastiva/contrastes-por-lengua.js` | Contrastes de cada tema para las ocho lenguas principales | 59 |
| 63 | `contrastiva/lenguas-ampliadas.js` | Veintitrés lenguas más para la gramática contrastiva | 49 |
| 64 | `contrastiva/lenguas-y-pronunciacion.js` | Veintidós lenguas más y los trucos de pronunciación | 40 |
| 65 | `gramatica/gramatica-ampliada.js` | Gramática ampliada: explicaciones, usos y temas nuevos | 75 |
| 66 | `gamificacion/retos-misiones-y-rangos.js` | Pares mínimos, misiones, ruta, bingo lector, rangos y medallas | 26 |
| 67 | `lecturas/retratos-y-lecturas-nuevas.js` | Retratos ilustrados de los autores y lecturas añadidas | 98 |
| 68 | `auxiliares/fichas-juegos-y-presentaciones.js` | Auxiliares: fichas, juegos y presentaciones culturales | 42 |
| 69 | `efe/areas.js` | Español con fines específicos: áreas y pasos | 16 |
| 70 | `cine/peliculas.js` | Cine en español: películas | 49 |
| 71 | `gramatica/metaforas-visuales.js` | Metáforas visuales (dibujos) de la gramática cognitiva | 45 |
| 72 | `paises/mapa.js` | Mapa de los países hispanohablantes | 157 |
| 73 | `paises/paises.js` | Países hispanohablantes | 29 |
| 74 | `lectores/cursos.js` | Profesores lectores: cuatro cursos de 30 horas | 30 |
| 75 | `lectores/perfiles-de-grupo.js` | Profesores lectores: perfiles de grupo por país | 29 |
| 76 | `materiales/actividades.js` | Materiales para el aula: 50 actividades por nivel | 34 |
| 77 | `lectores/perfiles-ampliados.js` | Profesores lectores: veintiocho perfiles más | 23 |
| 78 | `lengua/lengua-por-dentro.js` | La lengua por dentro: historia, léxico, prosodia y fonética | 18 |
| 79 | `literatura/teatro-siglo-xx.js` | Teatro español del siglo XX y de Hispanoamérica | 10 |
| 80 | `literatura/guinea-ecuatorial.js` | Literatura de Guinea Ecuatorial | 5 |
| 81 | `musica/folcloricas.js` | Folclóricas: la copla y la prensa del corazón | 10 |
| 82 | `literatura/escritores-actuales.js` | Escritores españoles actuales y Mario Vargas Llosa | 9 |
| 83 | `musica/canciones-y-cantantes.js` | Música: canciones y cantantes | 32 |
| 84 | `variedades/variedades.js` | Variedades del español: diferencias léxicas y falsos amigos | 10 |
| 85 | `tareas/tareas-con-ficha.js` | Tareas con ficha (MCER y PCIC) | 60 |
| 86 | `niveles/niveles-mcer-pcic.js` | Niveles: síntesis del MCER y del PCIC | 9 |
| 87 | `examenes/dele.js` | DELE: estructura oficial y simulacros originales | 62 |
| 88 | `autoaprendizaje/bancos.js` | Autoaprendizaje: bancos propios | 62 |
| 89 | `arte/museos.js` | Historia del Arte: los 28 museos | 18 |
| 90 | `arte/obras.js` | Historia del Arte: obras de cada museo | 71 |
| 91 | `aicle/unidades.js` | AICLE-CLIL: marcos de lengua y unidades | 95 |
| 92 | `podcast/episodios.js` | Pódcast «Café con eñe»: episodios | 105 |
| 93 | `dictados/dictados.js` | Dictados: textos | 48 |
| 94 | `puentes/puentes.js` | Puentes culturales | 138 |
| 95 | `musica/flamenco.js` | Flamenco: historia, palos, compases, coplas y tareas | 21 |
| 96 | `gramatica/banco-de-ejercicios.js` | Banco de ejercicios de gramática A1-C2 | 34 |
| 97 | `clases-tematicas/a1-a2.js` | Clases temáticas A1-A2 | 49 |
| 98 | `clases-tematicas/b1-b2.js` | Clases temáticas B1-B2 | 59 |
| 99 | `clases-tematicas/c1-c2.js` | Clases temáticas C1-C2 | 28 |
| 100 | `efe/situaciones-profesionales.js` | EFE: ocho situaciones profesionales por área | 76 |
| 101 | `clases-tematicas/nuevas-a1.js` | Clases temáticas nuevas A1 | 82 |
| 102 | `clases-tematicas/nuevas-a2.js` | Clases temáticas nuevas A2 | 84 |
| 103 | `clases-tematicas/nuevas-b1.js` | Clases temáticas nuevas B1 | 87 |
| 104 | `clases-tematicas/nuevas-b2.js` | Clases temáticas nuevas B2 | 93 |
| 105 | `clases-tematicas/nuevas-c1.js` | Clases temáticas nuevas C1 | 104 |
| 106 | `clases-tematicas/nuevas-c2.js` | Clases temáticas nuevas C2 | 118 |
| 107 | `clases-online/a1-a2.js` | Clases online gamificadas A1-A2 | 32 |
| 108 | `clases-online/b1-b2.js` | Clases online gamificadas B1-B2 | 35 |
| 109 | `clases-online/c1-c2.js` | Clases online gamificadas C1-C2 | 35 |
| 110 | `clases-online/conversacion-a1-b1.js` | Clases de conversación A1-B1 | 35 |
| 111 | `clases-online/conversacion-b2-c2.js` | Clases de conversación B2-C2 | 37 |
| 112 | `gramatica-funcional/funciones.js` | Gramática funcional: funciones y exponentes | 38 |
| 113 | `lenguas-en-contacto/variedades-nuevas.js` | Lenguas en contacto: variedades nuevas y actividades | 18 |
| 114 | `gramatica-inductiva/indice.js` | Gramática inductiva: índice y formato de las lecciones | 1 |
| 115 | `gramatica-inductiva/a1-a2.js` | Gramática inductiva: lecciones de A1 y A2 | 60 |
| 116 | `gramatica-inductiva/b1-b2.js` | Gramática inductiva: lecciones de B1 y B2 | 60 |
| 117 | `gramatica-inductiva/c1-c2.js` | Gramática inductiva: lecciones de C1 y C2 | 60 |
| 118 | `arte/dibujos-espana.js` | Obras dibujadas: museos de España | 24 |
| 119 | `arte/dibujos-mexico-centroamerica-caribe.js` | Obras dibujadas: México, Centroamérica y el Caribe | 20 |
| 120 | `arte/dibujos-sudamerica.js` | Obras dibujadas: Sudamérica | 15 |
| 121 | `arte/ilustraciones-genericas.js` | Ilustraciones genéricas de salas y artes populares | 6 |
| 122 | `juegos/personajes-celebres.js` | Adivina quién: personajes célebres y preguntas | 5 |
| 123 | `accesibilidad/unidades-especiales.js` | Curso en audio: unidades especiales | 27 |
| 124 | `lectores/paises-nuevos.js` | Profesores lectores: veintitrés países más | 17 |
| 125 | `auxiliares/clases-indice.js` | Auxiliares: clases de una hora, índice, esquema y utilidades | 3 |
| 126 | `auxiliares/clases-a1.js` | Auxiliares: clases de una hora de A1 | 8 |
| 127 | `auxiliares/clases-a2.js` | Auxiliares: clases de una hora de A2 | 0 |
| 128 | `auxiliares/clases-b1.js` | Auxiliares: clases de una hora de B1 | 0 |
| 129 | `auxiliares/clases-b2.js` | Auxiliares: clases de una hora de B2 | 0 |
| 130 | `auxiliares/clases-c1.js` | Auxiliares: clases de una hora de C1 | 0 |
| 131 | `auxiliares/clases-c2.js` | Auxiliares: clases de una hora de C2 | 0 |

### scripts/sections/ · apartados de la web

| Orden | Archivo | Qué contiene | KB |
|---|---|---|---|
| 132 | `literatura/teatro-siglo-de-oro.js` | Teatro del Siglo de Oro | 5 |
| 133 | `literatura/refranero.js` | Refranero literario (B2-C2) | 8 |
| 134 | `lecturas/lecturas.js` | Lecturas: unidades, estantería, itinerarios, autores y medios | 10 |
| 135 | `pasaporte/pasaporte-y-misiones.js` | Portada diaria, misiones, bingo, mural, pasaporte e insignias | 12 |
| 136 | `gramatica/gramatica-cognitiva.js` | Gramática cognitiva: tarjetas y vista | 3 |
| 137 | `gramatica/gramatica-contrastiva.js` | Gramática contrastiva: tarjetas y vista | 5 |
| 138 | `pronunciacion/pronunciacion.js` | Pronunciación y juego de pares mínimos | 2 |
| 139 | `auxiliares/auxiliares.js` | Auxiliares de conversación: pestañas, fichas, gamificación y presentaciones; zona de impresión | 10 |
| 140 | `efe/efe.js` | Vista de Español con fines específicos | 2 |
| 141 | `cine/cine.js` | Cine en español: fichas y vista | 5 |
| 142 | `paises/paises.js` | Países: mapa y fichas | 5 |
| 143 | `lectores/cursos.js` | Profesores lectores: sesiones, programa e impresión | 4 |
| 144 | `materiales/materiales.js` | Materiales para el aula: vista e impresión | 4 |
| 145 | `comunidad/sugerencias.js` | Sugerencias | 2 |
| 146 | `lengua/lengua-por-dentro.js` | La lengua por dentro: programaciones y vistas | 77 |
| 147 | `literatura/teatro-guinea-folcloricas-actuales.js` | Vistas de teatro, Guinea Ecuatorial, folclóricas y escritores actuales | 3 |
| 148 | `musica/canciones.js` | Música: canciones y cantantes | 2 |
| 149 | `variedades/variedades.js` | Variedades del español: vistas | 2 |
| 150 | `materiales/fichas-de-materiales.js` | Fichas de materiales: explicación, dibujo, pasos y ejercicios | 60 |
| 151 | `auxiliares/por-paises.js` | Auxiliares de conversación por países | 23 |
| 152 | `portada/literatura-y-profes.js` | Portadas de Literatura y de Profes | 5 |
| 153 | `tareas/tareas.js` | Tareas con ficha: vistas e impresión | 6 |
| 154 | `musica/fichas-canciones-cantantes.js` | Fichas de canciones y cantantes | 10 |
| 155 | `cine/cine-por-niveles.js` | Cine por niveles | 4 |
| 156 | `niveles/practica-a1-c2.js` | Práctica de A1 a C2 en cada apartado y vista de niveles | 14 |
| 157 | `examenes/dele.js` | DELE: dibujos, cronómetro y vistas | 17 |
| 158 | `alfabetizacion/alfabetizacion.js` | Alfabetización de personas adultas | 26 |
| 159 | `autoaprendizaje/autoaprendizaje.js` | Autoaprendizaje: 100 actividades por nivel | 17 |
| 160 | `examenes/ccse.js` | CCSE: banco original, simulacro y sesiones | 21 |
| 161 | `examenes/siele.js` | SIELE: estructura, curso guiado y práctica | 14 |
| 162 | `lectores/distancia-linguistica.js` | Distancia lingüística y cursos de lectores adaptados | 6 |
| 163 | `gramatica/tareas-contrastivas.js` | Tareas contrastivas por nivel | 3 |
| 164 | `accesibilidad/braille-y-audio.js` | Accesibilidad: braille, modo audio y actividades de solo audio | 6 |
| 165 | `accesibilidad/lengua-de-signos.js` | ELE y lengua de signos | 5 |
| 166 | `arte/museos.js` | Historia del Arte: galería, mapa, tareas y vista | 18 |
| 167 | `paises/lugares-turisticos.js` | Países: lugares turísticos dibujados | 28 |
| 168 | `lenguas/lenguas-del-mundo-hispanico.js` | Lenguas del mundo hispánico: catálogo y cursos | 23 |
| 169 | `infantil/ele-infantil.js` | ELE escolar e infantil | 11 |
| 170 | `aicle/aicle.js` | AICLE-CLIL: vistas e impresión | 7 |
| 171 | `podcast/podcast.js` | Pódcast: reproductor con dos voces y grabadora | 13 |
| 172 | `dictados/dictados.js` | Dictados: corrección palabra por palabra | 9 |
| 173 | `arte/galeria.js` | Galería ELEnautas de obras de dominio público | 35 |
| 174 | `actividades/actividades-y-clase-expres.js` | Actividades por destreza y «Clase exprés» | 10 |
| 175 | `gramatica/fichas-de-gramatica.js` | Fichas de gramática ilustradas | 42 |
| 176 | `academico/espanol-academico.js` | Español con fines académicos | 31 |
| 177 | `prueba-de-nivel/prueba-de-nivel.js` | Prueba de nivel automática | 21 |
| 178 | `puentes/puentes.js` | Puentes culturales: vistas | 3 |
| 179 | `musica/flamenco.js` | Flamenco: juegos y vista | 12 |
| 180 | `musica/ritmos-de-america.js` | Ritmos de América | 51 |
| 181 | `asistente/asistente-ene.js` | Eñe, el asistente de ELEnautas | 25 |
| 182 | `asistente/charla-con-ene.js` | Eñe, chat de ayuda: saludo al entrar, respuestas y enlaces | 15 |
| 183 | `comunidad/tablon.js` | Tablón de profesores y alumnos | 14 |
| 184 | `comunidad/ofertas-de-trabajo.js` | Ofertas de trabajo | 20 |
| 185 | `clases-tematicas/clases-tematicas.js` | Clases temáticas: catálogo y página de cada clase | 15 |
| 186 | `juegos/juegos.js` | Juegos: catálogo y juego libre | 2 |
| 187 | `infografias/galeria-de-infografias.js` | Galería de infografías | 2 |
| 188 | `efe/banco-de-actividades.js` | EFE: banco de 30 actividades por área | 12 |
| 189 | `comunidad/ofertas-en-portada.js` | Ofertas de trabajo en la portada | 1 |
| 190 | `cuenta/mi-cuenta.js` | Mi cuenta: profesorado y alumnado | 26 |
| 191 | `misiones/misiones.js` | Misiones fuera del aula | 16 |
| 192 | `filipinas-y-estados-unidos/filipinas-y-estados-unidos.js` | Filipinas y Estados Unidos hispano | 36 |
| 193 | `lengua-de-herencia/lengua-de-herencia.js` | Español como lengua de herencia | 19 |
| 194 | `lenguas-en-contacto/lenguas-en-contacto.js` | Lenguas y hablas en contacto | 15 |
| 195 | `efe/terminologia-y-generos.js` | EFE: terminología, fraseología y géneros | 26 |
| 196 | `portada/cinco-puertas.js` | Las cinco puertas de la portada | 13 |
| 197 | `aula-virtual/aula-virtual.js` | Aula virtual: chat, equipos, salas y pizarra | 18 |
| 198 | `aula-virtual/videollamada.js` | Aula virtual: videollamada (WebRTC) | 5 |
| 199 | `aula-virtual/biblioteca-y-avisos.js` | Aula virtual: biblioteca, avisos y acciones | 10 |
| 200 | `aula-virtual/tablero-y-tareas.js` | Aula virtual: tareas de la propia web, tablero de entregas, tablero de trabajos con fotos y galería pública | 20 |
| 201 | `clases-online/clases-online.js` | Clases online: página de cada clase | 14 |
| 202 | `formacion/formacion.js` | Formación, congresos, publicaciones y revistas | 15 |
| 203 | `gramatica-funcional/gramatica-funcional.js` | Gramática funcional: vista | 7 |
| 204 | `gramatica-inductiva/gramatica-inductiva.js` | Gramática inductiva: lecciones, ejercicios de clasificar arrastrando, formular la regla y repetir en voz alta, y contrarreloj | 22 |
| 205 | `lenguas-en-contacto/actividades-de-cristian.js` | Lenguas en contacto: actividades con Marcelo y Eduardo | 4 |
| 206 | `aicle/quince-ejercicios.js` | AICLE: quince ejercicios por unidad | 8 |
| 207 | `clases-tematicas/mas-divertidas.js` | Clases temáticas: canciones, vídeos y juegos de fiesta | 9 |
| 208 | `auxiliares/juegos-e-infografias.js` | Auxiliares: juegos interactivos e infografías | 12 |
| 209 | `accesibilidad/curso-en-audio.js` | Apartado para personas ciegas: curso en audio, juegos de oído, braille y arte | 33 |
| 210 | `lectores/materiales-conectados.js` | Profesores lectores: materiales conectados y mapa del curso | 9 |
| 211 | `arte/obras-dibujadas.js` | Historia del Arte: obras dibujadas y crucigramas de museos y clases online | 4 |
| 212 | `auxiliares/clases-de-una-hora.js` | Auxiliares: clases de una hora (lista con filtros, ficha minuto a minuto, vídeo, arrastrar, canción con huecos, cultura proyectable e impresión) | 30 |
| 213 | `errores/errores-datos.js` | Los errores de Gabriga: 240 situaciones (40 por nivel, de A1 a C2) con el error, la corrección, los distractores, el tipo y la explicación de Vinicius | 72 |
| 214 | `errores/errores-de-gabriga.js` | Los errores de Gabriga: portada, niveles, juego de encontrar y corregir el error, puntos, racha, contrarreloj, insignias, ficha para imprimir, buscador y direcciones (vista `errores`, rutas `err-a1` … `err-c2`) | 23 |
| 215 | `conversar/guiones-sin-ia.js` | Conversa con los personajes: 42 guiones de práctica sin IA (seis temas por personaje, árbol de cuatro turnos con respuestas posibles y errores típicos) | 58 |
| 216 | `conversar/conversa-con-los-personajes.js` | Conversa con los personajes: elección de personaje y tema, micrófono (reconocimiento de voz del navegador), réplica con voz y subtítulos, correcciones, resumen guardado en `S.cv36`, buscador y direcciones (vista `conversar`, rutas `conv-patri` … `conv-candela`; `POST /api/conversar`) | 33 |

### styles/

Se aplican en el orden del número: `01-base.css`, `02-accesibilidad-y-cabecera.css`, `03-portada.css`, `04-niveles.css`, `05-autores.css`, `06-lectura.css`, `07-gramatica.css`, `08-contrastiva.css`, `09-pronunciacion.css`, `10-fichas.css`, `11-misiones.css`, `12-taller.css`, `13-pasaporte.css`, `14-tres-columnas.css`, `15-pie.css`. En `styles/tema/`: `16-tema-folclorico-azulejos-patios-feria-zarzuela-t.css`, `17-v6-logo-titulos-menu-auxiliares-efe-cine.css`, `18-v7-metaforas-paises-lectores-materiales-sugerenc.css`, `19-v8.css`, `20-v9.css`, `21-v10.css`, `22-v11.css`, `23-v12.css`, `24-v13-portada-serena-navegacion-y-apartados-nuevos.css`, `25-v14.css`, `26-v15-flamenco-y-ritmos-de-america.css`, `27-v16-30-ejercicios-asistente-tablon-y-ofertas.css`, `28-v17.css`, `29-v27-sala-de-trabajo.css`, `30-v28-gramatica-inductiva.css`, `31-v29-marca.css`, `33-v31-personajes.css` (botón ▶ de los bocadillos y voces de los personajes), `34-v31-elenco.css` (franja de los personajes al principio de cada sección), `38-v33-auxiliares-clases.css` (clases de una hora para auxiliares), `40-v35-errores.css` (Los errores de Gabriga), `41-v36-conversar.css` (Conversa con los personajes).
