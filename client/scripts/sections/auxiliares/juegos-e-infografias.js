/* ELEnautas · Auxiliares: juegos interactivos e infografías */
/* ===== Auxiliares de conversación: juegos interactivos para proyectar y ocho infografías con Patri y Giusi ===== */
const AX21G=[['ahorcado','🎈','Ahorcado','Adivinan la palabra letra a letra antes de que exploten los siete globos.',['Divide la clase en dos equipos que se turnan para decir letras.','Antes de empezar, lee la pista en voz alta y pide que la parafraseen.','Al terminar, cada equipo hace una frase con la palabra.']],
 ['ruleta','🎡','Ruleta','Retos de conversación, temas o el nombre de quien habla: gira y a hablar.',['Proyecta la ruleta y deja que un alumno la gire.','Con «¿A quién le toca?» escribe los nombres del grupo y nadie se queda sin hablar.','Si sale «Mímica» o «Define», solo quien juega mira la palabra.']],
 ['bingo','🎱','Bingo','La clase escucha definiciones y marca las palabras en su cartón.',['Imprime los 24 cartones o deja que cada estudiante juegue en su móvil.','Toca «Cantar»: suena la definición y se ve en pantalla.','Quien cante línea o bingo lee sus palabras y la clase comprueba.']],
 ['crucigrama','🧩','Crucigrama','Crucigramas nuevos con el vocabulario de cada nivel y tema.',['Resolverlo en parejas: uno lee la pista, el otro escribe.','Proyecta el crucigrama y resolverlo entre todos en cinco minutos.','Imprímelo con las soluciones para usarlo sin pantalla.']],
 ['adivina','🔎','Adivina qué','Cuatro pistas, de más vagas a más concretas. Cuantas menos se necesiten, más puntos.',['Lee la primera pista y deja treinta segundos para pensar.','Cada equipo solo puede responder una vez por pista.','Usa el marcador por equipos para llevar la cuenta.']],
 ['quien','🕵️','Adivina quién','Personajes célebres del mundo hispánico: preguntas de sí o no hasta dar con la persona.',['Proyecta el tablero y deja que la clase formule las preguntas en voz alta.','Insiste en las estructuras: «¿Es de…?», «¿Nació antes de…?», «¿Ganó…?».','Imprime las tarjetas «¿Quién soy?» para jugar con la frente.']]];
const ax21Games=()=>{const g=S.ax21g||'ahorcado',lv=S.ax21l||'A1',cat=S.ax21c||'Todas',G=AX21G.find(x=>x[0]===g)||AX21G[0];
 const word=['ahorcado','bingo','crucigrama','adivina'].includes(g);
 let body='';
 if(g==='ahorcado'){const J=JG21.axah;body=(J&&J.lv===lv&&J.cat===cat)?ah21HTML('axah',J.o):jgAh('axah',lv,cat,{});JG21.axah.lv=lv;JG21.axah.cat=cat}
 else if(g==='ruleta'){const J=JG21.axrl;body=rl21HTML('axrl',J?J.mode:'retos',lv)}
 else if(g==='bingo')body=bg21HTML('axbg',lv,cat);
 else if(g==='crucigrama'){const n=S.ax21n||0;body=cwBlock('axcw-'+lv+'-'+cat+'-'+n,jgBank(lv,cat).map(x=>[x.w,x.d]),{open:true,t:'Vocabulario '+lv+(cat!=='Todas'?' · '+cat:''),lv,seed:hs(lv+cat)+n*7919})||'<p class="empty">No hay bastantes palabras con este filtro.</p>'}
 else if(g==='adivina'){const J=JG21.axaq;body=(J&&J.lv===lv&&J.cat===cat)?aq21HTML('axaq',J.o):jgAq('axaq',lv,cat,{teams:true});JG21.axaq.lv=lv;JG21.axaq.cat=cat}
 else body=jgQn('axqn');
 return '<div class="ax21"><p class="mini">Juegos para proyectar en clase o para jugar en el móvil. Suman puntos en ELEnautas y funcionan con teclado y lector de pantalla.</p><div class="ax21gs" role="group" aria-label="Juego">'+AX21G.map(x=>'<button type="button" data-act="ax21g" data-g="'+x[0]+'" aria-pressed="'+(x[0]===g)+'"><b aria-hidden="true">'+x[1]+'</b><span>'+x[2]+'</span></button>').join('')+'</div>'
  +(g==='quien'?'':'<div class="axf"><p class="mini">Nivel</p><div class="lvchips" role="group" aria-label="Nivel">'+GLS.map(x=>'<button type="button" data-act="ax21l" data-l="'+x+'" style="--c:'+GL[x].c+'" aria-pressed="'+(x===lv)+'">'+x+'</button>').join('')+'</div>'+(word?'<label class="mini ax21cat">Tipo de clase temática <select class="ax21c">'+jgCats(lv).map(c=>'<option'+(c===cat?' selected':'')+'>'+esc(c)+'</option>').join('')+'</select></label>':'')+'</div>')
  +'<section class="card ax21g"><h3 class="h4">'+G[1]+' '+G[2]+'</h3><p>'+G[3]+'</p>'+body+(g==='crucigrama'?'<p class="row"><button type="button" class="btn ghost" data-act="ax21n">🔀 Otro crucigrama</button></p>':'')+'</section>'
  +'<section class="card xpl"><h3 class="h5">Cómo usarlo en clase</h3><ol>'+G[4].map(s=>'<li>'+s+'</li>').join('')+'</ol></section></div>'};
document.addEventListener('change',ev=>{const t=ev.target;if(t&&t.classList&&t.classList.contains('ax21c')){S.ax21c=t.value;save();renderAux();const s=$('.ax21c');if(s)s.focus()}});
/* ---------- Infografías para auxiliares ---------- */
const AX21IG=[
 {id:'primer-dia',t:'Tu primer día como auxiliar',ch:'giusi',ic:'👋',c:'#e4002b',
  extra:[['Antes de llegar','Pregunta al profesorado qué nivel tiene cada grupo, cuánto dura la sesión y si estarás con la clase entera o con grupos pequeños.'],['En la primera clase','Preséntate con fotos o un mapa de tu ciudad, cuenta qué te gusta hacer y deja muchas preguntas abiertas para el grupo.']],
  gram:['Habla despacio, pero con naturalidad','Escribe en la pizarra las palabras clave','Aprende pronto los nombres de tus alumnos','Ten siempre un juego de reserva'],gt:'Cuatro claves',
  fr:['Me llamo… y soy de…','¿Alguien conoce mi país?','¿Alguien ha estado en…?','¿Alguna pregunta? Adelante'],ft:'Frases para empezar',
  tip:'Lleva un objeto típico de tu región: abre la conversación mejor que cualquier diapositiva.',tipt:'Truco',
  task:'En grupos, preparar cinco preguntas para conocer al auxiliar; después, cada grupo presenta lo que ha descubierto.'},
 {id:'romper-hielo',t:'Diez juegos para romper el hielo',ch:'patri',ic:'🧊',c:'#0083b0',
  gram:['Dos verdades y una mentira','Encuentra a alguien que…','La pelota de las preguntas','Mi nombre y un adjetivo con la misma letra','El objeto misterioso de la bolsa','Bingo de personas','Línea del tiempo de cumpleaños','¿Qué prefieres…?','La palabra encadenada','Adivina quién soy'],gt:'Los juegos',
  fr:['¿Qué prefieres: playa o montaña?','¿Has estado alguna vez en…?','Busca a alguien que sepa cocinar'],ft:'Ejemplos',
  tip:'Elige juegos en los que hable todo el mundo a la vez: en los grupos grandes, la ronda de uno en uno aburre.',tipt:'Consejo',
  task:'Cada grupo elige un juego de la lista, lo adapta al tema de la semana y lo dirige durante cinco minutos.'},
 {id:'corregir',t:'Corregir sin cortar la conversación',ch:'giusi',ic:'✍️',c:'#0f8a4c',
  extra:[['La reformulación','Repite la frase del estudiante de forma correcta y sigue hablando: «Ayer fui al cine.» «¡Ah, fuiste al cine! ¿Qué viste?».'],['El cuaderno del auxiliar','Apunta los errores frecuentes mientras hablan y dedica los últimos cinco minutos a comentarlos sin decir quién los cometió.']],
  gram:['Prioriza los errores que impiden entender','No corrijas cada palabra','Celebra el intento antes que la forma','Pide a la clase que corrija entre todos'],gt:'Principios',
  fr:['¿Cómo dirías…?','Casi: escucha otra vez','¡Muy bien dicho!','¿Puedes repetirlo con el pasado?'],ft:'Frases útiles',
  tip:'Si corriges un error, deja que el estudiante diga la frase completa otra vez. Así lo recuerda.',tipt:'Ojo',
  task:'En parejas, una persona cuenta su fin de semana y la otra reformula los errores sin interrumpir; después cambiar los papeles.'},
 {id:'preguntas',t:'Preguntas que hacen hablar',ch:'patri',ic:'❓',c:'#a86f00',
  tab:{h:['Pregunta cerrada','Pregunta abierta'],r:[['¿Te gusta el cine?','¿Qué película verías otra vez? ¿Por qué?'],['¿Tienes hermanos?','¿Cómo es un domingo en tu casa?'],['¿Has viajado?','¿Qué lugar te sorprendió más?'],['¿Es difícil el español?','¿Qué es lo más raro del español para ti?'],['¿Comes fruta?','¿Qué comida de tu país echarías de menos?']]},tabt:'De cerrada a abierta',
  fr:['¿Por qué?','¿Y tú qué harías?','¿Me pones un ejemplo?','¿Qué pasó después?'],ft:'Para tirar del hilo',
  tip:'Espera cinco segundos después de preguntar: el silencio también es tiempo para pensar.',tipt:'Consejo',
  task:'Transforma diez preguntas cerradas de un libro de texto en preguntas abiertas y pruébalas con un compañero.'},
 {id:'juegos-uso',t:'Ruleta, bingo, ahorcado: cómo sacarles partido',ch:'giusi',ic:'🎲',c:'#8e44ad',
  gram:['Ruleta: decide quién habla o qué reto toca','Bingo: repasa el vocabulario de la unidad','Ahorcado: trabaja la ortografía y las letras','Crucigrama: une definición y palabra','Adivina qué: practica la descripción','Adivina quién: preguntas de sí o no'],gt:'Para qué sirve cada juego',
  fr:['¡Te toca!','¿Quién quiere girar?','¡Línea!','¿Es una persona famosa?'],ft:'Frases de juego',
  tip:'Cierra cada juego con una pregunta de conversación: el juego es la excusa, el objetivo es hablar.',tipt:'Idea',
  task:'Elige uno de los juegos interactivos de ELEnautas y prepara una sesión de veinte minutos: juego, conversación y cierre.'},
 {id:'niveles',t:'Una actividad, cuatro niveles',ch:'patri',ic:'📶',c:'#1f3fae',
  tab:{h:['Nivel','Describe tu ciudad'],r:[['A1','Di cinco palabras: plaza, río, museo…'],['A2','Hay un mercado y me gusta porque…'],['B1','Si vienes a mi ciudad, te recomiendo que…'],['B2','Lo que más echo de menos de mi ciudad es…']]},tabt:'Ejemplo',
  gram:['A1: palabras y frases muy cortas','A2: describir y contar lo cotidiano','B1: opinar, recomendar, contar experiencias','B2: argumentar y matizar'],gt:'Qué se puede pedir',
  fr:['¿Cómo es…?','¿Qué hay en…?','¿Qué me recomiendas?','¿Qué cambiarías?'],ft:'Preguntas por nivel',
  tip:'Si el grupo es mixto, da la misma tarea con dos versiones: una con modelo y otra libre.',tipt:'Consejo',
  task:'Adapta una actividad de tu país a los cuatro niveles y compártela con el profesorado del centro.'},
 {id:'cultura',t:'Hablar de tu país sin estereotipos',ch:'giusi',ic:'🌎',c:'#0f6e70',
  extra:[['Muestra la diversidad','Habla de regiones, lenguas, acentos y costumbres distintas: ningún país es una sola cosa.'],['Parte de su experiencia','Pregunta qué saben ya de tu país y de dónde viene esa idea; luego compara con tu realidad.']],
  gram:['Evita las generalizaciones («todos los…»)','Cuenta experiencias personales','Usa datos y ejemplos concretos','Invita a comparar con su propia cultura'],gt:'Cuatro pautas',
  fr:['En mi región…','Depende de la zona','Yo, por ejemplo…','¿Y en tu país?'],ft:'Frases para matizar',
  tip:'Lleva música, recetas o anuncios actuales: la cultura de hoy interesa más que el folclore de postal.',tipt:'Truco',
  task:'En grupos, cada estudiante escribe tres ideas que tiene sobre el país del auxiliar; el auxiliar las confirma, las matiza o las desmiente.'},
 {id:'grupo-grande',t:'Gestionar un grupo grande',ch:'patri',ic:'👥',c:'#d4430b',
  gram:['Trabaja en parejas o en grupos de cuatro','Da un tiempo claro a cada tarea','Asigna papeles: portavoz, secretario, moderador','Usa una señal acordada para pedir silencio','Recorre las mesas y escucha'],gt:'Estrategias',
  fr:['Tres minutos para hacerlo','¿Quién es el portavoz?','Cambiar de pareja','Contar a la clase lo hablado'],ft:'Consignas',
  tip:'Con la ruleta «¿A quién le toca?» repartes la palabra de forma justa y sin discusiones.',tipt:'Idea',
  task:'Diseña una actividad para treinta estudiantes en la que todo el grupo hable al menos cinco minutos.'}];
const ig21Add=R=>{AX21IG.forEach(o=>{R['aux-'+o.id]=Object.assign({sub:'Auxiliares de conversación',lv:'A1 · A2 · B1 · B2',chE:'habla',say:'¡Hola! Soy '+(CHR[o.ch]||{n:''}).n+'. '+o.t+'.',exn:4,
  prof:{obj:'Preparar la sesión de conversación con recursos prácticos para auxiliares.',steps:[['Proyecta',5,'Comentar la infografía: ¿qué ideas ya usabais?'],['Prueba',15,'Llevar a la práctica una de las ideas con el grupo.'],['Reflexiona',5,'¿Qué ha funcionado? ¿Qué cambiaríais?']],err:'Evita convertir la sesión en una clase magistral: el auxiliar está para que el alumnado hable.',rub:IG19RUB.Clases},
  foot:'Auxiliares de conversación',grp:'Auxiliares',href:'#auxiliares'},o)})};
const ax21Ig=()=>'<p class="mini">Ocho infografías para preparar tus clases de conversación, presentadas por Patri y Giusi. Descárgalas en PNG o SVG, o ábrelas en grande para proyectarlas; cada una tiene versión para docentes.</p><div class="iggrid">'+AX21IG.map(o=>{const k='aux-'+o.id,x=IGALL()[k];return x?'<article class="igc card"><div class="igthumb">'+igSVG(x)+'</div><h3 class="h4">'+esc(x.t)+'</h3>'+igBtns(k)+'</article>':''}).join('')+'</div>';
const ax21act=(a,b)=>{if(a==='ax21g'){S.ax21g=b.dataset.g;save();renderAux();refo('.ax21gs button[data-g="'+S.ax21g+'"]');return true}if(a==='ax21l'){S.ax21l=b.dataset.l;S.ax21c='Todas';save();renderAux();refo('.lvchips button[data-l="'+S.ax21l+'"]');return true}if(a==='ax21n'){S.ax21n=(S.ax21n||0)+1;renderAux();return true}return false};
