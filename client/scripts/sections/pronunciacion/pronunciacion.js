/* ELEnautas · Pronunciación y juego de pares mínimos */
let G=null;
const renderGame=()=>{
 const sets='<div class="gsets" role="group" aria-label="Elige un par de sonidos">'+PM.map(s=>'<button type="button" data-act="pm-set" data-s="'+s.id+'" aria-pressed="'+(G&&G.s.id===s.id?'true':'false')+'"'+(S.done['pm-'+s.id]?' class="got" title="Ganado"':'')+'>'+s.n+'</button>').join('')+'</div>';
 let b;
 if(!G)b='<p style="margin:0">Elige un par de sonidos para empezar. La palabra sonará automáticamente.</p>';
 else if(G.i>=G.n){const win=G.ok>=7;b='<p style="font:700 1.6rem var(--disp);margin:0">'+G.ok+' de '+G.n+' aciertos</p><p>'+(win?'¡Muy buen oído!':'Necesitas siete aciertos para ganar los puntos. ¡Prueba otra partida!')+'</p><div class="row"><button type="button" class="btn" data-act="pm-set" data-s="'+G.s.id+'">↻ Otra partida</button></div>'}
 else{const done=G.ans,right=G.picked===G.cur.w;b='<p class="mini" style="margin:0">Palabra '+(G.i+1)+' de '+G.n+' · '+G.ok+' aciertos</p><div class="gbar"><span style="width:'+Math.round(G.i/G.n*100)+'%"></span></div><div class="row"><button type="button" class="btn ghost" data-act="pm-say">Escuchar otra vez</button></div><div class="gbig">'+G.cur.pr.map(w=>'<button type="button" data-act="pm-ans" data-w="'+esc(w)+'"'+(done?' disabled class="'+(w===G.cur.w?'ok':(w===G.picked?'no':''))+'"':'')+'>'+w+'</button>').join('')+'</div>'+(done?'<p class="fb '+(right?'good':'bad')+'" aria-live="polite">'+(right?'¡Bien!':'Era «'+G.cur.w+'».')+'</p><div class="row"><button type="button" class="btn" data-act="pm-next">Siguiente</button></div>':'')}
 $('#game').innerHTML=sets+b;
};
const nextQ=()=>{const pr=G.s.p[Math.floor(Math.random()*G.s.p.length)];G.cur={pr,w:pr[Math.random()<.5?0:1]};G.ans=false;G.picked=null;renderGame();speak(G.cur.w)};
const renderPR=()=>{
 const L=CLM[S.lang]||CL[0];
 $('#keys').innerHTML=PRS.map(k=>'<article class="key"><h3>'+k.t+'</h3><p>'+k.d+'</p>'+wordsHTML(k.w)+'</article>').join('');
 $('#langs-p').innerHTML=langBtns(L.id,'lgp');
 $('#prout').innerHTML='<p style="margin:16px 0 0;max-width:75ch">Trucos para hablantes de <b>'+L.n.toLowerCase()+'</b>. <a href="#contrastiva">Ver también su gramática contrastiva</a>.</p><div class="tricks">'+L.pr.map(t=>'<article class="trick"><h3>'+iso(t.t)+'</h3><p>'+iso(t.d)+'</p>'+wordsHTML(t.w)+'</article>').join('')+'</div>';
 renderGame();loadV();
};
