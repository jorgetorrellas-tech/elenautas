/* ELEnautas · Ocho personajes nuevos */
/* ===== v20 · Ocho personajes nuevos (diseño original): Cristian (lenguas en contacto), Patri y Giusi (clases temáticas), Svieta, Candela, Eduardo, Marcelo y Mariana (gramática contrastiva) ===== */
/* v31 · El elenco queda en ocho amigos (docs/personajes.md): Jorge, Candela, Giusi, Patri, Marcelo, Eduardo, Odair y Svieta.
   Cristian y Mariana se retiran (sus dibujos se conservan, marcados con ret); sus papeles pasan a Marcelo, Eduardo y los demás. */
const chNeck=(sk,sh)=>'<path d="M84 160v22q16 10 32 0v-22z" fill="'+sk+'" stroke="'+CHK+'" stroke-width="3"/><path d="M84 168q16 8 32 0" fill="none" stroke="'+sh+'" stroke-width="5" opacity=".55"/>';
const chFace=(sk)=>'<path d="M54 104q0-50 46-52q46 2 46 52q2 44-46 60q-48-16-46-60z" fill="'+sk+'" stroke="'+CHK+'" stroke-width="3.5"/>';
const chCheeks=()=>'<circle cx="68" cy="138" r="7" fill="#ff8fa3" opacity=".42"/><circle cx="132" cy="138" r="7" fill="#ff8fa3" opacity=".42"/>';
/* torsos */
const chTop={
 jersey:(c,c2)=>'<path d="M26 240q4-58 74-66q70 8 74 66z" fill="'+c+'" stroke="'+CHK+'" stroke-width="3.5"/><path d="M78 178q22 18 44 0" fill="none" stroke="'+c2+'" stroke-width="7" stroke-linecap="round"/><path d="M44 240q6-36 26-50M156 240q-6-36-26-50" fill="none" stroke="'+c2+'" stroke-width="3" opacity=".6"/>',
 hoodie:(c,c2)=>'<path d="M24 240q4-60 76-68q72 8 76 68z" fill="'+c+'" stroke="'+CHK+'" stroke-width="3.5"/><path d="M66 176q34 30 68 0q-6 22-34 26q-28-4-34-26z" fill="'+c2+'" stroke="'+CHK+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M90 200v22M110 200v22" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="90" cy="224" r="3" fill="#fff"/><circle cx="110" cy="224" r="3" fill="#fff"/><path d="M70 232h60" stroke="'+c2+'" stroke-width="6" opacity=".5"/>',
 blouse:(c,c2)=>'<path d="M28 240q4-56 72-64q68 8 72 64z" fill="'+c+'" stroke="'+CHK+'" stroke-width="3.5"/><path d="M80 176l20 24 20-24" fill="none" stroke="'+CHK+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M82 178l18 20 18-20" fill="'+c2+'" opacity=".55"/><circle cx="100" cy="214" r="3" fill="'+c2+'"/><circle cx="100" cy="228" r="3" fill="'+c2+'"/>',
 blazer:(c,c2)=>'<path d="M24 240q4-58 76-66q72 8 76 66z" fill="'+c+'" stroke="'+CHK+'" stroke-width="3.5"/><path d="M82 176h36l-18 62z" fill="'+c2+'" stroke="'+CHK+'" stroke-width="2.5"/><path d="M82 176l-14 40 30-20zM118 176l14 40-30-20z" fill="'+c+'" stroke="'+CHK+'" stroke-width="2.5" stroke-linejoin="round" opacity=".92"/>',
 cardigan:(c,c2)=>'<path d="M26 240q4-58 74-66q70 8 74 66z" fill="'+c+'" stroke="'+CHK+'" stroke-width="3.5"/><path d="M84 178q16 12 32 0l-4 62h-24z" fill="'+c2+'" stroke="'+CHK+'" stroke-width="2.5"/><circle cx="80" cy="206" r="3.5" fill="#fff" stroke="'+CHK+'" stroke-width="1.5"/><circle cx="80" cy="224" r="3.5" fill="#fff" stroke="'+CHK+'" stroke-width="1.5"/>',
 polo:(c,c2)=>'<path d="M24 240q4-58 76-66q72 8 76 66z" fill="'+c+'" stroke="'+CHK+'" stroke-width="3.5"/><path d="M80 176l20 10 20-10-4 16-16 6-16-6z" fill="'+c2+'" stroke="'+CHK+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M100 186v26" stroke="'+CHK+'" stroke-width="2"/><circle cx="100" cy="198" r="2.5" fill="'+CHK+'"/><circle cx="100" cy="208" r="2.5" fill="'+CHK+'"/>'};
/* pelo por detrás (largo) y por delante */
const chHairBack={
 long:h=>'<path d="M46 92q-8-60 54-62q62 2 54 62q10 70 4 146h-116q-6-76 4-146z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/>',
 wavy:h=>'<path d="M46 92q-8-60 54-62q62 2 54 62q14 30 4 56q14 34 2 62q-4 16-12 28h-96q-8-12-12-28q-12-28 2-62q-10-26 4-56z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/>',
 bob:h=>'<path d="M48 96q-6-58 52-60q58 2 52 60q6 40-2 70h-100q-8-30-2-70z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/>',
 pony:h=>'<path d="M140 70q40 10 34 60q-4 30-22 46q8-30 0-54q-6-24-24-34z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/>',
 braid:h=>'<g fill="'+h+'" stroke="'+CHK+'" stroke-width="2.5">'+[0,1,2,3,4,5].map(i=>'<ellipse cx="'+(150-i*3)+'" cy="'+(150+i*16)+'" rx="12" ry="10"/>').join('')+'</g><path d="M132 232q8 8 4 12" stroke="'+CHK+'" stroke-width="2" fill="none"/>'};
const chHairFront={
 swoop:h=>'<path d="M52 108q-6-58 48-60q52 2 48 56q-6-18-18-26q-24 12-58 4q-12 2-16 10q-4 8-4 16z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/><path d="M76 60q26-8 52 6" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>',
 fringe:h=>'<path d="M52 110q-4-60 48-62q52 2 48 62q-6-2-8-8q-8-26-40-28q-34 2-42 28q-2 6-6 8z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/><path d="M60 86q16-14 40-16M100 70q22 2 36 18" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="2.5"/>',
 part:h=>'<path d="M50 118q-6-66 50-68q56 2 50 68q-4-22-14-30q-20-8-36-22q-14 16-34 22q-12 8-16 30z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/>',
 curly:h=>'<g fill="'+h+'" stroke="'+CHK+'" stroke-width="2.5"><circle cx="60" cy="86" r="13"/><circle cx="70" cy="68" r="14"/><circle cx="88" cy="58" r="15"/><circle cx="108" cy="56" r="15"/><circle cx="127" cy="64" r="14"/><circle cx="140" cy="82" r="12"/><circle cx="98" cy="72" r="12"/><circle cx="80" cy="76" r="10"/><circle cx="118" cy="76" r="10"/></g>',
 bun:h=>'<circle cx="100" cy="40" r="20" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/><path d="M84 36q16 10 32 0" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="2"/><path d="M52 110q-4-58 48-60q52 2 48 60q-10-30-48-34q-38 4-48 34z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/>'
  +'<g fill="'+h+'" stroke="'+CHK+'" stroke-width="2"><circle cx="56" cy="112" r="7"/><circle cx="144" cy="112" r="7"/></g>',
 receding:h=>'<path d="M54 112q-6-34 10-50q-8 22-4 50zM146 112q6-34-10-50q8 22 4 50z" fill="'+h+'" stroke="'+CHK+'" stroke-width="2.5"/><path d="M70 60q30-12 60 0" fill="none" stroke="'+h+'" stroke-width="6" stroke-linecap="round"/>',
 ponyfront:h=>'<path d="M52 110q-6-62 48-64q54 2 48 64q-8-26-22-32q-20-6-30-4q-24 4-36 16q-6 8-8 20z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/><path d="M134 70q8 4 12 12" stroke="#ff3d8b" stroke-width="7" stroke-linecap="round"/>'};
const chBeard=(h,full)=>full?'<path d="M58 120q0 44 42 46q42-2 42-46q-4 16-14 22q-10-8-28-8q-18 0-28 8q-10-6-14-22z" fill="'+h+'" stroke="'+CHK+'" stroke-width="2.5"/><ellipse cx="100" cy="152" rx="16" ry="9" fill="#00000000"/>'
 :'<g fill="'+h+'" opacity=".55">'+[[70,146],[78,154],[88,158],[100,160],[112,158],[122,154],[130,146],[66,136],[134,136],[94,148],[106,148]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.8"/>').join('')+'</g>';
const chGlasses=(col,round)=>'<g fill="#bfe6ff" fill-opacity=".2" stroke="'+col+'" stroke-width="3">'+(round?'<circle cx="82" cy="114" r="15"/><circle cx="118" cy="114" r="15"/>':'<rect x="66" y="101" width="32" height="26" rx="8"/><rect x="102" y="101" width="32" height="26" rx="8"/>')+'</g><path d="M97 112q3-3 6 0M67 110l-12-3M133 110l12-3" fill="none" stroke="'+col+'" stroke-width="3" stroke-linecap="round"/>';
const chHoops=c=>'<circle cx="52" cy="132" r="8" fill="none" stroke="'+c+'" stroke-width="3"/><circle cx="148" cy="132" r="8" fill="none" stroke="'+c+'" stroke-width="3"/>';
const chStuds=c=>'<path d="M52 128l3 5-3 5-3-5z M148 128l3 5-3 5-3-5z" fill="'+c+'" stroke="'+CHK+'" stroke-width="1"/>';
/* accesorios en la parte baja derecha */
const chAcc={
 mapa:'<g transform="translate(150 206) rotate(-8)"><path d="M-24 -18l16 -6 16 6 16 -6v40l-16 6-16-6-16 6z" fill="#fff8e1" stroke="'+CHK+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M-8 -24v40M8 -18v40" stroke="'+CHK+'" stroke-width="1.5"/><path d="M-18 4q10-10 18 0t18-4" fill="none" stroke="#2f6db5" stroke-width="2.5"/><path d="M2 -12a6 6 0 1 1 12 0c0 6-6 12-6 12s-6-6-6-12z" fill="#e4002b" stroke="'+CHK+'" stroke-width="1.5"/><circle cx="8" cy="-12" r="2" fill="#fff"/></g>',
 micro:'<g transform="translate(150 204) rotate(18)"><rect x="-6" y="-4" width="12" height="36" rx="5" fill="#2a2340" stroke="'+CHK+'" stroke-width="2.5"/><circle cx="0" cy="-14" r="13" fill="#c9c6da" stroke="'+CHK+'" stroke-width="2.5"/><path d="M-9 -18h18M-10 -12h20M-9 -6h18" stroke="#8a86a0" stroke-width="1.5"/><rect x="-7" y="6" width="14" height="6" fill="#ff3d8b"/></g>',
 dado:'<g transform="translate(150 208) rotate(-14)"><rect x="-17" y="-17" width="34" height="34" rx="7" fill="#fff" stroke="'+CHK+'" stroke-width="2.5"/><circle cx="-8" cy="-8" r="3.4" fill="#e4002b"/><circle cx="8" cy="8" r="3.4" fill="#e4002b"/><circle cx="0" cy="0" r="3.4" fill="#e4002b"/><circle cx="8" cy="-8" r="3.4" fill="#e4002b"/><circle cx="-8" cy="8" r="3.4" fill="#e4002b"/></g>',
 tarjetas:'<g transform="translate(150 206) rotate(-10)"><rect x="-22" y="-18" width="34" height="42" rx="5" fill="#fff3c4" stroke="'+CHK+'" stroke-width="2.5"/><rect x="-10" y="-24" width="34" height="42" rx="5" fill="#fff" stroke="'+CHK+'" stroke-width="2.5"/><text x="7" y="4" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="800" fill="#7b5fd1">Я</text><text x="7" y="14" text-anchor="middle" font-size="8" font-family="Arial" fill="'+CHK+'">⇄ ñ</text></g>',
 cuaderno:'<g transform="translate(148 206) rotate(-8)"><rect x="-20" y="-24" width="40" height="50" rx="4" fill="#e4002b" stroke="'+CHK+'" stroke-width="2.5"/><rect x="-14" y="-18" width="28" height="38" rx="2" fill="#fff"/><path d="M-9 -10h18M-9 -3h18M-9 4h12" stroke="#8a86a0" stroke-width="2" stroke-linecap="round"/><path d="M-20 -16h-4M-20 -6h-4M-20 4h-4M-20 14h-4" stroke="'+CHK+'" stroke-width="2.5" stroke-linecap="round"/></g>',
 libro:'<g transform="translate(150 208) rotate(-6)"><path d="M-26 -16q13-6 26 0q13-6 26 0v34q-13-6-26 0q-13-6-26 0z" fill="#fff" stroke="'+CHK+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 -16v34" stroke="'+CHK+'" stroke-width="2"/><path d="M-20 -6h14M-20 0h14M6 -6h14M6 0h14M-20 6h10M6 6h10" stroke="#8a86a0" stroke-width="1.8"/></g>',
 cascos:'<path d="M64 196q-4-26 36-30q40 4 36 30" fill="none" stroke="#2a2340" stroke-width="6" stroke-linecap="round"/><rect x="54" y="188" width="16" height="22" rx="7" fill="#ffd200" stroke="'+CHK+'" stroke-width="2.5"/><rect x="130" y="188" width="16" height="22" rx="7" fill="#ffd200" stroke="'+CHK+'" stroke-width="2.5"/>',
 collar:'<path d="M78 186q22 22 44 0" fill="none" stroke="#ffd200" stroke-width="2.5"/><circle cx="100" cy="198" r="5" fill="#ffd200" stroke="'+CHK+'" stroke-width="1.5"/>'};
/* constructor común */
const chMk=o=>e=>{e=e||'feliz';const sk=o.sk,sh=o.sh;let s='';
 if(o.back)s+=chHairBack[o.back](o.h);
 s+=chTop[o.top](o.c,o.c2);if(o.bow)s+='<path d="M88 184l12 6 12-6v12l-12-6-12 6z" fill="'+o.bow+'" stroke="'+CHK+'" stroke-width="2"/>';
 s+=chNeck(sk,sh)+(o.top==='jersey'||o.top==='cardigan'?'':'');
 s+=chEar(54,116,sk,sh)+chEar(146,116,sk,sh)+chFace(sk);
 if(o.beard)s+=chBeard(o.beard,o.full);
 s+=chHairFront[o.front](o.h);
 s+=chBrows(o.by||96,o.bc||o.h,e,o.bw)+chEyes(114,o.iris,e,o.lash);
 if(o.gl)s+=chGlasses(o.gl,o.round);
 s+=chNose(134,sh)+(o.beard&&o.full?'':chCheeks())+chMouth(o.full?152:150,e,o.lip);
 if(o.ear)s+=o.ear;if(o.acc)s+=chAcc[o.acc];if(o.neck)s+=chAcc[o.neck];
 if(o.extra)s+=o.extra;
 return s+(e==='habla'?chHand(40,196,sk,sh):'')};
Object.assign(CHR,{
 cristian:{n:'Cristian',r:'te guía por las lenguas en contacto',ret:'marcelo',c:'#0f8a4c',sk:'#e6b58f',g:chMk({sk:'#e6b58f',sh:'#c98d66',h:'#3a2a1e',front:'swoop',top:'hoodie',c:'#0f8a4c',c2:'#0b6b3a',iris:'#3d6b2a',beard:'#3a2a1e',acc:'mapa'})},
 patri:{n:'Patri',r:'te enseña con música, canciones y juegos',o:'Italia (Bolonia)',vive:'Bogotá, Colombia',pais:'CO',band:'🇨🇴',oc:'IT',ofi:'Maestra de infantil y de música',c:'#ff7a00',sk:'#f6d0b8',g:chMk({sk:'#f6d0b8',sh:'#e0a888',h:'#d99a2b',back:'pony',front:'ponyfront',top:'jersey',c:'#ff7a00',c2:'#ffd200',iris:'#2f6db5',lash:1,lip:'#d14b6a',ear:chStuds('#ffd200'),acc:'micro'})},
 giusi:{n:'Giusi',r:'presenta las clases temáticas y la cocina',o:'Italia (Nápoles)',vive:'Buenos Aires, Argentina',pais:'AR',band:'🇦🇷',oc:'IT',ofi:'Cocinera y profesora de clases temáticas',c:'#e4002b',sk:'#e9b98f',g:chMk({sk:'#e9b98f',sh:'#cd9468',h:'#24160f',front:'bun',top:'blouse',c:'#5b3cc4',c2:'#ffd200',iris:'#5b3a1e',lash:1,gl:'#e4002b',lip:'#b3263f',ear:chHoops('#ffd200'),acc:'dado',extra:'<path d="M70 176q30 20 60 0l6 10q-36 22-72 0z" fill="#e4002b" stroke="'+CHK+'" stroke-width="2"/>'})},
 svieta:{n:'Svieta',r:'te ayuda con la pronunciación y compara tu lengua con el español',o:'Rusia (San Petersburgo)',vive:'Lima, Perú',pais:'PE',band:'🇵🇪',oc:'RU',ofi:'Traductora y profesora de pronunciación',c:'#7b5fd1',sk:'#f8dccb',g:chMk({sk:'#f8dccb',sh:'#e6b9a2',h:'#ecc966',back:'braid',front:'part',top:'cardigan',c:'#7b5fd1',c2:'#fff',iris:'#3a7bd5',lash:1,lip:'#d1607b',ear:chStuds('#7fd3ff'),acc:'tarjetas'})},
 candela:{n:'Candela',r:'te cuenta la literatura, las lecturas y el cine',o:'España (Sevilla)',vive:'Ciudad de México, México',pais:'MX',band:'🇲🇽',oc:'ES',ofi:'Periodista cultural y lectora incansable',c:'#c2185b',sk:'#f3c9a8',g:chMk({sk:'#f3c9a8',sh:'#dba27f',h:'#141016',back:'bob',front:'fringe',top:'blazer',c:'#e8a317',c2:'#fff',iris:'#4a2c18',lash:1,lip:'#c2185b',ear:chStuds('#e4002b'),acc:'cuaderno'})},
 eduardo:{n:'Eduardo',r:'te guía por el arte, los museos y los exámenes DELE y SIELE',o:'Brasil (Recife)',vive:'Santiago de Chile, Chile',pais:'CL',band:'🇨🇱',oc:'BR',ofi:'Arquitecto jubilado y guía de museos',c:'#8a4f12',sk:'#f0c8a5',g:chMk({sk:'#f0c8a5',sh:'#d39f7c',h:'#b9b5ae',front:'receding',top:'cardigan',c:'#8a4f12',c2:'#f6e6cf',iris:'#4a6a8a',beard:'#b9b5ae',full:1,gl:'#2b2b3a',round:1,bow:'#c2185b',bc:'#8f8a84',acc:'libro'})},
 marcelo:{n:'Marcelo',r:'te acompaña en la conversación y en las lenguas en contacto',o:'Brasil (São Paulo)',vive:'Montevideo, Uruguay',pais:'UY',band:'🇺🇾',oc:'BR',ofi:'Entrenador de fútbol juvenil',c:'#14b86a',sk:'#9a6141',g:chMk({sk:'#9a6141',sh:'#7a462b',h:'#16110e',front:'curly',top:'polo',c:'#14b86a',c2:'#ffd200',iris:'#3a2414',beard:'#16110e',neck:'cascos'})},
 mariana:{n:'Mariana',r:'te explica la gramática contrastiva',ret:'svieta',c:'#00838f',sk:'#c48a62',g:chMk({sk:'#c48a62',sh:'#a26a46',h:'#3b2418',back:'wavy',front:'part',top:'blouse',c:'#00a3a3',c2:'#fff',iris:'#4a2c18',lash:1,lip:'#9e2f45',ear:chHoops('#ffd200'),neck:'collar'})}});
/* v31: presentaciones con la voz de cada uno (130 caracteres como mucho; la palabra local va con su explicación al lado). Las de Cristian y Mariana se conservan, pero ya no se muestran */
Object.assign(CHSAY,{cristian:'¡Hola! Soy Cristian. Te llevo de viaje por las lenguas que conviven con el español.',
 patri:'¡Hola! Soy Patri, de Bolonia, y vivo en Bogotá. Hoy aprendemos cantando y va a quedar chévere, que en Colombia es «genial».',
 giusi:'¡Hola! Soy Giusi, napolitana en Buenos Aires. Che (aquí es como decir «oye»), ¿vos cocinás? O sea, ¿tú cocinas?',
 svieta:'¡Hola! Soy Svieta, traductora en Lima. ¿Practicamos la pronunciación, pata? En Perú, «pata» quiere decir «amigo» o «amiga».',
 candela:'¡Hola! Soy Candela, sevillana en Ciudad de México. Ahorita, o sea, «en un momentito», te cuento una buena historia.',
 eduardo:'¡Hola! Soy Eduardo. Fui arquitecto y ahora guío visitas en los museos de Santiago de Chile. Vamos paso a paso y con calma.',
 marcelo:'¡Hola! Soy Marcelo y entreno a un equipo juvenil en Montevideo. ¿Conversamos? Si te digo «dale», aquí quiere decir «de acuerdo».',
 mariana:'¡Hola! Soy Mariana. Comparamos tu lengua con el español paso a paso.'});
/* quién explica la gramática contrastiva de cada lengua.
   v31: Mariana se retira y se reparten sus lenguas; además, el italiano, el francés y el rumano pasan a Giusi.
   · Svieta (traductora y profesora de pronunciación, de San Petersburgo): ruso y lenguas eslavas, bálticas, del Cáucaso y de Asia Central;
     también japonés, coreano, hindi, bengalí y urdu, porque con estas lenguas lo más difícil al empezar es la pronunciación y otro alfabeto, como le pasó a ella con el latino.
   · Giusi (napolitana): italiano, francés y rumano, las lenguas romances más cercanas a la suya.
   · Candela (sevillana, periodista cultural): árabe, hebreo y amazige, por los arabismos y la historia compartida de al-Ándalus y Sefarad.
   · Eduardo (arquitecto, prepara el DELE): inglés, alemán y lenguas germánicas.
   · Marcelo (paulista): portugués y lenguas de África con mucho contacto con el portugués o con Brasil (macua, oshiwambo, yoruba, fon, wólof, pular, zulú).
   · Odair (consultor de comercio en Panamá, donde vive una gran comunidad de origen chino y cantonés): chino, cantonés, malayo y tagalo.
   · Patri (maestra de música): tailandés y vietnamita, lenguas tonales en las que trabajar la entonación con canciones ayuda mucho. */
const CH20CL=(()=>{const M={};
 ['ru','be','pl','bg','cs','hr','sr','bs','lt','lv','et','fi','hu','ka','hy','kk','uz','az','tr','el','sq','ja','ko','hi','bn','ur'].forEach(k=>M[k]='svieta');
 ['fr','it','ro'].forEach(k=>M[k]='giusi');
 ['ar','he','ber'].forEach(k=>M[k]='candela');
 ['en','de','nl','sv','no','da','af'].forEach(k=>M[k]='eduardo');
 ['pt','vmw','osh','yo','fon','wo','ff','zu'].forEach(k=>M[k]='marcelo');
 ['zh','yue','ms','tl'].forEach(k=>M[k]='odair');
 ['th','vi'].forEach(k=>M[k]='patri');return M})();
const ch20Cl=id=>CH20CL[id]||'candela';
/* v31: quién presenta cada variedad de las lenguas en contacto (antes, Cristian). Marcelo, que vive en Montevideo y conoce
   el portuñol de la frontera, presenta casi todas; Eduardo, las de contacto con el inglés (spanglish, llanito) y el español andino, que conoce desde Chile */
const CHV31LCX={spanglish:'eduardo',llanito:'eduardo',andino:'eduardo'};
const chv31Lcx=id=>CHV31LCX[id]||'marcelo';
/* compañeros para la escena «¿Quién tiene razón?»: varían según la infografía (v31: solo los ocho amigos) */
const CH20ALL=['jorge','candela','giusi','patri','marcelo','eduardo','odair','svieta'];
/* v31: si algún contenido antiguo pide a un personaje retirado, aparece quien ha heredado su papel */
const chv31Ret=k=>{const C=CHR[k];return C&&C.ret&&CHR[C.ret]?C.ret:k};
const ig20Otros=(host,t)=>{host=chv31Ret(host);const P=CH20ALL.filter(k=>k!==host),h=hs(String(t||host));const a=P[h%P.length];let b=P[(h>>3)%P.length];if(b===a)b=P[(P.indexOf(a)+3)%P.length];return [a,b]};
/* tarjeta con personaje y bocadillo, para las páginas.
   v31: con botón «▶» para escuchar el bocadillo con la voz del personaje (services/voces-personajes.js) */
const ch20Say=(k,txt,e)=>{k=chv31Ret(k);const C=CHR[k];return C?'<div class="ch20say" data-chv="'+k+'" style="--c:'+C.c+'">'+chSVG(k,76,e||'habla')+'<p><b>'+C.n+':</b> <span class="chv31t">'+txt+'</span></p><button type="button" class="chv31b" data-chv="'+k+'" aria-label="Escuchar a '+C.n+'" title="Escuchar a '+C.n+'">▶</button></div>':''};
