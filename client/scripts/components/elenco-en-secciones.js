/* ELEnautas · Los personajes presentan cada sección (v31) */
/* Al entrar en una vista, una franja .el31 muestra una charla breve entre dos o tres de los ocho amigos
   (ver docs/personajes.md). La franja se puede plegar; la preferencia se guarda por vista en S.el31. */
const EL31OK=['jorge','candela','giusi','patri','marcelo','eduardo','odair','svieta'];
/* Cada escena es una lista de turnos [personaje, texto]. Las de las vistas de detalle reciben el título (t), que puede venir vacío. */
const EL31={
 inicio:[['jorge','¡Hola! Soy Jorge y vivo en Salamanca. En la fachada de su catedral hay un astronauta de piedra, y de ahí viene nuestro nombre, ELEnautas.'],['svieta','Yo lo estuve buscando una hora... ¡y lo encontró él! Ahora vivo en Lima y te ayudo con la pronunciación.'],['candela','Y yo te espero en Ciudad de México con la literatura. Elige por dónde empezar, que en cada sección te recibe alguien del grupo.']],
 gramatica:[['marcelo','Jorge, ayer dije «soy cansado» y todo el mundo sonrió. ¿Qué hice mal?'],['jorge','Casi nada, Marcelo. Para decir cómo te sientes en este momento usamos estar, así que dirías «estoy cansado». Aquí cada tema tiene un dibujo que lo explica.'],['marcelo','Ta, entonces empiezo por ser y estar. En Uruguay, «ta» quiere decir «vale».']],
 'gramatica-inductiva':[['patri','¿Hoy no nos das la regla, Jorge?'],['jorge','Hoy no. Primero miras los ejemplos, buscas lo que se repite y escribes tú la regla.'],['patri','¡Qué chévere! En Colombia, «chévere» significa «genial». Lo que descubro sola se me olvida menos.']],
 'gramatica-funcional':[['odair','Jorge, en el trabajo nadie me pregunta por el subjuntivo. Lo que necesito es pedir un favor o quejarme con educación.'],['jorge','Pues eso es la gramática funcional. Empiezas por lo que quieres hacer y luego eliges las palabras que mejor encajan.'],['odair','Ajá, me convence. En Panamá decimos «ajá» para decir «de acuerdo, te sigo».']],
 contrastiva:[['giusi','Che, Svieta, ¡casi pido un burro para el pan! En italiano, «burro» es la mantequilla.'],['svieta','Es un falso amigo, una palabra que se parece y significa otra cosa. Y ese «che» es muy de Buenos Aires, sirve para llamar a alguien, como «oye».'],['marcelo','Aquí eliges tu lengua y ves lo que te ayuda y lo que te confunde. ¡Yo voy directo al portugués!']],
 pronunciacion:[['svieta','Hola, soy Svieta. Durante meses dije «pero» cuando quería decir «perro». ¡Mi perro no entendía nada!'],['patri','La erre fuerte cuesta a mucha gente. ¿Cómo lo arreglaste?'],['svieta','Con trucos y práctica, como los que tienes aquí para cada lengua. Escucha, repite y graba tu voz.']],
 fichas:[['giusi','Jorge, mañana tengo clase y no me da tiempo a preparar nada.'],['jorge','Tranquila. Cada ficha trae la explicación con dibujos, los errores más frecuentes y diez actividades listas para imprimir.'],['giusi','¡Bárbaro! Así decimos «genial» en Argentina.']],
 literatura:[['candela','¡Hola! Soy Candela y te escribo desde Ciudad de México. Ahorita estoy leyendo un cuento precioso.'],['eduardo','¿«Ahorita» es ahora mismo o dentro de un rato?'],['candela','¡Depende! En México puede ser las dos cosas. Aquí tienes lecturas por niveles, autores, teatro y refranes. Empieza por algo corto, que las ganas de leer crecen solas.']],
 itinerarios:[['jorge','Candela, una alumna me pregunta qué leer con un B1.'],['candela','Que siga un itinerario. Cada uno ordena las lecturas de su nivel, de la más sencilla a la más difícil.'],['jorge','Como una ruta de senderismo, pero con libros.']],
 unidad:t=>[['candela',t?'Hoy leemos «'+t+'». Si una palabra te frena, tócala y verás qué significa.':'Hoy toca leer. Si una palabra te frena, tócala y verás qué significa.'],['svieta','Yo primero lo escucho en voz alta y después lo leo. Así me fijo también en la pronunciación.']],
 autores:[['eduardo','Cinco siglos de literatura en una sola línea. ¡Ni en mis museos está todo tan ordenado!'],['candela','Toca una época y conoce a sus autoras y autores. Verás que muchos se leían entre ellos.']],
 teatro:[['giusi','Candela, ¿el teatro del Siglo de Oro se entiende hoy?'],['candela','¡Claro! Tiene amores, celos, enredos y criados muy graciosos. Es como una serie de ahora, pero en verso.'],['giusi','Entonces leo una escena con vos. Bueno, contigo, que «vos» es como decimos «tú» en Argentina.']],
 refranero:[['marcelo','Candela, ¿qué significa «a quien madruga, Dios le ayuda»?'],['candela','Que levantarse temprano trae recompensa. Los refranes guardan lo que la gente ha aprendido durante siglos, y la literatura está llena de ellos.'],['marcelo','Mañana me levanto a las seis... o eso voy a intentar.']],
 guinea:[['candela','Eduardo, ¿sabes en qué país de África el español es lengua oficial?'],['eduardo','En Guinea Ecuatorial. Y tiene escritoras y escritores con mucho que contar.'],['candela','Aquí los conoces y lees fragmentos de sus obras.']],
 actuales:[['patri','Candela, ¿qué se escribe ahora en España?'],['candela','Hay de todo, desde novela y poesía hasta ensayo y teatro. Aquí tienes autoras y autores de las últimas décadas, cada uno con su ficha.']],
 folcloricas:[['giusi','Mi abuela cantaba coplas en su cocina de Nápoles, ¡y no sabía español!'],['candela','La copla viajó muy lejos. Aquí conoces a las grandes folclóricas y cómo contaba su vida la prensa del corazón.']],
 taller:[['svieta','Acabo de leer un poema que me ha emocionado. ¿Dónde lo cuento?'],['candela','En el taller de lectores. Escribes lo que has sentido, lo compartes y lees lo que opinan los demás.']],
 pasaporte:[['patri','¡Mira, Jorge, mi pasaporte lector ya tiene tres sellos!'],['jorge','¡Enhorabuena! Cada lectura y cada misión suman puntos e insignias. Al final te espera un diploma con tu nombre.']],
 misiones:[['jorge','Las misiones se hacen fuera del aula. Por ejemplo, encontrar una calle con nombre de escritora.'],['marcelo','En Montevideo hay muchas. ¡Salgo con mi mate, la infusión que aquí llevamos a todas partes!'],['jorge','Cuando la cumplas, márcala aquí y ganarás puntos.']],
 fonoteca:[['svieta','Me encanta leer y escuchar a la vez.'],['candela','Pues aquí están los vídeos y los audios de las lecturas. Para, repite y vuelve a escuchar las veces que quieras.']],
 profesorado:[['jorge','Esta página es para quienes dan clase. Explica cómo usar con un grupo las lecturas, las misiones y el pasaporte.'],['candela','Y propone tres caminos para empezar mañana mismo.']],
 cine:[['marcelo','¡Hola, Candela! ¿Vemos una película esta noche?'],['candela','¡Va! En México, «va» quiere decir «de acuerdo». Aquí hay veinte, con actividades para antes, durante y después de verlas. Elige tu nivel y apaga la luz.']],
 pelicula:t=>[['candela',t?'Hoy vemos «'+t+'». Antes de darle al botón, lee la ficha y prepara las palabras clave.':'Antes de darle al botón, lee la ficha y prepara las palabras clave.'],['eduardo','Y al terminar, a comentarla. Lo mejor de una película es hablar de ella después.']],
 efe:[['odair','¡Hola! Soy Odair y trabajo en logística en Ciudad de Panamá. En la oficina hablo español todo el día.'],['eduardo','Yo, en Brasil, llamaba «oficina» al taller del coche. ¡Qué lío cuando llegué a Chile!'],['odair','Ajá, un falso amigo. Por cierto, en Panamá decimos mucho «ajá» para decir «te entiendo». Aquí aprendes el español de cada profesión, del hotel al hospital.']],
 ofertas:[['giusi','Odair, busco trabajo como profesora de español. ¿Por dónde empiezo?'],['odair','Por aquí. Hay plazas en universidades, colegios y academias de todo el mundo. Filtra por país y prepara bien tu carta.']],
 academico:[['eduardo','Tengo que presentar un trabajo en un congreso y quiero sonar profesional.'],['odair','Aquí tienes los géneros académicos con su estructura y sus expresiones, del resumen a la defensa oral.'],['eduardo','Perfecto. Esta vez no me pongo nervioso.']],
 temas:[['giusi','¡Hola! Soy Giusi, cocinera y profe en Buenos Aires. Aquí hay trescientas clases temáticas, de la comida a los viajes.'],['patri','¿Trescientas? ¡No terminamos ni en un año!'],['giusi','No hace falta hacerlas todas. Elige tu nivel y un tema que te guste. Cada clase trae juegos y retos.']],
 tema:t=>[['giusi',t?'Hoy toca «'+t+'». ¿Preparada, Patri?':'Hoy toca clase temática. ¿Preparada, Patri?'],['patri','¡Lista! Primero repaso el vocabulario y después me lanzo a los juegos.']],
 'clases-online':[['patri','Giusi, hoy doy la clase por videollamada. ¿Se puede jugar igual que en el aula?'],['giusi','¡Sí, y es re fácil! En Argentina, «re» significa «muy». La clase se proyecta en la pantalla, el grupo se reparte en equipos y la web lleva la cuenta de los puntos.']],
 conversacion:[['marcelo','En mis clases de conversación lo importante es hablar, aunque haya errores.'],['giusi','Sí, y las correcciones mejor al final. Aquí hay juegos de rol, debates y tarjetas para que nadie se quede callado.']],
 juegos:[['patri','¿Jugamos, Marcelo? Tengo bingo, memoria y ahorcado.'],['marcelo','¡Dale! En Uruguay, «dale» quiere decir «vamos». Los juegos sirven para el vocabulario de cualquier clase y se juegan por equipos.']],
 infografias:[['svieta','Patri, ¿qué es eso tan colorido?'],['patri','¡Infografías! Cada una explica un tema en una sola página y trae la actividad «¿Quién tiene razón?». Las descargas y las llevas a clase.']],
 infografia:t=>[['patri',t?'Mira bien «'+t+'» y lee lo que dice cada personaje.':'Mira bien la infografía y lee lo que dice cada personaje.'],['svieta','Después decide quién tiene razón. ¡A veces nos equivocamos a propósito!']],
 musica:[['patri','¡Hola! Soy Patri, maestra de música en Bogotá. Con una canción se aprende el subjuntivo casi sin darse cuenta.'],['giusi','¿En serio? Yo lo aprendí cantando boleros.'],['patri','Pues aquí tienes ciento veinte canciones, veinte por nivel. ¡Sube el volumen!']],
 cancion:t=>[['patri',t?'Hoy escuchamos «'+t+'». Primero solo la música; después, la letra y las actividades.':'Primero escuchamos solo la música; después, la letra y las actividades.'],['marcelo','¡Yo me pido el estribillo!']],
 artista:t=>[['patri',t?'Esta es la ficha de '+t+'. Descubre su vida y sus canciones más conocidas.':'Descubre la vida de esta cantante o este cantante y sus canciones más conocidas.'],['giusi','¡Y luego las cantamos juntas!']],
 flamenco:[['patri','Jorge, ¿me enseñas a hacer palmas?'],['jorge','Claro. En el flamenco manda el compás. Aquí tienes su historia, sus palos, que son sus estilos, y un metrónomo para practicar.'],['patri','¡Uno, dos, tres! Bueno... casi.']],
 ritmos:[['patri','Del vallenato de Colombia al candombe de Uruguay, ¡toda América baila!'],['marcelo','Toca un país en el mapa y escucha su ritmo. Yo me quedo con el candombe, la música de tambores de Montevideo.']],
 infantil:[['patri','¡Hola, peques! Soy Patri. Aquí las palabras suenan al tocarlas y las rimas se dicen con palmas.'],['jorge','Yo me sé una de animales. ¿Me ayudas, Patri?'],['patri','¡Claro! Vamos a jugar todos juntos.']],
 aicle:[['eduardo','Patri, ¿se pueden aprender Ciencias y español a la vez?'],['patri','¡Claro! Eso es AICLE. Estudias una materia en español y aprendes la lengua por el camino. Aquí hay unidades para cada asignatura.']],
 podcast:[['candela','¿Te pones los cascos, Marcelo? Empieza «Café con eñe».'],['marcelo','Ta, que en Uruguay quiere decir «vale». Escucho el episodio, en el que dos voces charlan como en una sobremesa, y luego contesto las preguntas.']],
 dictado:[['svieta','Hoy hacemos un dictado. Escucha, escribe y luego corriges tú.'],['giusi','¿Y si no oigo bien una palabra?'],['svieta','Repítela las veces que quieras. La voz puede ir más despacio y hasta decir los signos de puntuación.']],
 cuestionarios:[['marcelo','¡Cuenta atrás! ¿Quién responde primero?'],['patri','Cuidado, Marcelo, que la rapidez da puntos, pero un error rompe la racha. Elige tu nivel y ¡a jugar!']],
 prueba:[['eduardo','Svieta, ¿cómo sé cuál es mi nivel?'],['svieta','Haz la prueba. Contestas preguntas de gramática, vocabulario y comprensión, y al final te dice por dónde seguir.'],['eduardo','¿Y si me sale un nivel más bajo del que esperaba?'],['svieta','Pues ya sabes por dónde empezar. ¡Sin nervios, pata! En Perú, «pata» quiere decir «amigo».']],
 niveles:[['jorge','Svieta, ¿cómo le explicas a alguien qué significan A1, B2 o C1?'],['svieta','Le digo que son los niveles del Marco común europeo. Elige uno y verás lo que ya sabes hacer y lo que te falta.']],
 dele:[['eduardo','¡Hola! Soy Eduardo y vivo en Santiago de Chile. Me presenté al DELE C1 con sesenta y cinco años, y aprobé.'],['odair','¡Bacán! ¿Lo digo bien? En Chile significa «genial». ¿Cómo lo preparaste?'],['eduardo','Lo dices perfecto. Lo preparé con modelos de examen como estos, de A1 a C2. Practica cada prueba con calma y mirando el reloj.']],
 escolares:[['patri','Eduardo, mi grupo de doce años quiere un diploma de español.'],['eduardo','Para ellos está el DELE para escolares, con temas del colegio y de su día a día. Aquí tienen modelos para practicar.']],
 examen:t=>[['eduardo',t?'Vamos con «'+t+'». Lee las instrucciones con calma antes de empezar.':'Vamos con este modelo de examen. Lee las instrucciones con calma antes de empezar.'],['svieta','Y vigila el reloj. Si una pregunta se te resiste, sigue adelante y vuelve a ella al final.']],
 siele:[['odair','Necesito certificar mi español para el trabajo, y rápido.'],['eduardo','Entonces te conviene el SIELE. Se hace por ordenador y un solo examen sirve para todos los niveles. Aquí practicas cada prueba.']],
 ccse:[['svieta','Una alumna mía de Lima quiere la nacionalidad española y le piden la prueba CCSE. ¿Es difícil?'],['eduardo','Son preguntas sobre la Constitución y la vida en España. Con estas preguntas de práctica llegará tranquila al examen.']],
 arte:[['eduardo','Fui arquitecto y ahora soy guía de museos. ¿Me acompañas, Candela?'],['candela','¡Encantada! Del Prado al Museo del Oro de Bogotá, aquí hay veintiocho museos y monumentos.'],['eduardo','Toca uno y te cuento sus obras más importantes.']],
 galeria:[['patri','Eduardo, ¡mira el mural que ha hecho mi clase!'],['eduardo','Precioso. En esta galería se publican trabajos de clases de todo el mundo. Seguro que te dan ideas para tus proyectos.']],
 paises:[['eduardo','Cada uno de nosotros vive en un país distinto. Yo, en Chile.'],['svieta','Yo, en Perú. Y Odair, en Panamá.'],['odair','Toca un país del mapa y descubre su historia, sus lugares y su manera de hablar.']],
 lenguas:[['svieta','En Perú, además del español, se hablan el quechua y el aimara. ¡Estoy aprendiendo a saludar en quechua!'],['marcelo','Y en Paraguay, el guaraní. Aquí conoces las lenguas que conviven con el español.']],
 lengua:[['eduardo','«Almohada», «tomate», «chocolate»... ¿Sabes de dónde vienen estas palabras?'],['candela','La primera, del árabe, y las otras dos, del náhuatl, una lengua que se sigue hablando en México. Aquí descubres la historia del español, su léxico y su voz.']],
 variedades:[['marcelo','En Montevideo digo «ómnibus». ¿Y ustedes?'],['giusi','En Buenos Aires, «colectivo».'],['candela','Y en México, «camión». Las tres significan «autobús», y ninguna es mejor que otra. Aquí comparas las palabras de cada país.']],
 'lenguas-contacto':[['marcelo','En la frontera entre Uruguay y Brasil se habla portuñol, una mezcla de portugués y español.'],['eduardo','Como el llanito de Gibraltar. ¡Y en La Gomera hay una forma de hablar silbando, el silbo gomero!'],['marcelo','Aquí conoces estas formas de hablar y haces actividades con ellas.']],
 herencia:[['candela','Hay quien habla español en casa, con su familia, pero estudia en otra lengua.'],['marcelo','Como mis sobrinos. Lo entienden todo, pero escribir les cuesta.'],['candela','Para ellos son estas actividades. Parten de lo que ya saben y lo hacen crecer.']],
 filipinas:[['eduardo','En Filipinas el español dejó miles de palabras, como «mesa», «silya» o «kumusta».'],['odair','¡«Kumusta» viene de «¿cómo está?»! Aquí descubres esa historia compartida.']],
 'eeuu-hispano':[['odair','En Estados Unidos millones de personas hablan español en casa.'],['candela','Y el español llegó allí antes que el inglés. Aquí conoces su historia, su música y su forma de hablar.']],
 puentes:[['svieta','Leí un poema de Lorca traducido al ruso en San Petersburgo, mucho antes de aprender español.'],['giusi','¡Qué lindo! Estas historias unen culturas y lenguas. Elige una y crúzala como si fuera un puente.']],
 accesible:[['svieta','Toda la web se puede usar con teclado y con lector de pantalla.'],['jorge','Y aquí tienes, además, un curso completo de español en audio. Escucha, repite y avanza a tu ritmo.']],
 senas:[['patri','Svieta, quiero aprender a saludar en lengua de señas, como la llamamos en Colombia.'],['svieta','¡Buena idea! Cada país tiene la suya, y en España se dice «lengua de signos». Aquí ves cómo se relacionan con el español y cómo enseñar español a personas sordas.']],
 alfabetizacion:[['odair','Un compañero de trabajo quiere aprender a leer y escribir. Tiene cincuenta años.'],['patri','¡Nunca es tarde! Aquí hay tareas para personas adultas, paso a paso y con temas de la vida diaria.']],
 autoaprendizaje:[['marcelo','Esta semana no tengo clase. ¿Puedo practicar por mi cuenta?'],['svieta','¡Claro! Hay cien actividades por nivel. Haz unas pocas cada día y mira cómo crece tu progreso.']],
 tareas:[['odair','Me gusta aprender con un objetivo real, como organizar un viaje.'],['jorge','Eso es el enfoque por tareas. Cada unidad termina con algo que de verdad sabes hacer en español.']],
 tarea:t=>[['jorge',t?'Vamos con «'+t+'». Primero mira el objetivo, que todo lo demás te ayuda a conseguirlo.':'Primero mira el objetivo, que todo lo demás te ayuda a conseguirlo.'],['odair','¡Manos a la obra! Lo bueno es que al final sabes hacer algo de verdad.']],
 ficha:t=>[['giusi',t?'La ficha «'+t+'» me la llevo mañana a clase.':'Esta ficha me la llevo mañana a clase.'],['jorge','Elige la lengua de tu grupo y las explicaciones se adaptan. Después, a imprimir.']],
 materiales:[['giusi','¿Cincuenta actividades por nivel? ¡Tengo clase para todo el curso!'],['jorge','Las hay de gramática, de vocabulario, de pronunciación y de expresión oral. Elige el nivel y prepara tu sesión.']],
 actividades:[['patri','Jorge, hoy quiero trabajar solo la comprensión auditiva.'],['jorge','Aquí está todo ordenado por destrezas, ya sea hablar, escribir, leer o escuchar. Elige la que quieras y empieza.']],
 auxiliares:[['marcelo','El curso que viene me voy de auxiliar de conversación a un colegio. ¡Qué nervios!'],['giusi','Tranquilo, que aquí tienes fichas, juegos y presentaciones listas para el aula.']],
 lectores:[['eduardo','Candela, me han ofrecido un lectorado de español en una universidad.'],['candela','¡Enhorabuena! Aquí tienes cursos completos de treinta horas, de A1 a B2, con materiales para cada sesión.']],
 profes:[['jorge','Este es el rincón del profesorado. Aquí reunimos materiales, fichas y cursos.'],['odair','Y también las ofertas de trabajo, que siempre interesan.']],
 formacion:[['odair','Jorge, ¿dónde encuentro cursos para mejorar como profe?'],['jorge','Aquí hay cursos, congresos y revistas de ELE. Formarse también forma parte del trabajo.']],
 'aula-virtual':[['patri','Odair, esta semana mi grupo trabaja desde casa.'],['odair','Entonces usa el aula virtual. Tienes el chat de la clase, las tareas, la biblioteca y la videollamada en el mismo sitio.']],
 asistente:[['svieta','Jorge, ¿quién es Eñe?'],['jorge','El asistente de ELEnautas. Pídele una ficha, una actividad o unos ejercicios y te los prepara al momento.']],
 tablon:[['giusi','Busco un grupo de conversación en Buenos Aires.'],['marcelo','Mira en el tablón. Profes y estudiantes publican aquí sus clases y sus intercambios.']],
 sugerencias:[['odair','¿Echas algo de menos en ELEnautas?'],['patri','¡Cuéntanoslo aquí! Leemos todas las ideas.']],
 contacto:[['jorge','¿Quieres colaborar o proponer un taller? Escríbenos y te contestamos con mucho gusto.'],['candela','Y si es una idea rápida, también puedes dejarla en sugerencias.']],
 cuenta:[['odair','Con una cuenta guardas tu progreso y puedes unirte a una clase.'],['patri','Y si das clase, creas tu grupo con un código. ¡Así de fácil!']],
 privacidad:[['svieta','Aquí te contamos qué datos guardamos y para qué. Te adelanto que son muy pocos.'],['odair','Ni publicidad ni rastreo. Léelo con calma.']],
 'aviso-legal':[['eduardo','Estas son las condiciones de uso de la web.'],['jorge','En pocas palabras, ELEnautas es gratuita y está hecha para aprender y enseñar español.']],
 nosotros:[['candela','Jorge, ¿cómo empezó todo esto?'],['jorge','En el aula, con mis alumnos y alumnas. Aquí te cuento quién soy, por qué nació ELEnautas y quiénes me acompañan.']],
 conversar:[['patri','¡Hola! Aquí hablas con nosotros, con el micrófono o por escrito. Yo hablo despacio y con frases cortas.'],['marcelo','Y yo hablo como en una charla entre amigos, sin frenar. Elige a alguien de tu nivel y propón un tema.'],['patri','Si te equivocas, no pasa nada. Te lo explicamos con cariño.']],
 comics:[['giusi','Patri, ¿te gustan los cómics?'],['patri','¡Me encantan! Los dibujos te ayudan a entender sin traducir. Elige una historieta, léela con calma y fíjate en cómo hablan los personajes.']],
 videos:[['eduardo','Candela, ¿qué vídeo me recomiendas para practicar la comprensión?'],['candela','Cualquiera de esta sección. Míralo una vez sin subtítulos y luego vuelve a verlo para fijarte en los detalles.']]
};
/* título de la vista de detalle (vacío si es el genérico) */
const el31Tit=v=>{try{if(v==='unidad'&&CUR&&CUR.obra)return String(CUR.obra);const h=document.querySelector('.view[data-view="'+v+'"] h1');let t=h?h.textContent.replace(/\s+/g,' ').trim():'';if(!t||t===TIT[v])return '';return t.length>80?t.slice(0,77).replace(/\s+\S*$/,'')+'…':t}catch(e){return ''}};
const el31Escena=v=>{let s=EL31[v];if(typeof s==='function')s=s(el31Tit(v));
 if(!s){const t=TIT[v]||'';s=[['jorge',t?'Te damos la bienvenida a «'+t+'».':'Te damos la bienvenida.'],['candela','Echa un vistazo con calma y empieza por lo que más te apetezca.']]}
 return s.filter(x=>EL31OK.includes(x[0])&&typeof CHR!=='undefined'&&CHR[x[0]])};
const el31Quien=sc=>{const k=[];sc.forEach(x=>{if(!k.includes(x[0]))k.push(x[0])});return k};
const el31Y=ks=>{const n=ks.map(k=>CHR[k].n);return n.length>1?n.slice(0,-1).join(', ')+' y '+n[n.length-1]:(n[0]||'')};
const el31HTML=(v,sc,pleg)=>{const ks=el31Quien(sc),id='el31c-'+v;
 return '<aside class="el31'+(pleg?' el31-pleg':'')+'" data-v="'+esc(v)+'" aria-label="Los personajes presentan esta sección" style="--c1:'+CHR[ks[0]].c+';--c2:'+CHR[ks[1]||ks[0]].c+'"><div class="el31-in">'
 +'<div class="el31-cab"><span class="el31-caras" aria-hidden="true">'+ks.map(k=>'<span class="el31-cara" style="--c:'+CHR[k].c+'">'+chSVG(k,34,'feliz')+'</span>').join('')+'</span>'
 +'<p class="el31-tit">'+esc(el31Y(ks))+' te '+(v==='inicio'?(ks.length>1?'dan':'da')+' la bienvenida':(ks.length>1?'presentan':'presenta')+' esta sección')+'</p>'
 +'<span class="el31-bots"><button type="button" class="el31-bt el31-play" data-el31="play">▶ Escuchar la conversación</button>'
 +'<button type="button" class="el31-bt el31-tog" data-el31="tog" aria-expanded="'+(!pleg)+'" aria-controls="'+id+'">'+(pleg?'Ver a los personajes':'Ocultar')+'</button></span></div>'
 +'<ol class="el31-charla" id="'+id+'">'+sc.map((x,i)=>'<li class="el31-t" style="--c:'+CHR[x[0]].c+';--i:'+i+'" data-k="'+x[0]+'"><span class="el31-ava">'+chSVG(x[0],60,i%2?'habla':'feliz')+'</span><p class="el31-b"><b>'+esc(CHR[x[0]].n)+'</b> <span>'+esc(x[1])+'</span></p></li>').join('')+'</ol>'
 +'</div></aside>'};
/* dónde va la franja: después del friso, la miga de pan, los apartados y el selector de lengua, justo antes del contenido (en la portada, tras la cabecera) */
const EL31SALTA=['el31','fz','bcrumb','hubwrap','lgwrap'];
const el31Ancla=view=>{if(view.dataset.view==='inicio'){const h=view.querySelector(':scope>.hero13');if(h)return h.nextElementSibling}
 for(const c of view.children){if(EL31SALTA.some(k=>c.classList.contains(k))||/^(LINK|STYLE|SCRIPT)$/.test(c.tagName))continue;return c}return null};
let EL31P=0;
const el31Pinta=v=>{const view=document.querySelector('.view[data-view="'+v+'"]');if(!view)return;
 const old=view.querySelector(':scope>.el31'),sc=el31Escena(v);
 if(sc.length<1||el31Quien(sc).length<1){if(old)old.remove();return}
 const P=(S.el31&&typeof S.el31==='object')?S.el31:{};
 const own=!!Array.from(view.querySelectorAll('.ch20say')).some(x=>!x.closest('.el31'));
 const pleg=Object.prototype.hasOwnProperty.call(P,v)?!!P[v]:own;
 EL31P=0;const html=el31HTML(v,sc,pleg);
 if(old)old.remove();
 const a=el31Ancla(view);if(a)a.insertAdjacentHTML('beforebegin',html);else view.insertAdjacentHTML('beforeend',html)};
/* voz: chHablaDialogo (voces de cada personaje) si existe; si no, turno a turno con chHabla; si no, la voz general */
const el31Marca=(box,i)=>{$$('.el31-t',box).forEach((li,j)=>li.classList.toggle('el31-hab',j===i))};
const el31Fin=(box,tok)=>{if(tok!==EL31P)return;EL31P=0;if(!box)return;el31Marca(box,-1);const b=box.querySelector('.el31-play');if(b){b.textContent='▶ Escuchar la conversación';b.removeAttribute('aria-pressed')}};
const el31Habla=box=>{const tok=++EL31P,T=$$('.el31-t',box).map(li=>[li.dataset.k,(li.querySelector('.el31-b span').textContent||'').trim()]);
 const b=box.querySelector('.el31-play');if(b){b.textContent='■ Parar';b.setAttribute('aria-pressed','true')}
 const fin=()=>el31Fin(box,tok);
 try{
  if(typeof chHablaDialogo==='function'){el31Marca(box,0);Promise.resolve(chHablaDialogo(T,{onTurn:i=>{if(tok===EL31P)el31Marca(box,i)}})).then(fin,fin);return}
  if(typeof chHabla==='function'){let i=0;const sig=()=>{if(tok!==EL31P)return;if(i>=T.length)return fin();el31Marca(box,i);const t=T[i++];Promise.resolve(chHabla(t[0],t[1])).then(sig,sig)};sig();return}
  speak(T.map(x=>x[1]).join(' '));setTimeout(fin,1500)
 }catch(e){fin()}};
const el31Para=box=>{EL31P++;try{hush()}catch(e){}if(box){el31Marca(box,-1);const b=box.querySelector('.el31-play');if(b){b.textContent='▶ Escuchar la conversación';b.removeAttribute('aria-pressed')}}};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.el31 button[data-el31]');if(!b)return;const box=b.closest('.el31'),v=box.dataset.v,a=b.dataset.el31;
 if(a==='tog'){const p=!box.classList.contains('el31-pleg');if(!S.el31||typeof S.el31!=='object')S.el31={};S.el31[v]=p?1:0;save();box.classList.toggle('el31-pleg',p);b.textContent=p?'Ver a los personajes':'Ocultar';b.setAttribute('aria-expanded',String(!p));if(p&&EL31P)el31Para(box)}
 else if(a==='play'){if(EL31P&&b.getAttribute('aria-pressed')==='true')el31Para(box);else el31Habla(box)}});
