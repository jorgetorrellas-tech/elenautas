/* ELEnautas · Todo el material de cada nivel (A1-C2) en la vista de niveles */
/* ===== tn40 · Índice completo por nivel: actividades, juegos, infografías, clases, gramática, lecturas, vídeos, exámenes…
   El índice se construye una sola vez, la primera vez que se abre la vista de un nivel, y se guarda en TN40X.
   No hay listas escritas a mano: cada tipo se deriva de los datos de su apartado (TMS, IGALL(), GC, GIND, GFL, ONL, CVL,
   MAT, FCH, TAR, DIC, PODE, U, FILMS, MUS, DLX, AXC33, EFE, EFS, AIU, ELH, LNP, LCX, PUE, GAMI, FICHAS…) y de los
   generadores del buscador de cada apartado nuevo (cómics, errores de Gabriga, conversar, vídeos), así que lo nuevo aparece solo.
   Los elementos sin nivel no entran; los que abarcan varios niveles (B1–C1, A1 · A2 · B1 · B2…) entran en cada uno.
   Cada elemento: {ty: tipo, sb: subapartado, t: título, d: descripción, h: '#ruta', st: estado que se aplica al pulsar (o null)}. */
const TN40L=['A1','A2','B1','B2','C1','C2'];
/* [clave, nombre, icono, nombre en minúscula para la frase de la cabecera] */
const TN40T=[['act','Actividades','🧩','actividades'],['jue','Juegos','🎲','juegos'],['igr','Infografías','🖼️','infografías'],['tem','Clases temáticas','🏫','clases temáticas'],
 ['onl','Clases online y de conversación','💻','clases online y de conversación'],['ppt','Presentaciones y PowerPoint','📽️','presentaciones'],['fic','Fichas de gramática y de materiales','📄','fichas'],
 ['gra','Gramática','📐','explicaciones de gramática'],['cue','Cuestionarios','🏁','cuestionarios'],['dic','Dictados','✍️','dictados'],['lec','Lecturas','📖','lecturas'],['cin','Cine','🎬','películas'],
 ['mus','Música y canciones','🎵','canciones'],['pod','Pódcasts','🎧','pódcasts'],['vid','Vídeos','📺','vídeos'],['com','Cómics','💬','cómics'],['exa','Exámenes','🎓','exámenes'],
 ['axc','Clases de una hora para auxiliares','⏱️','clases para auxiliares'],['pro','Pronunciación','🗣️','actividades de pronunciación'],['efe','Español para fines específicos','💼','materiales de EFE']];
const TN40IG={Clases:'De las clases temáticas',EFE:'De español profesional (EFE)','Gramática':'De gramática',Literatura:'De literatura',Contrastiva:'De gramática contrastiva','Lenguas en contacto':'De lenguas en contacto',Auxiliares:'Para auxiliares de conversación'};
const TN40P=30;
let TN40X=null,TN40V={lv:'',ty:'',q:'',n:{}},TN40QT=0;
const tn40Ty=k=>TN40T.find(x=>x[0]===k)||[k,k,'•',k];
/* niveles de un dato: 'B1', 'B1–C1' (intervalo), 'A2/B1', 'A1 · A2 · B1 · B2' o una lista */
const tn40Lvs=v=>{if(Array.isArray(v))return v.filter(x=>TN40L.includes(x));const s=String(v||''),m=s.match(/[ABC][12]/g)||[];
 if(m.length===2&&/[–—-]/.test(s)){const a=TN40L.indexOf(m[0]),b=TN40L.indexOf(m[1]);if(a>=0&&b>=a)return TN40L.slice(a,b+1)}return [...new Set(m)]};
const tn40Tx=(s,n)=>{s=String(s==null?'':s).replace(/<[^>]+>/g,' ').replace(/\{([^|{}]+)\|[^{}]+\}/g,'$1').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();n=n||130;return s.length>n?s.slice(0,n-1).replace(/[\s,;:·]+\S*$/,'')+'…':s};
const tn40Lnt=k=>((typeof LNT!=='undefined'&&LNT.find(y=>y[0]===k))||[])[1]||({art:'Articulación'})[k]||'La lengua por dentro';
const tn40Build=()=>{if(TN40X)return TN40X;const X={};TN40L.forEach(l=>{X[l]=[]});
 /* x: palabras clave que no se ven, pero que el buscador del bloque encuentra (vocabulario, ejemplos, temas…) */
 const P=(ty,sb,lv,t,d,h,st,x)=>{t=tn40Tx(t,140);if(!t||!h)return;const e={ty,sb,t,d:tn40Tx(d),h,st:st||null,x:x?tn40Tx(x,700):''};tn40Lvs(lv).forEach(l=>X[l].push(e))};
 const T=f=>{try{f()}catch(e){}};
 const W=a=>(a||[]).map(v=>Array.isArray(v)?v[0]:v).join(' ');
 const fromSearch=(fn,re,ty,sbf)=>T(()=>fn((t,s,sec,h,o)=>{if(o&&o.lv&&re.test(h))P(ty,sbf(s,sec),o.lv,t,s,h,null,o.x)}));
 /* Actividades */
 T(()=>TAR.forEach(t=>P('act','Tareas con ficha',t.lv,t.t,t.amb,'#tarea-'+t.id,null,t.pcic?[t.pcic.fun,t.pcic.gra,t.pcic.noc].join(' '):'')));
 T(()=>TN40L.forEach(l=>auPlan(l).forEach(a=>P('act','Autoaprendizaje',l,a.t,(AUIM[a.inv]?AUIM[a.inv][1]+' · ':'')+'actividad '+a.n+' de '+l+(a.m?' · '+a.m+' minutos':''),'#auto-'+a.id))));
 T(()=>AIU.forEach(u=>P('act','AICLE / CLIL',u.lv,u.t,u.m+(u.ed?' · de '+u.ed+' años':''),'#aic-'+u.id,null,W(u.voc)+' '+(u.obj||''))));
 T(()=>ELH.forEach(x=>P('act','Español como lengua de herencia',x[2],x[5],ELHE[x[1]]?ELHE[x[1]][0]+' ('+ELHE[x[1]][1]+')':'','#elh-'+x[0])));
 T(()=>Object.keys(LNP).filter(k=>!['pros','fon','art'].includes(k)).forEach(k=>LNP[k].forEach(x=>P('act','La lengua por dentro',x.lv,x.t,tn40Lnt(k)+(x.min?' · '+x.min+' minutos':''),'#lnp-'+x.id))));
 T(()=>LCX.forEach(c=>(c[4]||[]).forEach(u=>P('act','Lenguas en contacto',u[0],c[1]+': '+u[1],c[2],'#lcx-'+c[0]+'-'+u[0]))));
 T(()=>{TN40L.forEach(l=>{const n=ac21L(l).length;if(n)P('act','Curso en audio (accesibilidad)',l,'Curso de español en audio '+l,n+' lecciones para estudiar con el oído, con teclado y lector de pantalla','#accesible',{ac21t:'curso',ac21l:l})});
  AC21U.forEach(u=>P('act','Curso en audio (accesibilidad)',u.lv,u.t,'Unidad del curso en audio: '+u.fun,'#accesible',{ac21t:'curso',ac21l:u.lv}))});
 T(()=>CURSOS.forEach(c=>P('act','Cursos para profesores lectores',c.lv,'Curso '+c.lv+': '+c.t,'Programa de quince sesiones, con objetivos, evaluación y materiales','#lectores',{llv:c.lv})));
 /* Juegos */
 const tmx=t=>(t.cat||'')+' '+W(t.voc)+(t.song?' canción '+W(t.song):'');
 T(()=>TMS.forEach(t=>{const k=G17N[t.gm]?t.gm:'rosco';P('jue','Juegos de las clases temáticas',t.lv,G17N[k][1]+': '+t.t,G17N[k][2]+' Con el vocabulario de la clase.','#juegos',{jsrc:'tm:'+t.id,jty:k},tmx(t))}));
 T(()=>EFE.forEach(a=>P('jue','Juegos de español profesional',a.lv,'Rosco: '+a.t,G17N.rosco[2]+' Con el léxico profesional del área.','#juegos',{jsrc:'efe:'+a.id,jty:'rosco'},W(a.lex))));
 T(()=>TN40L.forEach(l=>AX21G.forEach(g=>{if(g[0]!=='crucigrama')P('jue','Juegos interactivos para proyectar',l,g[2]+(g[0]==='quien'?'':' · '+l),g[3],'#auxiliares',{ax:'juegos',ax21g:g[0],ax21l:l,ax21c:'Todas'})})));
 T(()=>TN40L.forEach(l=>jgCats(l).forEach(c=>P('jue','Crucigramas',l,'Crucigrama '+l+': '+(c==='Todas'?'todo el vocabulario':c.toLowerCase()),'Crucigrama nuevo con el vocabulario de las clases temáticas'+(c==='Todas'?'':' de '+c.toLowerCase()),'#auxiliares',{ax:'juegos',ax21g:'crucigrama',ax21l:l,ax21c:c}))));
 T(()=>GIND.forEach(g=>P('jue','Contrarreloj de gramática',giLv(g),'Contrarreloj: '+giT(g),'Sesenta segundos para acertar todas las que puedas','#gi-'+g.id)));
 T(()=>GAMI.forEach(g=>P('jue','Gamificación en el aula',g[2],g[1],g[0]+' · '+g[3]+' minutos · '+g[2]+' · '+g[5],'#auxiliares',{ax:'gami',axl:'Todos',agt:g[0]})));
 /* Infografías */
 T(()=>{const A=IGALL();Object.keys(A).forEach(k=>{const o=A[k];P('igr',TN40IG[o.grp]||o.grp||'Otras infografías',o.lv,o.t,o.sub,'#ig-'+k,null,W(o.voc)+' '+W(o.gram))})});
 /* Clases temáticas */
 T(()=>TMS.forEach(t=>P('tem',t.cat||'Clases temáticas',t.lv,t.t,t.fun?'Para '+t.fun:'','#tema-'+t.id,null,tmx(t))));
 /* Clases online y de conversación; sus presentaciones y PowerPoint */
 T(()=>ONL.forEach(a=>P('onl','Clases online',a[2],a[1],a[5],'#'+a[0])));
 T(()=>CVL.forEach(a=>P('onl','Clases de conversación',a[2],a[1],typeof a[9]==='string'?'Tarjetas, juego de rol y debate: «'+a[9]+'»':'Tarjetas de conversación, juego de rol y debate','#'+a[0],null,W(a[5]))));
 fromSearch(typeof cv36Search==='function'?cv36Search:null,/^#conv-/,'onl',()=>'Conversa con los personajes');
 T(()=>ONL.concat(CVL).forEach(a=>P('ppt',/^on-/.test(a[0])?'De las clases online':'De las clases de conversación',a[2],a[1],'Presentación a pantalla completa y PowerPoint para descargar','#'+a[0])));
 /* Fichas de gramática y de materiales */
 T(()=>FCH.forEach(f=>P('fic','Fichas de gramática',f.lv,f.t,f.sub,'#fg-'+f.id)));
 T(()=>TN40L.forEach(l=>{const M=MAT[l]||[];if(!M.length)return;P('fic','Fichas de aula (Materiales y fichas)',l,'Todas las fichas de aula de '+l,M.length+' actividades con tiempo, agrupación y explicación, listas para imprimir','#mat-'+l);
  M.forEach((a,i)=>P('fic','Fichas de aula (Materiales y fichas)',l,a[1],a[0]+' · '+a[2]+' · '+a[3]+' minutos','#ficha-'+l+'-'+i,null,a[5]))}));
 T(()=>FICHAS.forEach(f=>P('fic','Fichas para auxiliares',f.lv,f.t,f.tp+' · '+f.obj,'#auxiliares',{ax:'fichas',axl:f.lv})));
 /* Gramática */
 T(()=>{const N=new Set((typeof GN!=='undefined'?GN:[]).map(g=>g.id));GC.forEach(g=>P('gra',N.has(g.id)?'Gramática ampliada':'Gramática cognitiva',g.lv,g.t,g.i,'#gc-'+g.id,null,W(g.e)+' '+(g.oj||'')))});
 T(()=>GIND.forEach(g=>P('gra','Gramática inductiva',giLv(g),giT(g),giPc(g),'#gi-'+g.id,null,(g.obs||[]).map(giPlain).join(' '))));
 T(()=>GFL.forEach(g=>Object.keys(g[4]||{}).forEach(l=>P('gra','Gramática funcional',l,g[2],(g[4][l]||[]).join(' '),'#'+g[0]))));
 T(()=>CT.forEach(t=>P('gra','Gramática contrastiva',t.lv,t.t,(CTD[t.d]?CTD[t.d]+' · ':'')+(t.es||''),'#contrastiva',{ctl:t.lv})));
 fromSearch(typeof pn35ErrSearch==='function'?pn35ErrSearch:null,/^#err-/,'gra',()=>'Los errores de Gabriga');
 /* Cuestionarios */
 T(()=>TN40L.forEach(l=>{const q=QZ[l]||[];if(q.length)P('cue','Cuestionarios por niveles',l,'Cuestionario '+l+(GL[l]?' · '+GL[l].n:''),q.length+' preguntas con puntos, rachas, medallas y modo por equipos; también puedes crear el tuyo','#cuestionarios',{qzk:l})}));
 /* Dictados */
 T(()=>DIC.forEach(d=>P('dic','Dictados con corrección',d.lv,d.t,d.f,'#dic-'+d.id,null,d.tx)));
 /* Lecturas */
 T(()=>U.forEach(u=>P('lec','Lecturas adaptadas',u.lv,u.obra+', de '+u.autor,u.gen+' · '+u.pais+' · '+u.anio,'#u-'+u.id,null,[u.foco,u.short,u.pcic].join(' '))));
 T(()=>[...new Set(U.map(u=>u.lv))].filter(l=>TN40L.includes(l)).forEach(l=>P('lec','Itinerarios de lectura',l,'Itinerario de lectura '+l,'Recorrido por las lecturas literarias de '+l+', con glosario y actividades','#n-'+l.toLowerCase())));
 T(()=>PUE.forEach(p=>P('lec','Puentes culturales',p.lv,p.t,p.sub,'#pue-'+p.id)));
 /* Cine */
 T(()=>FILMS.forEach(f=>P('cin','Películas',f.lv,f.t+' ('+f.y+')',f.dir+' · '+f.pais+' · '+f.gen,'#f-'+f.id,null,W(f.claves)+' '+(f.sin||''))));
 /* Música y canciones */
 T(()=>TN40L.forEach(l=>{const M=MUS[l]||[];if(!M.length)return;P('mus','Canciones',l,'Todas las canciones de '+l,M.length+' canciones con su ficha didáctica, gramática y tarea','#mus-'+l);M.forEach((m,i)=>P('mus','Canciones',l,m[0]+' ('+m[1]+')',m[4],'#can-'+l+'-'+i,null,'canción '+m[2]+' '+m[3]+' '+m[5]))}));
 T(()=>FLP.forEach(p=>P('mus','Palos del flamenco',p.lv,p.t,p.car,'#palo-'+p.id)));
 /* Pódcasts, vídeos y cómics */
 T(()=>PODE.forEach(e=>P('pod','Café con eñe',e.lv,e.t,e.tm,'#pod-'+e.id,null,'pódcast audio '+(e.te||'')+' '+W(e.voc))));
 fromSearch(typeof vd34Search==='function'?vd34Search:null,/^#vid-/,'vid',s=>String(s).split(' · ')[1]||'Vídeos con los personajes');
 fromSearch(typeof cm30Search==='function'?cm30Search:null,/^#com-/,'com',s=>/tema cultural/.test(s)?'Temas culturales':'Obras y autores');
 /* Exámenes */
 T(()=>DLX.forEach(x=>P('exa',x.esc?'DELE para escolares':'DELE',x.lv,x.n,'Cómo es el examen: pruebas, tiempos, calificación, consejos y simulacro','#dele-'+x.id)));
 T(()=>{if(VIEWS.includes('siele'))P('exa','SIELE',['A1','A2','B1','B2','C1'],'SIELE Global','Una sola prueba que certifica de A1 a C1: pruebas, tiempos y práctica','#siele')});
 /* Clases de una hora para auxiliares */
 T(()=>AXC33.forEach(c=>P('axc','Clases de una hora (60 minutos)',c.lv,c.t,c.tema,'#axc-'+c.id,null,'auxiliar '+(c.obj||[]).join(' ')+' '+((c.cultura||{}).titulo||''))));
 /* Pronunciación */
 T(()=>['pros','fon','art'].forEach(k=>(LNP[k]||[]).forEach(x=>P('pro',tn40Lnt(k),x.lv,x.t,(x.min?x.min+' minutos · ':'')+(x.tx||''),'#lnp-'+x.id))));
 /* Español para fines específicos */
 T(()=>EFE.forEach(a=>P('efe','Áreas profesionales',a.lv,a.t,a.lv+' · '+a.d,'#efe-'+a.id)));
 T(()=>Object.keys(EFS).forEach(k=>{const a=EFE.find(e=>e.id===k);(EFS[k]||[]).forEach(s=>P('efe','Simulaciones profesionales',s.lv,s.t,(a?a.t+' · ':'')+s.sit,'#efe-'+k,null,W(s.voc)))}));
 TN40L.forEach(l=>X[l].forEach(e=>{if(e.k==null){e.k=fold(e.t+' '+e.d+' '+e.sb+' '+tn40Ty(e.ty)[1]+' '+e.x);delete e.x}}));
 return TN40X=X};
const tn40Uniq=L=>new Set(L.map(e=>e.h+'|'+(e.st?JSON.stringify(e.st):'')+'|'+e.t)).size;
const tn40Match=(L,q)=>{const w=fold(q||'').split(/\s+/).filter(Boolean);return w.length?L.filter(e=>w.every(x=>e.k.includes(x))):L};
/* agrupa por tipo (en el orden de TN40T) y por subapartado (en el orden de los datos) */
const tn40Groups=L=>{const M={};L.forEach(e=>{const g=M[e.ty]=M[e.ty]||{ty:e.ty,n:0,S:{},o:[]};g.n++;if(!g.S[e.sb]){g.S[e.sb]=[];g.o.push(e.sb)}g.S[e.sb].push(e)});return TN40T.filter(t=>M[t[0]]).map(t=>M[t[0]])};
const tn40N=(n,s,p)=>n+' '+(n===1?s:p);
/* frase de la cabecera del nivel */
const tn40Head=l=>{const L=tn40Build()[l]||[],G=tn40Groups(L),tot=tn40Uniq(L);if(!tot)return '';
 const main=['act','jue','igr','tem'].map(k=>G.find(g=>g.ty===k)).filter(Boolean),rest=G.length-main.length;
 return '<p class="tn40hd">Aquí tienes todo lo de '+l+': <b>'+tot+' materiales</b>, entre ellos '+main.map(g=>g.n+' '+tn40Ty(g.ty)[3]).join(', ')+(rest>0?' y '+tn40N(rest,'tipo más','tipos más')+' (gramática, lecturas, vídeos, exámenes…)':'')+'. Está todo justo debajo, con buscador.</p>'};
const tn40HTML=l=>{const L=tn40Build()[l]||[],G=tn40Groups(L),tot=tn40Uniq(L);
 return '<section class="tn40" id="tn40" style="--c:'+GL[l].c+'" aria-labelledby="tn40h"><div class="tn40top">'
 +'<h2 class="tn40h" id="tn40h">Todo el material de '+l+' <span class="tn40tot">'+tot+' materiales</span></h2>'
 +'<p class="tn40in">Todas las actividades, juegos, infografías, clases, fichas, lecturas, vídeos y exámenes de nivel '+l+' en un solo lugar. Busca por palabra o elige un tipo; cada tipo se abre con su lista completa.</p>'
 +'<div class="tn40bus" role="search"><label for="tn40q">Buscar en el material de '+l+'</label><div class="tn40qw"><input type="search" id="tn40q" autocomplete="off" spellcheck="false" placeholder="Ej.: comida, subjuntivo, DELE…" aria-describedby="tn40st"><button type="button" class="btn ghost tn40x" data-tn40="x" hidden>Borrar</button></div></div>'
 +'<div class="tn40chips" role="group" aria-label="Filtrar por tipo de material"><button type="button" class="tn40c" data-tn40t="" aria-pressed="true">Todo <b>'+tot+'<span class="sr"> materiales</span></b></button>'
 +G.map(g=>{const T=tn40Ty(g.ty);return '<button type="button" class="tn40c" data-tn40t="'+g.ty+'" aria-pressed="false"><span aria-hidden="true">'+T[2]+'</span> '+T[1]+' <b>'+g.n+'<span class="sr"> materiales</span></b></button>'}).join('')+'</div>'
 +'<p class="tn40st" id="tn40st" role="status" aria-live="polite"></p></div><div class="tn40out" id="tn40out"></div>'
 +'<p class="mini tn40nota">El índice se crea a partir de los apartados de ELEnautas, así que cada material nuevo con nivel aparece aquí solo. Algunos materiales están en dos tipos: por ejemplo, las clases online también en «Presentaciones y PowerPoint».</p></section>'};
const tn40Item=e=>'<li><a class="tn40a" href="'+esc(e.h)+'"'+(e.st?' data-tn40s="'+esc(JSON.stringify(e.st))+'"':'')+'><b>'+esc(e.t)+'</b>'+(e.d?'<small>'+esc(e.d)+'</small>':'')+'</a></li>';
const tn40Sub=(ty,sb,L)=>{const key=ty+'|'+sb,n=TN40V.n[key]||TN40P,rest=L.length-n;
 return '<h4 class="tn40sh">'+esc(sb)+' <span>· '+tn40N(L.length,'material','materiales')+'</span></h4><ul class="tn40l">'+L.slice(0,n).map(tn40Item).join('')+'</ul>'
 +(rest>0?'<p class="tn40more"><button type="button" class="btn ghost" data-tn40="mas" data-k="'+esc(key)+'">Ver '+Math.min(TN40P,rest)+' más <span class="mini">(quedan '+rest+' de '+L.length+')</span></button></p>':'')};
let TN40G=[];
const tn40Body=d=>{const g=TN40G.find(x=>x.ty===d.dataset.ty),b=$('.tn40b',d);if(!g||!b||b.dataset.ok)return;b.dataset.ok='1';b.innerHTML=g.o.map(sb=>'<section class="tn40sb" data-k="'+esc(g.ty+'|'+sb)+'">'+tn40Sub(g.ty,sb,g.S[sb])+'</section>').join('')};
const tn40Draw=()=>{const o=$('#tn40out'),box=$('#tn40');if(!o||!box||!TN40X)return;const l=TN40V.lv,q=TN40V.q.trim(),All=tn40Match(TN40X[l]||[],q),GA=tn40Groups(All),C={};GA.forEach(g=>{C[g.ty]=g.n});
 const ty=TN40V.ty&&$('.tn40c[data-tn40t="'+TN40V.ty+'"]',box)?TN40V.ty:'';TN40V.ty=ty;
 $$('.tn40c',box).forEach(b=>{const k=b.dataset.tn40t,n=k?(C[k]||0):tn40Uniq(All),c=$('b',b);b.setAttribute('aria-pressed',String(k===ty));b.classList.toggle('cero',!n&&k!==ty);if(c)c.innerHTML=n+'<span class="sr"> '+(n===1?'material':'materiales')+'</span>'});
 const x=$('.tn40x',box);if(x)x.hidden=!q;
 TN40G=ty?GA.filter(g=>g.ty===ty):GA;const open=!!(ty||q),N=TN40G.reduce((a,g)=>a+g.n,0),tn=ty?tn40Ty(ty)[1]:'';
 o.innerHTML=TN40G.length?TN40G.map(g=>{const T=tn40Ty(g.ty);return '<details class="tn40g" data-ty="'+g.ty+'"'+(open?' open':'')+'><summary><span class="tn40i" aria-hidden="true">'+T[2]+'</span><span class="tn40gt"><h3>'+T[1]+'</h3><span class="tn40gs">'+g.o.map(sb=>esc(sb)+' ('+g.S[sb].length+')').join(' · ')+'</span></span><span class="tn40n">'+tn40N(g.n,'material','materiales')+'</span></summary><div class="tn40b"></div></details>'}).join('')
  :'<div class="tn40vacio"><p>No hay materiales de '+l+(tn?' del tipo «'+esc(tn)+'»':'')+(q?' que contengan «'+esc(q)+'»':'')+'. Prueba con otra palabra'+(tn?' o elige «Todo»':'')+'.</p>'
   +(tn&&All.length?'<p><button type="button" class="btn ghost" data-tn40="todo">Ver '+(All.length===1?'el resultado':'los '+All.length+' resultados')+' de los demás tipos</button></p>':'')+'</div>';
 if(open)$$('details.tn40g',o).forEach(tn40Body);
 const st=$('#tn40st');if(st)st.textContent=q?(N?tn40N(N,'resultado','resultados')+' para «'+q+'»'+(tn?' en «'+tn+'»':' en '+tn40N(TN40G.length,'tipo','tipos'))+'.':'Ningún resultado para «'+q+'»'+(tn?' en «'+tn+'»'+(All.length?', pero hay '+All.length+' en otros tipos':''):'')+'.')
  :ty?tn40N(N,'material','materiales')+' de tipo «'+tn+'» en '+l+'. Abajo tienes la lista completa.':tn40Uniq(All)+' materiales de '+l+' en '+tn40N(TN40G.length,'tipo','tipos')+'. Pulsa un tipo para ver su lista completa.'};
/* se llama al final de renderNiv() */
const tn40Mount=l=>{try{const out=$('#nvout'),hd=out&&$('.nvhead',out);if(!hd||!GL[l])return;tn40Build();if(TN40V.lv!==l)TN40V={lv:l,ty:'',q:'',n:{}};
 hd.insertAdjacentHTML('beforeend',tn40Head(l));hd.insertAdjacentHTML('afterend',tn40HTML(l));const i=$('#tn40q');if(i&&TN40V.q)i.value=TN40V.q;tn40Draw();
 $$('#nvl a').forEach(a=>{const x=(($('b',a)||{}).textContent||'').trim();if(TN40X[x])a.title='Todo el material de '+x+': '+tn40Uniq(TN40X[x])+' materiales'})}catch(e){if(window.console)console.error(e)}};
/* el estado de destino (juego, nivel, pestaña) se aplica antes de que el enrutador abra la página */
window.addEventListener('click',ev=>{const a=ev.target&&ev.target.closest&&ev.target.closest('a[data-tn40s]');if(!a||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;try{Object.assign(S,JSON.parse(a.dataset.tn40s));save()}catch(e){}},true);
document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest||!t.closest('#tn40'))return;
 const c=t.closest('.tn40c');if(c){TN40V.ty=c.dataset.tn40t===TN40V.ty?'':c.dataset.tn40t;TN40V.n={};tn40Draw();return}
 const b=t.closest('button[data-tn40]');if(!b)return;
 if(b.dataset.tn40==='todo'){TN40V.ty='';TN40V.n={};tn40Draw();const c=$('.tn40c[data-tn40t=""]');if(c)c.focus();return}
 if(b.dataset.tn40==='x'){const i=$('#tn40q');if(i)i.value='';TN40V.q='';TN40V.n={};tn40Draw();if(i)i.focus();return}
 if(b.dataset.tn40==='mas'){const k=b.dataset.k,s=b.closest('.tn40sb');if(!s)return;const [ty,...r]=k.split('|'),sb=r.join('|'),g=TN40G.find(x=>x.ty===ty);if(!g||!g.S[sb])return;const before=TN40V.n[k]||TN40P;TN40V.n[k]=before+TN40P;s.innerHTML=tn40Sub(ty,sb,g.S[sb]);const a=$$('.tn40a',s)[before];if(a)a.focus()}});
document.addEventListener('input',ev=>{if(!ev.target||ev.target.id!=='tn40q')return;clearTimeout(TN40QT);const v=ev.target.value;TN40QT=setTimeout(()=>{TN40V.q=v;TN40V.n={};tn40Draw()},160)});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&ev.target&&ev.target.id==='tn40q'&&ev.target.value){ev.preventDefault();ev.target.value='';TN40V.q='';TN40V.n={};tn40Draw()}});
document.addEventListener('toggle',ev=>{const d=ev.target;if(d&&d.matches&&d.matches('details.tn40g')&&d.open)tn40Body(d)},true);
/* los botones de nivel de la portada («¿Ya sabes tu nivel?») anuncian que ahí está todo el material */
(()=>{const f=()=>$$('.h13lv a').forEach(a=>{const l=(a.textContent||'').trim();if(TN40L.includes(l)){a.title='Todo el material de '+l+': actividades, juegos, infografías, clases y mucho más';a.setAttribute('aria-label','Nivel '+l+': todo el material')}});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()})();
