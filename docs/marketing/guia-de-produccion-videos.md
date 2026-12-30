# Guía de producción de vídeos de ELEnautas

Para quien escribe guiones, anima, monta, pone voz o publica. Se apoya en el [estudio de mercado](estudio-de-mercado-videos.md) y en la ficha de [personajes](../personajes.md). Lema de la marca, «Despega con el español». Cuenta en todas las redes, @elenautas.

Tres reglas que no se negocian.

1. Cada vídeo lleva a un ejercicio concreto de la plataforma.
2. Todo el español que se oye o se lee es correcto, natural y adecuado al nivel. Dos docentes revisan cada guion y cada texto en pantalla antes de publicar.
3. Nada ajeno. Ni letras de canciones, ni música con derechos, ni fragmentos de películas o libros protegidos. Los ejemplos, los diálogos y las canciones son originales.

## 1. Los dos formatos

| | Vídeo largo | Vídeo corto |
|---|---|---|
| Plataformas | YouTube | YouTube Shorts, Instagram Reels y TikTok (el mismo archivo) |
| Relación de aspecto | 16:9 horizontal | 9:16 vertical |
| Resolución | 1920 × 1080 | 1080 × 1920 |
| Duración | De 3 a 6 minutos (objetivo, unos 5) | De 30 a 60 segundos (objetivo, entre 35 y 50) |
| Fotogramas | 25 o 30 por segundo, sin mezclar dentro de una serie | Igual que el largo |
| Archivo | MP4, H.264, audio AAC estéreo a 48 kHz | Igual |
| Sonoridad | Unos −14 LUFS integrados; la voz siempre por encima de la música | Igual |
| Subtítulos | Archivo SRT en español subido a mano, más traducciones revisadas | Subtítulos en español incrustados en la imagen |
| Zona segura | Margen del 5 % en todos los bordes | Dejar libres unos 220 px arriba, 420 px abajo y 140 px a la derecha para los botones de cada aplicación. Comprobar siempre en la vista previa |
| Marca | Logotipo pequeño en una esquina y marca de agua de YouTube | Logotipo pequeño arriba a la izquierda, dentro de la zona segura |

Cuando esté terminado el logotipo definitivo del astronauta, sustituye en todas las plantillas el marcador provisional. No se publica ninguna miniatura ni portada con el logotipo provisional.

Los cortos se suben como archivo limpio a cada plataforma. Nunca se descarga un vídeo de TikTok con su marca de agua para subirlo a Instagram o a YouTube.

## 2. Las series

| Serie | Formato | Qué es | Personajes principales | Destino en la plataforma |
|---|---|---|---|---|
| **Misión gramática** | Largo, 4 a 6 min | Gramática inductiva. Se ven ejemplos, se descubre la regla, se practica | Jorge y un personaje invitado | `/gramatica-inductiva/<id>` |
| **Diario de a bordo** | Largo, 3 a 5 min, y alguna versión corta | Un día en la vida de un personaje en su ciudad, con una función comunicativa | Rota entre los ocho | `/gramatica-funcional/<función>` o la sección del tema (`/efe`, `/dele`) |
| **Para tu clase** | Largo, 4 a 6 min, y algún corto | Cómo usar en el aula una ficha, un juego o una actividad gratuita | Jorge y Patri | `/fichas`, `/actividades`, `/juegos`, `/materiales` |
| **Fallo de despegue** | Corto | «No digas… / Di…». Un personaje se equivoca y otro le corrige con cariño | El que se equivoca y el que corrige | `/gramatica/<id>` |
| **Cuenta atrás** | Corto | Test de 3, 2, 1. Una pregunta, dos opciones, la solución y por qué | Cualquiera | `/gramatica/<id>` o `/cuestionarios` |
| **Ocho ventanas** | Corto | Una misma idea dicha en las ciudades de los personajes | Varios a la vez | `/variedades` |
| **Cápsula ELE** | Corto | «¿Sabías que…?». Una curiosidad de la lengua | Eduardo, Svieta, Candela | `/gramatica/<id>`, `/lengua`, `/pronunciacion` |
| **Falsos amigos** | Corto | Palabras parecidas en italiano, portugués o ruso que en español significan otra cosa | Giusi, Patri, Marcelo, Eduardo, Odair, Svieta | `/contrastiva` |
| **Sube de nivel** | Corto | Antes y después. La misma intención en A1 y en B2 o C1 | Odair, Candela | `/gramatica-funcional/<función>` |
| **Pequeños ELEnautas** | Corto y largo | Canciones originales, colores, números y juegos para niños y niñas | Patri, con Jorge | `/infantil` |
| **¿Lo encuentras?** | Juego presente en todas las series | El astronauta aparece escondido en algún momento del vídeo | Jorge lo propone | Igual que el vídeo |

Los vídeos de Pequeños ELEnautas se marcan en YouTube como contenido para niños, uno a uno. En esos vídeos no hay comentarios, así que el reto «¿Lo encuentras?» se resuelve dentro del propio vídeo. En Instagram y TikTok, esta serie se presenta como ideas para familias y docentes, con un texto dirigido a personas adultas.

## 3. Plantillas de estructura con tiempos

### 3.1 Misión gramática (largo, unos 5 minutos)

Cada lección inductiva de la plataforma ya tiene las piezas del guion. El vídeo las sigue en el mismo orden, para que quien llegue a la lección la reconozca.

| Tiempo | Bloque | De dónde sale el contenido | Qué se ve |
|---|---|---|---|
| 0-5 s | Gancho | Un error típico del campo `err` o una pregunta | Personaje en primer plano, texto grande |
| 5-15 s | Promesa y nivel | El tema y el nivel del PCIC (campo `pc`) | Distintivo del nivel, título de la misión |
| 15-45 s | Situación | El texto de partida (campo `pre`) | Escena breve con dos personajes |
| 45-90 s | Observa | Las frases de ejemplo (campo `obs`) con la forma clave resaltada | Frases que aparecen una a una |
| 90-120 s | Pausa para pensar | Las preguntas guía (campo `q`) | «Para el vídeo y piensa. ¿Qué patrón ves?» con cuenta atrás de 5 s |
| 2-3 min | La regla | La regla descubierta (campo `regla`) y la explicación (campo `exp`) | Esquema limpio, un solo color por forma |
| 3-4 min | Error típico | Los errores con su corrección (campo `err`) | Fallo tachado y corrección |
| 4-4,5 min | Practica conmigo | Dos o tres ítems de práctica (campo `it`) con pausa | Hueco, opciones y solución |
| 4,5-5 min | Cierre | Respuesta de «¿Lo encuentras?», enlace a la lección y vídeo siguiente | Pantalla final de 20 s |

### 3.2 Diario de a bordo (largo, 3 a 5 minutos)

| Tiempo | Bloque | Contenido |
|---|---|---|
| 0-5 s | Gancho | Una situación con tensión. «Primera entrevista de trabajo en Panamá y Odair llega tarde» |
| 5-30 s | Contexto | Dónde estamos, quién habla, nivel |
| 30 s-2,5 min | La escena | Diálogo natural con la función comunicativa (exponentes del nivel de la ficha de gramática funcional) |
| 2,5-3,5 min | Repaso | Tres frases clave en pantalla, con un registro formal y otro informal |
| 3,5-4 min | Tu turno | Una situación para que el público responda en comentarios |
| 4-4,5 min | Cierre | Enlace a la función y pantalla final |

### 3.3 Para tu clase (largo, 4 a 6 minutos)

| Tiempo | Bloque | Contenido |
|---|---|---|
| 0-5 s | Gancho | «Una actividad de diez minutos para el lunes, gratis» |
| 5-30 s | Para quién | Nivel, edad, número de estudiantes, tiempo |
| 30 s-3 min | Paso a paso | Cómo se prepara y cómo se hace, con la ficha en pantalla |
| 3-4 min | Variantes | Para grupos grandes, en línea, para niños |
| 4-5 min | Errores que verás | Qué fallos suele cometer el alumnado y cómo corregirlos |
| 5-5,5 min | Descarga | Dónde está la ficha y recordatorio del © y la marca de agua |

### 3.4 Fallo de despegue (corto, 30 a 45 segundos)

| Tiempo | Bloque | Contenido |
|---|---|---|
| 0-2 s | Gancho | El error, tachado y en grande. «No digas "Mi hermano está médico"» |
| 2-8 s | La escena | El personaje lo dice en una situación real |
| 8-20 s | La corrección | Otro personaje corrige con cariño. «Di "Mi hermano es médico"» |
| 20-30 s | El porqué | Una sola idea. «La profesión identifica, por eso va con ser» |
| 30-38 s | Reto | «¿Y tú? ¿Cómo dirías "mi madre ___ en casa"?» |
| 38-45 s | Cierre | Enlace al tema y vuelta al principio para que el vídeo enlace consigo mismo |

### 3.5 Cuenta atrás (corto, 30 a 40 segundos)

| Tiempo | Bloque | Contenido |
|---|---|---|
| 0-2 s | Gancho | «Tres segundos. ¿Hay o está?» |
| 2-6 s | La frase | La frase con hueco y las dos opciones |
| 6-9 s | 3, 2, 1 | Cuenta atrás visual y sonora |
| 9-12 s | Solución | La opción correcta destacada |
| 12-28 s | El porqué | Una explicación de una frase y un segundo ejemplo |
| 28-40 s | Cierre | «Escribe en comentarios cuántas has acertado» y enlace |

### 3.6 Ocho ventanas, Falsos amigos y Cápsula ELE (cortos, 35 a 60 segundos)

| Tiempo | Bloque | Contenido |
|---|---|---|
| 0-2 s | Gancho | Una pregunta o una sorpresa. «Una palabra, ocho ciudades» |
| 2-40 s | Desarrollo | Un personaje por ciudad o una palabra por lengua, cada uno de 4 a 6 segundos, con el rótulo «Nombre · Ciudad» |
| 40-50 s | Lo que hay que recordar | Una frase resumen en pantalla |
| 50-60 s | Cierre | Pregunta al público y enlace |

### 3.7 Sube de nivel (corto, 40 a 60 segundos)

| Tiempo | Bloque | Contenido |
|---|---|---|
| 0-2 s | Gancho | «Opinar en A1 y en C1» |
| 2-15 s | A1 | La frase sencilla, con el distintivo de A1 |
| 15-30 s | B1 | La misma idea con más matiz |
| 30-45 s | C1 | La versión más rica |
| 45-60 s | Cierre | «¿En qué nivel estás? Haz la prueba de nivel» y enlace |

### 3.8 Pequeños ELEnautas (corto de 40 a 60 s o largo de 3 minutos)

| Tiempo | Bloque | Contenido |
|---|---|---|
| 0-3 s | Saludo | Patri saluda y canta la sintonía (original, de pocos segundos) |
| 3-40 s | Canción o juego | Canción original o juego con gestos, frases muy cortas y repetidas |
| 40-55 s | ¿Lo encuentras? | Se busca al astronauta y se nombra el color o el lugar donde está |
| 55-60 s | Despedida | Siempre la misma frase de despedida |

## 4. Fórmulas de gancho

El gancho dura menos de 2 segundos y se ve y se oye a la vez, porque mucha gente ve los vídeos sin sonido. Todos los ejemplos son originales y se adaptan al nivel.

| Fórmula | Ejemplo |
|---|---|
| No digas… / Di… | «No digas "Me gusta los gatos". Di "Me gustan los gatos"» |
| ¿Sabías que…? | «¿Sabías que decimos "el agua fría" aunque agua sea femenina?» |
| Tres segundos | «Tres segundos. ¿Por o para?» |
| POV | «POV: llevas una semana en Lima y tu amiga te llama "pata"» |
| El personaje se equivoca | «Marcelo lleva tres años diciendo esto mal» |
| Una palabra, ocho ciudades | «¿Cómo se dice "autobús" en Ciudad de México, Buenos Aires y Santiago?» |
| Antes y después | «La misma frase en A1 y en C1» |
| El astronauta | «Hay un astronauta escondido en este vídeo. ¿Lo encuentras?» |
| La pregunta del alumnado | «"¿Por qué se dice 'se me olvidó'?" Nos lo preguntó Ana en los comentarios» (con permiso y sin datos personales) |
| El contraste | «Espero que vienes. Espero que vengas. Solo una es correcta» |

Lo que no se hace en un gancho. No se inventan cifras («el 90 % se equivoca»), no se promete lo imposible («habla español en una semana») y no se usa el miedo ni la burla.

## 5. Los personajes en pantalla

| Personaje | Papel en los vídeos | Series donde aparece más | Palabra local, siempre explicada | Error intencionado | Quién suele corregir |
|---|---|---|---|---|---|
| **Jorge** (Salamanca) | Anfitrión. Encontró al astronauta y propone el «¿Lo encuentras?» | Misión gramática, Para tu clase | *vale* | Ninguno de gramática. A veces usa *vosotros* y Giusi le recuerda que en Buenos Aires se dice *ustedes* | — |
| **Candela** (Ciudad de México) | Cultura, lectura, variación | Cápsula ELE, Ocho ventanas, Sube de nivel | *ahorita* (en México puede ser «ahora mismo» o «dentro de un rato») | Ninguno; se sorprende con usos mexicanos | — |
| **Giusi** (Buenos Aires) | Cocina, clases temáticas | Diario de a bordo, Falsos amigos | *che*, *vos* | Falsos amigos del italiano (*burro*, *salir*) | Jorge, Candela |
| **Patri** (Bogotá) | Música, juegos, infantil | Pequeños ELEnautas, Para tu clase, Ocho ventanas | *chévere* | Falsos amigos del italiano (*caldo*) | Candela, Jorge |
| **Marcelo** (Montevideo) | Conversación, deporte | Fallo de despegue, Cuenta atrás | *ta* (en Uruguay, «de acuerdo») | *Ser* y *estar*; falsos amigos del portugués (*esquisito*) | Odair, Jorge |
| **Eduardo** (Santiago de Chile) | Arte, historia, DELE y SIELE | Cápsula ELE, Diario de a bordo | *al tiro* («enseguida») | Pocos; a veces duda con los falsos amigos del portugués | Svieta |
| **Odair** (Ciudad de Panamá) | Trabajo, español profesional | Sube de nivel, Diario de a bordo | *ajá* | Registro formal e informal | Candela |
| **Svieta** (Lima) | Pronunciación, prueba de nivel | Cápsula ELE, Cuenta atrás | *pata* («amigo») | La *r* (*pero* y *perro*) | Patri, Marcelo |

Reglas de aparición.

- En un corto salen dos personajes como máximo. En Ocho ventanas pueden salir más, cada uno durante 4 a 6 segundos. En un largo salen entre dos y cuatro, salvo en los especiales.
- La primera vez que un personaje sale en un vídeo, aparece un rótulo con su nombre y su ciudad, por ejemplo «Svieta · Lima». Nunca se usan banderas para representar lenguas.
- Cada personaje sale al menos una vez cada dos semanas. El calendario del apartado 13 ya lo cumple.
- Quien se equivoca lo hace como cualquier estudiante y quien corrige lo hace con cariño. Nadie se ríe de nadie.
- Hablan según el nivel del vídeo. En A1 y A2, frases cortas, de unas ocho palabras como máximo, y vocabulario frecuente.
- Se tratan de tú. Cuando aparece *usted*, se explica por qué.
- Sin estereotipos de país, género, edad u origen. Cualquier personaje puede cocinar, entrenar, programar o cuidar a sus hijos.
- Las voces siguen la ficha de personajes. Si se usa voz sintética, no imita la voz de ninguna persona real. YouTube no exige etiqueta en contenido claramente animado, pero sí cuando una voz realista imita a alguien.

## 6. El astronauta y «¿Lo encuentras?»

- El astronauta de la marca es un dibujo propio, inspirado en el astronauta de piedra de la Catedral Nueva de Salamanca. No se usan fotos de la catedral sin licencia.
- Aparece una sola vez en cada vídeo, durante al menos un segundo y medio, pequeño pero visible en un móvil. Puede estar en una estantería, en una camiseta, en una nube o en el fondo de una calle.
- No tapa nunca el texto ni los subtítulos, y no aparece en los primeros 2 segundos.
- En los largos, la respuesta se da en el cierre. En los cortos, se invita a escribir el segundo exacto en comentarios. En los vídeos para niños se resuelve dentro del vídeo.
- Se lleva un registro de dónde ha aparecido en cada vídeo para no repetir escondites seguidos.

## 7. Texto en pantalla

- Dos líneas como máximo. Unos 32 caracteres por línea en vertical y unos 42 en horizontal.
- Letra de palo seco (sin remates), gruesa, con contraste alto (blanco con contorno oscuro o caja de fondo). Tamaño mínimo equivalente a 48 px en un vídeo de 1080 de ancho.
- La forma incorrecta lleva asterisco, va tachada y en rojo, y la correcta va en verde y en negrita. El color nunca es la única pista, por accesibilidad. Por ejemplo, \*Estoy profesora → Soy profesora.
- Signos de apertura siempre (¿ ¡). Comillas angulares « » para citar palabras y comillas inglesas " " dentro de ellas.
- Nada de frases enteras en mayúsculas. Las mayúsculas se reservan para una palabra que se quiere destacar.
- Pocos dos puntos. Mejor frases cortas y separadas.
- El texto en pantalla coincide con lo que se dice; no se añaden explicaciones que no se oyen.
- El distintivo del nivel usa los colores de la web.

| Nivel | Nombre en la web | Color |
|---|---|---|
| A1 | Acceso | `#0083b0` |
| A2 | Plataforma | `#0f8a4c` |
| B1 | Umbral | `#a86f00` |
| B2 | Avanzado | `#d4430b` |
| C1 | Dominio operativo eficaz | `#9b1f84` |
| C2 | Maestría | `#d0021b` |

## 8. Subtítulos

- Siempre en español y literales. Quien aprende compara lo que oye con lo que lee, así que el subtítulo dice exactamente lo que se dice.
- En los cortos van incrustados en la imagen, dentro de la zona segura, porque los subtítulos automáticos de cada aplicación cometen errores.
- En los largos se sube a mano un archivo SRT revisado. No se publican los subtítulos automáticos sin revisar.
- Velocidad máxima de lectura orientativa, 12 caracteres por segundo en A1 y A2, 15 en B1 y B2 y 17 en C1 y C2.
- Cortes por unidades de sentido. No se separa el artículo del nombre ni el verbo de su pronombre.
- La estructura que se enseña puede ir resaltada en color dentro del subtítulo incrustado.
- En los largos se añaden pistas traducidas al inglés, al portugués y al italiano, revisadas por una persona.
- **Doblaje automático desactivado.** En YouTube Studio hay que comprobar en cada subida que el doblaje automático está desactivado. Si no, YouTube puede traducir la voz del vídeo y la lección de español desaparece.
- Se traducen el título y la descripción al inglés, al portugués y al italiano con la herramienta de idiomas de YouTube, para aparecer en búsquedas de esas lenguas sin cambiar el audio.

## 9. Música y sonido

- Solo música sin derechos de autor pendientes. La primera opción es la biblioteca de audio de YouTube, que es la única que YouTube considera segura con certeza. Si se usa otra biblioteca, se guarda la licencia de cada pista.
- No se usan sonidos de moda con canciones comerciales, ni siquiera en TikTok, porque el mismo archivo se sube a YouTube.
- Las canciones de Pequeños ELEnautas y las sintonías de las series son originales, con letra y música del equipo. Se registra quién las ha compuesto.
- La música va unos 20 dB por debajo de la voz. En los vídeos de pronunciación no suena música mientras se pronuncia un sonido.
- Cada serie tiene un sonido de transición propio y corto, siempre el mismo.
- En la descripción se indica el título, el autor y la licencia de la música.

## 10. Plantilla de miniatura

Medida de 1280 × 720 px, menos de 2 MB, en JPG o PNG.

| Zona | Qué lleva |
|---|---|
| Izquierda, unos dos quintos del ancho | El personaje protagonista con una expresión clara (sorpresa, duda, alegría) |
| Derecha | De tres a cuatro palabras grandes, como «¿SER o ESTAR?», con la forma clave en el color del nivel |
| Arriba a la izquierda | Distintivo del nivel (A1, A2…) con su color |
| Abajo a la derecha | El astronauta pequeño, como firma de la marca |
| Borde inferior | Franja fina del color de la serie |

Normas de la miniatura.

- Nunca se muestra la respuesta del reto.
- La forma incorrecta nunca aparece sola sin marcar.
- La miniatura y el título se complementan; no repiten las mismas palabras.
- Se preparan dos o tres versiones de cada vídeo largo para la prueba A/B de YouTube, que elige la que consigue más tiempo de visualización.
- En los cortos se elige un fotograma de portada con el gancho legible. En Instagram, el texto de la portada va en la zona central con proporción 3:4, que es lo que se ve en la cuadrícula del perfil.

## 11. Títulos, descripciones y etiquetas

**Títulos de vídeos largos.** De 50 a 70 caracteres. Empiezan por lo que la gente busca y terminan con el nivel.

- «Ser y estar en español sin listas | Descubre la regla (A1)»
- «Pretérito perfecto o indefinido | España y México (A2)»
- «Si tuviera tiempo… | Las condicionales en español (B2)»

**Títulos de cortos.** El gancho tal cual, con una o dos palabras clave. «No digas "Espero que vienes" | Subjuntivo B1»

**Descripción del vídeo largo.**

```
Practica esta lección gratis en ELEnautas
https://elenautas.com/gramatica-inductiva/a1-ser-estar?utm_source=youtube&utm_medium=video&utm_campaign=mision-gramatica

[Dos frases con las palabras clave que digan qué se aprende, para qué nivel y con qué personajes]

Capítulos
0:00 ¿Por qué «es» y por qué «está»?
0:15 La historia de Lucía
0:45 Observa los ejemplos
2:00 La regla
3:00 Errores típicos
4:00 Practica conmigo

Nivel A1 del Plan Curricular del Instituto Cervantes
Material gratuito para el aula en https://elenautas.com/fichas
Síguenos en Instagram y TikTok como @elenautas

Música · [título] · [autor] · [licencia]
© 2026 ELEnautas · elenautas.com · Todos los derechos reservados
#aprenderespañol #learnspanish #serestar
```

Los capítulos empiezan en 0:00, son al menos tres y cada uno dura 10 segundos o más.

**Texto de los cortos.** Una frase con la palabra clave, el reto y el enlace (en Instagram y TikTok, «Enlace en el perfil»).

**Etiquetas (hashtags).** Entre tres y cinco por publicación. Instagram limita a cinco por publicación desde diciembre de 2025.

| Tipo | Ejemplos |
|---|---|
| Amplias | #aprenderespañol #learnspanish #spanishteacher |
| De la comunidad ELE | #ELE #profedeELE #españolparaextranjeros |
| Del tema | #serestar #subjuntivo #porypara #falsosamigos |
| De marca | #elenautas #loencuentras |

## 12. Enlazar cada vídeo con la plataforma

Cada vídeo tiene un único destino principal. Se escribe en el guion antes de grabar.

| Contenido del vídeo | Dirección en la web | Con almohadilla (versión sin servidor) | Ejemplo |
|---|---|---|---|
| Gramática inductiva | `/gramatica-inductiva/<id>` | `#gi-<id>` | `/gramatica-inductiva/a1-ser-estar` |
| Gramática cognitiva y ampliada | `/gramatica/<id>` | `#gc-<id>` | `/gramatica/b1-ojala` |
| Gramática funcional | `/gramatica-funcional/<función>` | `#gf-<función>` | `/gramatica-funcional/aconsejar` |
| Juegos | `/juegos` | `#juegos` | |
| Cuestionarios | `/cuestionarios` | `#cuestionarios` | |
| Actividades de clase | `/actividades` | `#actividades` | |
| Fichas imprimibles | `/fichas` | `#fichas` | |
| Infantil | `/infantil` | `#infantil` | |
| Variedades del español | `/variedades` | `#variedades` | |
| Gramática contrastiva | `/contrastiva` | `#contrastiva` | |
| Pronunciación | `/pronunciacion` | `#pronunciacion` | |
| Prueba de nivel | `/prueba` | `#prueba` | |
| DELE, SIELE y español profesional | `/dele`, `/siele`, `/efe` | `#dele`, `#siele`, `#efe` | |

Dónde se pone el enlace.

1. **YouTube, vídeo largo.** En la primera línea de la descripción y en un comentario fijado. En la pantalla final, el vídeo siguiente de la serie y la lista de reproducción. Los elementos que enlazan a una web externa solo están disponibles dentro del Programa de Socios de YouTube.
2. **YouTube Shorts.** Con la opción de vídeo relacionado, hacia el vídeo largo del mismo tema. En la descripción, el enlace a la lección.
3. **Instagram y TikTok.** «Enlace en el perfil», con una página de enlaces que se actualiza cada semana. En TikTok, el enlace del perfil puede depender del tipo de cuenta y del número de seguidores.
4. **En la imagen.** En los últimos segundos se ve la dirección corta, por ejemplo `elenautas.com/gramatica/a1-hay`.
5. **Parámetros UTM.** `utm_source` con la red (youtube, instagram, tiktok), `utm_medium=video` y `utm_campaign` con el nombre de la serie. La web solo lee la ruta, así que los parámetros no afectan a la navegación.

Coherencia entre vídeo y lección.

- El mini test del vídeo usa la misma pregunta que el tema de la plataforma (campo `q` de la gramática cognitiva o ítems `it` de la inductiva), para que quien llega la reconozca.
- El error del vídeo es uno de los que recoge la lección (campos `oj` o `err`).
- Las lecciones inductivas tienen un campo `vid` con una búsqueda de vídeo de apoyo. Cuando el vídeo propio esté publicado, se puede proponer sustituir esa búsqueda por el vídeo de ELEnautas.

## 13. Calendario de las primeras 12 semanas

Ritmo semanal. Corto el lunes, vídeo largo el martes, corto el jueves y corto el sábado. Los cortos se publican el mismo día en Shorts, Reels y TikTok. Se trabaja con cuatro semanas de margen.

| Semana | Lunes (corto) | Martes (largo) | Jueves (corto) | Sábado (corto) |
|---|---|---|---|---|
| 1 | ¿Lo encuentras? «Hay un astronauta escondido en Salamanca» (Jorge) → `/prueba` | Presentación. «Ocho amigos y un astronauta» (los ocho, 3 min) → `/prueba` | Fallo de despegue. «Estoy profesora» → «Soy profesora» (Marcelo y Jorge) → `/gramatica/a1-ser-estar` | Ocho ventanas. «¿Cómo dices "genial" en tu ciudad?» (Patri, Giusi, Candela) → `/variedades` |
| 2 | Cuenta atrás. ¿Hay o está? (Svieta) → `/gramatica/a1-hay` | Misión gramática. Ser y estar, A1 (Jorge y Marcelo) → `/gramatica-inductiva/a1-ser-estar` | Falsos amigos. *Burro* en italiano es mantequilla (Giusi y Jorge) → `/contrastiva` | Pequeños ELEnautas. Los colores (Patri) → `/infantil` |
| 3 | Fallo de despegue. «Yo gusto el café» → «Me gusta el café» (Giusi y Candela) → `/gramatica/a1-gustar` | Misión gramática. Gustar, A1 (Jorge y Patri) → `/gramatica-inductiva/a1-gustar` | Diario de a bordo, versión corta. Odair visita a Giusi en Buenos Aires y pide información (Giusi y Odair) → `/gramatica-funcional/pedirinfo` | Cápsula ELE. «El agua fría» (Eduardo) → `/gramatica/a1-genero` |
| 4 | Cuenta atrás. Este, ese o aquel (Eduardo y Svieta) → `/gramatica/a1-demostrativos` | Para tu clase. Una actividad de ser y estar en diez minutos (Jorge y Patri) → `/fichas` | Ocho ventanas. Tú, vos y usted (Giusi y Candela) → `/gramatica/a1-tusted` | Sube de nivel. Saludar en A1 y en B2 (Odair y Marcelo) → `/gramatica-funcional/saludar` |
| 5 | Fallo de despegue. «Ayer he comido con mi equipo» → «Ayer comí con mi equipo» (Marcelo y Jorge) → `/gramatica/a2-perfecto` | Misión gramática. Perfecto o indefinido en España y en México, A2 (Jorge y Candela) → `/gramatica-inductiva/a2-indefinido` | Cuenta atrás. Por o para (Marcelo) → `/gramatica/a2-porpara` | Falsos amigos. *Esquisito* en portugués significa raro (Marcelo y Odair) → `/contrastiva` |
| 6 | Cápsula ELE. Ya y todavía (Giusi y Candela) → `/gramatica/a2-ya` | Misión gramática. Una tarde en el museo, contar en pasado, B1 (Jorge, Eduardo y Svieta) → `/gramatica-inductiva/b1-contraste` | POV. «Llegas a Bogotá y te dicen "¡qué chévere!"» (Patri) → `/variedades` | Pequeños ELEnautas. Busca al astronauta y di dónde está (Patri y Jorge) → `/infantil` |
| 7 | Fallo de despegue. «Espero que vienes» → «Espero que vengas» (Odair y Svieta) → `/gramatica/b1-ojala` | Misión gramática. El subjuntivo para desear y aconsejar, B1 (Jorge y Svieta) → `/gramatica-inductiva/b1-subjuntivo` | Cuenta atrás. «Cuando llego» o «cuando llegue» (Marcelo) → `/gramatica/b1-cuando` | Ocho ventanas. Camión, colectivo, micro, bus (Candela, Giusi, Eduardo, Odair) → `/variedades` |
| 8 | Sube de nivel. Aconsejar de A2 a C1 (Odair) → `/gramatica-funcional/aconsejar` | Para tu clase. Juegos de diez minutos para cualquier nivel (Patri y Jorge) → `/juegos` | Cápsula ELE. Pero y perro (Svieta y Patri) → `/pronunciacion` | Cápsula ELE. «¿Por qué decimos "se me olvidó"?» (Eduardo) → `/gramatica/b2-se-inv` |
| 9 | Fallo de despegue. «Si tendría tiempo» → «Si tuviera tiempo» (Marcelo y Candela) → `/gramatica/b2-si` | Misión gramática. Las condicionales, B2 (Jorge y Candela) → `/gramatica-inductiva/b2-si` | Cuenta atrás. «Aunque llueve» o «aunque llueva» (Giusi) → `/gramatica/b2-aunque` | Diario de a bordo, versión corta. Una entrevista de trabajo en Panamá (Odair) → `/efe` |
| 10 | Cápsula ELE. *Ahorita*, *cafecito* y otros diminutivos (Candela) → `/gramatica/b2-apreciativos` | Diario de a bordo. Eduardo prepara la prueba oral del DELE (Eduardo y Svieta) → `/dele` | POV. «Tu amiga de Lima te llama "pata"» (Svieta) → `/variedades` | Pequeños ELEnautas. Canción original de los días de la semana (Patri) → `/infantil` |
| 11 | Cápsula ELE. Deber y deber de (Eduardo y Marcelo) → `/gramatica/c1-modales` | Misión gramática. Marcadores del discurso, C1 (Jorge y Candela) → `/gramatica-inductiva/c1-marcadores` | Fallo de despegue. «Pienso de que» → «Pienso que» (Odair y Candela) → `/gramatica/c1-dequeismo` | Sube de nivel. Opinar de A1 a C1 (Candela y Giusi) → `/gramatica-funcional/opinar` |
| 12 | Cuenta atrás. Los cinco fallos de la temporada (Marcelo y Svieta) → `/cuestionarios` | Especial. «Doce semanas a bordo», repaso, respuestas de la comunidad y el gran «¿Lo encuentras?» (los ocho) → `/autoaprendizaje` | Para tu clase, versión corta. Material gratis para empezar el trimestre (Jorge) → `/materiales` | Ocho ventanas. Felicitar en ocho ciudades (los ocho) → `/gramatica-funcional/felicitar` |

Comprobaciones del calendario. Todos los identificadores existen en los datos de la plataforma (`gramatica-inductiva/*.js`, `gramatica-cognitiva.js`, `gramatica-ampliada.js` y `funciones.js`). Los ocho personajes aparecen al menos una vez cada dos semanas. Los niveles avanzan de A1 a C1 y cada semana tiene al menos un vídeo útil para el profesorado.

Revisión de datos. Al final de las semanas 4 y 8 se comparan los KPI del estudio de mercado y se ajustan las series. Una serie que quede por debajo de la mediana del canal durante cuatro semanas seguidas se replantea.

## 14. Lista de comprobación antes de publicar

- [ ] El guion y el texto en pantalla los han revisado dos docentes.
- [ ] El nivel del PCIC es correcto y el español es natural para ese nivel.
- [ ] No hay letras de canciones, música con derechos ni material ajeno.
- [ ] La música está en el registro de licencias.
- [ ] Los subtítulos están revisados y son literales.
- [ ] El doblaje automático de YouTube está desactivado.
- [ ] El astronauta aparece una vez y su posición está anotada.
- [ ] El enlace lleva a la lección correcta y tiene parámetros UTM.
- [ ] La descripción incluye el nivel, la música, la línea © y las etiquetas (cinco como máximo).
- [ ] Los vídeos infantiles están marcados como contenido para niños.
- [ ] No hay estereotipos, burlas ni datos personales de nadie del público.
- [ ] El logotipo es el definitivo.
- [ ] Cada plataforma recibe el archivo limpio, sin marcas de agua de otra aplicación.

## 15. Fuentes de las normas de plataforma citadas

- Ayuda de YouTube. [Use automatic dubbing](https://support.google.com/youtube/answer/15569972)
- Ayuda de YouTube. [A/B test titles and thumbnails](https://support.google.com/youtube/answer/16391400)
- Ayuda de YouTube. [Tips to find safe music](https://support.google.com/youtube/answer/15577610)
- Ayuda de YouTube. [Use music and sound effects from the Audio Library](https://support.google.com/youtube/answer/3376882)
- Ayuda de YouTube. [Frequently asked questions about "made for kids"](https://support.google.com/youtube/answer/9684541)
- Ayuda de YouTube. [Disclosing use of altered or synthetic content](https://support.google.com/youtube/answer/14328491)
- YouTube. [Related videos traffic guide](https://blog.youtube/creator-and-artist-stories/youtube-related-videos-traffic-guide/)
- Social Media Today (diciembre de 2025). [Instagram implements new limits on hashtag use](https://www.socialmediatoday.com/news/instagram-implements-new-limits-on-hashtag-use/808309/)
- Business Today (19/12/2025). [Instagram limits hashtag usage to just 5 per reel and post](https://www.businesstoday.in/technology/news/story/no-more-hashtag-stuffing-instagram-limits-hashtag-usage-to-just-5-per-reel-and-post-507444-2025-12-19)
- MacMagazine (20/01/2025). [Instagram ganha reels de até 3 minutos e grade de posts retangulares](https://macmagazine.com.br/post/2025/01/20/instagram-ganha-reels-de-ate-3-minutos-e-grade-de-posts-retangulares/)

Las demás fuentes (duraciones, frecuencia, competidores, públicos y monetización) están en el apartado 12 del [estudio de mercado](estudio-de-mercado-videos.md).
