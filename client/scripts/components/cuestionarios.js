/* ELEnautas · Cuestionarios gamificados */
/* ===== v13 · Cuestionarios interactivos gamificados por niveles (plantilla reutilizable + muestra de 3 preguntas por nivel) ===== */
/* Plantilla: cada pregunta es {q: enunciado, o: [cuatro opciones], c: índice de la correcta (0-3), s: segundos, x: explicación} */
const QZ={
A1:[{q:'—¿Cómo te llamas? —…',o:['Me llamo Ana.','Soy bien.','Tengo Ana.','Estoy Ana.'],c:0,s:20,x:'Para decir el nombre: me llamo + nombre.'},
 {q:'Yo ___ estudiante.',o:['soy','estoy','tengo','hay'],c:0,s:20,x:'Ser para la profesión o la ocupación.'},
 {q:'¿Qué es? 🍎',o:['una manzana','un plátano','una naranja','un limón'],c:0,s:15,x:'La manzana: fruta roja o verde.'}],
A2:[{q:'Ayer ___ al cine con mis amigos.',o:['fui','iba','voy','iré'],c:0,s:20,x:'Ayer + pretérito indefinido: fui.'},
 {q:'—¿Dónde ___ las llaves? —En la mesa.',o:['están','son','hay','es'],c:0,s:20,x:'Estar para localizar cosas concretas.'},
 {q:'Lo contrario de «caro» es…',o:['barato','pobre','corto','fácil'],c:0,s:15,x:'Caro / barato: hablamos de precios.'}],
B1:[{q:'Espero que mañana ___ buen tiempo.',o:['haga','hace','hará','hacía'],c:0,s:20,x:'Esperar que + presente de subjuntivo.'},
 {q:'Cuando ___ a Madrid, te llamaré.',o:['llegue','llego','llegaré','llegaba'],c:0,s:20,x:'Cuando + subjuntivo para hablar del futuro.'},
 {q:'«Echar de menos» significa…',o:['sentir la falta de alguien o algo','tirar algo','olvidar a alguien','llegar tarde'],c:0,s:20,x:'En América también se dice extrañar.'}],
B2:[{q:'Si ___ más tiempo, aprendería a tocar la guitarra.',o:['tuviera','tengo','tendría','tuve'],c:0,s:25,x:'Si + imperfecto de subjuntivo, condicional.'},
 {q:'Me molesta que la gente ___ en el cine.',o:['hable','habla','hablará','hablar'],c:0,s:25,x:'Verbos de sentimiento + que + subjuntivo.'},
 {q:'«Estar en las nubes» significa…',o:['estar distraído','estar muy contento','viajar en avión','tener frío'],c:0,s:20,x:'Es no prestar atención.'}],
C1:[{q:'No es que no ___ ganas: es que no tengo tiempo.',o:['tenga','tengo','tendría','tuve'],c:0,s:25,x:'No es que + subjuntivo niega la causa.'},
 {q:'De haberlo sabido, ___ antes.',o:['habría venido','vendría','vine','venía'],c:0,s:25,x:'De + infinitivo compuesto equivale a si lo hubiera sabido.'},
 {q:'¿Qué conector expresa concesión?',o:['aunque','porque','por lo tanto','es decir'],c:0,s:20,x:'Aunque presenta una dificultad que no impide la acción.'}],
C2:[{q:'«A buenas horas, mangas verdes» se dice cuando…',o:['algo llega tarde, cuando ya no sirve','alguien viste de verde','empieza la primavera','se madruga mucho'],c:0,s:25,x:'Viene de los cuadrilleros de la Santa Hermandad, que llegaban tarde.'},
 {q:'¿Cuál es la forma correcta del imperativo?',o:['Sentaos, por favor.','Sentaros, por favor.','Sentados, por favor.','Sentarse, por favor.'],c:0,s:25,x:'Imperativo de vosotros + os: la -d cae (sentad + os = sentaos).'},
 {q:'En «Vivo sin vivir en mí / y tan alta vida espero / que muero porque no muero», de santa Teresa, la figura principal es…',o:['la paradoja','la metáfora','la aliteración','la hipérbole'],c:0,s:30,x:'Morir porque no se muere une ideas opuestas que encierran una verdad.'}]};
const QZLV=['A1','A2','B1','B2','C1','C2'];
const QZTPL='Escribe una pregunta por línea con este formato:\nPregunta | respuesta correcta | incorrecta | incorrecta | incorrecta | segundos | explicación\n\nEjemplo:\nYo ___ de Perú. | soy | estoy | tengo | hay | 20 | Ser para el origen.';
/* Convierte el texto de la plantilla en preguntas */
const qzParse=t=>String(t||'').split('\n').map(l=>l.trim()).filter(l=>l&&l.includes('|')).map(l=>{const p=l.split('|').map(x=>x.trim());const opts=p.slice(1,5).filter(Boolean);if(!p[0]||opts.length<2)return null;
 return {q:p[0],o:opts,c:0,s:[5,10,15,20,25,30,45,60].includes(+p[5])?+p[5]:20,x:p[6]||('Respuesta: '+opts[0]+'.')}}).filter(Boolean);
const qzSet=k=>k==='mio'?(S.qzc||[]):(QZ[k]||[]);
const qzTsv=k=>{const L=qzSet(k);return ['Pregunta\tRespuesta 1\tRespuesta 2\tRespuesta 3\tRespuesta 4\tTiempo (s)\tCorrecta\tExplicación'].concat(L.map(q=>[q.q].concat([0,1,2,3].map(i=>q.o[i]||''),[q.s,q.c+1,q.x]).join('\t'))).join('\n')};
/* --- motor del juego --- */
let QG=null,QT=null;
const qzStop=()=>{if(QT){clearInterval(QT);QT=null}};
const qzNew=(k,mode,teams)=>{const L=qzSet(k);if(!L.length)return null;const ord=shuf(L.length,(Date.now()%9973)+1);
 QG={k,mode,qs:ord.map(i=>{const q=L[i],o=shuf(q.o.length,(Date.now()%7919)+i+3);return {q:q.q,o:o.map(j=>q.o[j]),c:o.indexOf(q.c),s:q.s,x:q.x}}),i:0,pts:0,ok:0,streak:0,best:0,ans:null,left:0,teams:mode==='eq'?Array.from({length:teams},(_,n)=>({n:'Equipo '+(n+1),p:0,hit:false})):null};return QG};
const qzTick=()=>{const g=QG;if(!g||g.ans!==null)return;g.left=Math.max(0,g.left-.1);const bar=$('#qzbar');if(bar)bar.style.setProperty('--w',(g.left*100/g.qs[g.i].s)+'%');const n=$('#qzsec');if(n)n.textContent=Math.ceil(g.left);
 if(g.left<=0){qzStop();qzAnswer(-1)}};
const qzStart=()=>{const g=QG;if(!g)return;g.ans=null;g.left=g.qs[g.i].s;if(g.teams)g.teams.forEach(t=>t.hit=false);qzStop();QT=setInterval(qzTick,100);qzDraw();refo('#qzbox .qzopt')};
const qzAnswer=o=>{const g=QG;if(!g||g.ans!==null)return;qzStop();g.ans=o;const q=g.qs[g.i],good=o===q.c;if(g.mode==='solo')rgEj('cuestionario',g.k,esc(q.q),o<0?'(sin respuesta)':q.o[o],esc(q.o[q.c]),good);
 if(g.mode==='solo'){if(good){g.streak++;g.ok++;const add=500+Math.round(500*g.left/q.s)+(g.streak>=2?100*(g.streak-1):0);g.pts+=add;g.last=add;g.best=Math.max(g.best,g.streak)}else{g.streak=0;g.last=0}}
 qzDraw();refo('#qznext')};
const qzNext=()=>{const g=QG;if(!g)return;if(g.teams)g.teams.forEach(t=>{if(t.hit)t.p+=1000});g.i++;
 if(g.i>=g.qs.length){g.end=true;qzStop();rgEj(g.teams?'cuestionario por equipos':'resultado del cuestionario',g.k,'Cuestionario terminado',g.teams?g.teams.map(t=>t.n+': '+t.p).join(' · '):'','',null,g.teams?null:{aciertos:g.ok,total:g.qs.length});if(g.mode==='solo'){S.qzb=S.qzb||{};if(g.pts>(S.qzb[g.k]||0))S.qzb[g.k]=g.pts;save();addPts(g.ok*2,'+'+(g.ok*2)+' puntos: cuestionario terminado')}qzDraw();refo('#qzbox .btn');return}
 qzStart()};
const qzMedal=(ok,n)=>ok===n?['🥇','¡Pleno! Medalla de oro']:ok>=n*.66?['🥈','Medalla de plata']:ok>=n*.33?['🥉','Medalla de bronce']:['🌱','Sigue practicando'];
const qzDraw=()=>{const z=$('#qzbox');if(!z)return;const g=QG;
 if(!g){z.innerHTML='';return}
 if(g.end){const n=g.qs.length;if(g.mode==='solo'){const m=qzMedal(g.ok,n);z.innerHTML='<div class="qzend"><span class="qzmed" aria-hidden="true">'+m[0]+'</span><h3 class="h3">'+m[1]+'</h3><p><b>'+g.pts+' puntos</b> · '+g.ok+' de '+n+' aciertos · mejor racha: '+g.best+'</p><p class="mini">Tu récord en este cuestionario: '+((S.qzb||{})[g.k]||g.pts)+' puntos.</p><div class="row"><button type="button" class="btn" data-act="qzgo" data-m="solo">↻ Otra partida</button><button type="button" class="btn ghost" data-act="qzx">Volver</button></div></div>'}
  else{const T=g.teams.slice().sort((a,b)=>b.p-a.p);z.innerHTML='<div class="qzend"><h3 class="h3">Clasificación final</h3><ol class="qzrank">'+T.map((t,i)=>'<li><span aria-hidden="true">'+(['🥇','🥈','🥉'][i]||'⭐')+'</span> <b>'+esc(t.n)+'</b> · '+t.p+' puntos</li>').join('')+'</ol><div class="row"><button type="button" class="btn" data-act="qzgo" data-m="eq">Otra partida</button><button type="button" class="btn ghost" data-act="qzx">Volver</button></div></div>'}
  return}
 const q=g.qs[g.i],L='ABCD',rev=g.ans!==null;
 z.innerHTML='<div class="qzhud"><span>Pregunta '+(g.i+1)+' de '+g.qs.length+'</span>'+(g.mode==='solo'?'<span>⭐ '+g.pts+' puntos</span><span>🔥 Racha: '+g.streak+'</span>':'<span>Modo equipos</span>')+'<span class="qzt" aria-hidden="true">⏱ <b id="qzsec">'+Math.ceil(g.left)+'</b> s</span></div>'
 +'<div class="qzbar" id="qzbar" style="--w:'+(g.left*100/q.s)+'%" role="progressbar" aria-label="Tiempo restante" aria-valuemin="0" aria-valuemax="'+q.s+'" aria-valuenow="'+Math.ceil(g.left)+'"></div>'
 +'<h3 class="qzq" tabindex="-1">'+esc(q.q)+'</h3><div class="qzopts">'+q.o.map((o,i)=>'<button type="button" class="qzopt'+(rev?(i===q.c?' ok':(i===g.ans?' no':' off')):'')+'" data-act="qza" data-o="'+i+'"'+(rev?' disabled':'')+'><span class="qzl" aria-hidden="true">'+L[i]+'</span><span>'+esc(o)+'</span></button>').join('')+'</div>'
 +(rev?'<div class="qzfb" aria-live="polite"><p class="'+(g.mode==='eq'||g.ans===q.c?'fb good':'fb bad')+'">'+(g.mode==='eq'?'Respuesta correcta: '+L[q.c]+'. ':(g.ans===q.c?'¡Correcto! +'+g.last+' puntos. ':(g.ans<0?'¡Se acabó el tiempo! ':'No es esa. ')))+esc(q.x)+'</p>'
   +(g.teams?'<p class="mini">Marca los equipos que han acertado:</p><div class="qzteams">'+g.teams.map((t,i)=>'<button type="button" class="tb" data-act="qzhit" data-t="'+i+'" aria-pressed="'+t.hit+'">'+esc(t.n)+' · '+t.p+'</button>').join('')+'</div>':'')
   +'<div class="row"><button type="button" class="btn" id="qznext" data-act="qzn">'+(g.i+1<g.qs.length?'Siguiente pregunta ›':'Ver resultados')+'</button></div></div>'
  :(g.mode==='eq'?'<div class="row"><button type="button" class="btn ghost" data-act="qza" data-o="-2">Mostrar la respuesta</button></div>':''))};
const renderCuest=()=>{const o=$('#qzout');if(!o)return;const k=S.qzk||'A1',has=(S.qzc||[]).length;
 $('#qzlv').innerHTML=QZLV.map(l=>'<button type="button" data-act="qzk" data-k="'+l+'" style="--c:'+GL[l].c+'" aria-pressed="'+(l===k)+'">'+l+'</button>').join('')+'<button type="button" data-act="qzk" data-k="ACAD" style="--c:#2b3a8f" aria-pressed="'+(k==='ACAD')+'">Académico</button><button type="button" data-act="qzk" data-k="mio" style="--c:#1f3b73" aria-pressed="'+(k==='mio')+'">Mi cuestionario'+(has?' ('+has+')':'')+'</button>';
 const L=qzSet(k);
 o.innerHTML='<div class="qzpanel"><div class="qzinfo"><h2 class="h3">'+(k==='mio'?'Mi cuestionario':k==='ACAD'?'Duelo de registros académicos':'Cuestionario '+k+(GL[k]?' · '+GL[k].n:''))+'</h2><p>'+(L.length?L.length+' preguntas · '+L.reduce((a,q)=>a+q.s,0)+' segundos en total':'Todavía no has creado preguntas. Usa la plantilla de abajo.')+((S.qzb||{})[k]?' · Tu récord: '+S.qzb[k]+' puntos':'')+'</p>'
 +(L.length?'<div class="row"><button type="button" class="btn" data-act="qzgo" data-m="solo">▶ Jugar solo</button><label class="mini">Equipos <select id="qzn">'+[2,3,4,5,6].map(n=>'<option'+(n===(S.qzt||2)?' selected':'')+'>'+n+'</option>').join('')+'</select></label><button type="button" class="btn ghost" data-act="qzgo" data-m="eq">👥 Jugar por equipos</button></div><p class="mini">Solo: cuanto antes aciertes, más puntos (de 500 a 1000), con bonificación por racha. Por equipos: proyecta la pantalla, cada equipo responde en voz alta o con tarjetas A, B, C y D, y marcas quién acierta.</p>':'')+'</div><div id="qzbox" class="qzbox" aria-live="polite"></div></div>';
 $('#qztpl').innerHTML='<p>Todos los cuestionarios usan la misma plantilla: un enunciado, de dos a cuatro opciones (la primera es la correcta; el juego las baraja), el tiempo en segundos y una explicación. Escribe o pega tus preguntas y juega con ellas al momento.</p><pre class="qzpre">'+esc(QZTPL)+'</pre><label for="qzed" class="h4">Tus preguntas</label><textarea id="qzed" class="ditx" rows="6" spellcheck="false" placeholder="Pregunta | correcta | incorrecta | incorrecta | incorrecta | 20 | explicación">'+esc((S.qzc||[]).map(q=>[q.q].concat(q.o,[q.s,q.x]).join(' | ')).join('\n'))+'</textarea><div class="row"><button type="button" class="btn" data-act="qzsave">Guardar y jugar</button><button type="button" class="btn ghost" data-act="qztsv">Copiar el nivel actual como hoja de cálculo</button><button type="button" class="btn ghost" data-act="qzclr">Borrar mis preguntas</button></div><p class="mini" id="qzmsg" aria-live="polite">Tus preguntas se guardan solo en este navegador. La copia en hoja de cálculo tiene una columna por campo y sirve para Excel, Google Sheets o para adaptarla a otras plataformas de cuestionarios.</p>';
 if(QG&&QG.k===k)qzDraw()};
const v13qz=(a,b)=>{
 if(a==='qzk'){S.qzk=b.dataset.k;save();qzStop();QG=null;renderCuest();refo('#qzlv [data-k="'+S.qzk+'"]');return true}
 if(a==='qzgo'){const sel=$('#qzn'),n=sel?+sel.value:2;S.qzt=n;save();if(!qzNew(S.qzk||'A1',b.dataset.m,n))return true;qzStart();const bx=$('#qzbox');if(bx)bx.scrollIntoView({block:'nearest'});return true}
 if(a==='qza'){const o=+b.dataset.o;qzAnswer(o===-2?-2:o);return true}
 if(a==='qzn'){qzNext();return true}
 if(a==='qzhit'){const t=QG&&QG.teams&&QG.teams[+b.dataset.t];if(t){t.hit=!t.hit;b.setAttribute('aria-pressed',t.hit)}return true}
 if(a==='qzx'){qzStop();QG=null;renderCuest();return true}
 if(a==='qzsave'){const L=qzParse($('#qzed').value);const m=$('#qzmsg');if(!L.length){m.textContent='No he encontrado ninguna pregunta con el formato de la plantilla: separa los campos con barras verticales |.';return true}S.qzc=L;S.qzk='mio';save();renderCuest();toast(L.length+' preguntas guardadas');refo('#qzout [data-act=qzgo]');return true}
 if(a==='qzclr'){S.qzc=[];if(S.qzk==='mio')S.qzk='A1';save();QG=null;renderCuest();return true}
 if(a==='qztsv'){const t=qzTsv(S.qzk||'A1'),m=$('#qzmsg');const done=()=>{m.textContent='Copiado: pégalo en la primera celda de una hoja de cálculo.'};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,()=>{m.innerHTML='Copia este texto:<br><textarea class="ditx" rows="4" readonly>'+esc(t)+'</textarea>'});else m.innerHTML='Copia este texto:<br><textarea class="ditx" rows="4" readonly>'+esc(t)+'</textarea>';return true}
 return false};
