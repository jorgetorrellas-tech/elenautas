/* ELEnautas · Personajes invitados (v35) */
/* ===== v35 · Nueve personajes invitados (diseño original, ver docs/personajes.md, «Personajes invitados») =====
   Thainá (lengua de señas; vive en México, donde se llama así, y en España se dice «lengua de signos»), Angela (traducción directa e inversa), Gabriga y Vinicius (compañeros de clase: Gabriga se equivoca y Vinicius lo ayuda),
   Judith, Sara y Susana (historia de las mujeres y sus derechos) y Jeff y Ulises (historia LGTBI y sus derechos).
   Se dibujan con chMk (components/personajes-nuevos.js), igual que el resto del elenco; aquí solo se añaden peinados y accesorios nuevos.
   Todos son personajes de ficción: no representan a ninguna persona real. */

/* ---------- peinados nuevos ---------- */
Object.assign(chHairBack,{
 /* pelo afro, redondo y voluminoso, por detrás de la cabeza */
 pn35afro:h=>{let s='<circle cx="100" cy="88" r="62" fill="'+h+'" stroke="'+CHK+'" stroke-width="3"/><g fill="'+h+'" stroke="'+CHK+'" stroke-width="2.5">';
  for(let i=0;i<16;i++){const a=Math.PI*2*i/16;s+='<circle cx="'+(100+Math.cos(a)*60).toFixed(1)+'" cy="'+(88+Math.sin(a)*58).toFixed(1)+'" r="13"/>'}
  return s+'</g><circle cx="100" cy="88" r="58" fill="'+h+'"/>'}});
Object.assign(chHairFront,{
 /* calvo (Gabriga): cabeza despejada con brillo y un poco de pelo corto a los lados, por encima de las orejas */
 pn35calvo:h=>'<path d="M53 120q-3-14 2-26q4 10 6 26zM147 120q3-14-2-26q-4 10-6 26z" fill="'+h+'" stroke="'+CHK+'" stroke-width="2" stroke-linejoin="round"/>'
  +'<ellipse cx="84" cy="68" rx="13" ry="6" transform="rotate(-24 84 68)" fill="#fff" opacity=".38"/><circle cx="101" cy="61" r="3" fill="#fff" opacity=".32"/>',
 /* despeinado, con mechones de punta */
 pn35messy:h=>'<path d="M66 72l-12-22 22 8zM84 60l-4-24 17 15zM106 55l8-24 9 22zM127 62l17-15-2 23zM141 80l16-5-9 16z" fill="'+h+'" stroke="'+CHK+'" stroke-width="2.5" stroke-linejoin="round"/>'
  +'<path d="M52 108q-6-58 48-60q54 2 48 58q-4-12-10-18q-8 6-18 2q-10 8-22 2q-12 8-24 0q-10 6-16 0q-6 8-6 16z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3" stroke-linejoin="round"/>',
 /* corto y peinado con raya al lado */
 pn35neat:h=>'<path d="M52 106q-4-58 48-58q50 0 48 56q-3-14-9-20q-24-2-46-16q-6 10-22 16q-12 6-19 22z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3" stroke-linejoin="round"/><path d="M93 68q-5-8-2-17" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2.5" stroke-linecap="round"/><path d="M104 58q20 2 34 18" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/>',
 /* corto, a capas */
 pn35pixie:h=>'<path d="M50 116q-8-66 50-68q56 2 50 66q-6-10-8-22q-4-12-16-18q-12 10-32 10q-18-2-28 6q-8 8-10 26z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3" stroke-linejoin="round"/><path d="M70 62q10 10 8 22M120 58q-2 12 6 18M98 52q4 10 0 22" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="2.5" stroke-linecap="round"/>',
 /* flequillo de lado (con melena corta por detrás) */
 pn35side:h=>'<path d="M50 116q-6-66 52-68q50 2 48 62q-6-14-14-20q-18-4-30-14q-16 18-40 22q-10 4-16 18z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3" stroke-linejoin="round"/><path d="M106 60q14 4 26 18" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>',
 /* nacimiento del pelo afro, con cinta */
 pn35afrof:h=>'<path d="M54 104q-2-50 46-52q48 2 46 52q-6-20-18-28q-14-6-28-4q-14-2-28 4q-12 8-18 28z" fill="'+h+'" stroke="'+CHK+'" stroke-width="3" stroke-linejoin="round"/><path d="M60 84q40-28 80 0" fill="none" stroke="#ffd200" stroke-width="7" stroke-linecap="round"/><path d="M60 84q40-28 80 0" fill="none" stroke="'+CHK+'" stroke-width="1.5" stroke-dasharray="2 6" opacity=".5"/>'});

/* ---------- detalles y accesorios (van en «extra») ---------- */
const pn35Trazo=(x,y,r,s)=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+s+'</g>';
/* Thainá: una mano abierta que saluda («hola»), con líneas de movimiento */
const pn35Hola=(sk,c)=>pn35Trazo(152,206,12,'<path d="M-15 0q-12-10-7-17q5-4 10 6" fill="'+sk+'" stroke="'+CHK+'" stroke-width="2.2" stroke-linejoin="round"/>'
 +[[-13,-32,32],[-5,-39,39],[3,-37,37],[11,-29,29]].map(f=>'<rect x="'+f[0]+'" y="'+f[1]+'" width="8" height="'+(f[2]+4)+'" rx="4" fill="'+sk+'" stroke="'+CHK+'" stroke-width="2.2"/>').join('')
 +'<rect x="-15" y="-10" width="35" height="30" rx="12" fill="'+sk+'" stroke="'+CHK+'" stroke-width="2.4"/><rect x="-13" y="17" width="31" height="10" rx="3" fill="'+c+'" stroke="'+CHK+'" stroke-width="2"/>'
 +'<path d="M27 -36q8 10 0 22M35 -43q13 17 0 36" fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round"/>');
/* Angela: diccionario bilingüe con flechas de ida y vuelta */
const pn35Dicc=pn35Trazo(150,206,-8,'<rect x="-22" y="-26" width="44" height="52" rx="4" fill="#1f3fae" stroke="'+CHK+'" stroke-width="2.5"/><rect x="-22" y="-26" width="8" height="52" rx="3" fill="#16308a" stroke="'+CHK+'" stroke-width="2"/>'
 +'<rect x="-10" y="-19" width="28" height="14" rx="2" fill="#fff"/><text x="4" y="-9" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" font-weight="700" fill="'+CHK+'">ES · EN</text>'
 +'<path d="M-8 4h22l-5-5M14 14h-22l5 5" fill="none" stroke="#ffd200" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>');
/* Gabriga: bigote y despertador (siempre llega tarde) */
const pn35Bigote=h=>'<path d="M77 147q6-12 23-6q17-6 23 6q-6 5-12 1q-6-3-11 1q-5-4-11-1q-6 4-12-1z" fill="'+h+'" stroke="'+CHK+'" stroke-width="2" stroke-linejoin="round"/>';
const pn35Reloj=pn35Trazo(150,210,-10,'<circle cx="-12" cy="-19" r="7" fill="#ffd200" stroke="'+CHK+'" stroke-width="2.2"/><circle cx="12" cy="-19" r="7" fill="#ffd200" stroke="'+CHK+'" stroke-width="2.2"/>'
 +'<path d="M-10 15l-5 8M10 15l5 8" stroke="'+CHK+'" stroke-width="3" stroke-linecap="round"/><circle r="18" fill="#e4002b" stroke="'+CHK+'" stroke-width="2.5"/><circle r="13" fill="#fff" stroke="'+CHK+'" stroke-width="1.5"/>'
 +'<path d="M0 -10v3M10 0h-3M0 10v-3M-10 0h3" stroke="'+CHK+'" stroke-width="1.5"/><path d="M0 0v-9M0 0l7 4" stroke="'+CHK+'" stroke-width="2.4" stroke-linecap="round"/>'
 +'<text x="21" y="-20" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="#7b5fd1">z</text><text x="28" y="-30" font-family="Arial,sans-serif" font-size="9" font-weight="800" fill="#7b5fd1">z</text>');
/* Vinicius: corbata y balanza de la justicia */
const pn35Corbata='<path d="M95 181h10l-2 7 4 30-7 8-7-8 4-30z" fill="#b71c1c" stroke="'+CHK+'" stroke-width="2" stroke-linejoin="round"/>';
const pn35Balanza=pn35Trazo(150,206,0,'<path d="M0 -24v42M-12 19h24" stroke="#a87b00" stroke-width="3.5" stroke-linecap="round"/><path d="M-22 -17h44" stroke="#a87b00" stroke-width="3.5" stroke-linecap="round"/>'
 +'<path d="M-22 -17l-8 15M-22 -17l8 15M22 -17l-8 15M22 -17l8 15" stroke="'+CHK+'" stroke-width="1.5"/><path d="M-32 -2q10 10 20 0zM12 -2q10 10 20 0z" fill="#ffd200" stroke="'+CHK+'" stroke-width="2" stroke-linejoin="round"/><circle cy="-26" r="3.5" fill="#ffd200" stroke="'+CHK+'" stroke-width="1.5"/>');
/* Judith: pergamino con sello */
const pn35Pergamino=pn35Trazo(150,206,-6,'<rect x="-20" y="-22" width="40" height="44" fill="#fff3d6" stroke="'+CHK+'" stroke-width="2.5"/><rect x="-24" y="-28" width="48" height="9" rx="4.5" fill="#e8c88a" stroke="'+CHK+'" stroke-width="2.5"/><rect x="-24" y="19" width="48" height="9" rx="4.5" fill="#e8c88a" stroke="'+CHK+'" stroke-width="2.5"/>'
 +'<path d="M-13 -12h26M-13 -5h26M-13 2h18M-13 9h12" stroke="#8a86a0" stroke-width="2" stroke-linecap="round"/><circle cx="11" cy="9" r="5" fill="#6a3fa0" stroke="'+CHK+'" stroke-width="1.5"/>');
/* Sara: urna con una papeleta (el voto) */
const pn35Urna=pn35Trazo(150,212,0,'<g transform="rotate(-8)"><rect x="-10" y="-38" width="20" height="28" rx="2" fill="#fff" stroke="'+CHK+'" stroke-width="2"/><path d="M-5 -28l4 4 7-8" fill="none" stroke="#1b7a42" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>'
 +'<path d="M-22 -12h44l-4 34h-36z" fill="#cfe3ff" stroke="'+CHK+'" stroke-width="2.5" stroke-linejoin="round"/><rect x="-24" y="-16" width="48" height="6" rx="2" fill="#7fa7e0" stroke="'+CHK+'" stroke-width="2"/><rect x="-11" y="-14.5" width="22" height="3" rx="1.5" fill="'+CHK+'"/>');
/* Susana: carta y pluma */
const pn35Carta=pn35Trazo(148,206,-8,'<rect x="-22" y="-20" width="40" height="44" rx="3" fill="#fff" stroke="'+CHK+'" stroke-width="2.5"/><path d="M-15 -10h26M-15 -3h26M-15 4h22M-15 11h14" stroke="#8a86a0" stroke-width="2" stroke-linecap="round"/>'
 +'<g transform="translate(16 -6) rotate(30)"><path d="M0 -30q12 12 2 34l-2 6-2-6q-10-22 2-34z" fill="#ffcc80" stroke="'+CHK+'" stroke-width="2"/><path d="M0 -26v32" stroke="#a0642a" stroke-width="1.5"/></g>');
/* Jeff: cámara de fotos (archivo y memoria), pecas y una chapa con los colores del arcoíris */
const pn35Camara=pn35Trazo(150,208,-8,'<rect x="-10" y="-22" width="16" height="8" rx="2" fill="#2a2340" stroke="'+CHK+'" stroke-width="2"/><rect x="-24" y="-16" width="48" height="32" rx="6" fill="#2a2340" stroke="'+CHK+'" stroke-width="2.5"/>'
 +'<circle r="11" fill="#7fd3ff" stroke="'+CHK+'" stroke-width="2.5"/><circle r="5" fill="#1d1a33"/><circle cx="-3" cy="-3" r="2" fill="#fff"/><rect x="14" y="-12" width="6" height="4" fill="#ffd200"/>');
const pn35Pecas='<g fill="#c26a3a" opacity=".55">'+[[66,128],[72,133],[63,135],[70,140],[134,128],[128,133],[137,135],[130,140]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.7"/>').join('')+'</g>';
const pn35Chapa='<g transform="translate(60 200)"><rect x="-1.5" y="-1.5" width="17" height="15" rx="2.5" fill="#fff" stroke="'+CHK+'" stroke-width="1.5"/>'+['#e40303','#ff8c00','#ffed00','#008026','#004dff','#750787'].map((c,i)=>'<rect x="0" y="'+(i*2)+'" width="14" height="2" fill="'+c+'"/>').join('')+'</g>';
/* Ulises: periódico */
const pn35Periodico=pn35Trazo(150,206,-6,'<rect x="-24" y="-24" width="46" height="50" rx="2" fill="#f4f1e8" stroke="'+CHK+'" stroke-width="2.5"/><rect x="-19" y="-19" width="36" height="7" fill="'+CHK+'"/>'
 +'<rect x="-19" y="-8" width="16" height="14" fill="#9cc3ff" stroke="'+CHK+'" stroke-width="1.2"/><path d="M2 -6h15M2 -1h15M2 4h12M-19 12h36M-19 18h30" stroke="#8a86a0" stroke-width="2" stroke-linecap="round"/>');

/* ---------- los nueve invitados ---------- */
Object.assign(CHR,{
 thaina:{n:'Thainá',r:'te acerca a la lengua de señas (o de signos)',inv:1,o:'Brasil (Belém)',vive:'Ciudad de México, México',pais:'MX',band:'🇲🇽',oc:'BR',ofi:'Intérprete de lengua de señas y profesora',c:'#00897b',sk:'#7a4a2e',
  g:chMk({sk:'#7a4a2e',sh:'#5c3420',h:'#1a120d',back:'wavy',front:'curly',top:'jersey',c:'#00897b',c2:'#b2dfdb',iris:'#3a2414',lash:1,lip:'#a8324a',ear:chHoops('#ffd200'),extra:pn35Hola('#7a4a2e','#00897b')})},
 angela:{n:'Angela',r:'te explica la traducción directa e inversa',inv:1,o:'España (Valencia)',vive:'Granada, España',pais:'ES',band:'🇪🇸',oc:'ES',ofi:'Traductora e intérprete, profesora de traducción',c:'#8e2442',sk:'#f3cfb3',
  g:chMk({sk:'#f3cfb3',sh:'#dca784',h:'#b5793a',back:'bob',front:'pn35side',top:'blazer',c:'#8e2442',c2:'#fff',iris:'#3f6e3a',lash:1,lip:'#b5374f',ear:chStuds('#ffd200'),extra:pn35Dicc})},
 gabriga:{n:'Gabriga',r:'estudia español y se equivoca mucho (¡así se aprende!)',inv:1,o:'Brasil (Campinas, São Paulo)',vive:'Valencia, España',pais:'ES',band:'🇪🇸',oc:'BR',ofi:'Fisioterapeuta y alumno de español',c:'#ef6c00',sk:'#c68b5e',
  g:chMk({sk:'#c68b5e',sh:'#a5683f',h:'#1b1410',front:'pn35calvo',top:'hoodie',c:'#f08a24',c2:'#ffd59a',iris:'#3a2414',beard:'#1b1410',gl:'#2b2b3a',bw:5,extra:pn35Bigote('#1b1410')+pn35Reloj})},
 vinicius:{n:'Vinicius',r:'ayuda a Gabriga a entender sus errores',inv:1,o:'Brasil (Santos, São Paulo)',vive:'Valencia, España',pais:'ES',band:'🇪🇸',oc:'BR',ofi:'Jurista y alumno de español',c:'#243a73',sk:'#e5b48c',
  g:chMk({sk:'#e5b48c',sh:'#c88f66',h:'#4a2f1d',front:'pn35neat',top:'blazer',c:'#243a73',c2:'#fff',iris:'#2f5d8a',extra:pn35Corbata+pn35Balanza})},
 judith:{n:'Judith',r:'te cuenta la historia de las mujeres y sus derechos',inv:1,o:'España (Bilbao)',vive:'Salamanca, España',pais:'ES',band:'🇪🇸',oc:'ES',ofi:'Historiadora y profesora universitaria',c:'#6a3fa0',sk:'#f5d5bf',
  g:chMk({sk:'#f5d5bf',sh:'#dfb294',h:'#aaa59f',front:'pn35pixie',top:'cardigan',c:'#6a3fa0',c2:'#f3e9ff',iris:'#4a6a8a',lash:1,lip:'#a8506b',gl:'#7b2d8e',round:1,bc:'#8f8a84',ear:chStuds('#c9c6da'),extra:pn35Pergamino})},
 sara:{n:'Sara',r:'te cuenta cómo las mujeres conquistaron el voto y otros derechos',inv:1,o:'España (Barcelona)',vive:'Sevilla, España',pais:'ES',band:'🇪🇸',oc:'ES',ofi:'Politóloga y divulgadora',c:'#d84315',sk:'#5c3a24',
  g:chMk({sk:'#5c3a24',sh:'#432817',h:'#17100c',back:'pn35afro',front:'pn35afrof',top:'blouse',c:'#e4572e',c2:'#ffd200',iris:'#2b1a10',lash:1,lip:'#8e2b3c',ear:chHoops('#ffd200'),extra:pn35Urna})},
 susana:{n:'Susana',r:'te presenta a mujeres que cambiaron la historia de América',inv:1,o:'Perú (Arequipa)',vive:'Lima, Perú',pais:'PE',band:'🇵🇪',oc:'PE',ofi:'Profesora de historia y escritora',c:'#2e7d32',sk:'#b87a50',
  g:chMk({sk:'#b87a50',sh:'#965c36',h:'#120d0b',back:'long',front:'part',top:'jersey',c:'#2e7d32',c2:'#c8e6c9',iris:'#3a2414',lash:1,lip:'#9e2f45',ear:chStuds('#ffd200'),extra:pn35Carta})},
 jeff:{n:'Jeff',r:'te cuenta la historia LGTBI y sus derechos',inv:1,o:'Estados Unidos (Chicago)',vive:'Madrid, España',pais:'ES',band:'🇪🇸',oc:'US',ofi:'Profesor de historia en un instituto bilingüe',c:'#b07800',sk:'#f7d3c0',
  g:chMk({sk:'#f7d3c0',sh:'#e2ab90',h:'#c4622d',front:'swoop',top:'jersey',c:'#e0a526',c2:'#8d6e1f',iris:'#2f6db5',beard:'#c4622d',extra:pn35Pecas+pn35Chapa+pn35Camara})},
 ulises:{n:'Ulises',r:'te cuenta la historia LGTBI en el mundo hispano',inv:1,o:'Argentina (Rosario)',vive:'Buenos Aires, Argentina',pais:'AR',band:'🇦🇷',oc:'AR',ofi:'Periodista',c:'#1565c0',sk:'#d6a07a',
  g:chMk({sk:'#d6a07a',sh:'#b67d57',h:'#2a1a12',back:'bob',front:'part',top:'polo',c:'#1565c0',c2:'#90caf9',iris:'#3a2414',beard:'#2a1a12',full:1,ear:chStuds('#c9c6da'),extra:pn35Periodico})}});

/* presentaciones (130 caracteres como mucho) */
Object.assign(CHSAY,{
 thaina:'¡Hola! Soy Thainá, de Belém, y vivo en Ciudad de México. Soy intérprete de lengua de señas. ¿Te enseño a saludar con las manos?',
 angela:'¡Hola! Soy Angela, traductora en Granada. Traducimos de ida y vuelta: hacia el español y desde el español.',
 gabriga:'¡Hola! Soy Gabriga, fisio en Valencia. Perdón por el retraso… ¿Había tarea? Estoy muy embarazado… ¡digo, avergonzado!',
 vinicius:'¡Hola! Soy Vinicius, jurista en Valencia. Gabriga y yo estudiamos juntos: yo le echo una mano con los errores, con calma.',
 judith:'¡Hola! Soy Judith, historiadora en Salamanca. Te cuento cómo las mujeres conquistaron sus derechos, paso a paso.',
 sara:'¡Hola! Soy Sara y vivo en Sevilla. ¿Sabías que en España las mujeres votaron por primera vez en unas generales en 1933?',
 susana:'¡Hola! Soy Susana, de Arequipa. En Lima doy clases de historia y te presento a mujeres que cambiaron América.',
 jeff:'¡Hola! Soy Jeff, de Chicago, y vivo en Madrid. Te cuento la historia LGTBI y cómo han cambiado las leyes, con datos.',
 ulises:'¡Hola! Soy Ulises, de Rosario, y vivo en Buenos Aires. En 2010 Argentina aprobó el matrimonio igualitario. Te cuento cómo.'});

/* voces: variedad del país donde viven en el navegador; en el servidor, solo Lucía, Carlos, Diego y Angelina,
   con velocidades que los distinguen de quien comparte voz:
   Lucía: Svieta .90 · Judith .95 · Angela 1 · Candela 1.06 · Sara 1.11
   Angelina: Thainá .93 · Giusi 1 · Susana 1.06 · Patri 1.13
   Carlos: Eduardo .84 · Vinicius .91 · Jorge .98 · Jeff 1.04
   Diego: Odair .96 · Gabriga 1.02 · Ulises 1.08 · Marcelo 1.14 */
Object.assign(CHV31,{
 thaina:{g:'f',v:['es-mx','419'],p:1.06,r:.97,vz:'angelina',vr:.93,hola:'Hola, soy Thainá. Soy de Belém y vivo en Ciudad de México.'},
 angela:{g:'f',v:['es-es'],p:1,r:1.02,vz:'lucia',vr:1,hola:'Hola, soy Angela. Soy de Valencia y vivo en Granada.'},
 gabriga:{g:'m',v:['es-es','419'],p:1.04,r:1.06,vz:'diego',vr:1.02,hola:'¡Hola! Soy Gabriga. Soy de Campinas y vivo en Valencia… ¡y llego tarde!'},
 vinicius:{g:'m',v:['es-es'],p:.94,r:.95,vz:'carlos',vr:.91,hola:'Hola, soy Vinicius. Soy de Santos y vivo en Valencia.'},
 judith:{g:'f',v:['es-es'],p:.9,r:.93,vz:'lucia',vr:.95,hola:'Hola, soy Judith. Soy de Bilbao y vivo en Salamanca.'},
 sara:{g:'f',v:['es-es'],p:1.12,r:1.08,vz:'lucia',vr:1.11,hola:'¡Hola! Soy Sara. Soy de Barcelona y vivo en Sevilla.'},
 susana:{g:'f',v:['es-pe','419'],p:1.02,r:1.02,vz:'angelina',vr:1.06,hola:'Hola, soy Susana. Soy de Arequipa y vivo en Lima.'},
 jeff:{g:'m',v:['es-es','es-us'],p:1.08,r:1.03,vz:'carlos',vr:1.04,hola:'Hola, soy Jeff. Soy de Chicago y vivo en Madrid.'},
 ulises:{g:'m',v:['es-ar','es-uy','419'],p:.86,r:1.04,vz:'diego',vr:1.08,hola:'Hola, soy Ulises. Soy de Rosario y vivo en Buenos Aires.'}});
/* cómo se dicen en voz alta los nombres que una voz española leería mal: «Jeff» sin jota y «Angela» con el acento en la primera sílaba.
   Solo cambia lo que se pronuncia (services/voz-natural-y-dialogos.js, tts21), nunca lo que se lee en pantalla */
const PN35DICE=[[/\bJeff\b/g,'Yef'],[/\bAngela\b/g,'Ángela']];
/* los invitados también pueden aparecer en las escenas «¿Quién tiene razón?» de las infografías */
const PN35INV=['thaina','angela','gabriga','vinicius','judith','sara','susana','jeff','ulises'];
try{if(typeof CH20ALL!=='undefined'&&Array.isArray(CH20ALL))PN35INV.forEach(k=>{if(!CH20ALL.includes(k))CH20ALL.push(k)})}catch(e){}
