/* ELEnautas · Infografías de contrastiva y lenguas en contacto */
/* ---------- Gramática contrastiva: la explican los ocho amigos según la lengua (v31: ver CH20CL en personajes-nuevos.js) ---------- */
const cl20Intro=L=>{const h=ch20Cl(L.id),n=L.n.toLowerCase();return ch20Say(h,'Soy '+CHR[h].n+' y te explico los contrastes entre el '+esc(n)+' y el español: lo que te ayuda, lo que te costará y los errores que más se repiten.')
 +'<p class="row cl20r"><a class="btn ghost" href="#ig-cl-'+L.id+'">🖼️ Infografía: el español para hablantes de '+esc(n)+'</a><button type="button" class="btn ghost" data-act="sh-open" data-t="'+esc('El español para hablantes de '+n)+'">📤 Compartir</button></p>'};
/* ---------- Infografías nuevas ---------- */
const ig20Pairs=L=>{const T=(typeof CLT!=='undefined'&&CLT[L.id])||{},out=[];Object.keys(T).forEach(k=>{String(T[k][1]||'').split(' · ').forEach(p=>{const m=p.split(' → ');if(m.length===2&&m[1].length<46&&xStrip(m[0]).length<46)out.push([xStrip(m[0]),xStrip(m[1]),k])})});return out};
const ig20Add=R=>{
 if(typeof CL!=='undefined')CL.forEach(L=>{const h=ch20Cl(L.id),n=L.n.toLowerCase(),T=(typeof CLT!=='undefined'&&CLT[L.id])||{},ks=Object.keys(T),P=ig20Pairs(L),ct=k=>((typeof CTM!=='undefined'&&CTM[k])||{}).t||'';
  const gram=L.lv?[].concat(...['A1','A2','B1','B2'].map(l=>(L.lv[l]||[]).slice(0,1).map(p=>l+' · '+xStrip(p[0])+': '+chCut(p[1],90)))):ks.slice(0,4).map(k=>ct(k)+': '+chCut(T[k][0],110));
  const ex=P.map(p=>p[0]+' → '+p[1]).filter(x=>x.length<=44).slice(0,6);
  let qz=null;if(P.length>=2){const a=P[0],b=P.find(x=>x[2]!==a[2]&&x[1]!==a[1])||P[1];qz={q:'¿Cómo se dice en español «'+a[0]+'»?',ok:a[1],bad:b[1],fb:ct(a[2])?'Tema: '+ct(a[2])+'.':''}}
  R['cl-'+L.id]={t:'El español para hablantes de '+n,sub:'Gramática contrastiva · '+L.n,lv:'A1 · A2 · B1 · B2',c:CHR[h].c,ic:'🌍',ch:h,chE:'habla',say:'¡Hola! Soy '+CHR[h].n+'. Comparamos el '+n+' con el español.',
   extra:[['Lo que te ayuda',chCut(L.ayuda,300)],['Lo que te costará',chCut(L.cuesta,300)]],exn:5,gram,gt:L.lv?'Ruta por niveles':'Contrastes clave',fr:ex,ft:'Ejemplos',tip:ks[0]?chCut(T[ks[0]][0],220):'',tipt:'¡Ojo!',qz,
   task:'En grupos de hablantes de '+n+': elegid tres contrastes de la infografía, escribid una frase correcta y otra con el error típico para cada uno, y retad a otro grupo a encontrar los errores.',
   prof:{obj:'Anticipar los errores de transferencia de los hablantes de '+n+' y convertirlos en práctica comunicativa.',steps:[['Activa',5,'Proyecta la infografía y pregunta qué les resulta fácil y qué les cuesta del español.'],['Compara',10,'Leed juntos «Lo que te ayuda» y «Lo que te costará»; cada estudiante añade un ejemplo propio.'],['Descubre',10,'Recorre los contrastes clave con los ejemplos de la infografía y la ruta por niveles de la sección.'],['Practica',15,'Resolved «¿Quién tiene razón?» y la tarea en grupo de detección de errores.'],['Cierra',5,'Cada estudiante escribe el error que más quiere evitar y una frase correcta.']],err:ks[0]?chCut(T[ks[0]][0],200):'',rub:IG19RUB.Contrastiva},
   foot:'Gramática contrastiva · '+L.n,grp:'Contrastiva',href:'#contrastiva'}});
 if(typeof LCX!=='undefined')LCX.forEach(L=>{const V=[].concat(...L[4].map(u=>lmVoc(u[3]))).filter(p=>p[0]&&p[1]).map(p=>[xStrip(p[0]).trim(),xStrip(p[1]).replace(/\s*\([^)]*\)/g,'').trim()]).filter(p=>p[0].length<=26&&p[1].length<=30),A=(typeof LCXA!=='undefined'&&LCXA[L[0]])||[];
  const qa=V[0],qb=V.find(p=>p[1]!==(qa||[])[1]);
  const lh=chv31Lcx(L[0]);
  R['lcx-'+L[0]]={t:L[1],sub:'Lenguas en contacto',lv:'A1 · A2 · B1 · B2',c:'#0f6e70',ic:'🗺️',ch:lh,chE:'habla',say:'¡Hola! Soy '+CHR[lh].n+'. Hoy te presento '+String(L[1]).split(':')[0].replace(/^(El|La|Las|Los) /,m=>m.toLowerCase())+', una forma de hablar con mucha historia.',
   extra:[['¿Qué es?',chCut(L[3],420)]],exn:6,gram:L[4].map(u=>u[0]+' · '+u[1]+': '+chCut(u[2],90)),gt:'Unidades de A1 a B2',tab:{h:['Forma','Significado'],r:V.slice(0,7)},tabt:'Palabras y expresiones',
   qz:qa&&qb?{q:'¿Qué significa «'+qa[0]+'»?',ok:qa[1],bad:qb[1],fb:''}:null,task:(A.find(a=>a[0]==='grupo')||A[0]||['','','En grupos, preparad un minidiccionario ilustrado de esta variedad.'])[2],
   prof:{obj:'Descubrir '+L[1].replace(/^(El|La|Las|Los) /,m=>m.toLowerCase())+' como fenómeno de contacto y valorar la diversidad del español.',steps:[['Activa',5,'Proyecta la infografía: ¿qué palabras reconocéis? ¿De qué lengua vienen?']].concat(A.slice(0,4).map((a,i)=>[a[1],i?10:15,a[2]])),err:'Evita presentar la variedad como un «español incorrecto»: es un fenómeno de contacto con historia y reglas propias.',rub:IG19RUB['Lenguas en contacto']},
   foot:'Lenguas en contacto · '+L[2],grp:'Lenguas en contacto',href:'#lcx-'+L[0]+'-A1'}})};
Object.assign(IG19RUB,{Contrastiva:['Identifica el contraste entre su lengua y el español','Produce la forma correcta en contexto','Explica el error típico con sus palabras'],'Lenguas en contacto':['Comprende el origen de la variedad','Reconoce y explica palabras y expresiones','Valora la diversidad lingüística con respeto']});
/* ---------- Catálogo de las puertas ---------- */
AZ19T.push(
 ['onl','practicar','Clases online gamificadas','💻',()=>ONL.map(a=>[a[1],'Clase online · '+ON20G[a[10][0]][1],a[5],'#'+a[0],[a[2]]])],
 ['cvl','practicar','Clases online de conversación','🗣️',()=>CVL.map(a=>[a[1],'Conversación · '+a[2],a[9],'#'+a[0],[a[2]]])],
 ['gfun','entender','Gramática funcional','💬',()=>GFL.map(g=>[g[2],GFC[g[1]][0],(Object.values(g[4])[0]||[])[0]||'','#'+g[0],Object.keys(g[4])])]);
