/* ELEnautas · Gramática inductiva: lecciones, ejercicios nuevos (clasificar arrastrando, formular la regla, repetir en voz alta) y contrarreloj */
/* ===== v28 · Gramática inductiva: observa, descubre, formula la regla, compruébala, practica y juega ===== */
const GIM=Object.fromEntries(GIND.map(g=>[g.id,g]));
const GILV=['A1','A2','B1','B2','C1','C2'];
const GI28T={cl:1,rg:1,rp:1};
const giLv=g=>g.id.slice(0,2).toUpperCase();
const giT=g=>{let c=null;try{c=gcGet(g.id)}catch(e){}return xStrip(c?c.t:g.id)};
const giPc=g=>String(g.pc||'').replace(/^PCIC (A1|A2|B1|B2|C1|C2) · /,'');
const giHi=s=>esc(s).replace(/\{([^{}]+)\}/g,'<mark class="gi28m">$1</mark>');
const giPlain=s=>String(s).replace(/[{}]/g,'');
const giAlt=x=>String(x).split('|').map(s=>s.trim()).filter(Boolean);
const giFill=(s,a)=>s.replace('___',giAlt(a)[0]);
const giNw=s=>s.split(' ').length;
const giOkO=s=>{const n=giNw(s);return n>=5&&n<=12&&!/^[¿¡]/.test(s)&&!/[;:—()«»"]/.test(s)};
const giStepN={d:'Descubre',r:'Formula la regla',p:'Practica'};

/* ---------- ejercicios de cada lección ---------- */
const gi28Items=g=>{const k='gi-'+g.id;if(X30C[k])return X30C[k].L;const r=xRng(hs(k)),lv=giLv(g),L=[],O=g.obs.map(giPlain);
 g.q.forEach((q,i)=>{const o=xMix(q[1],r);L.push({st:'d',lab:'Descubre '+(i+1),ins:'Vuelve a mirar las frases y responde.',q:esc(q[0]),o,c:o.indexOf(q[1][0]),ex:'<p>'+esc(q[2])+'</p>',lv})});
 const gaps=[...g.regla.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1]),rule=g.regla.replace(/\[([^\]]+)\]/g,'$1');
 L.push({st:'r',ty:'rg',lab:'Tu regla',ins:'Completa la regla con lo que has descubierto.',parts:g.regla.split(/\[[^\]]+\]/),gaps,opts:xMix([...new Set(gaps.concat(g.rx))],r),ans:rule,ex:'<p>'+esc(rule)+'</p><p class="mini">Abre «Comprueba tu regla» para leer la explicación completa.</p>',lv});
 const C=g.cl;L.push({st:'p',ty:'cl',lab:'Clasifica',ins:'Arrastra cada elemento a su caja. También puedes tocar un elemento y después la caja.',bx:[C[0],C[1]],w:xMix(C[2].map(x=>[x,1]).concat(C[3].map(x=>[x,2])),r),ans:C[0]+': '+C[2].join(', ')+' / '+C[1]+': '+C[3].join(', '),ex:'<p><b>'+esc(C[0])+':</b> '+esc(C[2].join(', '))+'.</p><p><b>'+esc(C[1])+':</b> '+esc(C[3].join(', '))+'.</p>',lv});
 const I=g.it,why=x=>'<p><b>'+esc(giFill(x[0],x[1]))+'</b></p><p>'+esc(x[3])+'</p>';
 const mc=(x,lab,ins)=>{const a=giAlt(x[1])[0],o=xMix([a].concat(x[2]),r);return {st:'p',lab,ins,q:esc(x[0]),o,c:o.indexOf(a),ex:why(x),lv}};
 [0,1,2].forEach(j=>{if(I[j])L.push(mc(I[j],'Elige','Elige la forma correcta.'))});
 [3,4,5].forEach(j=>{const x=I[j];if(x)L.push({st:'p',ty:'gp',lab:'Escribe',ins:'Escribe la forma que falta.',q:esc(x[0]),a:giAlt(x[1]),ex:why(x),lv})});
 [6,7].forEach(j=>{const x=I[j];if(!x)return;const e=mc(x,'Escucha y elige','Escucha la frase y elige la forma que oyes.');e.say=giFill(x[0],x[1]);e.q='';e.ty='ls';L.push(e)});
 g.err.forEach(x=>{const o=xMix([x[1],x[0]],r);L.push({st:'p',lab:'¿Cuál está bien?',ins:'Una de las dos frases tiene un error. Elige la correcta.',o,c:o.indexOf(x[1]),ex:'<p>✗ '+esc(x[0])+'<br>✓ <b>'+esc(x[1])+'</b></p><p>'+esc(x[2])+'</p>',lv})});
 const OK=O.filter(giOkO),so=OK[hs(k+'o')%OK.length]||O[0];
 if(so){const t=xToks(so);L.push({st:'p',ty:'or',lab:'Ordena',ins:'Ordena las palabras para formar una de las frases de la lección.',w:xMix(t,r),ans:t.join(' '),ex:'<p>'+esc(so)+'</p>',lv})}
 const half=s=>{const w=s.split(' '),c=Math.ceil(w.length/2);return [w.slice(0,c).join(' ')+' …','… '+w.slice(c).join(' ')]},H=[],seenE=new Set(),seenS=new Set();
 xMix(OK.filter(s=>s!==so),r).concat(so?[so]:[]).forEach(s=>{const p=half(s),a=xNorm(p[0]),b=xNorm(p[1]);if(H.length<4&&!seenE.has(b)&&!seenS.has(a)){seenE.add(b);seenS.add(a);H.push(s)}});
 if(H.length>=3){const P=H.map(half),R=xMix(P.map(p=>p[1]),r);
  L.push({st:'p',ty:'mt',lab:'Relaciona',ins:'Une el principio y el final de cada frase.',L:P.map(p=>p[0]),R,c:P.map(p=>R.indexOf(p[1])),ex:'<ul>'+H.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>',lv})}
 const D=O.filter(s=>s!==so&&giNw(s)>=6&&giNw(s)<=16),dc=D[hs(k+'d')%(D.length||1)]||O.find(s=>giNw(s)>=6)||O[0];
 L.push({st:'p',ty:'dc',lab:'Dictado',ins:'Escucha y escribe la frase. Puedes oírla todas las veces que necesites.',say:dc,a:[dc],long:1,ex:'<p>'+esc(dc)+'</p>',lv});
 const rp=O.filter(s=>s!==dc&&s!==so)[hs(k+'r')%Math.max(1,O.length-2)]||O[1]||O[0];
 L.push({st:'p',ty:'rp',lab:'Repite',ins:'Escucha, repite en voz alta imitando la entonación y, si quieres, grábate o compruébalo con el micrófono.',q:esc(rp),say:rp,ck:['La he escuchado y repetido tres veces.','He imitado las pausas y la entonación.'],ex:'<p>'+giHi(g.obs[O.indexOf(rp)])+'</p><p class="mini">Repetir en voz alta (la técnica de la sombra) fija la forma y el ritmo de la frase.</p>',lv});
 L.push({st:'p',ty:'vd',lab:'Vídeo',ins:'Vídeo con guía de visionado',q:'Busca un vídeo que explique «'+esc(giT(g))+'» y míralo con esta guía.',url:yt(g.vid),ck:['Primer visionado: ¿coincide la explicación con tu regla?','Copia tres ejemplos del vídeo que sigan la regla.','Anota una excepción o un caso especial que mencionen.','Explica la regla a un compañero (o en voz alta) en un minuto.'],ex:'<p><b>Tu regla:</b> '+esc(rule)+'</p><p class="mini">Los vídeos se abren en YouTube. Elige un canal fiable: un profesor de ELE, una universidad, el Instituto Cervantes o una televisión pública.</p>',lv});
 const big=/^C/.test(lv)?[60,150,2]:/^B/.test(lv)?[45,120,1]:[25,90,0];
 L.push({st:'p',ty:'pr',lab:'Escribe tu texto',ins:'Expresión escrita · '+lv,q:esc(g.pr),mn:big[0],mx:big[1],cn:big[2],ck:['He usado la estructura de la lección al menos tres veces.','He revisado la concordancia y las terminaciones.','He leído mi texto en voz alta antes de darlo por terminado.'],ex:'<p><b>Recuerda la regla:</b> '+esc(rule)+'</p><p class="mini">Pide a tu profesor o a Eñe, el asistente, que revise tu texto.</p>',lv});
 X30C[k]={S:{t:giT(g),lv},L};return L};
const gi28Done=g=>{const L=gi28Items(g),d=x30Done('gi-'+g.id);return [d.filter(i=>i<L.length).length,L.length]};

/* ---------- cuerpo de los ejercicios nuevos ---------- */
const gi28Body=(k,i,e)=>{
 if(e.ty==='rg')return '<p class="gi28rg">'+e.parts.map((p,j)=>esc(p)+(j<e.gaps.length?'<select class="gi28sel" data-j="'+j+'" aria-label="Hueco '+(j+1)+'"><option value="">…</option>'+e.opts.map(o=>'<option>'+esc(o)+'</option>').join('')+'</select>':'')).join('')+'</p>'+x30Btns(1);
 if(e.ty==='cl'){const chip=(w,j)=>'<button type="button" class="gi28chip" data-act="x30chip" data-g="'+w[1]+'" data-j="'+j+'" aria-pressed="false">'+esc(w[0])+'</button>';
  const zone=(z,lab,inner,cls)=>'<div class="gi28z'+(cls||'')+'" data-z="'+z+'"><button type="button" class="gi28zh" data-act="x30zone" data-z="'+z+'">'+esc(lab)+'</button><div class="gi28zi">'+inner+'</div></div>';
  return '<div class="gi28cl">'+zone(0,'Sin clasificar',e.w.map(chip).join(''),' gi28pool')+'<div class="gi28bxs">'+zone(1,e.bx[0],'')+zone(2,e.bx[1],'')+'</div></div>'+x30Btns(1,'<button type="button" class="btn ghost" data-act="x30clreset">Empezar de nuevo</button>')}
 if(e.ty==='rp'){const mic=!!(window.SpeechRecognition||window.webkitSpeechRecognition),rec=!!(navigator.mediaDevices&&window.MediaRecorder);
  return '<div class="row gi28rpb"><button type="button" class="btn ghost" data-act="x30slow">🐢 Más despacio</button>'+(rec?'<button type="button" class="btn ghost" data-act="x30rec">🎙️ Grabarme</button>':'')+(mic?'<button type="button" class="btn ghost" data-act="x30mic">🎤 Comprobar con el micrófono</button>':'')+'</div><div class="gi28aud"></div>'+x30Cks(e.ck)+x30Btns(1,'','Hecho')}
 return ''};

/* ---------- acciones de los ejercicios nuevos ---------- */
let GI28R=null;
const gi28RecStop=()=>{if(GI28R&&GI28R.mr&&GI28R.mr.state!=='inactive'){try{GI28R.mr.stop()}catch(e){}}};
const gi28Act=(a,b,card,k,i,e)=>{
 if(a==='x30chip'){if(b._nod){const t=b._nod;b._nod=0;if(Date.now()-t<350)return}const on=b.getAttribute('aria-pressed')!=='true';$$('.gi28chip',card).forEach(c=>c.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',String(on));b.classList.remove('wrong');return}
 if(a==='x30zone'){const c=$('.gi28chip[aria-pressed="true"]',card);if(!c){toast('Primero toca un elemento y después la caja.');return}gi28Put(c,b.closest('.gi28z'));c.setAttribute('aria-pressed','false');return}
 if(a==='x30clreset'){const p=$('.gi28pool .gi28zi',card);$$('.gi28chip',card).forEach(c=>{c.classList.remove('wrong','right');c.setAttribute('aria-pressed','false');p.appendChild(c)});$('.x30fb',card).textContent='';return}
 if(a==='x30slow'){try{apPlay([{t:e.say,vz:vzUse()?vzId():null,r:.7}])}catch(er){speak(e.say)}return}
 if(a==='x30rec'){if(GI28R&&GI28R.mr&&GI28R.mr.state==='recording'){gi28RecStop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder){toast('Tu navegador no permite grabar audio.');return}
  navigator.mediaDevices.getUserMedia({audio:true}).then(st=>{const mr=new MediaRecorder(st),ch=[];GI28R={mr,b};mr.ondataavailable=ev=>{if(ev.data&&ev.data.size)ch.push(ev.data)};
   mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());clearTimeout(GI28R&&GI28R.t);b.textContent='🎙️ Grabarme otra vez';const box=$('.gi28aud',card);if(box&&ch.length){const old=$('audio',box);if(old&&old.src)try{URL.revokeObjectURL(old.src)}catch(er){}box.innerHTML='<p class="mini">Tu grabación (solo está en tu navegador, no se envía a ningún sitio):</p><audio controls src="'+URL.createObjectURL(new Blob(ch,{type:mr.mimeType||'audio/webm'}))+'"></audio>'}GI28R=null};
   mr.start();b.textContent='⏹️ Parar la grabación';GI28R.t=setTimeout(gi28RecStop,20000)}).catch(()=>toast('No se ha podido usar el micrófono. Revisa el permiso del navegador.'));return}
 if(a==='x30mic'){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('Tu navegador no reconoce la voz. Prueba con Chrome o Edge.');return}
  let rc;try{rc=new SR()}catch(er){toast('Tu navegador no reconoce la voz.');return}rc.lang='es-ES';rc.interimResults=false;rc.maxAlternatives=3;const t0=b.textContent;b.textContent='🎤 Te escucho…';b.disabled=true;
  rc.onresult=ev=>{const alts=[...ev.results[0]].map(x=>x.transcript),A=xNorm(e.say).split(' ');let best=0,bt=alts[0]||'';alts.forEach(t=>{const G=xFold(t).split(' '),n=A.filter(w=>G.includes(xFold(w))).length/A.length;if(n>best){best=n;bt=t}});
   const pc=Math.round(best*100);x30Reg(k,i,e,'(micrófono) '+bt,best>=.8);if(best>=.8){x30Fb(card,1,'¡Muy bien! He entendido «'+esc(bt)+'» ('+pc+' %).');x30Solve(card,k,i);gi28Prog()}else x30Fb(card,0,'He entendido «'+esc(bt)+'»: coincide el '+pc+' % de la frase. Escúchala otra vez y vuelve a probar.')};
  rc.onerror=ev=>{x30Fb(card,0,ev&&ev.error==='not-allowed'?'No tengo permiso para usar el micrófono.':'No te he oído bien. Inténtalo otra vez.')};rc.onend=()=>{b.textContent=t0;b.disabled=false};try{rc.start()}catch(er){b.textContent=t0;b.disabled=false}return}
 if(a!=='x30chk')return;
 if(e.ty==='rg'){const s=$$('.gi28sel',card),ok=s.every((x,j)=>x.value===e.gaps[j]);s.forEach((x,j)=>x.classList.toggle('wrong',x.value!==''&&x.value!==e.gaps[j]));if(s.some(x=>!x.value)){x30Fb(card,0,'Te falta completar algún hueco.');return}
  x30Reg(k,i,e,s.map(x=>x.value).join(' / '),ok);if(ok){x30Fb(card,1,'¡Eso es! Has formulado la regla.');x30Solve(card,k,i);const d=$('#gi28exp');if(d)d.open=true}else x30Fb(card,0,'Hay algún hueco que no encaja (en rojo). Vuelve a mirar las frases.');return}
 if(e.ty==='cl'){const C=$$('.gi28chip',card),left=$$('.gi28pool .gi28chip',card).length;if(left){x30Fb(card,0,left===1?'Todavía queda 1 elemento sin clasificar.':'Todavía quedan '+left+' elementos sin clasificar.');return}
  let bad=0;C.forEach(c=>{const z=c.closest('.gi28z').dataset.z,ok=z===c.dataset.g;c.classList.toggle('wrong',!ok);c.classList.toggle('right',ok);if(!ok)bad++});
  x30Reg(k,i,e,['1','2'].map(z=>e.bx[+z-1]+': '+$$('.gi28z[data-z="'+z+'"] .gi28chip',card).map(c=>c.textContent).join(', ')).join(' / '),!bad);
  if(!bad){x30Fb(card,1,'¡Todo en su sitio!');x30Solve(card,k,i)}else x30Fb(card,0,bad+(bad===1?' elemento está':' elementos están')+' en la caja equivocada (en rojo). Muévelos y comprueba otra vez.');return}
 if(e.ty==='rp'){const cks=$$('.x30ck',card);if(cks.every(c=>c.checked)){x30Reg(k,i,e,'Repetición completada',null);x30Fb(card,1,'¡Muy bien!');x30Solve(card,k,i)}else x30Fb(card,0,'Marca cada paso cuando lo hayas hecho, o compruébalo con el micrófono.')}};
const gi28Put=(c,z)=>{if(!z)return;const box=$('.gi28zi',z);if(box){box.appendChild(c);c.classList.remove('wrong','right')}};

/* arrastrar con ratón o con el dedo */
let GI28D=null;
document.addEventListener('pointerdown',ev=>{const c=ev.target.closest&&ev.target.closest('.gi28chip');if(!c||ev.button>0)return;GI28D={c,x:ev.clientX,y:ev.clientY,on:false,id:ev.pointerId}});
document.addEventListener('pointermove',ev=>{const d=GI28D;if(!d||ev.pointerId!==d.id)return;const dx=ev.clientX-d.x,dy=ev.clientY-d.y;
 if(!d.on){if(Math.abs(dx)+Math.abs(dy)<8)return;d.on=true;d.c.classList.add('drag');try{d.c.setPointerCapture(d.id)}catch(e){}}
 d.c.style.transform='translate('+dx+'px,'+dy+'px)';const el=document.elementFromPoint(ev.clientX,ev.clientY),z=el&&el.closest('.gi28z'),card=d.c.closest('.x30c');$$('.gi28z.over',card).forEach(x=>{if(x!==z)x.classList.remove('over')});if(z&&card&&card.contains(z))z.classList.add('over');ev.preventDefault()},{passive:false});
const gi28Drop=ev=>{const d=GI28D;GI28D=null;if(!d||!d.on)return;const card=d.c.closest('.x30c');d.c.classList.remove('drag');d.c.style.transform='';d.c._nod=Date.now();$$('.gi28z.over',card).forEach(x=>x.classList.remove('over'));
 if(ev.type==='pointercancel')return;const el=document.elementFromPoint(ev.clientX,ev.clientY),z=el&&el.closest('.gi28z');if(z&&card&&card.contains(z)){gi28Put(d.c,z);$$('.gi28chip',card).forEach(c=>c.setAttribute('aria-pressed','false'))}};
document.addEventListener('pointerup',gi28Drop);document.addEventListener('pointercancel',gi28Drop);

/* ---------- contrarreloj ---------- */
let GIG=null;
const gi28Pool=g=>{const r=Math.random,Q=[];
 g.it.forEach(x=>{const a=giAlt(x[1])[0],o=xMix([a].concat(x[2]),r);Q.push({q:esc(x[0]).replace('___','<span class="x30gap">_____</span>'),o,c:o.indexOf(a),w:giFill(x[0],x[1])})});
 const C=g.cl;C[2].forEach(x=>Q.push({q:'¿En qué caja va <b>«'+esc(x)+'»</b>?',o:[C[0],C[1]],c:0,w:x+' → '+C[0]}));C[3].forEach(x=>Q.push({q:'¿En qué caja va <b>«'+esc(x)+'»</b>?',o:[C[0],C[1]],c:1,w:x+' → '+C[1]}));
 g.err.forEach(x=>{Q.push({q:'¿Está bien? <b>«'+esc(x[0])+'»</b>',o:['Está bien','Tiene un error'],c:1,w:x[1]});Q.push({q:'¿Está bien? <b>«'+esc(x[1])+'»</b>',o:['Está bien','Tiene un error'],c:0,w:x[1]})});
 return xMix(Q,r)};
const gi28Stop=()=>{if(GIG&&GIG.iv)clearInterval(GIG.iv);if(GIG)GIG.iv=0};
const gi28Game=()=>{const o=$('#gi28game');if(!o||!GIG)return;const g=GIM[GIG.id],best=(S.gi28b||{})[GIG.id]||0;
 if(GIG.st==='ini'){o.innerHTML='<p>Responde todas las preguntas que puedas en <b>60 segundos</b>. Tienes <b>3 vidas</b>; cada acierto suma 10 puntos y las rachas dan puntos extra.</p><p class="gi28rec">🏆 Tu récord: <b>'+best+'</b> puntos</p><button type="button" class="btn" data-act="gi28go">⏱️ Empezar el reto</button>';return}
 if(GIG.st==='fin'){const nr=GIG.pts>0&&GIG.pts>=best&&GIG.nuevo;o.innerHTML='<p class="gi28big">'+(GIG.pts>=100?'🥇':GIG.pts>=60?'🥈':'🥉')+' <b>'+GIG.pts+'</b> puntos</p><p>'+GIG.ok+' aciertos y '+GIG.ko+' fallos'+(nr?' · <b>¡nuevo récord!</b>':' · récord: '+best)+'.</p>'+(GIG.rev.length?'<details><summary>Repasa tus fallos</summary><ul>'+GIG.rev.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></details>':'')+'<button type="button" class="btn" data-act="gi28go">🔁 Jugar otra vez</button>';return}
 const q=GIG.Q[GIG.i%GIG.Q.length],left=Math.max(0,GIG.end-Date.now());
 o.innerHTML='<div class="gi28hud"><span>⏱️ <b class="gi28t">'+Math.ceil(left/1000)+'</b> s</span><span>'+'❤️'.repeat(GIG.lives)+'🤍'.repeat(3-GIG.lives)+'</span><span>⭐ <b>'+GIG.pts+'</b>'+(GIG.streak>=3?' · 🔥 '+GIG.streak:'')+'</span></div><div class="gi28bar"><i style="width:'+(left/600)+'%"></i></div><p class="x30q gi28q">'+q.q+'</p><div class="x30o">'+q.o.map((x,j)=>'<button type="button" class="x30opt" data-act="gi28a" data-o="'+j+'">'+esc(x)+'</button>').join('')+'</div><p class="x30fb" aria-live="polite"></p>'};
const gi28End=()=>{gi28Stop();if(!GIG||GIG.st!=='on')return;GIG.st='fin';S.gi28b=S.gi28b||{};const best=S.gi28b[GIG.id]||0;GIG.nuevo=GIG.pts>best;if(GIG.nuevo)S.gi28b[GIG.id]=GIG.pts;
 try{rgEj('gramática inductiva · contrarreloj','gi-'+GIG.id,'Contrarreloj: '+giT(GIM[GIG.id]),GIG.pts+' puntos ('+GIG.ok+' aciertos, '+GIG.ko+' fallos)','',null)}catch(e){}
 S.gi28w=S.gi28w||{};if(GIG.pts>=80&&!S.gi28w[GIG.id]){S.gi28w[GIG.id]=1;addPts(10,'¡Reto superado! +10 puntos')}else save();gi28Game()};
const gi28act=(a,b)=>{
 if(a==='gi28l'){S.gi28l=b.dataset.l;save();renderGI28();refo('.gi28lvs button[data-l="'+S.gi28l+'"]');return true}
 if(a==='gi28all'){const g=GIM[b.dataset.g];if(!g)return true;const T=g.obs.map(giPlain);try{apPlay(T.map(t=>({t,vz:vzUse()?vzId():null,g:500})))}catch(e){speak(T.join(' '))}return true}
 if(a==='gi28go'){const o=$('#gi28game');if(!o)return true;gi28Stop();GIG={id:o.dataset.g,st:'on',Q:gi28Pool(GIM[o.dataset.g]),i:0,pts:0,ok:0,ko:0,lives:3,streak:0,rev:[],end:Date.now()+60000,lock:false};
  GIG.iv=setInterval(()=>{const gm=$('#gi28game'),t=gm&&$('.gi28t',gm),bar=gm&&$('.gi28bar i',gm);if(!GIG)return;if(!gm||!gm.offsetParent||!t){gi28Stop();GIG=null;return}const left=Math.max(0,GIG.end-Date.now());t.textContent=Math.ceil(left/1000);if(bar)bar.style.width=(left/600)+'%';if(!left)gi28End()},250);gi28Game();return true}
 if(a==='gi28a'){if(!GIG||GIG.st!=='on'||GIG.lock)return true;const q=GIG.Q[GIG.i%GIG.Q.length],j=+b.dataset.o,ok=j===q.c,o=$('#gi28game');GIG.lock=true;
  $$('.x30opt',o).forEach((x,m)=>{x.classList.toggle('right',m===q.c);x.classList.toggle('wrong',m===j&&!ok)});
  if(ok){GIG.ok++;GIG.streak++;GIG.pts+=10+(GIG.streak>=3?5:0)}else{GIG.ko++;GIG.streak=0;GIG.lives--;GIG.rev.push(q.w)}
  const f=$('.x30fb',o);if(f){f.className='x30fb '+(ok?'good':'bad');f.textContent=ok?(GIG.streak>=3?'¡Racha de '+GIG.streak+'! +15':'¡Bien! +10'):'Era: '+q.w}
  setTimeout(()=>{if(!GIG||GIG.st!=='on')return;GIG.lock=false;GIG.i++;if(GIG.lives<=0||Date.now()>=GIG.end)gi28End();else gi28Game()},ok?450:1300);return true}
 return false};

/* ---------- páginas ---------- */
const gi28Card=g=>{const lv=giLv(g),[d,n]=gi28Done(g);return '<a class="gi28c'+(d>=n?' done':'')+'" href="#gi-'+g.id+'" style="--c:'+GL[lv].c+'"><span class="lvb">'+lv+'</span><b>'+esc(giT(g))+'</b><small>'+esc(giPc(g))+'</small><span class="gi28pg"><i style="width:'+Math.round(d/n*100)+'%"></i></span><span class="mini">'+(d?d+' de '+n+' ejercicios':n+' ejercicios')+(d>=n?' · ✓':'')+'</span></a>'};
const gi28Steps='<ol class="gi28steps"><li><b>👀 Observa</b><span>frases reales con la forma destacada</span></li><li><b>💡 Descubre</b><span>preguntas que te llevan a la regla</span></li><li><b>✍️ Formula</b><span>escribe tú la regla</span></li><li><b>✅ Comprueba</b><span>la explicación completa</span></li><li><b>🏋️ Practica</b><span>más de 15 ejercicios y un contrarreloj</span></li></ol>';
const gi28Page=g=>{const lv=giLv(g),k='gi-'+g.id,L=gi28Items(g),done=x30Done(k),[d,n]=gi28Done(g),i=GIND.indexOf(g),pv=GIND[i-1],nx=GIND[i+1];
 const grid=st=>'<div class="x30 gi28x" data-k="'+k+'"><div class="x30g">'+L.map((e,j)=>[e,j]).filter(([e])=>e.st===st).map(([e,j])=>x30Card(k,j,e,done.includes(j))).join('')+'</div></div>';
 const ruleOk=L.some((e,j)=>e.st==='r'&&done.includes(j)),gc=(()=>{try{return gcGet(g.id)}catch(e){return null}})();
 const step=(nn,ic,t,body,cls)=>'<section class="card gi28s'+(cls||'')+'"><h2 class="h3"><span class="gi28n">'+nn+'</span> '+ic+' '+t+'</h2>'+body+'</section>';
 return '<article class="gi28p" style="--c:'+GL[lv].c+'"><p class="crumbs"><a href="#gramatica-inductiva">← Gramática inductiva</a> · Nivel '+lv+' · '+esc(GL[lv].n)+'</p>'
  +'<header class="tmhd"><span class="tmbig" aria-hidden="true">🔎</span><div><p class="kicker2">Gramática inductiva · '+lv+'</p><h1 tabindex="-1">'+esc(giT(g))+'</h1><p class="mini">'+esc(g.pc)+'</p></div></header>'
  +'<p class="gi28prog"><span class="gi28pg"><i style="width:'+Math.round(d/n*100)+'%"></i></span> <b class="gi28dn">'+d+'</b> de '+n+' ejercicios hechos</p>'
  +ch20Say(hs(g.id)%2?'patri':'jorge','No te doy la regla: la vas a descubrir tú. Observa las frases, contesta las preguntas y escribe la regla con tus palabras.')
  +step(1,'👀','Observa','<p>'+esc(g.pre)+'</p><ul class="gi28obs">'+g.obs.map(s=>'<li><button type="button" class="lnk" data-act="tsay" data-t="'+esc(giPlain(s))+'" aria-label="Escuchar la frase">🔊</button> '+giHi(s)+'</li>').join('')+'</ul><p class="row"><button type="button" class="btn ghost" data-act="gi28all" data-g="'+g.id+'">🔊 Escuchar todas las frases</button></p>')
  +step(2,'💡','Descubre','<p class="mini">Contesta sin mirar ninguna explicación: la respuesta está en las frases.</p>'+grid('d'))
  +step(3,'✍️','Formula la regla',grid('r'))
  +step(4,'✅','Comprueba tu regla','<details id="gi28exp" class="gi28exp"'+(ruleOk?' open':'')+'><summary>Ver la explicación</summary>'+g.exp.map(p=>'<p>'+esc(p).replace(/&lt;b&gt;/g,'<b>').replace(/&lt;\/b&gt;/g,'</b>')+'</p>').join('')+(gc?'<p class="mini">Con imágenes y más ejemplos: <a href="#gc-'+g.id+'">'+esc(giT(g))+' en la gramática cognitiva</a>.</p>':'')+'</details>')
  +step(5,'🏋️','Practica','<p class="mini">Clasificar arrastrando, elegir, escribir, escuchar, encontrar el error, ordenar, relacionar, dictado, repetir en voz alta, vídeo y expresión escrita. Cada ejercicio lleva su explicación.</p>'+grid('p'))
  +step(6,'🎮','Juega: contrarreloj','<div id="gi28game" class="gi28game" data-g="'+g.id+'"></div>',' gi28gm')
  +'<div class="tmnav">'+(pv?'<a class="btn ghost" href="#gi-'+pv.id+'">← '+esc(giT(pv))+'</a>':'<span></span>')+'<a class="btn ghost" href="#gramatica-inductiva">Todas las lecciones</a>'+(nx?'<a class="btn ghost" href="#gi-'+nx.id+'">'+esc(giT(nx))+' →</a>':'<span></span>')+'</div></article>'};
const renderGI28=()=>{const o=$('#gi28out');if(!o)return;gi28Stop();let h='';try{h=lpCur()}catch(e){h=''}const g=h.startsWith('gi-')&&GIM[h.slice(3)];
 if(g){o.innerHTML=gi28Page(g);GIG={id:g.id,st:'ini'};gi28Game();TIT['gramatica-inductiva']=giT(g)+' · Gramática inductiva';return}
 TIT['gramatica-inductiva']='Gramática inductiva';const lv=S.gi28l||'Todos',tot=GIND.reduce((s,g)=>s+gi28Done(g)[1],0);
 o.innerHTML='<h1 tabindex="-1">Gramática inductiva</h1><p class="lead20">Descubre la gramática por ti mismo. En cada lección primero observas frases reales, después respondes preguntas que te llevan a la regla, la formulas con tus palabras y solo entonces la compruebas con la explicación. '+GIND.length+' lecciones de A1 a C2 que siguen el inventario de gramática del Plan curricular del Instituto Cervantes, con '+tot+' ejercicios interactivos: clasificar arrastrando, elegir, escribir, escuchar, dictados, repetir en voz alta con tu micrófono, vídeos, encontrar el error y un contrarreloj en cada lección.</p>'
  +ch20Say('patri','Lo que descubres tú, lo recuerdas mejor. Por eso aquí la regla llega al final.')+gi28Steps
  +'<p class="row"><a class="btn ghost" href="#gramatica">🔤 Gramática cognitiva</a><a class="btn ghost" href="#gramatica-funcional">💬 Gramática funcional</a><a class="btn ghost" href="#contrastiva">🌍 Gramática contrastiva</a><a class="btn ghost" href="#fichas">🗂️ Fichas de gramática</a></p>'
  +'<div class="lvchips gi28lvs" role="group" aria-label="Nivel">'+['Todos'].concat(GILV).map(l=>'<button type="button" data-act="gi28l" data-l="'+l+'" aria-pressed="'+(l===lv)+'" style="--c:'+(GL[l]?GL[l].c:'#34385a')+'">'+l+'</button>').join('')+'</div>'
  +GILV.filter(l=>lv==='Todos'||l===lv).map(l=>{const G=GIND.filter(g=>giLv(g)===l);return G.length?'<h2 class="h3 gf20h" style="--c:'+GL[l].c+'">'+l+' · '+esc(GL[l].n)+'</h2><div class="gi28grid">'+G.map(gi28Card).join('')+'</div>':''}).join('')};
/* al resolver un ejercicio, actualiza el progreso de la lección */
const gi28Prog=()=>{const p=$('.gi28p'),h=lpCur();if(!p||!h.startsWith('gi-')||!GIM[h.slice(3)])return;const [d,n]=gi28Done(GIM[h.slice(3)]),b=$('.gi28dn',p),i=$('.gi28prog .gi28pg i',p);if(b)b.textContent=d;if(i)i.style.width=Math.round(d/n*100)+'%'};
document.addEventListener('click',ev=>{if(ev.target.closest&&ev.target.closest('.gi28p .x30c'))setTimeout(gi28Prog,0)});
