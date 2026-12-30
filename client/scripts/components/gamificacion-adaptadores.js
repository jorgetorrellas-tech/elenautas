/* ELEnautas · gm41 · Adaptadores de «Juega con esta actividad» (clases temáticas, clases online y de conversación, gramática cognitiva, inductiva, funcional y contrastiva, tareas, fichas, materiales y clases de una hora de auxiliares)
   Cada adaptador saca los datos de las estructuras de la sección (nunca inventa contenidos) y dice dónde se pinta el bloque. */
/* ejercicios con el formato de las fichas (choice, gap, sort) → elementos y preguntas */
const gm41FromEx=E=>{const items=[],preguntas=[];(E||[]).forEach(e=>{if(!e||!e.items)return;
 if(e.t==='choice')e.items.forEach(x=>{if(!x||!x.o)return;const a=x.o[x.c];preguntas.push({q:x.q,a,opciones:x.o,x:x.fb&&!/^Respuesta:/.test(x.fb)?x.fb:''});if(/___/.test(x.q)&&a&&a.split(' ').length<=3&&x.o.length>2)items.push({p:a,d:'Completa: «'+x.q+'»'})});
 if(e.t==='gap')e.items.forEach(x=>{const a=(x.a||[])[0];if(!a)return;preguntas.push({q:'Completa: «'+x.q+'»',a,x:''});items.push({p:a,d:'Completa: «'+x.q+'»'})});
 if(e.t==='sort')e.items.forEach(x=>{const c=e.cats[x.c];if(c)preguntas.push({q:'¿En qué grupo va «'+x.q+'»?',a:c,opciones:e.cats})})});return {items,preguntas}};
/* banco de ejercicios de gramática de un tema de la gramática cognitiva */
const gm41Banco=gid=>{const out={items:[],preguntas:[]};try{BANCO.filter(b=>xGcId(b[0])===gid).forEach(b=>{if(b[1]==='c')out.preguntas.push({q:b[2],a:b[3][0],opciones:b[3],x:b[4]});else{out.preguntas.push({q:'Completa: «'+b[2]+'»',a:b[3][0],x:b[4]});}if(/___/.test(b[2])&&b[3][0]&&b[3][0].split(' ').length<=3)out.items.push({p:b[3][0],d:'Completa: «'+b[2]+'»',e:b[4]})})}catch(e){}return out};
const gm41Gc=g=>{if(!g)return {items:[],preguntas:[]};const P=g.q?[{q:g.q.q,a:g.q.o[g.q.c],opciones:g.q.o,x:g.q.fb}]:[];let D={};try{D=GD[g.id]||{}}catch(e){}
 const U=(g.us||[]).concat(D.u||[]).filter(u=>u&&u[0]&&u[1]),I=U.map(u=>({p:xStrip(u[0]),d:'Ejemplo: '+xStrip(u[1]),par:1}));
 if(U.length>=3){const N=[...new Set(U.map(u=>xStrip(u[0])))];U.forEach((u,j)=>{const a=xStrip(u[0]);if(N.length>=2)P.push({q:'¿Qué uso es? «'+xStrip(u[1])+'»',a,opciones:[a].concat(xMix(N.filter(x=>x!==a),xRng(hs(a+j))).slice(0,2))})})}
 const oj=String(g.oj||'').match(/\*([^→]+)→\s*([^:.;]+)/);if(oj)P.push({q:'¿Cuál es la forma correcta?',a:oj[2].trim(),opciones:[oj[2].trim(),oj[1].trim()],x:xStrip(g.oj)});
 const B=gm41Banco(g.id);return {items:I.concat(B.items),preguntas:P.concat(B.preguntas)}};
const gm41Cat=(...L)=>({items:[].concat(...L.map(x=>x.items||[])),preguntas:[].concat(...L.map(x=>x.preguntas||[]))});
const gm41Fun=s=>String(s||'').split(/[;:]/)[0].replace(/\s*\(.*$/,'').trim().replace(/^./,c=>c.toLowerCase());
const gm41Desp=(el,ref)=>el&&ref?{dentro:el,antes:ref.nextSibling}:null;

/* Clases temáticas */
gm41Ad({re:/^tema-/,sec:'Clases temáticas',
 sitio:h=>{const o=$('#tmout');if(!o)return null;const pra=o.querySelector('#tms-pra');if(pra)return gm41Desp(pra.parentNode,pra);const j=o.querySelector('#tms-jue');return j?{dentro:j.parentNode,antes:j}:gm41Sitio(o,'.tmpage')},
 datos:h=>{const t=TMM[h.slice(5)];if(!t)return null;const g=gcGet(t.g),G=gm41Gc(g);
  return Object.assign({lv:t.lv,titulo:t.t,fun:t.fun,tema:t.t,exp:t.fr,rol:[]},gm41Cat({items:t.voc.map(v=>({p:v[0],d:v[1],img:v[2]})),preguntas:t.q.map(q=>({q:q[0],a:q[1],opciones:[q[1],q[2],q[3]],x:q[4]}))},G))}});

/* Clases online y clases de conversación */
gm41Ad({re:/^on-/,sec:'Clases online',sitio:h=>gm41Sitio('#on20out','.on20p'),
 datos:h=>{const a=ONM[h];if(!a)return null;const items=a[7].map(v=>{const p=on20Voc(v);return {p:p[1],d:p[2],img:p[0]==='🔹'?'':p[0]}}),preguntas=a[9].map(q=>({q:q[0],a:q[1],opciones:[q[1],q[2],q[3]]})),g=a[10];
  if(g&&(g[0]==='escape'||g[0]==='adivina'))(g[3]||[]).forEach(x=>{if(Array.isArray(x)&&x[1])preguntas.push({q:x[0],a:String(x[1])})});
  if(g&&g[0]==='subasta')(g[3]||[]).forEach(x=>{if(Array.isArray(x))preguntas.push({q:'¿Es correcta esta frase? «'+x[0]+'»',a:x[1]?'Sí, es correcta':'No, tiene un error',opciones:['Sí, es correcta','No, tiene un error']})});
  return {lv:a[2],titulo:a[1],fun:a[5],tema:a[1],items,preguntas,exp:a[6].slice(2),rol:[]}}});
gm41Ad({re:/^cv-/,sec:'Clases de conversación',sitio:h=>gm41Sitio('#cv20out','.on20p'),
 datos:h=>{const a=CVM[h];if(!a)return null;const items=a[6].map(x=>{const p=String(x).split('|');return {p:p[0],d:gm41Cap(p[1]||'')}}).filter(x=>x.d);
  return {lv:a[2],titulo:a[1],tema:a[1],fun:'conversar sobre «'+a[1].toLowerCase()+'»',items,preguntas:[],exp:a[6].map(x=>String(x).split('|')[0]),rol:a[8]?[{sit:a[8][0],a:a[8][1],b:a[8][2]}]:[]}}});

/* Gramática cognitiva y ampliada: el bloque va justo después de la explicación elegida */
gm41Ad({re:/^gc-/,sec:'Gramática cognitiva',sitio:h=>{const a=document.getElementById(h);return a&&a.parentNode?gm41Desp(a.parentNode,a):null},
 datos:h=>{const g=gcGet(h.slice(3));if(!g)return null;const G=gm41Gc(g);return Object.assign({lv:g.lv,titulo:xStrip(g.t),tema:xStrip(g.t),fun:'usar «'+xStrip(g.t).toLowerCase()+'» en una conversación',exp:(g.e||[]).map(x=>x.split(' (')[0]).filter(x=>x.length<70&&!/[*→]/.test(x)).slice(0,4),rol:[]},G)}});

/* Gramática inductiva */
gm41Ad({re:/^gi-/,sec:'Gramática inductiva',sitio:h=>gm41Sitio('#gi28out','.gi28p'),
 datos:h=>{const g=GIM[h.slice(3)];if(!g)return null;const T=giT(g),items=[],preguntas=[];
  (g.q||[]).forEach(q=>preguntas.push({q:q[0],a:q[1][0],opciones:q[1],x:q[2]}));
  (g.it||[]).forEach(x=>{const a=giAlt(x[1])[0];preguntas.push({q:x[0],a,opciones:[a].concat(x[2]||[]),x:x[3]});if(a&&a.split(' ').length<=3)items.push({p:a,d:'Completa: «'+x[0]+'»',e:x[3]})});
  (g.err||[]).forEach(x=>preguntas.push({q:'Una frase tiene un error. ¿Cuál es la correcta?',a:x[1],opciones:[x[0],x[1]],x:x[2]}));
  if(g.cl&&g.cl.length>=4){[[2,0],[3,1]].forEach(([i,c])=>(g.cl[i]||[]).forEach(w=>{preguntas.push({q:'¿En qué grupo va «'+giPlain(w)+'»?',a:g.cl[c],opciones:[g.cl[0],g.cl[1]]});items.push({p:giPlain(w),d:'Es un ejemplo de: '+g.cl[c].toLowerCase(),par:1})}))}
  return {lv:giLv(g),titulo:T,tema:T,fun:'usar «'+T.toLowerCase()+'» al hablar',items,preguntas,exp:(g.obs||[]).map(giPlain).filter(s=>s.split(' ').length<=10).slice(0,4),rol:[]}}});

/* Gramática funcional: el nivel es el que se ha elegido en la lista (o el primero de la función) */
gm41Ad({re:/^gf-/,sec:'Gramática funcional',sitio:h=>gm41Sitio('#gf20out','.gf20p'),clave:h=>S.gfl||'',
 datos:h=>{const g=GFM[h];if(!g)return null;const L=GFLV.filter(l=>g[4][l]&&g[4][l].length),lv=L.includes(S.gfl)?S.gfl:L[0];const items=[],preguntas=[];
  g[5].forEach(s=>preguntas.push({q:s[0],a:s[1],opciones:[s[1],s[2],s[3]],x:s[1]+' es la forma adecuada para '+g[2].toLowerCase()+'.'}));
  L.forEach(l=>g[4][l].forEach(x=>{preguntas.push({q:'¿En qué nivel se suele aprender «'+x+'»?',a:l,opciones:L.length>=3?xMix(L,xRng(hs(x))).slice(0,3).concat(L.includes(l)?[]:[l]).filter((v,i,A)=>A.indexOf(v)===i):L,x:'Según el inventario de ELEnautas, «'+x+'» es de nivel '+l+'.'});items.push({p:x.replace(/[.…]+$/,''),d:'Exponente de nivel '+l+' para '+g[2].toLowerCase()+'.'})}));
  preguntas.forEach(q=>{if(q.opciones&&!q.opciones.includes(q.a))q.opciones=q.opciones.slice(0,2).concat([q.a])});
  return {lv,titulo:g[2],tema:g[2],fun:g[2].toLowerCase(),items,preguntas,exp:(g[4][lv]||[]).concat(L.filter(l=>l!==lv).map(l=>g[4][l][0])).slice(0,6),rol:g[6]?[{sit:g[6][0],a:g[6][1],b:g[6][2]}]:[]}}});

/* Gramática contrastiva: tareas del nivel y la lengua elegidos */
gm41Ad({re:/^contrastiva$/,sec:'Gramática contrastiva',clave:h=>(S.lang||'')+'-'+(S.ctl||'A1'),
 sitio:h=>{const t=$('#cttask');return t&&t.parentNode?gm41Desp(t.parentNode,t):null},
 datos:h=>{const L=CLM[S.lang]||CL[0],lv=S.ctl||'A1';let T=[];try{T=ctTasks(L,lv)}catch(e){T=[]}const items=[],X=gm41FromEx([].concat(...T.map(x=>x.ex)));
  T.forEach(x=>{try{auPairs(x.C[1]).forEach(p=>{if(p[0]&&p[1]&&p[1].length<=60)items.push({p:xStrip(p[1]),d:'En '+L.n.toLowerCase()+': '+xStrip(p[0])})})}catch(e){}(x.G||[]).forEach(g=>(g.us||[]).forEach(u=>items.push({p:xStrip(u[0]),d:'Ejemplo: '+xStrip(u[1]),par:1})))});
  const tit=T.length?T.map(x=>x.T.t).slice(0,2).join(' y '):'Contrastes del '+L.n.toLowerCase()+' y el español';
  return {lv,titulo:'Español para hablantes de '+L.n.toLowerCase()+' ('+lv+')',tema:tit,fun:'explicar en español en qué se parecen y en qué se diferencian el '+L.n.toLowerCase()+' y el español',items:items.concat(X.items),preguntas:X.preguntas,rol:[]}}});

/* Tareas con ficha */
gm41Ad({re:/^tarea-/,sec:'Tareas con ficha',sitio:h=>gm41Sitio('#tkout'),
 datos:h=>{const t=TARM[h.slice(6)];if(!t)return null;const X=gm41FromEx(tkEx(t)),G=t.gid?gm41Gc(gcGet(t.gid)):{items:[],preguntas:[]};
  return Object.assign({lv:t.lv,titulo:t.t,tema:t.t,fun:gm41Fun(t.pcic&&t.pcic.fun)||'hablar de «'+t.t+'»',rol:[],exp:[]},gm41Cat(X,G))}});

/* Fichas de aula (materiales) y materiales por nivel */
const gm41Ficha=(lv,i)=>{const L=CLM[S.mlg||S.lang]||CL[0];let F=null;try{F=ficha(lv,i,L)}catch(e){F=null}if(!F)return null;const X=gm41FromEx(F.ex);let G={items:[],preguntas:[]};if(F.gid)G=gm41Gc(gcGet(F.gid));return {F,X:gm41Cat(X,G)}};
gm41Ad({re:/^ficha-(A1|A2|B1|B2|C1|C2)-\d+$/,sec:'Fichas de aula',clave:h=>S.mlg||S.lang||'',sitio:h=>gm41Sitio('#fiout'),
 datos:h=>{const [lv,i]=h.slice(6).split('-'),r=gm41Ficha(lv,+i);if(!r)return null;const a=r.F.a;return Object.assign({lv,titulo:a[1],tema:r.F.topic||a[1],fun:gm41Fun(a[5]),rol:[],exp:[]},r.X)}});
gm41Ad({re:/^mat-(A1|A2|B1|B2|C1|C2)$/,sec:'Materiales para el aula',clave:h=>(S.mtp||'Todos')+'-'+(S.mlg||S.lang||''),
 sitio:h=>{const m=$('#mout');return m&&m.parentNode?{dentro:m.parentNode,antes:m}:null},
 datos:h=>{const lv=h.slice(4),tp=S.mtp||'Todos',I=(MAT[lv]||[]).map((a,i)=>[a,i]).filter(([a])=>tp==='Todos'||a[0]===tp);const R=I.map(([a,i])=>gm41Ficha(lv,i)).filter(Boolean),X=gm41Cat(...R.map(r=>r.X));
  return {lv,titulo:'Materiales para el aula '+lv+(tp!=='Todos'?' · '+tp:''),tema:'las actividades de aula de nivel '+lv,fun:'hablar de lo que habéis aprendido en las actividades de aula',items:X.items,preguntas:X.preguntas,rol:[],exp:[]}}});

/* Fichas de gramática (fg-) */
gm41Ad({re:/^fg-/,sec:'Fichas de gramática',sitio:h=>gm41Sitio('#fgout'),
 datos:h=>{const f=FCHM[h.slice(3)];if(!f)return null;const preguntas=[],items=[];
  (f.quiz||[]).forEach(q=>preguntas.push({q:q.q,a:q.o[q.c],opciones:q.o,x:q.fb}));
  (f.gap||[]).forEach(x=>{if(x[1]){preguntas.push({q:'Completa: «'+x[0]+'»',a:String(x[1]).split('|')[0]});items.push({p:String(x[1]).split('|')[0],d:'Completa: «'+x[0]+'»'})}});
  if(f.sort&&f.sort.cats)(f.sort.it||[]).forEach(x=>{const c=f.sort.cats[x[1]];if(c!=null)preguntas.push({q:'¿En qué grupo va «'+x[0]+'»?',a:c,opciones:f.sort.cats})});
  (f.marc||[]).forEach(m=>{const p=String(m).split(/\s*\(/);if(p[1])items.push({p:p[0],d:'Uso: '+p[1].replace(/\)$/,''),par:1})});
  if(f.conj&&f.conj.v&&f.conj.a)f.conj.v.forEach((v,i)=>(f.conj.p||[]).forEach((pr,j)=>{const x=(f.conj.a[i]||[])[j];if(x)items.push({p:x,d:'Verbo «'+v+'» con «'+pr+'»'})}));
  return {lv:f.lv,titulo:f.t,tema:f.t,fun:gm41Fun(f.sub)||'usar «'+f.t.toLowerCase()+'»',items,preguntas,exp:(f.ej||[]).map(x=>Array.isArray(x)?x[0]:x).filter(Boolean).slice(0,5),rol:[]}}});

/* Auxiliares: clases de una hora */
gm41Ad({re:/^axc-/,sec:'Auxiliares: clases de una hora',
 sitio:h=>{const a=$('#axc33top');if(!a)return null;const c=a.querySelector('#axc33-s-conversa');return {dentro:a,antes:c||null}},
 datos:h=>{const c=axc33Get(h.slice(4));if(!c)return null;const items=[],preguntas=[],A=c.arrastra;
  if(A&&A.items)A.items.forEach(x=>{const cat=x[1]==='a'?A.a:A.b;preguntas.push({q:'«'+x[0]+'»: ¿'+A.a.toLowerCase()+' o '+A.b.toLowerCase()+'?',a:cat,opciones:[A.a,A.b],x:x[2]&&typeof x[2]==='string'?x[2]:''});items.push({p:x[0],d:'Es un ejemplo de: '+cat.toLowerCase(),par:1})});
  const k=c.cancion;if(k&&k.letra&&!k.enlace)k.letra.forEach(v=>{if(!v)return;let P=[];try{P=axc33Partes(v)}catch(e){P=[]}const hs0=P.filter(p=>p.h);if(hs0.length!==1)return;const line=P.map(p=>p.t?p.t:'___').join('');items.push({p:hs0[0].h[0],d:'Completa la canción: «'+line+'»'})});
  if(c.cultura&&c.cultura.diapos)c.cultura.diapos.forEach(d=>{if(d.t&&d.txt)items.push({p:d.t,d:d.txt,img:d.ico,par:1})});
  return {lv:c.lv,titulo:c.t,tema:c.tema||c.t,fun:gm41Fun(c.pcic&&c.pcic.fun)||'hablar de «'+c.t+'»',items,preguntas,exp:[],rol:[]}}});
