# Auditoría: imágenes, logotipos, marcas y nombres (área «imagenes»)

Fecha: 13-12-2026. Alcance: client\assets\img, client\assets\fonts, client\index.html y todos los SVG en línea de client\scripts.
Originales guardados en (temporal)\plagio\orig\ (obras.js, index.html).

## Corregido

| # | Archivo | Lugar | Problema | Evidencia | Acción |
|---|---|---|---|---|---|
| 1 | client\scripts\data\arte\obras.js | línea 68, «El telón de cristal» (Palacio de Bellas Artes) | Marcado `pd:1`, así que se mostraba el dibujo de dibujos-mexico-centroamerica-caribe.js con la etiqueta «obra de dominio público». La propia ficha atribuye el diseño al Dr. Atl (Gerardo Murillo), que murió en 1964: la obra está protegida en España hasta 2045 (y en México, vida + 100 años). El telón está dentro del teatro, así que el art. 35.2 LPI no se aplica. | https://es.wikipedia.org/wiki/Dr._Atl (muerte: 15-8-1964); art. 26 y DT 4.ª LPI | `pd:1` pasa a `pd:0`: ahora se ve la cartela «Obra protegida por derechos de autor: ELEnautas no la reproduce». node --check OK. |
| 2 | client\index.html | Aviso legal, apartado 3 | No se citaban las tipografías. La licencia OFL se cumple con los .txt de /fonts/licencias/ (se copian a public/fonts/licencias al construir), pero el aviso no las mencionaba. | Ficheros de licencia OFL 1.1 de Alegreya, Alegreya Sans y Atkinson Hyperlegible | Nuevo párrafo con autores, copyright y enlaces a los tres .txt de licencia. |
| 3 | client\index.html | Aviso legal, apartado 3 | Se usan mucho DELE, SIELE y CCSE (marcas del Instituto Cervantes y de sus socios), además de Instagram y TikTok, sin aviso de marcas ni de no vinculación. | https://examenes.cervantes.es/ ; https://siele.org/ (promotores: Instituto Cervantes, UNAM, Universidad de Salamanca, UBA) | Nuevo párrafo: los nombres son marcas de sus titulares, ELEnautas es independiente y no tiene aval oficial, y sus actividades no son materiales oficiales de examen; las demás marcas solo se nombran para identificarlas. |

## Solo se informa (no se cambia)

| # | Archivo | Lugar | Problema | Evidencia | Recomendación |
|---|---|---|---|---|---|
| 4 | src\config\voces.js, scripts\instalar-voz.js, index.html línea 302 | Voz «Sofía» (es_AR-daniela-high) | Los créditos son correctos (OpenSLR 61, CC BY-SA 4.0), pero el modelo se afinó a partir de en_US-lessac-high. El conjunto Lessac/Blizzard 2013 tiene una licencia solo para investigación que excluye cualquier fin comercial y la distribución. ELEnautas es gratuita y sin publicidad, así que el riesgo es bajo pero no nulo, y crecería con cualquier monetización. | https://huggingface.co/rhasspy/piper-voices/raw/main/es/es_AR/daniela/high/MODEL_CARD ; https://huggingface.co/rhasspy/piper-voices/raw/main/en/en_US/lessac/high/MODEL_CARD ; https://www.cstr.ed.ac.uk/projects/blizzard/2013/lessac_blizzard2013/license.html | Decisión del propietario: aceptar el riesgo mientras la web no tenga ingresos, o sustituir a Sofía por una voz sin base Lessac. Las otras cuatro voces están verificadas: sharvard CC BY 3.0 (base hifi_tts), davefx CC0 (base rdh CC0), claude Apache-2.0, ald Unlicense (base rdh). |
| 5 | client\scripts\data\arte\obras.js línea 121; dibujos-sudamerica.js línea 32 | «El edificio del museo» (Emilio Jéquier, MNBA Santiago) | Marcado `pd:1` y etiquetado «dominio público», pero Jéquier murió en 1949: en España las obras de autores muertos antes de 1987 duran 80 años, hasta el 31-12-2029, salvo que se aplique la regla del plazo más corto por país de origen (en Chile, vida + 70, ya expirado). El dibujo es una fachada genérica vista desde la calle, permitida por el art. 35.2 LPI (obras situadas permanentemente en vías públicas). | Art. 35.2 LPI; https://es.wikipedia.org/wiki/Emilio_Jéquier | No hay infracción. Si se quiere precisión total, cambiar la etiqueta de esa obra a «obra en la vía pública» en lugar de «dominio público». |
| 6 | client\index.html línea 301 (aviso legal) y logotipo en preparación | Astronauta de la Puerta de Ramos (Catedral Nueva de Salamanca, 1992) | La escultura es de 1992 y está protegida. Dibujarla es lícito por el art. 35.2 LPI (fachada en vía pública), pero el nuevo logotipo no debe calcarse de una fotografía ajena, porque la foto tiene sus propios derechos. Además, los ficheros actuales del logotipo (planeta con tilde y estrella) aún no son el astronauta, así que la frase del aviso legal se adelanta al cambio. | Art. 35.2 LPI | Lo coordina el equipo del logotipo: dibujo propio a partir de fotos propias o de una descripción, y la frase del aviso solo cuando se publique el logo. El logotipo actual no imita el emblema de la NASA ni otros (sin órbita, sin chevrón, sin letras, otros colores). |
| 7 | client\scripts\data\materiales\actividades.js, data\auxiliares\fichas-juegos-y-presentaciones.js, data\clases-online\*.js, data\lectores\cursos.js, sections\clases-online\clases-online.js, sections\clases-tematicas\mas-divertidas.js, sections\auxiliares\por-paises.js | Nombres de actividades «Tabú», «Pasapalabra», «Pictionary», «Trivial» | Son nombres de juegos o programas con marca, usados solo como texto para dinámicas de clase, sin logotipos, tableros ni elementos del programa. No es plagio y el riesgo de marca es bajo (usos descriptivos y habituales en ELE). | Uso nominativo; no se reproduce ningún elemento gráfico | Opcional: renombrar a «Palabras prohibidas», «Rosco», «Dibuja y adivina», «Preguntas de cultura». |
| 8 | client\scripts\components\marca.js líneas 8-9 (y sus copias en index.html) | Iconos de Instagram y TikTok | Son glifos simplificados de las marcas, usados solo para enlazar a las cuentas propias (@elenautas). Las guías de marca de Meta y TikTok piden usar el glifo oficial sin modificar. | Guías de marca de Instagram y TikTok | Detalle menor: sustituir por los glifos oficiales monocromos si se quiere seguir la guía al pie de la letra. |

## Revisado y sin problemas

- **Imágenes ráster:** client\assets\img (og-elenautas.png, icono-512.png, favicon, apple-touch-icon) contiene solo el logotipo y textos propios. No hay imágenes en base64, no se enlazan imágenes externas (Wikimedia, YouTube, bancos de imágenes, CDN de iconos o fuentes) y el único `<img>` muestra fotos que suben los usuarios al tablero del aula.
- **Logotipo SVG:** logo-elenautas.svg, la versión en una tinta y components\logo.js son formas geométricas propias.
- **Personajes:** components\personajes.js (Jorge, Livia, Odair) son bustos vectoriales originales construidos con primitivas y no se parecen a personajes de Disney ni de cómic.
- **Obras de arte dibujadas:** dibujos-espana.js, dibujos-mexico-centroamerica-caribe.js, dibujos-sudamerica.js y galeria.js. Solo se dibujan obras de autores muertos antes de 1946 o de arte precolombino; Solana (muerto en 1945) pasa a dominio público en 2026. Las obras protegidas (Picasso, Dalí, Kahlo, Rivera, Orozco, Siqueiros, Botero, Guayasamín, Gehry, Koons, Bourgeois, Serra, Torres García, Lam, Tarsila, Berni, Xul Solar…) solo aparecen como cartela en texto o en palabras con enlace al museo. ilustraciones-genericas.js no reproduce obras concretas.
- **Banderas, escudos y toro de Osborne:** no se dibujan banderas ni escudos, y no hay toro de Osborne. Los iconos de lugares turísticos son genéricos por tipo.
- **Otros SVG:** infografías, metáforas visuales (data\gramatica, solo revisado), escenas del DELE, alfabetización, flamenco, ritmos, pódcast y navegación son construcciones vectoriales propias.
- **Fuentes:** licencias OFL 1.1 completas para Alegreya, Alegreya Sans y Atkinson Hyperlegible en client\assets\fonts\licencias, desplegadas en /fonts/licencias/; fonts.css remite a ellas.
- **Marcas citadas en el contenido:** títulos de películas, Quino y Mafalda (con autoría), nombres de pódcasts o herramientas (Duolingo Spanish Podcast, Kahoot, Padlet) y «nasa yuwe», que es una lengua indígena. Todo son usos nominativos o informativos.
- **Carpetas de otros equipos:** data\comics, sections\comics y data\videos todavía no existen.

## Verificación independiente (13-12-2026)

Resultado: los 8 hallazgos se confirman y no hay falsos positivos. Las correcciones (#1 a #3) son correctas, están en un español claro y obras.js pasa node --check.

| # | Comprobación | Veredicto |
|---|---|---|
| 1 | Comparado con orig\obras.js: el único cambio es `pd:1` → `pd:0` en «El telón de cristal». En la simulación, ar21Vis devuelve null y se muestra la cartela. Ningún archivo de sections vuelve a poner `pd=1` en esa obra (el único `pd=1` es el de Solana). Dr. Atl murió el 15-8-1964 (https://es.wikipedia.org/wiki/Dr._Atl). Matiz: Wikipedia dice que el diseño «se le atribuye» y que la atribución no está verificada (otras fuentes citan a Harry Stoner, de Tiffany). Como no consta que sea de dominio público, `pd:0` es la opción prudente. El dibujo A21 sigue en dibujos-mexico-centroamerica-caribe.js, pero ya no se muestra. | Confirmado |
| 2 | Las líneas de copyright del aviso (index.html, línea 303) coinciden con la cabecera de cada .txt de licencia. scripts\construir.js copia client\assets en public, así que los enlaces /fonts/licencias/*.txt funcionan. | Confirmado |
| 3 | Promotores del SIELE correctos. El texto es claro y no afirma nada falso. | Confirmado |
| 4 | Fichas del modelo vueltas a consultar: daniela-high está «fine-tuned from the high-quality U.S. English lessac voice». La licencia Blizzard 2013 es solo para investigación, prohíbe el uso comercial y no permite redistribuir. sharvard (base hifi_tts_92), davefx y ald (base rdh CC0): correcto. Nota nueva: la ficha de es_MX-claude-high no indica de qué modelo base parte (dataset: HirCoir/Piper-TTS-Spanish), así que su procedencia no se puede comprobar del todo. | Confirmado (+ nota) |
| 5 | Jéquier murió en 1949 (https://www.memoriachilena.gob.cl/602/w3-article-316643.html). El dibujo es la fachada vista desde fuera. | Confirmado; **corregido** (ver abajo) |
| 6 | Frase del aviso legal (línea 301) que se adelanta al logotipo. Los ficheros actuales (icono-512.png, og-elenautas.png) muestran un planeta con anillo en forma de tilde y una estrella, no el astronauta. | Confirmado (lo resuelve el equipo del logotipo) |
| 7 | Los nombres de juegos con marca solo aparecen como texto. **Omisión:** también «Adivina quién» (título latinoamericano de *Guess Who?*, de Hasbro) en components\adivina-quien.js y como nombre de juego. Es el mismo caso: uso descriptivo, sin elementos gráficos. | Confirmado (+ omisión menor) |
| 8 | marca.js, líneas 8-9: los glifos están hechos con primitivas propias (rectángulo redondeado + círculos; nota musical estilizada) y no copian trazados oficiales. Es un detalle de guía de marca, no plagio. | Confirmado (detalle menor) |

### Muestra nueva (sin otros problemas)
- No hay imágenes externas (Wikimedia, Unsplash, Pexels, Pixabay, Flickr, Freepik, Flaticon, Giphy, ytimg, imgur), ni `base64`, ni trazados de bibliotecas de iconos (Material, Font Awesome, Bootstrap, Lucide, Feather, Heroicons). Todos los `data:image` son SVG en línea propios: marca de agua, azulejos geométricos y favicon.
- Galería (sections\arte\galeria.js): solo se dibujan obras de Velázquez, Goya, Sorolla, El Greco, Velasco y Murillo, todas de dominio público. Guernica, Las dos Fridas y La persistencia de la memoria (GALW) solo aparecen con texto y enlace.
- Revisadas las 60 obras de obras.js con `pd:1`. Los autores con nombre murieron antes de 1946 (Menocal 1942, Matte 1929, Cárcova 1927, Sívori 1918, Cándido López 1902…) o el arte es precolombino o colonial. Únicas excepciones: Jéquier y el hospital de Santurce (edificios), que se tratan abajo.
- Personajes (personajes-nuevos.js) declarados como diseño original. Mafalda y Quino solo aparecen en texto, sin dibujos. No se han encontrado personajes con marca (Disney, Pixar, Pokémon, etc.) dibujados.
- Los únicos ficheros multimedia del proyecto son los 6 de client\assets\img: el logotipo propio y textos propios.

### Corrección añadida
| Archivo | Lugar | Problema | Acción |
|---|---|---|---|
| client\scripts\data\arte\obras.js | «El edificio del museo» (Jéquier, MNBA Santiago) y «El antiguo hospital de Santurce» (MAPR; arquitecto no indicado) | Se etiquetaban como «obra de dominio público», pero son fachadas que se pueden dibujar por estar en la vía pública (art. 35.2 LPI) y no consta que sean de dominio público. | Se añade `vp:1` a las dos y se documenta el campo en el comentario de cabecera. Se mantiene `pd:1`, así que se siguen dibujando. |
| client\scripts\sections\arte\obras-dibujadas.js | ar21Vis, línea 8 | Igual. | Si `w.vp`, el aria-label dice «edificio situado en la vía pública» y la nota, «Dibujo de ELEnautas de la fachada de un edificio situado en la vía pública, que la ley permite reproducir: simplificado, no es una reproducción fiel.» Comprobado en ejecución (vm) con las 2 obras. |
| client\scripts\sections\accesibilidad\curso-en-audio.js | ac21Arte, línea 108 | La introducción decía «obras de dominio público», pero el listado incluye esos dos edificios. | El texto pasa a «obras de los museos de ELEnautas, de dominio público o situadas en la vía pública». |

Originales: orig\obras.pre-verificacion.js, orig\obras-dibujadas.js y orig\curso-en-audio.js. Los tres archivos pasan node --check (exit 0). La prueba en ejecución está en plagio\test-vp.js.

### Pendiente (lo decide el propietario)
- #4: voz Sofía (base Lessac, solo para investigación). Además, comprobar de qué modelo base parte es_MX-claude-high.
- #6: publicar la frase del astronauta solo cuando esté el logotipo, y que el dibujo no se calque de fotos ajenas.
- #7: cambiar, si se quiere, los nombres de juegos con marca, incluido «Adivina quién».
- #8: usar, si se quiere, los glifos oficiales de Instagram y TikTok.
