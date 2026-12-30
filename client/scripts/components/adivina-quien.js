/* ELEnautas · Adivina quién y constructores de los juegos */
const qn21New=id=>{const R=xRng(Date.now()%2147483000),B=xMix(PERS21.map((_,i)=>i),R).slice(0,24);JG21[id]={g:'qn',B,sec:xPick(B,R),q:[],off:[],end:0,auto:true};return JG21[id]};
const qn21HTML=id=>{const G=JG21[id];if(!G)return '';const sp=PERS21[G.sec];
 return '<div class="qn21" data-id="'+id+'"><p class="mini">ELEnautas ha pensado en una persona de este tablero. Haz preguntas de sí o no con los botones (o en voz alta, en clase) y descarta. Cuantas menos preguntas, más puntos.</p>'
  +'<div class="qn21q" role="group" aria-label="Preguntas">'+PQ21.map(q=>'<button type="button" class="tb" data-act="qn-q" data-q="'+q[0]+'"'+(G.q.find(x=>x[0]===q[0])||G.end?' disabled':'')+'>'+q[1]+'</button>').join('')+'</div>'
  +'<ol class="qn21log" aria-live="polite">'+G.q.map(x=>'<li>'+x[1]+' <b>'+(x[2]?'Sí':'No')+'</b></li>').join('')+'</ol>'
  +(G.end?'<p class="ah21end '+(G.end>0?'good':'bad')+'" role="status">'+(G.end>0?'🎉 ¡Sí! Era '+esc(sp[0])+'. '+esc(sp[6]):'No era esa persona. Era '+esc(sp[0])+': '+esc(sp[6]))+'</p>':'')
  +'<div class="qn21b">'+G.B.map(i=>{const p=PERS21[i],off=G.off.includes(i);return '<article class="qn21c'+(off?' off':'')+'"><h5>'+esc(p[0])+'</h5><p class="mini">'+esc(p[2])+' · '+esc(p[3])+' · '+p[4]+'</p><p class="mini">'+esc(p[6])+'</p><div class="row"><button type="button" class="tb" data-act="qn-off" data-i="'+i+'" aria-pressed="'+off+'">'+(off?'Recuperar':'Descartar')+'</button>'+(G.end?'':'<button type="button" class="tb" data-act="qn-guess" data-i="'+i+'">¿Es '+(p[1]==='f'?'ella':'él')+'?</button>')+'</div></article>'}).join('')+'</div>'
  +'<p class="row"><button type="button" class="btn" data-act="qn-new">↻ Otra partida</button><button type="button" class="btn ghost" data-act="qn-print">🖨️ Tarjetas «¿Quién soy?» para la frente</button><label class="mini"><input type="checkbox" class="qnauto"'+(G.auto?' checked':'')+'> Descartar automáticamente</label></p></div>'};
const qn21Ask=(id,qk)=>{const G=JG21[id];if(!G||G.end)return;const q=PQ21.find(x=>x[0]===qk);if(!q||G.q.find(x=>x[0]===qk))return;const r=q[2](PERS21[G.sec]);G.q.push([qk,q[1],r]);if(G.auto)G.B.forEach(i=>{if(q[2](PERS21[i])!==r&&!G.off.includes(i))G.off.push(i)});qn21Draw(id);jgSay(q[1]+' '+(r?'Sí.':'No.'))};
const qn21Draw=id=>{const el=document.querySelector('.qn21[data-id="'+id+'"]');if(el)el.outerHTML=qn21HTML(id)};
const qn21Print=()=>{PZ={html:'<article class="paper"><header class="ph"><span class="plogo">'+LOGOSVG+'<b>ELEnautas</b> · ¿Quién soy?</span><span class="plv">A2-B2</span></header><p>Recorta las tarjetas. Cada estudiante se pone una en la frente sin mirarla y hace preguntas de sí o no al grupo: «¿Soy una mujer?», «¿Nací antes de 1900?», «¿Soy de América?».</p><div class="bgpgrid">'+PERS21.map(p=>'<div class="bgpc qnpc"><b>'+esc(p[0])+'</b><p class="mini">'+esc(p[6])+'</p></div>').join('')+'</div></article>'};drawPZ()};
document.addEventListener('change',ev=>{const t=ev.target;if(t&&t.classList&&t.classList.contains('qnauto')){const G=JG21[t.closest('.qn21').dataset.id];if(G)G.auto=t.checked}});
/* ---------- Acciones de los juegos ---------- */
const jg21act=(a,b)=>{const box=b.closest('[data-id]'),id=box?box.dataset.id:'';const G=JG21[id];
 if(a==='ah-k'){ah21Try(id,b.dataset.k);return true}
 if(a==='ah-say'){if(G)jgSay('Pista: '+G.it.d);return true}
 if(a==='ah-new'){if(G&&G.pick){const it=G.pick();const o=G.o,p=G.pick;ah21New(id,it);JG21[id].pick=p;JG21[id].o=o;ah21Draw(id)}return true}
 if(a==='ah-hint'){if(!G||G.end)return true;const L=ah21Let(G.w).filter(c=>/[A-ZÑ]/.test(c)&&!G.tried.includes(c));if(L.length){G.tried.push(L[0]);G.miss++;ah21Draw(id);const N=JG21[id];ah21Reg(N);if(N.end>0)jgWin('ahorcado',1,'¡Ahorcado ganado! +1 punto')}return true}
 if(a==='rl-spin'){rl21Spin(id);return true}
 if(a==='rl-mode'){if(G){G.mode=b.dataset.m;G.res='';box.outerHTML=rl21HTML(id,G.mode,G.lv)}return true}
 if(a==='rl-w'){const w=b.parentNode.querySelector('.rlw');if(w){w.hidden=false;b.remove()}return true}
 if(a==='bg-call'){if(!G)return true;const nx=G.order.find(i=>!G.called.includes(i));if(nx===undefined){toast('Ya se han cantado todas las palabras.');return true}G.called.push(nx);box.outerHTML=bg21HTML(id,G.lv,G.cat);jgSay(G.P[nx].d);return true}
 if(a==='bg-rep'){if(G&&G.called.length)jgSay(G.P[G.called[G.called.length-1]].d);return true}
 if(a==='bg-mk'){if(!G)return true;const i=+b.dataset.i,k=G.mk.indexOf(i);if(k<0)G.mk.push(i);else G.mk.splice(k,1);b.setAttribute('aria-pressed',String(k<0));return true}
 if(a==='bg-line'||a==='bg-bingo'){if(!G)return true;const f=$('.bg21fb',box);const wrong=G.mk.filter(i=>!G.called.includes(G.P.indexOf(G.card[i])));
  if(wrong.length){f.className='bg21fb bad';f.textContent='Ojo: '+wrong.map(i=>G.card[i].w).join(', ')+(wrong.length>1?' no se han cantado todavía.':' no se ha cantado todavía.');return true}
  if(a==='bg-line'){if(bg21Lines(G)>0){f.className='bg21fb good';f.textContent='¡Línea correcta! +2 puntos';if(!G.ln){G.ln=1;jgWin('bingo',2,'¡Línea! +2 puntos')}}else{f.className='bg21fb bad';f.textContent='Todavía no tienes una línea completa.'}return true}
  if(G.mk.length===G.card.length){f.className='bg21fb good';f.textContent='¡BINGO! Cartón lleno. +6 puntos';if(!G.bg){G.bg=1;jgWin('bingo',6,'¡Bingo! +6 puntos')}}else{f.className='bg21fb bad';f.textContent='Te faltan '+(G.card.length-G.mk.length)+' casillas.'}return true}
 if(a==='bg-new'){if(G){G.seed++;G.card=bg21Card(G.P,G.seed,G.n);G.called=[];G.mk=[];G.ln=G.bg=0;G.order=xMix(G.P.map((_,i)=>i),xRng(G.seed*7));box.outerHTML=bg21HTML(id,G.lv,G.cat)}return true}
 if(a==='bg-print'){bg21Print(id);return true}
 if(a==='aq-ok'){aq21Check(id);return true}
 if(a==='aq-more'){if(G&&G.n<4){G.n++;aq21Draw(id);jgSay(aq21Pistas(G.it)[G.n-1])}return true}
 if(a==='aq-give'){if(G){if(!G.end)rgEj('adivina qué',G.it.id,esc(G.it.d),'(se rinde)',esc(G.it.full),false);G.end=-1;aq21Draw(id)}return true}
 if(a==='aq-say'){if(G)jgSay(aq21Pistas(G.it).slice(0,G.n).join(' '));return true}
 if(a==='aq-new'){if(G&&G.pick){const p=G.pick,o=G.o;JG21[id]={g:'aq',it:p(),n:1,end:0,pick:p,o};aq21Draw(id)}return true}
 if(a==='tm-p'){S.tm21=S.tm21||{A:0,B:0,C:0,D:0};S.tm21[b.dataset.t]++;save();const t=b.closest('.tm21');if(t)t.outerHTML=jgTeams(id);return true}
 if(a==='tm-0'){S.tm21={A:0,B:0,C:0,D:0};save();const t=b.closest('.tm21');if(t)t.outerHTML=jgTeams(id);return true}
 if(a==='qn-q'){qn21Ask(id,b.dataset.q);return true}
 if(a==='qn-off'){if(G){const i=+b.dataset.i,k=G.off.indexOf(i);if(k<0)G.off.push(i);else G.off.splice(k,1);qn21Draw(id)}return true}
 if(a==='qn-guess'){if(G&&!G.end){const i=+b.dataset.i;rgEj('adivina quién','','¿Quién es?',PERS21[i][0],esc(PERS21[G.sec][0]),i===G.sec);if(i===G.sec){G.end=1;const p=Math.max(1,8-G.q.length);jgWin('quien',p,'¡Adivinado! +'+p+' puntos')}else{G.end=-1;try{if(S.snd21!==false)jgBeep(0)}catch(e){}}qn21Draw(id);jgSay(G.end>0?'¡Sí! Era '+PERS21[G.sec][0]+'.':'No. Era '+PERS21[G.sec][0]+'.')}return true}
 if(a==='qn-new'){qn21New(id);qn21Draw(id);return true}
 if(a==='qn-print'){qn21Print();return true}
 return false};
/* ---------- Constructores de cada juego para una página ---------- */
const jgPicker=(lv,cat,seed)=>{const B=jgBank(lv,cat).filter(x=>x.w.length>=3&&x.w.length<=24);let i=0;const O=xMix(B,xRng(seed||Date.now()%99991));return ()=>O[(i++)%Math.max(1,O.length)]||{w:'español',full:'el español',d:'la lengua que aprendemos',t:'ELEnautas',e:''}};
const jgAh=(id,lv,cat,o)=>{const p=jgPicker(lv,cat,hs(id+lv+cat));ah21New(id,p());JG21[id].pick=p;JG21[id].o=o||{};return ah21HTML(id,o)};
const jgAq=(id,lv,cat,o)=>{const p=jgPicker(lv,cat,hs(id+lv+cat)+3);JG21[id]={g:'aq',it:p(),n:1,end:0,pick:p,o:o||{}};return aq21HTML(id,o)};
const jgQn=id=>{if(!JG21[id])qn21New(id);return qn21HTML(id)};
