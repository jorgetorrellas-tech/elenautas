/* ELEnautas · Conversa con los personajes (v36) */
/* Vista «conversar» y rutas «conv-<personaje>». Cada personaje habla en su nivel (Patri A1, Svieta A2, Giusi B1, Jorge B2,
   Odair C1, Marcelo y Candela C2). La persona escribe o habla con el micrófono (reconocimiento de voz del navegador),
   el servidor responde con la réplica del personaje y las correcciones (POST /api/conversar, mismo modelo que Eñe) y el
   personaje la lee con su voz (chHabla). Sin IA en el servidor, se practica con los guiones de guiones-sin-ia.js.
   Al terminar se guarda un resumen en S.cv36 (turnos, errores más frecuentes y palabras nuevas). */
const CV36P={patri:{lv:'A1',lg:'es-CO'},svieta:{lv:'A2',lg:'es-PE'},giusi:{lv:'B1',lg:'es-AR'},jorge:{lv:'B2',lg:'es-ES'},odair:{lv:'C1',lg:'es-PA'},marcelo:{lv:'C2',lg:'es-UY'},candela:{lv:'C2',lg:'es-MX'}};
const CV36K=Object.keys(CV36P);
const CV36LVD={A1:'Frases muy cortas y sencillas',A2:'Frases cortas sobre la vida cotidiana',B1:'Experiencias, planes y opiniones sencillas',B2:'Argumentos, matices y conectores',C1:'Registro rico, preciso y profesional',C2:'Dominio pleno, con humor e ironía'};
const CV36TEMAS=[['Vida diaria','☀️'],['Viajes','✈️'],['Comida','🍲'],['Cine y series','🎬'],['Música','🎵'],['Deporte','⚽'],['Trabajo y estudios','💼'],['Ciencia','🔬'],['Matemáticas','📐'],['Literatura','📚'],['Historia','🏛️'],['Política y sociedad','🗳️'],['Medio ambiente','🌍'],['Tecnología','💻']];
const CV36TIPOS={concordancia:'Concordancia','verbos':'Tiempos y formas verbales','ser-estar':'Ser, estar y haber',preposiciones:'Preposiciones',articulos:'Artículos',pronombres:'Pronombres',lexico:'Vocabulario',ortografia:'Ortografía',orden:'Construcción de la frase',otro:'Otros'};
const CV36LGS=[['es-ES','España'],['es-MX','México'],['es-AR','Argentina'],['es-CO','Colombia'],['es-PE','Perú'],['es-CL','Chile'],['es-UY','Uruguay'],['es-PA','Panamá'],['es-US','Estados Unidos']];
const CV36MAX=500;
let CV36={k:'',ia:null,iaP:0,modo:'',tema:'',g:null,nodo:0,turnos:[],ocupado:false,fin:false,rec:null,escuchando:false,cancel:false,manos:false,micOK:false,nadas:0,pd:0,pdStop:false,aviso:'',sid:Math.random().toString(36).slice(2,10)+Date.now().toString(36)};

/* ---------- utilidades ---------- */
const cv36N=k=>(CHR[k]||{n:k}).n;
const cv36Col=lv=>{try{return GL[lv].c}catch(e){return '#5b3cc4'}};
const cv36Vis=()=>{const v=document.querySelector('.view[data-view="conversar"]');return !!(v&&!v.hidden)};
const cv36F=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9ñ\s]/g,' ').replace(/\s+/g,' ').trim();
const cv36SR=()=>window.SpeechRecognition||window.webkitSpeechRecognition||null;
const cv36Lang=()=>(S.cv36lg&&CV36LGS.some(x=>x[0]===S.cv36lg))?S.cv36lg:(CV36P[CV36.k]||{lg:'es-ES'}).lg;
const cv36Pais=lg=>(CV36LGS.find(x=>x[0]===lg)||['',''])[1];
const cv36Guiones=k=>(typeof CV36G!=='undefined'&&CV36G[k])||[];

/* ¿Tiene el servidor un modelo de lenguaje? (lo dice /api/salud; sin servidor, no) */
const cv36Salud=()=>{if(CV36.ia!==null||CV36.iaP)return;CV36.iaP=1;
 fetch('/api/salud',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{CV36.ia=!!(j&&j.ia)}).catch(()=>{CV36.ia=false})
  .then(()=>{CV36.iaP=0;if(!CV36.modo||(CV36.ia===false&&CV36.modo==='ia'&&!CV36.turnos.length))CV36.modo=CV36.ia?'ia':'guion';if(cv36Vis())cv36Render()})};

/* ---------- portada de la sección ---------- */
const cv36Card=k=>{const C=CHR[k]||{},P=CV36P[k],gs=cv36Guiones(k).length;
 return '<li><a class="cv36card" href="#conv-'+k+'" style="--c:'+(C.c||'#5b3cc4')+';--lv:'+cv36Col(P.lv)+'"><span class="cv36cfig" aria-hidden="true">'+chSVG(k,96,'feliz')+'</span><span class="cv36cct"><b>'+esc(C.n||k)+' <span class="cv36lv" title="Nivel en el que habla">'+P.lv+'</span></b>'
  +'<small>'+(C.band?C.band+' ':'')+'Vive en '+esc(C.vive||'')+' · '+esc(C.ofi||'')+'</small><span class="cv36cn">Habla en nivel <b>'+P.lv+'</b>: '+esc(CV36LVD[P.lv].toLowerCase())+'.</span>'
  +'<span class="cv36cg">'+gs+' guiones sin IA · temas libres con IA</span></span></a></li>'};
const cv36Estado=()=>CV36.ia===null?'<p class="cv36st" role="status">Comprobando si el servidor tiene la conversación con IA…</p>'
 :CV36.ia?'<p class="cv36st cv36ok" role="status">✅ <b>Conversación libre con IA disponible.</b> Elige personaje, propón un tema y habla o escribe: te responde en su nivel y te corrige con cariño.</p>'
 :'<p class="cv36st cv36no" role="status">ℹ️ <b>Este servidor no tiene la conversación con IA configurada.</b> Puedes practicar igual con los <b>guiones de práctica</b>: seis conversaciones por personaje, con respuestas para elegir, leer en voz alta o decir con el micrófono, y correcciones de los errores típicos.</p>';
const cv36Priv=()=>'<details class="cv36priv"><summary>🔒 Tu voz y tus datos en esta sección</summary><p>El micrófono lo gestiona tu navegador: <b>ELEnautas no recibe ni guarda tu voz</b>. El reconocimiento de voz lo hace el propio navegador; algunos (por ejemplo, Chrome o Edge) envían el audio al servicio de reconocimiento de su fabricante para convertirlo en texto, según sus propias condiciones. Si no quieres que ocurra, escribe en lugar de hablar.</p>'
 +'<p>En la conversación con IA, al servidor de ELEnautas <b>solo llega el texto</b>: tu mensaje, el tema, el personaje y las últimas frases de la conversación, para que el modelo de lenguaje del servidor (el mismo que usa Eñe) prepare la respuesta. No se guarda en la base de datos ni en registros; tu dirección IP se conserva solo en memoria, como mucho una hora, para limitar el número de mensajes por hora. En los guiones de práctica no sale nada de tu navegador. El resumen de cada conversación se guarda solo en tu navegador.</p></details>';
const cv36Hist=()=>{const H=((S.cv36||{}).h||[]).slice(0,6);if(!H.length)return '';
 return '<section class="cv36hist"><h2 class="h3">Tus últimas conversaciones</h2><ul>'+H.map(r=>'<li><b>'+esc(cv36N(r.k))+'</b> · '+esc(r.tema||'Tema libre')+' <span class="mini">('+esc(r.d)+')</span><br><small>'+(+r.turnos||0)+' turnos · '+(+r.nerr||0)+' correcciones'+(r.top&&r.top.length?' · más frecuente: '+esc(CV36TIPOS[r.top[0][0]]||r.top[0][0]):'')+(r.palabras&&r.palabras.length?' · '+r.palabras.length+' palabras nuevas':'')+'</small></li>').join('')+'</ul></section>'};
const cv36Portada=o=>{
 o.innerHTML='<header class="cv36hd"><p class="kicker2">Aprende · Expresión oral</p><h1 tabindex="-1">Conversa con los personajes</h1><p class="cv36lead">Charla con Patri, Svieta, Giusi, Jorge, Odair, Marcelo y Candela. Cada uno habla en su nivel del MCER, con su voz y las palabras del país donde vive. Habla con el micrófono o escribe, y recibe correcciones amables de lo que dices.</p></header>'
  +cv36Estado()+'<ul class="cv36grid">'+CV36K.map(cv36Card).join('')+'</ul>'
  +'<section class="cv36como"><h2 class="h3">Cómo funciona</h2><ol><li><b>Elige un personaje</b> según tu nivel (o un nivel por encima, si quieres un reto).</li><li><b>Elige un tema</b> o escribe el tuyo: vida diaria, viajes, cine, ciencia, historia, política…</li><li><b>Habla o escribe.</b> Mantén pulsado el micrófono mientras hablas, o activa el modo manos libres. Si tu navegador no reconoce la voz, escribe.</li><li><b>Mira las correcciones</b> debajo de tu mensaje y escucha la respuesta: puedes repetirla o pedir que hable más despacio.</li><li><b>Termina</b> para ver el resumen: turnos, errores más frecuentes y palabras nuevas.</li></ol></section>'
  +cv36Priv()+cv36Hist()};

/* ---------- sala de conversación ---------- */
const cv36Saludo=(k,tema)=>{const n=cv36N(k),lv=CV36P[k].lv,t='«'+tema+'»';
 return lv==='A1'?'¡Hola! Soy '+n+'. Hoy hablamos de '+t+'. ¿Te gusta este tema?'
  :lv==='A2'?'¡Hola! Soy '+n+'. Hoy vamos a hablar de '+t+'. ¿Qué te parece? Cuéntame algo.'
  :lv==='B1'?'¡Hola! Soy '+n+'. Me apetece mucho hablar de '+t+'. ¿Qué es lo que más te interesa de este tema?'
  :lv==='B2'?'Hola, soy '+n+'. ¿Hablamos de '+t+'? Me encantaría saber qué opinas y por qué.'
  :'Hola, soy '+n+'. Así que te apetece hablar de '+t+'. Cuéntame por dónde te gustaría empezar.'};
const cv36Marca=(t,C)=>{let h=esc(t);if(!C||!C.length)return h;
 /* subraya cada fragmento corregido (búsqueda exacta y, si no, sin distinguir mayúsculas) */
 const R=[];C.forEach((c,i)=>{const o=String(c.original||'');if(!o)return;let p=t.indexOf(o);if(p<0)p=t.toLowerCase().indexOf(o.toLowerCase());if(p>=0&&!R.some(r=>p<r[1]&&p+o.length>r[0]))R.push([p,p+o.length,i])});
 if(!R.length)return h;R.sort((a,b)=>a[0]-b[0]);let s='',u=0;R.forEach(r=>{s+=esc(t.slice(u,r[0]))+'<mark class="cv36err" title="'+esc(C[r[2]].correccion)+'">'+esc(t.slice(r[0],r[1]))+'</mark>';u=r[1]});return s+esc(t.slice(u))};
const cv36TurnoHTML=(t,i)=>{const k=CV36.k,C=CHR[k]||{};
 if(t.quien==='pj')return '<li class="cv36m cv36pj" id="cv36t-'+i+'"><span class="cv36mini" aria-hidden="true">'+chSVG(k,40,'feliz')+'</span><div class="cv36b"><p class="cv36who">'+esc(C.n||k)+'</p><p class="cv36tx">'+esc(t.texto)+'</p>'
  +(t.pal&&t.pal.length?'<p class="cv36pal">📘 '+t.pal.map(p=>'<b>'+esc(p.palabra)+'</b>: '+esc(p.significado)).join(' · ')+'</p>':'')
  +'<p class="cv36acc"><button type="button" class="btn ghost" data-cv36="rep" data-i="'+i+'" aria-label="Repetir lo que ha dicho '+esc(C.n||k)+'">🔁 Repetir</button><button type="button" class="btn ghost" data-cv36="lento" data-i="'+i+'" aria-label="Que '+esc(C.n||k)+' hable más despacio">🐢 Más despacio</button></p></div></li>';
 const c=t.corr;let x='';
 if(c&&c.length)x='<details class="cv36cor"><summary>✏️ '+(c.length===1?'Una sugerencia':c.length+' sugerencias')+' de '+esc(C.n||k)+'</summary><ul>'+c.map(q=>'<li><span class="cv36o"><s>'+esc(q.original)+'</s> → <b>'+esc(q.correccion)+'</b></span>'+(q.explicacion?'<span class="cv36e">'+esc(q.explicacion)+'</span>':'')+'<span class="cv36tipo">'+esc(CV36TIPOS[q.tipo]||CV36TIPOS.otro)+'</span></li>').join('')+'</ul></details>';
 else if(c)x='<p class="cv36bien">✔️ ¡Muy bien dicho!</p>';
 return '<li class="cv36m cv36yo" id="cv36t-'+i+'"><div class="cv36b"><p class="cv36who">Tú'+(t.voz?' <span class="mini">(🎙️ con tu voz)</span>':'')+'</p><p class="cv36tx">'+cv36Marca(t.texto,c)+'</p>'+(t.oido?'<p class="mini">Te he entendido: «'+esc(t.oido)+'»</p>':'')+x+'</div></li>'};
const cv36Ops=()=>{const g=CV36.g;if(CV36.modo!=='guion'||!g||CV36.fin)return '';const N=g.n[CV36.nodo];if(!N||!N[1].length)return '';
 return '<div class="cv36ops" role="group" aria-label="Respuestas posibles"><p class="mini">Elige una respuesta, léela en voz alta con el micrófono o escríbela:</p>'+N[1].map((o,j)=>'<button type="button" class="cv36op" data-cv36="op" data-j="'+j+'">'+esc(o[0])+'</button>').join('')+'</div>'};
const cv36Mic=()=>{const sr=!!cv36SR(),lg=cv36Lang();
 return '<div class="cv36micz">'
  +'<button type="button" id="cv36mic" class="cv36mic'+(CV36.escuchando?' on':'')+'" aria-pressed="'+CV36.escuchando+'"'+(sr?'':' disabled aria-disabled="true"')+' aria-describedby="cv36mich"><span class="cv36mici" aria-hidden="true">🎙️</span><span class="cv36micl">'+(CV36.escuchando?'Te escucho… (suelta o pulsa para terminar)':'Mantén pulsado para hablar')+'</span></button>'
  +'<button type="button" class="cv36sw" role="switch" data-cv36="manos" aria-checked="'+CV36.manos+'"'+(sr?'':' disabled')+'><span class="cv36swk" aria-hidden="true"></span>Manos libres</button>'
  +'<button type="button" class="btn ghost" data-cv36="parar">⏹ Parar</button>'
  +'<label class="cv36lg">Reconocer mi voz como <select id="cv36lg"><option value=""'+(S.cv36lg?'':' selected')+'>Español de '+esc(cv36Pais(CV36P[CV36.k].lg))+' (como '+esc(cv36N(CV36.k))+')</option>'+CV36LGS.map(x=>'<option value="'+x[0]+'"'+(S.cv36lg===x[0]?' selected':'')+'>Español de '+x[1]+'</option>').join('')+'</select></label>'
  +'<label class="cv36rev"><input type="checkbox" id="cv36rev"'+(S.cv36rev?' checked':'')+'> Revisar el texto antes de enviarlo</label>'
  +'<p id="cv36mich" class="mini">'+(sr?'Mantén pulsado mientras hablas y suelta al terminar (con el teclado: Intro o Espacio para empezar y otra vez para terminar). Idioma: '+esc(lg)+'.':'Tu navegador no tiene reconocimiento de voz: escribe tu mensaje.')+'</p>'
  +'<div class="cv36esc" role="status" aria-live="polite">'+(CV36.escuchando?'<span class="cv36dot" aria-hidden="true"></span> Escuchando…':'')+'</div><p class="cv36int" aria-hidden="true"></p></div>'};
const cv36Avisos={
 nosoporte:'Tu navegador no tiene reconocimiento de voz. Escribe tu mensaje en el cuadro de texto (el reconocimiento funciona en Chrome, Edge y Safari).',
 denegado:'No has dado permiso para usar el micrófono, o el navegador lo ha bloqueado. Puedes escribir tu mensaje; si quieres hablar, permite el micrófono para esta web en los ajustes del navegador (el icono del candado, junto a la dirección).',
 sinmic:'No encuentro ningún micrófono. Conecta uno o escribe tu mensaje.',
 red:'El reconocimiento de voz de tu navegador necesita conexión a internet y no la tiene ahora. Escribe tu mensaje.',
 nada:'No te he oído. Acércate al micrófono y vuelve a intentarlo, o escribe tu mensaje.',
 error:'El reconocimiento de voz ha fallado. Inténtalo otra vez o escribe tu mensaje.',
 guion:'No encuentro esa frase entre las respuestas posibles. Lee en voz alta una de ellas, escríbela o tócala.'};
const cv36Aviso=(k,txt)=>{CV36.aviso=txt||cv36Avisos[k]||'';const a=document.getElementById('cv36av');if(a){a.textContent=CV36.aviso;a.hidden=!CV36.aviso}
 if(['nosoporte','denegado','sinmic','red'].includes(k)){const t=document.getElementById('cv36txt');if(t)t.focus()}};
const cv36Temas=()=>{const k=CV36.k;
 if(CV36.modo==='guion')return '<section class="cv36temas"><h2 class="h3">Elige un guion de práctica</h2><p class="mini">Conversaciones de cuatro turnos en nivel '+CV36P[k].lv+'. En cada turno eliges entre varias respuestas; algunas tienen errores típicos, para que aprendas a reconocerlos.</p><div class="cv36gl">'
  +cv36Guiones(k).map((g,i)=>'<button type="button" class="cv36gb" data-cv36="guion" data-g="'+i+'"><span aria-hidden="true">'+g.ic+'</span> '+esc(g.t)+'</button>').join('')+'</div></section>';
 return '<section class="cv36temas"><h2 class="h3">¿De qué quieres hablar?</h2><div class="cv36chips">'+CV36TEMAS.map(t=>'<button type="button" class="cv36chip" data-cv36="tema" data-t="'+esc(t[0])+'"><span aria-hidden="true">'+t[1]+'</span> '+esc(t[0])+'</button>').join('')+'</div>'
  +'<form class="cv36otro" data-cv36f="tema"><label for="cv36tema">Otro tema</label><input id="cv36tema" maxlength="80" autocomplete="off" placeholder="Por ejemplo: los volcanes, mi serie favorita, las elecciones…"><button type="submit" class="btn">Empezar</button></form></section>'};
const cv36Sala=o=>{const k=CV36.k,C=CHR[k]||{},P=CV36P[k],T=CV36.turnos,empezada=T.length>0;
 if(!CV36.modo)CV36.modo=CV36.ia===false?'guion':'ia';
 o.innerHTML='<p class="cv36back"><a href="#conversar">← Todos los personajes</a></p><section class="cv36sala" style="--c:'+(C.c||'#5b3cc4')+';--lv:'+cv36Col(P.lv)+'" aria-labelledby="cv36h1">'
  +'<header class="cv36pjh"><div class="cv36av" aria-hidden="true">'+chSVG(k,110,'feliz')+'</div><div class="cv36pjt"><h1 id="cv36h1" tabindex="-1">Conversa con '+esc(C.n||k)+'</h1><p class="cv36meta">'+(C.band?C.band+' ':'')+esc(C.vive||'')+' · <span class="cv36lv">'+P.lv+'</span> '+esc(CV36LVD[P.lv])+' · '+esc(C.ofi||'')+'</p>'
  +'<p class="cv36sub" aria-hidden="true"><span class="cv36subk">Subtítulos</span> <span id="cv36subt">'+esc(((T.filter(t=>t.quien==='pj').pop())||{texto:'…'}).texto)+'</span></p></div></header>'
  +'<div class="cv36modos" role="group" aria-label="Modo de práctica"><button type="button" data-cv36="modo" data-m="ia" aria-pressed="'+(CV36.modo==='ia')+'"'+(CV36.ia===false?' disabled title="Este servidor no tiene IA configurada"':'')+'>💬 Conversación libre con IA</button><button type="button" data-cv36="modo" data-m="guion" aria-pressed="'+(CV36.modo==='guion')+'">🗂️ Guiones de práctica sin IA</button></div>'
  +(CV36.ia===false?'<p class="cv36st cv36no">ℹ️ Este servidor no tiene la conversación con IA configurada: practica con los guiones. Si administras la web, consulta el apartado «Conversa con los personajes» del README.</p>':'')
  +(empezada?'<p class="cv36tema">Tema: <b>'+esc(CV36.tema)+'</b> <button type="button" class="btn ghost" data-cv36="otro">Cambiar de tema</button></p>':cv36Temas())
  +'<ol class="cv36log" id="cv36log" aria-label="Conversación con '+esc(C.n||k)+'" aria-live="polite">'+T.map(cv36TurnoHTML).join('')+(CV36.ocupado?'<li class="cv36m cv36pj cv36esp"><div class="cv36b"><span class="cv36dots" aria-hidden="true"><i></i><i></i><i></i></span> '+esc(C.n||k)+' está escribiendo… <button type="button" class="btn ghost cv36can" data-cv36="cancelar" aria-label="Cancelar el envío y recuperar tu mensaje">✖ Cancelar</button></div></li>':'')+'</ol>'
  +(CV36.fin?cv36ResHTML():'')
  +(empezada&&!CV36.fin?cv36Ops()
   +'<form class="cv36form" data-cv36f="msg"><label for="cv36txt" class="sr">Tu mensaje para '+esc(C.n||k)+'</label><textarea id="cv36txt" rows="2" maxlength="'+CV36MAX+'" placeholder="Escribe aquí o usa el micrófono…"'+(CV36.ocupado?' disabled':'')+'></textarea><button type="submit" class="btn"'+(CV36.ocupado?' disabled':'')+'>Enviar</button></form>'
   +'<p id="cv36av" class="cv36aviso" role="alert"'+(CV36.aviso?'':' hidden')+'>'+esc(CV36.aviso)+'</p>'+cv36Mic()
   +'<p class="cv36fin"><button type="button" class="btn ghost" data-cv36="fin">🏁 Terminar y ver el resumen</button></p>':'')
  +cv36Priv()+'</section>'};
const cv36Render=()=>{const o=$('#cv36out');if(!o)return;cv36Salud();let h='';try{h=lpCur()}catch(e){}
 const k=h.startsWith('conv-')?h.slice(5):'';
 if(k&&CV36K.includes(k)){if(CV36.k!==k){cv36Callar();cv36Corta();CV36.k=k;CV36.turnos=[];CV36.g=null;CV36.tema='';CV36.fin=false;CV36.aviso='';CV36.modo=CV36.ia===false?'guion':(CV36.ia?'ia':'')}cv36Sala(o)}
 else{cv36Callar();cv36Corta();CV36.k='';cv36Portada(o)}};
/* repinta solo la sala (sin mover el foco ni el desplazamiento) */
const cv36Pinta=foco=>{const o=$('#cv36out');if(!o||!CV36.k)return;const y=window.scrollY,a=document.activeElement,aid=a&&a.id,v=a&&a.id==='cv36txt'?a.value:'';cv36Sala(o);window.scrollTo(0,y);
 if(foco){const f=typeof foco==='string'?o.querySelector(foco):null;if(f)f.focus({preventScroll:false});}else if(aid){const f=document.getElementById(aid);if(f&&!f.disabled){f.focus({preventScroll:true});if(aid==='cv36txt')f.value=v}}
 const l=$('#cv36log');if(l&&l.lastElementChild&&CV36.turnos.length>1)l.lastElementChild.scrollIntoView({block:'nearest'})};

/* ---------- voz del personaje ---------- */
const cv36Cara=e=>{const a=$('.cv36av');if(a)a.innerHTML=chSVG(CV36.k,110,e);const s=$('.cv36sala');if(s)s.classList.toggle('cv36hab',e==='habla')};
const cv36Habla=(i,r)=>{const t=CV36.turnos[i];if(!t||t.quien!=='pj')return Promise.resolve();const el=document.getElementById('cv36t-'+i),st=$('#cv36subt');if(st)st.textContent=t.texto;
 cv36Cara('habla');const op={el};if(r)op.r=r;let p;try{p=chHabla(CV36.k,t.texto,op)}catch(e){p=null}
 return Promise.resolve(p).catch(()=>{}).then(()=>{cv36Cara('feliz');if(CV36.manos&&!CV36.ocupado&&!CV36.fin&&cv36Vis()&&CV36.k)setTimeout(()=>{if(CV36.manos&&!CV36.escuchando&&!CV36.ocupado)cv36Oir(true)},350)})};

/* ---------- empezar, enviar y terminar ---------- */
/* si se cambia de tema, de modo o de personaje (o se termina o se cancela) mientras el servidor prepara una réplica, esa réplica ya no se
   espera ni se añade, y se corta la petición para que el servidor deje de ocupar el modelo */
const cv36Corta=()=>{const e=CV36.env;CV36.env=null;CV36.ocupado=false;if(e&&e.ac){try{e.ac.abort()}catch(x){}}};
/* botón «Cancelar» mientras el personaje escribe: el mensaje vuelve al cuadro de texto */
const cv36Cancelar=()=>{if(!CV36.ocupado)return;const u=CV36.turnos[CV36.turnos.length-1],txt=u&&u.quien==='yo'?u.texto:'';cv36Corta();if(txt)CV36.turnos.pop();CV36.manos=false;
 cv36Pinta('#cv36txt');const t=$('#cv36txt');if(t&&txt)t.value=txt;cv36Aviso('','Envío cancelado. Tu mensaje sigue en el cuadro de texto.')};
/* puntos: cada conversación distinta (personaje, modo y tema) puntúa una vez al día, y como mucho seis al día */
const cv36Puntua=()=>{const hoy=new Date().toISOString().slice(0,10),c=CV36.k+'|'+CV36.modo+'|'+cv36F(CV36.tema);let p=S.cv36.pt;if(!p||p.d!==hoy||!Array.isArray(p.c))p=S.cv36.pt={d:hoy,c:[]};
 if(p.c.includes(c)||p.c.length>=6)return false;p.c.push(c);return true};
const cv36Empezar=tema=>{tema=String(tema||'').replace(/\s+/g,' ').trim().slice(0,80);if(!tema){toast('Escribe un tema o elige uno de la lista.');return}
 CV36.tema=tema;CV36.g=null;CV36.fin=false;CV36.aviso='';CV36.turnos=[{quien:'pj',texto:cv36Saludo(CV36.k,tema)}];cv36Pinta('#cv36txt');cv36Habla(0)};
const cv36Guion=i=>{const g=cv36Guiones(CV36.k)[i];if(!g)return;CV36.g=g;CV36.nodo=0;CV36.tema=g.t;CV36.fin=false;CV36.aviso='';CV36.turnos=[{quien:'pj',texto:g.n[0][0]}];cv36Pinta('.cv36op');cv36Habla(0)};
const cv36Op=(j,texto,voz)=>{const g=CV36.g,N=g&&g.n[CV36.nodo];if(!N||CV36.fin)return;const o=N[1][j];if(!o)return;
 const corr=o[2]?[{original:o[2],correccion:o[3],explicacion:o[4],tipo:o[5]||'otro'}]:[];
 const yo={quien:'yo',texto:o[0],corr,voz:!!voz};if(texto&&cv36F(texto)!==cv36F(o[0]))yo.oido=texto;CV36.turnos.push(yo);
 CV36.nodo=o[1];const M=g.n[CV36.nodo];CV36.turnos.push({quien:'pj',texto:M[0]});const i=CV36.turnos.length-1;CV36.aviso='';
 if(!M[1].length){CV36.manos=false;cv36Terminar()}else cv36Pinta(document.activeElement&&document.activeElement.id==='cv36txt'?'#cv36txt':'.cv36op');
 cv36Habla(i)};
/* en los guiones, lo dicho o escrito se compara con las respuestas posibles */
const cv36Parecido=(a,b)=>{const A=new Set(cv36F(a).split(' ').filter(Boolean)),B=new Set(cv36F(b).split(' ').filter(Boolean));if(!A.size||!B.size)return 0;let c=0;A.forEach(w=>{if(B.has(w))c++});return c/Math.max(A.size,B.size)};
const cv36GuionTexto=(txt,voz)=>{const N=CV36.g&&CV36.g.n[CV36.nodo];if(!N)return false;let best=-1,bs=0;N[1].forEach((o,j)=>{const s=cv36Parecido(txt,o[0]);if(s>bs){bs=s;best=j}});
 if(best<0||bs<.5){cv36Aviso('guion');return false}cv36Op(best,txt,voz);return true};
const cv36Enviar=async(txt,voz)=>{txt=String(txt||'').replace(/\s+/g,' ').trim();if(!txt||CV36.ocupado||CV36.fin||!CV36.k)return;
 if(txt.length>CV36MAX){toast('Tu mensaje es muy largo: como mucho '+CV36MAX+' caracteres.');return}
 if(CV36.modo==='guion'){if(!CV36.g){toast('Elige primero un guion.');return}const ok=cv36GuionTexto(txt,voz);if(ok){const t=$('#cv36txt');if(t)t.value=''}return}
 const k=CV36.k,yo={quien:'yo',texto:txt,corr:null,voz:!!voz},hist=CV36.turnos.slice(-8).map(t=>t.f?{quien:t.quien,texto:t.texto,firma:t.f}:{quien:t.quien,texto:t.texto});
 /* cada réplica del personaje vuelve al servidor con la firma que el servidor le puso (t.f): así no se aceptan réplicas inventadas */
 const env=CV36.env={ac:typeof AbortController==='function'?new AbortController():null};CV36.turnos.push(yo);CV36.ocupado=true;CV36.aviso='';cv36Pinta();
 let r=null,j={};try{r=await fetch('/api/conversar',{method:'POST',headers:{'Content-Type':'application/json'},signal:env.ac?env.ac.signal:undefined,body:JSON.stringify({personaje:k,tema:CV36.tema,mensaje:txt,historial:hist,sesion:CV36.sid})});j=await r.json().catch(()=>({}))}catch(e){r=null}
 if(CV36.env!==env)return;CV36.env=null;CV36.ocupado=false;if(CV36.k!==k)return;
 if(r&&r.ok&&j.respuesta){yo.corr=j.degradado?null:(Array.isArray(j.correcciones)?j.correcciones:[]);const pj={quien:'pj',texto:String(j.respuesta),pal:Array.isArray(j.palabras)?j.palabras:[]};if(typeof j.firma==='string')pj.f=j.firma;CV36.turnos.push(pj);cv36Pinta();cv36Habla(CV36.turnos.length-1);return}
 CV36.turnos.pop();
 if(r&&r.status===501){CV36.ia=false;CV36.modo='guion';CV36.turnos=[];CV36.tema='';CV36.manos=false;cv36Pinta();cv36Aviso('',(j.error||'Este servidor no tiene IA.')+' Practica con los guiones sin IA.');toast('Este servidor no tiene IA: te paso a los guiones de práctica.');return}
 CV36.manos=false;cv36Pinta();const t=$('#cv36txt');if(t){t.value=txt}
 const caido=r&&r.status>=502&&r.status<=504&&!/guiones/.test(j.error||'')?' Tu mensaje sigue en el cuadro de texto; mientras tanto, puedes practicar con los guiones sin IA.':'';
 cv36Aviso('',r?(j.error||'No se ha podido obtener la respuesta. Inténtalo otra vez.')+caido:'No hay conexión con el servidor. Tu mensaje sigue en el cuadro de texto: inténtalo otra vez o practica con los guiones sin IA.')};
/* resumen: turnos, errores más frecuentes y palabras nuevas; se guarda en S.cv36 */
const cv36Resumen=()=>{const T=CV36.turnos,yo=T.filter(t=>t.quien==='yo'),E={},ej={};let nerr=0;
 yo.forEach(t=>(t.corr||[]).forEach(c=>{const ti=CV36TIPOS[c.tipo]?c.tipo:'otro';E[ti]=(E[ti]||0)+1;nerr++;(ej[ti]=ej[ti]||[]).push(c)}));
 const top=Object.keys(E).sort((a,b)=>E[b]-E[a]).map(x=>[x,E[x]]);const P=[],vis=new Set(),add=(w,s)=>{const f=cv36F(w);if(!w||vis.has(f))return;vis.add(f);P.push([w,s])};
 T.forEach(t=>(t.pal||[]).forEach(p=>add(p.palabra,p.significado)));if(CV36.g&&CV36.g.v)CV36.g.v.forEach(x=>add(x[0],x[1]));
 return {d:new Date().toLocaleDateString('es-ES'),k:CV36.k,tema:CV36.tema,modo:CV36.modo,turnos:yo.length,nerr,top:top.slice(0,4),ej:top.slice(0,4).map(x=>ej[x[0]].slice(0,2).map(c=>[c.original,c.correccion])),palabras:P.slice(0,12)}};
const cv36Terminar=()=>{const yo=CV36.turnos.filter(t=>t.quien==='yo').length;cv36Callar(true);cv36Corta();
 if(!yo){CV36.turnos=[];CV36.tema='';CV36.g=null;cv36Pinta('.cv36temas button');return}
 const r=cv36Resumen();CV36.res=r;CV36.fin=true;S.cv36=S.cv36||{h:[],pal:{}};S.cv36.h=[r].concat(S.cv36.h||[]).slice(0,20);S.cv36.pal=S.cv36.pal||{};r.palabras.forEach(p=>{S.cv36.pal[p[0]]=p[1]});
 const ks=Object.keys(S.cv36.pal);if(ks.length>200)ks.slice(0,ks.length-200).forEach(x=>delete S.cv36.pal[x]);
 if(yo>=3&&cv36Puntua()){r.pts=5;try{addPts(5,'Conversación terminada con '+cv36N(CV36.k)+'. +5 puntos')}catch(e){save()}}else save();
 cv36Pinta('#cv36res')};
const cv36ResHTML=()=>{const r=CV36.res;if(!r)return '';const C=CHR[r.k]||{};
 return '<section class="cv36res" id="cv36res" tabindex="-1" aria-labelledby="cv36resh"><h2 id="cv36resh" class="h3">🏁 Resumen de la conversación</h2><ul class="cv36cif"><li><b>'+r.turnos+'</b> '+(r.turnos===1?'turno tuyo':'turnos tuyos')+'</li><li><b>'+r.nerr+'</b> '+(r.nerr===1?'corrección':'correcciones')+'</li><li><b>'+r.palabras.length+'</b> palabras nuevas</li></ul>'
  +'<h3 class="h4">Errores más frecuentes</h3>'+(r.top.length?'<ol>'+r.top.map((x,i)=>'<li><b>'+esc(CV36TIPOS[x[0]]||x[0])+'</b> ('+x[1]+'): '+(r.ej[i]||[]).map(e=>'<s>'+esc(e[0])+'</s> → '+esc(e[1])).join('; ')+'</li>').join('')+'</ol>':'<p>¡Ninguno! '+esc(C.n||'')+' no ha encontrado errores en lo que has dicho.</p>')
  +'<h3 class="h4">Palabras nuevas</h3>'+(r.palabras.length?'<dl class="cv36pals">'+r.palabras.map(p=>'<div><dt>'+esc(p[0])+'</dt><dd>'+esc(p[1])+'</dd></div>').join('')+'</dl>':'<p>Esta vez no ha habido palabras nuevas.</p>')
  +'<p class="mini">El resumen se ha guardado en tu progreso, en este navegador.'+(r.pts?' Has sumado '+(+r.pts||0)+' puntos.':r.turnos>=3?' Esta vez no suma puntos: cada conversación puntúa una vez al día, y como mucho seis al día.':'')+'</p><p class="cv36acc"><button type="button" class="btn" data-cv36="nueva">Nueva conversación con '+esc(C.n||'')+'</button><a class="btn ghost" href="#conversar">Hablar con otro personaje</a></p></section>'};

/* ---------- micrófono: reconocimiento de voz del navegador ---------- */
const cv36MicUI=()=>{const b=document.getElementById('cv36mic');if(b){b.classList.toggle('on',CV36.escuchando);b.setAttribute('aria-pressed',String(CV36.escuchando));const l=b.querySelector('.cv36micl');if(l)l.textContent=CV36.escuchando?'Te escucho… (suelta o pulsa para terminar)':'Mantén pulsado para hablar'}
 const e=$('.cv36esc');if(e)e.innerHTML=CV36.escuchando?'<span class="cv36dot" aria-hidden="true"></span> Escuchando…':'';const m=$('[data-cv36="manos"]');if(m)m.setAttribute('aria-checked',String(CV36.manos))};
const cv36Int=t=>{const p=$('.cv36int');if(p)p.textContent=t?'«'+t+'»':''};
/* auto: la escucha la reanuda la página en manos libres, sin un toque. Algunos navegadores (Safari, sobre todo en iPhone y iPad) solo dejan
   abrir el micrófono justo después de un toque: si ya había funcionado y ahora se niega, no es falta de permiso; se pide tocar el micrófono */
const cv36Toque=()=>{CV36.manos=false;cv36MicUI();cv36Aviso('','Manos libres en pausa: tu navegador solo abre el micrófono después de un toque. Toca el micrófono cada vez que quieras hablar.')};
const cv36Oir=auto=>{const SR=cv36SR();if(!SR){CV36.manos=false;cv36MicUI();cv36Aviso('nosoporte');return}if(CV36.escuchando||CV36.ocupado||CV36.fin)return;
 try{apStop()}catch(e){}try{if(hasTTS)speechSynthesis.cancel()}catch(e){}
 let r;try{r=new SR()}catch(e){cv36Aviso('error');return}
 r.lang=cv36Lang();r.interimResults=true;r.continuous=false;try{r.maxAlternatives=1}catch(e){}
 let fin='',err='';CV36.cancel=false;CV36.aviso='';const av=document.getElementById('cv36av');if(av){av.hidden=true;av.textContent=''}
 r.onresult=e=>{let it='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal)fin+=x[0].transcript;else it+=x[0].transcript}cv36Int((fin+' '+it).trim())};
 r.onstart=()=>{CV36.micOK=true};
 r.onerror=e=>{err=e&&e.error||'error';
  if(err==='not-allowed'||err==='service-not-allowed'){if(auto&&CV36.micOK)cv36Toque();else{CV36.manos=false;cv36Aviso('denegado')}}
  else if(err==='audio-capture'){CV36.manos=false;cv36Aviso('sinmic')}
  else if(err==='network'){CV36.manos=false;cv36Aviso('red')}
  else if(err==='no-speech'){if(!CV36.manos)cv36Aviso('nada')}
  else if(err!=='aborted'){CV36.manos=false;cv36Aviso('error')}};
 r.onend=()=>{if(CV36.rec!==r)return;CV36.rec=null;CV36.escuchando=false;cv36MicUI();cv36Int('');const t=fin.replace(/\s+/g,' ').trim();
  if(CV36.cancel)return;
  if(t){CV36.nadas=0;if(S.cv36rev&&!CV36.manos){const x=$('#cv36txt');if(x){x.value=t;x.focus()}}else cv36Enviar(t,true);return}
  if(CV36.manos&&err==='no-speech'&&++CV36.nadas<3&&cv36Vis()){setTimeout(()=>{if(CV36.manos)cv36Oir(true)},300);return}
  if(CV36.manos&&CV36.nadas>=3){CV36.manos=false;CV36.nadas=0;cv36MicUI();cv36Aviso('','Manos libres en pausa: no te he oído en un rato. Vuelve a activarlo cuando quieras.')}};
 CV36.rec=r;try{r.start();CV36.escuchando=true}catch(e){CV36.rec=null;CV36.escuchando=false;if(auto&&CV36.micOK)cv36Toque();else cv36Aviso('error')}cv36MicUI()};
const cv36Soltar=()=>{if(CV36.rec){try{CV36.rec.stop()}catch(e){}}};
/* para la escucha y la voz (al salir, al terminar o con «Parar») */
const cv36Callar=quieto=>{CV36.manos=false;CV36.nadas=0;if(CV36.rec){CV36.cancel=true;const r=CV36.rec;CV36.rec=null;try{r.abort()}catch(e){}}CV36.escuchando=false;if(!quieto){try{apStop()}catch(e){}}cv36MicUI();cv36Int('')};

/* ---------- eventos ---------- */
document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;
 const mic=t.closest('#cv36mic');if(mic){ev.preventDefault();if(ev.detail===0){if(CV36.escuchando)cv36Soltar();else cv36Oir()}return}
 const b=t.closest('[data-cv36]');if(!b||!b.closest('#cv36out'))return;const a=b.dataset.cv36;
 if(a==='tema')cv36Empezar(b.dataset.t);
 else if(a==='guion')cv36Guion(+b.dataset.g);
 else if(a==='op'){if(CV36.ocupado)return;cv36Op(+b.dataset.j)}
 else if(a==='rep')cv36Habla(+b.dataset.i);
 else if(a==='lento')cv36Habla(+b.dataset.i,.72);
 else if(a==='modo'){const m=b.dataset.m;if(m===CV36.modo||(m==='ia'&&CV36.ia===false))return;cv36Callar();cv36Corta();CV36.modo=m;CV36.turnos=[];CV36.tema='';CV36.g=null;CV36.fin=false;CV36.aviso='';cv36Pinta('[data-cv36="modo"][data-m="'+m+'"]')}
 else if(a==='otro'||a==='nueva'){cv36Callar();cv36Corta();CV36.turnos=[];CV36.tema='';CV36.g=null;CV36.fin=false;CV36.aviso='';cv36Pinta('.cv36temas button')}
 else if(a==='fin')cv36Terminar();
 else if(a==='cancelar')cv36Cancelar();
 else if(a==='parar'){cv36Callar();toast('Parado.')}
 else if(a==='manos'){if(!cv36SR()){cv36Aviso('nosoporte');return}CV36.manos=!CV36.manos;CV36.nadas=0;cv36MicUI();if(CV36.manos){toast('Manos libres: '+cv36N(CV36.k)+' te escucha después de cada respuesta. Pulsa «Parar» para terminar.');if(!CV36.escuchando)cv36Oir()}else cv36Callar(true)}});
document.addEventListener('pointerdown',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('#cv36mic');if(!b||b.disabled||ev.button>0)return;ev.preventDefault();CV36.pd=Date.now();
 if(CV36.escuchando){CV36.pdStop=true;return}CV36.pdStop=false;cv36Oir()});
const cv36Up=()=>{if(!CV36.pd)return;const dt=Date.now()-CV36.pd;CV36.pd=0;if(CV36.pdStop||dt>450)cv36Soltar()};
document.addEventListener('pointerup',cv36Up);document.addEventListener('pointercancel',cv36Up);
document.addEventListener('contextmenu',ev=>{if(ev.target&&ev.target.closest&&ev.target.closest('#cv36mic'))ev.preventDefault()});
document.addEventListener('submit',ev=>{const f=ev.target;if(!f||!f.dataset||!f.dataset.cv36f)return;ev.preventDefault();
 if(f.dataset.cv36f==='tema')cv36Empezar(($('#cv36tema')||{}).value);
 else{const x=$('#cv36txt');if(!x)return;const v=x.value;if(CV36.modo!=='guion')x.value='';cv36Enviar(v)}});
document.addEventListener('keydown',ev=>{const t=ev.target;if(t&&t.id==='cv36txt'&&ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){ev.preventDefault();const f=t.closest('form');if(f)f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}
 if(ev.key==='Escape'&&CV36.escuchando&&cv36Vis())cv36Callar()});
document.addEventListener('change',ev=>{const t=ev.target;if(!t)return;if(t.id==='cv36lg'){S.cv36lg=t.value;save();const h=$('#cv36mich');if(h&&cv36SR())h.textContent='Mantén pulsado mientras hablas y suelta al terminar (con el teclado: Intro o Espacio para empezar y otra vez para terminar). Idioma: '+cv36Lang()+'.'}
 else if(t.id==='cv36rev'){S.cv36rev=t.checked?1:0;save()}});

/* ---------- enrutador, buscador, direcciones y rótulo del menú en los idiomas de la interfaz ---------- */
try{[['Conversa con los personajes','Talk with the characters','Поговори с персонажами','تحدّث مع الشخصيات','与角色对话','Parle avec les personnages','Sprich mit den Figuren','Porozmawiaj z postaciami','Beszélgess a szereplőkkel','Mluv s postavami','पात्रों से बात करो','キャラクターと話そう','Parla con i personaggi']].forEach(r=>{if(!I18M.has(r[0])){I18.push(r);I18M.set(r[0],r)}})}catch(e){}
/* al salir de la sección se paran la escucha, la voz del personaje y la réplica pendiente */
const cv36View=v=>{if(v==='conversar')cv36Render();else if(CV36.k||CV36.escuchando){cv36Callar();cv36Corta();CV36.k=''}};
const cv36Routes=()=>CV36K.map(k=>'conv-'+k);
const cv36Meta=h=>{if(h==='conversar')return {t:'Conversa con los personajes · Practica la conversación en español',d:'Conversa en español con siete personajes, cada uno en su nivel, de A1 a C2. Habla con el micrófono o escribe, elige un tema y recibe correcciones amables. Con guiones de práctica sin IA.'};
 const k=String(h||'').slice(5);if(!CV36K.includes(k))return null;const P=CV36P[k],C=CHR[k];if(!P||!C)return null;
 return {t:'Conversa con '+C.n+' · Practica la conversación en español '+P.lv,d:'Conversa en español con '+C.n+', que vive en '+C.vive+' y habla contigo en nivel '+P.lv+' ('+CV36LVD[P.lv].toLowerCase()+'). Habla con el micrófono o escribe, elige un tema y recibe correcciones amables. Con guiones de práctica sin IA.'}};
const cv36Search=add=>{add('Conversa con los personajes','Habla o escribe con Patri, Svieta, Giusi, Jorge, Odair, Marcelo y Candela, cada uno en su nivel, con correcciones','Aprende','#conversar',{x:'conversación conversar hablar micrófono voz expresión oral chat inteligencia artificial IA corrección práctica personajes interacción oral'});
 CV36K.forEach(k=>{const C=CHR[k]||{},P=CV36P[k];add('Conversa con '+(C.n||k),'Conversación en nivel '+P.lv+' · '+(C.vive||''),'Conversa con los personajes','#conv-'+k,{lv:P.lv,x:'conversación hablar micrófono '+cv36Guiones(k).map(g=>g.t).join(' ')})})};
