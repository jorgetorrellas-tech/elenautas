/* ELEnautas · Flamenco: juegos y vista */
/* Juego: ¿qué compás suena? */
let FLG=null;
const FLGO=['sole','bule','segu','tang','sevi'];
const flgHTML=()=>{if(!FLG)return '<p>Escucha dos vueltas de un compás sin mirar el reloj y adivina qué palo es. Cinco rondas.</p><div class="row"><button type="button" class="btn" data-act="flgo">🎧 Empezar el juego</button></div>';
 if(FLG.r>=5)return '<div class="qzend"><span class="qzmed" aria-hidden="true">'+(FLG.ok>=4?'🏆':FLG.ok>=2?'🎖️':'🎵')+'</span><h4 class="h3">'+FLG.ok+' de 5</h4><p>'+(FLG.ok>=4?'¡Tienes un oído flamenco!':FLG.ok>=2?'¡Vas cogiendo el compás!':'Vuelve al reloj y escucha cada palo con calma.')+'</p><div class="row"><button type="button" class="btn ghost" data-act="flgo">↻ Otra partida</button></div></div>';
 return '<p class="mini">Ronda '+(FLG.r+1)+' de 5 · aciertos: '+FLG.ok+'</p><div class="row"><button type="button" class="btn" data-act="flgp">▶ Escuchar</button></div><div class="qzopts">'+FLGO.map(k=>'<button type="button" class="qzopt" data-act="flga" data-k="'+k+'"'+(FLG.done?' disabled':'')+'><span>'+FLCMP[k].t+'</span></button>').join('')+'</div><p class="fb" id="flgfb" aria-live="polite">'+(FLG.msg||'')+'</p>'+(FLG.done?'<div class="row"><button type="button" class="btn ghost" data-act="flgn">Siguiente ›</button></div>':'')};

/* Reloj del compás */
const flClock=k=>{const C=FLCMP[k];if(!C)return '<div class="flfree"><p><b>Cante libre.</b> Este palo no tiene un compás fijo: el cantaor alarga y acorta los tercios a su manera y la guitarra le sigue.</p></div>';
 const n=C.n,R=92,cx=120,cy=120;let s='<svg viewBox="0 0 240 240" class="flclock" aria-hidden="true" focusable="false"><circle cx="120" cy="120" r="112" fill="#fffaf0" stroke="#c8102e" stroke-width="4"/><circle cx="120" cy="120" r="70" fill="none" stroke="#f1d9b5" stroke-width="2" stroke-dasharray="4 6"/>';
 for(let i=0;i<n;i++){const num=n===12?((C.st-1+i)%12)+1:i+1,pos=n===12?num:i,ang=(n===12?pos*30:pos*360/n)-90,x=cx+R*Math.cos(ang*Math.PI/180),y=cy+R*Math.sin(ang*Math.PI/180),acc=(C.hit||[]).includes(i);
  s+='<g class="fcs'+(acc?' acc':'')+'" data-s="'+i+'"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(acc?17:12)+'"/><text x="'+x.toFixed(1)+'" y="'+(y+5).toFixed(1)+'" text-anchor="middle">'+num+'</text></g>'}
 return s+'<text x="120" y="116" text-anchor="middle" class="flct">'+C.t+'</text><text x="120" y="138" text-anchor="middle" class="flcs">'+n+' tiempos</text></svg>'};
let FLPAL={h:0,m:0};
const flBeat=s=>{$$('#flclockw .fcs').forEach(g=>g.classList.toggle('on',+g.dataset.s===s));const b=$('#flplay');if(b&&s<0){b.textContent='▶ Escuchar el compás';b.setAttribute('aria-pressed','false')}};
const flCompas=()=>{const k=FLCMP[S.flc]?S.flc:'sole',C=FLCMP[k],bpm=S.flb||C.bpm;
 return '<div class="dchips flcsel" role="group" aria-label="Elige un compás">'+Object.keys(FLCMP).map(x=>'<button type="button" data-act="flcs" data-k="'+x+'" style="--c:#c8102e" aria-pressed="'+(x===k)+'">'+FLCMP[x].t+'</button>').join('')+'</div>'
 +'<div class="flcbox"><div id="flclockw">'+flClock(k)+'</div><div><h3 class="h4">'+C.t+'</h3><p>'+C.cu+'</p><p class="mini">Los números grandes son los acentos: ahí suenan las palmas claras y el cajón. Los pequeños son palmas sordas.</p>'
 +'<label class="mini flbpm">Velocidad: <input type="range" id="flbpm" min="'+Math.round(C.bpm*.6)+'" max="'+Math.round(C.bpm*1.3)+'" value="'+bpm+'" aria-describedby="flbpmv"> <span id="flbpmv">'+bpm+' golpes por minuto</span></label>'
 +'<div class="row"><button type="button" class="btn" id="flplay" data-act="flplay" aria-pressed="false">▶ Escuchar el compás</button><button type="button" class="btn ghost flpal" data-act="flpal">👏 ¡Palma!</button></div>'
 +'<p class="mini">Reto de las palmas: mientras suena el compás, toca «¡Palma!» (o la barra espaciadora sobre el botón) justo en los acentos.</p><p class="fb" id="flpalfb" aria-live="polite">'+(FLPAL.h+FLPAL.m?'Aciertos: '+FLPAL.h+' · fallos: '+FLPAL.m:'')+'</p></div></div>'
 +'<p class="aunote">Sonidos sintetizados para practicar el compás en clase: los artistas lo adornan, lo aceleran y juegan con él.</p>'};
const flPalo=p=>{const F=FLFAM.find(f=>f[0]===p.fam);return '<article class="card flpc" id="palo-'+p.id+'" style="--c:'+F[3]+'"><header><h4>'+p.t+'</h4><span class="podlvb" style="--c:'+GL[p.lv].c+'">'+p.lv+'</span></header><p class="flfc">'+F[1]+'</p><p>'+p.car+'</p><dl><dt>Dónde</dt><dd>'+p.ori+'</dd><dt>Compás</dt><dd>'+(p.c&&FLCMP[p.c]?FLCMP[p.c].cu:'Libre, sin compás fijo.')+'</dd><dt>Estrofa</dt><dd>'+p.met+'</dd></dl><p class="fltip">💡 '+p.tip+'</p><div class="row">'+(p.c&&FLCMP[p.c]?'<button type="button" class="btn ghost" data-act="flcs" data-k="'+p.c+'" data-go="1">🥁 Compás</button>':'')+'<a class="btn ghost" href="'+yt(p.q)+'" target="_blank" rel="noopener">🎧 Ejemplos<span class="sr"> en YouTube (se abre en una pestaña nueva)</span></a></div></article>'};
const flCopla=(c,i)=>'<article class="card flco"><h4>'+c.t+'</h4><ol class="flcol">'+c.l.map((l,j)=>'<li><span>'+l+'</span><button type="button" class="chipw" data-act="flsy" data-i="'+i+'" data-j="'+j+'" aria-label="Ver cuántas sílabas tiene el verso '+(j+1)+'">¿Sílabas?</button><b class="flsyn" id="flsy-'+i+'-'+j+'" hidden>'+c.n[j]+'</b></li>').join('')+'</ol><p class="mini">'+c.ex+'</p><div class="row"><button type="button" class="btn ghost" data-act="tsay" data-t="'+esc(c.l.join(', '))+'">▶ Escuchar</button><button type="button" class="btn ghost" data-act="flcs" data-k="'+c.p+'" data-go="1">🥁 Su compás</button></div></article>';
const renderFlamenco=()=>{const o=$('#flout');if(!o)return;
 o.innerHTML='<div class="flherow">'+FLHERO+'</div>'
 +'<nav class="mtoc fltoc" aria-label="Partes del apartado">'+[['flq','¿Qué es?'],['flh','Historia'],['flc','El compás'],['flp','Los palos'],['flf','Figuras'],['flco','Coplas'],['flvo','Vocabulario'],['flj','Juegos'],['flt','Tareas']].map(x=>'<button type="button" class="btn ghost" data-act="scr" data-t="'+x[0]+'">'+x[1]+'</button>').join('')+'</nav>'
 +'<h2 id="flq" class="h3">¿Qué es el flamenco?</h2><div class="flq">'+FLQ.map(q=>'<article class="card"><span class="flqi" aria-hidden="true">'+q[0]+'</span><h3 class="h4">'+q[1]+'</h3><p>'+q[2]+'</p></article>').join('')+'</div>'
 +'<h2 id="flh" class="h3">Historia en ocho momentos</h2><ol class="flhist">'+FLH.map(h=>'<li><span class="flhy">'+h[0]+'</span><div><h3 class="h4">'+h[1]+'</h3><p>'+h[2]+'</p></div></li>').join('')+'</ol>'
 +'<h2 id="flc" class="h3">El compás, escúchalo y da palmas</h2><div id="flcw">'+flCompas()+'</div>'
 +'<h2 id="flp" class="h3">Los palos</h2><p style="max-width:76ch">Cada palo es una forma del flamenco con su compás, su carácter y su estrofa. Se agrupan en familias.</p>'
 +'<ul class="flleg">'+FLFAM.map(f=>'<li style="--c:'+f[3]+'"><span class="flfd" aria-hidden="true"></span><b>'+f[1]+'</b> <span class="mini">'+f[2]+'</span></li>').join('')+'</ul>'
 +'<div class="flpgrid">'+FLFAM.map(f=>FLP.filter(p=>p.fam===f[0]).map(flPalo).join('')).join('')+'</div>'
 +'<h2 id="flf" class="h3">Figuras para escuchar</h2><div class="flfig">'+FLFIG.map(g=>'<section class="card"><h3 class="h4">'+g[0]+'</h3><ul>'+g[1].map(a=>'<li><a href="'+yt(a[0]+' flamenco')+'" target="_blank" rel="noopener">'+a[0]+'<span class="sr"> (YouTube, se abre en una pestaña nueva)</span></a> <span class="mini">· '+a[1]+'</span></li>').join('')+'</ul></section>').join('')+'</div>'
 +'<h2 id="flco" class="h3">Coplas para contar sílabas</h2><p style="max-width:76ch">Coplas escritas por ELEnautas para practicar la métrica de tres palos. Cuenta las sílabas de cada verso y comprueba.</p><div class="flcos">'+FLCO.map(flCopla).join('')+'</div>'
 +'<h2 id="flvo" class="h3">Vocabulario flamenco</h2><dl class="flvoc">'+FLV.map(v=>'<div><dt><button type="button" class="lnk" data-act="tsay" data-t="'+esc(v[0])+'">🔊 '+v[0]+'</button></dt><dd>'+v[1]+'</dd></div>').join('')+'</dl>'
 +'<h2 id="flj" class="h3">Juegos y ejercicios</h2><div class="flgames"><section class="card"><h3 class="h4">🎧 ¿Qué compás suena?</h3><div id="flgame">'+flgHTML()+'</div></section></div>'
 +'<div class="flex">'+['quiz','sort','order','gap'].map(k=>exHTML('fl-'+k,FLEX[k],0,{})).join('')+'</div>'
 +'<h2 id="flt" class="h3">Tareas de A1 a C2</h2><ol class="galtasks">'+FLT.map(t=>'<li><span class="podlvb" style="--c:'+GL[t[0]].c+'">'+t[0]+'</span> <b>'+t[1]+'.</b> '+t[2]+'</li>').join('')+'</ol>'
 +'<div class="row"><button type="button" class="btn" data-act="flpr" title="Imprimir o guardar en PDF">🖨️ Imprimir</button><a class="btn ghost" href="#folcloricas">Copla y folclóricas</a><a class="btn ghost" href="#ritmos">Ritmos de América</a></div>'};
const flPaper=()=>'<article class="paper"><header class="ph"><span class="plogo">'+LOGOSVG+'<b>ELEnautas</b> · Flamenco</span><span class="plv">A1-C2</span></header><h2>El flamenco</h2><p class="pmeta">Cante, toque, baile y jaleo · Patrimonio Cultural Inmaterial de la Humanidad desde 2010</p>'
 +'<h3>Historia</h3><ol>'+FLH.map(h=>'<li><b>'+h[0]+' · '+h[1]+'.</b> '+h[2]+'</li>').join('')+'</ol>'
 +'<h3>Los palos</h3><table class="psort"><tr><th>Palo</th><th>Compás</th><th>Carácter</th><th>Estrofa</th></tr>'+FLP.map(p=>'<tr><td><b>'+p.t+'</b></td><td>'+(p.c&&FLCMP[p.c]?FLCMP[p.c].n+' tiempos':'libre')+'</td><td>'+p.car+'</td><td>'+p.met+'</td></tr>').join('')+'</table>'
 +'<h3>Coplas para contar sílabas</h3>'+FLCO.map(c=>'<p><b>'+c.t+'</b><br>'+c.l.join('<br>')+'</p>').join('')
 +'<h3>Vocabulario</h3><p>'+FLV.map(v=>'<b>'+v[0]+'</b>: '+v[1]).join(' · ')+'</p>'
 +'<h3>Tareas</h3><ol>'+FLT.map(t=>'<li><b>'+t[0]+' · '+t[1]+'.</b> '+t[2]+'</li>').join('')+'</ol><div class="plines"></div><footer class="pf">ELEnautas · Flamenco</footer></article>';
const flStopUI=()=>{flBeat(-1)};
const v15fl=(a,b)=>{
 if(a==='flcs'){const k=b.dataset.k;if(!FLCMP[k])return true;const was=RX.on&&RX.fl;raStop();S.flc=k;S.flb=0;save();const w=$('#flcw');if(w)w.innerHTML=flCompas();if(b.dataset.go){const h=$('#flc');if(h)h.scrollIntoView({block:'start'})}refo('#flcw [data-k="'+k+'"]');if(was)flPlay();return true}
 if(a==='flplay'){if(RX.on&&RX.fl){raStop();return true}flPlay();return true}
 if(a==='flpal'){const f=$('#flpalfb');if(!RX.on||!RX.fl){if(f){f.className='fb';f.textContent='Primero toca «Escuchar el compás».'}return true}const d=raTap();if(d<.11){FLPAL.h++;b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),180)}else{FLPAL.m++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),180)}if(f){f.className='fb '+(d<.11?'good':'bad');f.textContent=(d<.11?'¡Olé! En el acento. ':'Fuera de compás. ')+'Aciertos: '+FLPAL.h+' · fallos: '+FLPAL.m}if(FLPAL.h===12){addPts(5,'+5 puntos: ¡ya tienes compás!')}return true}
 if(a==='flsy'){const el=$('#flsy-'+b.dataset.i+'-'+b.dataset.j);if(el){el.hidden=false;b.hidden=true}return true}
 if(a==='flgo'){FLG={r:0,ok:0,k:FLGO[Math.floor(Math.random()*FLGO.length)],done:false,msg:''};$('#flgame').innerHTML=flgHTML();flgPlay();refo('#flgame [data-act=flgp]');return true}
 if(a==='flgp'){flgPlay();return true}
 if(a==='flga'){if(!FLG||FLG.done)return true;raStop(true);const ok=b.dataset.k===FLG.k;rgEj('oído flamenco','','¿Qué palo es?',rgTx(FLCMP[b.dataset.k].t),FLCMP[FLG.k].t,ok);if(ok)FLG.ok++;FLG.done=true;FLG.msg=(ok?'¡Muy bien! ':'No. ')+'Era '+FLCMP[FLG.k].t.toLowerCase()+': '+FLCMP[FLG.k].cu;$('#flgame').innerHTML=flgHTML();refo('#flgame [data-act=flgn]');return true}
 if(a==='flgn'){if(!FLG)return true;FLG.r++;let k;do{k=FLGO[Math.floor(Math.random()*FLGO.length)]}while(k===FLG.k&&FLG.r<5);FLG.k=k;FLG.done=false;FLG.msg='';$('#flgame').innerHTML=flgHTML();if(FLG.r>=5){if(FLG.ok>=4)addPts(5,'+5 puntos: oído flamenco');refo('#flgame .btn')}else{flgPlay();refo('#flgame [data-act=flgp]')}return true}
 if(a==='flpr'){PZ={html:flPaper()};drawPZ();return true}
 return false};
const flPlay=()=>{const k=FLCMP[S.flc]?S.flc:'sole',C=FLCMP[k],r=$('#flbpm'),bpm=r?+r.value:(S.flb||C.bpm);FLPAL={h:0,m:0};const f=$('#flpalfb');if(f)f.textContent='';
 if(!raPlay(C,bpm,{cb:flBeat})){if(f){f.className='fb bad';f.textContent='Tu navegador no permite reproducir sonido aquí.'}return}RX.fl=1;const b=$('#flplay');if(b){b.textContent='■ Parar';b.setAttribute('aria-pressed','true')}};
const flgPlay=()=>{if(!FLG||FLG.r>=5)return;const C=FLCMP[FLG.k];raPlay(C,C.bpm,{max:C.n*(C.n<6?6:2)});RX.fl=0};
document.addEventListener('input',ev=>{if(ev.target&&ev.target.id==='flbpm'){const v=+ev.target.value;S.flb=v;const s=$('#flbpmv');if(s)s.textContent=v+' golpes por minuto';if(RX.on&&RX.fl)RX.bpm=v}});
