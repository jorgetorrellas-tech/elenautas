/* ELEnautas · Retratos ilustrados de los autores y lecturas añadidas */
/* ===== Retratos ilustrados (dibujos propios de ELEnautas) ===== */
const PTI={};let PTN=0;
const por=(A,cls)=>{const P=A.pt||{g:'m',s:'#efc6a4',h:'corto',hc:'#3a2416',c:'#00a3c4',k:'camisa',bg:'#ffe14d'};const id='p'+(++PTN);
 const s=P.s,hc=P.hc,x=P.x||[],f=P.g==='f',dk='rgba(80,40,30,.45)';
 let back='',front='',fh='',ex='',col='',ears=!/toca|capucha|melena|bob|tirabuzones/.test(P.h);
 const H={
  corto:'<path d="M41 57C39 38 49 30 61 30C73 30 82 38 79 57C77 47 70 41 60 41C50 41 44 47 41 57Z" fill="'+hc+'"/>',
  entradas:'<path d="M41 60C40 48 43 41 48 37C46 45 46 51 45 60Z" fill="'+hc+'"/><path d="M79 60C80 48 77 41 72 37C74 45 74 51 75 60Z" fill="'+hc+'"/><path d="M55 36Q60 33 65 36Q60 38 55 36Z" fill="'+hc+'"/>',
  ondas:'<path d="M37 62C32 40 44 27 60 27C77 27 89 40 83 62C81 50 76 44 70 42C66 47 58 47 54 43C50 46 44 50 40 58Z" fill="'+hc+'"/><path d="M46 36q5-6 10 0q5-6 10 0q5-6 10 0" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2"/>',
  raya:'<path d="M41 57C39 38 50 31 62 31C74 31 82 39 79 55C74 45 63 40 51 43C46 45 43 50 41 57Z" fill="'+hc+'"/><path d="M50 33Q52 38 51 43" stroke="rgba(255,255,255,.3)" stroke-width="1.5" fill="none"/>',
  rizado:[[44,47],[47,39],[53,34],[60,32],[67,33],[73,38],[77,46],[41,55],[79,55]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="7.5" fill="'+hc+'"/>').join(''),
  rapado:'<path d="M42 54C41 39 51 34 60 34C69 34 79 39 78 54C72 46 48 46 42 54Z" fill="'+hc+'" opacity=".85"/>',
  gorra:'<path d="M42 56C41 50 42 47 44 46L46 58Z" fill="'+hc+'"/><path d="M78 56C79 50 78 47 76 46L74 58Z" fill="'+hc+'"/><path d="M38 48C37 34 49 27 62 27C76 27 85 35 83 45L88 48C80 52 46 53 38 48Z" fill="#a0785a"/><path d="M40 47C50 50 74 50 86 47" stroke="#7a5a40" stroke-width="2" fill="none"/>',
  sombrero:'<path d="M41 58C40 50 42 47 44 46L46 60Z" fill="'+hc+'"/><path d="M79 58C80 50 78 47 76 46L74 60Z" fill="'+hc+'"/><ellipse cx="60" cy="42" rx="31" ry="6.5" fill="#8a7560"/><path d="M44 42C43 24 77 24 76 42Z" fill="#9c8670"/><path d="M44.5 37h31" stroke="#e4002b" stroke-width="4"/>',
  anon:'<path d="M38 50C38 32 50 26 62 26C76 26 84 34 82 50C74 44 46 44 38 50Z" fill="#a0785a"/>',
  recogido:'<circle cx="60" cy="29" r="9" fill="'+hc+'"/><path d="M41 59C39 40 50 33 60 33C70 33 81 40 79 59C77 47 70 41 60 41C50 41 43 47 41 59Z" fill="'+hc+'"/><path d="M60 34V41" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/>',
  lazo:'<circle cx="60" cy="30" r="9" fill="'+hc+'"/><path d="M41 59C39 40 50 33 60 33C70 33 81 40 79 59C77 47 70 41 60 41C50 41 43 47 41 59Z" fill="'+hc+'"/><path d="M60 26L44 16L46 34ZM60 26L76 16L74 34Z" fill="#ff3d8b"/><circle cx="60" cy="26" r="4" fill="#e4002b"/>',
  tirabuzones:'<circle cx="60" cy="29" r="8" fill="'+hc+'"/><path d="M41 58C39 40 50 33 60 33C70 33 81 40 79 58C77 47 70 41 60 41C50 41 43 47 41 58Z" fill="'+hc+'"/><path d="M60 34V41" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/>'+[52,60,68,76].map(y=>'<ellipse cx="38" cy="'+y+'" rx="4.5" ry="5" fill="'+hc+'"/><ellipse cx="82" cy="'+y+'" rx="4.5" ry="5" fill="'+hc+'"/>').join(''),
  melena:'<path d="M42 55C42 40 52 33 62 33C72 33 79 40 79 52C72 44 58 41 48 47Z" fill="'+hc+'"/>',
  bob:'<path d="M41 56C40 39 50 32 61 32C72 32 81 40 79 56C74 46 64 40 52 43C47 45 43 50 41 56Z" fill="'+hc+'"/>',
  corto_f:'<path d="M40 64C37 40 49 31 60 31C72 31 83 40 80 64C78 52 76 46 72 43C64 41 54 41 47 45C44 49 42 56 40 64Z" fill="'+hc+'"/>',
  tocado:'<path d="M39 52C39 33 50 27 60 27C70 27 81 33 81 52C76 42 70 38 60 38C50 38 44 42 39 52Z" fill="'+P.c+'"/><path d="M41 48C50 41 70 41 79 48" stroke="#ffd200" stroke-width="3" fill="none"/>',
  toca_c:'',toca_j:'',capucha:'<path d="M43 50C43 40 50 35 60 35C70 35 77 40 77 50C72 44 66 42 60 42C54 42 48 44 43 50Z" fill="'+hc+'"/><ellipse cx="60" cy="38" rx="9" ry="4" fill="'+s+'"/>'};
 if(P.h==='melena')back='<path d="M35 62C32 34 47 26 60 26C75 26 89 34 85 62L88 96H32Z" fill="'+hc+'"/>';
 if(P.h==='bob')back='<path d="M37 72C33 42 47 30 60 30C74 30 87 42 83 72L76 75H44Z" fill="'+hc+'"/>';
 if(P.h==='toca_c')back='<path d="M30 112C28 66 38 30 60 30C82 30 92 66 90 112Z" fill="#8a5a3b"/><ellipse cx="60" cy="60" rx="24" ry="28" fill="#fffdf6"/>';
 if(P.h==='toca_j')back='<path d="M30 112C28 66 38 30 60 30C82 30 92 66 90 112Z" fill="#4a3b6b"/><ellipse cx="60" cy="60" rx="24" ry="28" fill="#fffdf6"/>';
 if(P.h==='capucha')back='<path d="M32 104C30 62 40 32 60 32C80 32 90 62 88 104Z" fill="#efe6d4"/>';
 if(P.h==='tocado')back='<path d="M36 96C32 60 40 34 60 34C80 34 88 60 84 96Z" fill="#fffdf6" opacity=".9"/>';
 const K={
  gola:'<ellipse cx="60" cy="91" rx="27" ry="8" fill="#fffdf6" stroke="#d8d2c4"/><path d="M36 91q4 4 8 0q4 4 8 0q4 4 8 0q4 4 8 0q4 4 8 0q4 4 8 0" fill="none" stroke="#d8d2c4"/>',
  camisa:'<path d="M48 89L60 104L72 89L67 87L60 96L53 87Z" fill="#fffdf6"/>',
  corbata:'<path d="M48 89L60 104L72 89L67 87L60 96L53 87Z" fill="#fffdf6"/><path d="M57.5 96h5l2 14-4.5 5-4.5-5Z" fill="#2b3a8f"/>',
  pajarita:'<path d="M48 89L60 101L72 89L67 87L60 95L53 87Z" fill="#fffdf6"/><path d="M60 97L51 92V102ZM60 97L69 92V102Z" fill="#2b3a8f"/>',
  alto:'<path d="M50 80H70V93Q60 97 50 93Z" fill="'+P.c+'"/><path d="M50 92Q60 96 70 92" stroke="#fffdf6" stroke-width="2.5" fill="none"/>',
  escote:'<path d="M44 89Q60 106 76 89Z" fill="'+s+'"/>',
  toca:'<path d="M37 95C44 85 76 85 83 95C79 110 41 110 37 95Z" fill="#fffdf6"/>',
  habito:'<path d="M48 88H72L68 124H52Z" fill="#e7dcc6"/>',
  guayabera:'<path d="M47 89L60 100L73 89L68 87L60 94L52 87Z" fill="#fffdf6" stroke="#d8d2c4"/><path d="M45 100v20M75 100v20M52 104v16M68 104v16" stroke="#d8d2c4" stroke-width="1.5"/>'};
 const F={
  bigote:'<path d="M50 69C54 65 58 66 60 68C62 66 66 65 70 69C66 71 62 71 60 70C58 71 54 71 50 69Z" fill="'+hc+'"/>',
  perilla:'<path d="M50 69C54 65 58 66 60 68C62 66 66 65 70 69C66 71 62 71 60 70C58 71 54 71 50 69Z" fill="'+hc+'"/><path d="M55 75Q60 88 65 75Q60 78 55 75Z" fill="'+hc+'"/>',
  barba:'<path d="M41 60C42 79 50 87 60 87C70 87 78 79 79 60C77 70 71 75 60 75C49 75 43 70 41 60Z" fill="'+hc+'"/><path d="M50 69C54 65 58 66 60 68C62 66 66 65 70 69C66 71 62 71 60 70C58 71 54 71 50 69Z" fill="'+hc+'"/>',
  patillas:'<path d="M41 50h4.5v18q-2.5 2-4.5-2Z" fill="'+hc+'"/><path d="M79 50h-4.5v18q2.5 2 4.5-2Z" fill="'+hc+'"/><path d="M50 69C54 65 58 66 60 68C62 66 66 65 70 69C66 71 62 71 60 70C58 71 54 71 50 69Z" fill="'+hc+'"/>'};
 if(x.includes('gafas'))ex+='<g fill="none" stroke="#2b3a8f" stroke-width="1.8"><circle cx="53" cy="58" r="5.5"/><circle cx="67" cy="58" r="5.5"/><path d="M58.5 58h3"/></g>';
 if(x.includes('pendientes'))ex+='<circle cx="42" cy="68" r="2.4" fill="#ffd200"/><circle cx="78" cy="68" r="2.4" fill="#ffd200"/>';
 if(x.includes('flor'))ex+='<g transform="translate(77 40)">'+[0,72,144,216,288].map(a=>'<circle cx="0" cy="-5" r="4" fill="#ff3d8b" transform="rotate('+a+')"/>').join('')+'<circle r="3" fill="#ffd200"/></g>';
 if(x.includes('broche'))ex+='<circle cx="60" cy="94" r="4" fill="#ffd200" stroke="#e4002b" stroke-width="1.5"/>';
 if(x.includes('cruz'))ex+='<path d="M72 102v14M66 107h12" stroke="#e4002b" stroke-width="4" stroke-linecap="round"/>';
 if(x.includes('escudo'))ex+='<circle cx="60" cy="104" r="11" fill="#ffd200" stroke="#e4002b" stroke-width="2"/><circle cx="60" cy="104" r="6" fill="#00a3c4"/><circle cx="60" cy="102" r="2.5" fill="#f3d2b6"/>';
 const brow=x.includes('cejas')?3:1.8;
 const face='<ellipse cx="53" cy="58.5" rx="2.1" ry="2.5" fill="#3a2a3a"/><ellipse cx="67" cy="58.5" rx="2.1" ry="2.5" fill="#3a2a3a"/><circle cx="53.7" cy="57.7" r=".7" fill="#fff"/><circle cx="67.7" cy="57.7" r=".7" fill="#fff"/>'
  +'<path d="M48.5 52.5q4.5-3 9 0M62.5 52.5q4.5-3 9 0" stroke="'+(P.h==='toca_c'||P.h==='toca_j'?'#6b4a2e':hc)+'" stroke-width="'+brow+'" fill="none" stroke-linecap="round"/>'
  +'<path d="M60 60.5q-2.2 5.5.8 7.2" stroke="'+dk+'" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
  +'<path d="M55 72.5q5 3.6 10 0" stroke="#c0503c" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
  +(f?'<circle cx="48.5" cy="66" r="3.6" fill="#ff7a9a" opacity=".35"/><circle cx="71.5" cy="66" r="3.6" fill="#ff7a9a" opacity=".35"/>':'');
 const anonFace='<text x="60" y="70" text-anchor="middle" font-size="26" font-weight="700" fill="#e4002b" font-family="Georgia,serif">?</text>';
 return '<svg viewBox="0 0 120 120" class="emb pt'+(cls?' '+cls:'')+'" aria-hidden="true" focusable="false"><defs><clipPath id="'+id+'"><circle cx="60" cy="60" r="56"/></clipPath></defs>'
  +'<circle cx="60" cy="60" r="58" fill="'+P.bg+'"/><g clip-path="url(#'+id+')"><circle cx="60" cy="60" r="56" fill="'+P.bg+'"/>'
  +'<circle cx="18" cy="26" r="5" fill="#fff" opacity=".55"/><circle cx="100" cy="30" r="3.5" fill="#fff" opacity=".55"/><circle cx="96" cy="96" r="4.5" fill="#fff" opacity=".45"/>'
  +back+'<rect x="52" y="72" width="16" height="22" rx="6" fill="'+s+'"/><path d="M8 124C10 100 33 89 60 89C87 89 110 100 112 124Z" fill="'+P.c+'"/>'+(K[P.k]||'')
  +(ears?'<ellipse cx="41.5" cy="61" rx="3.6" ry="5.6" fill="'+s+'"/><ellipse cx="78.5" cy="61" rx="3.6" ry="5.6" fill="'+s+'"/>':'')
  +'<ellipse cx="60" cy="59" rx="18.5" ry="22.5" fill="'+s+'"/>'+(H[P.h]||'')+(P.h==='anon'?anonFace:face)+(F[P.f]||'')+ex
  +'</g><circle cx="60" cy="60" r="56.5" fill="none" stroke="#fff" stroke-width="3"/></svg>'};

U.push(
{id:'mistral',lv:'A2',au:'mistral',mis:'cancion',spine:'Dame la mano',short:'G. Mistral',obra:'Dame la mano (guía de lectura)',autor:'Gabriela Mistral',pais:'Chile',anio:'1924',gen:'Lírica',frag:'Guía de lectura: el poema está protegido por derechos de autor; léelo en Ternura (1924)',fic:'ser-estar',guia:true,
foco:'El futuro: lo que seremos juntos',pcic:'Gramática: futuro simple, ser + sustantivo · Referentes culturales, la ronda infantil (aproximación)',mcer:'Leer por placer · Expresar una reacción personal',
pre:['¿Conoces algún juego en el que los niños bailan en círculo?','¿Qué palabras asocias con la palabra «mano»?'],verse:false,
tx:`Esta es una guía, no el poema de Gabriela Mistral: su obra está protegida por derechos de autor. Búscalo en su libro Ternura (1924), en una biblioteca o en Memoria Chilena, la biblioteca digital de Chile.

«Dame la mano» es una {ronda|canción para bailar en círculo, con las manos unidas}: un poema corto para cantar y bailar. Empieza con una invitación: «Dame la mano y danzaremos». Una niña habla a otra y le promete un baile.

En el poema, las dos niñas se convierten en cosas de la naturaleza: primero en una flor y después en una {espiga|parte alta del trigo, donde están los granos} que se mueve con el viento. Al final sabemos sus nombres, Rosa y Esperanza, pero los nombres ya no importan: las dos son solo una {danza|baile} en una {colina|monte pequeño y redondo}.

Al leer, fíjate en los verbos: casi todos están en futuro, como una promesa. Fíjate también en las repeticiones, que dan al poema el ritmo de una canción.`,
ctx:'Es una ronda: un poema para bailar en círculo, de la mano. Pertenece a Ternura (1924), un libro de canciones de cuna y juegos que se canta en las escuelas de toda América.',
gt:'El futuro dibuja lo que vamos a ser',gx:'Casi todos los verbos están en futuro: danzaremos, seremos, cantaremos, bailarás, olvidarás. El futuro presenta el baile como algo seguro, una promesa. Y ser une a las dos niñas con lo que serán: una flor, una espiga, una danza.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Lee otra vez cada estrofa.',items:[
  {q:'Las dos personas del poema bailan juntas.',o:VF,c:0,fb:'Verdadero: se dan la mano y danzan.'},
  {q:'Una niña se llama Rosa y la otra Esperanza.',o:VF,c:0,fb:'Verdadero: son los nombres de las dos niñas.'},
  {q:'Al final, las dos niñas recuerdan muy bien sus nombres.',o:VF,c:1,fb:'Falso: los nombres ya no importan. Ya son solo una danza.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras marcadas del poema.',items:[
  {q:'danzar',o:['bailar','dormir','cantar'],c:0,fb:'Danzar es un sinónimo de bailar.'},
  {q:'una colina',o:['un monte pequeño','un río','una flor'],c:0,fb:'Las niñas bailan en una colina.'},
  {q:'una espiga',o:['la parte alta del trigo','una mano','un verso'],c:0,fb:'Con el viento, las espigas se mueven como olas.'}]},
 {t:'gap',tit:'Completa en futuro',hint:'Mira los verbos del poema: -é, -ás, -á, -emos, -éis, -án.',items:[
  {q:'Nosotras ___ juntas. (bailar)',a:['bailaremos'],fb:'Bailar + -emos.'},
  {q:'Tú ___ mi nombre. (olvidar)',a:['olvidarás'],fb:'Olvidar + -ás.'},
  {q:'Las dos ___ una danza. (ser)',a:['seremos','serán'],fb:'Ser + -emos (nosotras) o -án (ellas).'},
  {q:'Yo ___ el mismo verso. (cantar)',a:['cantaré'],fb:'Cantar + -é.'}]},
 {t:'order',tit:'Ordena las imágenes del poema',lines:['Una niña invita a otra a darle la mano.','Las dos son como una sola flor.','Las dos se mueven como una espiga.','Olvidan sus nombres: ya son una danza.'],fb:'El poema avanza de la invitación al baile hasta la danza final.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Dame la mano y bailaremos juntas.','Te llamas Rosa y yo me llamo Esperanza.','Mañana cantarás la misma canción.'],fb:'Fíjate en los futuros: bailaremos no lleva tilde, pero cantarás sí.'}],
task:'Escribe una ronda de cuatro versos para bailar con alguien: empieza con un imperativo («Dame...», «Ven...») y usa dos verbos en futuro.',
cando:['Puedo entender un poema breve y musical.','Puedo reconocer y formar el futuro simple.','Puedo escribir un texto breve con repeticiones.'],
links:[{k:'Libro',t:'Ternura (1924) en Memoria Chilena, Biblioteca Nacional de Chile',u:'https://www.memoriachilena.gob.cl/602/w3-article-100846.html'},{k:'Vídeo',t:'Versiones cantadas de «Dame la mano»',u:yt('Dame la mano Gabriela Mistral canción')}]},

{id:'pinar',lv:'C1',au:'pinar',mis:'verso',spine:'Canción',short:'F. Pinar',obra:'Canción («El amor ha tales mañas»)',autor:'Florencia Pinar',pais:'España',anio:'1511',gen:'Lírica de cancionero',frag:'Cancionero general (1511)',fic:'perspectiva',
foco:'Lengua medieval: formas antiguas y metáfora',pcic:'Gramática: evolución de la lengua, pronombres y contracciones antiguas · Referentes culturales, poesía de cancionero (consolidación)',mcer:'Análisis y crítica de textos creativos',
pre:['¿Qué metáforas usamos hoy para hablar del amor?','¿Te parece el amor una fuerza positiva o peligrosa?'],verse:true,
tx:`Ell amor ha tales {mañas|costumbres, habilidades astutas}
que quien no se guarda {dellas|de ellas},
si se {l'entra|le entra} en las {entrañas|el interior del cuerpo},
no puede salir sin ellas.

Ell amor es un {gusano|animal pequeño y blando sin patas},
bien mirada su figura:
es un {cáncer|enfermedad que destruye por dentro} de {natura|naturaleza}
que come todo lo sano.
Por sus {burlas|engaños}, por sus {sañas|furias, crueldades},
{dél|de él} se dan tales {querellas|quejas}
que, si entra en las entrañas,
no puede salir sin ellas.`,
ctx:'La canción es una forma breve de la poesía de corte del siglo XV: un estribillo y una mudanza que vuelve a él. Florencia Pinar juega con la rima entre mañas, entrañas y sañas, y con una imagen muy física del amor.',
gt:'Una lengua que todavía se está haciendo',gx:'En el siglo XV la lengua escrita conserva rasgos que hoy han cambiado: ha con el valor de tiene, contracciones como dellas o dél, y el pronombre unido (l\'entra). La metáfora del gusano que come por dentro invierte el amor cortés: el amor no eleva, enferma.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Fíjate en la imagen central.',items:[
  {q:'Según el poema, el amor es fácil de abandonar.',o:VF,c:1,fb:'Falso: si entra en las entrañas, ya no puede salir.'},
  {q:'La voz poética compara el amor con un gusano que come lo sano.',o:VF,c:0,fb:'Verdadero: es «un cáncer de natura».'},
  {q:'El poema recomienda guardarse de las mañas del amor.',o:VF,c:0,fb:'Verdadero: quien no se guarda de ellas, queda atrapado.'}]},
 {t:'choice',tit:'Del español antiguo al actual',hint:'Toca las palabras marcadas del poema.',items:[
  {q:'«Ell amor ha tales mañas» significa hoy...',o:['El amor tiene tales mañas','El amor hizo tales mañas','El amor habrá mañas'],c:0,fb:'Haber con valor de tener era normal en la Edad Media.'},
  {q:'dellas',o:['de ellas','dentro de ellas','delante de ellas'],c:0,fb:'Contracción de de + ellas.'},
  {q:'sañas',o:['furias, crueldades','caricias','canciones'],c:0,fb:'Saña es furia y crueldad.'}]},
 {t:'sort',tit:'¿Lengua antigua o lengua actual?',hint:'Busca las formas que hoy ya no usamos.',cats:['Siglo XV','Hoy'],items:[{q:'dél',c:0},{q:'de él',c:1},{q:'ha tales mañas',c:0},{q:'tiene tales mañas',c:1},{q:'si se l\'entra',c:0},{q:'si se le entra',c:1}],fb:'La lengua cambia despacio: el haber posesivo y estas contracciones desaparecen en el siglo XVI.'},
 {t:'choice',tit:'La retórica del poema',hint:'Piensa en cómo se construye la imagen.',items:[
  {q:'«El amor es un gusano» es...',o:['una metáfora','una comparación con como','una hipérbole'],c:0,fb:'Identifica el amor con el gusano sin usar como.'},
  {q:'La palabra que se repite al final de las dos estrofas es...',o:['ellas','amor','sano'],c:0,fb:'El estribillo vuelve: «no puede salir sin ellas».'},
  {q:'Mañas, entrañas y sañas forman...',o:['una rima consonante','una aliteración','un encabalgamiento'],c:0,fb:'Coinciden vocales y consonantes desde la última vocal acentuada.'}]},
 {t:'gap',tit:'Moderniza el poema',hint:'Escribe la forma actual.',items:[
  {q:'quien no se guarda dellas → quien no se guarda ___',a:['de ellas'],fb:'Separamos la preposición.'},
  {q:'dél se dan tales querellas → ___ se dan tales quejas',a:['de él'],fb:'De + él.'},
  {q:'Ell amor ha tales mañas → El amor ___ tales mañas',a:['tiene'],fb:'Haber posesivo → tener.'}]}],
task:'Escribe tu propia definición del amor (o del miedo, o de la nostalgia) con una metáfora inesperada y un estribillo que vuelva al final, como en la canción de Florencia Pinar.',
cando:['Puedo leer un texto medieval breve con ayuda de glosas.','Puedo explicar cambios entre la lengua antigua y la actual.','Puedo analizar una metáfora y su efecto.'],
links:[{k:'Texto',t:'Cancionero general en la Biblioteca Virtual Cervantes',u:'https://www.cervantesvirtual.com/buscador/?q=Florencia%20Pinar'},{k:'Vídeo',t:'Música de cancionero de los Reyes Católicos',u:yt('Cancionero de Palacio música Reyes Católicos')}]},

{id:'teresa',lv:'B2',au:'teresa',mis:'recita',spine:'Vivo sin vivir',short:'Sta. Teresa',obra:'Vivo sin vivir en mí',autor:'Santa Teresa de Jesús',pais:'España',anio:'s. XVI',gen:'Lírica mística',frag:'Glosa «Vivo sin vivir en mí»',fic:'modo',
foco:'Causa y consecuencia: porque, tan... que',pcic:'Gramática: oraciones causales y consecutivas · Referentes culturales, la mística (profundización)',mcer:'Expresar una reacción personal · Análisis de textos creativos',
pre:['¿Qué es una paradoja? Piensa en una frase que parezca imposible y sea verdad.','¿Por qué alguien podría desear salir de sí mismo?'],verse:true,
tx:`Vivo sin vivir en mí,
y tan alta vida espero,
que muero porque no muero.

Vivo ya fuera de mí,
después que muero de amor;
porque vivo en el Señor,
que me quiso para sí:
cuando el corazón le di
puso en él este {letrero|cartel con palabras escritas},
que muero porque no muero.

Esta divina prisión,
del amor en que yo vivo,
ha hecho a Dios mi {cautivo|prisionero},
y libre mi corazón;
y causa en mí tal pasión
ver a Dios mi prisionero,
que muero porque no muero.`,
ctx:'Es una glosa: el poema desarrolla un estribillo popular («muero porque no muero») en estrofas que terminan siempre con el mismo verso. La mística quiere salir de la vida terrena para unirse con Dios.',
gt:'Tan alta vida... que muero: la consecuencia',gx:'El poema avanza con causas y consecuencias. Tan + adjetivo + que presenta un efecto extremo (tan alta vida espero que muero), y porque explica la causa (vivo fuera de mí porque vivo en el Señor). La paradoja nace de unir dos contrarios: vivir y morir, prisión y libertad.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Busca las paradojas.',items:[
  {q:'La voz poética desea morir para vivir de verdad.',o:VF,c:0,fb:'Verdadero: la vida terrena le impide la otra vida.'},
  {q:'En la tercera estrofa, el corazón queda prisionero.',o:VF,c:1,fb:'Falso: Dios queda «cautivo» y el corazón, libre.'},
  {q:'El estribillo se repite al final de cada estrofa.',o:VF,c:0,fb:'Verdadero: es la estructura de la glosa.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras marcadas.',items:[
  {q:'cautivo',o:['prisionero','enfermo','enamorado'],c:0,fb:'Cautivo es quien ha perdido la libertad.'},
  {q:'letrero',o:['cartel con palabras','carta de amor','herida'],c:0,fb:'Dios escribe un letrero en el corazón.'},
  {q:'«Vivo sin vivir en mí» significa...',o:['vivo fuera de mí misma','vivo muy poco','no tengo casa'],c:0,fb:'Su vida verdadera está fuera de ella, en Dios.'}]},
 {t:'choice',tit:'Causa o consecuencia',hint:'Porque y como dan la causa; tan... que y así que, la consecuencia.',items:[
  {q:'Espero una vida ___ alta que muero.',o:['tan','tanto','muy'],c:0,fb:'Tan + adjetivo + que.'},
  {q:'Vivo fuera de mí ___ vivo en el Señor.',o:['porque','tan','aunque'],c:0,fb:'Causa: porque.'},
  {q:'Sentía ___ pasión que no podía hablar.',o:['tal','tan','tanto'],c:0,fb:'Tal + sustantivo + que.'},
  {q:'___ no muero, muero de pena.',o:['Como','Así que','Tan'],c:0,fb:'Como al principio introduce la causa.'}]},
 {t:'sort',tit:'Las parejas de contrarios',hint:'La paradoja une dos ideas opuestas.',cats:['Vida','Muerte'],items:[{q:'vivo',c:0},{q:'muero',c:1},{q:'alta vida',c:0},{q:'muero de amor',c:1},{q:'vivo en el Señor',c:0},{q:'no muero',c:1}],fb:'La mística junta los contrarios: la muerte es la verdadera vida.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Vivo sin vivir en mí.','Y tan alta vida espero,','que muero porque no muero.'],fb:'Porque, causal, se escribe junto y sin tilde.'}],
task:'Escribe tres versos con una paradoja sobre algo que vives con intensidad (una ciudad, un deporte, una persona) y termina con un estribillo que repitas, como en la glosa.',
cando:['Puedo reconocer paradojas y antítesis en un poema.','Puedo expresar causa y consecuencia con distintos conectores.','Puedo comentar el efecto de un estribillo.'],
links:[{k:'Texto',t:'Poesías de Santa Teresa en Wikisource',u:ws('Vivo sin vivir en mí Santa Teresa')},{k:'Vídeo',t:'Versiones musicales de «Vivo sin vivir en mí»',u:yt('Vivo sin vivir en mí Santa Teresa canción')}]},

{id:'zayas',lv:'C1',au:'zayas',mis:'debate',spine:'Al que leyere',short:'M. de Zayas',obra:'Novelas amorosas y ejemplares, «Al que leyere»',autor:'María de Zayas',pais:'España',anio:'1637',gen:'Prosa (prólogo)',frag:'Prólogo «Al que leyere»',fic:'modo',
foco:'Quién duda que... : la pregunta retórica',pcic:'Gramática: oraciones sustantivas con verbos de duda y valoración · Referentes culturales, la mujer escritora en el Siglo de Oro (consolidación)',mcer:'Análisis y crítica de textos creativos · Mediación',
pre:['¿Por qué un autor escribe un prólogo dirigido al lector?','¿Qué obstáculos encontraba una mujer que quería publicar en el siglo XVII?'],verse:false,
tx:`«Quién duda, lector mío, que te causará admiración que una mujer tenga {despejo|desenvoltura, inteligencia y valor}, no sólo para escribir un libro, sino para darle a la {estampa|imprenta}, que es el {crisol|recipiente donde se funde el oro para comprobar si es puro} donde se averigua la pureza de los {ingenios|talentos, personas de talento}. [...]

Quién duda, digo otra vez, que habrá muchos que atribuyan a locura esta virtuosa {osadía|atrevimiento} de sacar a luz mis {borrones|escritos imperfectos, como manchas de tinta}, siendo mujer, que en opinión de algunos {necios|tontos} es lo mismo que una cosa incapaz.»`,
ctx:'Con este prólogo María de Zayas abre sus Novelas amorosas y ejemplares (1637). Se anticipa a las críticas de los lectores y defiende, con ironía, el derecho de las mujeres a escribir y publicar.',
gt:'Quién duda que...: afirmar preguntando',gx:'«Quién duda que» es una pregunta retórica: no espera respuesta y afirma con fuerza (todo el mundo sabe que...). Por eso el verbo va en indicativo (causará, habrá). En cambio, tras la emoción y la valoración aparece el subjuntivo: causa admiración que una mujer tenga despejo; habrá muchos que atribuyan a locura.',
ej:[
 {t:'choice',tit:'¿Has entendido el prólogo?',hint:'Busca a quién se dirige y qué teme.',items:[
  {q:'Zayas se dirige directamente al lector.',o:VF,c:0,fb:'Verdadero: «lector mío».'},
  {q:'Cree que todos los lectores aplaudirán su libro.',o:VF,c:1,fb:'Falso: prevé que muchos la llamarán loca.'},
  {q:'Critica a quienes piensan que una mujer es «una cosa incapaz».',o:VF,c:0,fb:'Verdadero: los llama necios.'}]},
 {t:'choice',tit:'Léxico del Siglo de Oro',hint:'Toca las palabras marcadas.',items:[
  {q:'dar un libro a la estampa',o:['imprimirlo','esconderlo','venderlo barato'],c:0,fb:'La estampa es la imprenta.'},
  {q:'el crisol de los ingenios',o:['la prueba que muestra el talento verdadero','una escuela de escritores','un premio literario'],c:0,fb:'En el crisol se comprueba la pureza del oro.'},
  {q:'mis borrones',o:['mis escritos, con falsa modestia','mis dibujos','mis errores de ortografía'],c:0,fb:'Es una fórmula de humildad típica de los prólogos.'}]},
 {t:'choice',tit:'¿Indicativo o subjuntivo?',hint:'Pregunta retórica que afirma: indicativo. Emoción, valoración o antecedente desconocido: subjuntivo.',items:[
  {q:'Quién duda que habrá críticas.',o:['indicativo: se afirma','subjuntivo: se duda'],c:0,fb:'La pregunta retórica afirma: habrá.'},
  {q:'Te causará admiración que una mujer ___ un libro.',o:['escriba','escribe'],c:0,fb:'Reacción emocional ante un hecho: subjuntivo.'},
  {q:'Habrá muchos que lo ___ a locura.',o:['atribuyan','atribuyen'],c:0,fb:'Antecedente no identificado (muchos, cualesquiera): subjuntivo.'},
  {q:'Nadie duda que ___ talento.',o:['tiene','tenga'],c:0,fb:'Nadie duda que = es seguro: suele ir con indicativo.'}]},
 {t:'sort',tit:'Estrategias del prólogo',hint:'¿Se defiende o ataca?',cats:['Se protege','Contraataca'],items:[{q:'llama borrones a sus escritos',c:0},{q:'llama necios a quienes la desprecian',c:1},{q:'se dirige con cariño al lector mío',c:0},{q:'habla de virtuosa osadía',c:1}],fb:'El prólogo combina la falsa modestia con una defensa firme.'},
 {t:'gap',tit:'Mediación: escríbelo en español actual',hint:'Usa una palabra moderna.',items:[
  {q:'darle a la estampa → ___ un libro',a:['publicar','imprimir'],fb:'Hoy diríamos publicar o imprimir.'},
  {q:'osadía → ___',a:['atrevimiento','valentía','audacia'],fb:'Osadía es atrevimiento.'},
  {q:'necios → ___',a:['tontos','ignorantes','estúpidos'],fb:'Necio: que no sabe lo que podría saber.'}]}],
task:'Escribe un prólogo «Al que leyere» para tu propio libro imaginario: anticipa dos críticas posibles y respóndelas con ironía, usando al menos una pregunta retórica.',
cando:['Puedo reconocer preguntas retóricas y su función.','Puedo explicar el modo verbal tras verbos de duda y de emoción.','Puedo reformular un texto clásico en español actual.'],
links:[{k:'Texto',t:'Novelas amorosas y ejemplares en la Biblioteca Virtual Cervantes',u:'https://www.cervantesvirtual.com/buscador/?q=Mar%C3%ADa%20de%20Zayas%20Novelas%20amorosas'},{k:'Vídeo',t:'María de Zayas, escritora del Siglo de Oro',u:yt('María de Zayas escritora Siglo de Oro')}]},

{id:'avellaneda',lv:'B2',au:'avellaneda',mis:'recita',spine:'Al partir',short:'G. G. de Avellaneda',obra:'Al partir',autor:'Gertrudis Gómez de Avellaneda',pais:'Cuba',anio:'1836',gen:'Lírica (soneto)',frag:'Soneto «Al partir»',fic:'perspectiva',
foco:'Partir, irse, alejarse: el movimiento y la despedida',pcic:'Gramática: verbos de movimiento y perífrasis ir a · Referentes culturales, el Romanticismo y Cuba (profundización)',mcer:'Expresar una reacción personal · Leer por placer',
pre:['¿Has dejado alguna vez tu ciudad o tu país? ¿Qué sentiste?','¿Qué imágenes usarías para despedirte de tu tierra?'],verse:true,
tx:`¡Perla del mar! ¡Estrella de occidente!
¡Hermosa Cuba! Tu brillante cielo
la noche cubre con su {opaco|que no deja pasar la luz} velo,
como cubre el dolor mi triste frente.

¡Voy a partir!... La {chusma|tripulación, los marineros} diligente,
para arrancarme del nativo suelo
las velas {iza|levanta}, y pronta a su {desvelo|cuidado, esfuerzo}
la brisa acude de tu zona ardiente.

¡Adiós, patria feliz, {edén|paraíso} querido!
¡Doquier que el {hado|destino} en su furor me impela,
tu dulce nombre halagará mi oído!

¡Adiós!... Ya cruje la {turgente|hinchada por el viento} vela...
el {ancla|pieza de hierro que sujeta el barco al fondo} se alza... el buque, estremecido,
las olas corta y silencioso vuela!`,
ctx:'Avellaneda escribió este soneto en 1836, cuando dejó Cuba para instalarse en España. Lo puso al comienzo de su primer libro: es una de las despedidas más famosas de la poesía en español.',
gt:'Voy a partir: el futuro que ya empieza',gx:'Ir a + infinitivo presenta la partida como inminente: ¡Voy a partir! Después el poema acelera con presentes (cruje, se alza, corta, vuela) que nos meten dentro del barco. Partir, arrancar, alzarse y volar dibujan el alejamiento.',
ej:[
 {t:'choice',tit:'¿Has entendido el soneto?',hint:'Sigue el viaje verso a verso.',items:[
  {q:'La poeta se despide de Cuba de noche.',o:VF,c:0,fb:'Verdadero: la noche cubre el cielo.'},
  {q:'Se alegra de dejar su país.',o:VF,c:1,fb:'Falso: el dolor cubre su frente.'},
  {q:'Al final, el barco ya navega.',o:VF,c:0,fb:'Verdadero: el ancla se alza y el buque corta las olas.'}]},
 {t:'choice',tit:'Palabras del mar',hint:'Toca las palabras marcadas.',items:[
  {q:'izar las velas',o:['levantarlas','bajarlas','romperlas'],c:0,fb:'Se izan las velas para salir.'},
  {q:'el ancla se alza',o:['el barco se suelta del fondo','el barco se hunde','el barco llega'],c:0,fb:'Sin ancla, el barco puede navegar.'},
  {q:'el hado',o:['el destino','el viento','el capitán'],c:0,fb:'Hado es una palabra culta por destino.'}]},
 {t:'choice',tit:'Movimiento y despedida',hint:'Elige el verbo que mejor encaja.',items:[
  {q:'Mañana ___ a partir hacia Europa.',o:['voy','vengo','llevo'],c:0,fb:'Ir a + infinitivo: futuro inminente.'},
  {q:'El barco ___ del puerto a las seis.',o:['sale','va','viene'],c:0,fb:'Salir de un lugar.'},
  {q:'Nos ___ de nuestros amigos en el muelle.',o:['despedimos','dejamos','fuimos'],c:0,fb:'Despedirse de alguien.'},
  {q:'Cuando el barco ___, ella lloró.',o:['zarpó','llegó','aterrizó'],c:0,fb:'Zarpar: salir un barco del puerto.'}]},
 {t:'sort',tit:'¿Cuba o la partida?',hint:'¿Qué palabras pintan la isla y cuáles el viaje?',cats:['La isla','El viaje'],items:[{q:'perla del mar',c:0},{q:'las velas iza',c:1},{q:'edén querido',c:0},{q:'el ancla se alza',c:1},{q:'tu zona ardiente',c:0},{q:'las olas corta',c:1}],fb:'El soneto alterna la alabanza de la isla y el movimiento del barco.'},
 {t:'order',tit:'Ordena el último terceto',lines:['¡Adiós!... Ya cruje la turgente vela...','el ancla se alza... el buque, estremecido,','las olas corta y silencioso vuela!'],fb:'Tres acciones cada vez más rápidas: la vela, el ancla, el barco.'}],
task:'Escribe una despedida de tu ciudad o de tu país en ocho versos libres: empieza con un apóstrofe («¡...!»), anuncia la partida con ir a y termina con tres acciones en presente.',
cando:['Puedo entender un soneto romántico con ayuda de glosas.','Puedo expresar partidas y despedidas con verbos de movimiento.','Puedo describir un sentimiento de nostalgia.'],
links:[{k:'Texto',t:'Poemas de Avellaneda en Wikisource',u:ws('Al partir Gómez de Avellaneda')},{k:'Vídeo',t:'Recitados de «Al partir»',u:yt('Al partir Gertrudis Gómez de Avellaneda recitado')}]},

{id:'rosalia',lv:'B2',au:'rosalia',mis:'calle',spine:'Dicen que no hablan',short:'R. de Castro',obra:'Dicen que no hablan las plantas',autor:'Rosalía de Castro',pais:'España',anio:'1884',gen:'Lírica',frag:'En las orillas del Sar',fic:'modo',
foco:'Dicen que...: contar lo que otros dicen',pcic:'Gramática: estilo indirecto, aunque + indicativo · Referentes culturales, Galicia y la naturaleza (profundización)',mcer:'Expresar una reacción personal · Análisis de textos creativos',
pre:['¿Hablas alguna vez con las plantas o los animales?','¿Qué significa para ti «soñar» cuando ya no eres joven?'],verse:true,
tx:`Dicen que no hablan las plantas, ni las fuentes, ni los pájaros,
ni el onda con sus rumores, ni con su brillo los astros:
lo dicen, pero no es cierto, pues siempre cuando yo paso,
de mí murmuran y exclaman:
—Ahí va la loca soñando
con la eterna primavera de la vida y de los campos,
y ya bien pronto, bien pronto, tendrá los cabellos {canos|blancos por la edad},
y ve temblando, {aterida|muerta de frío}, que cubre la {escarcha|hielo fino del amanecer} el prado.

—Hay canas en mi cabeza, hay en los prados escarcha,
mas yo prosigo soñando, pobre, incurable {sonámbula|persona que camina dormida},
con la eterna primavera de la vida que se apaga
y la {perenne|que no termina nunca} frescura de los campos y las almas,
aunque los unos se {agostan|se secan por el calor}, y aunque las otras se abrasan.

Astros y fuentes y flores, no murmuréis de mis sueños;
sin ellos, ¿cómo admiraros, ni cómo vivir sin ellos?`,
ctx:'El poema pertenece a En las orillas del Sar (1884), el gran libro en castellano de Rosalía. La naturaleza habla y se burla de la poeta, y ella le contesta defendiendo el derecho a soñar.',
gt:'Dicen que...: la voz de los otros',gx:'El poema empieza con un estilo indirecto (Dicen que no hablan las plantas) y pasa al estilo directo con un guion (—Ahí va la loca soñando). La poeta responde con aunque + indicativo: aunque los campos se agostan es un hecho que reconoce, y aun así sigue soñando.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'¿Quién habla en cada parte?',items:[
  {q:'La poeta cree que las plantas y las fuentes no hablan.',o:VF,c:1,fb:'Falso: dice que eso no es cierto, porque murmuran de ella.'},
  {q:'La naturaleza la llama «loca» porque sigue soñando.',o:VF,c:0,fb:'Verdadero: «Ahí va la loca soñando».'},
  {q:'Al final, la poeta renuncia a sus sueños.',o:VF,c:1,fb:'Falso: sin sueños no podría vivir.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras marcadas.',items:[
  {q:'tener los cabellos canos',o:['tener el pelo blanco','tener el pelo largo','estar despeinada'],c:0,fb:'Las canas son pelos blancos.'},
  {q:'la escarcha',o:['hielo fino sobre la hierba','lluvia fuerte','niebla de mar'],c:0,fb:'Aparece en las mañanas frías.'},
  {q:'agostarse',o:['secarse por el calor','florecer','mojarse'],c:0,fb:'Viene de agosto, el mes más caluroso.'}]},
 {t:'choice',tit:'Del estilo directo al indirecto',hint:'Cambian las personas y a veces los tiempos.',items:[
  {q:'«Ahí va la loca» → Dicen que ___ la loca.',o:['ahí va','aquí voy','allí fui'],c:0,fb:'Con dicen en presente, el tiempo no cambia.'},
  {q:'«Tendrá canas» → Decían que ___ canas.',o:['tendría','tendrá','tuvo'],c:0,fb:'Con decían, el futuro pasa a condicional.'},
  {q:'«No murmuréis» → Les pidió que no ___.',o:['murmuraran','murmuran','murmurarán'],c:0,fb:'Una orden en pasado pasa a imperfecto de subjuntivo.'}]},
 {t:'gap',tit:'Aunque: el obstáculo real',hint:'Hecho que se reconoce: indicativo. Hipótesis: subjuntivo.',items:[
  {q:'Sigo soñando aunque ya ___ canas. (tener, yo)',a:['tengo'],fb:'Es un hecho: indicativo.'},
  {q:'Seguiré soñando aunque ___ el invierno. (llegar)',a:['llegue'],fb:'Hipótesis futura: subjuntivo.'},
  {q:'Aunque los campos se ___, la poeta sueña. (agostar)',a:['agostan'],fb:'Hecho reconocido: indicativo.'}]},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Dicen que no hablan las plantas.','Lo dicen, pero no es cierto.','Mas yo prosigo soñando.'],fb:'Mas sin tilde significa pero.'}],
task:'Escribe una respuesta a los que te critican por algo que te importa: empieza con «Dicen que...», cita en estilo directo lo que dicen y responde con dos frases con aunque.',
cando:['Puedo distinguir estilo directo e indirecto en un texto literario.','Puedo usar aunque con indicativo y subjuntivo.','Puedo defender una opinión personal con imágenes.'],
links:[{k:'Texto',t:'En las orillas del Sar en Wikisource',u:ws('En las orillas del Sar')},{k:'Vídeo',t:'Versiones musicales de Rosalía de Castro',u:yt('Dicen que no hablan las plantas Rosalía de Castro')}]}
);

U.push(
{id:'pardobazan',lv:'B2',au:'pardobazan',mis:'libreria',spine:'Las medias rojas',short:'E. Pardo Bazán',obra:'Las medias rojas',autor:'Emilia Pardo Bazán',pais:'España',anio:'1914',gen:'Cuento',frag:'Comienzo del cuento',fic:'pasados',
foco:'Una frase larga: participio, gerundio y relativo',pcic:'Gramática: participio y gerundio en construcciones absolutas, oraciones de relativo · Referentes culturales, la Galicia rural y la emigración (profundización)',mcer:'Leer textos creativos · Análisis de textos creativos',
pre:['¿Qué sabes de la emigración española a América a principios del siglo XX?','Mira el título: ¿qué puede significar unas medias rojas para una chica pobre del campo?'],verse:false,
tx:`Cuando la {rapaza|muchacha (gallego)} entró, cargada con el {haz|manojo atado} de leña que acababa de {merodear|coger a escondidas} en el monte del señor amo, el tío Clodio no levantó la cabeza, entretenido en picar un cigarro, sirviéndose, en vez de navaja, de una uña {córnea|dura como un cuerno}, color de {ámbar|resina amarilla y transparente} oscuro, porque la había tostado el fuego de las {apuradas|fumadas hasta el final} colillas.`,
ctx:'En el cuento, Ildara sueña con emigrar a América y se ha comprado unas medias rojas, señal de su deseo de otra vida. Su padre, que depende de su trabajo, reacciona con violencia. Es una denuncia del maltrato a las mujeres en la Galicia rural. Aquí lees solo la primera frase: lee el cuento completo en una biblioteca digital.',
gt:'Una sola frase, un retrato completo',gx:'La frase empieza con una temporal en indefinido (Cuando la rapaza entró) y se alarga con un participio (cargada con...), un relativo (que acababa de merodear), dos gerundios (entretenido... sirviéndose...) y una causal con pluscuamperfecto (porque la había tostado). El padre no levanta la cabeza: el narrador ya nos dice quién manda en esa casa.',
ej:[
 {t:'choice',tit:'¿Has entendido el comienzo?',hint:'Fíjate en los dos personajes.',items:[
  {q:'La muchacha entra con leña.',o:VF,c:0,fb:'Verdadero: carga un haz de leña.'},
  {q:'El tío Clodio la recibe con alegría.',o:VF,c:1,fb:'Falso: ni siquiera levanta la cabeza.'},
  {q:'El tío Clodio usa una navaja para picar el tabaco.',o:VF,c:1,fb:'Falso: usa la uña, en vez de navaja.'}]},
 {t:'choice',tit:'Palabras del cuento',hint:'Toca las palabras marcadas.',items:[
  {q:'rapaza',o:['muchacha','vecina','criada'],c:0,fb:'Es una palabra gallega muy usada por Pardo Bazán.'},
  {q:'merodear leña',o:['cogerla a escondidas','venderla','quemarla'],c:0,fb:'La leña es del monte del señor amo.'},
  {q:'apuradas colillas',o:['fumadas hasta el final','apagadas deprisa','muy caras'],c:0,fb:'Apurar es aprovechar hasta el final.'}]},
 {t:'choice',tit:'Las piezas de la frase',hint:'¿Qué hace cada forma?',items:[
  {q:'«cargada con el haz de leña»',o:['participio: describe a la muchacha','gerundio: acción simultánea','relativo'],c:0,fb:'Participio que concuerda con la rapaza.'},
  {q:'«que acababa de merodear»',o:['relativa: describe la leña','causal','temporal'],c:0,fb:'Que se refiere a la leña.'},
  {q:'«sirviéndose de una uña»',o:['gerundio de modo','participio','condicional'],c:0,fb:'Explica cómo picaba el cigarro.'},
  {q:'«porque la había tostado el fuego»',o:['causa anterior: pluscuamperfecto','futuro','hipótesis'],c:0,fb:'Explica por qué la uña era oscura.'}]},
 {t:'gap',tit:'Pasados de la narración',hint:'Indefinido para los hechos; imperfecto para el fondo; pluscuamperfecto para lo anterior.',items:[
  {q:'Cuando Ildara ___, el padre fumaba. (entrar)',a:['entró'],fb:'Hecho puntual: indefinido.'},
  {q:'El padre no ___ la cabeza. (levantar)',a:['levantó'],fb:'Hecho: indefinido.'},
  {q:'La leña que ___ en el monte era del amo. (coger, ella, antes)',a:['había cogido'],fb:'Anterior a otro pasado: pluscuamperfecto.'}]},
 {t:'sort',tit:'¿Ildara o el tío Clodio?',hint:'¿A quién describe cada parte de la frase?',cats:['Ildara','El tío Clodio'],items:[{q:'cargada con el haz de leña',c:0},{q:'no levantó la cabeza',c:1},{q:'acababa de merodear en el monte',c:0},{q:'entretenido en picar un cigarro',c:1}],fb:'La frase pone frente a frente el trabajo de ella y la indiferencia de él.'}],
task:'Escribe la primera frase de un cuento con dos personajes en una cocina: una sola frase larga con un participio, un relativo, un gerundio y una causa en pluscuamperfecto.',
cando:['Puedo analizar una frase compleja de la narrativa realista.','Puedo usar participios y gerundios para describir.','Puedo relacionar un texto con su contexto social.'],
links:[{k:'Texto',t:'Las medias rojas en una biblioteca digital abierta',u:'https://www.textos.info/emilia-pardo-bazan/las-medias-rojas'},{k:'Vídeo',t:'Emilia Pardo Bazán, vida y obra',u:yt('Emilia Pardo Bazán documental')}]},

{id:'zamudio',lv:'B1',au:'zamudio',mis:'debate',spine:'Nacer hombre',short:'A. Zamudio',obra:'Nacer hombre',autor:'Adela Zamudio',pais:'Bolivia',anio:'1887',gen:'Lírica (sátira)',frag:'Estrofas I, III y final',fic:'modo',
foco:'Porque es hombre: la causa y la ironía',pcic:'Gramática: oraciones causales, comparativas tan... como · Referentes culturales, derechos de las mujeres (profundización)',mcer:'Expresar una reacción personal · Debatir',
pre:['¿Desde cuándo votan las mujeres en tu país?','¿Qué es la ironía? Da un ejemplo.'],verse:true,
tx:`Ella, ¡qué trabajos pasa
por corregir la {torpeza|falta de habilidad o de inteligencia}
de su esposo! y en la casa
(permitidme que me asombre)
tan {inepto|incapaz, que no sabe hacer las cosas} como {fatuo|presumido y tonto}
sigue él siendo la cabeza,
porque es hombre.

Una mujer superior
en elecciones no vota,
y vota el {pillo|persona astuta y tramposa} peor;
(permitidme que me asombre)
con sólo saber firmar
puede votar un idiota,
porque es hombre.

¡Oh, mortal privilegiado,
que de perfecto y {cabal|completo, justo}
gozas seguro {renombre|fama}!
En todo caso, para esto,
¿qué te ha bastado?
Nacer hombre.`,
ctx:'Adela Zamudio publicó este poema en 1887. Cada estrofa presenta una injusticia y termina con el mismo verso: «porque es hombre». Las mujeres bolivianas no pudieron votar en elecciones nacionales hasta 1952.',
gt:'Porque es hombre: una causa que no explica nada',gx:'Porque introduce una causa. La ironía está en que esa causa no es un mérito: él sigue siendo la cabeza de la casa porque es hombre, no porque lo merezca. Tan inepto como fatuo compara dos defectos al mismo nivel. Permitidme que me asombre usa el imperativo de vosotros y que + subjuntivo.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Lee cada estrofa por separado.',items:[
  {q:'La mujer corrige los errores de su marido.',o:VF,c:0,fb:'Verdadero: pasa trabajos por corregir su torpeza.'},
  {q:'En la segunda estrofa, la mujer puede votar.',o:VF,c:1,fb:'Falso: la mujer superior no vota; vota el pillo peor.'},
  {q:'Para tener fama de perfecto, al hombre le basta con nacer hombre.',o:VF,c:0,fb:'Verdadero: es la conclusión irónica.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras marcadas.',items:[
  {q:'inepto',o:['incapaz','muy listo','trabajador'],c:0,fb:'Inepto es lo contrario de apto.'},
  {q:'un pillo',o:['una persona tramposa','un niño','un político honrado'],c:0,fb:'Pillo es astuto y poco honrado.'},
  {q:'gozar de renombre',o:['tener fama','tener dinero','estar enfermo'],c:0,fb:'Renombre es fama.'}]},
 {t:'choice',tit:'Comparar y explicar',hint:'Tan + adjetivo + como; porque + causa.',items:[
  {q:'Es ___ inepto como fatuo.',o:['tan','tanto','más'],c:0,fb:'Igualdad con adjetivos: tan... como.'},
  {q:'Él trabaja ___ como ella.',o:['tanto','tan','muy'],c:0,fb:'Con verbos: tanto como.'},
  {q:'No vota ___ es mujer.',o:['porque','por qué','porqué'],c:0,fb:'Porque (junto, sin tilde) responde.'},
  {q:'¿___ no vota?',o:['Por qué','Porque','Porqué'],c:0,fb:'Por qué (separado, con tilde) pregunta.'}]},
 {t:'order',tit:'Ordena la estrofa final',lines:['¡Oh, mortal privilegiado,','que de perfecto y cabal','gozas seguro renombre!','En todo caso, para esto,','¿qué te ha bastado?','Nacer hombre.'],fb:'La pregunta y la respuesta seca cierran el poema como un golpe.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Permitidme que me asombre.','Una mujer superior en elecciones no vota.','Sigue él siendo la cabeza, porque es hombre.'],fb:'Permitidme: imperativo de vosotros con pronombre.'}],
task:'Escribe una estrofa más para el poema sobre una desigualdad de hoy (en el trabajo, en el deporte, en el cine) que termine con «porque es hombre» o con otro estribillo irónico.',
cando:['Puedo reconocer la ironía en un poema.','Puedo expresar causas y comparaciones de igualdad.','Puedo opinar sobre la igualdad entre hombres y mujeres.'],
links:[{k:'Texto',t:'Antología de Adela Zamudio',u:'https://www.biblioteca.org.ar/libros/8217.pdf'},{k:'Vídeo',t:'Recitados de «Nacer hombre»',u:yt('Nacer hombre Adela Zamudio poema')}]},

{id:'urena',lv:'B1',au:'urena',mis:'mascota',spine:'Mi Pedro',short:'S. Ureña',obra:'Mi Pedro',autor:'Salomé Ureña',pais:'República Dominicana',anio:'1897',gen:'Lírica',frag:'Estrofas I y VI',fic:'ser-estar',
foco:'Ser para definir; si + presente para el futuro',pcic:'Gramática: ser con sustantivos, condicionales reales · Referentes culturales, la educación de las mujeres en el Caribe (profundización)',mcer:'Leer por placer · Expresar una reacción personal',
pre:['¿Qué deseas para el futuro de una persona que quieres?','¿Qué diferencia hay entre la gloria de un soldado y la de un sabio?'],verse:true,
tx:`Mi Pedro no es soldado; no {ambiciona|desea con fuerza}
de César ni Alejandro los {laureles|coronas de hojas de laurel, símbolo de victoria};
si a sus {sienes|lados de la frente} aguarda una corona,
la hallará del estudio en los {vergeles|jardines llenos de flores}.

[...]

Cuando sacude su infantil cabeza
el pensamiento que le infunde {brío|fuerza, energía},
estalla en bendiciones mi {terneza|ternura}
y digo al porvenir: ¡Te lo confío!`,
ctx:'Salomé Ureña dedicó el poema a su hijo Pedro Henríquez Ureña, que llegó a ser uno de los grandes humanistas de América. La madre no quiere para él la gloria militar: prefiere el estudio.',
gt:'No es soldado: definir con ser',gx:'Ser define lo que es o no es una persona: Mi Pedro no es soldado. La condicional si + presente, futuro presenta una consecuencia posible y real: si le aguarda una corona, la hallará en el estudio. Y cuando + presente habla de un hábito: cuando sacude la cabeza, estalla mi ternura.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Piensa en lo que desea la madre.',items:[
  {q:'La madre quiere que Pedro sea un gran soldado.',o:VF,c:1,fb:'Falso: no ambiciona los laureles de César ni de Alejandro.'},
  {q:'La gloria de Pedro llegará por el estudio.',o:VF,c:0,fb:'Verdadero: la corona la hallará en los vergeles del estudio.'},
  {q:'Al final, la madre confía el niño al futuro.',o:VF,c:0,fb:'Verdadero: «¡Te lo confío!».'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras marcadas.',items:[
  {q:'los laureles',o:['la gloria, la victoria','los libros','las armas'],c:0,fb:'Los vencedores recibían coronas de laurel.'},
  {q:'las sienes',o:['los lados de la frente','las manos','los ojos'],c:0,fb:'La corona se pone sobre las sienes.'},
  {q:'el porvenir',o:['el futuro','el pasado','el colegio'],c:0,fb:'Porvenir es lo que está por venir.'}]},
 {t:'choice',tit:'Ser, si y cuando',hint:'Ser define; si + presente; cuando + presente para hábitos.',items:[
  {q:'Pedro no ___ soldado.',o:['es','está'],c:0,fb:'Definición: ser.'},
  {q:'Si ___, aprobarás. (estudiar)',o:['estudias','estudies','estudiarás'],c:0,fb:'Si + presente de indicativo.'},
  {q:'Cuando ___ la cabeza, me emociono. (sacudir)',o:['sacude','sacuda','sacudirá'],c:0,fb:'Hábito: cuando + presente de indicativo.'},
  {q:'Cuando ___ mayor, será sabio. (ser)',o:['sea','es','será'],c:0,fb:'Futuro no realizado: cuando + subjuntivo.'}]},
 {t:'sort',tit:'Dos caminos hacia la gloria',hint:'¿Guerra o estudio?',cats:['Guerra','Estudio'],items:[{q:'soldado',c:0},{q:'vergeles',c:1},{q:'laureles de César',c:0},{q:'pensamiento',c:1},{q:'Alejandro',c:0},{q:'brío del pensamiento',c:1}],fb:'El poema opone la gloria de las armas a la de las letras.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Mi Pedro no es soldado.','La hallará del estudio en los vergeles.','¡Te lo confío!'],fb:'Fíjate en los signos de exclamación y en la tilde de confío.'}],
task:'Escribe cuatro versos para alguien que quieres: di lo que no es («No es...»), lo que podrá ser («Si..., ...») y termina con una frase dirigida al futuro.',
cando:['Puedo entender un poema dedicado a una persona.','Puedo usar ser para definir y si + presente para hipótesis reales.','Puedo expresar deseos para alguien.'],
links:[{k:'Texto',t:'Poesías de Salomé Ureña',u:'https://www.cervantesvirtual.com/buscador/?q=Salom%C3%A9%20Ure%C3%B1a'},{k:'Vídeo',t:'Salomé Ureña, poeta y maestra',u:yt('Salomé Ureña poeta dominicana')}]},

{id:'matto',lv:'C1',au:'matto',mis:'libreria',spine:'Aves sin nido',short:'C. Matto de Turner',obra:'Aves sin nido',autor:'Clorinda Matto de Turner',pais:'Perú',anio:'1889',gen:'Novela (proemio)',frag:'Proemio',fic:'modo',
foco:'Si la historia es... la novela tiene que ser: condición y obligación',pcic:'Gramática: condicionales, perífrasis de obligación, relativos · Referentes culturales, el indigenismo (consolidación)',mcer:'Análisis y crítica de textos creativos · Mediación',
pre:['¿Puede una novela cambiar una sociedad? Piensa en un ejemplo.','¿Qué diferencia hay entre la historia y la novela?'],verse:false,
tx:`Si la historia es el espejo donde las generaciones por venir han de contemplar la imagen de las generaciones que fueron, la novela tiene que ser la fotografía que {estereotipe|fije, reproduzca exactamente} los vicios y las virtudes de un pueblo, con la consiguiente {moraleja|enseñanza moral} correctiva para aquéllos y el homenaje de admiración para éstas.`,
ctx:'Así empieza el proemio, el prólogo, de Aves sin nido (1889). Matto de Turner presenta la novela como un instrumento de denuncia: mostrar los abusos de las autoridades y los curas sobre los indígenas para que el lector juzgue.',
gt:'Si la historia es espejo, la novela tiene que ser fotografía',gx:'La frase es una condicional lógica: si + presente de indicativo en la premisa, presente en la conclusión. Tener que expresa una obligación: es la misión de la novela. Dentro hay un relativo con subjuntivo: la fotografía que estereotipe, porque se describe una novela ideal. Aquéllos y éstas recuperan, en orden inverso, los vicios y las virtudes.',
ej:[
 {t:'choice',tit:'¿Has entendido el proemio?',hint:'Fíjate en las dos metáforas.',items:[
  {q:'Para Matto, la novela debe mostrar vicios y virtudes de un pueblo.',o:VF,c:0,fb:'Verdadero: debe ser su fotografía.'},
  {q:'La historia es comparada con una fotografía.',o:VF,c:1,fb:'Falso: la historia es el espejo; la novela, la fotografía.'},
  {q:'Las virtudes merecen corrección y los vicios admiración.',o:VF,c:1,fb:'Falso: es al revés.'}]},
 {t:'choice',tit:'Aquéllos y éstas',hint:'Aquél remite a lo nombrado primero; éste, a lo último.',items:[
  {q:'«aquéllos» se refiere a...',o:['los vicios','las virtudes','las generaciones'],c:0,fb:'Lo más lejano en la frase: los vicios.'},
  {q:'«éstas» se refiere a...',o:['las virtudes','los vicios','las fotografías'],c:0,fb:'Lo más cercano: las virtudes.'},
  {q:'Hoy, según la ortografía académica, estos pronombres...',o:['no necesitan tilde','llevan tilde siempre','se escriben con mayúscula'],c:0,fb:'Desde 2010 la tilde en los demostrativos ya no es necesaria.'}]},
 {t:'choice',tit:'Condición, obligación y relativo',hint:'Piensa en el valor de cada forma.',items:[
  {q:'«Si la historia es el espejo...»',o:['condición real o lógica','condición imposible','deseo'],c:0,fb:'Si + presente de indicativo.'},
  {q:'«la novela tiene que ser...»',o:['obligación','posibilidad','duda'],c:0,fb:'Tener que + infinitivo.'},
  {q:'«la fotografía que estereotipe»',o:['subjuntivo: se describe un ideal','indicativo: una foto concreta','imperativo'],c:0,fb:'Relativa sobre algo que se busca: subjuntivo.'},
  {q:'«han de contemplar»',o:['futuro u obligación: van a contemplar','pasado','condición'],c:0,fb:'Haber de + infinitivo: valor de futuro y deber.'}]},
 {t:'gap',tit:'Mediación: dilo con tus palabras',hint:'Una palabra actual.',items:[
  {q:'las generaciones por venir → las generaciones ___',a:['futuras','que vendrán'],fb:'Por venir: futuras.'},
  {q:'moraleja → ___',a:['enseñanza','lección'],fb:'La moraleja es la enseñanza de un relato.'},
  {q:'han de contemplar → ___ contemplar',a:['van a','tienen que','deben'],fb:'Haber de: ir a, deber.'}]},
 {t:'sort',tit:'¿Espejo o fotografía?',hint:'¿Qué pertenece a la historia y qué a la novela?',cats:['Historia','Novela'],items:[{q:'el espejo',c:0},{q:'la fotografía',c:1},{q:'las generaciones que fueron',c:0},{q:'los vicios y las virtudes de un pueblo',c:1}],fb:'Matto reparte las funciones: la historia recuerda, la novela retrata y corrige.'}],
task:'Escribe un breve proemio para una novela que denuncie un problema actual: empieza con «Si...» y explica qué tiene que hacer tu novela.',
cando:['Puedo analizar la argumentación de un prólogo.','Puedo usar condicionales lógicas y perífrasis de obligación.','Puedo explicar el valor de los demostrativos anafóricos.'],
links:[{k:'Texto',t:'Aves sin nido en Wikisource',u:'https://es.wikisource.org/wiki/Aves_sin_nido_(Matto_de_Turner)/Proemio'},{k:'Vídeo',t:'Clorinda Matto de Turner y el indigenismo',u:yt('Clorinda Matto de Turner Aves sin nido')}]},

{id:'agustini',lv:'C1',au:'agustini',mis:'storni',spine:'El intruso',short:'D. Agustini',obra:'El intruso',autor:'Delmira Agustini',pais:'Uruguay',anio:'1907',gen:'Lírica (soneto)',frag:'El libro blanco',fic:'pasados',
foco:'Del pasado al presente: la noche que cambió una vida',pcic:'Gramática: indefinido frente a presente, oraciones condicionales de hábito · Referentes culturales, el Modernismo (consolidación)',mcer:'Análisis y crítica de textos creativos · Expresar una reacción personal',
pre:['¿Qué significa la palabra intruso?','¿Cómo cambia una vida un encuentro amoroso?'],verse:true,
tx:`Amor, la noche estaba trágica y {sollozante|que llora con sollozos}
cuando tu llave de oro cantó en mi {cerradura|mecanismo de la puerta donde entra la llave};
luego, la puerta abierta sobre la sombra {helante|que hiela},
tu forma fue una mancha de luz y de blancura.

Todo aquí lo alumbraron tus ojos de diamante;
bebieron en mi copa tus labios de frescura;
y descansó en mi almohada tu cabeza fragante;
me encantó tu {descaro|atrevimiento, falta de vergüenza} y adoré tu locura.

¡Y hoy río si tú ríes, y canto si tú cantas;
y si tú duermes, duermo como un perro a tus plantas!
¡Hoy llevo hasta en mi sombra tu olor de primavera;

y tiemblo si tu mano toca la cerradura;
y bendigo la noche sollozante y oscura
que floreció en mi vida tu boca {tempranera|temprana, que llega antes de tiempo}!`,
ctx:'El poema pertenece a El libro blanco (1907). Una mujer habla del deseo con una libertad que asombró a los lectores de su tiempo. El intruso entra de noche y transforma la casa y la vida de quien lo recibe.',
gt:'Aquella noche, y hoy',gx:'Los dos cuartetos cuentan una noche pasada: imperfecto para el escenario (la noche estaba trágica) e indefinido para los hechos (cantó, alumbraron, descansó, adoré). Los tercetos saltan al presente (Y hoy río si tú ríes): si + presente expresa aquí un hábito, una dependencia total.',
ej:[
 {t:'choice',tit:'¿Has entendido el soneto?',hint:'Separa el antes y el ahora.',items:[
  {q:'El amado llegó de día.',o:VF,c:1,fb:'Falso: era de noche.'},
  {q:'Su llegada llenó la casa de luz.',o:VF,c:0,fb:'Verdadero: fue una mancha de luz y de blancura.'},
  {q:'Hoy la voz poética lamenta aquella noche.',o:VF,c:1,fb:'Falso: la bendice.'}]},
 {t:'choice',tit:'Imágenes del poema',hint:'Piensa en el sentido figurado.',items:[
  {q:'«tu llave de oro cantó en mi cerradura» sugiere...',o:['la llegada del amante, con un sentido erótico','un robo','una canción'],c:0,fb:'La llave y la cerradura son una imagen erótica.'},
  {q:'«duermo como un perro a tus plantas»',o:['fidelidad y entrega total','miedo','enfermedad'],c:0,fb:'A tus plantas: a tus pies.'},
  {q:'«la noche sollozante»',o:['una personificación','una comparación','una pregunta retórica'],c:0,fb:'La noche llora como una persona.'}]},
 {t:'gap',tit:'Antes y ahora',hint:'Cuartetos: imperfecto e indefinido. Tercetos: presente.',items:[
  {q:'La noche ___ trágica. (estar)',a:['estaba'],fb:'Escenario: imperfecto.'},
  {q:'Tu llave ___ en mi cerradura. (cantar)',a:['cantó'],fb:'Hecho: indefinido.'},
  {q:'Y hoy ___ si tú ríes. (reír, yo)',a:['río'],fb:'Presente: hábito actual.'},
  {q:'Me ___ tu descaro. (encantar)',a:['encantó'],fb:'Reacción puntual: indefinido.'}]},
 {t:'sort',tit:'Los sentidos en el poema',hint:'¿Vista o tacto y olfato?',cats:['Vista','Tacto y olfato'],items:[{q:'mancha de luz',c:0},{q:'cabeza fragante',c:1},{q:'ojos de diamante',c:0},{q:'olor de primavera',c:1},{q:'sombra helante',c:1},{q:'blancura',c:0}],fb:'El Modernismo construye el poema con sensaciones.'},
 {t:'order',tit:'Ordena el primer cuarteto',lines:['Amor, la noche estaba trágica y sollozante','cuando tu llave de oro cantó en mi cerradura;','luego, la puerta abierta sobre la sombra helante,','tu forma fue una mancha de luz y de blancura.'],fb:'Escenario, llegada, puerta abierta y aparición: una pequeña escena teatral.'}],
task:'Escribe un poema en dos partes sobre un encuentro que cambió tu vida (una persona, un libro, una ciudad): primero cuenta aquella vez en pasado y después di cómo es tu vida hoy en presente.',
cando:['Puedo analizar el uso de los tiempos verbales en un soneto.','Puedo reconocer personificaciones e imágenes sensoriales.','Puedo comentar la voz femenina en la poesía modernista.'],
links:[{k:'Texto',t:'Poemas de Delmira Agustini en Wikisource',u:'https://es.wikisource.org/wiki/Autor:Delmira_Agustini'},{k:'Vídeo',t:'Recitados de «El intruso»',u:yt('El intruso Delmira Agustini recitado')}]},

{id:'ibarbourou',lv:'B1',au:'ibarbourou',mis:'video',spine:'La hora',short:'J. de Ibarbourou',obra:'La hora (guía de lectura)',autor:'Juana de Ibarbourou',pais:'Uruguay',anio:'1919',gen:'Lírica',frag:'Guía de lectura: el poema está protegido por derechos de autor; léelo en Las lenguas de diamante (1919)',fic:'modo',guia:true,
foco:'Ahora, después, antes que: el tiempo que se acaba',pcic:'Gramática: imperativo con pronombres, antes de que + subjuntivo, futuro · Referentes culturales, el carpe diem (profundización)',mcer:'Leer por placer · Expresar una reacción personal',
pre:['¿Conoces la expresión latina carpe diem? ¿Qué significa?','¿Qué cosas quieres hacer «ahora que aún es temprano»?'],verse:false,
tx:`Esta es una guía, no el poema de Juana de Ibarbourou: su obra está protegida por derechos de autor. Búscalo en Las lenguas de diamante (1919), en una biblioteca o en una antología de poesía hispanoamericana.

«La hora» empieza con una petición directa a la persona amada: «Tómame ahora que aún es temprano». La voz del poema es una mujer joven que sabe que la juventud no dura para siempre.

En la primera parte, la poeta se describe con imágenes de la primavera: flores nuevas en la mano, el pelo oscuro, la piel fresca y una risa que suena como una campana. Todo está en presente: es lo que tiene ahora.

Después llega el contraste. Más tarde, dice, ya no tendrá nada de eso, y el deseo del amante llegará tarde, como una {ofrenda|regalo que se ofrece} sobre una tumba. Por eso insiste: hoy, no mañana, antes de que {anochezca|llegue la noche} y la flor se ponga {mustia|marchita, sin frescura}. La última imagen anuncia la muerte con el árbol de los cementerios, el {ciprés|árbol alto y oscuro que se planta en los cementerios}.

Al leer, fíjate en las palabras de tiempo (ahora, después, hoy, mañana), en el futuro de las predicciones y en el subjuntivo después de antes que.`,
ctx:'Juana de Ibarbourou publicó La hora en Las lenguas de diamante (1919). Retoma el tema clásico del carpe diem («aprovecha el día»): la juventud pasa y hay que vivir el amor ahora.',
gt:'Ahora que + indicativo, antes que + subjuntivo',gx:'Ahora que + indicativo da la razón del momento presente: ahora que aún es temprano. Antes que (hoy más común antes de que) va siempre con subjuntivo: antes que anochezca, porque lo que viene después aún no ha ocurrido. El imperativo con pronombre (tómame) se une en una sola palabra.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'¿Qué pide y por qué?',items:[
  {q:'La voz poética pide que la amen ahora, en su juventud.',o:VF,c:0,fb:'Verdadero: «Tómame ahora que aún es temprano».'},
  {q:'Cree que el deseo del amante será igual en la vejez.',o:VF,c:1,fb:'Falso: entonces será inútil.'},
  {q:'El ciprés del final anuncia la muerte.',o:VF,c:0,fb:'Verdadero: es un árbol de los cementerios.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras marcadas.',items:[
  {q:'mustia',o:['marchita','alegre','mojada'],c:0,fb:'Una flor mustia ha perdido su frescura.'},
  {q:'el ciprés',o:['un árbol de los cementerios','una flor de primavera','una campana'],c:0,fb:'El ciprés es un símbolo de la muerte.'},
  {q:'una ofrenda',o:['un regalo que se ofrece','una promesa rota','una canción'],c:0,fb:'El deseo tardío del amante será como una ofrenda sobre una tumba.'}]},
 {t:'choice',tit:'El tiempo en la gramática',hint:'Ahora que + indicativo; antes de que + subjuntivo; después, futuro.',items:[
  {q:'Ven ahora que ___ tiempo. (tener, yo)',o:['tengo','tenga','tendré'],c:0,fb:'Ahora que + indicativo.'},
  {q:'Vámonos antes de que ___. (anochecer)',o:['anochezca','anochece','anochecerá'],c:0,fb:'Antes de que + subjuntivo, siempre.'},
  {q:'Más tarde nada de eso ___. (tener, yo)',o:['tendré','tenga','tengo'],c:0,fb:'Predicción: futuro.'},
  {q:'___ ahora. (tomar, tú + me)',o:['Tómame','Me toma','Tomarme'],c:0,fb:'Imperativo + pronombre: una palabra con tilde.'}]},
 {t:'sort',tit:'Ahora o después',hint:'¿Juventud o vejez?',cats:['Ahora','Después'],items:[{q:'flores nuevas en la mano',c:0},{q:'una ofrenda sobre una tumba',c:1},{q:'la piel fresca',c:0},{q:'una flor mustia',c:1},{q:'una risa como una campana',c:0},{q:'el ciprés',c:1}],fb:'El poema opone la vida que florece y la muerte que llega.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Ven ahora que aún es temprano.','Mejor hoy que mañana.','Vámonos antes de que anochezca.'],fb:'Aún con tilde significa todavía.'}],
task:'Escribe tu propio carpe diem en seis versos: tres que empiecen por «Ahora que...», uno con «Después...» y uno con «antes de que...».',
cando:['Puedo reconocer el tópico del carpe diem.','Puedo usar ahora que, antes de que y el futuro.','Puedo usar el imperativo con pronombres.'],
links:[{k:'Libro',t:'Juana de Ibarbourou en la Biblioteca Virtual Miguel de Cervantes',u:'https://www.cervantesvirtual.com/buscador/?q=Juana%20de%20Ibarbourou'},{k:'Vídeo',t:'Recitados de «La hora»',u:yt('La hora Juana de Ibarbourou recitado')}]}
);

U.push(
{id:'lorca',lv:'B1',au:'lorca',mis:'ruta',spine:'Canción de jinete',short:'F. G. Lorca',obra:'Canción de jinete',autor:'Federico García Lorca',pais:'España',anio:'1927',gen:'Lírica',frag:'Canciones, «Canción de jinete»',fic:'perspectiva',
foco:'Aunque sepa..., nunca llegaré: el viaje imposible',pcic:'Gramática: estar + gerundio, futuro, exclamativas, aunque + subjuntivo · Referentes culturales, Andalucía en la poesía (profundización)',mcer:'Leer por placer · Expresar una reacción personal',
pre:['¿Has visto alguna vez una ciudad a lo lejos sin poder llegar a ella?','¿Qué colores y qué objetos asocias con Andalucía?'],verse:true,
tx:`Córdoba.
Lejana y sola.

{Jaca|caballo pequeño} negra, luna grande,
y {aceitunas|fruto del olivo} en mi {alforja|bolsa doble que se lleva sobre el caballo}.
Aunque sepa los caminos
yo nunca llegaré a Córdoba.

Por el {llano|terreno sin montañas}, por el viento,
jaca negra, luna roja.
La muerte me está mirando
desde las torres de Córdoba.

¡Ay qué camino tan largo!
¡Ay mi jaca {valerosa|valiente}!
¡Ay que la muerte me espera,
antes de llegar a Córdoba!

Córdoba.
Lejana y sola.`,
ctx:'El poema pertenece a Canciones (1927). Un jinete cabalga hacia Córdoba de noche, pero sabe que no llegará. Lorca mezcla la canción popular andaluza con un presentimiento trágico: la muerte que mira desde las torres.',
gt:'Desde aquí, Córdoba está lejos',gx:'Todo el poema está visto desde el jinete: Córdoba está lejana y él no llega. Llegar a marca la meta; la muerte me está mirando (estar + gerundio) presenta una acción en curso, como si ocurriera ante nuestros ojos. Aunque sepa (subjuntivo) presenta el saber como algo que no sirve de nada: aunque lo sepa, no llegaré.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'Imagina al jinete en el camino.',items:[
  {q:'El jinete conoce el camino a Córdoba.',o:VF,c:0,fb:'Verdadero: «Aunque sepa los caminos».'},
  {q:'Está seguro de que llegará a Córdoba.',o:VF,c:1,fb:'Falso: «yo nunca llegaré a Córdoba».'},
  {q:'La luna cambia de color: primero grande, después roja.',o:VF,c:0,fb:'Verdadero: la luna roja anuncia la sangre, la muerte.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras marcadas.',items:[
  {q:'una jaca',o:['un caballo pequeño','una ciudad','una luna'],c:0,fb:'El jinete monta una jaca negra.'},
  {q:'la alforja',o:['una bolsa doble para el caballo','una torre','un camino'],c:0,fb:'En la alforja lleva aceitunas.'},
  {q:'el llano',o:['un terreno sin montañas','un río','una casa'],c:0,fb:'Cabalga por el llano y por el viento.'}]},
 {t:'choice',tit:'Estar + gerundio, futuro y exclamación',hint:'Mira cómo lo dice Lorca.',items:[
  {q:'La muerte me ___ mirando.',o:['está','es','va'],c:0,fb:'Estar + gerundio: acción en curso.'},
  {q:'Yo nunca ___ a Córdoba. (llegar)',o:['llegaré','llego','llegue'],c:0,fb:'Futuro: predicción del jinete.'},
  {q:'¡Qué camino ___ largo!',o:['tan','muy','más'],c:0,fb:'¡Qué + nombre + tan + adjetivo!'},
  {q:'Aunque ___ el camino, no llegaré. (saber)',o:['sepa','sé','sabré'],c:0,fb:'Aunque + subjuntivo: el saber no cambia nada.'}]},
 {t:'order',tit:'Ordena la segunda estrofa',lines:['Jaca negra, luna grande,','y aceitunas en mi alforja.','Aunque sepa los caminos','yo nunca llegaré a Córdoba.'],fb:'Primero el paisaje, después el presentimiento.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Córdoba. Lejana y sola.','Jaca negra, luna grande.','La muerte me está mirando desde las torres de Córdoba.'],fb:'Córdoba lleva tilde: es esdrújula.'}],
task:'Escribe un poema de ocho versos sobre un lugar al que deseas llegar: repite el nombre del lugar al principio y al final, usa una exclamación con «¡Ay...!» y un verso con aunque.',
cando:['Puedo entender un poema breve de Lorca y sus símbolos.','Puedo usar estar + gerundio, el futuro y las exclamativas.','Puedo describir un viaje con imágenes.'],
links:[{k:'Texto',t:'Federico García Lorca en Wikisource',u:ws('Canción de jinete Lorca')},{k:'Vídeo',t:'Versiones cantadas de «Canción de jinete»',u:yt('Canción de jinete Lorca Paco Ibáñez')}]},

{id:'neruda',lv:'B1',au:'neruda',mis:'recita',spine:'Poema 20',short:'P. Neruda',obra:'Poema 20 (guía de lectura)',autor:'Pablo Neruda',pais:'Chile',anio:'1924',gen:'Lírica',frag:'Guía de lectura: el poema está protegido por derechos de autor; léelo en Veinte poemas de amor y una canción desesperada',fic:'pasados',guia:true,
foco:'La quise, la quería: dos pasados para un amor',pcic:'Gramática: contraste entre indefinido e imperfecto, verbos de sentimiento · Referentes culturales, la poesía amorosa del siglo XX (profundización)',mcer:'Leer por placer · Expresar una reacción personal',
pre:['¿Qué tiempo verbal usas para hablar de un amor que terminó?','¿Por qué escribimos sobre lo que hemos perdido?'],verse:false,
tx:`Esta es una guía, no el poema de Pablo Neruda: su obra está protegida por derechos de autor. Búscalo en Veinte poemas de amor y una canción desesperada (1924), en una biblioteca o en tu edición.

El poema empieza con un verso que reconocen casi todos los hispanohablantes: «Puedo escribir los versos más tristes esta noche». La voz poética está sola, de noche, bajo un cielo {estrellado|lleno de estrellas}, y piensa en una mujer a la que ya no ve.

El poema va y viene entre dos tiempos. El presente es la noche en que escribe: el viento, las estrellas, el silencio. El pasado es la historia de amor: las noches en que estaban juntos, los besos, los ojos de ella. En uno de los versos más citados, el poeta usa el mismo verbo en dos pasados distintos: «Ella me quiso, a veces yo también la quería».

Hacia el final, la voz poética duda: dice que ya no la quiere, pero el recuerdo vuelve una y otra vez. El último verso compara la duración del amor y la del {olvido|pérdida del recuerdo}: el amor fue corto y olvidar es mucho más largo.

Al leer, busca todos los verbos en indefinido y en imperfecto y pregúntate por qué el poeta elige uno u otro.`,
ctx:'Neruda publicó Veinte poemas de amor y una canción desesperada en 1924, con diecinueve años. El Poema 20 es uno de los más recitados de la lengua: la voz poética escribe, una noche, sobre un amor que ya terminó.',
gt:'La quise y la quería: el mismo amor, dos miradas',gx:'Yo la quise (indefinido) presenta el amor como una historia cerrada, vista desde fuera. Yo la quería (imperfecto) nos sitúa dentro de esa historia, mientras duraba. Neruda alterna los dos pasados y el presente de la noche en que escribe: el contraste temporal es el tema del poema.',
ej:[
 {t:'choice',tit:'¿Has entendido el poema?',hint:'¿Cuándo escribe y de qué habla?',items:[
  {q:'La voz poética escribe una noche.',o:VF,c:0,fb:'Verdadero: «esta noche».'},
  {q:'El amor continúa en el presente.',o:VF,c:1,fb:'Falso: es un amor terminado.'},
  {q:'El último verso dice que el olvido dura más que el amor.',o:VF,c:0,fb:'Verdadero: el amor fue corto y olvidar es mucho más largo.'}]},
 {t:'choice',tit:'Palabras del poema',hint:'Toca las palabras marcadas.',items:[
  {q:'la noche está estrellada',o:['hay muchas estrellas','hace mucho frío','hay tormenta'],c:0,fb:'Estrellada: llena de estrellas.'},
  {q:'el olvido',o:['la pérdida del recuerdo','la tristeza','la noche'],c:0,fb:'Olvidar es lo contrario de recordar.'},
  {q:'un verso',o:['una línea de un poema','una canción entera','un libro'],c:0,fb:'Los versos del Poema 20 son largos: casi todos tienen catorce sílabas.'}]},
 {t:'choice',tit:'Indefinido o imperfecto',hint:'Hecho cerrado: indefinido. Dentro de la situación o repetido: imperfecto.',items:[
  {q:'Aquel verano la ___ (conocer, yo) en la playa.',o:['conocí','conocía'],c:0,fb:'Hecho puntual: conocí.'},
  {q:'Mientras ___ (vivir, nosotros) juntos, éramos felices.',o:['vivíamos','vivimos'],c:0,fb:'Situación en curso: imperfecto.'},
  {q:'Aquel verano la ___ (besar, yo) muchas veces.',o:['besé','besaba'],c:0,fb:'Besé: resumimos los besos como un conjunto cerrado, visto desde fuera.'},
  {q:'A veces ella también me ___. (querer)',o:['quería','quiso'],c:0,fb:'Las dos son posibles; el imperfecto nos sitúa dentro de la historia, mientras duraba. Neruda juega con esta alternancia.'}]},
 {t:'sort',tit:'Ahora o entonces',hint:'¿Presente de la escritura o pasado del amor?',cats:['Ahora','Entonces'],items:[{q:'escribe esta noche',c:0},{q:'estaban juntos',c:1},{q:'el viento sopla en el cielo',c:0},{q:'se besaron muchas veces',c:1},{q:'intenta olvidarla',c:0},{q:'ella también lo quiso',c:1}],fb:'El poema va y viene entre la noche presente y el amor pasado.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Esta noche escribo sobre un amor que terminó.','Aquel verano la conocí en la playa.','El amor fue corto, y el olvido es largo.'],fb:'Fíjate en las tildes de los indefinidos: terminó, conocí.'}],
task:'Escribe cinco versos sobre algo que perdiste (una casa, un amigo, una ciudad): empieza con «Puedo escribir...», usa un indefinido y un imperfecto y termina con un verso que compare dos cosas con tan.',
cando:['Puedo entender un poema amoroso famoso.','Puedo explicar la diferencia entre quise y quería.','Puedo escribir sobre una pérdida con distintos pasados.'],
links:[{k:'Libro',t:'Veinte poemas de amor en tu biblioteca',u:'https://www.google.com/search?q=Veinte+poemas+de+amor+Neruda+biblioteca'},{k:'Vídeo',t:'Recitados del Poema 20',u:yt('Puedo escribir los versos más tristes esta noche recitado')}]},

{id:'fuenteovejuna',lv:'B2',au:'lope',mis:'teatro',spine:'Fuenteovejuna',short:'Lope de Vega',obra:'Fuenteovejuna',autor:'Lope de Vega',pais:'España',anio:'1619',gen:'Teatro (comedia)',frag:'Acto III: Laurencia, el motín y el interrogatorio',fic:'modo',
foco:'Imperativo de vosotros y voces del pueblo',pcic:'Gramática: imperativo (vosotros), pronombres con imperativo, preguntas y respuestas · Referentes culturales, el teatro del Siglo de Oro (profundización)',mcer:'Leer textos creativos · Interacción oral (lectura dramatizada)',
pre:['¿Qué haría un pueblo si su señor abusara de su poder?','¿Conoces la expresión «todos a una»?'],verse:true,
tx:`LAURENCIA
Dejadme entrar, que bien puedo
en {consejo|reunión del gobierno del pueblo} de los hombres;
que bien puede una mujer,
si no a dar voto, a dar voces.

[...]

COMENDADOR
¿No me queréis oír? Yo estoy hablando,
yo soy vuestro señor.
TODOS
                Nuestros señores
son los Reyes Católicos.

[...]

JUEZ
¿Quién mató al Comendador?
TODOS
Fuenteovejuna, señor.`,
ctx:'Fuenteovejuna se publicó en 1619 y se basa en un hecho real de 1476: los vecinos de esta villa de Córdoba mataron al comendador que abusaba de ellos. Laurencia, maltratada por el comendador, empuja al pueblo a rebelarse; ante el juez, nadie delata a nadie.',
gt:'Dejadme entrar: el imperativo de vosotros',gx:'Laurencia exige con un imperativo de vosotros: dejad + me = dejadme (la -d se mantiene con me y se pierde con os: dejaos). El juego si no a dar voto, a dar voces dice mucho: las mujeres no votan en el consejo, pero pueden gritar. Y la respuesta colectiva Fuenteovejuna, señor convierte al pueblo entero en un solo sujeto.',
ej:[
 {t:'choice',tit:'¿Has entendido la escena?',hint:'¿Quién habla y qué quiere?',items:[
  {q:'Laurencia quiere entrar en la reunión de los hombres.',o:VF,c:0,fb:'Verdadero: «Dejadme entrar».'},
  {q:'El pueblo reconoce al Comendador como su señor.',o:VF,c:1,fb:'Falso: sus señores son los Reyes Católicos.'},
  {q:'Ante el juez, el pueblo da el nombre del culpable.',o:VF,c:1,fb:'Falso: todos responden «Fuenteovejuna».'}]},
 {t:'choice',tit:'Palabras y juegos de palabras',hint:'Toca las palabras marcadas.',items:[
  {q:'el consejo',o:['la reunión que gobierna el pueblo','un buen consejo','la iglesia'],c:0,fb:'Hoy diríamos el ayuntamiento.'},
  {q:'«si no a dar voto, a dar voces»',o:['aunque no pueda votar, puede gritar','no quiere votar','vota a gritos'],c:0,fb:'Juego de palabras entre voto y voces.'},
  {q:'«Fuenteovejuna, señor» significa que...',o:['el culpable es todo el pueblo','el culpable es un vecino','nadie sabe nada'],c:0,fb:'Todos a una: responsabilidad colectiva.'}]},
 {t:'gap',tit:'Imperativo de vosotros',hint:'Infinitivo sin -r + -d; con me se mantiene la -d.',items:[
  {q:'___ entrar. (dejar + me)',a:['dejadme','Dejadme'],fb:'Dejad + me.'},
  {q:'___ al Comendador. (escuchar)',a:['escuchad','Escuchad'],fb:'Escuchar → escuchad.'},
  {q:'___ todos a una. (venir)',a:['venid','Venid'],fb:'Venir → venid.'},
  {q:'No ___ nada al juez. (decir)',a:['digáis'],fb:'Negativo: presente de subjuntivo.'}]},
 {t:'order',tit:'Ordena el interrogatorio',lines:['¿Quién mató al Comendador?','Fuenteovejuna, señor.','¿Y quién es Fuenteovejuna?','Todo el pueblo, a una.'],fb:'Este diálogo se ha hecho refrán: lo conoce todo el mundo, incluso quien no ha leído la obra. Las dos últimas líneas son la versión popular.'},
 {t:'sort',tit:'¿Quién lo dice?',hint:'Piensa en quién tiene el poder en cada momento.',cats:['El poder','El pueblo'],items:[{q:'Yo soy vuestro señor.',c:0},{q:'Nuestros señores son los Reyes Católicos.',c:1},{q:'¿Quién mató al Comendador?',c:0},{q:'Fuenteovejuna, señor.',c:1}],fb:'El teatro de Lope enfrenta al señor abusivo con el pueblo, que se pone del lado de los reyes.'}],
task:'Prepara con tu grupo una lectura dramatizada del interrogatorio: un juez y el resto del pueblo. Después escribid una escena moderna en la que un grupo responda a una pregunta incómoda «todos a una».',
cando:['Puedo leer una escena del teatro del Siglo de Oro.','Puedo usar el imperativo de vosotros.','Puedo explicar el sentido de la frase «todos a una».'],
links:[{k:'Texto',t:'Fuenteovejuna en el Proyecto Gutenberg',u:'https://www.gutenberg.org/ebooks/60198'},{k:'Vídeo',t:'Fuenteovejuna en la Compañía Nacional de Teatro Clásico',u:yt('Fuenteovejuna Compañía Nacional de Teatro Clásico')}]},

{id:'violante',lv:'B2',au:'lope',mis:'verso',spine:'Soneto a Violante',short:'Lope de Vega',obra:'Soneto de repente («Un soneto me manda hacer Violante»)',autor:'Lope de Vega',pais:'España',anio:'1617',gen:'Teatro (soneto dentro de una comedia)',frag:'La niña de plata, acto III',fic:'pasados',
foco:'Contar mientras se hace: presente, perfecto y frases hechas',pcic:'Gramática: perífrasis ir + gerundio, pretérito perfecto, frases hechas · Referentes culturales, el soneto (profundización)',mcer:'Leer por placer · Escritura creativa',
pre:['¿Sabes cuántos versos tiene un soneto?','¿Te han pedido alguna vez escribir algo «ahora mismo»?'],verse:true,
tx:`Un soneto me manda hacer Violante,
que en mi vida me he visto en tanto {aprieto|situación difícil};
catorce versos dicen que es soneto,
{burla burlando|casi sin darse cuenta, como en broma} van los tres delante.

Yo pensé que no hallara {consonante|palabra que rime},
y estoy a la mitad de otro {cuarteto|estrofa de cuatro versos};
mas si me veo en el primer {terceto|estrofa de tres versos},
no hay cosa en los cuartetos que me espante.

Por el primer terceto voy entrando,
y parece que entré con {pie derecho|buena suerte, con buen comienzo},
pues fin con este verso le voy dando.

Ya estoy en el segundo, y aun sospecho
que voy los trece versos acabando;
contad si son catorce, y está hecho.`,
ctx:'Lope incluyó este soneto en su comedia La niña de plata (1617): un personaje lo improvisa en escena. Es un soneto que habla de sí mismo mientras se escribe, un juego metaliterario muy del Barroco.',
gt:'Voy entrando: el soneto en directo',gx:'El poema se escribe ante nuestros ojos: presente (estoy a la mitad), ir + gerundio para un proceso que avanza poco a poco (voy entrando, le voy dando fin, voy acabando) y pretérito perfecto para lo que acaba de pasar (me he visto en tanto aprieto). Las frases hechas (burla burlando, con pie derecho, está hecho) le dan un tono conversacional.',
ej:[
 {t:'choice',tit:'¿Has entendido el soneto?',hint:'Sigue el avance verso a verso.',items:[
  {q:'Violante pide al poeta un soneto.',o:VF,c:0,fb:'Verdadero: «Un soneto me manda hacer Violante».'},
  {q:'El poeta tarda varios días en escribirlo.',o:VF,c:1,fb:'Falso: lo improvisa mientras lo cuenta.'},
  {q:'Al final, pide al público que cuente los versos.',o:VF,c:0,fb:'Verdadero: «contad si son catorce».'}]},
 {t:'choice',tit:'Frases hechas del soneto',hint:'Piensa en su sentido figurado.',items:[
  {q:'verse en un aprieto',o:['estar en una situación difícil','estar apretado en el metro','tener prisa'],c:0,fb:'Hoy también decimos «estar en un aprieto».'},
  {q:'burla burlando',o:['casi sin darse cuenta, como en broma','con mucha seriedad','con mala intención'],c:0,fb:'Ya van tres versos sin esfuerzo.'},
  {q:'entrar con pie derecho',o:['empezar con buena suerte','entrar cojeando','entrar el primero'],c:0,fb:'Hoy decimos también «con buen pie».'}]},
 {t:'gap',tit:'Ir + gerundio: el proceso que avanza',hint:'Voy + gerundio.',items:[
  {q:'Por el primer terceto ___ entrando. (ir, yo)',a:['voy'],fb:'Ir + gerundio: avance gradual.'},
  {q:'Poco a poco ___ aprendiendo español. (ir, nosotros)',a:['vamos'],fb:'Proceso progresivo.'},
  {q:'Los invitados ___ llegando. (ir, ellos)',a:['van'],fb:'Llegan uno a uno.'}]},
 {t:'sort',tit:'La estructura del soneto',hint:'Un soneto: dos cuartetos y dos tercetos.',cats:['Cuartetos','Tercetos'],items:[{q:'Un soneto me manda hacer Violante',c:0},{q:'Por el primer terceto voy entrando',c:1},{q:'Yo pensé que no hallara consonante',c:0},{q:'contad si son catorce, y está hecho',c:1}],fb:'Catorce versos endecasílabos: 4 + 4 + 3 + 3.'},
 {t:'order',tit:'Ordena el último terceto',lines:['Ya estoy en el segundo, y aun sospecho','que voy los trece versos acabando;','contad si son catorce, y está hecho.'],fb:'El último verso cierra el juego: el soneto termina cuando dice que termina.'}],
task:'Escribe un «poema de repente» de ocho versos que cuente cómo lo estás escribiendo: usa ir + gerundio, una frase hecha y termina con «y está hecho».',
cando:['Puedo reconocer la estructura de un soneto.','Puedo usar ir + gerundio para un proceso.','Puedo explicar frases hechas en un texto literario.'],
links:[{k:'Texto',t:'Lope de Vega en Wikisource',u:ws('Un soneto me manda hacer Violante')},{k:'Vídeo',t:'Recitados del soneto de Violante',u:yt('Un soneto me manda hacer Violante recitado')}]},

{id:'burlador',lv:'C1',au:'tirso',mis:'teatro',spine:'El burlador',short:'Tirso de Molina',obra:'El burlador de Sevilla',autor:'Tirso de Molina',pais:'España',anio:'h. 1630',gen:'Teatro (comedia)',frag:'Jornada I: don Juan y Catalinón',fic:'modo',
foco:'¡Qué largo me lo fiáis!: futuro, plazo y frases hechas',pcic:'Gramática: futuro de certeza, pronombres de vosotros, frases hechas · Referentes culturales, el mito de don Juan (consolidación)',mcer:'Análisis y crítica de textos creativos · Interacción oral',
pre:['¿Conoces el mito de don Juan? ¿Qué personajes de hoy se le parecen?','¿Qué significa «fiar» cuando compras algo?'],verse:true,
tx:`CATALINÓN
¿Al fin pretendes gozar
a Tisbea?
DON JUAN
          Si el burlar
es hábito antiguo mío,
¿qué me preguntas, sabiendo
mi condición?
CATALINÓN
          Ya sé que eres
castigo de las mujeres.
DON JUAN
Por Tisbea estoy muriendo,
que es buena moza.
CATALINÓN
          Buen pago
a su {hospedaje|acogida en su casa} deseas.
DON JUAN
Necio, lo mismo hizo Eneas
con la reina de Cartago.
CATALINÓN
Los que {fingís|aparentáis lo que no es verdad} y engañáis
las mujeres de esa suerte
lo pagaréis en la muerte.
DON JUAN
¡Qué largo me lo {fiáis|dais a pagar más tarde, a crédito}!`,
ctx:'Don Juan ha naufragado y la pescadora Tisbea lo ha salvado y acogido. Su criado, el gracioso Catalinón, le advierte. La respuesta de don Juan, «¡Qué largo me lo fiáis!», se repite en la obra: siempre cree que tendrá tiempo de arrepentirse.',
gt:'Lo pagaréis: el futuro de la advertencia',gx:'Catalinón usa el futuro con valor de certeza y amenaza: lo pagaréis en la muerte. Don Juan contesta con una frase del lenguaje comercial: fiar es vender a crédito, con un plazo para pagar. ¡Qué largo me lo fiáis! significa: el plazo es tan largo que no me preocupa. El pronombre vosotros (fingís, engañáis) generaliza: todos los que hacen eso.',
ej:[
 {t:'choice',tit:'¿Has entendido el diálogo?',hint:'¿Qué piensa cada uno?',items:[
  {q:'Don Juan quiere engañar a Tisbea.',o:VF,c:0,fb:'Verdadero: burlar es su «hábito antiguo».'},
  {q:'Catalinón aprueba el plan de su señor.',o:VF,c:1,fb:'Falso: le recuerda que lo pagará en la muerte.'},
  {q:'Don Juan se justifica con un ejemplo de la Eneida.',o:VF,c:0,fb:'Verdadero: Eneas abandonó a Dido, la reina de Cartago.'}]},
 {t:'choice',tit:'Palabras y frases hechas',hint:'Toca las palabras marcadas.',items:[
  {q:'fiar',o:['vender o prestar con un plazo para pagar','confiar un secreto','hacer una fiesta'],c:0,fb:'Hoy: «¿Me lo fías hasta el lunes?».'},
  {q:'«¡Qué largo me lo fiáis!»',o:['falta mucho para que tenga que pagar','me lo explicáis muy largo','no me fío de vosotros'],c:0,fb:'Don Juan cree que la muerte está muy lejos.'},
  {q:'«castigo de las mujeres»',o:['el que hace daño a las mujeres','el que las protege','el que las castiga en la cárcel'],c:0,fb:'Catalinón define a su amo con ironía.'}]},
 {t:'choice',tit:'Futuro, gerundio y vosotros',hint:'Piensa en el valor de cada forma.',items:[
  {q:'«lo pagaréis en la muerte»',o:['futuro de certeza: amenaza','futuro de probabilidad','condicional'],c:0,fb:'Lo presenta como algo seguro.'},
  {q:'«Por Tisbea estoy muriendo»',o:['hipérbole: la deseo muchísimo','está enfermo','va a morir'],c:0,fb:'Exageración amorosa típica del galán.'},
  {q:'«¿qué me preguntas, sabiendo mi condición?»',o:['gerundio con valor concesivo o causal','gerundio de posterioridad','participio'],c:0,fb:'Sabiendo = si ya sabes / ya que sabes.'},
  {q:'«Los que fingís y engañáis»',o:['vosotros generalizador','tú de cortesía','nosotros'],c:0,fb:'Catalinón habla de todos los que hacen eso.'}]},
 {t:'sort',tit:'Galán y gracioso',hint:'El galán actúa; el gracioso comenta.',cats:['Don Juan','Catalinón'],items:[{q:'Si el burlar es hábito antiguo mío',c:0},{q:'Buen pago a su hospedaje deseas',c:1},{q:'lo mismo hizo Eneas',c:0},{q:'lo pagaréis en la muerte',c:1},{q:'¡Qué largo me lo fiáis!',c:0},{q:'Ya sé que eres castigo de las mujeres',c:1}],fb:'El gracioso es la voz del sentido común y del público.'},
 {t:'gap',tit:'Completa con el futuro',hint:'Certeza o amenaza.',items:[
  {q:'Si engañas a todos, lo ___. (pagar, tú)',a:['pagarás'],fb:'Futuro de certeza.'},
  {q:'Tarde o temprano, la verdad ___. (salir)',a:['saldrá'],fb:'Salir → saldré, saldrás, saldrá.'},
  {q:'Ya ___ tiempo de arrepentirme. (haber)',a:['habrá'],fb:'Don Juan siempre piensa que habrá tiempo.'}]}],
task:'Escribe un diálogo breve entre un personaje imprudente y su amigo prudente (en el trabajo, en los estudios, en la salud). El imprudente debe responder dos veces con una frase hecha que muestre que no le preocupa el futuro.',
cando:['Puedo analizar el diálogo entre el galán y el gracioso.','Puedo explicar el valor del futuro y del gerundio en un texto clásico.','Puedo reconocer el origen de una frase hecha.'],
links:[{k:'Texto',t:'El burlador de Sevilla en Wikisource',u:ws('El burlador de Sevilla')},{k:'Vídeo',t:'El burlador de Sevilla en escena',u:yt('El burlador de Sevilla teatro clásico')}]},

{id:'anacaro',lv:'C1',au:'anacaro',mis:'debate',spine:'Valor, agravio y mujer',short:'Ana Caro',obra:'Valor, agravio y mujer',autor:'Ana Caro de Mallén',pais:'España',anio:'h. 1640',gen:'Teatro (comedia)',frag:'Jornada I: noticias de la corte',fic:'modo',
foco:'Aún quieren poetizar: la ironía metateatral',pcic:'Gramática: tanto que (consecutivas), adverbios de foco (aún, ya), verbos de voluntad · Referentes culturales, las dramaturgas del Siglo de Oro (consolidación)',mcer:'Análisis y crítica de textos creativos · Debatir',
pre:['¿Por qué crees que en el siglo XVII había tan pocas mujeres dramaturgas?','¿Qué es el metateatro?'],verse:true,
tx:`Ya todo es muy viejo allá;
sólo en esto de poetas
hay notable novedad
por {innumerables|tantos que no se pueden contar}, tanto
que aún quieren {poetizar|escribir poesía}
las mujeres, y se atreven
a hacer comedias ya.`,
ctx:'En Valor, agravio y mujer, doña Leonor se disfraza de hombre y viaja a Flandes para recuperar su honor. En estos versos, los criados graciosos comentan las novedades de la corte: hay tantos poetas que hasta las mujeres escriben comedias. La broma es doble: lo dice una obra escrita por una mujer.',
gt:'Tanto que aún...: la consecuencia que sorprende',gx:'Tanto que introduce una consecuencia extrema: hay tantos poetas que aún (incluso) las mujeres quieren escribir. Aún y ya son adverbios de foco: aún marca lo inesperado; ya, que la novedad ha llegado. La ironía funciona porque el público sabe quién ha escrito la comedia.',
ej:[
 {t:'choice',tit:'¿Has entendido los versos?',hint:'¿Qué es la novedad de la corte?',items:[
  {q:'Según el gracioso, en la corte todo es nuevo.',o:VF,c:1,fb:'Falso: todo es muy viejo, excepto los poetas.'},
  {q:'Hay muchísimos poetas.',o:VF,c:0,fb:'Verdadero: son innumerables.'},
  {q:'La broma es irónica porque la autora es una mujer.',o:VF,c:0,fb:'Verdadero: Ana Caro se ríe de los prejuicios de su época.'}]},
 {t:'choice',tit:'Aún, ya, tanto',hint:'Piensa en el matiz de cada palabra.',items:[
  {q:'«aún quieren poetizar las mujeres»',o:['incluso las mujeres','todavía no','ya no'],c:0,fb:'Aún aquí significa incluso.'},
  {q:'«se atreven a hacer comedias ya»',o:['ahora, a estas alturas','todavía','nunca'],c:0,fb:'Ya marca que el cambio ha llegado.'},
  {q:'Hay tantos poetas ___ no caben en Madrid.',o:['que','como','de'],c:0,fb:'Tanto... que: consecuencia.'}]},
 {t:'choice',tit:'El teatro del Siglo de Oro',hint:'Recuerda los personajes tipo.',items:[
  {q:'El gracioso es...',o:['el criado cómico que comenta la acción','el galán enamorado','el padre de la dama'],c:0,fb:'Como Catalinón en El burlador.'},
  {q:'Doña Leonor se disfraza de hombre. Es un recurso llamado...',o:['la mujer vestida de varón','el deus ex machina','la anagnórisis'],c:0,fb:'Un recurso muy popular en la comedia barroca.'},
  {q:'Cuando una obra habla del propio teatro hablamos de...',o:['metateatro','teatro del absurdo','teatro épico'],c:0,fb:'Los versos de Ana Caro bromean sobre quién escribe comedias.'}]},
 {t:'gap',tit:'Atreverse a, querer, poder',hint:'Fíjate en la preposición.',items:[
  {q:'Las mujeres se atreven ___ hacer comedias.',a:['a'],fb:'Atreverse a + infinitivo.'},
  {q:'Aún quieren ___ (escribir) poesía.',a:['escribir'],fb:'Querer + infinitivo.'},
  {q:'Hay tantos poetas ___ nadie los puede contar.',a:['que'],fb:'Tanto... que.'}]},
 {t:'sort',tit:'Viejo o nuevo en la corte',hint:'Según el gracioso.',cats:['Viejo','Novedad'],items:[{q:'todo lo demás',c:0},{q:'los poetas innumerables',c:1},{q:'las costumbres de siempre',c:0},{q:'mujeres que hacen comedias',c:1}],fb:'La «novedad» es, en realidad, la propia Ana Caro.'}],
task:'Imagina que eres un gracioso de comedia que trae noticias de tu ciudad hoy. Escribe seis versos con una novedad sorprendente, usando tanto... que y aún.',
cando:['Puedo reconocer la ironía y el metateatro en un texto clásico.','Puedo usar consecutivas con tanto... que y adverbios como aún y ya.','Puedo hablar de las dramaturgas del Siglo de Oro.'],
links:[{k:'Texto',t:'Ana Caro en la Biblioteca Virtual Cervantes',u:'https://www.cervantesvirtual.com/buscador/?q=Ana%20Caro%20Valor%20agravio%20y%20mujer'},{k:'Vídeo',t:'Valor, agravio y mujer en la Compañía Nacional de Teatro Clásico',u:yt('Valor agravio y mujer Compañía Nacional de Teatro Clásico')}]},

{id:'cortazar',lv:'B1',au:'cortazar',mis:'video',spine:'Instrucciones',short:'J. Cortázar',obra:'Instrucciones para subir una escalera (guía de lectura)',autor:'Julio Cortázar',pais:'Argentina',anio:'1962',gen:'Prosa breve',frag:'Guía de lectura: el texto está protegido por derechos de autor; léelo en tu edición de Historias de cronopios y de famas',fic:'perspectiva',guia:true,
foco:'Se coloca, hay que, se debe: las instrucciones impersonales',pcic:'Gramática: se impersonal, infinitivo, hay que + infinitivo · Referentes culturales, el humor de Cortázar (profundización)',mcer:'Leer textos creativos · Escritura creativa',
pre:['¿Cómo explicarías a un extraterrestre cómo se sube una escalera?','¿Qué textos de instrucciones lees en tu vida diaria?'],verse:false,
tx:`Esta es una guía, no el texto de Cortázar: sus cuentos están protegidos por derechos de autor. Búscalo en Historias de cronopios y de famas (1962), en una biblioteca o en tu edición.

Cortázar toma un género muy práctico, las {instrucciones|textos que explican paso a paso cómo hacer algo}, y lo aplica a una acción que todos sabemos hacer sin pensar: subir una escalera. El resultado es un texto muy serio en la forma y muy cómico en el fondo.

El narrador explica primero qué es una escalera, como si el lector no la hubiera visto nunca. Después describe con una precisión casi científica la posición del cuerpo, de la mano y de los pies, y da consejos absurdos con un tono completamente {solemne|serio y formal}.

Al leer, fíjate en tres cosas: las formas impersonales (se, el infinitivo, hay que), la mezcla de lenguaje técnico y cotidiano y el momento en que la lógica se vuelve {disparate|cosa absurda, sin sentido}.`,
ctx:'Historias de cronopios y de famas (1962) reúne textos breves de humor y fantasía. La sección «Manual de instrucciones» incluye instrucciones para llorar, para cantar o para dar cuerda al reloj: Cortázar convierte lo cotidiano en extraño.',
gt:'Se sube, hay que subir: instrucciones sin sujeto',gx:'Las instrucciones evitan decir quién hace la acción: se impersonal (se coloca el pie), hay que + infinitivo (hay que levantar la pierna) o el infinitivo solo (subir despacio). Cortázar usa estas formas serias para algo que no necesita explicación: el humor nace del contraste.',
ej:[
 {t:'choice',tit:'¿Has entendido la guía?',hint:'Relee la guía de lectura.',items:[
  {q:'El texto de Cortázar explica algo que todos sabemos hacer.',o:VF,c:0,fb:'Verdadero: subir una escalera.'},
  {q:'El tono es divertido en la forma y serio en el fondo.',o:VF,c:1,fb:'Falso: al revés, serio en la forma y cómico en el fondo.'},
  {q:'El libro incluye otras instrucciones, por ejemplo para llorar.',o:VF,c:0,fb:'Verdadero: están en el «Manual de instrucciones».'}]},
 {t:'choice',tit:'Lenguaje de las instrucciones',hint:'Elige la forma más típica de un manual.',items:[
  {q:'___ el pie en el primer escalón.',o:['Se coloca','Colocaba','Colocarás mañana'],c:0,fb:'Se impersonal.'},
  {q:'___ subir despacio.',o:['Hay que','Hay','Tiene'],c:0,fb:'Hay que + infinitivo: obligación general.'},
  {q:'No ___ mirar hacia abajo.',o:['se debe','se debió','debes de'],c:0,fb:'Se debe + infinitivo: recomendación general.'}]},
 {t:'gap',tit:'Escribe tus instrucciones',hint:'Usa se + verbo en tercera persona.',items:[
  {q:'Primero ___ la taza. (coger, se)',a:['se coge'],fb:'Se + tercera persona.'},
  {q:'Después ___ el agua caliente. (echar, se)',a:['se echa'],fb:'Se echa el agua.'},
  {q:'Las galletas ___ con cuidado. (mojar, se)',a:['se mojan'],fb:'Con sujeto plural, el verbo va en plural.'}]},
 {t:'sort',tit:'¿Técnico o cotidiano?',hint:'Cortázar mezcla los dos registros.',cats:['Lenguaje técnico','Lenguaje cotidiano'],items:[{q:'se coloca en posición horizontal',c:0},{q:'subir la escalera',c:1},{q:'procedimiento',c:0},{q:'el pie',c:1},{q:'superficie',c:0},{q:'despacio',c:1}],fb:'El humor nace del choque entre el lenguaje de un manual y una acción trivial.'},
 {t:'dict',tit:'Dictado: escucha y escribe',lines:['Se coloca el pie en el primer escalón.','Hay que subir despacio.','No se debe mirar hacia abajo.'],fb:'Fíjate en la tilde de escalón y en hay sin tilde.'}],
task:'Escribe unas instrucciones al estilo de Cortázar para una acción cotidiana (bostezar, abrir un paraguas, saludar con un beso): empieza definiendo el objeto o la acción y usa se, hay que y el infinitivo.',
cando:['Puedo reconocer el humor de un texto que imita un género práctico.','Puedo escribir instrucciones con formas impersonales.','Puedo buscar y leer un texto en una edición en papel o digital.'],
links:[{k:'Libro',t:'Historias de cronopios y de famas en tu biblioteca',u:'https://www.google.com/search?q=Historias+de+cronopios+y+de+famas+biblioteca'},{k:'Vídeo',t:'Cortázar lee sus instrucciones',u:yt('Cortázar lee Instrucciones para subir una escalera')}]},

{id:'gabo',lv:'C1',au:'gabo',mis:'cine',spine:'Cien años de soledad',short:'G. García Márquez',obra:'Cien años de soledad (guía de lectura)',autor:'Gabriel García Márquez',pais:'Colombia',anio:'1967',gen:'Novela',frag:'Guía de lectura: la novela está protegida por derechos de autor; lee el primer capítulo en tu edición',fic:'pasados',guia:true,
foco:'Muchos años después: el futuro visto desde el pasado',pcic:'Gramática: condicional como futuro del pasado, pluscuamperfecto, imperfecto narrativo · Referentes culturales, el realismo mágico (consolidación)',mcer:'Análisis y crítica de textos creativos · Mediación',
pre:['¿Qué sabes del realismo mágico?','¿Recuerdas un objeto que descubriste de niño y que te pareció mágico?'],verse:false,
tx:`Esta es una guía, no el texto de García Márquez: la novela está protegida por derechos de autor. Lee el primer capítulo en tu edición o en una biblioteca y vuelve aquí para trabajar.

La primera frase de la novela es una de las más famosas de la literatura en español. En ella el narrador hace un salto doble en el tiempo: se sitúa en un futuro en el que un coronel, frente a un {pelotón de fusilamiento|grupo de soldados que van a ejecutar a alguien}, recordará una tarde lejana de su infancia en la que su padre le enseñó, por primera vez, un bloque de hielo.

Después la novela vuelve a los orígenes de Macondo, una aldea junto a un río de aguas transparentes, en un tiempo tan antiguo que había objetos que nadie había nombrado todavía. Cada año llegan unos gitanos con inventos extraordinarios (un imán, una lupa) que fascinan a José Arcadio Buendía, el fundador del pueblo.

Al leer, fíjate en los tiempos verbales. Para anunciar lo que pasaría después, García Márquez no usa el condicional, sino una forma más literaria con el mismo valor, la perífrasis haber de + infinitivo en imperfecto. El imperfecto describe el mundo de Macondo y el indefinido cuenta los hechos. Fíjate también en cómo lo extraordinario se cuenta con total naturalidad: es el {realismo mágico|forma de narrar que presenta lo maravilloso como algo normal}.`,
ctx:'Cien años de soledad (1967) cuenta la historia de siete generaciones de la familia Buendía en Macondo, un pueblo imaginario del Caribe colombiano. Es la gran novela del Boom latinoamericano y una de las más traducidas del siglo XX.',
gt:'Recordaría: el futuro que se cuenta desde atrás',gx:'Para anunciar desde el pasado algo que ocurrirá después, el español usa el condicional: el coronel recordaría aquella tarde. Es el futuro del pasado. En la primera frase de la novela, el autor usa con ese mismo valor una perífrasis más literaria, haber de + infinitivo en imperfecto. El imperfecto describe el mundo (el pueblo era pequeño, todo era nuevo) y el indefinido cuenta los hechos (su padre le enseñó el hielo).',
ej:[
 {t:'choice',tit:'¿Has entendido la guía?',hint:'Relee la guía y, si puedes, el primer capítulo.',items:[
  {q:'La novela empieza con un salto hacia el futuro.',o:VF,c:0,fb:'Verdadero: anuncia lo que el coronel recordará muchos años después.'},
  {q:'Los gitanos llevan a Macondo inventos que fascinan a José Arcadio Buendía.',o:VF,c:0,fb:'Verdadero: el imán, la lupa...'},
  {q:'En el realismo mágico, lo extraordinario sorprende mucho a los personajes.',o:VF,c:1,fb:'Falso: se cuenta con naturalidad.'}]},
 {t:'choice',tit:'El futuro del pasado',hint:'Desde un momento pasado, lo posterior va en condicional.',items:[
  {q:'Aquel día no sabía que años después ___ coronel. (ser)',o:['sería','será','fue'],c:0,fb:'Futuro visto desde el pasado: condicional.'},
  {q:'Me dijo que ___ al día siguiente. (volver)',o:['volvería','volverá','vuelve'],c:0,fb:'Estilo indirecto: futuro → condicional.'},
  {q:'Muchos años después ___ aquella tarde. (recordar, él)',o:['recordaría','recordaba','recordará'],c:0,fb:'Anticipación narrativa: condicional.'}]},
 {t:'gap',tit:'Los tiempos de Macondo',hint:'Describir: imperfecto. Contar un hecho: indefinido. Antes de otro pasado: pluscuamperfecto.',items:[
  {q:'Macondo ___ una aldea pequeña. (ser)',a:['era'],fb:'Descripción: imperfecto.'},
  {q:'Un día su padre le ___ el hielo. (enseñar)',a:['enseñó'],fb:'Hecho: indefinido.'},
  {q:'Nunca ___ nada parecido. (ver, él, antes)',a:['había visto'],fb:'Anterior a otro pasado: pluscuamperfecto.'},
  {q:'En Macondo todo ___ nuevo. (ser)',a:['era'],fb:'Descripción del mundo: imperfecto.'}]},
 {t:'sort',tit:'¿Real o mágico?',hint:'En Macondo los dos planos conviven.',cats:['Realidad histórica','Elemento maravilloso'],items:[{q:'las guerras civiles',c:0},{q:'una lluvia que dura años',c:1},{q:'la compañía bananera',c:0},{q:'un personaje que sube al cielo',c:1}],fb:'El realismo mágico mezcla la historia de Colombia con lo extraordinario contado como normal.'},
 {t:'choice',tit:'Mediación: explica la novela',hint:'Elige la explicación más precisa para un compañero.',items:[
  {q:'¿Qué es Macondo?',o:['un pueblo imaginario del Caribe colombiano','una ciudad real de México','el nombre de un coronel'],c:0,fb:'García Márquez se inspiró en su pueblo, Aracataca.'},
  {q:'¿Por qué es famosa la primera frase?',o:['porque condensa tiempo, memoria y destino en pocas líneas','porque es muy corta','porque está en verso'],c:0,fb:'Une futuro, recuerdo y pasado lejano.'},
  {q:'El Boom latinoamericano fue...',o:['la difusión internacional de la novela hispanoamericana en los años sesenta','una guerra','un movimiento de pintura'],c:0,fb:'Con García Márquez, Cortázar, Vargas Llosa, Fuentes...'}]}],
task:'Escribe el comienzo de una historia sobre tu familia que empiece con un salto en el tiempo: «Muchos años después, ...» + condicional, y vuelva a una tarde de tu infancia contada con imperfecto e indefinido.',
cando:['Puedo explicar el uso del condicional como futuro del pasado.','Puedo reconocer rasgos del realismo mágico.','Puedo leer una novela protegida en una edición legal y comentarla.'],
links:[{k:'Libro',t:'Cien años de soledad en tu biblioteca',u:'https://www.google.com/search?q=Cien+a%C3%B1os+de+soledad+biblioteca'},{k:'Vídeo',t:'García Márquez habla de Macondo',u:yt('García Márquez entrevista Macondo')}]}
);

const UY={teresa:1577,burlador:1630,anacaro:1640,pinar:1511};U.forEach(u=>{u.y=UY[u.id]||parseInt(u.anio,10)});
U.sort((a,b)=>(['A2','B1','B2','C1'].indexOf(a.lv)-['A2','B1','B2','C1'].indexOf(b.lv))||(a.y-b.y));
