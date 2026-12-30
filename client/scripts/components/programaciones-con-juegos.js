/* ELEnautas · Programaciones con juegos: ruleta, ahorcado, reto, línea del tiempo, juego de rol */
/* ===== v18 · Programaciones con juegos: ruleta, ahorcado, reto por equipos, línea del tiempo, cuestionario, juego de rol y tareas =====
   Un objeto de programación:
   {t, lv, sub, min, obj:[objetivos], tx:[párrafos], vid:[[etiqueta, búsqueda]], voc:[[palabra, definición]],
    rul:[preguntas de la ruleta], tl:[[fecha u orden, hecho]], q:[{q,o:[...],c,fb}], rol:{s, a, b, ev}, grp:'tarea en grupo', ind:'tarea individual', tk:[tareas por nivel]} */
const PG18={};
const J18={};
const pgSecs=p=>{const m=p.min||50;return [['Calentamiento',Math.round(m*.1),'Ruleta de preguntas para activar lo que ya sabe el grupo.'],['Texto y vídeo',Math.round(m*.25),'Lectura en voz alta o con la voz de ELEnautas, vídeo y vocabulario.'],['Práctica',Math.round(m*.2),'Cuestionario, ahorcado'+(p.tl&&p.tl.length?' y línea del tiempo':'')+'.'],['Juego en grupo',Math.round(m*.15),'Reto por equipos con cronómetro.'],['Juego de rol',Math.round(m*.15),'Parejas o tríos con tarjetas de personaje.'],['Tarea',m-Math.round(m*.1)-Math.round(m*.25)-Math.round(m*.2)-Math.round(m*.15)-Math.round(m*.15),'Tarea individual y producto en grupo.']]};
const pgTabs=p=>[['ruleta','🎡','Ruleta',!!(p.rul&&p.rul.length)],['ahorcado','🪢','Ahorcado',!!(p.voc&&p.voc.length>=4)],['reto','🏆','Reto por equipos',!!(p.voc&&p.voc.length>=4)],['crono','🕰️','Línea del tiempo',!!(p.tl&&p.tl.length>=3)],['quiz','✅','Cuestionario',!!(p.q&&p.q.length)],['rol','🎭','Juego de rol',!!p.rol],['tareas','📝','Tareas',!!(p.tk||p.grp||p.ind)]].filter(x=>x[3]);
const pgHTML=(k,p,o)=>{o=o||{};try{if(!p.grp)p=Object.assign({},p,{grp:grp20Def(p)})}catch(e){}if(p.tx&&!Array.isArray(p.tx))p=Object.assign({},p,{tx:[p.tx]});PG18[k]=p;const T=pgTabs(p),cur=(J18[k]&&J18[k].tab)||T[0]&&T[0][0];
 return '<div class="pg18" data-k="'+esc(k)+'"'+(o.nox?' data-nox="1"':'')+' style="--pc:'+(p.c||'var(--co)')+'">'
  +(o.head===false?'':'<header class="pghd"><p class="pgmeta"><span class="lvb" style="--c:'+(GL[p.lv]?GL[p.lv].c:'#34385a')+'">'+esc(p.lv)+'</span> <span>⏱ '+(p.min||50)+' min</span>'+(p.ages?' <span>👥 '+esc(p.ages)+'</span>':'')+(p.sub?' <span>'+esc(p.sub)+'</span>':'')+'</p>'+(p.obj&&p.obj.length?'<p class="pgobj"><b>Objetivos:</b> '+p.obj.map(esc).join(' · ')+'</p>':'')+'</header>')
  +(p.tx&&p.tx.length?'<section class="pgtx"><h4>'+(o.txh||'El texto')+'</h4>'+p.tx.map(x=>'<p>'+x+'</p>').join('')+'<div class="row"><button type="button" class="btn ghost" data-act="tsay" data-t="'+esc(xStrip(p.tx.join(' ')))+'">🔊 Escuchar el texto</button>'+apBtns+'</div></section>':'')
  +(p.vid&&p.vid.length?'<section class="pgvid"><h4>🎬 Vídeos para la clase</h4><ul>'+p.vid.map(v=>'<li><a href="'+yt(v[1])+'" target="_blank" rel="noopener">'+esc(v[0])+'</a></li>').join('')+'</ul><p class="mini">Los enlaces abren una búsqueda en YouTube: elige un vídeo breve y míralo antes de proyectarlo.</p></section>':'')
  +(p.voc&&p.voc.length?'<details class="pgvoc"><summary><b>📖 Vocabulario</b> ('+p.voc.length+' palabras)</summary><dl>'+p.voc.map(v=>'<div><dt>'+esc(v[0])+'</dt><dd>'+esc(v[1])+'</dd></div>').join('')+'</dl></details>':'')
  +(o.secs===false?'':'<details class="pgsec"><summary><b>🗓️ Secuencia de la sesión</b> ('+(p.min||50)+' minutos)</summary><ol>'+pgSecs(p).map(s=>'<li><b>'+s[0]+'</b> · '+s[1]+' min · '+s[2]+'</li>').join('')+'</ol></details>')
  +(T.length?'<div class="pgtabs" role="tablist" aria-label="Actividades gamificadas">'+T.map(t=>'<button type="button" role="tab" data-act="pgtab" data-k="'+esc(k)+'" data-t="'+t[0]+'" aria-selected="'+(t[0]===cur)+'"><span aria-hidden="true">'+t[1]+'</span> '+t[2]+'</button>').join('')+'</div><div class="pgpane" role="tabpanel" id="pgp-'+esc(k)+'">'+pgPane(k,cur)+'</div>':'')
  +'<div class="row pgfoot"><button type="button" class="btn ghost" data-act="pgprint" data-k="'+esc(k)+'" title="Imprimir o guardar en PDF">🖨️ Imprimir la programación</button></div></div>'};
const pgPane=(k,t)=>{const p=PG18[k];if(!p)return '';
 if(t==='ruleta')return rlHTML(k);
 if(t==='ahorcado')return ahHTML(k);
 if(t==='reto')return g17Box('pg-'+k,{ty:'reto',items:p.voc.map(v=>({w:v[0],d:v[1]})),q:(p.q||[]).map(q=>[q.q,q.o[q.c]].concat(q.o.filter((x,i)=>i!==q.c)).slice(0,4).concat([q.fb||''])),tit:p.t});
 if(t==='crono')return crHTML(k);
 if(t==='quiz')return exHTML('pgq-'+k,{t:'choice',tit:'¿Lo has entendido?',hint:'Vuelve al texto si dudas.',items:p.q},0,{});
 if(t==='rol')return rpHTML(k);
 if(t==='tareas')return '<div class="pgtk">'+(p.ind?'<section><h4>🧑 Tarea individual</h4><p>'+p.ind+'</p></section>':'')+(p.grp?'<section><h4>👥 Tarea en grupo</h4><p>'+p.grp+'</p></section>':'')+(p.tk&&p.tk.length?'<section><h4>📶 Por niveles</h4><ol>'+p.tk.map(x=>'<li>'+x+'</li>').join('')+'</ol></section>':'')+'</div>';
 return ''};
/* --- ruleta --- */
const RLC=['#e4572e','#17bebb','#ffc914','#2e86ab','#a23b72','#3bb273','#f18f01','#7768ae','#d1495b','#00798c','#edae49','#66a182'];
const rlHTML=k=>{const p=PG18[k],L=p.rul,g=J18['rl'+k]||(J18['rl'+k]={rot:0,i:-1,used:[]}),n=L.length,a=360/n;
 let sv='<svg viewBox="-110 -110 220 220" class="rlw" style="transform:rotate('+g.rot+'deg)" aria-hidden="true">';
 L.forEach((x,i)=>{const a0=(i*a-90)*Math.PI/180,a1=((i+1)*a-90)*Math.PI/180,lg=a>180?1:0;sv+='<path d="M0 0L'+(100*Math.cos(a0)).toFixed(2)+' '+(100*Math.sin(a0)).toFixed(2)+'A100 100 0 '+lg+' 1 '+(100*Math.cos(a1)).toFixed(2)+' '+(100*Math.sin(a1)).toFixed(2)+'Z" fill="'+RLC[i%RLC.length]+'" opacity="'+(g.used.includes(i)?.35:1)+'" stroke="#fff" stroke-width="2"/>';
  const am=((i+.5)*a-90)*Math.PI/180;sv+='<text x="'+(68*Math.cos(am)).toFixed(1)+'" y="'+(68*Math.sin(am)).toFixed(1)+'" text-anchor="middle" dominant-baseline="central" font-size="'+(n>10?13:16)+'" font-weight="800" fill="#fff" stroke="#000a" stroke-width="3" paint-order="stroke">'+(i+1)+'</text>'});
 sv+='<circle r="16" fill="#fff" stroke="#2a2340" stroke-width="4"/></svg>';
 return '<div class="rl"><div class="rlwrap">'+sv+'<span class="rlptr" aria-hidden="true">▼</span></div><div class="rlside"><p class="mini">Gira la ruleta: cada número es una pregunta o un reto para hablar. Quien responde bien suma puntos para su equipo.</p><div class="row"><button type="button" class="btn" data-act="rlgo" data-k="'+esc(k)+'">🎡 Girar la ruleta</button><button type="button" class="btn ghost" data-act="rlreset" data-k="'+esc(k)+'">↻ Otra partida</button></div><div class="rlcard" aria-live="polite">'+(g.i>=0?'<p class="rln">Pregunta '+(g.i+1)+'</p><p class="rlq">'+L[g.i]+'</p><div class="row"><button type="button" class="tb" data-act="rlok" data-k="'+esc(k)+'">✔ Bien respondida (+5)</button><button type="button" class="tb" data-act="tsay" data-t="'+esc(xStrip(L[g.i]))+'">🔊</button></div>':'<p class="mini">Aún no has girado.</p>')+'</div><p class="mini">Preguntas usadas: '+g.used.length+' de '+n+'</p></div></div>'};
const rlSpin=k=>{const p=PG18[k],g=J18['rl'+k],n=p.rul.length,free=[...Array(n).keys()].filter(i=>!g.used.includes(i));if(!free.length){g.used=[];return rlSpin(k)}
 const i=free[Math.floor(Math.random()*free.length)],a=360/n,target=360-(i+.5)*a,base=g.rot-(g.rot%360);g.rot=base+360*5+target+(target<=(g.rot%360)?360:0);g.i=-1;
 const w=document.querySelector('#pgp-'+CSS.escape(k)+' .rlw');if(w){w.style.transform='rotate('+g.rot+'deg)'}const btn=document.querySelector('[data-act=rlgo][data-k="'+CSS.escape(k)+'"]');if(btn)btn.disabled=true;
 setTimeout(()=>{g.i=i;g.used.push(i);pgRe(k)},window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches?50:2700)};
/* --- ahorcado --- */
const AHL='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
const ahNorm=c=>c==='Ñ'||c==='ñ'?'Ñ':xFold(c).toUpperCase();
const ahIsL=c=>/^[A-ZÑ]$/.test(ahNorm(c));
const ahNew=k=>{const p=PG18[k],g=J18['ah'+k]||{n:-1,pts:0,won:0},L=p.voc.filter(v=>/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]{3,22}$/.test(v[0])&&v[0].replace(/^(el|la|los|las|un|una|lo)\s+/i,'').split(' ').length<=2);g.n=(g.n+1)%Math.max(1,L.length);const ord=xMix(L.map((x,i)=>i),xRng(hs(k)));const v=L[ord[g.n]]||p.voc[0];g.w=v[0].replace(/^(el|la|los|las|un|una|lo)\s+/i,'');g.d=v[1];g.hit=[];g.miss=[];g.end=0;J18['ah'+k]=g;return g};
const ahHTML=k=>{const g=J18['ah'+k]&&J18['ah'+k].w?J18['ah'+k]:ahNew(k),W=[...g.w.toUpperCase()],e=g.miss.length,lost=e>=6,won=W.every(c=>!ahIsL(c)||g.hit.includes(ahNorm(c)));
 const fig=['<circle cx="70" cy="34" r="11"/>','<line x1="70" y1="45" x2="70" y2="80"/>','<line x1="70" y1="55" x2="56" y2="68"/>','<line x1="70" y1="55" x2="84" y2="68"/>','<line x1="70" y1="80" x2="58" y2="98"/>','<line x1="70" y1="80" x2="82" y2="98"/>'];
 return '<div class="ah"><svg viewBox="0 0 110 112" class="ahsvg" role="img" aria-label="Fallos: '+e+' de 6"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><line x1="10" y1="106" x2="100" y2="106"/><line x1="28" y1="106" x2="28" y2="8"/><line x1="26" y1="8" x2="72" y2="8"/><line x1="70" y1="8" x2="70" y2="22"/>'+fig.slice(0,e).join('')+'</g></svg>'
  +'<div class="ahr"><p class="ahw" aria-live="polite">'+W.map(c=>c===' '?'<span class="ahsp"> </span>':!ahIsL(c)?'<span>'+esc(c)+'</span>':'<span>'+(g.hit.includes(ahNorm(c))||lost?esc(c):'_')+'</span>').join('')+'</p><p class="mini"><b>Pista:</b> '+esc(g.d)+'</p>'
  +(won?'<p class="fb ok">¡Muy bien! Era «'+esc(g.w)+'». +8 puntos.</p>':lost?'<p class="fb bad">¡Oh! La palabra era «'+esc(g.w)+'».</p>':'<p class="mini">Fallos: '+e+' de 6'+(g.miss.length?' · '+g.miss.join(' '):'')+'</p>')
  +'<div class="ahk" role="group" aria-label="Letras">'+AHL.map(l=>'<button type="button" data-act="ahl" data-k="'+esc(k)+'" data-l="'+l+'"'+(g.hit.includes(l)||g.miss.includes(l)||won||lost?' disabled':'')+'>'+l+'</button>').join('')+'</div><div class="row"><button type="button" class="btn ghost" data-act="ahnext" data-k="'+esc(k)+'">Otra palabra</button></div></div></div>'};
const ahLetter=(k,l)=>{const g=J18['ah'+k];if(!g||g.end)return;const W=[...g.w.toUpperCase()].map(ahNorm);if(g.hit.includes(l)||g.miss.includes(l))return;if(W.includes(l))g.hit.push(l);else g.miss.push(l);
 const won=[...g.w.toUpperCase()].every(c=>!ahIsL(c)||g.hit.includes(ahNorm(c)));if(won){g.end=1;addPts(8,'¡Palabra adivinada!')}else if(g.miss.length>=6)g.end=1;if(g.end)rgEj('ahorcado',k,esc(g.d),'Letras probadas: '+g.hit.concat(g.miss).join(' ')+' · fallos: '+g.miss.length,esc(g.w),won);pgRe(k)};
/* --- línea del tiempo --- */
const crHTML=k=>{const p=PG18[k],g=J18['cr'+k]||(J18['cr'+k]={ord:xMix(p.tl.map((x,i)=>i),xRng(hs(k)+7)),chk:0});
 return '<div class="cr"><p class="mini">Ordena los hechos del más antiguo al más reciente con las flechas y toca «Comprobar».</p><ol class="crl">'+g.ord.map((i,j)=>{const ok=g.chk&&i===j;return '<li class="'+(g.chk?(ok?'ok':'bad'):'')+'"><span class="crt">'+(g.chk?'<b>'+esc(p.tl[i][0])+'</b> · ':'')+p.tl[i][1]+'</span><span class="crb"><button type="button" class="tb" data-act="crmv" data-k="'+esc(k)+'" data-j="'+j+'" data-d="-1" aria-label="Subir"'+(j===0?' disabled':'')+'>▲</button><button type="button" class="tb" data-act="crmv" data-k="'+esc(k)+'" data-j="'+j+'" data-d="1" aria-label="Bajar"'+(j===g.ord.length-1?' disabled':'')+'>▼</button></span></li>'}).join('')+'</ol>'
  +'<div class="row"><button type="button" class="btn" data-act="crchk" data-k="'+esc(k)+'">Comprobar</button><button type="button" class="btn ghost" data-act="crmix" data-k="'+esc(k)+'">Mezclar otra vez</button></div>'+(g.chk?'<p class="fb '+(g.ord.every((i,j)=>i===j)?'ok">¡Orden perfecto! +10 puntos.':'bad">Hay hechos fuera de su sitio: fíjate en las fechas y vuelve a intentarlo.')+'</p>':'')+'</div>'};
/* --- juego de rol --- */
const rpHTML=k=>{const p=PG18[k],r=p.rol,g=J18['rp'+k]||(J18['rp'+k]={a:0,b:0,t:0});
 return '<div class="rp"><p class="rps"><b>Situación:</b> '+r.s+'</p><div class="rpc"><div class="rpcard"><p class="rpn">Personaje A</p>'+(g.a?'<p>'+r.a+'</p>':'<button type="button" class="btn" data-act="rpshow" data-k="'+esc(k)+'" data-w="a">Ver la tarjeta A</button>')+'</div><div class="rpcard"><p class="rpn">Personaje B</p>'+(g.b?'<p>'+r.b+'</p>':'<button type="button" class="btn" data-act="rpshow" data-k="'+esc(k)+'" data-w="b">Ver la tarjeta B</button>')+'</div></div>'
  +'<div class="row"><button type="button" class="btn ghost" data-act="rptime" data-k="'+esc(k)+'">⏱ Cronómetro de 4 minutos</button><span class="rptm" aria-live="polite">'+(g.t?g17Clock(g.t):'')+'</span></div>'
  +'<p class="mini"><b>Para evaluar:</b> '+(r.ev||'¿Se ha entendido la situación? ¿Han usado el vocabulario de la sesión? ¿Han reaccionado a lo que decía la otra persona?')+'</p></div>'};
const pgRe=k=>{const el=document.getElementById('pgp-'+k);if(!el)return;const t=(J18[k]&&J18[k].tab)||(pgTabs(PG18[k])[0]||[])[0];el.innerHTML=pgPane(k,t);try{g17Mount()}catch(e){}};
const pgPaper=k=>{const p=PG18[k];return '<article class="paper">'+pHead(p.sec||'Programación',p.lv,p.t,true)+(p.sub?'<p class="pmeta">'+p.sub+'</p>':'')+(p.obj?'<p><b>Objetivos:</b> '+p.obj.join(' · ')+'</p>':'')+'<h3>Secuencia ('+(p.min||50)+' min)</h3><ol>'+pgSecs(p).map(s=>'<li><b>'+s[0]+'</b> ('+s[1]+' min): '+s[2]+'</li>').join('')+'</ol>'
 +(p.tx?'<h3>Texto</h3>'+p.tx.map(x=>'<p>'+x+'</p>').join(''):'')+(p.voc?'<h3>Vocabulario</h3><p>'+p.voc.map(v=>'<b>'+esc(v[0])+'</b>: '+esc(v[1])).join(' · ')+'</p>':'')
 +(p.rul?'<h3>Preguntas para la ruleta</h3><ol>'+p.rul.map(x=>'<li>'+x+'</li>').join('')+'</ol>':'')+(p.q?'<h3>Cuestionario</h3><ol>'+p.q.map(q=>'<li>'+q.q+'<br>'+q.o.map((o,i)=>'abc'[i]+') '+o).join(' &nbsp; ')+'</li>').join('')+'</ol>':'')
 +(p.tl?'<h3>Línea del tiempo (ordena)</h3><ul>'+xMix(p.tl,xRng(9)).map(x=>'<li>'+x[1]+' · ________</li>').join('')+'</ul>':'')+(p.rol?'<h3>Juego de rol</h3><p><b>Situación:</b> '+p.rol.s+'</p><p><b>A:</b> '+p.rol.a+'</p><p><b>B:</b> '+p.rol.b+'</p>':'')
 +(p.ind?'<h3>Tarea individual</h3><p>'+p.ind+'</p>':'')+(p.grp?'<h3>Tarea en grupo</h3><p>'+p.grp+'</p>':'')+(p.tk?'<h3>Tareas por niveles</h3><ol>'+p.tk.map(t=>'<li>'+t+'</li>').join('')+'</ol>':'')+'<div class="plines"></div>'
 +(p.q?'<p class="mini">Soluciones del cuestionario: '+p.q.map((q,i)=>(i+1)+' '+q.o[q.c]).join(' · ')+'</p>':'')+'<footer class="pf">ELEnautas</footer></article>'};
const pg18act=(a,b)=>{const k=b.dataset.k;
 if(a==='pgtab'){J18[k]=J18[k]||{};J18[k].tab=b.dataset.t;$$('[data-act=pgtab][data-k="'+CSS.escape(k)+'"]').forEach(x=>x.setAttribute('aria-selected',x===b));pgRe(k);return true}
 if(a==='pgprint'){PZ={html:pgPaper(k)};drawPZ();return true}
 if(a==='rlgo'){rlSpin(k);return true}
 if(a==='rlreset'){J18['rl'+k]={rot:0,i:-1,used:[]};pgRe(k);return true}
 if(a==='rlok'){addPts(5,'¡Respuesta de ruleta!');b.disabled=true;b.textContent='✔ +5';return true}
 if(a==='ahl'){ahLetter(k,b.dataset.l);return true}
 if(a==='ahnext'){ahNew(k);pgRe(k);return true}
 if(a==='crmv'){const g=J18['cr'+k],j=+b.dataset.j,d=+b.dataset.d;[g.ord[j],g.ord[j+d]]=[g.ord[j+d],g.ord[j]];g.chk=0;pgRe(k);const nb=document.querySelector('[data-act=crmv][data-k="'+CSS.escape(k)+'"][data-j="'+(j+d)+'"][data-d="'+d+'"]');if(nb&&!nb.disabled)nb.focus();return true}
 if(a==='crchk'){const g=J18['cr'+k];g.chk=1;{const tl=PG18[k].tl,tx=i=>tl[i][0]+' '+tl[i][1];rgEj('línea del tiempo',k,'Ordena los hechos',g.ord.map(i=>rgTx(tx(i))).join(' / '),tl.map((x,i)=>tx(i)).join(' / '),g.ord.every((i,j)=>i===j))}if(g.ord.every((i,j)=>i===j)&&!g.pts){g.pts=1;addPts(10,'¡Línea del tiempo completa!')}pgRe(k);return true}
 if(a==='crmix'){J18['cr'+k]={ord:xMix(PG18[k].tl.map((x,i)=>i),xRng(Date.now()%99991)),chk:0};pgRe(k);return true}
 if(a==='rpshow'){J18['rp'+k][b.dataset.w]=1;pgRe(k);return true}
 if(a==='rptime'){const g=J18['rp'+k];clearInterval(g.iv);g.t=240;g.iv=setInterval(()=>{g.t--;const s=document.querySelector('#pgp-'+CSS.escape(k)+' .rptm');if(!s){clearInterval(g.iv);return}s.textContent=g.t>0?g17Clock(g.t):'¡Tiempo!';if(g.t<=0){clearInterval(g.iv);hush();speak('Se acabó el tiempo.')}},1000);pgRe(k);return true}
 return false};
document.addEventListener('keydown',ev=>{const t=ev.target;if(!t||!t.closest)return;const ah=t.closest('.ah');if(!ah||ev.ctrlKey||ev.metaKey||ev.altKey)return;const l=ev.key.length===1?ahNorm(ev.key):'';if(!/^[A-ZÑ]$/.test(l))return;const pg=t.closest('.pg18');if(!pg)return;ev.preventDefault();ahLetter(pg.dataset.k,l)});
/* Fuente para las 30 actividades automáticas de cada programación */
const pgSrc=k=>{const p=PG18[k];if(!p)return null;return {t:p.t,lv:p.lv,txt:(p.tx||[]).map(xStrip).concat(p.h||[]),voc:(p.voc||[]).map(v=>[v[0],v[1]]),words:(p.voc||[]).map(v=>v[0]),vid:(p.vid&&p.vid[0]&&p.vid[0][1])||p.t}};
X30R.push({sel:'.pg18[data-k]:not([data-nox])',key:el=>'pg-'+el.dataset.k,src:k=>pgSrc(k.slice(3))});
