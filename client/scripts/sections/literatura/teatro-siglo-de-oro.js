/* ELEnautas · Teatro del Siglo de Oro */
/* ===== Teatro del Siglo de Oro ===== */
const TEA={units:['fuenteovejuna','violante','burlador','calderon','anacaro'],
 cards:[
  ['El corral de comedias','Patios entre casas convertidos en teatros: el público popular de pie en el patio, las mujeres en la cazuela, los nobles en los aposentos. Las funciones eran por la tarde, con luz natural. En Almagro se conserva uno del siglo XVII.'],
  ['La comedia nueva','Lope de Vega fijó el modelo en su Arte nuevo de hacer comedias (1609): tres actos o jornadas, mezcla de lo trágico y lo cómico, libertad con las unidades de tiempo y lugar y un verso distinto para cada situación.'],
  ['Los personajes tipo','El galán y la dama, enamorados; el gracioso, criado cómico y sensato; la criada, confidente; el barba, padre o viejo que vigila el honor; el poderoso, rey o noble que resuelve o abusa.'],
  ['Los grandes temas','El honor y la honra, el amor y los celos, el poder justo o tiránico, la libertad y el destino, la religión. El público conocía las reglas del juego y disfrutaba de las variaciones.'],
  ['La polimetría','Cada estrofa tiene su función: redondillas para el diálogo amoroso, romances para los relatos largos, décimas para las quejas, sonetos para los momentos de espera o reflexión.'],
  ['Las dramaturgas','Escribir comedias era un oficio casi siempre masculino, pero hubo autoras como Ana Caro de Mallén, María de Zayas (La traición en la amistad) o sor Marcela de San Félix, hija de Lope, que escribió teatro para su convento.']],
 arte:`Las décimas son buenas para quejas;
el soneto está bien en los que aguardan;
las relaciones piden los romances,
aunque en octavas lucen por extremo;
son los tercetos para cosas graves,
y para las de amor, las redondillas.`,
 ej:[
  {t:'choice',tit:'Los personajes tipo',hint:'Piensa en el papel de cada uno en la acción.',items:[
   {q:'Criado cómico, cobarde y sensato, que comenta la acción con humor.',o:['el gracioso','el galán','el barba'],c:0,fb:'Como Catalinón en El burlador o Ribete en Valor, agravio y mujer.'},
   {q:'Joven noble y enamorado, valiente y celoso de su honor.',o:['el galán','el gracioso','el poderoso'],c:0,fb:'Don Juan es un galán convertido en burlador.'},
   {q:'Padre o anciano que vigila el honor de la familia.',o:['el barba','la criada','el galán'],c:0,fb:'Se llama así porque el actor llevaba barba postiza.'},
   {q:'Rey o noble que restablece la justicia al final.',o:['el poderoso','el gracioso','la dama'],c:0,fb:'En Fuenteovejuna son los Reyes Católicos.'}]},
  {t:'choice',tit:'El verso en escena (Arte nuevo, 1609)',hint:'Relee los versos de Lope.',items:[
   {q:'Según Lope, las décimas son buenas para...',o:['las quejas','los relatos','el amor'],c:0,fb:'«Las décimas son buenas para quejas».'},
   {q:'Para contar una historia larga (una relación) se usa...',o:['el romance','el soneto','la décima'],c:0,fb:'«Las relaciones piden los romances».'},
   {q:'Las redondillas sirven para...',o:['las cosas de amor','las cosas graves','las quejas'],c:0,fb:'«Y para las de amor, las redondillas».'},
   {q:'Según Lope, el soneto es adecuado para...',o:['los personajes que esperan','las batallas','las comedias de santos'],c:0,fb:'«El soneto está bien en los que aguardan».'}]},
  {t:'choice',tit:'¿Verdadero o falso?',hint:'Recuerda las tarjetas de esta sección.',items:[
   {q:'Las funciones de los corrales eran por la noche, con velas.',o:VF,c:1,fb:'Falso: por la tarde, con luz natural.'},
   {q:'La comedia nueva mezcla lo trágico y lo cómico.',o:VF,c:0,fb:'Verdadero: es una de sus grandes novedades.'},
   {q:'Las comedias tenían cinco actos, como las tragedias clásicas.',o:VF,c:1,fb:'Falso: tres actos o jornadas.'},
   {q:'En el siglo XVII hubo mujeres que escribieron comedias.',o:VF,c:0,fb:'Verdadero: Ana Caro, María de Zayas, sor Marcela de San Félix...'}]},
  {t:'sort',tit:'Recursos del teatro',hint:'¿Es un recurso del texto o de la escena?',cats:['Texto dramático','Puesta en escena'],items:[{q:'el aparte',c:0},{q:'la cazuela',c:1},{q:'la acotación',c:0},{q:'los aposentos',c:1},{q:'el monólogo',c:0},{q:'la tramoya',c:1}],fb:'El aparte, la acotación y el monólogo están en el texto; la cazuela, los aposentos y la tramoya (la maquinaria) pertenecen al espacio del corral.'},
  {t:'order',tit:'Ordena los versos del Arte nuevo',lines:['Las décimas son buenas para quejas;','el soneto está bien en los que aguardan;','las relaciones piden los romances,','y para las de amor, las redondillas.'],fb:'Lope enseña su poética en verso: cada estrofa, una función dramática.'}]};
const renderTeatro=()=>{
 $('#tcards').innerHTML=TEA.cards.map((c,i)=>'<article class="tcard" style="--c:'+['#e4002b','#00a3c4','#ff3d8b','#ff7a00','#14a85f','#9b3fd1'][i]+'"><h3>'+c[0]+'</h3><p>'+c[1]+'</p></article>').join('');
 $('#tarte').innerHTML=body(TEA.arte,true);
 $('#tunits').innerHTML=TEA.units.filter(id=>UM[id]).map(id=>{const u=UM[id];return '<a class="ucard" href="#u-'+u.id+'" style="--lc:'+LV[u.lv].c+'">'+por(AU[u.au])+'<span class="ug">'+u.gen+' · '+u.anio+'</span><span class="ut">'+u.spine+'</span><span>'+u.autor+'</span><span class="us">'+u.lv+' · '+LV[u.lv].n+'</span></a>'}).join('');
 $('#tej').innerHTML=TEA.ej.map((e,n)=>exHTML('tea-'+n,e,n+1,{})).join('');
 renderT20();
};
