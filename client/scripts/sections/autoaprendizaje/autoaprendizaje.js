/* ELEnautas · Autoaprendizaje: 100 actividades por nivel */
/* ===== Autoaprendizaje: 100 actividades por nivel en los 12 inventarios del PCIC, adaptadas a la lengua del alumno ===== */
const AUI=[['gra','Gramática','#0083b0',20],['pro','Pronunciación y prosodia','#0f8a4c',8],['ort','Ortografía','#a86f00',6],['fun','Funciones','#d4430b',10],['tac','Tácticas y estrategias pragmáticas','#9b1f84',6],['gen','Géneros discursivos y productos textuales','#d0021b',8],['nog','Nociones generales','#2a7f8f',8],['noe','Nociones específicas','#5a4fcf',8],['ref','Referentes culturales','#c2185b',10],['soc','Saberes y comportamientos socioculturales','#6d4c41',6],['int','Habilidades y actitudes interculturales','#00897b',5],['apr','Procedimientos de aprendizaje','#455a64',5]];
const AUIM=Object.fromEntries(AUI.map(x=>[x[0],x]));
const AUD={gra:'Las formas de la lengua y su significado: el nombre, el verbo, la oración.',pro:'Los sonidos, la sílaba fuerte, el ritmo y la entonación.',ort:'Letras, tildes, mayúsculas y puntuación.',fun:'Lo que haces con la lengua: saludar, pedir, opinar, argumentar.',tac:'Cómo se negocia el sentido: cortesía, atenuación, turnos, ironía.',gen:'Los tipos de texto y cómo se construyen: postales, reseñas, informes.',nog:'Las ideas básicas que se expresan en cualquier tema: cantidad, espacio, tiempo, cualidad.',noe:'El vocabulario de temas concretos: trabajo, salud, viajes, profesiones.',ref:'Personas, obras, lugares y hechos del mundo hispano.',soc:'Costumbres, horarios, cortesía y vida cotidiana.',int:'Actitudes para relacionarte con otras culturas sin prejuicios.',apr:'Estrategias para aprender mejor y por tu cuenta.'};
const AUPRL={ref:['paises','autores','teatro','actuales','guinea','folcloricas','cantantes','cine']};
const auParse=sp=>{
 if(sp.startsWith('K:'))return {k:sp.slice(2).split('|')};
 if(sp.startsWith('W:')){const p=sp.slice(2).split('|');return {w:{p:p[0],min:+p[1],max:+p[2]}}}
 if(sp.startsWith('D:'))return {t:'dict',tit:'Escucha y escribe',lines:sp.slice(2).split('|'),fb:'Escuchar y escribir fija el sonido y la ortografía.'};
 const parts=s=>s.split(/(?<!\\);/).map(x=>x.replace(/\\;/g,';'));
 if(sp.startsWith('G:'))return {t:'gap',tit:'Completa',hint:'Escribe la palabra que falta.',items:parts(sp.slice(2)).map(x=>{const [q,a]=x.split('|');return {q,a:[a],fb:'Respuesta: '+a+'.'}})};
 return {t:'choice',tit:'Elige la opción correcta',hint:'Lee con atención todas las opciones.',items:parts(sp).map(x=>{const o=x.split('|'),q=o.shift();return {q,o,c:0,fb:'Respuesta: '+o[0]+'.'}})}};
/* Mapa gramática → temas contrastivos (para las notas por lengua) */
const GC2T={};Object.keys(T2G).forEach(t=>T2G[t].forEach(g=>{(GC2T[g]=GC2T[g]||[]).push(t)}));
const auL=()=>CLM[S.lang]||null;
const AUP={};
const auPlan=lv=>{if(AUP[lv])return AUP[lv];
 const L={};AUI.forEach(x=>L[x[0]]=[]);const M=(MAT[lv]||[]).map((a,i)=>[a,i]),cat=c=>M.filter(m=>m[0][0]===c);
 const mat=(inv,c)=>cat(c).forEach(([a,i])=>L[inv].push({k:'mat',r:i,t:a[1],m:Math.min(20,a[3]||15)}));
 const bank=inv=>((AUB[inv]||{})[lv]||[]).forEach((b,j)=>L[inv].push({k:'bank',inv,r:j,t:b[0],m:10}));
 const prl=(inv,sec,r)=>L[inv].push({k:'prl',r:sec,n:r||0,t:'Práctica: '+PRLN[sec],m:10});
 GC.filter(g=>g.lv===lv).forEach(g=>L.gra.push({k:'gc',r:g.id,t:g.t,m:12}));
 mat('pro','Pronunciación');L.pro.push({k:'l1pr',t:'Tu pronunciación desde tu lengua',m:10});bank('pro');
 bank('ort');
 TAR.filter(t=>t.lv===lv&&!t.efe).forEach(t=>L.fun.push({k:'tar',r:t.id,t:'Tarea: '+t.t,m:25}));mat('fun','Expresión oral');
 mat('tac','Mediación');bank('tac');
 mat('gen','Expresión escrita');mat('gen','Comprensión');bank('gen');
 mat('nog','Vocabulario');const J=cat('Juego');
 J.forEach(([a,i])=>{const tgt=L.nog.length<8?'nog':'noe';L[tgt].push({k:'mat',r:i,t:a[1],m:Math.min(20,a[3]||15)})});
 TAR.filter(t=>t.lv===lv&&t.efe).forEach(t=>L.noe.push({k:'tar',r:t.id,t:'Tarea profesional: '+t.t,m:25}));
 for(let r=0;L.noe.length<8;r++)prl('noe',r%2?'variedades':'efe',Math.floor(r/2));
 AUPRL.ref.forEach(sec=>prl('ref',sec,0));[0,10].forEach(i=>{const m=(MUS[lv]||[])[i];if(m)L.ref.push({k:'can',r:i,t:'Canción: '+m[0],m:15})});
 mat('soc','Cultura');prl('soc','refranero',0);bank('soc');
 L.int.push({k:'l1ct',t:'Tu lengua y el español',m:12});bank('int');prl('int','variedades',3);
 bank('apr');
 const out=[];AUI.forEach(([k,,,q])=>{const a=L[k];let r=1;while(a.length<q)a.push({k:'prl',r:'paises',n:r++,t:'Práctica: '+PRLN.paises,m:10});a.slice(0,q).forEach((x,j)=>out.push(Object.assign({inv:k,key:(j+.5)/q+AUI.findIndex(z=>z[0]===k)*1e-4},x)))});
 out.sort((a,b)=>a.key-b.key);out.forEach((a,i)=>{a.n=i+1;a.lv=lv;a.id=lv+'-'+String(i+1).padStart(3,'0')});
 return AUP[lv]=out};
const auAll=()=>GLS.reduce((a,l)=>a.concat(auPlan(l)),[]);
const auById=id=>{const lv=id.slice(0,2);return auPlan(lv).find(a=>a.id===id)};
/* Notas por lengua */
const auCtNotes=(L,g)=>{if(!L)return [];return (GC2T[g]||[]).map(t=>(CLT[L.id]||{})[t]).filter(Boolean)};
const auClave=a=>{const L=auL();if(!L)return false;if(a.k==='l1pr'||a.k==='l1ct')return true;if(a.k==='gc')return auCtNotes(L,a.r).length>0;return false};
const auPrTip=(L,lv)=>L&&L.pr&&L.pr.length?L.pr[GLS.indexOf(lv)%L.pr.length]:null;
const auCtTopics=(L,lv)=>{if(!L)return [];const ids=Object.keys(CLT[L.id]||{});const at=ids.filter(t=>{const c=CT.find(x=>x.id===t);return c&&c.lv===lv});if(at.length)return at;const i=GLS.indexOf(lv)*2;return ids.length?[ids[i%ids.length],ids[(i+1)%ids.length]]:[]};
const auPairs=s=>String(s||'').split(/\s·\s|;\s/).map(x=>x.split(/\s→\s/)).filter(p=>p.length===2&&p[0].trim()&&p[1].trim()).map(p=>[p[0].trim(),p[1].trim()]);
/* Construcción de cada actividad */
const AUN={};
const auBuild=a=>{const L=auL(),lv=a.lv;let ex=[],ex2='',expl='',link='',note='';
 try{
 if(a.k==='gc'){const g=gcGet(a.r);if(g){const U=((GD[g.id]||{}).u)||g.us||[];expl='<p>'+g.i+'</p>'+(g.p?'<p>'+g.p+'</p>':'')+gfig(g.id)+'<ul class="auxe">'+(g.e||[]).map(x=>'<li>'+x+'</li>').join('')+'</ul>'+(g.oj?'<p class="auoj"><b>Error frecuente:</b> '+g.oj+'</p>':'');
   const it=[g.q].filter(Boolean);if(U.length>=3){const V=U.slice(0,4);V.slice(0,3).forEach((u,k)=>it.push({q:'¿Qué uso es? «'+u[1]+'»',o:V.map(x=>x[0]),c:k,fb:'Es: '+String(u[0]).toLowerCase()+'.'}))}
   if(it.length)ex.push({t:'choice',tit:'Comprueba la regla',hint:'Piensa en la explicación y en el dibujo.',items:it});
   const pool=GC.filter(x=>x.lv===lv&&x.id!==g.id&&x.q);if(pool.length)ex.push({t:'choice',tit:'Repaso del nivel',hint:'Dos preguntas de otros contenidos de '+lv+'.',items:x10pick(pool,2,hs(a.id)).map(x=>x.q)});
   const N=auCtNotes(L,g.id);if(N.length)note=N.map(n=>'<p>'+n[0]+'</p>'+(n[1]?'<p class="cex">'+n[1]+'</p>':'')).join('');
   link='<a class="btn ghost" href="#gc-'+g.id+'">Explicación completa</a>'}}
 else if(a.k==='mat'){const f=ficha(lv,a.r,L||CL[0]);expl=(f.expl||'')+(f.fig||'');ex=f.ex||[];link='<a class="btn ghost" href="#ficha-'+lv+'-'+a.r+'">Ficha completa</a>'}
 else if(a.k==='tar'){const t=TARM[a.r];expl='<p><b>Objetivo (MCER).</b> '+t.mcer+'</p><p><b>Funciones:</b> '+t.pcic.fun+'<br><b>Gramática:</b> '+t.pcic.gra+'<br><b>Nociones:</b> '+t.pcic.noc+'</p><p><b>Tu tarea final.</b> '+t.fin+'</p>';ex=tkEx(t);link='<a class="btn ghost" href="#tarea-'+t.id+'">Tarea completa</a>'}
 else if(a.k==='prl'){ex=PRLD[a.r](lv,hs(a.r+lv)+(a.n+3)*31)||[];expl='<p>Ejercicios de '+lv+' sobre '+PRLN[a.r]+': '+PRLT[lv].toLowerCase()+'.</p>';const v={cantantes:'musica'}[a.r]||a.r;link='<a class="btn ghost" href="#'+v+'">Ir al apartado</a>'}
 else if(a.k==='can'){const c=canData(lv,a.r);if(c){ex=c.ex||[];expl='<p><b>'+c.m[0]+'</b> · '+c.m[1]+'. Escúchala en una plataforma oficial y después haz los ejercicios. Las letras no se reproducen en ELEnautas.</p>'+ytl(c.m[0]+' '+c.m[1].split(' · ')[0],'▶ Escuchar')}link='<a class="btn ghost" href="#can-'+lv+'-'+a.r+'">Ficha de la canción</a>'}
 else if(a.k==='bank'){const b=AUB[a.inv][lv][a.r];expl='<p>'+b[1]+'</p>';b.slice(2).forEach(sp=>{const p=auParse(sp);if(p.k)ex2+='<h4 class="h5">Comprueba</h4>'+x10checks('au-'+a.id,p.k);else if(p.w){const k='au-'+a.id+'-w',v=(S.dlw||{})[k]||'';ex2+='<div class="dlw"><h4 class="h5">Escribe</h4><p>'+p.w.p+'</p><textarea class="dltx" rows="6" data-dlw="'+k+'" data-wmin="'+p.w.min+'" data-wmax="'+p.w.max+'" aria-label="Tu texto">'+esc(v)+'</textarea><p class="dlwc mini" id="wc-'+k+'">'+dlWc(v)+' palabras (orientativo: '+p.w.min+'-'+p.w.max+')</p></div>'}else ex.push(p)})}
 else if(a.k==='l1pr'){const tip=auPrTip(L,lv);if(tip){expl='<p><b>'+tip.t+'.</b> '+tip.d+'</p><p class="row">'+tip.w.map(w=>'<button type="button" class="btn ghost" data-act="dlq" data-t="'+esc(w)+'">▶ '+w+'</button>').join('')+'</p>';ex.push({t:'dict',tit:'Escucha y escribe',lines:tip.w.slice(0,4),fb:'Muy bien: ese sonido es clave para los hablantes de '+L.n.toLowerCase()+'.'})}else{expl='<p>Elige tu lengua en «Tu plan» y esta actividad se adaptará a los sonidos que más cuestan a sus hablantes.</p>';ex.push({t:'dict',tit:'Escucha y escribe',lines:['perro','calle','gente','zapato'],fb:'Bien.'})}}
 else if(a.k==='l1ct'){if(L){const T=auCtTopics(L,lv);const rows=T.map(t=>[CT.find(x=>x.id===t),(CLT[L.id]||{})[t]]).filter(r=>r[0]&&r[1]);
   expl='<p><b>Te ayuda:</b> '+L.ayuda+'</p><p><b>Te costará:</b> '+L.cuesta+'</p>'+rows.map(r=>'<div class="aunt"><h4 class="h5">'+r[0].t+'</h4><p>'+r[1][0]+'</p><p class="cex">'+(r[1][1]||'')+'</p></div>').join('');
   const P=[].concat(...rows.map(r=>auPairs(r[1][1])));if(P.length>=2){ex.push({t:'choice',tit:'¿Cómo se dice en español?',hint:'Elige la versión española de cada ejemplo.',items:P.slice(0,4).map((p,j)=>{const w=P.filter(q=>q!==p).map(q=>q[1]);return {q:p[0],o:[p[1]].concat(x10pick(w,2,hs(a.id+j))),c:0,fb:p[1]}})})}
   else{const es=rows.map(r=>r[1][1]||'').join(' · ').split(/\s·\s/).map(x=>x.replace(/\(.*?\)/g,'').trim()).filter(x=>x&&x.length<60&&!/→|\*/.test(x)).slice(0,3);if(es.length)ex.push({t:'dict',tit:'Escucha y escribe los ejemplos',lines:es,fb:'Muy bien.'})}
   ex2='<h4 class="h5">Reflexiona</h4>'+x10checks('au-'+a.id,['He leído qué me ayuda y qué me costará como hablante de '+L.n.toLowerCase(),'Puedo explicar con un ejemplo una diferencia entre el '+L.n.toLowerCase()+' y el español','He anotado un error que suelo cometer por influencia de mi lengua']);
   link='<a class="btn ghost" href="#contrastiva">Gramática contrastiva</a>'}else expl='<p>Elige tu lengua en «Tu plan»: esta actividad compara el español con ella en los temas de '+lv+'.</p>'}
 }catch(e){expl=expl||'<p>Esta actividad no se ha podido preparar.</p>'}
 AUN[a.id]=ex.length;
 return '<div class="aub">'+(note?'<aside class="aunote"><b>Clave para ti'+(L?' (desde el '+L.n.toLowerCase()+')':'')+'.</b>'+note+'</aside>':'')+'<div class="auex">'+expl+'</div>'+ex.map((e,j)=>exHTML('au-'+a.id+'-'+j,e,j+1,{au:a.id})).join('')+ex2+'<p class="row">'+link+'<button type="button" class="btn ghost" data-act="audone" data-id="'+a.id+'">'+((S.aud||{})[a.id]?'Hecha ✓':'Marcar como hecha')+'</button></p></div>'};
const auIsDone=id=>!!((S.aud||{})[id]);
const auChk=id=>{const n=AUN[id];if(!n||auIsDone(id))return;for(let j=0;j<n;j++)if(!S.done['au-'+id+'-'+j])return;auMark(id,true)};
const auMark=(id,on)=>{S.aud=S.aud||{};if(on){if(!S.aud[id])rgEj('actividad hecha',id,'Autoaprendizaje: actividad '+id,'Marcada como hecha','',null);S.aud[id]=1}else delete S.aud[id];save();const d=document.querySelector('details.auc[data-id="'+id+'"]');if(d){d.classList.toggle('done',!!on);const b=d.querySelector('[data-act=audone]');if(b)b.textContent=on?'Hecha ✓':'Marcar como hecha'}auProg();if(on)toast('Actividad '+id+' completada.')};
/* Prueba de nivel */
const auTest=()=>{const it=[];GLS.forEach(l=>{const P=GC.filter(g=>g.lv===l&&g.q);[0,5,10,15].forEach(i=>{const g=P[i%P.length];if(g)it.push({lv:l,q:g.q})})});return it};
const auTestHTML=()=>{const T=auTest(),A=AT||{};return '<div class="aupt card"><h3 class="h4">Prueba de nivel orientativa</h3><p class="mini">Veinticuatro preguntas de gramática, de A1 a C2. Si no sabes una respuesta, déjala en blanco: el resultado será más fiable. Es una orientación, no un examen oficial.</p><ol class="auptl">'+T.map((x,j)=>{const ord=shuf(x.q.o.length,hs('pt'+j));return '<li><p>'+x.q.q+'</p><div class="opts">'+ord.map(o=>'<button type="button" class="aupo'+(A[j]===o?' sel':'')+'" data-act="aupa" data-j="'+j+'" data-o="'+o+'" aria-pressed="'+(A[j]===o)+'">'+x.q.o[o]+'</button>').join('')+'</div></li>'}).join('')+'</ol><p class="row"><button type="button" class="btn" data-act="aupr">Ver mi resultado</button><button type="button" class="btn ghost" data-act="aupx">Cerrar</button></p><div id="auptr"></div></div>'};
let AT=null;
const auTestResult=()=>{const T=auTest();let lvRes=GLS.map(l=>{const its=T.map((x,j)=>[x,j]).filter(p=>p[0].lv===l);return [l,its.filter(p=>AT[p[1]]===p[0].q.c).length,its.length]});
 let start='A1';T.forEach((x,j)=>rgEj('prueba de nivel','pt#'+(j+1),'Nivel '+x.lv+'. '+x.q.q,AT[j]==null?'(en blanco)':rgTx(x.q.o[AT[j]]),x.q.o[x.q.c],AT[j]===x.q.c,{una:1}));for(const [l,ok,n] of lvRes){if(ok>=Math.ceil(n*.75))start=GLS[Math.min(GLS.indexOf(l)+1,GLS.length-1)];else break}
  rgEj('resultado de la prueba de nivel','pt','Prueba de nivel orientativa','Nivel recomendado: '+start+' · '+lvRes.map(x=>x[0]+' '+x[1]+'/'+x[2]).join(' · '),'',null,{aciertos:lvRes.reduce((n,x)=>n+x[1],0),total:T.length});
 S.au=S.au||{};S.au.start=start;if(!S.au.goal||GLS.indexOf(S.au.goal)<GLS.indexOf(start))S.au.goal=GLS[Math.min(GLS.indexOf(start)+1,5)];S.au.lv=start;S.apt={d:today(),r:lvRes.map(x=>x[0]+':'+x[1]+'/'+x[2]).join(' ')};save();
 return '<p class="aunote"><b>Te recomendamos empezar en '+start+'.</b> Aciertos por nivel: '+lvRes.map(x=>x[0]+' '+x[1]+'/'+x[2]).join(' · ')+'. Hemos ajustado tu plan; puedes cambiarlo cuando quieras.</p>'};
/* Plan, progreso y lista */
const auStat=lv=>{const P=auPlan(lv);const d=P.filter(a=>auIsDone(a.id)).length;return [d,P.length]};
const auProg=()=>{const o=$('#auprog');if(!o)return;const st=S.au||{},a=st.start||'A1',b=st.goal||'B1',ia=GLS.indexOf(a),ib=Math.max(ia,GLS.indexOf(b));const lvs=GLS.slice(ia,ib+1);
 const cur=lvs.find(l=>{const [d,n]=auStat(l);return d<n})||lvs[lvs.length-1];const P=auPlan(cur);
 const nx=P.filter(x=>!auIsDone(x.id));const kl=nx.filter(auClave).slice(0,2);const hoy=kl.concat(nx.filter(x=>!kl.includes(x))).slice(0,5);
 const inv=AUI.map(([k,n,c])=>{const A=P.filter(x=>x.inv===k),d=A.filter(x=>auIsDone(x.id)).length;return '<li style="--c:'+c+'"><span>'+n+'</span><b>'+d+'/'+A.length+'</b><i style="width:'+Math.round(100*d/Math.max(1,A.length))+'%"></i></li>'}).join('');
 const tot=lvs.reduce((n,l)=>n+auStat(l)[0],0),all=lvs.length*100;
 o.innerHTML='<div class="auplan"><div><h3 class="h4">Tu camino de '+a+' a '+b+'</h3><p class="mini">'+tot+' de '+all+' actividades hechas ('+Math.round(100*tot/all)+' %). Unas '+Math.round((all-tot)*12/60)+' horas de trabajo pendientes a tu ritmo.</p><ol class="aulvs">'+lvs.map(l=>{const [d,n]=auStat(l);return '<li style="--c:'+GL[l].c+'"'+(l===cur?' class="on"':'')+'><button type="button" data-act="aulv" data-l="'+l+'"><b>'+l+'</b><span>'+d+'/'+n+'</span></button><i style="width:'+Math.round(100*d/n)+'%"></i></li>'}).join('')+'</ol></div><div><h3 class="h4">Hoy te toca ('+cur+')</h3><ol class="auhoy">'+hoy.map(x=>'<li><a href="#auto-'+x.id+'"><span class="auchip" style="--c:'+AUIM[x.inv][2]+'">'+AUIM[x.inv][1]+'</span> '+x.t+(auClave(x)?' <em class="aucl">Clave para ti</em>':'')+'</a></li>').join('')+'</ol></div></div><h3 class="h4">Tu progreso en '+cur+' por inventario del PCIC</h3><ul class="auinv">'+inv+'</ul>'};
const auList=()=>{const o=$('#aulist');if(!o)return;const st=S.au||{},lv=st.lv||st.start||'A1',f=st.inv||'all',P=auPlan(lv);
 $('#aulvc').innerHTML=GLS.map(l=>'<button type="button" data-act="aulv" data-l="'+l+'" style="--c:'+GL[l].c+'" aria-pressed="'+(l===lv)+'">'+l+'</button>').join('');
 $('#auinvc').innerHTML='<button type="button" data-act="auinv" data-i="all" aria-pressed="'+(f==='all')+'">Todos</button>'+AUI.map(([k,n,c])=>'<button type="button" data-act="auinv" data-i="'+k+'" style="--c:'+c+'" aria-pressed="'+(f===k)+'">'+n+'</button>').join('');
 const L=auL();const A=P.filter(x=>(f==='all'||x.inv===f)&&(!st.pend||!auIsDone(x.id))&&(!st.kl||auClave(x)));
 const nk=P.filter(auClave).length;
 $('#aulinfo').innerHTML='<b>'+lv+' · '+GL[lv].n+'</b>: '+A.length+' actividades'+(f!=='all'?' de '+AUIM[f][1].toLowerCase()+' ('+AUD[f]+')':'')+'. '+(L?nk+' marcadas como «Clave para ti» para hablantes de '+L.n.toLowerCase()+'.':'Elige tu lengua para ver las actividades clave para ti.');
 o.innerHTML=A.map(x=>'<details class="auc'+(auIsDone(x.id)?' done':'')+'" data-id="'+x.id+'" id="au-'+x.id+'"><summary><span class="aun">'+x.n+'</span><span class="auchip" style="--c:'+AUIM[x.inv][2]+'">'+AUIM[x.inv][1]+'</span><span class="aut">'+x.t+'</span>'+(auClave(x)?'<em class="aucl">Clave para ti</em>':'')+'<span class="aum">'+x.m+' min</span><span class="auok" aria-hidden="true">✓</span></summary><div class="aubody"></div></details>').join('')||'<p>No hay actividades con este filtro.</p>'};
const renderAuto=()=>{const st=S.au=S.au||{};st.start=st.start||'A1';st.goal=st.goal||'B1';st.lv=st.lv||st.start;
 const L=auL();
 $('#aul1').innerHTML='<option value="">Elige tu lengua</option>'+CL.map(l=>'<option value="'+l.id+'"'+(L&&L.id===l.id?' selected':'')+'>'+l.n+' · '+l.nat+'</option>').join('');
 $('#aust').innerHTML=GLS.map(l=>'<button type="button" data-act="aust" data-l="'+l+'" style="--c:'+GL[l].c+'" aria-pressed="'+(l===st.start)+'">'+l+'</button>').join('');
 $('#augo').innerHTML=GLS.map(l=>'<button type="button" data-act="augo" data-l="'+l+'" style="--c:'+GL[l].c+'" aria-pressed="'+(l===st.goal)+'"'+(GLS.indexOf(l)<GLS.indexOf(st.start)?' disabled':'')+'>'+l+'</button>').join('');
 $('#aul1x').innerHTML=L?'<p><b>'+L.n+'.</b> '+L.fam+'</p><p><b>Te ayuda:</b> '+L.ayuda+'</p><p><b>Te costará:</b> '+L.cuesta+'</p>':'<p class="mini">Con tu lengua, cada actividad de gramática te muestra el contraste con ella, y las de pronunciación e interculturalidad se adaptan a ti.</p>';
 $('#aupend').checked=!!st.pend;$('#aukl').checked=!!st.kl;
 auProg();auList();
 if(S.auo){const d=document.getElementById('au-'+S.auo);S.auo='';if(d){d.open=true;setTimeout(()=>d.scrollIntoView({block:'start'}),60)}}};
