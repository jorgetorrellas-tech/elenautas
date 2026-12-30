/* ELEnautas · Clases online: página de cada clase */
/* ===== Clases online y de conversación: página de la clase, modo presentación y PowerPoint generado en el navegador ===== */
const ONM=Object.fromEntries(ONL.map(a=>[a[0],a])),CVM=Object.fromEntries(CVL.map(a=>[a[0],a]));
const on20Voc=v=>{const m=String(v).match(/^(\S+)\s+(.+?)\|(.+)$/);return m&&/[^\wáéíóúñ¡¿]/i.test(m[1])?[m[1],m[2],m[3]]:['🔹',String(v).split('|')[0],String(v).split('|')[1]||'']};
const ON20G={ruleta:['🎡','Ruleta'],adivina:['🕵️','Adivina'],pictionary:['✏️','Dibuja y adivina'],verdades:['🤥','Dos verdades y una mentira'],carrera:['🏁','Carrera contra el reloj'],subasta:['🔨','Subasta'],bingo:['🎱','Bingo'],tabu:['🚫','Tabú'],escape:['🔐','Escape room']};
const ON20TEAMS=[['Rojo','#e4002b'],['Azul','#1f3fae'],['Verde','#0f8a4c'],['Amarillo','#e8a317']];
/* diapositivas comunes (para la presentación y el PowerPoint) */
const on20Slides=(k,a)=>{const S0=[],lv=a[2],c=a[4];const push=(ty,t,o)=>S0.push(Object.assign({ty,t,c},o||{}));
 push('cover',a[1],{lv,ic:a[3],sub:k==='on'?'Clase online · '+lv+' · Objetivo: '+a[5]:'Clase de conversación · '+lv});
 let nx=0;if(typeof pxeSlides==='function'){try{const X=pxeSlides(k,a);nx=X.length;X.forEach(s=>S0.push(Object.assign({c},s)))}catch(e){nx=0}}
 push('list','Normas de la clase online y equipos',{items:['🎥 Cámara encendida cuando hables (si puedes).','🎙️ Micrófono apagado mientras otros hablan.','💬 El chat sirve para responder rápido a los retos.','✋ Usa la mano levantada para pedir la palabra.','🏆 Cuatro equipos: '+ON20TEAMS.map(t=>t[0]).join(', ')+'. Cada reto da puntos.'],note:'Reparte a los estudiantes en cuatro equipos y deja el marcador visible durante toda la sesión.'});
 if(k==='on'){
  push('list','Calentamiento',{items:a[8].map(x=>'💭 '+x),note:'Respuestas rápidas en el chat; un punto por respuesta completa.'});
  push('cards','Vocabulario',{cards:a[7].map(on20Voc)});
  push('gram',a[6][0],{rule:a[6][1],ex:a[6].slice(2)});
  const Q=a[9].map((q,i)=>{const r=xRng(hs(a[0]+'q'+i)),o=xMix([q[1],q[2],q[3]],r);return {q:q[0],o,c:o.indexOf(q[1])}});
  push('quiz','Reto 1',{qs:Q.slice(0,3)});push('sol','Soluciones del reto 1',{qs:Q.slice(0,3)});
  push('quiz','Reto 2',{qs:Q.slice(3,6)});push('sol','Soluciones del reto 2',{qs:Q.slice(3,6)});
  push('game',ON20G[a[10][0]][0]+' '+a[10][1],{gt:a[10][0],ins:a[10][2],gi:a[10][3]});
  push('task','Salas de trabajo (12 minutos)',{tx:a[11],roles:['Portavoz','Secretario o secretaria','Moderador o moderadora','Guardián del tiempo']});
  push('list','Puesta en común',{items:['🖥️ '+a[12],'🏆 Recuento de puntos de los cuatro equipos','⭐ Insignia para el equipo ganador y para la idea más original']});
  push('end','Ticket de salida',{tx:a[13]});
  push('guide','Guía para docentes (60 minutos)',{items:(nx?['Explicación del tema (diapositivas 2-'+(nx+1)+') · en la fase de gramática o como repaso en casa']:[]).concat(['Bienvenida, normas y equipos · 5 min','Calentamiento · 5 min','Vocabulario · 8 min','Gramática · 7 min','Reto 1 y soluciones · 5 min','Reto 2 y soluciones · 5 min','Juego · 8 min','Salas de trabajo · 12 min','Puesta en común y ticket · 5 min'])});
 }else{
  push('list','Calentamiento',{items:a[5].map(x=>'💭 '+x)});
  push('cards','Expresiones útiles',{cards:a[6].map(x=>{const p=String(x).split('|');return ['💬',p[0],p[1]||'']})});
  push('list','Tarjetas de conversación (1)',{items:a[7].slice(0,4).map((x,i)=>(i+1)+'. '+x),note:'Por parejas o en salas: cada persona responde y hace una pregunta de seguimiento.'});
  push('list','Tarjetas de conversación (2)',{items:a[7].slice(4,8).map((x,i)=>(i+5)+'. '+x)});
  push('rol','Juego de rol',{sit:a[8][0],ra:a[8][1],rb:a[8][2]});
  push('list','Debate',{items:['⚖️ «'+a[9]+'»','1. Dos minutos para preparar argumentos.','2. Turnos de un minuto: a favor, en contra, a favor, en contra.','3. Réplica final de treinta segundos.','4. La clase vota y explica qué argumento la ha convencido.']});
  push('game',ON20G[a[10][0]][0]+' '+a[10][1],{gt:a[10][0],ins:a[10][2],gi:a[10][3]});
  push('task','Salas de trabajo (12 minutos)',{tx:a[11],roles:['Portavoz','Secretario o secretaria','Moderador o moderadora','Guardián del tiempo']});
  push('list','Autoevaluación',{items:['🗣️ He hablado al menos cinco minutos en total.','❓ He hecho preguntas de seguimiento.','💬 He usado al menos tres expresiones nuevas.','🤝 He respetado los turnos de palabra.']});
  push('end','Ticket de salida',{tx:a[12]});
  push('guide','Guía para docentes (60 minutos)',{items:(nx?['Explicación del tema (diapositivas 2-'+(nx+1)+') · antes de las expresiones útiles o como repaso en casa']:[]).concat(['Bienvenida y normas · 3 min','Calentamiento · 5 min','Expresiones útiles · 5 min','Tarjetas de conversación · 10 min','Juego de rol · 8 min','Debate · 8 min','Juego · 6 min','Salas de trabajo · 12 min','Autoevaluación y ticket · 3 min'])});
 }
 return S0};
/* ---- página de la clase ---- */
const on20Card=(k,a)=>'<a class="on20c" href="#'+a[0]+'" style="--c:'+a[4]+'"><span class="on20i" aria-hidden="true">'+a[3]+'</span><span class="lvb" style="--c:'+GL[a[2]].c+'">'+a[2]+'</span><b>'+esc(a[1])+'</b><small>'+esc(k==='on'?a[5]:a[9])+'</small><span class="on20g">'+ON20G[a[10][0]].join(' ')+'</span></a>';
const on20List=k=>{const L=k==='on'?ONL:CVL,lv=S['on20l'+k]||'Todos';
 return '<div class="lvchips" role="group" aria-label="Nivel">'+['Todos','A1','A2','B1','B2','C1','C2'].map(l=>'<button type="button" data-act="on20l" data-k="'+k+'" data-l="'+l+'" aria-pressed="'+(l===lv)+'" style="--c:'+(GL[l]?GL[l].c:'#34385a')+'">'+l+' <small>'+(l==='Todos'?L.length:L.filter(a=>a[2]===l).length)+'</small></button>').join('')+'</div>'
  +'<div class="on20grid">'+L.filter(a=>lv==='Todos'||a[2]===lv).map(a=>on20Card(k,a)).join('')+'</div>'};
const on20Quiz=(a)=>{const k='onq-'+a[0],L=a[9].map((q,i)=>{const r=xRng(hs(a[0]+'q'+i)),o=xMix([q[1],q[2],q[3]],r);return {lab:'Reto',ins:'Elige la respuesta correcta.',q:esc(q[0]),o,c:o.indexOf(q[1]),ex:'<p><b>Respuesta: '+esc(q[1])+'.</b></p>',lv:a[2]}});X30C[k]={S:{t:a[1],lv:a[2]},L};return '<div class="x30" data-k="'+k+'"><div class="x30g">'+L.map((e,i)=>x30Card(k,i,e,(S.x30&&(S.x30[k]||[]).includes(i)))).join('')+'</div></div>'};
const on20Game=(a,k)=>{const g=a[10],id=a[0];let b='';
 if(g[0]==='escape')b='<div class="on20esc">'+g[3].map((x,i)=>'<label><span>🔒 Candado '+(i+1)+':</span> '+esc(x[0])+'<input type="text" data-act="on20esc" data-id="'+id+'" data-i="'+i+'" aria-label="Respuesta del candado '+(i+1)+'" autocomplete="off"></label>').join('')+'<button type="button" class="btn" data-act="on20escok" data-id="'+id+'">Comprobar los candados</button><p class="on20escm" aria-live="polite"></p></div>';
 else if(g[0]==='subasta')b='<ol class="on20sub">'+g[3].map((x,i)=>'<li><span>'+esc(x[0])+'</span> <button type="button" class="lnk" data-act="on20rev" data-v="'+(x[1]?'✅ Correcta':'❌ Incorrecta')+'">Ver</button></li>').join('')+'</ol>';
 else if(g[0]==='adivina')b='<ol class="on20adv">'+g[3].map(x=>'<li>'+esc(x[0])+' <button type="button" class="lnk" data-act="on20rev" data-v="→ '+esc(x[1])+'">Solución</button></li>').join('')+'</ol>';
 else if(g[0]==='tabu')b='<div class="on20tabu">'+g[3].map(x=>{const p=String(x).split('|');return '<div class="tabuc"><b>'+esc(p[0])+'</b><small>🚫 '+esc((p[1]||'').split(',').join(' · '))+'</small></div>'}).join('')+'</div>';
 else if(g[3]&&g[3].length)b='<div class="on20items">'+g[3].map(x=>'<span>'+esc(Array.isArray(x)?x[0]:x)+'</span>').join('')+'</div><button type="button" class="btn ghost" data-act="on20pick" data-id="'+id+'" data-k="'+k+'">🎲 Elegir al azar</button><p class="on20pk" aria-live="polite"></p>';
 return '<p>'+esc(g[2])+'</p>'+b};
const on20Page=(k,a)=>{const S0=on20Slides(k,a),teams=ON20TEAMS.map(t=>'<span style="--c:'+t[1]+'">'+t[0]+'</span>').join('');
 const sec=(ic,t,body)=>'<section class="card on20s'+(ic==='👥'?' grp20box':'')+'"><h2 class="h3"><span aria-hidden="true">'+ic+'</span> '+t+'</h2>'+body+'</section>';
 let h='<article class="on20p" style="--c:'+a[4]+'"><p class="crumbs"><a href="#'+(k==='on'?'clases-online':'conversacion')+'">← '+(k==='on'?'Clases online':'Clases de conversación')+'</a></p><header class="tmhd"><span class="tmbig" aria-hidden="true">'+a[3]+'</span><div><p class="kicker2">'+(k==='on'?'Clase online gamificada':'Clase online de conversación')+'</p><h1 tabindex="-1">'+esc(a[1])+'</h1><p class="tmmeta2"><span class="lvb" style="--c:'+GL[a[2]].c+'">'+a[2]+'</span><span>⏱️ 60 min</span><span>'+ON20G[a[10][0]].join(' ')+'</span><span>👥 Salas de trabajo</span><span>🖥️ '+S0.length+' diapositivas</span></p></div></header>'
  +ch20Say(k==='on'?(hs(a[0])%2?'patri':'giusi'):(hs(a[0])%2?'giusi':'patri'),k==='on'?'Todo está listo para proyectar: abre la presentación, comparte pantalla y reparte a la clase en cuatro equipos. ¡Que empiece el juego!':'Hoy se habla mucho y se corrige poco: deja que la conversación fluya y apunta los errores para el final.')
  +'<div class="row on20btns"><button type="button" class="btn" data-act="on20pres" data-k="'+k+'" data-id="'+a[0]+'">▶ Presentar a pantalla completa</button><button type="button" class="btn ghost" data-act="on20pptx" data-k="'+k+'" data-id="'+a[0]+'">⬇️ Descargar PowerPoint (.pptx)</button><button type="button" class="btn ghost" data-act="on20print" data-k="'+k+'" data-id="'+a[0]+'" title="Imprimir o guardar en PDF">🖨️ Imprimir la guía</button><button type="button" class="btn ghost" data-act="sh-open" data-t="'+esc(a[1])+'">📤 Compartir</button></div>'
  +'<p class="mini">El archivo .pptx se abre en PowerPoint, Google Slides, Keynote y LibreOffice, y se puede editar. La presentación en el navegador añade el marcador de equipos, el cronómetro y los juegos interactivos.</p>'
  +'<div class="on20teams" aria-label="Equipos">'+teams+'</div>'+(typeof pxeSec==='function'?pxeSec(k,a):'');
 if(k==='on'){
  h+=sec('🎯','Objetivo','<p>'+esc(a[5].charAt(0).toUpperCase()+a[5].slice(1))+'.</p>')
   +sec('🔥','Calentamiento (5 min)','<ul>'+a[8].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>')
   +sec('📖','Vocabulario (8 min)','<div class="tmflash">'+a[7].map(v=>{const p=on20Voc(v);return '<button type="button" class="tmfl" data-act="tsay" data-t="'+esc(p[1])+'"><span aria-hidden="true">'+p[0]+'</span><b>'+esc(p[1])+'</b><small>'+esc(p[2])+'</small></button>'}).join('')+'</div>')
   +sec('🔤',esc(a[6][0])+' (7 min)','<p>'+esc(a[6][1])+'</p><ul>'+a[6].slice(2).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p class="mini">Más práctica en <a href="#gramatica-funcional">Gramática funcional</a> y en <a href="#gramatica">Gramática</a>.</p>')
   +sec('🏆','Retos 1 y 2 (10 min)','<p class="mini">Seis preguntas: cada acierto suma un punto al equipo. En la presentación se proyectan con las soluciones.</p>'+on20Quiz(a));
 }else{
  h+=sec('🔥','Calentamiento (5 min)','<ul>'+a[5].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>')
   +sec('💬','Expresiones útiles (5 min)','<dl class="on20dl">'+a[6].map(x=>{const p=String(x).split('|');return '<div><dt><button type="button" class="lnk" data-act="tsay" data-t="'+esc(p[0])+'">🔊</button> '+esc(p[0])+'</dt><dd>'+esc(p[1]||'')+'</dd></div>'}).join('')+'</dl>')
   +sec('🃏','Tarjetas de conversación (10 min)','<div class="on20cards">'+a[7].map((x,i)=>'<div class="on20q"><b>'+(i+1)+'</b> '+esc(x)+'</div>').join('')+'</div><button type="button" class="btn ghost" data-act="on20pick" data-id="'+a[0]+'" data-k="cvq">🎲 Pregunta al azar</button><p class="on20pk" aria-live="polite"></p>')
   +sec('🎭','Juego de rol (8 min)','<p><b>Situación:</b> '+esc(a[8][0])+'</p><div class="on20rol"><div><b>Persona A</b><p>'+esc(a[8][1])+'</p></div><div><b>Persona B</b><p>'+esc(a[8][2])+'</p></div></div>')
   +sec('⚖️','Debate (8 min)','<p class="on20mot">«'+esc(a[9])+'»</p><ol><li>Dos minutos para preparar argumentos en salas.</li><li>Turnos de un minuto, alternando a favor y en contra.</li><li>Réplica final y votación de la clase.</li></ol>');
 }
 h+=(k==='on'?on21Cw(a):'')+sec(ON20G[a[10][0]][0],'Juego: '+esc(a[10][1])+(k==='on'?' (8 min)':' (6 min)'),on20Game(a,k))
  +sec('👥','Tarea en grupo · salas de trabajo (12 min)','<p>'+esc(a[11])+'</p><p class="mini"><b>Papeles.</b> Portavoz, secretaría, moderación y control del tiempo. Si la clase usa el <a href="#aula-virtual">aula virtual</a> de ELEnautas, quien la da puede crear una sala por equipo y enviar a cada estudiante a la suya.</p>'+(k==='on'?'<p><b>Puesta en común:</b> '+esc(a[12])+'</p>':''))
  +sec('🎟️','Ticket de salida','<p>'+esc(k==='on'?a[13]:a[12])+'</p>');
 return h+'<div class="tmnav">'+on20Nb(k,a)+'</div></article>'};
const on20Nb=(k,a)=>{const L=(k==='on'?ONL:CVL).filter(x=>x[2]===a[2]),i=L.indexOf(a);return (L[i-1]?'<a class="btn ghost" href="#'+L[i-1][0]+'">← '+esc(L[i-1][1])+'</a>':'<span></span>')+'<a class="btn ghost" href="#'+(k==='on'?'clases-online':'conversacion')+'">Todas</a>'+(L[i+1]?'<a class="btn ghost" href="#'+L[i+1][0]+'">'+esc(L[i+1][1])+' →</a>':'<span></span>')};
const on20Head=k=>k==='on'
 ?'<h1 tabindex="-1">Clases online</h1><p class="lead20">'+ONL.length+' clases online de sesenta minutos, diez por nivel de A1 a C2, listas para dar por videollamada.</p><details class="card ar32como"><summary>Cómo funciona</summary><p>Cada una se proyecta a pantalla completa con marcador de equipos, cronómetro y juegos interactivos, y se descarga como PowerPoint (.pptx) editable. Todas tienen calentamiento, vocabulario, gramática, dos retos por equipos con soluciones, un juego (escape room, ruleta, subasta, tabú, bingo…), una tarea en grupo en salas de trabajo y un ticket de salida.</p></details>'+ch20Say('patri','Elige el nivel, abre la clase y toca «Presentar». Yo me encargo de los puntos de los equipos.')+'<p class="row"><a class="btn ghost" href="#conversacion">🗣️ Clases de conversación</a><a class="btn ghost" href="#aula-virtual">🏫 Aula virtual con salas</a></p>'
 :'<h1 tabindex="-1">Clases de conversación</h1><p class="lead20">'+CVL.length+' clases de conversación por videollamada, diez por nivel de A1 a C2, con calentamiento, expresiones útiles, tarjetas de conversación, juego de rol, debate, un juego y una tarea en grupo en salas de trabajo.</p><details class="card ar32como"><summary>Cómo funciona</summary><p>Se proyectan a pantalla completa o se descargan como PowerPoint (.pptx) editable.</p></details>'+ch20Say('giusi','En estas clases lo importante es hablar: usa las tarjetas, deja que la conversación fluya y guarda las correcciones para el final.')+'<p class="row"><a class="btn ghost" href="#clases-online">💻 Clases online</a><a class="btn ghost" href="#gramatica-funcional">💬 Frases para comunicarte</a></p>';
const renderOn20=k=>{const o=$(k==='on'?'#on20out':'#cv20out');if(!o)return;let h='';try{h=lpCur()}catch(e){h=''}const M=k==='on'?ONM:CVM,a=M[h],hd=$(k==='on'?'#on20hd':'#cv20hd');if(hd)hd.hidden=!!a;
 o.innerHTML=a?on20Page(k,a):on20Head(k)+on20List(k);try{x30Mount()}catch(e){}};
