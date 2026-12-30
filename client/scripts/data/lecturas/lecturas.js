/* ELEnautas · Lecturas literarias de A2 a C1 */
const U=[
{id:'platero',lv:'A2',au:'jrj',mis:'mascota',spine:'Platero y yo',short:'J. R. Jiménez',obra:'Platero y yo (guía de lectura)',autor:'Juan Ramón Jiménez',pais:'España',anio:'1914',gen:'Prosa poética',frag:'Guía de lectura: el libro está protegido por derechos de autor; lee el capítulo I, «Platero», en tu edición',fic:'ser-estar',guia:true,
foco:'Ser para definir, estar para situar',pcic:'Gramática: usos de ser y estar · Referentes culturales, productos y creaciones culturales (aproximación)',mcer:'Leer por placer · Expresar una reacción personal',
pre:['¿Tienes o has tenido un animal? ¿Cómo es?','Mira el título: ¿quién crees que es Platero?'],verse:false,
tx:`Esta es una guía, no el texto de Juan Ramón Jiménez: Platero y yo está protegido por derechos de autor. Búscalo en una biblioteca o en tu edición y lee el capítulo I, «Platero».

El capítulo empieza con un retrato muy famoso: «Platero es pequeño, peludo, suave». Con tres adjetivos, el narrador nos dice cómo es su {burro|animal parecido a un caballo pequeño, con orejas largas}. Después lo compara con cosas blandas, como el {algodón|fibra blanca y muy suave}, y compara sus ojos negros con piedras y con {escarabajos|insectos con caparazón duro} brillantes.

Luego Platero se mueve: se va solo al {prado|campo con hierba}, toca las flores con el {hocico|nariz y boca de un animal} y vuelve con un paso alegre cuando el narrador lo llama por su nombre. Después sabemos qué frutas le gustan y, al final del capítulo, cómo lo miran los hombres del pueblo.

Al leer, fíjate en dos cosas: los adjetivos con ser, que dicen cómo es Platero, y los verbos en presente, que cuentan qué hace. Busca también las comparaciones con como.`,
ctx:'Platero y yo es un libro de prosa poética: capítulos breves sobre un burro y su dueño en Moguer, un pueblo de Andalucía. Es una de las obras españolas más leídas y traducidas del siglo XX.',
gt:'Ser para decir cómo es; estar para decir dónde y cómo está',gx:'Juan Ramón usa ser para lo que define a Platero: es pequeño, es peludo, sus ojos son duros. Son rasgos que lo identifican, como en una ficha. Cuando el burro se mueve, cambia de lugar: se va al prado, viene a mí. Para situarlo usaríamos estar: Platero está en el prado.',
ej:[
 {t:'choice',tit:'¿Has entendido el texto?',hint:'Vuelve a leer el texto y busca la información.',items:[
  {q:'Platero es un burro grande y fuerte.',o:VF,c:1,fb:'Falso: es pequeño, peludo y suave.'},
  {q:'Tiene los ojos negros y brillantes.',o:VF,c:0,fb:'Verdadero: el narrador los compara con piedras negras y con escarabajos brillantes.'},
  {q:'Cuando el narrador lo llama, Platero no viene.',o:VF,c:1,fb:'Falso: vuelve con un paso alegre.'}]},
 {t:'choice',tit:'Palabras del texto',hint:'Toca las palabras resaltadas del texto para ver su significado.',items:[
  {q:'peludo',o:['con mucho pelo','muy pequeño','sin huesos'],c:0,fb:'Peludo viene de pelo.'},
  {q:'hocico',o:['la nariz y la boca de un animal','una flor amarilla','un insecto'],c:0,fb:'Platero toca las flores con el hocico.'},
  {q:'prado',o:['campo con hierba','río','casa'],c:0,fb:'Platero se va solo al prado.'}]},
 {t:'choice',tit:'¿Ser o estar?',hint:'¿Dices cómo es Platero (un rasgo) o dónde y cómo está ahora?',items:[
  {q:'Platero ___ pequeño y peludo.',o:['es','está'],c:0,fb:'Es: pequeño y peludo son rasgos que lo definen.'},
  {q:'Ahora Platero ___ en el prado.',o:['es','está'],c:1,fb:'Está: situamos a Platero en un lugar.'},
  {q:'Sus ojos ___ negros como el azabache.',o:['son','están'],c:0,fb:'Son: el color de los ojos es una característica.'},
  {q:'Después de correr, Platero ___ cansado.',o:['es','está'],c:1,fb:'Está: es un estado, el resultado de correr.'}]},
 {t:'sort',tit:'¿Cómo es Platero y qué hace?',hint:'Los adjetivos describen; los verbos cuentan acciones.',cats:['Cómo es','Qué hace'],items:[{q:'pequeño',c:0},{q:'se va al prado',c:1},{q:'suave',c:0},{q:'toca las flores con el hocico',c:1},{q:'peludo',c:0},{q:'vuelve con un paso alegre',c:1}],fb:'Juan Ramón alterna el retrato (ser + adjetivo) y las acciones en presente: vemos a Platero como es y como vive.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Mi burro es pequeño y peludo.','Ahora está en el prado.','Cuando lo llamo, viene con un paso alegre.'],fb:'Escuchar y escribir fija la ortografía y el ritmo de la frase.'}],
task:'Describe a un animal o a un objeto que quieres, como Juan Ramón: tres rasgos con ser, una comparación con como («sus ojos son negros como...») y dónde está ahora, con estar.',
cando:['Puedo entender una descripción breve de un animal o de una persona.','Puedo describir algo que quiero con adjetivos sencillos.','Puedo decir qué me hace sentir un texto: me gusta, me recuerda a...'],
links:[{k:'Libro',t:'Platero y yo en tu biblioteca',u:'https://www.google.com/search?q=Platero+y+yo+Juan+Ram%C3%B3n+Jim%C3%A9nez+biblioteca'},{k:'Lugar',t:'Casa Museo Zenobia y Juan Ramón Jiménez, en Moguer',u:'https://www.spain.info/es/lugares-interes/casa-museo-zenobia-juan-ramon-jimenez/'}]},

{id:'rima21',lv:'A2',au:'becquer',mis:'becquer',spine:'Rima XXI',short:'G. A. Bécquer',obra:'Rima XXI',autor:'Gustavo Adolfo Bécquer',pais:'España',anio:'1871',gen:'Lírica',frag:'Rimas, XXI',fic:'ser-estar',
foco:'Definir con ser; los pronombres me lo',pcic:'Gramática: ser en definiciones, pronombres átonos · Referentes culturales, Romanticismo (aproximación)',mcer:'Leer por placer · Escritura creativa',
pre:['¿Qué es para ti la poesía? Escribe una sola palabra.','¿Cuándo hacemos preguntas que no necesitan respuesta?'],verse:true,
tx:`¿Qué es poesía?, dices mientras {clavas|fijas con fuerza, como un clavo}
en mi {pupila|círculo negro del centro del ojo} tu pupila azul.
¿Qué es poesía? ¿Y tú me lo preguntas?
Poesía... eres tú.`,
ctx:'Bécquer es el gran poeta del Romanticismo español. Sus Rimas son poemas breves y musicales sobre el amor y la poesía. Se publicaron en 1871, un año después de su muerte.',
gt:'Definir es identificar: «Poesía... eres tú»',gx:'Para definir, el español usa ser: colocamos algo en una clase o le damos un nombre. Bécquer juega con esa estructura: la definición de poesía no es una idea abstracta, es una persona. Fíjate también en me lo preguntas: me es la persona que recibe la pregunta y lo es la pregunta misma.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Busca quién habla y a quién.',items:[
  {q:'La persona amada tiene los ojos azules.',o:VF,c:0,fb:'Verdadero: «tu pupila azul».'},
  {q:'El poeta no sabe qué es la poesía.',o:VF,c:1,fb:'Falso: lo sabe muy bien, la poesía es la persona amada.'},
  {q:'El poema es muy largo.',o:VF,c:1,fb:'Falso: tiene solo cuatro versos.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Piensa en la imagen: dos personas que se miran.',items:[
  {q:'clavar la mirada',o:['mirar fijamente','cerrar los ojos','llorar'],c:0,fb:'Clavar: fijar algo con fuerza, como un clavo.'},
  {q:'pupila',o:['el círculo negro del centro del ojo','una flor','una ventana'],c:0,fb:'Las dos pupilas se encuentran: es una mirada muy cercana.'},
  {q:'«¿Y tú me lo preguntas?»: el tono es de...',o:['sorpresa cariñosa','enfado','aburrimiento'],c:0,fb:'El poeta se sorprende: la respuesta está delante de ella.'}]},
 {t:'choice',tit:'Entiende las formas',hint:'Busca quién habla (yo) y a quién se dirige (tú).',items:[
  {q:'¿Quién pregunta «qué es poesía»?',o:['el poeta','la persona amada','un profesor'],c:1,fb:'La persona amada pregunta (dices) y el poeta responde.'},
  {q:'En «¿Y tú me lo preguntas?», lo significa...',o:['qué es poesía','tu pupila','el poema'],c:0,fb:'Lo recoge la pregunta anterior: me preguntas qué es poesía.'},
  {q:'Para definir algo usamos...',o:['ser: «Poesía eres tú»','estar: «Poesía estás tú»'],c:0,fb:'Ser identifica: da un nombre o una clase a algo.'}]},
 {t:'order',tit:'Ordena los versos del poema',lines:['¿Qué es poesía?, dices mientras clavas','en mi pupila tu pupila azul.','¿Qué es poesía? ¿Y tú me lo preguntas?','Poesía... eres tú.'],fb:'Pregunta, pregunta repetida y respuesta: el poema es un pequeño diálogo.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['¿Qué es poesía?','¿Y tú me lo preguntas?','Poesía... eres tú.'],fb:'Fíjate en los signos de interrogación: en español se abren y se cierran.'}],
task:'Escribe tu rima con este modelo: «¿Qué es ___?, dices mientras ___. ¿Qué es ___? ¿Y tú me lo preguntas? ___... eres tú». Puedes cambiar poesía por música, casa, verano...',
cando:['Puedo entender un poema muy breve con ayuda del glosario.','Puedo hacer y responder preguntas de definición: ¿Qué es...?','Puedo escribir un texto creativo sencillo a partir de un modelo.'],
links:[{k:'Texto',t:'Rimas de Bécquer en Wikisource',u:ws('Rimas Bécquer')},{k:'Vídeo',t:'Otros recitados de la Rima XXI',u:yt('Rima XXI Bécquer recitada')}]},

{id:'marti',lv:'A2',au:'marti',mis:'cancion',spine:'Versos sencillos',short:'José Martí',obra:'Versos sencillos',autor:'José Martí',pais:'Cuba',anio:'1891',gen:'Lírica',frag:'Versos sencillos, I (primeras estrofas)',fic:'perspectiva',
foco:'Ir y venir: la perspectiva de quien habla',pcic:'Gramática: ser de (origen), verbos de movimiento · Referentes culturales, Cuba (aproximación)',mcer:'Leer por placer · Escritura creativa (autorretrato)',
pre:['¿De dónde eres? ¿De dónde vienes y adónde vas en la vida?','¿Conoces la canción «Guantanamera»?'],verse:true,
tx:`Yo soy un hombre {sincero|que dice la verdad}
de donde crece la {palma|palmera; en Cuba, la palma real es un símbolo nacional},
y antes de morirme quiero
echar mis versos del alma.

Yo vengo de todas partes,
y hacia todas partes voy:
arte soy entre las artes,
en los montes, monte soy.`,
ctx:'Con versos de este poema se hizo la canción «Guantanamera», conocida en todo el mundo. Martí explica en el prólogo que escribió estos versos sencillos para descansar, lejos de la ciudad, después de un invierno difícil.',
gt:'Vengo y voy: el centro es quien habla',gx:'Ir y venir dependen de dónde está la persona que habla. «Yo vengo de todas partes»: el movimiento termina donde está el poeta. «Hacia todas partes voy»: el movimiento sale de él. Venir es hacia mí; ir, desde mí hacia otro lugar. Y para el origen y la identidad, ser: soy de donde crece la palma.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Lee las dos estrofas otra vez.',items:[
  {q:'El poeta dice que es sincero.',o:VF,c:0,fb:'Verdadero: «Yo soy un hombre sincero».'},
  {q:'El poeta viene de un solo lugar.',o:VF,c:1,fb:'Falso: viene de todas partes.'},
  {q:'Quiere escribir sus versos antes de morir.',o:VF,c:0,fb:'Verdadero: «antes de morirme quiero echar mis versos del alma».'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Piensa en el sentido general del poema.',items:[
  {q:'sincero',o:['que dice la verdad','que tiene miedo','que viaja mucho'],c:0,fb:'Una persona sincera no miente.'},
  {q:'echar los versos del alma',o:['decir lo que siente de verdad','tirar papeles','olvidar poemas'],c:0,fb:'Los versos salen de dentro, del alma.'},
  {q:'el monte',o:['una montaña pequeña con árboles','el mar','una ciudad'],c:0,fb:'«En los montes, monte soy»: el poeta se funde con la naturaleza.'}]},
 {t:'choice',tit:'¿Ir o venir?',hint:'Sitúate en el lugar de quien habla: ¿el movimiento va hacia ti o sale de ti?',items:[
  {q:'«Yo vengo de todas partes»: el movimiento va...',o:['hacia el lugar del poeta','lejos del poeta'],c:0,fb:'Venir: hacia donde está quien habla.'},
  {q:'Estás en casa y llamas a un amigo: «¿Por qué no ___ a mi casa esta tarde?»',o:['vienes','vas'],c:0,fb:'Vienes: el movimiento termina donde estoy yo.'},
  {q:'Desde Madrid dices: «Mañana ___ a La Habana».',o:['vengo','voy'],c:1,fb:'Voy: me muevo hacia otro lugar, lejos de aquí.'},
  {q:'«Soy ___ donde crece la palma»: para el origen usamos...',o:['ser de','estar de'],c:0,fb:'Ser de + lugar: el origen forma parte de la identidad.'}]},
 {t:'sort',tit:'Identidad o movimiento',hint:'Ser presenta quién es; venir e ir, cómo se mueve.',cats:['Identidad (soy)','Movimiento (vengo, voy)'],items:[{q:'soy un hombre sincero',c:0},{q:'vengo de todas partes',c:1},{q:'arte soy entre las artes',c:0},{q:'hacia todas partes voy',c:1},{q:'en los montes, monte soy',c:0}],fb:'El poeta se define (soy) y se mueve (vengo, voy): es de un lugar y de todos a la vez.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Yo soy un hombre sincero','de donde crece la palma.','Yo vengo de todas partes.'],fb:'¡Ya puedes cantar el comienzo de «Guantanamera»!'}],
task:'Autorretrato en versos sencillos: cuatro versos cortos sobre ti con «Yo soy...», «de donde...», «Yo vengo de...» y «hacia... voy».',
cando:['Puedo presentarme: quién soy, de dónde vengo, adónde voy.','Puedo reconocer en un poema información personal sencilla.','Puedo relacionar un poema con una canción popular.'],
links:[{k:'Texto',t:'Versos sencillos en Wikisource',u:ws('Versos sencillos Martí')},{k:'Vídeo',t:'Recitados de «Yo soy un hombre sincero»',u:yt('Yo soy un hombre sincero Martí recitado')}]},

{id:'lazarillo',lv:'B1',au:'anon',mis:'cine',spine:'Lazarillo de Tormes',short:'Anónimo',obra:'Lazarillo de Tormes',autor:'Anónimo',pais:'España',anio:'1554',gen:'Novela picaresca',frag:'Tratado primero (comienzo)',fic:'pasados',
foco:'Imperfecto para el escenario, indefinido para los hechos',pcic:'Gramática: contraste de pretéritos · Referentes culturales, la novela picaresca (profundización)',mcer:'Expresar una reacción personal · Narrar experiencias',
pre:['¿Qué sabes de tu nacimiento? ¿Hay alguna historia familiar sobre ese día?','Un pícaro es un personaje pobre y astuto que sobrevive engañando. ¿Conoces alguno en el cine o en las series?'],verse:false,
tx:`Pues sepa {Vuestra Merced|tratamiento de respeto antiguo; de esta fórmula viene «usted»}, ante todas cosas, que a mí llaman Lázaro de Tormes, hijo de Tomé González y de Antona Pérez, naturales de Tejares, {aldea|pueblo pequeño} de Salamanca. Mi nacimiento fue dentro del río Tormes, por la cual causa tomé el {sobrenombre|nombre añadido; aquí, «de Tormes»}; y fue de esta manera: mi padre, que Dios perdone, tenía cargo de {proveer|llevar lo necesario a} una {molienda|lugar donde se muele el trigo} de una {aceña|molino de agua} que está ribera de aquel río, en la cual fue {molinero|persona que trabaja en un molino} más de quince años; y, estando mi madre una noche en la aceña, {preñada|embarazada} de mí, {tomole el parto|empezó a dar a luz} y {pariome|me dio a luz} allí. De manera que con verdad me puedo decir nacido en el río.`,
ad:`Me llamo Lázaro de Tormes. Mis padres eran Tomé González y Antona Pérez, de Tejares, un pueblo de Salamanca. Nací dentro del río Tormes y por eso me llamo así.

Mi padre trabajaba en un {molino|edificio con una máquina para hacer harina} de agua junto al río; allí fue molinero más de quince años. Una noche, mi madre estaba en el molino, embarazada de mí, y allí nací. Por eso puedo decir que nací en el río.`,
ctx:'Es la primera novela picaresca: un niño pobre cuenta su vida en primera persona, de amo en amo (un ciego, un clérigo, un escudero...). Su ironía y su realismo abren el camino de la novela moderna.',
gt:'Dentro de la escena o fuera de ella',gx:'Lázaro cuenta dos cosas distintas. Los hechos de su historia, vistos completos desde fuera: fue, tomé, pariome. Y el escenario en el que ocurren, visto desde dentro, sin principio ni final: tenía cargo, estaba (estando) en la aceña. Con el imperfecto, la cámara está dentro de la escena; con el indefinido, vemos el hecho entero.',
ej:[
 {t:'choice',tit:'¿Has entendido el texto?',hint:'Puedes leer la versión adaptada.',items:[
  {q:'Lázaro nació en una casa de Salamanca.',o:VF,c:1,fb:'Falso: nació dentro del río Tormes, en un molino.'},
  {q:'Su padre trabajaba en un molino.',o:VF,c:0,fb:'Verdadero: fue molinero más de quince años.'},
  {q:'Lázaro toma su nombre del lugar donde nació.',o:VF,c:0,fb:'Verdadero: «de Tormes», por el río.'}]},
 {t:'choice',tit:'Palabras del texto',hint:'Toca las palabras resaltadas.',items:[
  {q:'aceña',o:['molino de agua','iglesia','escuela'],c:0,fb:'Una aceña muele el trigo con la fuerza del río.'},
  {q:'Vuestra Merced',o:['tratamiento de respeto, origen de «usted»','un nombre propio','un pueblo'],c:0,fb:'Vuestra merced se fue acortando hasta dar usted.'},
  {q:'aldea',o:['pueblo pequeño','ciudad grande','río'],c:0,fb:'Tejares era una aldea de Salamanca.'}]},
 {t:'sort',tit:'¿Escenario o hecho?',hint:'Escenario: cómo era la situación. Hecho: qué pasó.',cats:['Escenario (imperfecto)','Hecho (indefinido)'],items:[{q:'mi padre tenía cargo de una molienda',c:0},{q:'tomé el sobrenombre',c:1},{q:'mi madre estaba en la aceña',c:0},{q:'pariome allí',c:1},{q:'mis padres eran de Tejares',c:0},{q:'fue molinero más de quince años',c:1}],fb:'Fíjate en «fue molinero más de quince años»: aunque dura mucho, el narrador lo cierra con un límite y lo ve completo. La duración no decide; decide la mirada.'},
 {t:'choice',tit:'Cuenta la historia de Lázaro',hint:'¿Describes la situación o cuentas lo que pasó?',items:[
  {q:'Una noche, mi madre ___ en el molino.',o:['estaba','estuvo'],c:0,fb:'Estaba: describimos la situación en la que ocurre el hecho.'},
  {q:'Esa noche ___ Lázaro.',o:['nacía','nació'],c:1,fb:'Nació: es el hecho, completo, que hace avanzar la historia.'},
  {q:'Su padre ___ molinero más de quince años.',o:['era','fue'],c:1,fb:'Fue: el texto marca un periodo cerrado y lo ve completo, desde fuera. Con era lo veríamos desde dentro, como descripción.'},
  {q:'Mientras el padre ___, la familia vivía junto al río.',o:['trabajaba','trabajó'],c:0,fb:'Trabajaba: mientras abre un escenario y nos coloca dentro de la escena.'}]},
 {t:'gap',tit:'Completa con imperfecto o indefinido',hint:'Escenario, imperfecto; hecho, indefinido.',items:[
  {q:'Una noche mi madre ___ en la aceña. (estar)',a:['estaba'],fb:'Imperfecto: escenario.'},
  {q:'Allí ___ yo una noche de invierno. (nacer)',a:['nací'],fb:'Indefinido: hecho.'},
  {q:'Mi padre ___ cargo de una molienda. (tener)',a:['tenía'],fb:'Imperfecto: situación.'},
  {q:'Por eso ___ el sobrenombre de Tormes. (tomar, yo)',a:['tomé'],fb:'Indefinido: hecho completo.'}]}],
task:'Cuenta, como Lázaro, cómo y dónde naciste o una historia de tu familia. Separa el escenario (imperfecto: dónde estaban, qué hacían) y los hechos (indefinido: qué pasó). Entre ocho y diez líneas.',
cando:['Puedo entender la estructura de un relato: situación y acontecimientos.','Puedo contar una historia personal combinando imperfecto e indefinido.','Puedo explicar qué es un pícaro y compararlo con personajes actuales.'],
links:[{k:'Texto completo',t:'Proyecto Gutenberg: edición de Burgos, 1554',u:'https://www.gutenberg.org/ebooks/320'},{k:'Texto',t:'Wikisource: El Lazarillo de Tormes',u:'https://es.wikisource.org/wiki/El_Lazarillo_de_Tormes'},{k:'Audiolibro',t:'LibriVox: busca la versión leída en español',u:'https://librivox.org/'}]},

{id:'golondrinas',lv:'B1',au:'becquer',mis:'recita',spine:'Rima LIII',short:'G. A. Bécquer',obra:'Rima LIII',autor:'Gustavo Adolfo Bécquer',pais:'España',anio:'1871',gen:'Lírica',frag:'Rimas, LIII (primeras estrofas)',fic:'pasados',
foco:'Futuro de predicción; aquel y la distancia en el tiempo',pcic:'Gramática: futuro simple, pretéritos, demostrativos · Referentes culturales, Romanticismo (profundización)',mcer:'Expresar una reacción personal · Escritura creativa',
pre:['¿Qué cosas vuelven cada año: estaciones, pájaros, fiestas?','¿Hay cosas que no vuelven nunca?'],verse:true,
tx:`Volverán las oscuras {golondrinas|pájaros que regresan cada primavera}
en tu balcón sus {nidos|casas que construyen los pájaros} a colgar,
y otra vez con el ala a sus {cristales|vidrios de la ventana}
jugando llamarán.

Pero aquellas que el vuelo {refrenaban|detenían, frenaban}
tu hermosura y mi {dicha|felicidad} a contemplar,
aquellas que aprendieron nuestros nombres...
ésas... ¡no volverán!`,
ctx:'Es una de las rimas más famosas de Bécquer. Cada estrofa empieza con una promesa (volverán) y termina con una negación (no volverán): la naturaleza se repite; el amor vivido, no.',
gt:'Volverán / refrenaban / aprendieron: tres miradas sobre el tiempo',gx:'Volverán es futuro de predicción: el poeta está seguro de que las golondrinas regresarán. Para el pasado hay dos miradas: refrenaban presenta lo que hacían, repetido, como una escena; aprendieron, un hecho completo. Y fíjate en aquellas: aquel señala lo más lejano, también en el tiempo y en la memoria.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Compara la primera estrofa con la segunda.',items:[
  {q:'Las golondrinas volverán al balcón.',o:VF,c:0,fb:'Verdadero: es la promesa de la primera estrofa.'},
  {q:'Las golondrinas que conocían sus nombres también volverán.',o:VF,c:1,fb:'Falso: esas, dice el poeta, no volverán.'},
  {q:'El poema habla de un amor que ya terminó.',o:VF,c:0,fb:'Verdadero: las golondrinas de aquel amor no vuelven.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras resaltadas.',items:[
  {q:'nido',o:['la casa de los pájaros','una ventana','una flor'],c:0,fb:'Las golondrinas cuelgan sus nidos en el balcón.'},
  {q:'dicha',o:['felicidad','tristeza','palabra'],c:0,fb:'Dicha es una palabra más literaria que felicidad.'},
  {q:'refrenar el vuelo',o:['detenerse en el aire','volar más rápido','caer'],c:0,fb:'Las golondrinas se paraban a mirar a los amantes.'}]},
 {t:'choice',tit:'Las miradas del poema',hint:'Piensa en la mirada: futuro seguro, pasado repetido, pasado cerrado, distancia.',items:[
  {q:'«Volverán las oscuras golondrinas»: el futuro expresa...',o:['una predicción segura','una orden','una duda'],c:0,fb:'El poeta presenta el regreso como algo que va a ocurrir con seguridad.'},
  {q:'«Aquellas que el vuelo refrenaban»: el imperfecto presenta...',o:['una acción habitual, como escena del pasado','un hecho único y terminado'],c:0,fb:'Refrenaban: lo hacían una y otra vez; estamos dentro de aquella escena.'},
  {q:'«Aquellas que aprendieron nuestros nombres»: aprendieron es...',o:['un hecho completo','una descripción'],c:0,fb:'Aprendieron: un hecho cerrado, visto desde fuera.'},
  {q:'Para algo lejano en el tiempo y en la memoria, el poeta dice...',o:['aquellas','estas'],c:0,fb:'Aquel marca la mayor distancia: lejos de mí y de ti, en el pasado.'}]},
 {t:'order',tit:'Ordena la primera estrofa',lines:['Volverán las oscuras golondrinas','en tu balcón sus nidos a colgar,','y otra vez con el ala a sus cristales','jugando llamarán.'],fb:'Fíjate en el hipérbaton: «sus nidos a colgar» = a colgar sus nidos.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Volverán las oscuras golondrinas','en tu balcón sus nidos a colgar','jugando llamarán'],fb:'Fíjate en la tilde de volverán y llamarán: futuro.'}],
task:'Escribe dos estrofas: «Volverán...» (algo que vuelve siempre) y «Pero aquellos o aquellas que... ¡no volverán!» (algo que no se repetirá). Usa el futuro y el imperfecto.',
cando:['Puedo hablar del futuro con seguridad: predicciones.','Puedo distinguir acciones habituales y hechos únicos en el pasado.','Puedo comentar el tema de un poema y relacionarlo con mi experiencia.'],
links:[{k:'Texto',t:'Rima LIII en Wikisource',u:ws('Volverán las oscuras golondrinas')},{k:'Vídeo',t:'Otros recitados de la Rima LIII',u:yt('Volverán las oscuras golondrinas recitado')}]},

{id:'caminante',lv:'B1',au:'machado',mis:'ruta',spine:'Campos de Castilla',short:'A. Machado',obra:'Caminante, no hay camino',autor:'Antonio Machado',pais:'España',anio:'1912-1917',gen:'Lírica',frag:'Campos de Castilla, «Proverbios y cantares», XXIX',fic:'perspectiva',
foco:'Se impersonal, al + infinitivo, hay / está',pcic:'Gramática: oraciones impersonales con se, hay y estar · Referentes culturales, poesía y canción (profundización)',mcer:'Expresar una reacción personal · Interpretar metáforas',
pre:['¿Qué significa para ti «hacer camino»?','¿Planificas tu vida o la improvisas?'],verse:true,
tx:`Caminante, son tus {huellas|marcas que dejan los pies en el suelo}
el camino y nada más;
caminante, no hay camino,
se hace camino al andar.
Al andar se hace el camino,
y al volver la vista atrás
se ve la {senda|camino estrecho} que nunca
se ha de volver a {pisar|poner los pies encima}.
Caminante, no hay camino
sino {estelas|marcas que deja un barco en el agua} en la mar.`,
ctx:'Machado escribe aquí un proverbio en verso: la vida no tiene un camino hecho; lo vamos haciendo con nuestros pasos. Joan Manuel Serrat lo convirtió en canción en 1969, con el título «Cantares».',
gt:'Se hace camino: la acción sin protagonista',gx:'Se hace camino: no importa quién; el se impersonal borra al protagonista y pone el foco en la acción, válida para cualquiera. Al andar significa «en el momento de andar»: las dos acciones ocurren a la vez. Y no hay camino habla de existencia, mientras que estar sitúa algo concreto: el camino está en tus huellas.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Piensa en la metáfora: la vida es un camino.',items:[
  {q:'Para el poeta, el camino ya existe antes de andar.',o:VF,c:1,fb:'Falso: no hay camino; se hace al andar.'},
  {q:'Al mirar atrás vemos el camino que no volveremos a pisar.',o:VF,c:0,fb:'Verdadero: el pasado no se repite.'},
  {q:'Las estelas en el mar duran para siempre.',o:VF,c:1,fb:'Falso: desaparecen enseguida; son una imagen de lo pasajero.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras resaltadas.',items:[
  {q:'huellas',o:['marcas de los pies','árboles','piedras'],c:0,fb:'Nuestras huellas son el único camino.'},
  {q:'senda',o:['camino estrecho','barco','río'],c:0,fb:'Senda y sendero son caminos pequeños.'},
  {q:'estela',o:['marca que deja un barco en el agua','estrella','ola grande'],c:0,fb:'La estela se borra en pocos segundos.'}]},
 {t:'choice',tit:'Entiende las formas',hint:'¿Hablas de alguien concreto o de cualquiera? ¿De existencia o de lugar?',items:[
  {q:'«Se hace camino al andar»: ¿quién hace el camino?',o:['cualquier persona: no importa quién','solo el poeta','el camino mismo'],c:0,fb:'El se impersonal generaliza: es verdad para cualquiera.'},
  {q:'«Al volver la vista atrás» significa...',o:['cuando vuelves la vista','antes de volver la vista','porque vuelves la vista'],c:0,fb:'Al + infinitivo: dos acciones simultáneas.'},
  {q:'En la vida no ___ caminos hechos.',o:['hay','están'],c:0,fb:'Hay: hablamos de la existencia de algo, sin situarlo.'},
  {q:'Tu camino ___ en tus huellas.',o:['hay','está'],c:1,fb:'Está: localizamos algo concreto y conocido.'}]},
 {t:'sort',tit:'¿Hay o está?',hint:'Hay presenta algo nuevo (existe); está sitúa algo conocido.',cats:['hay','está'],items:[{q:'No ___ camino.',c:0},{q:'La senda ___ detrás de ti.',c:1},{q:'Solo ___ estelas en la mar.',c:0},{q:'El caminante ___ en Castilla.',c:1}],fb:'Hay introduce; está localiza lo ya conocido.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Caminante, no hay camino,','se hace camino al andar.','Al andar se hace el camino.'],fb:'Ya tienes el estribillo de «Cantares».'}],
task:'Escribe tu propio proverbio con la estructura «___, no hay ___, se hace ___ al ___». Después explica en dos frases qué quieres decir.',
cando:['Puedo expresar acciones generales con se impersonal.','Puedo interpretar una metáfora sencilla: la vida es un camino.','Puedo comparar un poema con su versión cantada.'],
links:[{k:'Texto',t:'«Proverbios y cantares» en Wikisource',u:ws('Proverbios y cantares Machado')}]},

{id:'quijote',lv:'B2',au:'cervantes',mis:'menu',spine:'Don Quijote',short:'Cervantes',obra:'Don Quijote de la Mancha',autor:'Miguel de Cervantes',pais:'España',anio:'1605',gen:'Novela',frag:'Primera parte, capítulo I (comienzo)',fic:'pasados',
foco:'Imperfecto descriptivo y relativo cuyo',pcic:'Gramática: relativos (cuyo), imperfecto descriptivo · Referentes culturales, Cervantes (profundización)',mcer:'Análisis de textos creativos · Escritura creativa',
pre:['¿Qué pasa cuando alguien lee demasiado... o ve demasiadas series?','¿Por qué un narrador no querría recordar el nombre de un lugar?'],verse:false,
tx:`En un lugar de la Mancha, de cuyo nombre no quiero acordarme, {no ha mucho tiempo|no hace mucho tiempo} que vivía un {hidalgo|noble de la categoría más baja} de los de {lanza en astillero|lanza guardada en su soporte}, {adarga|escudo de cuero} antigua, {rocín|caballo de mala calidad} flaco y {galgo|perro delgado y rápido, para cazar} corredor. Una {olla|guiso de carne y verduras} de algo más vaca que carnero, {salpicón|carne picada fría} las más noches, {duelos y quebrantos|huevos con tocino} los sábados, {lantejas|lentejas} los viernes, algún {palomino|paloma joven} de añadidura los domingos, consumían las tres partes de su {hacienda|dinero y bienes}.`,
ctx:'Cervantes cuenta la historia de un hidalgo que lee tantos libros de caballerías que decide hacerse caballero andante. Es la novela más influyente escrita en español y una de las primeras novelas modernas.',
gt:'Un decorado en imperfecto y un relativo que posee',gx:'El retrato del hidalgo está en imperfecto: vivía, consumían. No hacen avanzar la historia; construyen el mundo en el que va a empezar la acción, como un decorado. Cuyo equivale a «del que»: un lugar de cuyo nombre = un lugar del que no quiero recordar el nombre. Concuerda con lo poseído (nombre), no con el poseedor.',
ej:[
 {t:'choice',tit:'¿Has entendido el texto?',hint:'Busca en el texto los detalles del retrato.',items:[
  {q:'El narrador dice el nombre exacto del pueblo.',o:VF,c:1,fb:'Falso: no quiere acordarse de él.'},
  {q:'El hidalgo tiene un caballo flaco.',o:VF,c:0,fb:'Verdadero: un rocín flaco.'},
  {q:'El hidalgo gasta la mayor parte de su dinero en comida.',o:VF,c:0,fb:'Verdadero: la comida consume tres partes de su hacienda.'}]},
 {t:'choice',tit:'Palabras del texto',hint:'Toca las palabras resaltadas.',items:[
  {q:'hidalgo',o:['noble de la categoría más baja','campesino','rey'],c:0,fb:'Viene de «hijo de algo»: noble, pero muchas veces pobre.'},
  {q:'rocín',o:['caballo de mala calidad','perro de caza','escudo'],c:0,fb:'De rocín viene el nombre del caballo de don Quijote: Rocinante.'},
  {q:'hacienda (en el texto)',o:['dinero y bienes','una casa de campo','la comida'],c:0,fb:'Hoy hacienda también es una finca o el sistema de impuestos.'}]},
 {t:'choice',tit:'Cuyo y el imperfecto descriptivo',hint:'Cuyo concuerda con lo que se posee. El imperfecto describe el escenario.',items:[
  {q:'«De cuyo nombre no quiero acordarme»: cuyo se refiere a...',o:['el nombre del lugar','el nombre del hidalgo','toda la Mancha'],c:0,fb:'El narrador no quiere recordar el nombre de ese lugar.'},
  {q:'Es un escritor ___ novelas leo siempre.',o:['cuyas','cuyos','que sus'],c:0,fb:'Cuyas concuerda con novelas (femenino plural), lo poseído.'},
  {q:'«Vivía un hidalgo»: ¿por qué imperfecto?',o:['presenta la situación inicial, el decorado','cuenta un hecho terminado'],c:0,fb:'El imperfecto nos coloca dentro del mundo del relato.'},
  {q:'Si el narrador dijera «vivió un hidalgo», la frase...',o:['contaría su vida como un hecho cerrado, ya terminado','significaría lo mismo'],c:0,fb:'Con el indefinido veríamos la vida completa, desde fuera, y la historia parecería ya acabada.'}]},
 {t:'sort',tit:'El mundo del hidalgo',hint:'Separa lo que come de lo que usa como caballero.',cats:['Equipo y animales','Comida'],items:[{q:'lanza',c:0},{q:'salpicón',c:1},{q:'adarga',c:0},{q:'lantejas',c:1},{q:'rocín',c:0},{q:'duelos y quebrantos',c:1},{q:'galgo',c:0},{q:'palomino',c:1}],fb:'Equipo viejo y comida modesta: en pocas líneas, Cervantes retrata a un hidalgo pobre.'},
 {t:'gap',tit:'Completa con cuyo o con imperfecto',hint:'Cuyo, cuya, cuyos, cuyas concuerdan con lo poseído.',items:[
  {q:'En un lugar de la Mancha, de ___ nombre no quiero acordarme.',a:['cuyo'],fb:'Cuyo + nombre (masculino singular).'},
  {q:'Es una ciudad ___ calles son estrechas.',a:['cuyas'],fb:'Cuyas + calles (femenino plural).'},
  {q:'El hidalgo, ___ caballo era flaco, salió de su aldea.',a:['cuyo'],fb:'Cuyo + caballo.'},
  {q:'No hace mucho tiempo ___ un hidalgo. (vivir)',a:['vivía'],fb:'Imperfecto: el decorado del comienzo.'}]}],
task:'Escribe el primer párrafo de una novela sobre un personaje de hoy a la manera de Cervantes: «En un lugar de ___, de cuyo nombre no quiero acordarme, vivía...». Usa el imperfecto para el retrato e incluye una frase con cuyo.',
cando:['Puedo comprender un texto clásico con apoyo del glosario.','Puedo usar cuyo en descripciones.','Puedo explicar la relación entre el retrato inicial y el desarrollo de una historia.'],
links:[{k:'Texto',t:'Don Quijote en Wikisource',u:ws('El ingenioso hidalgo don Quijote de la Mancha')},{k:'Audio',t:'Lecturas en voz alta del capítulo I',u:yt('Don Quijote capítulo 1 audiolibro')}]},

{id:'lofatal',lv:'B2',au:'dario',mis:'entrevista',spine:'Lo fatal',short:'Rubén Darío',obra:'Lo fatal',autor:'Rubén Darío',pais:'Nicaragua',anio:'1905',gen:'Lírica',frag:'Cantos de vida y esperanza',fic:'ser-estar',
foco:'Ser y estar que cambian el significado',pcic:'Gramática: ser y estar con cambio de significado · Referentes culturales, modernismo (profundización)',mcer:'Expresar una reacción personal con detalle',
pre:['¿Envidias a veces a los animales o a las plantas? ¿Por qué?','¿Es mejor saber o no saber?'],verse:true,
tx:`Dichoso el árbol, que es apenas {sensitivo|capaz de sentir},
y más la piedra dura porque esa ya no siente,
pues no hay dolor más grande que el dolor de ser vivo,
ni mayor {pesadumbre|tristeza profunda} que la vida consciente.

Ser y no saber nada, y ser sin {rumbo|dirección} cierto,
y el temor de haber sido y un futuro terror...
¡Y el {espanto|miedo muy grande} seguro de estar mañana muerto,
y sufrir por la vida y por la sombra y por

lo que no conocemos y apenas sospechamos,
y la carne que {tienta|atrae, provoca deseo} con sus frescos {racimos|grupos de uvas},
y la tumba que {aguarda|espera} con sus {fúnebres|de los muertos} ramos,

¡y no saber adónde vamos,
ni de dónde venimos!...`,
ctx:'«Lo fatal» cierra Cantos de vida y esperanza con una pregunta sin respuesta sobre la existencia. La forma es perfecta y la emoción, desnuda: dos rasgos del Darío maduro.',
gt:'Ser vivo, estar muerto',gx:'Darío opone el dolor de ser vivo al espanto de estar muerto. Ser vivo nos coloca en una clase: los seres que sienten. Estar muerto es un estado, el resultado de un cambio. Algunos adjetivos cambian de significado según el verbo: ser listo (inteligente) y estar listo (preparado); ser rico (tener dinero) y estar rico (tener buen sabor).',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Fíjate en el principio y en el final.',items:[
  {q:'El poeta envidia al árbol porque casi no siente.',o:VF,c:0,fb:'Verdadero: «Dichoso el árbol, que es apenas sensitivo».'},
  {q:'Para Darío, la vida consciente es fácil.',o:VF,c:1,fb:'Falso: es la mayor pesadumbre.'},
  {q:'El poema termina con una certeza sobre el futuro.',o:VF,c:1,fb:'Falso: termina con una duda, no saber adónde vamos ni de dónde venimos.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras resaltadas.',items:[
  {q:'pesadumbre',o:['tristeza profunda','alegría','cansancio físico'],c:0,fb:'Una pesadumbre pesa en el ánimo.'},
  {q:'sin rumbo cierto',o:['sin una dirección segura','muy deprisa','con prisa'],c:0,fb:'El ser humano camina sin saber adónde.'},
  {q:'aguardar',o:['esperar','guardar','olvidar'],c:0,fb:'La tumba espera, paciente.'}]},
 {t:'choice',tit:'Ser y estar que cambian el significado',hint:'¿Clasificas (ser) o describes un estado o una experiencia del momento (estar)?',items:[
  {q:'La sopa ___ muy rica hoy.',o:['es','está'],c:1,fb:'Está rica: describes la experiencia de comerla ahora, su sabor.'},
  {q:'Mi familia no ___ rica, pero vivimos bien.',o:['es','está'],c:0,fb:'Es rica: clasificas a la familia por su dinero.'},
  {q:'¿___ listo? Nos vamos ya.',o:['Eres','Estás'],c:1,fb:'Estás listo: preparado.'},
  {q:'Esa chica ___ muy lista: lo entiende todo rápido.',o:['es','está'],c:0,fb:'Es lista: inteligente.'},
  {q:'«El espanto seguro de ___ mañana muerto»',o:['ser','estar'],c:1,fb:'Estar muerto: estado que resulta de un cambio, morir.'}]},
 {t:'sort',tit:'Envidia y dolor',hint:'¿Qué tiene la suerte de no sentir y qué hace sufrir al ser humano?',cats:['Lo que el poeta envidia','Lo que le hace sufrir'],items:[{q:'el árbol, apenas sensitivo',c:0},{q:'la piedra que ya no siente',c:0},{q:'la vida consciente',c:1},{q:'el temor de haber sido',c:1},{q:'no saber adónde vamos',c:1}],fb:'La conciencia es el centro del dolor: cuanto más se siente, más se sufre.'},
 {t:'gap',tit:'Completa con ser o estar',hint:'Clase o identidad: ser. Estado o experiencia: estar.',items:[
  {q:'No hay dolor más grande que el dolor de ___ vivo.',a:['ser'],fb:'Ser vivo: pertenecer a la clase de los seres que sienten.'},
  {q:'El espanto seguro de ___ mañana muerto.',a:['estar'],fb:'Estar muerto: estado resultante.'},
  {q:'Esta tarta ___ riquísima.',a:['está'],fb:'Experiencia del sabor.'},
  {q:'Mi abuelo ___ muy listo: resuelve cualquier problema.',a:['es'],fb:'Rasgo: inteligente.'}]}],
task:'Reacción personal: ¿estás de acuerdo con Darío? ¿Es mejor no sentir? Escribe entre 120 y 150 palabras con tu opinión, un ejemplo de tu vida y el verso que te parezca más fuerte.',
cando:['Puedo expresar con detalle mi reacción personal ante un poema.','Puedo distinguir usos de ser y estar que cambian el significado.','Puedo situar a un autor en un movimiento literario.'],
links:[{k:'Texto',t:'Lo fatal en Wikisource',u:ws('Lo fatal Rubén Darío')},{k:'Vídeo',t:'Recitados de «Lo fatal»',u:yt('Lo fatal Rubén Darío recitado')}]},

{id:'storni',lv:'B2',au:'storni',mis:'storni',spine:'Tú me quieres blanca',short:'A. Storni',obra:'Tú me quieres blanca',autor:'Alfonsina Storni',pais:'Argentina',anio:'1918',gen:'Lírica',frag:'El dulce daño (primera estrofa)',fic:'modo',
foco:'Subjuntivo de deseo: no declarar',pcic:'Gramática: subjuntivo en oraciones independientes y tras verbos de deseo · Saberes y comportamientos socioculturales: roles de género',mcer:'Análisis y crítica de textos creativos · Debate',
pre:['¿Qué espera la sociedad de una mujer? ¿Y de un hombre? ¿Ha cambiado?','Cuando alguien te quiere, ¿quiere que seas de una manera concreta?'],verse:true,
tx:`Tú me quieres {alba|primera luz del día; aquí, blanca y pura},
me quieres de espumas,
me quieres de {nácar|material blanco y brillante de las conchas}.
Que sea {azucena|flor blanca, símbolo de pureza}
sobre todas, {casta|pura, sin relaciones amorosas}.
De perfume {tenue|suave, débil}.
{Corola|conjunto de pétalos de una flor} cerrada.`,
ctx:'Storni responde aquí al ideal masculino de la mujer pura. En las estrofas siguientes le reprocha al hombre que exija una pureza que él no practica. Es un texto clave para hablar de género en la literatura hispanoamericana.',
gt:'«Que sea azucena»: desear no es informar',gx:'Tú me quieres + adjetivo dice lo que el hombre desea. Y la frase Que sea azucena reproduce ese deseo en subjuntivo: no informa de cómo es la mujer; formula un deseo, algo que todavía no es real. Esa es la clave del subjuntivo: no declaramos, no presentamos algo como información.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Fíjate en los colores y en quién habla.',items:[
  {q:'El hombre quiere a la mujer tal como es.',o:VF,c:1,fb:'Falso: la quiere blanca y pura, como él la imagina.'},
  {q:'La voz del poema es la de una mujer.',o:VF,c:0,fb:'Verdadero: ella habla al hombre (tú).'},
  {q:'Las imágenes del poema son de colores oscuros.',o:VF,c:1,fb:'Falso: son blancas, alba, espuma, nácar, azucena.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras resaltadas.',items:[
  {q:'alba',o:['primera luz del día','noche','tormenta'],c:0,fb:'El alba es blanca: el color del ideal masculino.'},
  {q:'casta',o:['pura','alegre','fuerte'],c:0,fb:'Casta: sin relaciones amorosas.'},
  {q:'tenue',o:['suave, débil','intenso','amargo'],c:0,fb:'Un perfume tenue casi no se nota.'}]},
 {t:'choice',tit:'¿Declaras o deseas?',hint:'Pregúntate si la frase afirma algo como información o lo presenta como deseo, duda o petición.',items:[
  {q:'Él quiere que ella ___ «azucena sobre todas».',o:['es','sea'],c:1,fb:'Sea: querer que + subjuntivo; es un deseo, no una información.'},
  {q:'Ella sabe que él la ___ blanca.',o:['quiere','quiera'],c:0,fb:'Quiere: saber que declara un hecho; por eso, indicativo.'},
  {q:'No creo que el amor ___ exigir pureza.',o:['puede','pueda'],c:1,fb:'Pueda: no creo no declara; pone la idea en duda.'},
  {q:'Es verdad que la sociedad ___ cambiado.',o:['ha','haya'],c:0,fb:'Ha: es verdad que afirma; indicativo.'}]},
 {t:'order',tit:'Ordena la estrofa',lines:['Tú me quieres alba,','me quieres de espumas,','me quieres de nácar.','Que sea azucena','sobre todas, casta.','De perfume tenue.','Corola cerrada.'],fb:'Tres veces «me quieres»: la repetición muestra la insistencia del deseo masculino.'},
 {t:'gap',tit:'Completa: ¿indicativo o subjuntivo?',hint:'Deseo o influencia: subjuntivo. Información: indicativo.',items:[
  {q:'Él quiere que ella ___ azucena. (ser)',a:['sea'],fb:'Querer que: deseo.'},
  {q:'Yo quiero que tú ___ la misma pureza. (tener)',a:['tengas'],fb:'Querer que: deseo.'},
  {q:'Ella sabe que él la ___ blanca. (querer)',a:['quiere'],fb:'Saber que: información.'},
  {q:'Ojalá el mundo ___ pronto. (cambiar)',a:['cambie'],fb:'Ojalá: deseo.'}]}],
task:'Escribe una respuesta en verso: «Tú me quieres ___ / yo quiero que tú ___». Al menos seis versos, con tres subjuntivos de deseo.',
cando:['Puedo reconocer el subjuntivo de deseo en un texto literario.','Puedo debatir sobre roles de género con argumentos y ejemplos.','Puedo escribir un poema breve en diálogo con otro.'],
links:[{k:'Vídeo',t:'Recitados de «Tú me quieres blanca»',u:yt('Tú me quieres blanca Alfonsina Storni recitado')},{k:'Texto',t:'Busca el poema en Wikisource',u:ws('Tú me quieres blanca')}]},

{id:'calderon',lv:'C1',au:'calderon',mis:'video',spine:'La vida es sueño',short:'Calderón',obra:'La vida es sueño',autor:'Pedro Calderón de la Barca',pais:'España',anio:'1635',gen:'Teatro',frag:'Jornada II, final del monólogo de Segismundo',fic:'ser-estar',
foco:'Soñar que + indicativo; ser y estar en la metáfora',pcic:'Gramática: verbos de pensamiento y modo · Referentes culturales, teatro barroco (consolidación)',mcer:'Análisis y crítica · Expresión oral: monólogo',
pre:['¿Alguna vez un sueño te ha parecido real?','Si la vida fuera un sueño, ¿cambiaría tu manera de actuar?'],verse:true,
tx:`Yo sueño que estoy aquí,
{destas|de estas} {prisiones|cadenas} cargado;
y soñé que en otro estado
más {lisonjero|agradable, placentero} me vi.
¿Qué es la vida? Un {frenesí|delirio, locura pasajera}.
¿Qué es la vida? Una ilusión,
una sombra, una ficción,
y el mayor bien es pequeño;
que toda la vida es sueño,
y los sueños, sueños son.`,
ctx:'Segismundo, príncipe encerrado desde niño en una torre, despierta un día en palacio, vuelve a la prisión y ya no sabe qué fue real. Es la obra emblemática del teatro barroco español: libertad, destino y engaño de los sentidos.',
gt:'Sueño que estoy: declarar dentro del sueño',gx:'Soñar que va con indicativo: quien sueña declara el contenido de su sueño (sueño que estoy aquí, soñé que me vi). Ser define la vida con metáforas (es un frenesí, es sueño); estar sitúa el cuerpo (estoy aquí, cargado de cadenas). Y el final, los sueños, sueños son, coloca el verbo al final para el ritmo y la rima.',
ej:[
 {t:'choice',tit:'¿Has entendido el monólogo?',hint:'Fíjate en lo que Segismundo afirma y en lo que duda.',items:[
  {q:'Segismundo está seguro de que está despierto.',o:VF,c:1,fb:'Falso: duda; sueña que está aquí.'},
  {q:'Para Segismundo, la vida es una ilusión, una sombra, una ficción.',o:VF,c:0,fb:'Verdadero: la enumeración repite la idea.'},
  {q:'El mayor bien de la vida es muy grande.',o:VF,c:1,fb:'Falso: el mayor bien es pequeño.'}]},
 {t:'choice',tit:'Palabras del monólogo',hint:'Toca las palabras resaltadas.',items:[
  {q:'frenesí',o:['delirio, locura pasajera','fiesta','castigo'],c:0,fb:'Hoy frenesí también es una actividad muy intensa.'},
  {q:'lisonjero',o:['agradable','triste','peligroso'],c:0,fb:'Un estado lisonjero: el de príncipe en palacio.'},
  {q:'prisiones (en el texto)',o:['cadenas','cárceles enteras','soldados'],c:0,fb:'Segismundo está cargado de cadenas.'}]},
 {t:'choice',tit:'Sueño, ser y estar',hint:'Soñar que declara un contenido. Ser define; estar sitúa o describe un estado.',items:[
  {q:'Anoche soñé que ___ en un palacio.',o:['estaba','estuviera'],c:0,fb:'Estaba: soñar que declara el contenido del sueño; por eso, indicativo.'},
  {q:'«¿Qué es la vida?» — «___ sueño».',o:['Es','Está'],c:0,fb:'Es: definimos la vida con una metáfora; ser identifica.'},
  {q:'Segismundo ___ preso en una torre desde niño.',o:['es','está'],c:1,fb:'Está preso: un estado que resulta de que lo encerraron.'},
  {q:'«Y los sueños, sueños son»: ¿por qué el verbo va al final?',o:['por el ritmo y la rima (son / ilusión / ficción)','porque en español el verbo siempre va al final'],c:0,fb:'Es un hipérbaton: el orden se altera para el verso.'}]},
 {t:'order',tit:'Ordena los versos más famosos',lines:['¿Qué es la vida? Un frenesí.','¿Qué es la vida? Una ilusión,','una sombra, una ficción,','y el mayor bien es pequeño;','que toda la vida es sueño,','y los sueños, sueños son.'],fb:'Preguntas, enumeración y conclusión: la décima avanza como un razonamiento.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['¿Qué es la vida? Un frenesí.','que toda la vida es sueño,','y los sueños, sueños son.'],fb:'Ya puedes recitar el final del monólogo.'}],
task:'Monólogo oral de uno o dos minutos: Segismundo en el siglo XXI. Empieza con «Yo sueño que estoy aquí...» y responde a «¿Qué es la vida?» con tres metáforas con ser. Puedes grabarte y escucharte.',
cando:['Puedo analizar el lenguaje figurado de un texto teatral clásico.','Puedo diferenciar soñar o creer que + indicativo de no creer que + subjuntivo.','Puedo interpretar en voz alta un fragmento con ritmo y entonación adecuados.'],
links:[{k:'Texto',t:'La vida es sueño en Wikisource',u:ws('La vida es sueño Calderón')},{k:'Vídeo',t:'Otros montajes del monólogo',u:yt('monólogo de Segismundo La vida es sueño')}]},

{id:'garcilaso',lv:'C1',au:'garcilaso',mis:'verso',spine:'Soneto XXIII',short:'Garcilaso',obra:'Soneto XXIII',autor:'Garcilaso de la Vega',pais:'España',anio:'1543',gen:'Lírica',frag:'«En tanto que de rosa y azucena»',fic:'modo',
foco:'Antes (de) que + subjuntivo; en tanto que + indicativo',pcic:'Gramática: oraciones temporales y modo · Referentes culturales, Renacimiento (consolidación)',mcer:'Mediación de textos creativos',
pre:['¿Qué significa «vive el momento»? ¿Conoces la expresión latina carpe diem?','¿Cómo representa tu cultura la juventud y la belleza?'],verse:true,
tx:`En tanto que de rosa y azucena
se muestra la color en vuestro {gesto|rostro, cara},
y que vuestro mirar ardiente, honesto,
enciende al corazón y lo {refrena|frena, contiene};

y en tanto que el cabello, que en la vena
del oro se escogió, con vuelo presto
por el hermoso cuello blanco, {enhiesto|levantado, derecho},
el viento mueve, esparce y desordena:

coged de vuestra alegre primavera
el dulce fruto antes que el tiempo {airado|furioso}
cubra de nieve la hermosa {cumbre|cima; aquí, la cabeza}.

{Marchitará|secará (una flor)} la rosa el viento helado,
todo lo mudará la edad {ligera|rápida},
por no hacer {mudanza|cambio} en su costumbre.`,
ctx:'Este poema recrea el tópico clásico del carpe diem: aprovecha la juventud antes de que pase el tiempo. El último verso encierra una paradoja: el tiempo lo cambia todo; solo él nunca cambia de costumbre.',
gt:'Antes que el tiempo cubra: lo que aún no ha ocurrido',gx:'Antes (de) que exige siempre subjuntivo: cubra. Lo que viene después todavía no ha ocurrido en el momento de referencia, y no lo declaramos como hecho. En cambio, en tanto que + indicativo (se muestra, enciende) presenta una situación real y simultánea. Y el futuro marchitará, mudará anuncia una predicción segura.',
ej:[
 {t:'choice',tit:'¿Has entendido el soneto?',hint:'Cuartetos: la belleza. Tercetos: el consejo y el tiempo.',items:[
  {q:'El poeta habla de una dama joven y bella.',o:VF,c:0,fb:'Verdadero: rosa, azucena, cabello de oro.'},
  {q:'El poeta aconseja esperar a la vejez para disfrutar.',o:VF,c:1,fb:'Falso: aconseja disfrutar ahora, antes de que llegue la vejez.'},
  {q:'Según el último verso, el tiempo nunca cambia su costumbre.',o:VF,c:0,fb:'Verdadero: su costumbre es cambiarlo todo.'}]},
 {t:'choice',tit:'Palabras del soneto',hint:'Toca las palabras resaltadas.',items:[
  {q:'gesto (en el siglo XVI)',o:['rostro, cara','movimiento de las manos','regalo'],c:0,fb:'Muchas palabras cambian de significado con los siglos.'},
  {q:'presto',o:['rápido','prestado','lento'],c:0,fb:'Un vuelo presto: el cabello se mueve rápido con el viento.'},
  {q:'airado',o:['furioso','tranquilo','ligero'],c:0,fb:'El tiempo airado: violento, sin piedad.'}]},
 {t:'choice',tit:'El tiempo y el modo',hint:'¿Lo que sigue es una realidad presente o algo que aún no ha ocurrido?',items:[
  {q:'Disfruta del viaje antes de que ___ el verano.',o:['termina','termine'],c:1,fb:'Termine: antes de que siempre va con subjuntivo; lo que sigue aún no ha ocurrido.'},
  {q:'«En tanto que [...] se muestra la color»: ¿por qué indicativo?',o:['la belleza es real ahora y el poeta la declara','es un deseo del poeta'],c:0,fb:'En tanto que, como mientras, presenta aquí una situación real y simultánea.'},
  {q:'«Coged de vuestra alegre primavera / el dulce fruto»: coged es...',o:['imperativo (vos, vosotros)','pretérito','infinitivo'],c:0,fb:'Imperativo de coger: el poeta trata a la dama de vos, forma de respeto del siglo XVI.'},
  {q:'«Antes que el tiempo airado / cubra de nieve la hermosa cumbre»: la nieve es...',o:['las canas de la vejez','el invierno','la muerte'],c:0,fb:'Metáfora: la cumbre es la cabeza; la nieve, el pelo blanco.'}]},
 {t:'sort',tit:'Juventud y vejez',hint:'Busca las imágenes de color y luz frente a las de frío.',cats:['Juventud (presente)','Vejez (futuro)'],items:[{q:'rosa y azucena',c:0},{q:'cabello de oro',c:0},{q:'nieve en la cumbre',c:1},{q:'viento helado',c:1},{q:'alegre primavera',c:0},{q:'la rosa marchita',c:1}],fb:'El soneto opone dos estaciones: la primavera del presente y el invierno que llegará.'},
 {t:'gap',tit:'Completa: antes de que, mientras',hint:'Antes de que: siempre subjuntivo. Mientras: indicativo si es real ahora.',items:[
  {q:'Coged el fruto antes que el tiempo ___ la cumbre. (cubrir)',a:['cubra'],fb:'Antes que + subjuntivo.'},
  {q:'Llámame antes de que ___. (salir, tú)',a:['salgas'],fb:'Antes de que + subjuntivo.'},
  {q:'Viaja ahora, mientras ___ joven. (ser, tú)',a:['eres','seas'],fb:'Eres presenta tu juventud como un hecho real ahora; seas la proyecta hacia el futuro. Las dos son posibles.'},
  {q:'Marchitará la rosa el viento ___.',a:['helado'],fb:'El viento helado del invierno: la vejez.'}]}],
task:'Mediación: explica el soneto a un amigo que no lee poesía en un mensaje de unas 100 palabras, con lenguaje actual. Incluye una frase con antes de que + subjuntivo.',
cando:['Puedo identificar un tópico literario (carpe diem) y explicarlo con mis palabras.','Puedo usar antes de que + subjuntivo con seguridad.','Puedo mediar un texto literario complejo para otra persona.'],
links:[{k:'Texto y audio',t:'Liter·Alia (Universidad del Sur de California): el Soneto XXIII anotado',u:'https://scalar.usc.edu/works/literalia/soneto-xxiii'},{k:'Música',t:'Versiones cantadas del soneto',u:yt('En tanto que de rosa y azucena versión cantada')}]},

{id:'sorjuana',lv:'C1',au:'sorjuana',mis:'debate',spine:'Hombres necios',short:'Sor Juana',obra:'Hombres necios que acusáis',autor:'Sor Juana Inés de la Cruz',pais:'México',anio:'1689',gen:'Lírica',frag:'Redondillas (primeras estrofas)',fic:'modo',
foco:'Ver que / querer que: dos modos en dos versos',pcic:'Gramática: modo en oraciones sustantivas · Habilidades y actitudes interculturales · Referentes culturales, Barroco novohispano (consolidación)',mcer:'Análisis y crítica · Interacción: debate',
pre:['¿Juzga la sociedad igual a hombres y mujeres por las mismas acciones?','¿Qué sabes de la vida de las mujeres intelectuales en el siglo XVII?'],verse:true,
tx:`Hombres {necios|tontos, que no entienden} que acusáis
a la mujer sin razón,
sin ver que sois la ocasión
de lo mismo que culpáis:

si con {ansia|deseo muy intenso} sin igual
solicitáis su {desdén|rechazo, desprecio},
¿por qué queréis que {obren|actúen} bien
si las {incitáis|empujáis, provocáis} al mal?`,
ctx:'En estas redondillas, Sor Juana denuncia la doble moral masculina: los hombres provocan aquello que después condenan. El poema se publicó en Madrid en 1689, en Inundación castálida.',
gt:'«Sin ver que sois» / «queréis que obren»',gx:'En dos versos aparecen los dos modos. Sin ver que sois la ocasión: indicativo, porque ver presenta un hecho y la poeta lo afirma como verdad. Queréis que obren bien: subjuntivo, porque querer no declara; expresa influencia sobre otra persona. La forma del verbo cambia con lo que hacemos con la información.',
ej:[
 {t:'choice',tit:'¿Has entendido las redondillas?',hint:'Fíjate en a quién habla la poeta.',items:[
  {q:'Sor Juana defiende a las mujeres.',o:VF,c:0,fb:'Verdadero: las acusan sin razón.'},
  {q:'Según el poema, los hombres no provocan lo que critican.',o:VF,c:1,fb:'Falso: son la ocasión de lo mismo que culpan.'},
  {q:'La autora habla a los hombres directamente (vosotros).',o:VF,c:0,fb:'Verdadero: acusáis, sois, queréis.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras resaltadas.',items:[
  {q:'necio',o:['tonto, terco','sabio','valiente'],c:0,fb:'Necio: el que no quiere entender.'},
  {q:'desdén',o:['desprecio, rechazo','deseo','dinero'],c:0,fb:'Primero buscan su rechazo y luego la critican.'},
  {q:'incitar',o:['empujar a hacer algo','prohibir','perdonar'],c:0,fb:'Las incitan al mal y les piden que obren bien.'}]},
 {t:'choice',tit:'Declarar o influir',hint:'¿El hablante afirma un hecho, o expresa deseo, petición o duda?',items:[
  {q:'Los hombres no ven que ___ la causa del problema.',o:['son','sean'],c:0,fb:'Son: el hablante afirma el hecho; lo que falla es que ellos no lo ven.'},
  {q:'Queréis que las mujeres ___ bien.',o:['obran','obren'],c:1,fb:'Obren: querer que expresa influencia; subjuntivo.'},
  {q:'Sor Juana pide que no ___ a la mujer sin razón.',o:['acusáis','acuséis'],c:1,fb:'Acuséis: pedir que es influencia; subjuntivo.'},
  {q:'Es evidente que su crítica ___ vigente hoy.',o:['sigue','siga'],c:0,fb:'Sigue: es evidente que afirma; indicativo.'}]},
 {t:'order',tit:'Ordena la segunda redondilla',lines:['si con ansia sin igual','solicitáis su desdén,','¿por qué queréis que obren bien','si las incitáis al mal?'],fb:'La redondilla rima abba: igual / mal, desdén / bien.'},
 {t:'gap',tit:'Completa con vosotros',hint:'Sor Juana usa vosotros. Decide además el modo.',items:[
  {q:'¿Por qué queréis que ___ bien? (obrar, ellas)',a:['obren'],fb:'Querer que: subjuntivo.'},
  {q:'No veis que ___ la ocasión. (ser, vosotros)',a:['sois'],fb:'Ver que: indicativo.'},
  {q:'Os pido que no ___ sin razón. (acusar, vosotros)',a:['acuséis'],fb:'Pedir que: subjuntivo.'},
  {q:'Creo que la crítica ___ vigente. (seguir)',a:['sigue'],fb:'Creo que: indicativo.'}]}],
task:'Debate: ¿sigue existiendo la doble moral que denuncia Sor Juana? Prepara tres argumentos con estas estructuras: creo que + indicativo; no creo que + subjuntivo; es injusto que + subjuntivo.',
cando:['Puedo analizar la argumentación de un texto poético.','Puedo explicar por qué un mismo verbo puede ir con indicativo o con subjuntivo.','Puedo participar en un debate sobre igualdad con argumentos matizados.'],
links:[{k:'Texto',t:'Redondillas en Wikisource',u:ws('Hombres necios que acusáis')},{k:'Vídeo',t:'Otros recitados de «Hombres necios»',u:yt('Hombres necios que acusáis recitado')}]},

{id:'vallejo',lv:'C1',au:'vallejo',mis:'libreria',spine:'Los heraldos negros',short:'Vallejo',obra:'Los heraldos negros',autor:'César Vallejo',pais:'Perú',anio:'1918',gen:'Lírica',frag:'Los heraldos negros (primera estrofa)',fic:'modo',
foco:'Como si + imperfecto de subjuntivo',pcic:'Gramática: comparativas hipotéticas · Referentes culturales, vanguardia hispanoamericana (consolidación)',mcer:'Análisis y crítica · Escritura creativa',
pre:['¿Qué golpes de la vida, pérdidas o cambios, conoces?','Cuando algo no tiene explicación, ¿qué decimos? «No sé», «es como si...»'],verse:true,
tx:`Hay golpes en la vida, tan fuertes... ¡Yo no sé!
Golpes como del odio de Dios; como si ante ellos,
la {resaca|retroceso de las olas; aquí, lo que deja el sufrimiento} de todo lo sufrido
{se empozara|se quedara estancado, como agua en un pozo} en el alma... ¡Yo no sé!`,
ctx:'Este poema abre el primer libro de Vallejo: el dolor humano como golpes que llegan sin explicación. Los heraldos negros son los mensajeros de esas desgracias.',
gt:'«Como si se empozara»: imaginar para explicar',gx:'Como si + imperfecto de subjuntivo (se empozara) introduce una comparación hipotética: un mundo imaginado para explicar el real. No declaramos que ocurra; lo imaginamos. El estribillo ¡Yo no sé! marca el límite del saber del poeta, y hay presenta la existencia de esos golpes como un hecho.',
ej:[
 {t:'choice',tit:'¿Has entendido la estrofa?',hint:'Fíjate en el estribillo.',items:[
  {q:'El poeta entiende perfectamente el porqué del dolor.',o:VF,c:1,fb:'Falso: repite «¡Yo no sé!».'},
  {q:'Los golpes de la vida son muy fuertes.',o:VF,c:0,fb:'Verdadero: «tan fuertes...».'},
  {q:'El poeta compara los golpes con el odio de Dios.',o:VF,c:0,fb:'Verdadero: «Golpes como del odio de Dios».'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras resaltadas.',items:[
  {q:'resaca',o:['retroceso de las olas; lo que queda','alegría','tormenta'],c:0,fb:'Hoy resaca es también el malestar después de beber.'},
  {q:'empozarse',o:['quedarse estancado, como agua en un pozo','correr','subir'],c:0,fb:'El sufrimiento se acumula y no se va.'},
  {q:'heraldo',o:['mensajero que anuncia algo','soldado','sacerdote'],c:0,fb:'Los heraldos negros anuncian la desgracia.'}]},
 {t:'choice',tit:'Lo real y lo imaginado',hint:'Como si siempre abre un mundo imaginado.',items:[
  {q:'Me miró como si no me ___.',o:['conocía','conociera'],c:1,fb:'Conociera: comparación hipotética con como si.'},
  {q:'Hay golpes tan fuertes que ___ difícil seguir.',o:['es','sea'],c:0,fb:'Es: tan... que + indicativo cuando declaramos la consecuencia real.'},
  {q:'«Como si [...] se empozara en el alma»: la comparación es...',o:['hipotética, imaginada','real, observada'],c:0,fb:'Vallejo imagina el sufrimiento como agua estancada.'},
  {q:'Vive como si ___ el último día.',o:['es','fuera'],c:1,fb:'Fuera: como si + imperfecto de subjuntivo.'}]},
 {t:'sort',tit:'¿Real o imaginado?',hint:'Busca como si.',cats:['Real (indicativo)','Imaginado (subjuntivo)'],items:[{q:'hay golpes en la vida',c:0},{q:'como si se empozara en el alma',c:1},{q:'yo no sé',c:0},{q:'como si fuera el último día',c:1}],fb:'El poema mezcla lo que afirma (hay golpes) y lo que imagina para entenderlo.'},
 {t:'gap',tit:'Completa con como si',hint:'Como si + imperfecto de subjuntivo (-ra o -se).',items:[
  {q:'Me habló como si no me ___. (conocer)',a:['conociera','conociese'],fb:'Imperfecto de subjuntivo.'},
  {q:'Gasta dinero como si ___ millonario. (ser)',a:['fuera','fuese'],fb:'Imperfecto de subjuntivo.'},
  {q:'Lloraba como si el mundo ___. (terminar)',a:['terminara','terminase'],fb:'Imperfecto de subjuntivo.'},
  {q:'Hay golpes tan fuertes que no ___ qué decir. (saber, yo)',a:['sé'],fb:'Consecuencia real: indicativo.'}]}],
task:'Escribe cuatro versos que empiecen «Hay ___ en la vida, tan ___... ¡Yo no sé!» e incluyan una comparación con como si + imperfecto de subjuntivo.',
cando:['Puedo comprender y comentar un texto de vanguardia con lenguaje no convencional.','Puedo construir comparaciones hipotéticas con como si.','Puedo expresar emociones complejas con matices.'],
links:[{k:'Texto',t:'Los heraldos negros en Wikisource',u:ws('Los heraldos negros Vallejo')},{k:'Vídeo',t:'Otros recitados del poema',u:yt('Los heraldos negros César Vallejo recitado')}]}
];

const SV={
 ser:'<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="18" y="14" width="124" height="92" rx="16" class="pf"/><circle cx="56" cy="62" r="17" class="pa"/><circle cx="96" cy="44" r="11" class="pm"/><circle cx="108" cy="80" r="11" class="pm"/></svg>',
 estar:'<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M8 100h144" class="ps"/><path d="M18 100C46 74 84 112 116 90" class="pd"/><path d="M120 90c-13-15-19-26-19-37a19 19 0 0 1 38 0c0 11-6 22-19 37z" class="pa"/><circle cx="120" cy="53" r="7" class="pw"/></svg>',
 imp:'<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M6 60h148" class="ps"/><rect x="30" y="34" width="100" height="52" rx="10" class="pf"/><path d="M10 34h18M10 86h18M132 34h18M132 86h18" class="pd"/><path d="M58 60q22-20 44 0q-22 20-44 0z" class="pw"/><circle cx="80" cy="60" r="7" class="pa"/></svg>',
 ind:'<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M6 90h148" class="ps"/><rect x="18" y="66" width="32" height="24" rx="4" class="pa"/><rect x="64" y="66" width="32" height="24" rx="4" class="pa"/><rect x="110" y="66" width="32" height="24" rx="4" class="pa"/><path d="M58 26q22-20 44 0q-22 20-44 0z" class="pw"/><circle cx="80" cy="26" r="7" class="pa"/><path d="M80 40v18" class="pd"/></svg>',
 dec:'<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M26 14h108a12 12 0 0 1 12 12v50a12 12 0 0 1-12 12H72l-24 20V88H26a12 12 0 0 1-12-12V26a12 12 0 0 1 12-12z" class="pa"/><path d="M54 52l16 16 34-34" class="pck"/></svg>',
 nodec:'<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M40 84a22 22 0 0 1-4-43 26 26 0 0 1 48-12 22 22 0 0 1 38 14 20 20 0 0 1-2 41z" class="pcl"/><circle cx="34" cy="99" r="6" class="pcl"/><circle cx="20" cy="111" r="3.5" class="pcl"/><circle cx="62" cy="62" r="6" class="pa"/><circle cx="80" cy="62" r="6" class="pa"/><circle cx="98" cy="62" r="6" class="pa"/></svg>',
 venir:'<svg viewBox="0 0 160 120" aria-hidden="true"><circle cx="122" cy="36" r="14" class="pa"/><path d="M100 104V82a22 22 0 0 1 44 0v22z" class="pa"/><path d="M12 72h70" class="par"/><path d="M70 58l14 14-14 14" class="par"/></svg>',
 ir:'<svg viewBox="0 0 160 120" aria-hidden="true"><circle cx="38" cy="36" r="14" class="pa"/><path d="M16 104V82a22 22 0 0 1 44 0v22z" class="pa"/><path d="M76 72h70" class="par"/><path d="M134 58l14 14-14 14" class="par"/></svg>'};
