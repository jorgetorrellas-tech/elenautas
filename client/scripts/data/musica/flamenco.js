/* ELEnautas · Flamenco: historia, palos, compases, coplas y tareas */
/* ===== v15 · Flamenco: historia, palos, compás que suena, figuras, coplas propias, juegos y tareas ===== */
const FLHERO='<svg viewBox="0 0 900 240" class="flhero" aria-hidden="true" focusable="false"><defs><pattern id="fllun" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="4" fill="#a8243a"/><circle cx="21" cy="21" r="4" fill="#a8243a"/></pattern><pattern id="flbl" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.4" fill="#fff"/><circle cx="11" cy="11" r="2.4" fill="#fff"/></pattern><radialGradient id="flspot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></radialGradient></defs>'
 +'<rect width="900" height="192" fill="#8e1a2b"/><rect width="900" height="192" fill="url(#fllun)"/>'
 +Array.from({length:29},(_,i)=>'<path d="M'+(i*32)+' 0q16 28 32 0" fill="#f4b400"/><path d="M'+(i*32+16)+' 14v14M'+(i*32+10)+' 12v10M'+(i*32+22)+' 12v10" stroke="#f4b400" stroke-width="1.5"/>').join('')
 +'<rect y="190" width="900" height="50" fill="#a0632f"/>'+[205,220,234].map(y=>'<path d="M0 '+y+'H900" stroke="#8a5226" stroke-width="1.5"/>').join('')
 +'<ellipse cx="640" cy="205" rx="170" ry="30" fill="url(#flspot)"/><g transform="translate(140 0)">'
 /* sillas */
 +[118,238].map(x=>'<path d="M'+(x-18)+' 158h40v6h-40zM'+(x-16)+' 164v34M'+(x+20)+' 164v34M'+(x-18)+' 100v64" stroke="#5a3a1a" stroke-width="5" fill="#5a3a1a"/>').join('')
 /* guitarrista */
 +'<circle cx="118" cy="84" r="14" fill="#2a2340"/><path d="M104 100h28l6 58h-40z" fill="#2a2340"/><path d="M100 150h62v14h-62zM150 164h12v34h-12z" fill="#2a2340"/><path d="M150 132L210 100" stroke="#3a2410" stroke-width="6" stroke-linecap="round"/><path d="M206 98l12-6" stroke="#2a2340" stroke-width="7" stroke-linecap="round"/><ellipse cx="140" cy="142" rx="24" ry="17" transform="rotate(-24 140 142)" fill="#c47a2c"/><ellipse cx="124" cy="150" rx="16" ry="13" transform="rotate(-24 124 150)" fill="#c47a2c"/><circle cx="141" cy="140" r="5" fill="#2a1a0a"/><path d="M110 112L132 140M128 108L176 118" stroke="#2a2340" stroke-width="6" stroke-linecap="round"/>'
 /* cantaor con la mano alzada */
 +'<circle cx="238" cy="84" r="14" fill="#2a2340"/><path d="M224 100h28l6 58h-40z" fill="#2a2340"/><path d="M220 150h62v14h-62zM270 164h12v34h-12z" fill="#2a2340"/><path d="M250 106L266 74" stroke="#2a2340" stroke-width="7" stroke-linecap="round"/><circle cx="268" cy="68" r="7" fill="#2a2340"/><path d="M228 110L244 140" stroke="#2a2340" stroke-width="7" stroke-linecap="round"/>'
 /* bailaora con bata de cola */
 +'</g><g transform="translate(170 0)">'+'<path d="M442 118C430 150 420 176 404 198L566 202C548 194 506 182 474 150C466 140 461 128 458 118Z" fill="#c8102e"/><path d="M442 118C430 150 420 176 404 198L566 202C548 194 506 182 474 150C466 140 461 128 458 118Z" fill="url(#flbl)" opacity=".85"/>'
 +'<path d="M412 188q12-8 24 0t24 0t24 0t24 0t24 0t24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".9"/><path d="M424 168q10-7 20 0t20 0t20 0t20 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>'
 +'<path d="M438 80h24l-4 38h-16z" fill="#c8102e"/><path d="M438 80h24l-4 38h-16z" fill="url(#flbl)" opacity=".85"/>'
 +'<path d="M441 86C426 66 420 48 432 26M459 86C476 66 486 48 472 26" stroke="#2a2340" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="433" cy="23" r="5" fill="#2a2340"/><circle cx="471" cy="23" r="5" fill="#2a2340"/>'
 +'<rect x="445" y="68" width="10" height="14" fill="#2a2340"/><circle cx="450" cy="60" r="13" fill="#2a2340"/><circle cx="439" cy="56" r="8" fill="#2a2340"/><circle cx="460" cy="49" r="6" fill="#e4002b"/><circle cx="460" cy="49" r="2.4" fill="#ffd200"/>'
 /* notas */
 +'</g>'+[[440,60],[470,40],[500,70],[780,60],[810,35],[120,50],[90,80]].map(([x,y])=>'<g fill="#ffd200"><ellipse cx="'+x+'" cy="'+(y+16)+'" rx="7" ry="5" transform="rotate(-20 '+x+' '+(y+16)+')"/><rect x="'+(x+5)+'" y="'+(y-6)+'" width="2.4" height="22"/></g>').join('')+'</svg>';

/* Cante, toque, baile y jaleo */
const FLQ=[['🎤','El cante','La voz. Quien canta es el cantaor o la cantaora. Cada estrofa se llama copla o letra y cada verso cantado, tercio.'],
 ['🎸','El toque','La guitarra flamenca. Quien toca es el tocaor o la tocaora. Acompaña al cante y al baile y tiene sus propios pasajes, las falsetas.'],
 ['💃','El baile','El cuerpo. Quien baila es el bailaor o la bailaora: braceo, zapateado, vueltas y remates que dialogan con el cante y la guitarra.'],
 ['👏','El jaleo y las palmas','La comunidad que acompaña: palmas sordas y claras, pitos (chasquidos de dedos), el cajón y los gritos de ánimo como «¡olé!» o «¡agua!».']];

/* Historia en ocho momentos */
const FLH=[
 ['Siglos XV–XVIII','Las raíces','En la Baja Andalucía se mezclan músicas populares andaluzas, ecos de la herencia andalusí y judía, romances castellanos y el arte del pueblo gitano, documentado en la península desde el siglo XV. De ese encuentro nacerá el flamenco.'],
 ['Hacia 1850','Aparece el nombre','A mediados del siglo XIX la palabra flamenco empieza a usarse para este arte. Su origen sigue discutiéndose: hay quien lo relaciona con la jerga de la época y hay otras hipótesis.'],
 ['1860–1910','Los cafés cantantes','El flamenco se profesionaliza en los cafés cantantes. En Sevilla, el cantaor Silverio Franconetti abre su café en la calle Rosario, por donde pasan las grandes figuras, como Antonio Chacón. Es la llamada Edad de Oro.'],
 ['1922','El Concurso de Cante Jondo','Los días 13 y 14 de junio, en la Plaza de los Aljibes de la Alhambra, Manuel de Falla y Federico García Lorca organizan un concurso para proteger el cante más antiguo, el cante jondo.'],
 ['1920–1955','La ópera flamenca','Espectáculos en teatros y plazas de toros llenan de público el flamenco. Triunfan los fandangos y los cantes de ida y vuelta. Brillan voces como La Niña de los Peines y bailaoras como Carmen Amaya, que lo llevó por todo el mundo.'],
 ['1954–1965','La revalorización','Se graba la Antología del cante flamenco (1954), nacen el Concurso Nacional de Córdoba (1956), la Cátedra de Flamencología de Jerez (1958) y el Festival del Cante de las Minas de La Unión (1961). Se multiplican los tablaos y las peñas.'],
 ['1970–1990','La renovación','Paco de Lucía y Camarón de la Isla cambian el flamenco para siempre. En 1977 Paco conoce el cajón en Lima y su percusionista Rubem Dantas lo adapta al compás. En 1979 sale La leyenda del tiempo, con poemas de Lorca.'],
 ['1990–hoy','Patrimonio y nuevas voces','El 16 de noviembre de 2010 la UNESCO inscribe el flamenco en la Lista Representativa del Patrimonio Cultural Inmaterial de la Humanidad. Hoy conviven el cante clásico, las bienales y festivales y las fusiones con el jazz, el pop o la electrónica.']];

/* Compases: n pasos, sub pasos por pulso, st número de inicio en el reloj, tr pistas, hit golpes que puntúan */
const FLCMP={
 sole:{t:'Soleá',n:12,sub:1,st:1,bpm:100,tr:{pc:'..x..x.x.x.x',ps:'oo.oo.o.o.o.',cj:'..x..x.x.x.x'},hit:[2,5,7,9,11],cu:'Doce tiempos con acentos en el 3, el 6, el 8, el 10 y el 12.'},
 aleg:{t:'Alegrías',n:12,sub:1,st:1,bpm:165,tr:{pc:'..x..x.x.x.x',ps:'oo.oo.o.o.o.'},hit:[2,5,7,9,11],cu:'Doce tiempos, los mismos acentos que la soleá, pero más rápido y en tono mayor.'},
 bule:{t:'Bulerías',n:12,sub:1,st:12,bpm:220,tr:{pc:'x..x..x.x.x.',ps:'.oo.oo.o.o.o',cj:'x..x..x.x.x.'},hit:[0,3,6,8,10],cu:'Se empieza a contar en el 12: doce, uno, dos, TRES… Acentos en el 12, 3, 6, 8 y 10. Rápido y festero.'},
 segu:{t:'Seguiriya',n:12,sub:1,st:1,bpm:190,tr:{pc:'x.x.x..x..x.',ps:'.o.o.oo.oo.o',cj:'x.x.x..x..x.'},hit:[0,2,4,7,10],cu:'Cinco golpes desiguales, corto-corto-largo-largo-corto. En doce: acentos en el 1, 3, 5, 8 y 11.'},
 guaj:{t:'Guajira',n:12,sub:1,st:12,bpm:130,tr:{pc:'x..x..x.x.x.',ps:'.oo.oo.o.o.o'},hit:[0,3,6,8,10],cu:'Doce tiempos que alternan 6/8 y 3/4. Acentos en el 12, 3, 6, 8 y 10.'},
 tang:{t:'Tangos',n:4,sub:1,st:1,bpm:112,tr:{pc:'.xxx',ps:'o...',cj:'x.x.'},hit:[1,2,3],cu:'Cuatro tiempos. La palma suele callar en el primero: (uno) dos, tres, cuatro.'},
 tien:{t:'Tientos',n:4,sub:1,st:1,bpm:70,tr:{pc:'.xxx',ps:'o...',cj:'x...'},hit:[1,2,3],cu:'Cuatro tiempos, como los tangos, pero lentos y solemnes.'},
 rumb:{t:'Rumba',n:8,sub:2,st:1,bpm:115,tr:{pc:'x..x..x.',ps:'.oo.oo.o',cj:'x...x...'},hit:[0,3,6],cu:'Cuatro tiempos con el ritmo tres-tres-dos: uno… y… DOS… y… TRES… y.'},
 fand:{t:'Fandangos de Huelva',n:3,sub:1,st:1,bpm:165,tr:{pc:'x..',ps:'.oo'},hit:[0],cu:'Ternario: se cuenta de tres en tres, con acento en el uno.'},
 sevi:{t:'Sevillanas',n:3,sub:1,st:1,bpm:185,tr:{pc:'x..',ps:'.oo',ct:'x..'},hit:[0],cu:'Ternario y rápido: un, dos, tres; un, dos, tres. Cuatro sevillanas forman un baile completo.'}};

/* Los palos */
const FLP=[
 {id:'sole',t:'Soleá',fam:'sol',c:'sole',lv:'B1',car:'Grave y solemne; la llaman «la madre del cante».',ori:'Triana, Alcalá de Guadaíra, Utrera, Jerez.',met:'Coplas de tres o cuatro versos octosílabos.',tip:'Su nombre viene de «soledad».',q:'soleá cante flamenco'},
 {id:'aleg',t:'Alegrías',fam:'sol',c:'aleg',lv:'A2',car:'Luminosa y festiva, en tono mayor.',ori:'Cádiz.',met:'Coplas de cuatro versos octosílabos.',tip:'Muchas empiezan con el canturreo «tiriti tran tran tran», sin palabras.',q:'alegrías de Cádiz flamenco'},
 {id:'bule',t:'Bulerías',fam:'sol',c:'bule',lv:'A2',car:'Rápida, juguetona, perfecta para cerrar una fiesta.',ori:'Jerez de la Frontera, Utrera, Lebrija.',met:'Coplas breves y muy variadas.',tip:'Cada artista sale al centro a improvisar su «patá por bulerías».',q:'bulerías de Jerez flamenco'},
 {id:'segu',t:'Seguiriya',fam:'seg',c:'segu',lv:'B2',car:'Trágica y profunda: el cante jondo por excelencia.',ori:'Jerez, Triana, Cádiz y los Puertos.',met:'Seguidilla gitana: versos de 6, 6, 11 y 6 sílabas.',tip:'También se escribe siguiriya.',q:'seguiriya cante jondo'},
 {id:'tang',t:'Tangos',fam:'tan',c:'tang',lv:'A2',car:'Alegres y bailables, con mucho swing.',ori:'Triana, Cádiz, Málaga, Granada, Extremadura.',met:'Coplas de tres o cuatro versos.',tip:'No son tangos argentinos: comparten nombre e intercambios, pero cada uno tiene su historia.',q:'tangos flamencos de Triana'},
 {id:'tien',t:'Tientos',fam:'tan',c:'tien',lv:'B1',car:'Majestuosos y lentos, como un tango pensativo.',ori:'Cádiz y Sevilla.',met:'Coplas de tres o cuatro versos.',tip:'A menudo terminan acelerando en tangos.',q:'tientos flamenco cante'},
 {id:'farr',t:'Farruca',fam:'tan',c:'tien',lv:'B1',car:'Seria y elegante; muy ligada al baile masculino.',ori:'Canto de origen gallego y asturiano aflamencado.',met:'Coplas de cuatro versos.',tip:'Su nombre alude a los gallegos y asturianos, a quienes en Andalucía se llamaba «farrucos».',q:'farruca baile flamenco'},
 {id:'fand',t:'Fandangos de Huelva',fam:'fan',c:'fand',lv:'A2',car:'Populares, alegres, para bailar y cantar en romería.',ori:'Huelva: Alosno, Almonaster, Encinasola…',met:'Coplas de cuatro o cinco versos octosílabos que se cantan en seis tercios.',tip:'Cada pueblo de Huelva tiene su propio fandango.',q:'fandangos de Huelva'},
 {id:'mala',t:'Malagueña',fam:'fan',c:'',lv:'B2',car:'Lírica y de lucimiento vocal, sin compás fijo.',ori:'Málaga.',met:'Cuatro o cinco versos octosílabos.',tip:'Antonio Chacón creó algunas de las malagueñas más famosas.',q:'malagueña cante flamenco'},
 {id:'mine',t:'Cantes mineros',fam:'fan',c:'',lv:'B2',car:'Tarantas, mineras y cartageneras: el cante de las minas de Levante.',ori:'Almería, Murcia (La Unión, Cartagena) y Jaén (Linares, La Carolina).',met:'Cuatro o cinco versos octosílabos.',tip:'En La Unión se celebra desde 1961 el Festival del Cante de las Minas, cuyo gran premio es la Lámpara Minera.',q:'taranta cante minero'},
 {id:'mart',t:'Martinete y toná',fam:'ton',c:'',lv:'B2',car:'A palo seco, sin guitarra: el cante más desnudo.',ori:'Las fraguas y los barrios gitanos de la Baja Andalucía.',met:'Cuatro versos octosílabos.',tip:'En el martinete a veces suena un martillo sobre el yunque.',q:'martinete cante a palo seco'},
 {id:'saet',t:'Saeta',fam:'ton',c:'',lv:'B1',car:'Oración cantada al paso de las procesiones de Semana Santa.',ori:'Toda Andalucía, sobre todo Sevilla, Málaga y Jerez.',met:'Cuatro o cinco versos octosílabos.',tip:'Se canta desde un balcón, y la procesión se detiene para escucharla.',q:'saeta Semana Santa Sevilla'},
 {id:'guaj',t:'Guajira',fam:'ida',c:'guaj',lv:'B1',car:'Elegante y dulce; evoca el campo cubano.',ori:'Cante de ida y vuelta, nacido del intercambio con Cuba.',met:'Décimas o estrofas de versos octosílabos.',tip:'En el baile de la guajira la bailaora suele usar abanico.',q:'guajira flamenca'},
 {id:'rumb',t:'Rumba flamenca',fam:'ida',c:'rumb',lv:'A2',car:'Bailable y abierta a la fusión.',ori:'Ida y vuelta con Cuba; con fuerza propia en la rumba catalana.',met:'Estrofas libres.',tip:'«Entre dos aguas» (1973), de Paco de Lucía, es una rumba.',q:'rumba flamenca guitarra'},
 {id:'sevi',t:'Sevillanas',fam:'fol',c:'sevi',lv:'A1',car:'El baile popular de la Feria de Abril y del Rocío.',ori:'Sevilla, a partir de las antiguas seguidillas.',met:'Seguidilla: versos de 7, 5, 7 y 5 sílabas, más un estribillo de 5, 7 y 5.',tip:'Se bailan en pareja y cada sevillana tiene tres partes que se repiten.',q:'sevillanas Feria de Abril'},
 {id:'pete',t:'Petenera',fam:'fol',c:'guaj',lv:'B2',car:'Melancólica, con fama de traer mala suerte.',ori:'Su origen se discute; quizá Paterna de Rivera, en Cádiz.',met:'Cuatro versos octosílabos con repeticiones.',tip:'Por superstición, algunos artistas se negaban a cantarla.',q:'petenera flamenco'}];
const FLPM=Object.fromEntries(FLP.map(p=>[p.id,p]));
const FLFAM=[['ton','Tonás','A palo seco, sin guitarra.','#5a4fcf'],['sol','Soleares y su familia','Doce tiempos con acentos en el 3, 6, 8, 10 y 12.','#c8102e'],['seg','Seguiriyas','Cinco golpes desiguales: el cante más trágico.','#2a2340'],['tan','Tangos y su familia','Cuatro tiempos.','#0f8a4c'],['fan','Fandangos y cantes de Levante','Del fandango ternario a los cantes libres.','#d4430b'],['ida','Cantes de ida y vuelta','Nacidos del viaje entre Andalucía y América.','#0083b0'],['fol','Cantes populares aflamencados','Del folclore a la fiesta flamenca.','#a86f00']];

/* Figuras para escuchar */
const FLFIG=[['Cante',[['Antonio Chacón','renovador del cante a comienzos del siglo XX'],['La Niña de los Peines','una de las grandes voces de la historia'],['Manolo Caracol','premiado de niño en el Concurso de 1922'],['Antonio Mairena','estudioso y defensor del cante clásico'],['Fernanda y Bernarda de Utrera','dos hermanas, maestras de la soleá y la bulería'],['Camarón de la Isla','la voz que revolucionó el cante'],['Enrique Morente','puente entre tradición y vanguardia'],['Carmen Linares','referente del cante femenino'],['Estrella Morente','voz de la nueva generación'],['Rocío Márquez','investiga y renueva el cante']]],
 ['Toque',[['Ramón Montoya','padre de la guitarra de concierto'],['Sabicas','virtuoso que triunfó en América'],['Paco de Lucía','el gran revolucionario de la guitarra'],['Manolo Sanlúcar','compositor y maestro'],['Tomatito','guitarrista de Camarón'],['Vicente Amigo','lirismo y técnica']]],
 ['Baile',[['Carmen Amaya','la fuerza del zapateado'],['Antonio Gades','baile teatral y cine'],['Cristina Hoyos','compañera de Gades y gran bailaora'],['Mario Maya','baile dramático y comprometido'],['Sara Baras','espectáculos de gran formato'],['Israel Galván','vanguardia del baile']]]];

/* Coplas originales de ELEnautas para contar sílabas */
const FLCO=[{p:'sole',t:'Copla de soleá (8 · 8 · 8)',l:['Por la calle de la pena','camina mi corazón','sin farol y sin candela.'],n:[8,8,8],ex:'«Corazón» es palabra aguda: tiene siete sílabas y se cuenta una más.'},
 {p:'segu',t:'Copla de seguiriya (6 · 6 · 11 · 6)',l:['Llorando de noche','se me fue la luna','y en el pozo negro de mi amargura','no la encuentro nunca.'],n:[6,6,11,6],ex:'En «y en» y en «mi amargura» hay sinalefa: dos vocales de palabras distintas se unen en una sílaba.'},
 {p:'sevi',t:'Copla de sevillanas (7 · 5 · 7 · 5 / 5 · 7 · 5)',l:['Por el puente de Triana','pasa la feria','con volantes y flores','canta una abuela.','Ay, qué alegría,','cuando suenan las palmas','de noche y día.'],n:[7,5,7,5,5,7,5],ex:'Los tres últimos versos son el estribillo de la sevillana.'}];

/* Vocabulario flamenco */
const FLV=[['el cante','la parte cantada del flamenco'],['el toque','la guitarra flamenca'],['el compás','el ciclo rítmico de cada palo'],['el palo','cada estilo o forma del flamenco'],['el jaleo','gritos y palmas que animan a los artistas'],['¡olé!','grito de admiración'],['el duende','la emoción misteriosa que transmite el artista'],['el quejío','el lamento de la voz que canta'],['la falseta','un pasaje melódico de la guitarra'],['el rasgueado','golpe de varios dedos sobre las cuerdas'],['el zapateado','ritmo hecho con los pies'],['el braceo','el movimiento de los brazos en el baile'],['la bata de cola','vestido de baile con una larga cola de volantes'],['el mantón','pañuelo grande de seda bordada'],['las castañuelas','dos piezas de madera que se hacen sonar con los dedos'],['las palmas sordas','palmas suaves, con las manos huecas'],['las palmas claras','palmas fuertes y brillantes'],['los pitos','chasquidos de los dedos'],['el cajón','caja de madera peruana que se toca como un tambor'],['a palo seco','cantar sin guitarra'],['el cante jondo','el cante más profundo y antiguo'],['el tablao','local donde se ve flamenco en directo'],['la peña flamenca','asociación de aficionados'],['el tercio','cada verso cantado de una copla']];

/* Tareas de A1 a C2 */
const FLT=[['A1','Los instrumentos','Mira el dibujo del tablao y nombra lo que ves: la guitarra, la silla, el vestido, la flor. Después da palmas con las sevillanas: un, dos, tres.'],
 ['A1','Colores y ropa','Describe a la bailaora: el vestido es rojo con lunares blancos, lleva una flor en el pelo…'],
 ['A2','Un día de feria','Cuenta en pasado qué hiciste en una feria o una fiesta de tu ciudad: fui, bailé, comí, vi…'],
 ['A2','Mi palo favorito','Escucha tres palos (alegrías, tangos y sevillanas) y di cuál te gusta más y por qué.'],
 ['B1','Jondo o festero','Explica a un compañero la diferencia entre el cante jondo y el cante festero con ejemplos de palos.'],
 ['B1','Escribe una copla','Escribe una copla de soleá: tres versos de ocho sílabas sobre un sentimiento. Léela con la clase.'],
 ['B2','¿Pureza o fusión?','Debate en grupos: ¿deben los artistas jóvenes mezclar el flamenco con el pop, el jazz o la electrónica? Usa «a mi juicio», «sin embargo», «por un lado… por otro…».'],
 ['B2','Ruta flamenca','Diseña una ruta de cinco días por el flamenco del sur de España (Jerez, Cádiz, Sevilla, Granada, La Unión): qué ver y qué escuchar en cada sitio.'],
 ['C1','El duende de Lorca','Lee la conferencia «Juego y teoría del duende» (1933) de Federico García Lorca y explica con tus palabras qué entiende por duende. ¿Existe algo parecido en tu cultura?'],
 ['C2','Patrimonio y mercado','Escribe un ensayo de 500 palabras: ¿qué gana y qué arriesga el flamenco al ser patrimonio de la humanidad y producto turístico al mismo tiempo?']];

/* Ejercicios */
const FLEX={
 quiz:{t:'choice',tit:'¿Qué palo es?',hint:'Repasa las tarjetas de los palos.',items:[
  {q:'Se canta sin guitarra, a veces con el sonido de un martillo sobre el yunque.',o:['El martinete','Las alegrías','La rumba'],c:0,fb:'El martinete se canta a palo seco.'},
  {q:'Es de Cádiz, alegre y en tono mayor.',o:['Las alegrías','La seguiriya','La saeta'],c:0,fb:'Las alegrías son la gran cantiña de Cádiz.'},
  {q:'Su estrofa tiene versos de 6, 6, 11 y 6 sílabas.',o:['La seguiriya','Las sevillanas','El fandango'],c:0,fb:'Es la seguidilla gitana.'},
  {q:'Se canta desde un balcón al paso de una procesión.',o:['La saeta','La guajira','La bulería'],c:0,fb:'La saeta es una oración cantada.'},
  {q:'Es un cante de ida y vuelta y su bailaora usa abanico.',o:['La guajira','El martinete','La soleá'],c:0,fb:'La guajira nació del intercambio con Cuba.'},
  {q:'Se baila en la Feria de Abril en pareja.',o:['Las sevillanas','La seguiriya','La taranta'],c:0,fb:'Cuatro sevillanas forman un baile completo.'}]},
 sort:{t:'sort',tit:'Clasifica los palos por su compás',hint:'Escucha el compás en el reloj.',cats:['Doce tiempos','Cuatro tiempos','Tres tiempos','Sin compás fijo'],items:[{q:'Soleá',c:0},{q:'Bulerías',c:0},{q:'Tangos',c:1},{q:'Tientos',c:1},{q:'Sevillanas',c:2},{q:'Fandangos de Huelva',c:2},{q:'Malagueña',c:3},{q:'Saeta',c:3}]},
 order:{t:'order',tit:'Ordena la historia del flamenco',lines:['El pueblo gitano llega a la península (siglo XV)','Los cafés cantantes profesionalizan el flamenco','Falla y Lorca organizan el Concurso de Cante Jondo','Se graba la Antología del cante flamenco','Paco de Lucía conoce el cajón en Lima','La UNESCO declara el flamenco patrimonio de la humanidad']},
 gap:{t:'gap',tit:'Completa con el vocabulario',hint:'Mira la lista de vocabulario.',items:[{q:'Cantar sin guitarra es cantar a palo ___.',a:['seco']},{q:'La parte cantada del flamenco se llama el ___.',a:['cante']},{q:'El ritmo que hacen los pies es el ___.',a:['zapateado']},{q:'El local donde se ve flamenco en directo es un ___.',a:['tablao']},{q:'El instrumento de madera que llegó desde Perú es el ___.',a:['cajón','cajon']},{q:'La emoción misteriosa del artista, según Lorca, es el ___.',a:['duende']}]}};
