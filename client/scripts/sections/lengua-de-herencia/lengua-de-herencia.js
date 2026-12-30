/* ELEnautas · Español como lengua de herencia */
/* ===== Español como lengua de herencia: 100 actividades de A1 a C2, de la infancia a la edad adulta ===== */
/* [id, edad, nivel, destreza, modalidad, título, tarea] · edad: inf (4-7), pri (8-11), ado (12-17), adu (adultos) */
const ELHE={inf:['Infantil','4-7 años','#ff7a00'],pri:['Primaria','8-11 años','#14b86a'],ado:['Adolescentes','12-17 años','#1f6fd1'],adu:['Personas adultas','18 años o más','#9b3fd1']};
const ELHD={oral:['🗣️','Hablar y escuchar'],lectura:['📖','Leer'],escritura:['✍️','Escribir'],orto:['🔤','Ortografía'],familia:['👪','Familia y memoria'],cultura:['🎉','Cultura'],identidad:['🌱','Identidad'],mediacion:['🔁','Mediación y registros']};
const ELHM={ind:'Individual',grupo:'En grupo',familia:'Con la familia'};
const ELH=[
['i01','inf','A1','oral','familia','Las palabras de mi casa','Con un adulto de la familia, recorre la casa y nombra en español diez objetos; pega una etiqueta con dibujo en cada uno durante una semana.'],
['i02','inf','A1','familia','familia','¿Cómo me llamaban de bebé?','Pregunta a tu familia por tus apodos cariñosos en español y dibuja una tarjeta con cada uno.'],
['i03','inf','A1','cultura','grupo','Canciones de cuna de la familia','Cada familia graba o enseña una canción de cuna tradicional; en clase se escuchan y se dibuja lo que cuentan.'],
['i04','inf','A1','oral','grupo','La caja de los colores','Saca objetos de una caja y di su color en español; quien acierta tres seguidos gana una pegatina de Raíces.'],
['i05','inf','A1','lectura','familia','Cuento de noche en español','Una noche a la semana, la familia lee un cuento corto en español; el niño elige su dibujo favorito y lo explica.'],
['i06','inf','A1','cultura','grupo','La piñata de las palabras','Cada caramelo de la piñata lleva pegada una palabra en español; al recogerla, el niño la dice en voz alta.'],
['i07','inf','A1','identidad','ind','Mi bandera y mi mapa','Colorea el mapa del país de tu familia y señala dónde vive alguien querido.'],
['i08','inf','A1','oral','familia','Videollamada con los abuelos','Prepara con ayuda tres preguntas sencillas para tus abuelos (¿qué comes?, ¿qué tiempo hace?, ¿me quieres?) y hazlas en una videollamada.'],
['i09','inf','A1','oral','grupo','Simón dice en español','Juego de movimiento con las partes del cuerpo y los verbos de acción en español.'],
['i10','inf','A2','familia','familia','La receta de la abuela','Cocina con un familiar un plato sencillo y graba un vídeo diciendo los ingredientes en español.'],
['i11','inf','A1','cultura','grupo','Juegos de palmas','Aprende un juego de palmas tradicional en español y enséñalo a otro grupo.'],
['i12','inf','A2','lectura','grupo','Mi primer libro de palabras','Cada niño aporta una página con un dibujo y una palabra de su casa; se encuaderna el libro de la clase.'],
['i13','inf','A1','oral','ind','El teléfono de juguete','Practica con un teléfono de juguete: saludar, decir tu nombre y despedirte en español.'],
['i14','inf','A2','cultura','familia','Fiestas de mi familia','Dibuja una fiesta que se celebra en tu casa (un cumpleaños, el Día de Muertos, la Navidad) y explica qué se come.'],
['i15','inf','A1','orto','grupo','La ñ es nuestra','Busca en revistas palabras con ñ, recórtalas y haz un collage gigante con la letra.'],
['i16','inf','A2','oral','grupo','Veo, veo en español','Juego del «veo, veo» con colores y letras para ampliar vocabulario.'],
['i17','inf','A2','identidad','ind','Hablo dos lenguas','Dibújate con dos bocadillos: lo que dices en español y lo que dices en la otra lengua.'],
['i18','inf','A1','familia','familia','El árbol de mi familia','Con fotos o dibujos, construye tu árbol familiar y aprende a decir abuelo, tía, primo en español.'],
['i19','inf','A2','lectura','grupo','Teatro de títeres','Representar con títeres un cuento tradicional del mundo hispano, como «La Ratita presumida».'],
['i20','inf','A2','oral','grupo','La tienda de la clase','Jugar a comprar y vender frutas en español con monedas de juguete.'],
['p01','pri','A1','orto','ind','B de burro, v de vaca','Clasifica veinte palabras que dices en casa según se escriban con b o con v; inventa un truco para recordarlas.'],
['p02','pri','A2','orto','grupo','La hache que no suena','Busca en un cuento diez palabras con h y haz un cartel con dibujos: hola, hielo, huevo, hormiga…'],
['p03','pri','A2','escritura','ind','Mi diario de fin de semana','Escribe cada lunes cinco frases sobre tu fin de semana en español; tu docente subraya una cosa bien hecha y una para mejorar.'],
['p04','pri','A2','familia','familia','Entrevista a mi abuela','Prepara cinco preguntas sobre la infancia de tu abuela o abuelo y escribe sus respuestas.'],
['p05','pri','A1','oral','grupo','El dado de las preguntas','Tira un dado con preguntas en cada cara (¿qué te gusta?, ¿dónde vives?…) y responde en español.'],
['p06','pri','A2','lectura','ind','Club de lectura de cómics','Lee un cómic en español y cuéntalo en tres viñetas dibujadas por ti.'],
['p07','pri','A2','cultura','grupo','El mapa de nuestras familias','Cada estudiante sitúa en un mapa el país de su familia y presenta un plato, una canción y una palabra especial de allí.'],
['p08','pri','B1','escritura','ind','Carta a un primo lejano','Escribe una carta a un primo o una prima que viva en otro país contando tu vida y haciendo preguntas.'],
['p09','pri','A2','orto','grupo','Cazadores de tildes','En un texto del periódico infantil, busca palabras con tilde y clasifícalas en agudas, llanas y esdrújulas.'],
['p10','pri','A2','identidad','ind','Mi nombre tiene historia','Pregunta por qué te pusieron tu nombre y escribe su historia en un texto corto.'],
['p11','pri','B1','oral','grupo','Noticiario de la clase','Preparar en grupo un noticiario de cinco minutos en español con noticias del colegio.'],
['p12','pri','A2','cultura','familia','Refranes de casa','Recoge tres refranes que se dicen en tu familia, explica cuándo se usan y dibuja uno.'],
['p13','pri','A1','oral','grupo','Bingo de verbos','Bingo con dibujos de acciones; para cantar línea hay que decir una frase con cada verbo.'],
['p14','pri','A2','lectura','grupo','Leyendas de nuestros países','Cada grupo lee una leyenda (la Llorona, el Dorado, la Ciguapa…) y la cuenta con dibujos.'],
['p15','pri','B1','mediacion','familia','Traductor por un día','Piensa en una vez en que ayudaste a tu familia traduciendo; escribe cómo te sentiste y qué palabras fueron difíciles.'],
['p16','pri','A2','escritura','grupo','El libro de recetas de la clase','Cada estudiante escribe en español la receta de un plato de casa con imperativos.'],
['p17','pri','A2','oral','ind','Mi canción favorita','Presenta una canción en español que te guste: quién la canta, de qué trata y por qué te gusta (sin copiar la letra).'],
['p18','pri','B1','orto','ind','Mayúsculas y minúsculas','Corrige un texto con errores de mayúsculas (días, meses, nombres, países) y explica cada corrección.'],
['p19','pri','A2','familia','familia','El objeto con historia','Elige un objeto antiguo de tu casa, pregunta su historia y preséntalo a la clase.'],
['p20','pri','B1','cultura','grupo','Feria de países','Montar stands de los países de las familias con información, música y juegos.'],
['p21','pri','A2','identidad','grupo','Mis dos mundos','Haz un dibujo dividido en dos: lo que haces en español y lo que haces en la otra lengua; comparte con la clase.'],
['p22','pri','B1','lectura','ind','Detective de palabras','Lee un cuento y apunta las palabras que no conoces; descubre su significado por el contexto antes de mirarlo en el diccionario.'],
['p23','pri','A2','oral','grupo','Trabalenguas en equipo','Competición de trabalenguas: gana el equipo que los dice más rápido y sin errores.'],
['p24','pri','B1','escritura','grupo','Periódico mural','Escribir noticias, entrevistas y chistes en español para un periódico mural del pasillo.'],
['p25','pri','A2','cultura','familia','Juegos de antes','Pregunta a tus mayores a qué jugaban y enseña uno de esos juegos a la clase.'],
['a01','ado','A2','orto','ind','Escribo como hablo, pero mejor','Graba un audio contando tu día y después escríbelo; revisa tildes, b/v, h y ll/y con una lista de control.'],
['a02','ado','B1','mediacion','ind','Del chat al correo formal','Transforma un mensaje informal de chat en un correo formal a un profesor; compara vocabulario y saludos.'],
['a03','ado','B1','identidad','ind','¿De dónde soy?','Escribe un texto de 150 palabras sobre lo que significa para ti tener dos lenguas y dos culturas.'],
['a04','ado','B1','familia','familia','Historia oral de la migración','Entrevista a un familiar sobre su llegada al país: cuándo, por qué, qué fue lo más difícil; graba con su permiso.'],
['a05','ado','B1','lectura','grupo','Club de lectura juvenil','Leer por capítulos una novela juvenil en español y debatir cada semana sobre los personajes.'],
['a06','ado','B2','escritura','ind','Reseña de una serie','Escribe una reseña de una serie en español para la revista del centro con valoración argumentada.'],
['a07','ado','A2','oral','grupo','Pódcast de las raíces','Grabar un episodio de pódcast de diez minutos sobre la cultura de las familias del grupo.'],
['a08','ado','B1','cultura','grupo','Música y migración','Analizar canciones sobre la migración (el tema, el narrador, las imágenes) sin reproducir las letras; presentar conclusiones.'],
['a09','ado','B2','mediacion','grupo','Registros: de la calle a la radio','Grabar una misma noticia en tres registros: con amigos, en casa y en la radio.'],
['a10','ado','B1','orto','grupo','La batalla de las tildes','Concurso por equipos: frases con tildes diacríticas (tú/tu, él/el, sí/si, más/mas); gana quien acierte más.'],
['a11','ado','B2','identidad','grupo','Debate: ¿hay un español correcto?','Debatir sobre la variedad del español de cada familia y el español «de los libros»; llegar a conclusiones respetuosas.'],
['a12','ado','B1','familia','familia','Cartas que cruzan el mar','Escribe una carta a un familiar en el país de origen; pídele que te responda y comparar estilos de escritura.'],
['a13','ado','B2','lectura','ind','Leer a autores latinos de EE. UU.','Lee un fragmento de un autor latino (traducido o en español) y compara su experiencia con la tuya.'],
['a14','ado','A2','oral','ind','Presentación de un lugar querido','Presenta durante dos minutos un lugar del país de tu familia con fotos.'],
['a15','ado','B1','cultura','grupo','Gastronomía con historia','Investigar el origen de un plato familiar y preparar una ficha con mapa, ingredientes e historia.'],
['a16','ado','B2','escritura','ind','Microrrelatos de identidad','Escribe tres microrrelatos de 50 palabras sobre momentos en los que te sentiste entre dos lenguas.'],
['a17','ado','B1','mediacion','grupo','Intérpretes en la escuela','Simular una reunión entre familia y profesorado en la que un estudiante interpreta; reflexionar sobre la responsabilidad del intérprete.'],
['a18','ado','C1','escritura','ind','Ensayo: el valor de una lengua','Escribe un ensayo de 300 palabras sobre por qué mantener la lengua de la familia.'],
['a19','ado','B2','oral','grupo','Tertulia de actualidad','Comentar una noticia de un país hispanohablante con argumentos y turnos de palabra.'],
['a20','ado','B1','orto','ind','Diccionario de dudas personal','Haz tu propio diccionario de las palabras que más te cuesta escribir, con una regla o truco para cada una.'],
['a21','ado','A2','cultura','grupo','Calendario de fiestas','Hacer un calendario con las fiestas de los países de las familias y cómo se celebran.'],
['a22','ado','B2','identidad','ind','Mi lenguaje en las redes','Analiza tus publicaciones: ¿cuándo usas español, cuándo inglés, cuándo mezclas? Escribe conclusiones.'],
['a23','ado','B1','lectura','grupo','Leyendas urbanas en español','Leer y comparar leyendas urbanas de distintos países y escribir una nueva.'],
['a24','ado','C1','mediacion','ind','Resumir para la familia','Resume para tu familia, en español, un documento escolar en otra lengua; luego pide que te digan si lo entendieron.'],
['a25','ado','B2','familia','grupo','Museo de la memoria familiar','Exposición con objetos, fotos y testimonios de las familias, con cartelas escritas en español.'],
['a26','ado','B1','oral','grupo','Rap de las raíces','Componer en grupo un rap original sobre la historia del grupo y recitarlo con ritmo.'],
['a27','ado','C1','lectura','ind','Prensa de dos orillas','Compara cómo cuentan una misma noticia un periódico de tu país de residencia y otro del país de tu familia.'],
['a28','ado','B2','cultura','grupo','Cine con raíces','Ver una película de un país hispanohablante y preparar un cineforum con preguntas.'],
['a29','ado','A2','escritura','familia','Mensajes a la familia','Escribe durante una semana mensajes en español a tus familiares (sin abreviaturas) y recopílalos.'],
['a30','ado','C1','identidad','grupo','Manifiesto bilingüe','Redactar un manifiesto de diez puntos sobre el derecho a hablar la lengua de la familia en todos los espacios.'],
['d01','adu','B1','escritura','ind','Del oído a la escritura','Si hablas español, pero escribes poco, transcribe un audio de un minuto de tu familia y corrige con ayuda de un corrector.'],
['d02','adu','B1','mediacion','ind','El español del trabajo','Prepara un glosario de términos profesionales de tu sector en español y en la otra lengua.'],
['d03','adu','B2','escritura','ind','Correos formales','Escribe tres correos formales (solicitud, reclamación y agradecimiento) y revísalos con una lista de cortesía.'],
['d04','adu','B1','familia','familia','El libro de la familia','Recoge historias de tus mayores y escribe un pequeño libro familiar ilustrado con fotos.'],
['d05','adu','B2','lectura','grupo','Club de lectura de adultos','Leer una novela breve de un autor hispanohablante y reunirse tres veces para comentarla.'],
['d06','adu','B2','oral','ind','Hablar en público en español','Prepara una presentación de cinco minutos sobre tu profesión para estudiantes de tu comunidad.'],
['d07','adu','C1','mediacion','ind','Traducir para la comunidad','Traduce al español un folleto público (salud, escuela, ayuntamiento) y valora su claridad.'],
['d08','adu','B1','identidad','ind','Mi historia lingüística','Escribe tu biografía lingüística: qué lenguas aprendiste, cuándo, con quién, qué perdiste y qué recuperaste.'],
['d09','adu','B2','cultura','grupo','Gastronomía y memoria','Organizar una comida comunitaria en la que cada persona cuenta la historia de su plato.'],
['d10','adu','C1','escritura','ind','Columna de opinión','Escribe una columna para un medio local sobre la vida bilingüe en tu ciudad.'],
['d11','adu','B1','orto','ind','Ortografía para adultos','Repasa las reglas de acentuación con textos de tu vida diaria (recetas, mensajes, facturas).'],
['d12','adu','B2','familia','familia','Transmitir la lengua a mis hijos','Diseña un plan semanal para usar el español en casa con tus hijos: rutinas, lecturas, juegos.'],
['d13','adu','C1','lectura','ind','Leer la prensa del país de origen','Durante un mes, lee una noticia diaria de un periódico del país de tu familia y anota expresiones nuevas.'],
['d14','adu','B2','mediacion','grupo','Variedades en contacto','En grupo, comparar cómo se dice lo mismo en los países de origen de cada persona y hacer un glosario común.'],
['d15','adu','C2','escritura','ind','Relato autobiográfico','Escribe un relato autobiográfico de 800 palabras con voz literaria sobre tu historia lingüística.'],
['d16','adu','B1','oral','grupo','Tertulias de café','Reunirse cada semana para conversar sobre un tema de actualidad en español.'],
['d17','adu','C1','cultura','grupo','Patrimonio vivo','Documentar una tradición de la comunidad (fiesta, oficio, música) con entrevistas y fotos.'],
['d18','adu','C2','mediacion','ind','Mediación intercultural','Analiza un malentendido cultural vivido en el trabajo o en la familia y propón cómo resolverlo.'],
['d19','adu','B2','identidad','grupo','Círculo de identidad','Compartir en un círculo de diálogo qué significa para cada uno la lengua de herencia.'],
['d20','adu','C1','orto','ind','Corrección de estilo','Revisa un texto propio con criterios de estilo: repeticiones, conectores, puntuación y precisión léxica.'],
['d21','adu','C2','lectura','grupo','Seminario de literatura','Seminario sobre autores que escriben entre dos lenguas: lectura, análisis y debate.'],
['d22','adu','B2','oral','familia','Contar historias a los nietos','Prepara tres cuentos o recuerdos para contar en español a niños de tu familia.'],
['d23','adu','C1','escritura','grupo','Revista de la comunidad','Editar una revista con artículos, entrevistas y recetas de la comunidad hispanohablante.'],
['d24','adu','C2','identidad','ind','Ensayo sobre lengua y pertenencia','Escribe un ensayo de 1000 palabras sobre la relación entre lengua, pertenencia y ciudadanía.'],
['d25','adu','B1','familia','grupo','Árbol lingüístico de la comunidad','Construir un mural con las lenguas y variedades de las familias del grupo y sus historias.']];
const ELHM2=Object.fromEntries(ELH.map(x=>[x[0],x]));
const elhCard=x=>{const E=ELHE[x[1]],D=ELHD[x[3]],done=(S.elh||{})[x[0]];return '<article class="elhc'+(done?' done':'')+'" id="elh-'+x[0]+'" style="--c:'+E[2]+'"><p class="elht"><span class="lvb" style="--c:'+(GL[x[2]]?GL[x[2]].c:'#34385a')+'">'+x[2]+'</span><span>'+E[0]+' · '+E[1]+'</span><span>'+D[0]+' '+D[1]+'</span><span>'+ELHM[x[4]]+'</span></p><h3 class="h4">'+x[5]+'</h3><p>'+x[6]+'</p><div class="row">'+(done?'<span class="ok">✔ Hecha</span>':'<button type="button" class="btn ghost" data-act="elhok" data-x="'+x[0]+'">✔ La he hecho (+10)</button>')+'</div></article>'};
const elhBadges=()=>{const d=S.elh||{};return '<div class="elhbad">'+Object.keys(ELHD).map(k=>{const n=ELH.filter(x=>x[3]===k&&d[x[0]]).length,ok=n>=3;return '<span class="elhb'+(ok?' on':'')+'" title="'+ELHD[k][1]+'"><b aria-hidden="true">'+ELHD[k][0]+'</b>'+ELHD[k][1]+' <small>'+Math.min(n,3)+'/3</small></span>'}).join('')+'</div>'};
const renderELH=()=>{const o=$('#elhout');if(!o)return;const fe=S.elhe||'todas',fl=S.elhl||'Todos',fd=S.elhd||'todas';
 const L=ELH.filter(x=>(fe==='todas'||x[1]===fe)&&(fl==='Todos'||x[2]===fl)&&(fd==='todas'||x[3]===fd));
 o.innerHTML='<div class="card elhpass"><h2 class="h4">Insignias Raíces</h2><p class="mini">Completa tres actividades de una misma destreza para conseguir su insignia. '+Object.keys(S.elh||{}).length+' de '+ELH.length+' actividades hechas.</p>'+elhBadges()+'</div>'
 +'<div class="m18fil"><div class="dchips" role="group" aria-label="Edad">'+['todas'].concat(Object.keys(ELHE)).map(k=>'<button type="button" data-act="elhe" data-v="'+k+'" aria-pressed="'+(k===fe)+'" style="--c:'+(ELHE[k]?ELHE[k][2]:'#34385a')+'">'+(ELHE[k]?ELHE[k][0]+' ('+ELHE[k][1]+')':'Todas las edades')+'</button>').join('')+'</div>'
 +'<div class="lvchips" role="group" aria-label="Nivel">'+['Todos','A1','A2','B1','B2','C1','C2'].map(l=>'<button type="button" data-act="elhl" data-v="'+l+'" aria-pressed="'+(l===fl)+'" style="--c:'+(GL[l]?GL[l].c:'#34385a')+'">'+l+'</button>').join('')+'</div>'
 +'<div class="dchips" role="group" aria-label="Destreza">'+['todas'].concat(Object.keys(ELHD)).map(k=>'<button type="button" data-act="elhd" data-v="'+k+'" aria-pressed="'+(k===fd)+'" style="--c:#0f6e70">'+(ELHD[k]?ELHD[k][0]+' '+ELHD[k][1]:'Todas las destrezas')+'</button>').join('')+'</div></div>'
 +'<p class="mini">'+L.length+' actividades</p><div class="elhgrid">'+L.map(elhCard).join('')+'</div>'};
const v18elh=(a,b)=>{
 if(a==='elhe'){S.elhe=b.dataset.v;save();renderELH();return true}
 if(a==='elhl'){S.elhl=b.dataset.v;save();renderELH();return true}
 if(a==='elhd'){S.elhd=b.dataset.v;save();renderELH();return true}
 if(a==='elhok'){S.elh=S.elh||{};if(!S.elh[b.dataset.x]){S.elh[b.dataset.x]=Date.now();save();addPts(10,'¡Actividad de herencia completada!')}renderELH();return true}
 return false};
