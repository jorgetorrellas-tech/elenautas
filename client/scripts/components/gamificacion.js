/* ELEnautas · gm41 · Gamificación de las actividades: rosco, ahorcado, rayuela, memoria y juego de rol
   API:
   gm41Pinta(contenedor, {lv, titulo, k?, fun?, tema?, items:[{p,d,e?,img?}], preguntas:[{q,a,opciones?,x?}], rol:[situaciones], exp:[exponentes]})
     Pinta en el contenedor el bloque «🎲 Juega con esta actividad» con al menos tres juegos elegidos según los datos.
   gm41Ad({re, sec, sitio(h), datos(h), clave?(h)})
     Registra el adaptador de una sección: al pintarse una ruta que cumple «re», se extraen los datos y se pinta el bloque.
   Todo lo que declara este archivo lleva el prefijo gm41. */
const GM41={},GM41T={},GM41AD=[];
const GM41N={rosco:['🔤','Rosco de letras','Adivina una palabra por cada letra.'],ahorcado:['🌻','Ahorcado','Descubre la palabra letra a letra antes de que la flor pierda sus pétalos.'],memoria:['🧠','Memoria','Encuentra las parejas.'],rayuela:['🪨','Rayuela','Tira la piedra, responde y salta hasta el cielo.'],rol:['🎭','Juego de rol','Tarjetas A y B para hablar en pareja o en grupo.']};
const GM41ORD=['rosco','ahorcado','memoria','rayuela','rol'];
const GM41LV=['A1','A2','B1','B2','C1','C2'];
/* ---------- utilidades ---------- */
const gm41Txt=s=>xStrip(String(s==null?'':s)).replace(/\s+/g,' ').trim();
const gm41Base=w=>gm41Txt(w).replace(/^(el|la|los|las|un|una|unos|unas|lo)\s+/i,'').replace(/^[¿¡«"“(]+|[?!.,;:»"”)…]+$/g,'').trim();
const gm41L=c=>{const u=String(c||'').toUpperCase();if(u==='Ñ')return 'Ñ';return u.normalize('NFD').replace(/[̀-ͯ]/g,'').charAt(0)};
const gm41Fold=s=>xFold(String(s||'').replace(/^(el|la|los|las|un|una|unos|unas)\s+/i,''));
const gm41Lv=lv=>GM41LV.includes(lv)?lv:'A1';
const gm41Col=lv=>(GL[gm41Lv(lv)]||{c:'#1f3fae'}).c;
const gm41Say=t=>{try{speak(t)}catch(e){}};
const gm41Auto=(t)=>{if(S.gm41v)gm41Say(t)};
const gm41Beep=ok=>{try{if(S.snd21!==false)jgBeep(ok)}catch(e){}};
const gm41Win=(g,p,msg)=>{try{jgWin(g,p,msg)}catch(e){try{addPts(p,msg)}catch(e2){}}};
const gm41Reg=(tipo,k,q,r,s,ok)=>{try{rgEj(tipo,k,q,r,s,ok)}catch(e){}};
const gm41Red=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const gm41Clock=s=>Math.floor(Math.max(0,s)/60)+':'+String(Math.max(0,s)%60).padStart(2,'0');
const gm41Stop=k=>{if(GM41T[k]){clearInterval(GM41T[k]);delete GM41T[k]}};
const gm41El=k=>document.getElementById('gm41-'+k);
const gm41Pl=(n,a,b)=>n+' '+(n===1?a:b);
/* ---------- normalización de los datos de una actividad ---------- */
const gm41Norm=d=>{d=d||{};const lv=gm41Lv(d.lv),seen=new Set(),items=[];
 (d.items||[]).forEach(x=>{if(!x)return;const p=gm41Txt(x.p),df=gm41Txt(x.d);if(!p||!df||p.length>60)return;const f=xFold(p);if(!f||seen.has(f))return;seen.add(f);items.push({p,d:df.length>220?df.slice(0,217).replace(/\s+\S*$/,'')+'…':df,e:gm41Txt(x.e||''),img:String(x.img||'').trim(),par:!!x.par})});
 const sq=new Set(),preguntas=[];
 (d.preguntas||[]).forEach(q=>{if(!q)return;const qq=gm41Txt(q.q),a=gm41Txt(q.a);if(!qq||!a||sq.has(xFold(qq)+'|'+xFold(a)))return;sq.add(xFold(qq)+'|'+xFold(a));let o=(q.opciones||[]).map(gm41Txt).filter(Boolean);o=[...new Set(o)];if(o.length&&!o.some(x=>xFold(x)===xFold(a)))o.unshift(a);preguntas.push({q:qq,a,opciones:o.length>=2?o:[],x:gm41Txt(q.x||'')})});
 const rol=(d.rol||[]).map(r=>typeof r==='string'?{sit:gm41Txt(r)}:r&&{sit:gm41Txt(r.sit||r.s||''),a:gm41Txt(r.a||''),b:gm41Txt(r.b||''),c:gm41Txt(r.c||''),objA:gm41Txt(r.objA||''),objB:gm41Txt(r.objB||''),exp:(r.exp||[]).map(gm41Txt).filter(Boolean)}).filter(r=>r&&r.sit);
 const exp=[...new Set((d.exp||[]).map(gm41Txt).filter(x=>x&&x.length<=90))];
 return {lv,titulo:gm41Txt(d.titulo||'esta actividad'),fun:gm41Txt(d.fun||''),tema:gm41Txt(d.tema||''),sec:gm41Txt(d.sec||''),items,preguntas,rol,exp,extra:gm41Txt(d.nota||'')}};
/* ---------- qué juegos admiten los datos ---------- */
const gm41WordOk=w=>{const b=gm41Base(w);return b.length>=2&&b.length<=26&&b.split(/\s+/).length<=3&&/^[a-záéíóúüñ' -]+$/i.test(b)};
const gm41RoscoL=(D,seed)=>{const r=xRng(seed),C=xMix(D.items.filter(x=>!x.par&&gm41WordOk(x.p)),r),used=new Set(),L=[];
 const AB='ABCDEFGHIJLMNÑOPQRSTUVXYZ'.split('');
 AB.forEach(l=>{const x=C.find(y=>!used.has(y)&&gm41L(gm41Base(y.p).charAt(0))===l);if(x){used.add(x);L.push({l,m:'e',p:x.p,b:gm41Base(x.p),d:x.d,e:x.e})}});
 if(L.length<12)AB.forEach(l=>{if(L.length>=12||L.some(y=>y.l===l))return;const x=C.find(y=>!used.has(y)&&[...gm41Base(y.p)].some(c=>gm41L(c)===l));if(x){used.add(x);L.push({l,m:'c',p:x.p,b:gm41Base(x.p),d:x.d,e:x.e})}});
 L.sort((a,b)=>AB.indexOf(a.l)-AB.indexOf(b.l));return L.slice(0,20)};
const gm41AhL=D=>{const out=[],seen=new Set(),ok=w=>{const b=gm41Base(w),n=b.replace(/[^a-záéíóúüñ]/gi,'').length;return n>=3&&n<=22&&b.split(/\s+/).length<=4&&/^[a-záéíóúüñ ,'-]+$/i.test(b)};
 D.items.forEach(x=>{if(!x.par&&ok(x.p)&&!seen.has(xFold(gm41Base(x.p)))){seen.add(xFold(gm41Base(x.p)));out.push({w:gm41Base(x.p),full:x.p,d:x.d})}});
 D.preguntas.forEach(q=>{if(ok(q.a)&&!/^(sí|no)\b/i.test(q.a)&&!seen.has(xFold(gm41Base(q.a)))&&q.q.length<=160){seen.add(xFold(gm41Base(q.a)));out.push({w:gm41Base(q.a),full:q.a,d:q.q})}});return out};
const gm41MemP=D=>{const P=[],sa=new Set(),sb=new Set(),add=(a,b,emo,lab)=>{const fa=xFold(a),fb=xFold(b);if(!a||!b||sa.has(fa)||sb.has(fb)||fa===fb)return;sa.add(fa);sb.add(fb);P.push({a,b,emo:emo||'',lab:lab||b})};
 const emo=D.items.filter(x=>x.img&&x.img.length<=8).length>=4;
 D.items.forEach(x=>{if(x.p.length>40)return;if(emo&&x.img&&x.img.length<=8)add(x.p,x.d.length<=60?x.d:x.d.slice(0,57)+'…',x.img,x.d);else if(x.d.length<=90)add(x.p,x.d)});
 D.preguntas.forEach(q=>{if(q.q.length<=100&&q.a.length<=50)add(q.a,q.q)});return P};
const gm41RayQ=D=>{const Q=[],seen=new Set(),ans=D.preguntas.map(q=>q.a);
 D.preguntas.forEach(q=>{let o=q.opciones;if(o.length<2){const ds=xMix(ans.filter(a=>xFold(a)!==xFold(q.a)&&a.length<=Math.max(40,q.a.length*2)),xRng(hs(q.q))).slice(0,2);o=ds.length?[q.a].concat(ds):[]}Q.push({q:q.q,a:q.a,o,x:q.x})});
 const W=D.items.filter(x=>!x.par&&x.p.length<=40);
 W.forEach((x,i)=>{const ds=xMix(W.filter(y=>y!==x).map(y=>y.p),xRng(hs(x.p))).slice(0,2);if(ds.length<2)return;Q.push({q:/^(Completa|¿)/.test(x.d)?x.d:'¿Qué palabra o expresión corresponde a esta pista? «'+x.d+'»',a:x.p,o:[x.p].concat(ds),x:x.e?x.p+': '+x.e:''})});
 return Q.filter(q=>{const f=xFold(q.q)+'|'+xFold(q.a);if(seen.has(f))return false;seen.add(f);return true})};
const gm41Disp=D=>{const g={rosco:gm41RoscoL(D,7).length>=6,ahorcado:gm41AhL(D).length>=2,memoria:gm41MemP(D).length>=4,rayuela:gm41RayQ(D).length>=5,rol:true};return GM41ORD.filter(x=>g[x])};
/* si a una actividad le faltan datos, se completa con el vocabulario de las clases temáticas del mismo nivel (datos reales de la web) */
const gm41Fill=D=>{if(gm41Disp(D).length>=3)return D;let B=[];try{B=jgBank(D.lv,'Todas')}catch(e){B=[]}if(!B.length)return D;
 const r=xRng(hs(D.titulo+D.lv)),seen=new Set(D.items.map(x=>xFold(x.p)));xMix(B,r).forEach(x=>{if(D.items.length>=16||seen.has(xFold(x.full)))return;seen.add(xFold(x.full));D.items.push({p:x.full,d:x.d,e:'',img:x.e||''})});
 D.extra=(D.extra?D.extra+' ':'')+'Para completar los juegos se añaden palabras de las clases temáticas de nivel '+D.lv+'.';return D};
/* ---------- bloque y pestañas ---------- */
const gm41Pinta=(el,d)=>{if(!el)return null;let D=gm41Fill(gm41Norm(d));const k=(d&&d.k?String(d.k):'x'+hs(D.titulo+D.lv)).replace(/[^\w-]/g,'_');
 const J=gm41Disp(D),prev=GM41[k];GM41[k]={k,D,J,cur:prev&&J.includes(prev.cur)?prev.cur:J[0],g:{},n:prev?prev.n:{}};
 const c=gm41Col(D.lv);
 el.innerHTML='<section class="gm41" id="gm41-'+k+'" data-k="'+k+'" data-lv="'+D.lv+'" style="--c:'+c+'" aria-labelledby="gm41h-'+k+'">'
  +'<header class="gm41hd"><div class="gm41ht"><h2 class="h3" id="gm41h-'+k+'"><span aria-hidden="true">🎲</span> Juega con esta actividad</h2><p class="gm41sub">'+J.length+' juegos con las palabras y las preguntas de «'+esc(D.titulo)+'». Cada partida suma puntos.</p></div><span class="lvb" style="--c:'+c+'">'+D.lv+'</span>'
  +'<button type="button" class="gm41voz" data-gm41="voz" aria-pressed="'+(!!S.gm41v)+'" title="Leer en voz alta cada pista nueva">'+(S.gm41v?'🔊':'🔈')+' Voz</button></header>'
  +'<div class="gm41tabs" role="tablist" aria-label="Juegos de esta actividad">'+J.map(g=>'<button type="button" role="tab" id="gm41t-'+k+'-'+g+'" aria-controls="gm41p-'+k+'" aria-selected="'+(g===GM41[k].cur)+'" tabindex="'+(g===GM41[k].cur?0:-1)+'" data-gm41="tab" data-g="'+g+'"><span aria-hidden="true">'+GM41N[g][0]+'</span> '+GM41N[g][1]+'</button>').join('')+'</div>'
  +'<div class="gm41p" role="tabpanel" id="gm41p-'+k+'" aria-labelledby="gm41t-'+k+'-'+GM41[k].cur+'"></div>'
  +'<p class="sr" aria-live="polite" id="gm41sr-'+k+'"></p>'
  +(D.extra?'<p class="mini gm41nota">'+esc(D.extra)+'</p>':'')+'</section>';
 gm41Draw(k);return GM41[k]};
const gm41Live=(k,t)=>{const s=document.getElementById('gm41sr-'+k);if(s){s.textContent='';setTimeout(()=>{s.textContent=t},30)}};
const gm41Draw=(k,foco)=>{const B=GM41[k],el=gm41El(k);if(!B||!el)return;const p=el.querySelector('.gm41p'),g=B.cur;if(!B.g[g])gm41New(k,g);
 p.setAttribute('aria-labelledby','gm41t-'+k+'-'+g);p.className='gm41p gm41-'+g;
 p.innerHTML='<div class="gm41bar"><p class="gm41ins"><b>'+GM41N[g][0]+' '+GM41N[g][1]+'.</b> '+GM41N[g][2]+'</p><div class="gm41tools">'+(g==='rosco'?gm41RoscoTime(k):'')+'<button type="button" class="btn ghost" data-gm41="otra">↻ Otra partida</button>'+(g!=='ahorcado'?'<button type="button" class="btn ghost" data-gm41="print" title="Imprimir o guardar en PDF">🖨️ Imprimir</button>':'')+'</div></div>'
  +({rosco:gm41RoscoH,ahorcado:gm41AhH,memoria:gm41MemH,rayuela:gm41RayH,rol:gm41RolH}[g])(k);
 if(foco){const f=typeof foco==='function'?foco(p):p.querySelector(foco);if(f)try{f.focus({preventScroll:true})}catch(e){}}};
const gm41New=(k,g)=>{const B=GM41[k];B.n[g]=(B.n[g]||0)+1;gm41Stop(k);const seed=hs(k+g)+B.n[g]*7919,r=xRng(seed),D=B.D;let G={seed,fin:0};
 if(g==='rosco'){G.L=gm41RoscoL(D,seed);G.st=G.L.map(()=>0);G.i=0;G.ti=B.ti||0;G.left=G.ti;G.msg='';G.go=0}
 if(g==='ahorcado'){const W=gm41AhL(D);G.W=xMix(W,r);G.j=0;gm41AhSet(G)}
 if(g==='memoria'){const P=xMix(gm41MemP(D),r).slice(0,6);G.P=P;const C=[];P.forEach((x,i)=>{C.push({i,s:'a',t:x.a});C.push({i,s:'b',t:x.b,emo:x.emo,lab:x.lab})});G.C=xMix(C,r);G.open=[];G.ok=[];G.mv=0;G.lock=0}
 if(g==='rayuela'){const Q=xMix(gm41RayQ(D),r),C=[];for(let i=0;i<11;i++)C.push(Q[i%Q.length]);G.Q=C.map(q=>Object.assign({},q,{o:q.o.length?xMix(q.o,r):[]}));G.pos=0;G.t=null;G.fal=0;G.res=null;G.msg='Toca «Tirar la piedra» para empezar.'}
 if(g==='rol'){G.R=gm41RolSits(D);G.s=B.g.rol?((B.g.rol.s+1)%G.R.length):0;G.modo=(B.g.rol&&B.g.rol.modo)||'p';G.dur=(B.g.rol&&B.g.rol.dur)||180;G.left=G.dur;G.run=0;G.ev={};G.quien='auto'}
 B.g[g]=G;return G};
/* ---------- ROSCO ---------- */
const gm41RoscoTime=k=>{const B=GM41[k];return '<label class="gm41sel">Tiempo <select data-gm41="rtime"><option value="0"'+(!B.ti?' selected':'')+'>sin límite</option><option value="180"'+(B.ti===180?' selected':'')+'>3 minutos</option><option value="300"'+(B.ti===300?' selected':'')+'>5 minutos</option></select></label>'};
const gm41RoscoSVG=(G)=>{const N=G.L.length,R=N>14?122:116,cx=150,cy=150,rr=N>16?15:N>12?17:19,done=G.fin;
 return '<svg viewBox="0 0 300 300" class="gm41wheel" role="img" aria-label="Rosco: '+G.st.filter(s=>s===1).length+' aciertos, '+G.st.filter(s=>s===2).length+' fallos y '+G.st.filter(s=>!s).length+' letras pendientes"><circle cx="150" cy="150" r="'+(R+rr+8)+'" class="gm41wbg"/>'
  +G.L.map((y,j)=>{const a=-Math.PI/2+j*2*Math.PI/N,X=cx+R*Math.cos(a),Y=cy+R*Math.sin(a),cl=G.st[j]===1?'ok':G.st[j]===2?'ko':(j===G.i&&!done?'cur':'');return '<g class="gm41lt '+cl+'"><circle cx="'+X.toFixed(1)+'" cy="'+Y.toFixed(1)+'" r="'+rr+'"/><text x="'+X.toFixed(1)+'" y="'+(Y+rr*.36).toFixed(1)+'" text-anchor="middle" font-size="'+Math.round(rr*1.02)+'">'+y.l+'</text></g>'}).join('')
  +'<text x="150" y="146" text-anchor="middle" class="gm41wt gm41rt">'+(G.ti?gm41Clock(G.left):G.st.filter(s=>s===1).length+'/'+N)+'</text><text x="150" y="172" text-anchor="middle" class="gm41ws">'+(G.ti?G.st.filter(s=>s===1).length+' aciertos':'aciertos')+'</text></svg>'};
const gm41RoscoH=k=>{const G=GM41[k].g.rosco,N=G.L.length,x=G.L[G.i];
 let h='<div class="gm41rosco">'+gm41RoscoSVG(G)+'<div class="gm41rq">';
 if(G.fin){const ok=G.st.filter(s=>s===1).length;h+='<p class="gm41win" role="status">'+(ok===N?'🎉 ¡Rosco perfecto! '+N+' de '+N+'.':'Fin del rosco: '+gm41Pl(ok,'acierto','aciertos')+' de '+N+'.')+(G.pts?' +'+G.pts+' puntos.':'')+'</p><ul class="gm41sum">'+G.L.map((y,j)=>'<li class="'+(G.st[j]===1?'ok':'ko')+'"><span aria-hidden="true">'+(G.st[j]===1?'✅':G.st[j]===2?'❌':'⏭️')+'</span> <b>'+y.l+'</b> · '+esc(y.p)+' <small>'+esc(y.d)+'</small><span class="sr"> ('+(G.st[j]===1?'acierto':G.st[j]===2?'fallo':'sin responder')+')</span></li>').join('')+'</ul>'}
 else h+='<p class="gm41l">'+(x.m==='e'?'Empieza por':'Contiene la')+' <b>'+x.l+'</b></p><p class="gm41clue">'+esc(x.d)+' <button type="button" class="gm41say" data-gm41="say" data-t="'+esc(x.d)+'" aria-label="Escuchar la pista">🔊</button></p>'
  +'<label class="gm41in"><span class="sr">Tu respuesta para la letra '+x.l+'</span><input type="text" class="gm41inp" data-gm41k="rosco" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40" placeholder="Escribe la palabra"></label><div class="row"><button type="button" class="btn" data-gm41="rok">Comprobar</button><button type="button" class="btn ghost" data-gm41="rpas">Pasar ⏭️</button></div><p class="gm41fb'+(G.msgc?' '+G.msgc:'')+'">'+esc(G.msg||'')+'</p><p class="mini">'+gm41Pl(G.st.filter(s=>!s).length,'letra pendiente','letras pendientes')+'. Puedes escribir sin tildes: se acepta y te enseñamos la forma correcta.</p>';
 return h+'</div></div>'};
const gm41RoscoTick=k=>{const G=GM41[k].g.rosco;gm41Stop(k);if(!G.ti||G.fin)return;GM41T[k]=setInterval(()=>{const el=gm41El(k);if(!el||!GM41[k]||GM41[k].cur!=='rosco'||GM41[k].g.rosco!==G){gm41Stop(k);return}G.left--;const t=el.querySelector('.gm41rt');if(t)t.textContent=gm41Clock(G.left);if(G.left===60)gm41Live(k,'Queda un minuto.');if(G.left<=0){gm41RoscoEnd(k);gm41Draw(k,'.gm41win')}},1000)};
const gm41RoscoEnd=k=>{const G=GM41[k].g.rosco;if(G.fin)return;G.fin=1;gm41Stop(k);const N=G.L.length,ok=G.st.filter(s=>s===1).length;G.pts=ok===N?8:ok>=N*.6?5:ok?2:0;
 if(G.pts)gm41Win('gm41-rosco',G.pts,(ok===N?'¡Rosco perfecto!':'Rosco terminado')+' +'+G.pts+' puntos');if(ok===N){S.jg21=S.jg21||{};S.jg21['gm41-rosco-perfecto']=(S.jg21['gm41-rosco-perfecto']||0)+1;save()}
 gm41Live(k,'Fin del rosco: '+ok+' de '+N+' aciertos.')};
const gm41RoscoNext=G=>{const N=G.L.length;for(let t=1;t<=N;t++){const c=(G.i+t)%N;if(!G.st[c])return c}return -1};
const gm41RoscoAns=(k,pasa)=>{const B=GM41[k],G=B.g.rosco;if(G.fin)return;const el=gm41El(k),x=G.L[G.i];if(!G.go){G.go=1;gm41RoscoTick(k)}
 if(!pasa){const inp=el.querySelector('.gm41inp'),v=inp?inp.value.trim():'';if(!v){gm41Live(k,'Escribe una palabra o pulsa Pasar.');return}
  const ok=[x.b,x.p].some(t=>gm41Fold(t)===gm41Fold(v)),exact=[x.b,x.p].some(t=>t.toLowerCase()===v.toLowerCase());G.st[G.i]=ok?1:2;
  G.msg=ok?(exact?'✅ ¡Correcto! '+x.p+'.':'✅ ¡Correcto! Se escribe así: «'+x.p+'».'):'❌ No es «'+v+'». Era «'+x.p+'».';G.msgc=ok?'good':'bad';gm41Beep(ok);gm41Reg('rosco',k,(x.m==='e'?'Empieza por ':'Contiene la ')+x.l+': '+x.d,v,x.p,ok)}
 else{G.msg='Has pasado la '+x.l+'. Volverá al final.';G.msgc=''}
 const n=gm41RoscoNext(G);if(n<0||G.st.every(s=>s)){gm41RoscoEnd(k);gm41Draw(k,'.gm41win');return}G.i=n;gm41Draw(k,'.gm41inp');gm41Live(k,G.msg+' Letra '+G.L[n].l+': '+G.L[n].d);gm41Auto(G.L[n].d)};
/* ---------- AHORCADO (una flor que pierde pétalos) ---------- */
const gm41AhSet=G=>{const x=G.W[G.j%Math.max(1,G.W.length)];G.x=x;G.tried=[];G.keys=[];G.miss=0;G.max=7;G.end=0;G.msg='';G.ac=[]};
const gm41AhFlor=(m,max,end)=>{let s='<svg viewBox="0 0 200 210" class="gm41flor" role="img" aria-label="Flor con '+(max-m)+' de '+max+' pétalos"><rect x="0" y="0" width="200" height="210" rx="18" class="gm41fsky"/><path d="M0 188h200v22H0z" class="gm41fsuelo"/><path d="M100 188V96" stroke="#2f7d32" stroke-width="6" fill="none"/><path d="M100 150q-28-8-34-30q26 2 34 24z" fill="#3f9142"/><path d="M100 164q26-10 34-30q-28 4-34 26z" fill="#2f7d32"/>';
 for(let i=0;i<max;i++){const a=-Math.PI/2+i*2*Math.PI/max,x=100+34*Math.cos(a),y=78+34*Math.sin(a);if(i<max-m)s+='<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="19" ry="12" transform="rotate('+(a*180/Math.PI).toFixed(0)+' '+x.toFixed(1)+' '+y.toFixed(1)+')" class="gm41pet"/>';else s+='<ellipse cx="'+(30+i*22)+'" cy="196" rx="9" ry="5" class="gm41pet caida"/>'}
 s+='<circle cx="100" cy="78" r="22" fill="#ffb000" stroke="#a86f00" stroke-width="2"/>'+(end<0?'<path d="M91 76q3-3 6 0M103 76q3-3 6 0" stroke="#3a2a1a" stroke-width="2" fill="none"/><path d="M93 88q7-4 14 0" stroke="#3a2a1a" stroke-width="2" fill="none"/>':'<circle cx="93" cy="75" r="2.6" fill="#3a2a1a"/><circle cx="107" cy="75" r="2.6" fill="#3a2a1a"/><path d="M92 85q8 '+(end>0?8:6)+' 16 0" stroke="#3a2a1a" stroke-width="2.2" fill="none"/>')+(end>0?'<text x="160" y="40" font-size="22">✨</text><text x="22" y="52" font-size="18">✨</text>':'')+'</svg>';return s};
const gm41AhSlots=G=>[...G.x.w].map(ch=>/[a-záéíóúüñ]/i.test(ch)?gm41L(ch):null);
const gm41AhState=G=>{const L=gm41AhSlots(G),won=L.every(c=>c===null||G.tried.includes(c));G.end=won?1:G.miss>=G.max?-1:0;return L};
const gm41AhH=k=>{const G=GM41[k].g.ahorcado;if(!G.x)return '<p>No hay palabras para este juego.</p>';const L=gm41AhState(G);
 const shown=[...G.x.w].map((ch,i)=>L[i]===null?(ch===' '?'<span class="gm41sp"></span>':'<span class="gm41ch p">'+esc(ch)+'</span>'):(G.tried.includes(L[i])||G.end?'<span class="gm41ch'+(G.end<0&&!G.tried.includes(L[i])?' miss':'')+(/[áéíóúü]/i.test(ch)?' til':'')+'">'+esc(ch.toUpperCase())+'</span>':'<span class="gm41ch e"></span>')).join('');
 const left=L.filter((c,i)=>c!==null&&!G.tried.includes(c)).length;
 const KB='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('').concat(['Á','É','Í','Ó','Ú','Ü']);
 return '<div class="gm41ah">'+gm41AhFlor(G.miss,G.max,G.end)+'<div class="gm41ahm"><p class="gm41clue"><b>Pista:</b> '+esc(G.x.d)+' <button type="button" class="gm41say" data-gm41="say" data-t="'+esc(G.x.d)+'" aria-label="Escuchar la pista">🔊</button></p>'
  +'<p class="gm41word" aria-hidden="true">'+shown+'</p><p class="sr">'+(G.end?'La palabra es '+esc(G.x.w)+'.':'Palabra de '+gm41Pl(L.filter(c=>c!==null).length,'letra','letras')+'; faltan '+left+'. Letras probadas: '+(G.keys.join(', ')||'ninguna')+'.')+'</p>'
  +'<p class="mini">Pétalos: <b>'+(G.max-G.miss)+'</b> de '+G.max+' · Palabra '+(G.j%G.W.length+1)+' de '+G.W.length+'</p>'
  +(G.end?'<p class="gm41win '+(G.end>0?'good':'bad')+'" role="status">'+(G.end>0?'🎉 ¡Muy bien! Es «'+esc(G.x.full)+'».'+(G.pts?' +'+G.pts+' puntos.':''):'🌱 La flor se ha quedado sin pétalos. Era «'+esc(G.x.full)+'».')+'</p><div class="row"><button type="button" class="btn" data-gm41="ahsig">Siguiente palabra →</button></div>'
   :'<div class="gm41kb" role="group" aria-label="Teclado: elige una letra">'+KB.map(c=>{const b=gm41L(c),u=G.tried.includes(b),ok=u&&L.includes(b);return '<button type="button" data-gm41="ahk" data-l="'+c+'"'+(u?' disabled class="'+(ok?'ok':'ko')+'"':'')+' aria-label="Letra '+c+(u?(ok?', está':', no está'):'')+'">'+c+'</button>'}).join('')+'</div>'
   +'<label class="gm41in"><span>O escribe una letra o la palabra entera y pulsa Intro:</span><input type="text" class="gm41inp" data-gm41k="ahorcado" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40"></label>')
  +(G.end&&!/tilde|escribe/i.test(G.msg)?'':'<p class="gm41fb'+(G.msgc?' '+G.msgc:'')+'">'+esc(G.msg)+'</p>')+'</div></div>'};
const gm41AhTry=(k,v)=>{const G=GM41[k].g.ahorcado;if(!G||G.end||!v)return;v=String(v).trim();if(!v)return;const L=gm41AhSlots(G);
 if([...v].filter(c=>/[a-záéíóúüñ]/i.test(c)).length>1){const ok=xFold(v)===xFold(G.x.w)||xFold(v)===xFold(G.x.full);if(ok){L.forEach(c=>{if(c&&!G.tried.includes(c))G.tried.push(c)});G.keys.push(v);G.msg=v.toLowerCase()===G.x.w.toLowerCase()||v.toLowerCase()===G.x.full.toLowerCase()?'¡Has acertado la palabra entera!':'¡Correcto! Fíjate en cómo se escribe: «'+G.x.w+'».';G.msgc='good'}else{G.miss=Math.min(G.max,G.miss+1);G.msg='No es «'+v+'». Pierdes un pétalo.';G.msgc='bad';gm41Beep(0)}}
 else{const b=gm41L(v);if(!b||!/[A-ZÑ]/.test(b))return;if(G.tried.includes(b)){G.msg='Ya has probado la '+b+'.';G.msgc='';gm41Draw(k,'.gm41kb button:not([disabled])');return}G.tried.push(b);G.keys.push(v.toUpperCase());
  if(L.includes(b)){const acc=[...G.x.w].filter(c=>gm41L(c)===b&&c.toLowerCase()!==v.toLowerCase()&&/[áéíóúü]/i.test(c+v));G.msg=acc.length?'¡Sí está! Ojo a la tilde: aquí se escribe «'+acc[0].toLowerCase()+'».':'¡Sí está la '+b+'!';G.msgc='good';gm41Beep(1)}
  else{G.miss++;G.msg='La '+v.toUpperCase()+' no está.';G.msgc='bad';gm41Beep(0)}}
 gm41AhState(G);if(G.end){gm41Reg('ahorcado',k,G.x.d,G.keys.join(' '),G.x.full,G.end>0);if(G.end>0){G.pts=3;gm41Win('ahorcado',3,'¡Ahorcado ganado! +3 puntos');gm41Live(k,'¡Muy bien! La palabra es '+G.x.full+'.');gm41Auto(G.x.full)}else{gm41Beep(0);gm41Live(k,'Se acabaron los pétalos. Era '+G.x.full+'.')}}else gm41Live(k,G.msg);
 const inF=document.activeElement&&document.activeElement.classList.contains('gm41inp'),from=String(v).toUpperCase();
 gm41Draw(k,G.end?'[data-gm41="ahsig"]':inF?'.gm41inp':p=>{const K=$$('.gm41kb button',p),i=K.findIndex(x=>x.dataset.l===from);return K.slice(Math.max(0,i)).concat(K).find(x=>!x.disabled)})};
/* ---------- MEMORIA ---------- */
const gm41MemH=k=>{const G=GM41[k].g.memoria,n=G.P.length,done=G.ok.length===n;
 return '<p class="gm41cnt"><span>Parejas: <b>'+G.ok.length+'/'+n+'</b></span><span>Intentos: <b>'+G.mv+'</b></span></p><div class="gm41mem" role="group" aria-label="Cartas de memoria">'+G.C.map((c,j)=>{const ok=G.ok.includes(c.i),on=ok||G.open.includes(j),lab=on?(c.s==='b'&&c.emo?c.emo+' '+c.lab:c.t):'boca abajo';
  return '<button type="button" class="gm41card'+(on?' on':'')+(ok?' ok':'')+(c.s==='b'?' b':'')+'" data-gm41="mc" data-j="'+j+'" aria-label="Carta '+(j+1)+': '+esc(lab)+(ok?', pareja encontrada':'')+'"'+(ok?' aria-disabled="true"':'')+'>'+(on?(c.s==='b'&&c.emo?'<span class="gm41emo" aria-hidden="true">'+esc(c.emo)+'</span><small>'+esc(c.t)+'</small>':'<span class="gm41ct'+(c.t.length>34?' lg':'')+'">'+esc(c.t)+'</span>'):'<span class="gm41dorso" aria-hidden="true">?</span>')+'</button>'}).join('')+'</div>'
  +(done?'<p class="gm41win good" role="status">🎉 ¡Todas las parejas en '+gm41Pl(G.mv,'intento','intentos')+'!'+(G.pts?' +'+G.pts+' puntos.':'')+'</p><ul class="gm41sum">'+G.P.map(x=>'<li>'+(x.emo?'<span aria-hidden="true">'+esc(x.emo)+'</span> ':'')+'<b>'+esc(x.a)+'</b> · '+esc(x.lab)+'</li>').join('')+'</ul>':'<p class="mini">Toca dos cartas: una palabra o respuesta y su pareja. Con el teclado, usa Tab e Intro.</p>')};
const gm41MemTap=(k,j)=>{const G=GM41[k].g.memoria;if(G.lock||G.ok.includes(G.C[j].i)||G.open.includes(j))return;G.open.push(j);
 if(G.open.length<2){gm41Draw(k,'[data-gm41="mc"][data-j="'+j+'"]');gm41Live(k,'Carta: '+(G.C[j].emo?G.C[j].emo+' ':'')+G.C[j].t);return}
 G.mv++;const [a,b]=G.open.map(x=>G.C[x]);
 if(a.i===b.i&&a.s!==b.s){G.ok.push(a.i);G.open=[];gm41Beep(1);const P=G.P[a.i];gm41Live(k,'¡Pareja! '+P.a+': '+P.lab);
  if(G.ok.length===G.P.length&&!G.fin){G.fin=1;G.pts=G.mv<=G.P.length+3?6:4;gm41Win('gm41-memoria',G.pts,'¡Memoria completada! +'+G.pts+' puntos');gm41Reg('memoria',k,'Parejas: '+G.P.map(x=>x.a).join(', '),gm41Pl(G.mv,'intento','intentos'),'',true);gm41Draw(k,'.gm41win');return}
  gm41Draw(k,'[data-gm41="mc"][data-j="'+j+'"]');return}
 G.lock=1;gm41Draw(k,'[data-gm41="mc"][data-j="'+j+'"]');gm41Live(k,(b.emo?b.emo+' ':'')+b.t+'. No son pareja.');gm41Beep(0);
 setTimeout(()=>{G.lock=0;G.open=[];if(GM41[k]&&GM41[k].cur==='memoria'&&GM41[k].g.memoria===G)gm41Draw(k,'[data-gm41="mc"][data-j="'+j+'"]')},gm41Red()?700:1100)};
/* ---------- RAYUELA ---------- */
const GM41RAY=[[1],[2],[3],[4,5],[6],[7,8],[9,10]];
const gm41RayCell=n=>{let r=-1,c=0,w=1;GM41RAY.forEach((row,i)=>{const j=row.indexOf(n);if(j>=0){r=i;c=j;w=row.length}});const y=404-(r+1)*46,x=w===1?80:40+c*80;return {x,y,w:80,h:46}};
const gm41RaySVG=G=>{let s='<svg viewBox="0 0 240 450" class="gm41ray" role="img" aria-label="Rayuela: estás en '+(G.pos===0?'la salida':G.pos===11?'el cielo':'la casilla '+G.pos)+(G.t?' y la piedra ha caído en '+(G.t===11?'el cielo':'la casilla '+G.t):'')+'">';
 s+='<path d="M40 82 A80 70 0 0 1 200 82 Z" class="gm41cielo'+(G.pos===11?' ok':'')+(G.t===11?' tg':'')+'"/><text x="120" y="68" text-anchor="middle" class="gm41rn">CIELO</text>';
 for(let n=1;n<=10;n++){const c=gm41RayCell(n);s+='<rect x="'+c.x+'" y="'+c.y+'" width="'+c.w+'" height="'+c.h+'" class="gm41cel'+(n<=G.pos?' ok':'')+(G.t===n?' tg':'')+'"/><text x="'+(c.x+40)+'" y="'+(c.y+30)+'" text-anchor="middle" class="gm41rn">'+n+'</text>'}
 s+='<rect x="60" y="410" width="120" height="34" rx="10" class="gm41sal"/><text x="120" y="432" text-anchor="middle" class="gm41rs">SALIDA</text>';
 if(G.t){const c=G.t===11?{x:80,y:40,w:80,h:46}:gm41RayCell(G.t);s+='<ellipse cx="'+(c.x+58)+'" cy="'+(c.y+34)+'" rx="10" ry="6.5" class="gm41piedra"/>'}
 if(G.pos<0)return s+'</svg>';
 const p=G.pos===0?{x:8,y:404}:G.pos===11?{x:80,y:30}:gm41RayCell(G.pos);s+='<g class="gm41peon" transform="translate('+(p.x+22)+' '+(p.y+(G.pos===0?12:10))+')"><circle cx="0" cy="0" r="9"/><path d="M-9 26q9-24 18 0z"/></g>';
 return s+'</svg>'};
const gm41RayH=k=>{const G=GM41[k].g.rayuela,q=G.t?G.Q[G.t-1]:null;
 let h='<div class="gm41rayw">'+gm41RaySVG(G)+'<div class="gm41rq"><p class="gm41cnt"><span>Casilla: <b>'+(G.pos===11?'cielo':G.pos||'salida')+'</b></span><span>Fallos: <b>'+G.fal+'</b></span></p>';
 if(G.fin)h+='<p class="gm41win good" role="status">☁️ ¡Has llegado al cielo con '+gm41Pl(G.fal,'fallo','fallos')+'!'+(G.pts?' +'+G.pts+' puntos.':'')+'</p>';
 else if(!q)h+='<p class="gm41fb'+(G.msgc?' '+G.msgc:'')+'">'+esc(G.msg)+'</p><div class="row"><button type="button" class="btn gm41tirar" data-gm41="rtir">🪨 Tirar la piedra</button></div><p class="mini">La piedra cae en una de las tres casillas siguientes. Si respondes bien, saltas hasta ella. Después de la casilla 10, ¡a por el cielo!</p>';
 else{h+='<p class="gm41l">La piedra ha caído en '+(G.t===11?'<b>el cielo</b>':'la casilla <b>'+G.t+'</b>')+'</p><p class="gm41clue">'+esc(q.q)+' <button type="button" class="gm41say" data-gm41="say" data-t="'+esc(q.q)+'" aria-label="Escuchar la pregunta">🔊</button></p>';
  if(q.o.length>=2)h+='<div class="gm41opts" role="group" aria-label="Respuestas">'+q.o.map((o,j)=>'<button type="button" class="gm41opt'+(G.res?(xFold(o)===xFold(q.a)?' right':(G.res.j===j?' wrong':'')):'')+'" data-gm41="rans" data-j="'+j+'"'+(G.res?' disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>';
  else h+=G.res?'':'<label class="gm41in"><span>Tu respuesta</span><input type="text" class="gm41inp" data-gm41k="rayuela" autocomplete="off" spellcheck="false"></label><div class="row"><button type="button" class="btn" data-gm41="rans">Comprobar</button></div>';
  if(G.res)h+='<div class="gm41ex '+(G.res.ok?'good':'bad')+'" role="status"><p>'+(G.res.ok?'✅ ¡Bien! Saltas a '+(G.t===11?'el cielo':'la casilla '+G.t)+'.':'❌ La respuesta es «'+esc(q.a)+'». La piedra vuelve a tus manos.')+'</p>'+(q.x?'<p class="mini">'+esc(q.x)+'</p>':'')+'</div><div class="row"><button type="button" class="btn" data-gm41="rsig">'+(G.pos===11?'Ver el resultado':'Seguir →')+'</button></div>'}
 return h+'</div></div>'};
const gm41RayTir=k=>{const G=GM41[k].g.rayuela;if(G.fin||G.t)return;const r=xRng(Date.now()%2147483000);G.t=G.pos>=10?11:Math.min(10,G.pos+1+Math.floor(r()*3));G.res=null;gm41Beep(1);const q=G.Q[G.t-1];gm41Draw(k,'.gm41opt,.gm41inp');gm41Live(k,'La piedra cae en '+(G.t===11?'el cielo':'la casilla '+G.t)+'. '+q.q);gm41Auto(q.q)};
const gm41RayAns=(k,j)=>{const G=GM41[k].g.rayuela,q=G.t?G.Q[G.t-1]:null;if(!q||G.res)return;let v;if(j!=null&&q.o.length)v=q.o[j];else{const i=gm41El(k).querySelector('.gm41inp');v=i?i.value.trim():'';if(!v)return}
 const ok=xFold(v)===xFold(q.a);G.res={ok,j};if(ok)G.pos=G.t;else G.fal++;gm41Beep(ok);gm41Reg('rayuela',k,q.q,v,q.a,ok);
 gm41Draw(k,'[data-gm41="rsig"]');gm41Live(k,ok?'Correcto.':'La respuesta es '+q.a+'.')};
const gm41RaySig=k=>{const G=GM41[k].g.rayuela;if(G.pos===11&&!G.fin){G.fin=1;G.t=null;G.pts=G.fal<=2?6:4;gm41Win('gm41-rayuela',G.pts,'¡Rayuela completada! +'+G.pts+' puntos');gm41Draw(k,'.gm41win');gm41Live(k,'¡Has llegado al cielo!');return}G.t=null;G.res=null;G.msg=G.pos===10?'¡Casilla 10! Ahora tira la piedra al cielo.':'Estás en la casilla '+(G.pos||'de salida')+'. Vuelve a tirar.';G.msgc='';gm41Draw(k,'[data-gm41="rtir"]')};
/* ---------- JUEGO DE ROL ---------- */
const GM41EXP={A1:['Hola, ¿qué tal?','¿Puedes repetir, por favor?','¿Cómo se dice … en español?','Me gusta… / No me gusta…','¿Y tú?','Gracias. ¡Hasta luego!'],
 A2:['Perdona, ¿tienes un momento?','¿Qué te parece…?','Para mí…','Estoy de acuerdo. / No estoy de acuerdo.','Primero…, después…, al final…','¿Por qué?'],
 B1:['En mi opinión…','¿Qué opinas de…?','Tienes razón, pero…','Lo que quiero decir es que…','Te propongo que…','¿Podrías explicarlo mejor?'],
 B2:['Desde mi punto de vista…','No estoy del todo de acuerdo, porque…','Hay que tener en cuenta que…','¿Qué pasaría si…?','Siempre y cuando…','En resumen…'],
 C1:['Habría que matizar que…','Si bien es cierto que…, también…','Lo que planteas me parece…','Cabría preguntarse si…','No cabe duda de que…','A modo de conclusión…'],
 C2:['Me inclino a pensar que…','No es menos cierto que…','Convendría no perder de vista que…','Por mucho que…','Dicho esto…','En definitiva…']};
const gm41Cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
const gm41RolSits=D=>{const lv=D.lv,t=D.titulo,fun=D.fun||'hablar de «'+t+'»',tema=D.tema||t,R=[];
 const expA=D.exp.length?D.exp:D.items.filter(x=>x.p.split(' ').length>=2||D.items.length<6).map(x=>x.p);
 const exps=[...new Set(expA.slice(0,5).concat(GM41EXP[lv]||GM41EXP.A1))].slice(0,8);
 D.rol.forEach(r=>R.push({sit:r.sit,a:r.a||'Empiezas la conversación.',b:r.b||'Respondes y reaccionas.',c:r.c||'',objA:r.objA||gm41Cap(fun)+'.',objB:r.objB||'Reaccionar, preguntar y pedir detalles.',exp:r.exp&&r.exp.length?r.exp:exps,dada:1}));
 const bajo=/A1|A2/.test(lv),alto=/C1|C2/.test(lv);
 const G=[
  {sit:bajo?'En un descanso de la clase hablas con una persona del grupo sobre «'+tema+'».':alto?'Mesa redonda breve en un centro cultural sobre «'+tema+'».':'Encuentro en el pasillo del centro de estudios: tenéis que preparar juntos una presentación sobre «'+tema+'».',
   a:bajo?'Empiezas tú: saludas y haces preguntas sencillas.':alto?'Moderas la mesa: presentas el tema y haces preguntas que inviten a matizar.':'Propones cómo organizar la presentación.',
   b:bajo?'Respondes, das un ejemplo tuyo y haces una pregunta también.':alto?'Participas como especialista: defiendes una postura con argumentos y ejemplos.':'Das tu opinión, propones cambios y llegáis a un acuerdo.',
   objA:gm41Cap(fun)+'.',objB:bajo?'Responder con frases completas y preguntar «¿y tú?».':alto?'Argumentar y matizar con precisión.':'Negociar y llegar a un acuerdo.'},
  {sit:'Entrevista para el pódcast de la clase: el episodio de hoy trata de «'+tema+'».',a:'Eres periodista: preparas y haces al menos '+(bajo?'cuatro':'seis')+' preguntas.',b:'Eres la persona invitada: respondes con detalles, ejemplos y alguna anécdota.',
   objA:'Hacer preguntas claras y reaccionar a las respuestas.',objB:gm41Cap(fun)+'.'},
  {sit:bajo?'Una persona nueva llega al grupo y no conoce el tema «'+tema+'». Tú se lo explicas.':alto?'Reunión de trabajo: hay que decidir cómo presentar «'+tema+'» a un público que no lo conoce.':'Una persona del grupo ha faltado a la clase sobre «'+tema+'» y te pide ayuda.',
   a:bajo?'Explicas con palabras sencillas y das ejemplos.':alto?'Defiendes una propuesta concreta y anticipas objeciones.':'Explicas lo más importante de la clase con tus palabras.',
   b:bajo?'Preguntas lo que no entiendes y repites lo importante.':alto?'Planteas objeciones razonadas y propones una alternativa.':'Pides aclaraciones, ejemplos y compruebas que lo has entendido.',
   objA:alto?'Convencer con argumentos bien organizados.':'Explicar con claridad y comprobar que la otra persona entiende.',objB:alto?'Matizar, objetar y llegar a un acuerdo.':'Pedir aclaraciones y resumir lo aprendido.'}];
 G.forEach(g=>{if(R.length<3)R.push(Object.assign({c:'Observas la conversación, anotas las expresiones que se usan y completas la rúbrica.',exp:exps},g))});
 R.forEach(r=>{if(!r.c)r.c='Observas la conversación, anotas las expresiones que se usan y completas la rúbrica.'});return R};
const GM41RUB=[['obj','Cumplo el objetivo comunicativo de mi tarjeta.'],['exp','Uso expresiones y palabras de la actividad.'],['int','Interactúo: pregunto, reacciono y respeto los turnos.'],['cla','Me hago entender: hablo con claridad y busco otras palabras si hace falta.']];
const GM41NIV=['Todavía no','Casi','¡Sí!'];
const gm41RolCard=(r,q,lv)=>{const A=q==='A',C=q==='C';return '<article class="gm41rc gm41rc'+q+'"><h4><span class="gm41rl" aria-hidden="true">'+q+'</span> '+(C?'Observador u observadora':'Tarjeta '+q)+'</h4><p class="gm41rcsit"><b>Situación:</b> '+esc(r.sit)+'</p><p><b>Tu papel:</b> '+esc(C?r.c:A?r.a:r.b)+'</p>'+(C?'':'<p><b>Objetivo comunicativo:</b> '+esc(A?r.objA:r.objB)+'</p><p class="gm41exph"><b>Expresiones útiles ('+lv+'):</b></p><ul class="gm41exp">'+r.exp.slice(0,6).map(x=>'<li><button type="button" class="gm41say" data-gm41="say" data-t="'+esc(x)+'" aria-label="Escuchar: '+esc(x)+'">🔊</button> '+esc(x)+'</li>').join('')+'</ul>')+'</article>'};
const gm41RolH=k=>{const B=GM41[k],G=B.g.rol,r=G.R[G.s],lv=B.D.lv;
 return '<div class="gm41rol"><div class="gm41rolop"><div class="lvchips" role="group" aria-label="Situación">'+G.R.map((x,i)=>'<button type="button" data-gm41="rsit" data-i="'+i+'" aria-pressed="'+(i===G.s)+'">Situación '+(i+1)+(x.dada?' ★':'')+'</button>').join('')+'</div>'
  +'<div class="lvchips" role="group" aria-label="Agrupación"><button type="button" data-gm41="rmodo" data-m="p" aria-pressed="'+(G.modo==='p')+'">👥 En parejas</button><button type="button" data-gm41="rmodo" data-m="g" aria-pressed="'+(G.modo==='g')+'">👥👤 En grupos de tres</button></div></div>'
  +'<p class="gm41sit"><b>Situación:</b> '+esc(r.sit)+'</p><div class="gm41rcs">'+gm41RolCard(r,'A',lv)+gm41RolCard(r,'B',lv)+(G.modo==='g'?gm41RolCard(r,'C',lv):'')+'</div>'
  +'<div class="gm41timer" role="group" aria-label="Temporizador"><span class="gm41tt" aria-hidden="true">⏱️ <b class="gm41tv">'+gm41Clock(G.left)+'</b></span><span class="sr">Tiempo: '+gm41Clock(G.left)+'</span>'+[120,180,300].map(s=>'<button type="button" class="tb" data-gm41="rdur" data-s="'+s+'" aria-pressed="'+(G.dur===s)+'">'+s/60+' min</button>').join('')+'<button type="button" class="btn" data-gm41="rrun">'+(G.run?'⏸️ Pausa':'▶️ Empezar')+'</button><button type="button" class="btn ghost" data-gm41="rrst">↺ Reiniciar</button></div>'
  +'<details class="gm41rub" open><summary>✅ Rúbrica de '+(G.modo==='g'?'coevaluación (la completa quien observa) y autoevaluación':'autoevaluación y coevaluación')+'</summary><p class="mini">Marca un nivel en cada criterio. Puedes valorarte a ti o a tu compañero o compañera.</p><div class="lvchips" role="group" aria-label="¿A quién valoras?">'+[['auto','A mí'],['co','A mi compañero o compañera']].map(x=>'<button type="button" data-gm41="rquien" data-q="'+x[0]+'" aria-pressed="'+(G.quien===x[0])+'">'+x[1]+'</button>').join('')+'</div>'
  +GM41RUB.map(c=>'<fieldset class="gm41crit"><legend>'+esc(c[1])+'</legend>'+GM41NIV.map((n,i)=>'<label><input type="radio" name="gm41r-'+k+'-'+c[0]+'" value="'+(i+1)+'" data-gm41="rv" data-c="'+c[0]+'"'+(G.ev[c[0]]===i+1?' checked':'')+'> '+n+'</label>').join('')+'</fieldset>').join('')
  +'<div class="row"><button type="button" class="btn" data-gm41="rgua">Guardar la valoración</button></div><p class="gm41fb'+(G.msgc?' '+G.msgc:'')+'" role="status">'+esc(G.msg||'')+'</p></details></div>'};
const gm41RolTick=k=>{const G=GM41[k].g.rol;gm41Stop(k);if(!G.run)return;GM41T[k]=setInterval(()=>{const el=gm41El(k);if(!el||!GM41[k]||GM41[k].cur!=='rol'||GM41[k].g.rol!==G){gm41Stop(k);G.run=0;return}G.left--;const t=el.querySelector('.gm41tv');if(t)t.textContent=gm41Clock(G.left);if(G.left===60)gm41Live(k,'Queda un minuto.');if(G.left===30)gm41Live(k,'Quedan treinta segundos.');
 if(G.left<=0){G.left=0;G.run=0;gm41Stop(k);gm41Beep(1);gm41Live(k,'¡Tiempo! Cambiad los papeles o completad la rúbrica.');gm41Draw(k,'[data-gm41="rrst"]')}},1000)};
const gm41RolSave=k=>{const G=GM41[k].g.rol,n=GM41RUB.filter(c=>G.ev[c[0]]).length;if(n<GM41RUB.length){G.msg='Marca un nivel en los '+GM41RUB.length+' criterios.';G.msgc='bad';gm41Draw(k,'[data-gm41="rgua"]');return}
 const tot=GM41RUB.reduce((a,c)=>a+G.ev[c[0]],0),max=GM41RUB.length*3,low=GM41RUB.filter(c=>G.ev[c[0]]===1).map(c=>c[1].replace(/\.$/,''));
 G.msg='Valoración guardada: '+tot+' de '+max+'. '+(low.length?'Para la próxima vez, fíjate en este criterio: «'+low[0]+'».':tot>=max-1?'¡Excelente conversación!':'¡Buen trabajo!');G.msgc='good';
 S.gm41rol=S.gm41rol||{};const key=GM41[k].k+'-'+G.s;const first=!S.gm41rol[key];S.gm41rol[key]=tot;save();if(first)gm41Win('gm41-rol',3,'¡Juego de rol completado! +3 puntos');else G.msg+=' (Ya habías sumado los puntos de esta situación.)';
 gm41Reg('juego de rol',k,G.R[G.s].sit,(G.quien==='auto'?'Autoevaluación':'Coevaluación')+': '+GM41RUB.map(c=>c[0]+' '+G.ev[c[0]]).join(', '),'',null);gm41Draw(k,'[data-gm41="rgua"]')};
/* ---------- impresión ---------- */
const gm41Paper=k=>{const B=GM41[k],g=B.cur,G=B.g[g],D=B.D,lv=D.lv,head=(sub,t)=>'<article class="paper gm41paper">'+pHead('Juega con esta actividad',lv+' · '+sub,esc(t),1);const foot='<footer class="pf">ELEnautas · '+esc(D.titulo)+' · Material para fotocopiar</footer></article>';
 if(g==='rosco')return head('Rosco','Rosco: '+D.titulo)+'<table class="ptab"><thead><tr><th>Letra</th><th>Pista</th><th>Respuesta</th></tr></thead><tbody>'+G.L.map(x=>'<tr><td><b>'+x.l+'</b><br><small>'+(x.m==='e'?'empieza':'contiene')+'</small></td><td>'+esc(x.d)+'</td><td style="min-width:30%"></td></tr>').join('')+'</tbody></table><section class="psol"><h3>Soluciones</h3><p>'+G.L.map(x=>x.l+': '+esc(x.p)).join(' · ')+'</p></section>'+foot;
 if(g==='memoria')return head('Memoria','Memoria: '+D.titulo)+'<p class="mini">Recorta las tarjetas, ponlas boca abajo y busca las parejas por turnos.</p><div class="gm41pcards">'+G.P.map(x=>'<div>'+esc(x.a)+'</div><div>'+(x.emo?'<span class="gm41pemo">'+esc(x.emo)+'</span><br>':'')+esc(x.lab)+'</div>').join('')+'</div>'+foot;
 if(g==='rayuela')return head('Rayuela','Rayuela: '+D.titulo)+'<p class="mini">Dibuja la rayuela en el suelo o en la pizarra. Quien tira la piedra responde la pregunta de la casilla donde cae; si acierta, salta hasta ella.</p><div class="gm41pray">'+gm41RaySVG({pos:-1,t:null,fal:0})+'</div><ol>'+G.Q.map((q,i)=>'<li><b>'+(i===10?'Cielo':'Casilla '+(i+1))+'.</b> '+esc(q.q)+(q.o.length?' <small>('+q.o.map(esc).join(' / ')+')</small>':'')+'</li>').join('')+'</ol><section class="psol"><h3>Soluciones</h3><p>'+G.Q.map((q,i)=>(i===10?'Cielo':(i+1))+': '+esc(q.a)).join(' · ')+'</p></section>'+foot;
 if(g==='rol'){const r=G.R[G.s];return head('Juego de rol','Juego de rol: '+D.titulo)+'<div class="gm41prol">'+gm41RolCard(r,'A',lv)+gm41RolCard(r,'B',lv)+gm41RolCard(r,'C',lv)+'</div><h3>Rúbrica</h3><table class="ptab"><thead><tr><th>Criterio</th>'+GM41NIV.map(n=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+GM41RUB.map(c=>'<tr><td>'+esc(c[1])+'</td><td>□</td><td>□</td><td>□</td></tr>').join('')+'</tbody></table>'+foot}
 return ''};
/* ---------- eventos ---------- */
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-gm41]');if(!b)return;const box=b.closest('.gm41');if(!box)return;const k=box.dataset.k,B=GM41[k];if(!B)return;const a=b.dataset.gm41;
 if(a==='tab'){gm41Stop(k);if(B.g.rol)B.g.rol.run=0;B.cur=b.dataset.g;$$('[role=tab]',box).forEach(t=>{const on=t===b;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});gm41Draw(k);b.focus();return}
 if(a==='voz'){S.gm41v=!S.gm41v;save();$$('.gm41voz').forEach(x=>{x.setAttribute('aria-pressed',!!S.gm41v);x.innerHTML=(S.gm41v?'🔊':'🔈')+' Voz'});toast(S.gm41v?'Leeré en voz alta cada pista nueva.':'Voz desactivada. Puedes escuchar cada pista con 🔊.');return}
 if(a==='say'){gm41Say(b.dataset.t);return}
 if(a==='otra'){gm41New(k,B.cur);gm41Draw(k,'.gm41inp,[data-gm41="rtir"],.gm41kb button,.gm41card');gm41Live(k,'Nueva partida de '+GM41N[B.cur][1]+'.');return}
 if(a==='print'){try{PZ={html:gm41Paper(k)};drawPZ()}catch(e){toast('No se ha podido preparar la impresión.')}return}
 if(a==='rok'){gm41RoscoAns(k,0);return}
 if(a==='rpas'){gm41RoscoAns(k,1);return}
 if(a==='ahk'){gm41AhTry(k,b.dataset.l);return}
 if(a==='ahsig'){const G=B.g.ahorcado;G.j++;gm41AhSet(G);gm41Draw(k,'.gm41kb button');gm41Live(k,'Nueva palabra. Pista: '+G.x.d);gm41Auto(G.x.d);return}
 if(a==='mc'){gm41MemTap(k,+b.dataset.j);return}
 if(a==='rtir'){gm41RayTir(k);return}
 if(a==='rans'){gm41RayAns(k,b.dataset.j!=null?+b.dataset.j:null);return}
 if(a==='rsig'){gm41RaySig(k);return}
 if(a==='rsit'){const G=B.g.rol;G.s=+b.dataset.i;G.ev={};G.msg='';gm41Draw(k,'[data-gm41="rsit"][data-i="'+G.s+'"]');return}
 if(a==='rmodo'){B.g.rol.modo=b.dataset.m;gm41Draw(k,'[data-gm41="rmodo"][data-m="'+b.dataset.m+'"]');return}
 if(a==='rdur'){const G=B.g.rol;G.dur=+b.dataset.s;G.left=G.dur;G.run=0;gm41Stop(k);gm41Draw(k,'[data-gm41="rdur"][data-s="'+G.dur+'"]');return}
 if(a==='rrun'){const G=B.g.rol;if(G.left<=0)G.left=G.dur;G.run=!G.run;gm41Draw(k,'[data-gm41="rrun"]');gm41RolTick(k);gm41Live(k,G.run?'Empieza el tiempo: '+gm41Clock(G.left)+'.':'Pausa.');return}
 if(a==='rrst'){const G=B.g.rol;G.run=0;gm41Stop(k);G.left=G.dur;gm41Draw(k,'[data-gm41="rrun"]');return}
 if(a==='rquien'){B.g.rol.quien=b.dataset.q;gm41Draw(k,'[data-gm41="rquien"][data-q="'+b.dataset.q+'"]');return}
 if(a==='rgua'){gm41RolSave(k);return}
});
document.addEventListener('change',ev=>{const t=ev.target;if(!t||!t.dataset)return;const box=t.closest&&t.closest('.gm41');if(!box)return;const k=box.dataset.k,B=GM41[k];if(!B)return;
 if(t.dataset.gm41==='rtime'){B.ti=+t.value;gm41New(k,'rosco');gm41Draw(k,'[data-gm41="rtime"]');gm41Live(k,B.ti?'Rosco con '+B.ti/60+' minutos. El tiempo empieza con tu primera respuesta.':'Rosco sin límite de tiempo.');return}
 if(t.dataset.gm41==='rv'){B.g.rol.ev[t.dataset.c]=+t.value}});
document.addEventListener('keydown',ev=>{const t=ev.target;if(!t||!t.closest)return;const box=t.closest('.gm41');if(!box)return;const k=box.dataset.k,B=GM41[k];if(!B)return;
 if(t.getAttribute('role')==='tab'&&/^(ArrowLeft|ArrowRight|Home|End)$/.test(ev.key)){const T=$$('[role=tab]',box),i=T.indexOf(t),n=ev.key==='Home'?0:ev.key==='End'?T.length-1:(i+(ev.key==='ArrowRight'?1:-1)+T.length)%T.length;ev.preventDefault();T[n].click();return}
 if(t.classList.contains('gm41inp')&&ev.key==='Enter'){ev.preventDefault();const g=t.dataset.gm41k;if(g==='rosco')gm41RoscoAns(k,0);else if(g==='ahorcado'){const v=t.value;t.value='';gm41AhTry(k,v)}else if(g==='rayuela')gm41RayAns(k,null);return}
 if(B.cur==='ahorcado'&&!t.matches('input,textarea,select')&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&/^[a-zñáéíóúü]$/i.test(ev.key)&&t.closest('.gm41p')){ev.preventDefault();gm41AhTry(k,ev.key)}});
/* ---------- adaptadores y montaje automático ---------- */
const gm41Ad=a=>{if(a&&a.re&&a.datos)GM41AD.push(a)};
const gm41Mount=()=>{let h='';try{h=lpCur()||''}catch(e){return}const A=GM41AD.find(a=>a.re.test(h));const v=document.querySelector('.view:not([hidden])');if(!v)return;
 $$('.view[hidden] .gm41w').forEach(w=>w.remove());
 $$('.gm41w',v).forEach(w=>{if(!A||w.dataset.h!==h)w.remove()});if(!A)return;
 let key=h;try{if(A.clave)key=h+'|'+A.clave(h)}catch(e){}
 const old=$$('.gm41w',v).find(w=>w.dataset.h===h);if(old){if(old.dataset.key===key&&old.isConnected)return;old.remove()}
 let s=null;try{s=A.sitio(h)}catch(e){s=null}if(!s||!s.dentro||!v.contains(s.dentro))return;
 let d=null;try{d=A.datos(h)}catch(e){console.error(e);d=null}if(!d)return;
 const w=document.createElement('div');w.className='gm41w';w.dataset.h=h;w.dataset.key=key;
 if(s.antes&&s.antes.parentNode===s.dentro)s.dentro.insertBefore(w,s.antes);else s.dentro.appendChild(w);
 d.k=d.k||('r'+hs(key));d.sec=d.sec||A.sec||'';gm41Pinta(w,d)};
/* sitio por omisión: dentro del contenedor, antes de la navegación, los 30 ejercicios o la tarea en grupo */
const gm41Sitio=(sel,dentro)=>{const c=typeof sel==='string'?document.querySelector(sel):sel;if(!c)return null;const box=dentro?(c.querySelector(dentro)||c):c;const an=[...box.children].find(x=>x.matches('.tmnav,details.x30,details.grp20'));return {dentro:box,antes:an||null}};
let gm41MoT=0;
const gm41Sched=()=>{[40,350,1200].forEach(ms=>setTimeout(gm41Mount,ms))};
window.addEventListener('leroute',gm41Sched);
try{new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&!(n.closest&&n.closest('.gm41w'))&&!(n.classList&&n.classList.contains('gm41w'))))){clearTimeout(gm41MoT);gm41MoT=setTimeout(gm41Mount,250)}}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
/* ---------- insignias ---------- */
try{BAD.push(
 {t:'Rosco redondo',d:'Completa un rosco de una actividad sin fallos.',ok:()=>((S.jg21||{})['gm41-rosco-perfecto']||0)>=1},
 {t:'Rayuela hasta el cielo',d:'Llega al cielo en tres rayuelas.',ok:()=>((S.jg21||{})['gm41-rayuela']||0)>=3},
 {t:'Memoria de elefante',d:'Completa cinco juegos de memoria de las actividades.',ok:()=>((S.jg21||{})['gm41-memoria']||0)>=5},
 {t:'Gran papel',d:'Completa la rúbrica de tres juegos de rol.',ok:()=>((S.jg21||{})['gm41-rol']||0)>=3},
 {t:'Todoterreno',d:'Juega a los cinco juegos de «Juega con esta actividad».',ok:()=>{const J=S.jg21||{};return (J['gm41-rosco']||J['gm41-rosco-perfecto'])&&J.ahorcado&&J['gm41-memoria']&&J['gm41-rayuela']&&J['gm41-rol']}})}catch(e){}
