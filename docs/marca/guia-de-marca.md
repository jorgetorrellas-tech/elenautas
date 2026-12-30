# ELEnautas · Identidad visual

**Eslogan principal.** Español de otro planeta
**Llamada a la acción y hashtag.** #DespegaEnEspañol
**Versión institucional (profesorado, centros, convenios).** Explora el universo del español
**Usuario en redes.** @elenautas (el mismo nombre en Instagram y en TikTok)

---

## 1. El símbolo y su historia

El símbolo se llama **Ñauta**. Es un astronauta de piedra dorada con una gran tilde roja que flota sobre el casco. Esa tilde es la de la eñe, la letra más característica del español, de modo que el astronauta lleva el idioma sobre la cabeza.

Se inspira en el astronauta tallado en la **Puerta de Ramos de la Catedral Nueva de Salamanca**. Durante la restauración de 1992 se añadió a la decoración plateresca como símbolo del siglo XX. Es un astronauta pequeño, con escafandra, casco redondo, tubos de respiración y botas, que flota con las piernas dobladas entre hojas y tallos de piedra. Muy cerca hay otra figura que se come un helado. Buscarlo es un juego que encanta a quienes visitan la ciudad, igual que buscar la rana en la fachada de la Universidad. Ese juego nos regala la historia viral de la marca, **«¿Lo encuentras?»**.

El dibujo es original, trazado desde cero con formas geométricas. No calca ninguna fotografía ni reproduce la talla. Tampoco toma nada del toro de Osborne, de la NASA ni de otras marcas. Del toro solo aprendemos la estrategia, que consiste en tener una silueta plana, de una sola tinta, reconocible de lejos y que funcione como pegatina, sello o camiseta. Esa función la cumple `mark-mono.svg`.

Qué cuenta cada parte del símbolo

- **El oro** es la piedra de Villamayor, la que da a Salamanca el sobrenombre de «la ciudad dorada».
- **La tilde roja** es la eñe y el acento del español. Su trazo es de pincel, grueso en el centro y fino en las puntas.
- **El visor con dos ojos** convierte al astronauta en mascota para niñas, niños y adolescentes sin necesidad de dibujar una boca de dibujos animados.
- **El tubo corrugado** que va del cuello al pecho evoca los tubos de respiración de la talla de 1992.
- **El panel del pecho**, con una luz roja y otra amarilla, es un guiño discreto a los colores de España.
- **El emblema** (`emblem.svg`) muestra al astronauta de cuerpo entero, flotando con las rodillas dobladas, como en la catedral, y saludando con la mano. Lo rodean una moldura de cordón y dos ramas de vid platerescas cuyos zarcillos se enroscan como tildes.

Sistema de piezas

| Pieza | Uso |
|---|---|
| `mark.svg` (busto) | Cabecera, cabecera compacta, pie de página, fichas impresas |
| `favicon.svg` (casco y tilde) | Pestaña del navegador y espacios de 16 a 32 px |
| `mark-mono.svg` (una tinta, `currentColor`) | Sello ©, bordados, vinilo, camisetas, grabados y fondos fotográficos |
| `emblem.svg` (cuerpo entero) | Pegatinas, merchandising, portadas de vídeo, imagen para compartir y tamaños de 128 px en adelante |
| `watermark.svg` | Fondo en mosaico de fichas y materiales imprimibles |
| `icono-512.png`, `apple-touch-icon.png` | Icono de aplicación y avatar redondo de Instagram y TikTok |
| `og-elenautas.png` | Vista previa al compartir enlaces (1200 × 630) |

---

## 2. Colores

| Nombre | HEX | Función |
|---|---|---|
| Oro Villamayor | `#d9a03f` | Casco, piedra, moldura del emblema |
| Oro traje | `#c98d2e` | Traje y hombros |
| Oro hondo | `#a8701f` | Cuello, guantes, botas, sombras |
| Oro texto | `#8a5a14` | Lema en versalitas sobre fondos claros |
| Noche | `#151a33` | Contorno del símbolo, texto «nautas», visor |
| Noche fondo | `#0b1130` | Fondos oscuros |
| Cielo | `#1c2654` | Cielo del emblema (permite ver el contorno) |
| Rojo | `#e4002b` | Tilde, «ELE», pie de página |
| Amarillo | `#ffd200` | Fondo del avatar y del icono, «ELE» sobre rojo o noche |
| Crema | `#fff6dc` / `#fff3dc` | Ojos y borde troquelado de las pegatinas |

Los acentos secundarios del sitio (rosa `#ff3d8b`, cian `#00b5d6`, verde `#14b86a` y violeta `#9b3fd1`) se reservan para la interfaz y los ejercicios. No forman parte del símbolo.

Contraste (WCAG)

- «nautas» en noche sobre blanco 17,1:1 y sobre `#e8f5fd` 15,4:1.
- «ELE» en rojo sobre blanco 4,9:1 y sobre `#e8f5fd` 4,4:1. Es texto grande y en negrita, así que basta con 3:1.
- El lema en oro texto `#8a5a14` alcanza 5,9:1 sobre blanco y 5,3:1 sobre `#e8f5fd`. Por eso cumple AA incluso en tamaño pequeño. **No uses el oro Villamayor `#d9a03f` para textos sobre blanco**, ya que solo llega a 2,3:1.
- Sobre el rojo del pie, el blanco da 4,9:1 y el amarillo 3,3:1. El amarillo solo debe usarse en texto grande, como «ELE».
- Sobre noche `#151a33`, el amarillo da 11,8:1 y el blanco 17,1:1. Sobre noche fondo `#0b1130`, 12,7:1 y 18,5:1.
- La tilde roja se pierde sobre el rojo. En el pie de página el símbolo va siempre en su **placa blanca** (CSS incluido en `wordmark.html`). Sobre fondos noche se usa una placa crema circular.

---

## 3. Tipografía

Solo se usan las fuentes que ya sirve la plataforma (licencia SIL OFL).

- **Alegreya 800** para el logotipo «ELEnautas» y los titulares. Alegreya 500 en cursiva sirve para frases destacadas como «de otro planeta».
- **Alegreya Sans 700** en versalitas (`font-variant-caps: all-small-caps`) con un espaciado de 0,11 em para el lema.
- **Atkinson Hyperlegible 400 y 700** para fichas, ejercicios y textos largos. Es la más legible para lectores principiantes y para personas con baja visión.

En el logotipo, «ELE» va en rojo y «nautas» en noche sobre fondos claros. Sobre rojo o noche, «ELE» pasa a amarillo y «nautas» a blanco.

---

## 4. Espacio de respeto y tamaños mínimos

**Espacio de respeto.** Alrededor del símbolo hay que dejar libre, como mínimo, la altura de la tilde (unos 12 px cuando el símbolo mide 64 px, es decir, un 20 % de su alto). Entre el símbolo y el logotipo la separación es de 10 px en la cabecera y de 8 px en móvil, ya definida en el CSS.

| Pieza | Mínimo en pantalla | Mínimo impreso |
|---|---|---|
| `mark.svg` | 24 px | 8 mm |
| `favicon.svg` | 16 px | no se imprime |
| `mark-mono.svg` | 16 px | 6 mm |
| `emblem.svg` | 128 px | 30 mm |
| Logotipo con lema | 160 px de ancho | 40 mm de ancho |

Por debajo de 24 px se usa siempre `favicon.svg`, que elimina el cuerpo, el tubo y las luces y engorda la tilde.

---

## 5. Sí y no

**Sí**

- Usar el busto en la cabecera y el emblema de cuerpo entero en pegatinas, vídeos y merchandising.
- Poner el símbolo sobre su placa blanca en el pie rojo y sobre una placa crema en fondos oscuros.
- Usar la versión de una tinta para sellos, bordados, vinilos y la marca de agua.
- Animar la mascota con gestos sencillos. Puede parpadear, hacer bailar la tilde, saludar con el guante o girar despacio. La animación del juego «¿Lo encuentras?» consiste en esconder al astronauta entre el follaje del emblema y revelarlo al final.
- Para materiales institucionales, usar la variante sin ojos (el visor solo con el brillo), que basta con quitar las dos elipses de los ojos en `mark.svg`, junto con el lema «Explora el universo del español».

**No**

- No cambies los colores del oro ni pongas la tilde en otro color que no sea rojo, amarillo, blanco o el color único de la versión mono.
- No pegues la tilde al casco ni la inclines tanto que parezca un tupé. Debe flotar separada, encima del casco.
- No pongas el símbolo a color directamente sobre el rojo del pie, porque la tilde desaparece.
- No deformes ni estires el busto, no le añadas sombras ni degradados y no lo encierres en otras formas que no sean la placa o el círculo del avatar.
- No lo combines con el toro de Osborne, con logotipos de agencias espaciales ni con otras marcas.
- No escribas «Elenautas», «ELE-nautas» ni «EleNautas». La forma correcta es **ELEnautas**.

---

## 6. Derechos de autor y marca de agua

- **Pie de la web.** «© 2026 ELEnautas · Todos los derechos reservados», junto a los enlaces a @elenautas.
- **Fichas y PDF.** Un pie con el símbolo mono, «© 2026 ELEnautas» y el aviso «Material para uso en el aula», además del mosaico de `watermark.svg` de fondo.
- **Vídeos.** El símbolo mono semitransparente en una esquina y «© ELEnautas · @elenautas» en la tarjeta final.
- **Imágenes para redes.** «@elenautas» pequeño en una esquina, nunca encima del contenido didáctico.

`watermark.svg` es una loseta de 240 × 240 con dos astronautas mono girados -30° y el símbolo ©. Ya trae la opacidad aplicada (7 %) en azul noche. Se usa como fondo con `background: url(watermark.svg) repeat; background-size: 150px;` y no estorba la lectura ni la impresión en blanco y negro. Si un material necesita una marca aún más suave, basta con bajar el tamaño de la loseta o añadir `opacity` al contenedor.

---

## 7. Código para el sitio

`wordmark.html` contiene el CSS listo para copiar en tres versiones, con su muestra renderizada.

1. Cabecera clara (`.logo .lmark`, `.lword`, `.l1`, `.l2`, `small`), con colores fijos y adaptación a móvil por debajo de 600 px. Al pasar el ratón, la tilde baila (se desactiva si la persona usuaria ha pedido reducir el movimiento).
2. Cabecera compacta (`.hdmlogo b` con `<i>ELE</i>nautas`).
3. Pie sobre rojo (`.flogo`, `.flogo .lmark`, `.flogo b`) con la placa blanca y la sombra amarilla.

La tilde de `mark.svg` lleva `class="ti"` para poder animarla o recolorearla desde CSS cuando el símbolo va incrustado en la página.
