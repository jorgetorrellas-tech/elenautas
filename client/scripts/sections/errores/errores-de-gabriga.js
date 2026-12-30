/* ELEnautas · Los errores de Gabriga */
/* ===== v35 · Sección «Los errores de Gabriga» (vista 'errores'; un nivel en cada ruta 'err-a1' … 'err-c2') =====
   Gabriga dice o escribe algo con un error. Quien juega toca la palabra o el fragmento erróneo (ratón, toque o teclado),
   elige o escribe la corrección y lee cómo se lo explica Vinicius. Puntos, racha, contrarreloj opcional de 90 segundos
   e insignia por nivel (30 errores corregidos). El progreso se guarda en S.pn35e[nivel] = {ok:{índice:1}, pts, best, cr, i, b}.
   Datos en sections/errores/errores-datos.js (PN35ERR). */
const PN35LV=['A1','A2','B1','B2','C1','C2'];
const PN35CRS=90;           /* segundos del contrarreloj */
const PN35INS=30;           /* errores corregidos para ganar la insignia del nivel */
const PN35LVC={A1:'#0083b0',A2:'#0f8a4c',B1:'#a86f00',B2:'#d4430b',C1:'#9b1f84',C2:'#d0021b'};
const pn35Lv=h=>{const m=/^err-(a1|a2|b1|b2|c1|c2)$/.exec(String(h||''));return m?m[1].toUpperCase():''};
const pn35Est=()=>{if(!S.pn35e||typeof S.pn35e!=='object')S.pn35e={};return S.pn35e};
const pn35Niv=lv=>{const E=pn35Est();if(!E[lv]||typeof E[lv]!=='object')E[lv]={};const L=E[lv];if(!L.ok||typeof L.ok!=='object')L.ok={};['pts','best','cr','i','b'].forEach(k=>{if(typeof L[k]!=='number')L[k]=0});return L};
const pn35Hechos=lv=>Object.keys(pn35Niv(lv).ok).length;
const pn35Col=lv=>{try{return (GL[lv]&&GL[lv].c)||PN35LVC[lv]}catch(e){return PN35LVC[lv]}};
/* posición del fragmento erróneo (como palabra completa) */
const PN35LET=/[A-Za-zÁÉÍÓÚÜÑáéíóúüñçãõâêôà0-9]/;
const pn35Pos=(f,e)=>{let i=-1;while((i=f.indexOf(e,i+1))>=0){const a=f[i-1]||' ',b=f[i+e.length]||' ';if(!(PN35LET.test(e[0])&&PN35LET.test(a))&&!(PN35LET.test(e[e.length-1])&&PN35LET.test(b)))return i}return f.indexOf(e)};
/* la frase en palabras: [{t, mal}] */
const pn35Pal=x=>{const f=x[1],p=pn35Pos(f,x[2]),q=p+x[2].length,R=[];let c=0;
 f.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){c+=t.length;return}R.push({t,mal:c<q&&c+t.length>p});c+=t.length});return R};
const pn35Corr=x=>{const p=pn35Pos(x[1],x[2]),ok=x[3].split('|')[0];return {a:x[1].slice(0,p),b:ok,c:x[1].slice(p+x[2].length)}};
const pn35Nor=s=>String(s||'').replace(/[‘’]/g,"'").replace(/\s+/g,' ').trim();
const pn35Bar=(n,t,c)=>'<span class="pn35bar" style="--c:'+c+'" role="progressbar" aria-valuemin="0" aria-valuemax="'+t+'" aria-valuenow="'+n+'" aria-label="'+n+' de '+t+' errores corregidos"><i style="width:'+Math.round(n/t*100)+'%"></i></span>';
const pn35Mezcla=(a,seed)=>{const r=a.slice();let h=seed||7;for(let i=r.length-1;i>0;i--){h=(h*9301+49297)%233280;const j=h%(i+1);[r[i],r[j]]=[r[j],r[i]]}return r};
/* bocadillo de Gabriga con la frase partida en palabras que se pueden tocar */
const pn35Bocadillo=(x,fase)=>{const C=CHR.gabriga||{n:'Gabriga',c:'#ef6c00'},P=pn35Pal(x),G=PN35G||{};
 const w=P.map((p,j)=>{const cls=['pn35w'];if(fase!=='buscar'&&p.mal)cls.push('mal');if(G.pista&&p.mal&&fase==='buscar')cls.push('pista');if(G.no&&G.no.includes(j))cls.push('no');
  return fase==='buscar'?'<button type="button" class="'+cls.join(' ')+'" data-pn35="w" data-j="'+j+'">'+esc(p.t)+'</button>':'<span class="'+cls.join(' ')+'">'+esc(p.t)+'</span>'}).join(' ');
 return '<div class="ch20say pn35bub" data-chv="gabriga" style="--c:'+C.c+'">'+chSVG('gabriga',76,fase==='hecho'?'piensa':'habla')+'<p><b>'+esc(C.n)+':</b> <span class="chv31t"'+(fase==='buscar'?' role="group" aria-label="Frase de Gabriga: toca la palabra con el error"':'')+'>'+w+'</span></p><button type="button" class="chv31b" data-chv="gabriga" aria-label="Escuchar a '+esc(C.n)+'" title="Escuchar a '+esc(C.n)+'">▶</button></div>'};
/* estado de la partida */
let PN35G=null;
const pn35Nuevo=(lv,i)=>{const prev=PN35G&&PN35G.lv===lv?PN35G:null;PN35G={lv,i,fase:'buscar',fb:0,fc:0,no:[],pista:0,opno:[],racha:prev?prev.racha:0,cr:prev?prev.cr:null,gan:0,esc:0,msg:''};const L=pn35Niv(lv);L.i=i;save()};
const pn35Item=()=>PN35G?(PN35ERR[PN35G.lv]||[])[PN35G.i]:null;
/* ---------- portada de la sección ---------- */
const pn35Portada=()=>{const g=CHR.gabriga?ch20Say('gabriga',esc(CHSAY.gabriga||''),'habla'):'',v=CHR.vinicius?ch20Say('vinicius',esc(CHSAY.vinicius||''),'feliz'):'';
 const tot=PN35LV.reduce((s,l)=>s+pn35Hechos(l),0);
 return '<div class="pn35"><p class="kicker2">Lengua · Gramática en acción</p><h1 tabindex="-1">Los errores de Gabriga</h1>'
  +'<p class="pn35lead">Gabriga es fisioterapeuta, es de Campinas (Brasil) y estudia español en Valencia. Llega tarde, casi nunca hace la tarea, dice lo primero que se le ocurre… y se equivoca muchísimo. Su compañero Vinicius lo ayuda siempre con paciencia. Ayúdalo tú también: encuentra el error, corrígelo y lee la explicación.</p>'
  +'<div class="pn35duo">'+g+v+'</div>'
  +'<section class="pn35como card" aria-labelledby="pn35como"><h2 class="h3" id="pn35como">Cómo se juega</h2><ol><li><b>Encuentra el error.</b> Toca la palabra o el fragmento que está mal en lo que dice Gabriga.</li><li><b>Corrígelo.</b> Elige la forma correcta entre tres o escríbela tú (escribirla da 2 puntos más).</li><li><b>Lee a Vinicius.</b> Te explica el error con calma; puedes escucharlo con el botón ▶.</li></ol>'
  +'<p class="mini">Cada error corregido a la primera vale 10 puntos (5 si necesitas más intentos). Cada cinco aciertos seguidos ganas 5 puntos extra. Con '+PN35INS+' errores corregidos en un nivel consigues su insignia. Si quieres más emoción, activa el contrarreloj de '+PN35CRS+' segundos. Funciona con ratón, con el dedo y con el teclado (Tab, Intro y las teclas 1, 2 y 3).</p></section>'
  +'<h2 class="h3 pn35h2">Elige tu nivel <small class="mini">· '+tot+' de '+PN35LV.length*40+' errores corregidos</small></h2><div class="pn35lvs">'
  +PN35LV.map(l=>{const n=pn35Hechos(l),T=(PN35ERR[l]||[]).length,L=pn35Niv(l),c=pn35Col(l);
   return '<a class="pn35lvc" href="#err-'+l.toLowerCase()+'" style="--c:'+c+'"><span class="pn35lvn">'+l+'</span><b>'+esc((GL[l]||{}).n||l)+'</b><span class="mini">'+T+' situaciones · '+n+' corregidas'+(L.cr?' · récord contrarreloj: '+L.cr:'')+'</span>'+pn35Bar(n,T,c)+(L.b?'<span class="pn35ins">🏅 '+esc(PN35ERRB[l])+'</span>':'<span class="pn35ins off">Insignia: '+esc(PN35ERRB[l])+'</span>')+'</a>'}).join('')+'</div>'
  +'<section class="pn35prof card" aria-labelledby="pn35prof"><h2 class="h3" id="pn35prof">Para el profesorado</h2><p>Los errores son los más frecuentes en hablantes de portugués (falsos amigos, preposiciones, ser y estar, el subjuntivo detrás de «cuando» o «si», la ñ, la doble s…) y los típicos de cada nivel del Plan Curricular del Instituto Cervantes. Las explicaciones siguen la norma de la RAE. En cada nivel tienes la lista completa con las soluciones y una ficha para imprimir.</p>'
  +'<p class="pn35tipos">'+Object.keys(PN35ERRT).map(k=>'<span class="chip">'+esc(PN35ERRT[k])+': '+PN35LV.reduce((s,l)=>s+(PN35ERR[l]||[]).filter(x=>x[5]===k).length,0)+'</span>').join(' ')+'</p></section></div>'};
/* ---------- página de un nivel ---------- */
const pn35Stats=lv=>{const L=pn35Niv(lv),G=PN35G||{},n=pn35Hechos(lv),T=(PN35ERR[lv]||[]).length;
 return '<div class="pn35stats" role="group" aria-label="Tu progreso en '+lv+'"><span><b>'+L.pts+'</b> puntos</span><span>Racha <b>'+(G.racha||0)+'</b></span><span>Mejor racha <b>'+L.best+'</b></span><span><b>'+n+'</b>/'+T+' corregidos</span>'+(L.b?'<span class="pn35ins">🏅 '+esc(PN35ERRB[lv])+'</span>':'<span class="pn35ins off">🏅 a los '+PN35INS+'</span>')+'</div>'+pn35Bar(n,T,pn35Col(lv))};
const pn35Juego=()=>{const G=PN35G,x=pn35Item();if(!G||!x)return '';const lv=G.lv,T=PN35ERR[lv].length,L=pn35Niv(lv),ya=!!L.ok[G.i];
 let h='<div class="pn35top"><p class="pn35num">Situación '+(G.i+1)+' de '+T+(ya?' · <span class="pn35ya">ya corregida</span>':'')+'</p>'+(G.cr?'<p class="pn35cr" role="timer" aria-live="off"><span aria-hidden="true">⏱️</span> <b id="pn35crt">'+Math.max(0,Math.ceil((G.cr.fin-Date.now())/1000))+'</b> s · <b>'+G.cr.n+'</b> aciertos</p>':'')+'</div>'
  +'<p class="pn35ctx"><span aria-hidden="true">📍</span> '+esc(x[0])+'</p>'+pn35Bocadillo(x,G.fase);
 if(G.fase==='buscar'){
  h+='<p class="pn35pide"><b>¿Dónde está el error?</b> Toca la palabra o el fragmento que está mal.</p><div class="pn35acc row"><button type="button" class="btn ghost" data-pn35="pista">💡 Pista</button><button type="button" class="btn ghost" data-pn35="saltar">Saltar</button></div>'}
 else if(G.fase==='corregir'){
  const ops=pn35Mezcla([x[3].split('|')[0]].concat(x[4]),G.i*31+lv.charCodeAt(1));
  h+='<p class="pn35pide"><b>¡Bien visto!</b> «'+esc(x[2])+'» está mal. ¿Cómo se dice bien?</p><div class="pn35ops" role="group" aria-label="Elige la corrección">'
   +ops.map((o,k)=>'<button type="button" class="pn35op'+(G.opno.includes(o)?' no':'')+'" data-pn35="op" data-o="'+esc(o)+'"'+(G.opno.includes(o)?' aria-disabled="true"':'')+'><kbd aria-hidden="true">'+(k+1)+'</kbd> '+esc(o)+'</button>').join('')+'</div>'
   +'<form class="pn35esc" data-pn35="form"><label for="pn35in">O escríbela tú (+2 puntos):</label><span class="pn35escr"><input id="pn35in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" lang="es"><button type="submit" class="btn">Comprobar</button></span></form>'}
 else{
  const c=pn35Corr(x),C=CHR.vinicius?ch20Say('vinicius',esc(x[6]),'habla'):'<p>'+esc(x[6])+'</p>',r=PN35ERRG[(G.i*7+PN35LV.indexOf(lv)*3)%PN35ERRG.length];
  h+='<p class="pn35res"><span class="mini">Así está bien:</span> '+esc(c.a)+'<mark>'+esc(c.b)+'</mark>'+esc(c.c)+' <span class="chip pn35tipo">'+esc(PN35ERRT[x[5]]||'')+'</span></p>'
   +(G.gan?'<p class="pn35gan">+'+G.gan+' puntos'+(G.esc?' (por escribirla)':'')+'</p>':(ya&&!G.cr?'<p class="pn35gan off">Ya lo habías corregido: esta vez no suma puntos.</p>':''))
   +C+(CHR.gabriga?ch20Say('gabriga',esc(r),'feliz'):'')
   +'<div class="pn35acc row"><button type="button" class="btn" data-pn35="sig">Siguiente situación →</button></div>'}
 return h};
/* avisos para lectores de pantalla: la región viva está fuera del bloque que se repinta y solo cambia su texto.
   Si el aviso es igual al anterior, se vacía un instante para que se vuelva a anunciar */
let PN35V=0;
const pn35Di=m=>{const v=document.getElementById('pn35vivo');if(!v)return;m=String(m||'');clearTimeout(PN35V);
 if(m&&v.textContent===m){v.textContent='';PN35V=setTimeout(()=>{v.textContent=m},90)}else v.textContent=m};
const pn35Lista=lv=>'<details class="pn35lista card"><summary><b>Las '+PN35ERR[lv].length+' situaciones de '+lv+' con su solución</b> <span class="mini">(para el profesorado o para repasar)</span></summary><ol>'
 +PN35ERR[lv].map(x=>{const c=pn35Corr(x);return '<li><p>'+esc(x[0])+' «'+esc(x[1])+'»</p><p><b>Error:</b> '+esc(x[2])+' → <b>'+esc(x[3].split('|').join(' / '))+'</b> <span class="chip">'+esc(PN35ERRT[x[5]]||'')+'</span></p><p><b>Correcto:</b> '+esc(c.a+c.b+c.c)+'</p><p class="mini"><b>Vinicius:</b> '+esc(x[6])+'</p></li>'}).join('')+'</ol></details>';
const pn35Nivel=lv=>{const L=pn35Niv(lv);if(!PN35G||PN35G.lv!==lv)pn35Nuevo(lv,Math.min(L.i||0,PN35ERR[lv].length-1));
 const i=PN35LV.indexOf(lv),pv=PN35LV[i-1],nx=PN35LV[i+1],G=PN35G;
 return '<div class="pn35 pn35n" style="--c:'+pn35Col(lv)+'"><p class="pn35miga"><a href="#errores">← Los errores de Gabriga</a></p><p class="kicker2">Lengua · Nivel '+lv+' · '+esc((GL[lv]||{}).n||'')+'</p><h1 tabindex="-1">Los errores de Gabriga · '+lv+'</h1>'
  +'<p class="pn35lead">'+PN35ERR[lv].length+' situaciones de nivel '+lv+' en las que Gabriga se equivoca. Encuentra el error, corrígelo y lee cómo te lo explica Vinicius.</p>'
  +'<div id="pn35st">'+pn35Stats(lv)+'</div>'
  +'<div class="pn35modo row"><button type="button" class="btn'+(G.cr?'':' ghost')+'" data-pn35="cr" aria-pressed="'+(G.cr?'true':'false')+'">⏱️ Contrarreloj de '+PN35CRS+' s</button><button type="button" class="btn ghost" data-pn35="azar">🎲 Al azar</button><button type="button" class="btn ghost" data-pn35="imp">🖨️ Ficha para imprimir</button></div>'
  +'<section class="pn35game card" id="pn35game" aria-label="Situación">'+pn35Juego()+'</section><p class="pn35vivo sr" id="pn35vivo" role="status" aria-live="polite"></p>'
  +'<div class="pn35nav row"><button type="button" class="btn ghost" data-pn35="ant">← Anterior</button><button type="button" class="btn ghost" data-pn35="pos">Siguiente →</button></div>'
  +pn35Lista(lv)
  +'<p class="pn35otros row">'+(pv?'<a class="btn ghost" href="#err-'+pv.toLowerCase()+'">← Nivel '+pv+'</a>':'')+(nx?'<a class="btn ghost" href="#err-'+nx.toLowerCase()+'">Nivel '+nx+' →</a>':'')+'</p></div>'};
/* ---------- pintar ---------- */
const pn35ErrRender=()=>{const o=document.getElementById('pn35err');if(!o)return;let h='';try{h=lpCur()}catch(e){h=''}
 const lv=pn35Lv(h);if(!lv)pn35CrFin(true);if(lv&&PN35G&&PN35G.lv!==lv)pn35CrFin(true);
 o.innerHTML=lv?pn35Nivel(lv):pn35Portada();try{TIT.errores=lv?'Los errores de Gabriga · '+lv:'Los errores de Gabriga'}catch(e){}try{lpFix(o)}catch(e){}};
const pn35Pinta=foco=>{const s=document.getElementById('pn35game');if(!s||!PN35G)return;s.innerHTML=pn35Juego();pn35Di(PN35G.msg);const st=document.getElementById('pn35st');if(st)st.innerHTML=pn35Stats(PN35G.lv);
 const m=document.querySelector('[data-pn35="cr"]');if(m){m.classList.toggle('ghost',!PN35G.cr);m.setAttribute('aria-pressed',PN35G.cr?'true':'false')}
 if(foco){const f=foco==='auto'?(PN35G.fase==='buscar'?s.querySelector('.pn35w'):PN35G.fase==='corregir'?s.querySelector('.pn35op:not(.no)'):s.querySelector('[data-pn35="sig"]')):s.querySelector(foco);
  if(f){try{f.focus({preventScroll:true})}catch(e){}const r=s.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)s.scrollIntoView({block:'start',behavior:'smooth'})}}};
/* ---------- acciones ---------- */
const pn35Ir=(i,foco)=>{const G=PN35G;if(!G)return;const T=PN35ERR[G.lv].length;pn35Nuevo(G.lv,((i%T)+T)%T);pn35Pinta(foco||'auto')};
const pn35Sig=()=>{const G=PN35G;if(!G)return;const L=pn35Niv(G.lv),T=PN35ERR[G.lv].length;
 if(G.cr){const pend=[...Array(T).keys()].filter(k=>!L.ok[k]&&k!==G.i),pool=pend.length?pend:[...Array(T).keys()].filter(k=>k!==G.i);pn35Ir(pool[Math.floor(Math.random()*pool.length)]);return}
 for(let k=1;k<=T;k++){const j=(G.i+k)%T;if(!L.ok[j]){pn35Ir(j);return}}pn35Ir(G.i+1)};
const pn35Toca=j=>{const G=PN35G,x=pn35Item();if(!G||!x||G.fase!=='buscar')return;const P=pn35Pal(x);if(!P[j])return;
 if(P[j].mal){G.fase='corregir';G.msg='Correcto: el error está en «'+x[2]+'». Ahora elige la corrección.';try{jgBeep(true)}catch(e){}pn35Pinta('auto')}
 else{G.fb++;if(!G.no.includes(j))G.no.push(j);if(G.fb>=2)G.pista=1;G.msg='«'+P[j].t+'» está bien. Prueba con otra palabra.'+(G.pista?' Te marcamos una pista.':'');try{jgBeep(false)}catch(e){}pn35Pinta('[data-j="'+j+'"]')}};
const pn35Resuelve=(escrita)=>{const G=PN35G,x=pn35Item(),L=pn35Niv(G.lv);G.fase='hecho';const perfecto=!G.fb&&!G.fc&&!G.pista;
 G.racha=perfecto?G.racha+1:0;if(G.racha>L.best)L.best=G.racha;let gan=0;
 if(!L.ok[G.i]){gan=perfecto?10:5;if(escrita){gan+=2;G.esc=1}if(perfecto&&G.racha&&G.racha%5===0)gan+=5;L.ok[G.i]=1;L.pts+=gan;G.gan=gan}
 if(G.cr)G.cr.n++;
 try{rgEj('errores de Gabriga','err-'+G.lv.toLowerCase()+'-'+(G.i+1),x[1],escrita?pn35Nor(($('#pn35in')||{}).value):x[3].split('|')[0],x[3].split('|')[0],true)}catch(e){}
 save();G.msg='¡Corregido! '+(gan?'+'+gan+' puntos. ':'')+'Lee la explicación de Vinicius.';
 if(gan){try{addPts(gan,'¡Error de Gabriga corregido! +'+gan+' puntos'+(G.racha>=5&&G.racha%5===0?' · racha de '+G.racha:''))}catch(e){}}
 if(!L.b&&pn35Hechos(G.lv)>=PN35INS){L.b=1;save();setTimeout(()=>{try{addPts(20,'🏅 Insignia «'+PN35ERRB[G.lv]+'» (nivel '+G.lv+'). +20 puntos')}catch(e){}},900)}
 try{jgBeep(true)}catch(e){}pn35Pinta('auto')};
const pn35Elige=o=>{const G=PN35G,x=pn35Item();if(!G||!x||G.fase!=='corregir'||G.opno.includes(o))return;
 if(x[3].split('|').includes(o))pn35Resuelve(false);
 else{G.fc++;G.opno.push(o);G.racha=0;G.msg='«'+o+'» no es correcto. Prueba con otra opción.';try{jgBeep(false)}catch(e){}pn35Pinta('.pn35op:not(.no)')}};
const pn35Escribe=()=>{const G=PN35G,x=pn35Item(),i=$('#pn35in');if(!G||!x||!i||G.fase!=='corregir')return;const v=pn35Nor(i.value);if(!v){i.focus();return}
 const strict=x[5]==='ort'||x[5]==='pun',ok=x[3].split('|').some(a=>strict?pn35Nor(a)===v:pn35Nor(a).toLowerCase()===v.toLowerCase());
 if(ok)pn35Resuelve(true);else{G.fc++;G.racha=0;G.msg='Todavía no: «'+v+'» no es la forma correcta. Revisa las tildes y la ortografía, o elige una opción.';try{jgBeep(false)}catch(e){}pn35Pinta();const n=$('#pn35in');if(n){n.value=v;n.focus();n.select()}}};
/* ---------- contrarreloj ---------- */
let PN35T=0;
const pn35CrFin=(callado)=>{clearInterval(PN35T);PN35T=0;const G=PN35G;if(!G||!G.cr)return;const n=G.cr.n,L=pn35Niv(G.lv);G.cr=null;
 if(callado)return;const rec=n>L.cr;if(rec)L.cr=n;try{S.cr21=S.cr21||{};S.cr21['err-'+G.lv]=Math.max(S.cr21['err-'+G.lv]||0,n)}catch(e){}save();
 G.msg='Fin del contrarreloj: '+n+' errores corregidos en '+PN35CRS+' segundos.'+(rec?' ¡Nuevo récord!':'');try{toast('⏱️ '+n+' errores corregidos en '+PN35CRS+' s'+(rec?' · ¡nuevo récord!':''))}catch(e){}pn35Pinta()};
const pn35CrTic=()=>{const G=PN35G,v=document.querySelector('.view[data-view="errores"]');if(!G||!G.cr||!v||v.hidden||pn35Lv(lpCur())!==G.lv){pn35CrFin(true);const b=document.querySelector('[data-pn35="cr"]');if(b){b.classList.add('ghost');b.setAttribute('aria-pressed','false')}return}
 const s=Math.max(0,Math.ceil((G.cr.fin-Date.now())/1000)),t=document.getElementById('pn35crt');if(t)t.textContent=s;if(s<=0)pn35CrFin(false)};
const pn35Cr=()=>{const G=PN35G;if(!G)return;if(G.cr){pn35CrFin(false);return}G.cr={fin:Date.now()+PN35CRS*1000,n:0};G.racha=0;clearInterval(PN35T);PN35T=setInterval(pn35CrTic,250);G.msg='Contrarreloj en marcha: tienes '+PN35CRS+' segundos.';pn35Sig()};
/* ---------- ficha para imprimir ---------- */
const pn35Ficha=lv=>{const A=PN35ERR[lv];let logo='';try{logo=LOGOSVG}catch(e){}
 return '<article class="paper pn35paper"><header class="ph"><span class="plogo">'+logo+'<b>ELEnautas</b> · Los errores de Gabriga</span><span class="plv">'+lv+'</span></header><h2>Los errores de Gabriga · '+lv+'</h2><p class="pmeta">Gabriga, fisioterapeuta brasileño que estudia español, se equivoca en cada frase. Subraya el error y escribe la forma correcta.</p><ol>'
  +A.map(x=>'<li><i>'+esc(x[0])+'</i><br>«'+esc(x[1])+'»<br>Corrección: ______________________</li>').join('')+'</ol><section class="psol"><h3>Soluciones</h3><ol>'
  +A.map(x=>'<li>'+esc(x[2])+' → '+esc(x[3].split('|').join(' / '))+'</li>').join('')+'</ol></section><footer class="pf">ELEnautas · Los errores de Gabriga · Material para fotocopiar</footer></article>'};
/* ---------- eventos ---------- */
document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-pn35]');if(!b||!b.closest('#pn35err'))return;const a=b.dataset.pn35;if(a==='form')return;ev.preventDefault();
 if(a==='w')pn35Toca(+b.dataset.j);
 else if(a==='op')pn35Elige(b.dataset.o);
 else if(a==='pista'){const G=PN35G;if(G&&G.fase==='buscar'){G.pista=1;G.racha=0;G.msg='Pista: mira las palabras marcadas.';pn35Pinta('.pn35w.pista')}}
 else if(a==='saltar'){if(PN35G)PN35G.racha=0;pn35Sig()}
 else if(a==='sig')pn35Sig();
 else if(a==='ant'&&PN35G)pn35Ir(PN35G.i-1,'.pn35w');
 else if(a==='pos'&&PN35G)pn35Ir(PN35G.i+1,'.pn35w');
 else if(a==='azar'&&PN35G)pn35Ir(Math.floor(Math.random()*PN35ERR[PN35G.lv].length));
 else if(a==='cr')pn35Cr();
 else if(a==='imp'&&PN35G){try{PZ={html:pn35Ficha(PN35G.lv)};drawPZ()}catch(e){try{window.print()}catch(er){}}}});
document.addEventListener('submit',ev=>{const f=ev.target;if(!f||!f.matches||!f.matches('[data-pn35="form"]'))return;ev.preventDefault();pn35Escribe()});
document.addEventListener('keydown',ev=>{const G=PN35G;if(!G||G.fase!=='corregir'||ev.altKey||ev.ctrlKey||ev.metaKey)return;const t=ev.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
 if(!/^[1-3]$/.test(ev.key))return;const s=document.getElementById('pn35game');if(!s||!s.offsetParent)return;const B=s.querySelectorAll('.pn35op'),b=B[+ev.key-1];if(b){ev.preventDefault();pn35Elige(b.dataset.o)}});
/* ---------- buscador, direcciones y títulos ---------- */
const pn35ErrSearch=add=>{add('Los errores de Gabriga','Encuentra y corrige los errores de Gabriga, de A1 a C2, con las explicaciones de Vinicius','Lengua','#errores',{x:'errores error frecuente corregir falsos amigos portugués brasileño gramática ortografía puntuación juego Gabriga Vinicius'});
 PN35LV.forEach(l=>{add('Los errores de Gabriga '+l,PN35ERR[l].length+' situaciones para encontrar y corregir errores de nivel '+l,'Lengua','#err-'+l.toLowerCase(),{lv:l,x:'errores corregir falsos amigos '+PN35ERR[l].map(x=>x[2]+' '+x[3].replace(/\|/g,' ')).join(' ')});
  PN35ERR[l].forEach(x=>add('«'+x[2]+'» → «'+x[3].split('|')[0]+'»','Los errores de Gabriga · '+l+' · '+(PN35ERRT[x[5]]||''),'Lengua','#err-'+l.toLowerCase(),{lv:l,x:x[1]+' '+x[6]}))})};
const pn35ErrMeta=h=>{if(h==='errores')return {t:'Los errores de Gabriga',d:'Juego para encontrar y corregir errores frecuentes del español, de A1 a C2: Gabriga se equivoca y Vinicius explica la regla con respeto. 240 situaciones con puntos, racha, contrarreloj e insignias.'};const lv=pn35Lv(h);if(!lv)return null;const fa=PN35ERR[lv].filter(x=>x[5]==='fa').length;
 return {t:'Los errores de Gabriga · Español '+lv,d:PN35ERR[lv].length+' situaciones de nivel '+lv+' en las que Gabriga, fisioterapeuta brasileño que estudia español, se equivoca: encuentra el error, corrígelo y lee la explicación de Vinicius. '+(fa?fa+' falsos amigos del portugués, ':'')+'gramática, léxico y ortografía.'}};
const pn35ErrRoutes=()=>['errores'].concat(PN35LV.map(l=>'err-'+l.toLowerCase()));
/* insignias de cada nivel en el pasaporte */
try{PN35LV.forEach(l=>BAD.push({t:PN35ERRB[l]+' ('+l+')',d:'Corrige '+PN35INS+' errores de Gabriga de nivel '+l+'.',ok:()=>{try{return pn35Hechos(l)>=PN35INS}catch(e){return false}}}))}catch(e){}
/* la franja de presentación de la sección (components/elenco-en-secciones.js): Marcelo y Jorge presentan a los dos invitados */
try{EL31.errores=[['marcelo','Te presento a Gabriga y a Vinicius, que estudian español en Valencia. Gabriga llega tarde, se equivoca y se ríe. Vinicius le explica cada error con calma.'],['jorge','Equivocarse es parte de aprender. Busca el error en cada frase, corrígelo y lee la explicación. ¿Probamos con tu nivel?']]}catch(e){}
/* nombre del apartado en los otros idiomas de la interfaz */
try{const r=['Los errores de Gabriga',"Gabriga's mistakes",'Ошибки Габриги','أخطاء غابريغا','加布里加的错误','Les erreurs de Gabriga','Gabrigas Fehler','Błędy Gabrigi','Gabriga hibái','Gabrigovy chyby','गैब्रिगा की गलतियाँ','ガブリガの間違い','Gli errori di Gabriga'];if(!I18M.has(r[0])){I18.push(r);I18M.set(r[0],r)}}catch(e){}
