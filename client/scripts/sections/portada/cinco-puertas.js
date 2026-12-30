/* ELEnautas · Las cinco puertas de la portada */
/* ===== v19 · Las cinco puertas de la portada con todo el contenido de ELEnautas, por puerta y nivel ===== */
const AZLV=['A1','A2','B1','B2','C1','C2'];
/* «B1–C1», «A1-A2», «B2+», «Todos» → lista de niveles */
const lvR=x=>{x=String(x||'').trim();if(!x||/todos/i.test(x))return AZLV.slice();const m=x.match(/([ABC][12])\s*(?:[–\-]|a)\s*([ABC][12])/);if(m){const a=AZLV.indexOf(m[1]),b=AZLV.indexOf(m[2]);if(a>=0&&b>=a)return AZLV.slice(a,b+1)}const p=x.match(/^([ABC][12])\s*\+$/);if(p)return AZLV.slice(AZLV.indexOf(p[1]));const L=x.match(/[ABC][12]/g);return L?[...new Set(L)]:AZLV.slice()};
const azT=s=>xStrip(String(s||'')).replace(/\s+/g,' ').trim();
/* Cada tipo: [clave, puerta, nombre, icono, función que devuelve [título, detalle, descripción, enlace, niveles]] */
const AZ19T=[
 /* LEER */
 ['lect','leer','Lecturas literarias','📖',()=>U.map(u=>[u.obra,u.autor+' · '+u.pais+' · '+u.anio,u.gen+'. '+u.foco+'.','#u-'+u.id,[u.lv]])],
 ['autor','leer','Autores','✒️',()=>Object.keys(AU).map(k=>{const A=AU[k],us=U.filter(u=>u.au===k);return us.length?[k==='anon'?'El Lazarillo y su autor anónimo':A.n,A.lugar||'',fsent(A.bio),'#u-'+us[0].id,[...new Set(us.map(u=>u.lv))]]:null})],
 ['pue','leer','Puentes culturales','🌉',()=>PUE.map(p=>[p.t,p.sub,'Texto, vídeo, vocabulario y siete juegos para el aula.','#pue-'+p.id,lvR(p.lv)])],
 ['pais','leer','Países hispanohablantes','🗺️',()=>PAI.map(p=>[p.n,'Capital: '+p.cap+' · '+p.reg,fsent(p.hist||''),'#pa-'+p.id,lvR('A2–C2')])],
 ['sec','leer','Filipinas y Estados Unidos hispano','🌏',()=>['filipinas','eeuu'].flatMap(k=>((SEC18[k]||{}).act||[]).map(a=>[a.t,(k==='eeuu'?'Estados Unidos hispano':'Filipinas y el español')+' · '+a.min+' min',fsent(a.tx),'#'+(k==='eeuu'?'eeuu-hispano':'filipinas'),lvR(a.lv)]))],
 ['guinea','leer','Guinea Ecuatorial','🌴',()=>GQA.map(g=>[g[1],g[0]+' · '+g[2],fsent(g[3]),'#guinea',lvR('B2–C2')])],
 ['teatro','leer','Teatro del siglo XX','🎭',()=>T20.flatMap(b=>b[2].map(o=>[o[1],o[0]+' · '+o[2],fsent(o[3]),'#teatro',lvR('B2–C2')]))],
 ['actual','leer','Escritores actuales','📚',()=>ACT.map(a=>[a[0],a[2]+' · '+a[3],fsent(a[4]),'#actuales',lvR('B2–C2')])],
 ['refran','leer','Refranero','💬',()=>REF.map(g=>[g.g,g.it.length+' refranes con su sentido',g.it.slice(0,2).map(r=>r[0]).join(' '),'#refranero',lvR('B1–C2')])],
 ['acg','leer','Español académico','🎓',()=>ACG.map(g=>[g.t,'Género académico',g.d,'#acg-'+g.id,lvR('B2–C2')])],
 ['tmtx','leer','Textos de las clases temáticas','📰',()=>TMS.map(t=>[t.t,'Lectura de la clase · '+t.cat,fsent(t.tx),'#tema-'+t.id,[t.lv]])],
 ['elhl','leer','Lengua de herencia: leer','🌱',()=>ELH.filter(x=>x[3]==='lectura').map(x=>[x[5],ELHE[x[1]][0]+' · '+ELHE[x[1]][1],fsent(x[6]),'#elh-'+x[0],[x[2]]])],
 /* VER */
 ['film','ver','Películas','🎬',()=>FILMS.map(f=>[f.t,f.dir+' · '+f.pais+' · '+f.y,f.gen+'.','#f-'+f.id,[f.lv]])],
 ['museo','ver','Museos','🏛️',()=>ARM.map(m=>[m[1],m[2]+' · '+(PAIM[m[3]]?PAIM[m[3]].n:''),fsent(m[9]),'#mu-'+m[0],AZLV.slice()])],
 ['obra','ver','Obras de arte','🖼️',()=>Object.keys(ARX).flatMap(k=>{const m=ARMM[k];return (ARX[k]||[]).map(o=>[o.t,o.a+' · '+o.y+(m?' · '+m[1]:''),fsent(o.st||o.c||''),'#mu-'+k,lvR('B1–C2')])})],
 ['gal','ver','Galería ELEnautas','🎨',()=>GAL.map(g=>[g.t,g.a+' · '+g.y,'Cuadro interactivo con puntos que explican la obra.','#gal-'+g.id,lvR('A2–C2')])],
 ['ig','ver','Infografías','🧾',()=>{const A=IGALL();return Object.keys(A).map(k=>{const o=A[k];return [o.t,(o.sub||'')+(o.ch?' · con '+CHR[o.ch].n:''),'Infografía para proyectar, imprimir o descargar.','#ig-'+k,lvR(o.lv)]})}],
 ['pres','ver','Presentaciones para clase','📽️',()=>PRES.map(p=>[p[1],'Presentación · '+p[2],'Diapositivas con texto e imagen para proyectar.','#pr-'+p[0],lvR('A2–C1')])],
 ['senas','ver','Lengua de signos y accesibilidad','🤟',()=>[['Lenguas de signos del mundo hispánico','ELE y lengua de signos','Las lenguas de signos de España y de América, y cómo trabajar con alumnado sordo.','#senas',lvR('A1–B2')],['ELE accesible','Lector de pantalla, braille y actividades de solo audio','Recursos para alumnado ciego o con baja visión.','#accesible',AZLV.slice()]]],
 ['fono','ver','Vídeos de fonética','🎥',()=>[['Fonoteca: sonidos del español','Vídeos y audio','Cada consonante con su punto y su modo de articulación.','#fonoteca',lvR('A1–C2')]]],
 /* ESCUCHAR */
 ['can','escuchar','Canciones','🎵',()=>AZLV.flatMap(l=>(MUS[l]||[]).map((m,i)=>[m[0],m[1]+' · '+m[2]+' · '+m[3],'Lengua: '+m[4]+'.','#can-'+l+'-'+i,[l]]))],
 ['pod','escuchar','Pódcasts Café con eñe','🎙️',()=>PODE.map(e=>[e.t,'Pódcast · '+e.tm,e.te?'Tema DELE: '+e.te+'.':'Con transcripción, vocabulario y preguntas.','#pod-'+e.id,[e.lv]])],
 ['dic','escuchar','Dictados','✍️',()=>DIC.map(d=>[d.t,'Dictado · '+d.f,fsent(d.tx),'#dic-'+d.id,[d.lv]])],
 ['cant','escuchar','Cantantes del mundo hispano','🎤',()=>CANT.map((c,i)=>[c[0],c[1]+' · '+c[2],fsent(c[4]),'#art-'+i,lvR('A2–C2')])],
 ['palo','escuchar','Flamenco','💃',()=>FLP.map(p=>[p.t,'Palo flamenco',p.car,'#palo-'+p.id,lvR(p.lv+'–C2')])],
 ['ritmo','escuchar','Ritmos de América','🥁',()=>RIT.map(r=>[r.T,r.pais,fsent(r.h||''),'#ritmo-'+r.id,lvR('A2–C2')])],
 ['copla','escuchar','Copla y folclóricas','🌹',()=>FKF.map(f=>[f[0],f[1]+' · '+f[2],fsent(f[3]),'#folcloricas',lvR('B1–C2')])],
 ['pron','escuchar','Pronunciación','👂',()=>PRS.map(p=>[p.t,'Pronunciación',p.d,'#pronunciacion',lvR('A1–B2')])],
 ['elho','escuchar','Lengua de herencia: hablar y escuchar','🌱',()=>ELH.filter(x=>x[3]==='oral').map(x=>[x[5],ELHE[x[1]][0]+' · '+ELHE[x[1]][1],fsent(x[6]),'#elh-'+x[0],[x[2]]])],
 /* ENTENDER */
 ['gc','entender','Gramática cognitiva','🧠',()=>GC.map(g=>[g.t,'Gramática con imágenes',fsent(g.i),'#gc-'+g.id,[g.lv]])],
 ['fg','entender','Fichas de gramática','📘',()=>FCH.map(f=>[f.t,'Ficha de gramática con Jorge',f.sub,'#fg-'+f.id,[f.lv]])],
 ['gv','entender','Gramática visual en los textos','🔍',()=>F.map(f=>[f.t,'Gramática en los textos literarios',fsent(f.idea),'#g-'+f.id,lvR('B1–C1')])],
 ['ct','entender','Gramática contrastiva','⚖️',()=>CT.map(t=>[t.t,'Gramática contrastiva · '+CTD[t.d],fsent(t.es),'#contrastiva',[t.lv]])],
 ['lnp','entender','La lengua por dentro: programaciones','🗣️',()=>Object.keys(LNP).flatMap(k=>LNP[k].map(x=>[x.t,(LNT.find(y=>y[0]===k)||['','',''])[1]+' · '+x.min+' min',fsent(x.tx),'#lnp-'+x.id,[x.lv]]))],
 ['lnc','entender','Historia, léxico y voz','📜',()=>Object.keys(LNC).flatMap(k=>LNC[k].map(x=>[x[0],(LNT.find(y=>y[0]===k)||['','',''])[1],fsent(x[1]),'#lengua',lvR('B1–C2')]))],
 ['var','entender','Variedades del español','🌎',()=>[['Una palabra, muchos países','Variedades del español','Autobús, coche, ordenador… cómo se dice en cada país.','#variedades',lvR('A2–C2')]].concat(VAR.slice(0,40).map(v=>[v[0],'Variedades del español',v.slice(2,6).join(' · '),'#variedades',lvR('B1–C2')]))],
 ['lcx','entender','Lenguas en contacto','🔁',()=>LCX.flatMap(l=>['A1','A2','B1','B2'].map(lv=>[l[1]+' · '+lv,l[2],fsent(l[3]),'#lcx-'+l[0]+'-'+lv,[lv]]))],
 ['lmc','entender','Lenguas del mundo hispánico','🗣️',()=>LMC.map(l=>[l[1]+' ('+l[2]+')','Curso A1 y A2',fsent(l[3]),'#lenguas',lvR('A1–A2')])],
 ['aic','entender','AICLE / CLIL','🔬',()=>AIU.map(u=>[u.t,'AICLE · '+u.m+(u.ed?' · '+u.ed+' años':''),u.obj,'#aic-'+u.id,[u.lv]])],
 /* PRACTICAR */
 ['tema','practicar','Clases temáticas','🗓️',()=>TMS.map(t=>[t.t,'Clase de '+t.lv+' · '+t.cat,t.fun,'#tema-'+t.id,[t.lv]])],
 ['tarea','practicar','Tareas con ficha','🧩',()=>TAR.map(t=>[t.t,t.amb+' · '+tkMin(t)+' min',fsent(t.mcer),'#tarea-'+t.id,[t.lv]])],
 ['mat','practicar','Actividades de aula','📝',()=>AZLV.flatMap(l=>(MAT[l]||[]).map((a,i)=>[a[1],a[0]+' · '+a[2]+' · '+a[3]+' min',fsent(a[5]),'#ficha-'+l+'-'+i,[l]]))],
 ['auto','practicar','Autoaprendizaje','🧭',()=>AZLV.flatMap(l=>{try{return auPlan(l).map(a=>[a.t,AUIM[a.inv][1]+' · actividad '+a.n,'Plan para estudiar por tu cuenta.','#auto-'+a.id,[l]])}catch(e){return []}})],
 ['efe','practicar','Español con fines específicos','💼',()=>EFE.map(e=>[e.t,'Área de EFE',fsent(e.d),'#efe-'+e.id,lvR(e.lv)]).concat(Object.keys(EFS).flatMap(a=>EFS[a].map(s=>[s.t,'EFE · '+((EFE.find(e=>e.id===a)||{}).t||a),fsent(s.sit||''),'#efe-'+a,lvR(s.lv)])))],
 ['mis','practicar','Misiones fuera del aula','🚀',()=>(typeof M18!=='undefined'?M18:[]).map(m=>[m.t,'Misión · '+m.min+' min · '+m.pts+' puntos',m.obj,'#m-'+m.id,[m.lv]]).concat(MIS.map(m=>[m.t,'Misión literaria · '+m.p+' puntos',fsent(m.d),'#m-'+m.id,lvR('B1–C2')]))],
 ['elhp','practicar','Lengua de herencia','🌱',()=>ELH.filter(x=>!['lectura','oral'].includes(x[3])).map(x=>[x[5],ELHE[x[1]][0]+' · '+ELHD[x[3]][1],fsent(x[6]),'#elh-'+x[0],[x[2]]])],
 ['dele','practicar','Exámenes DELE, SIELE y CCSE','🎯',()=>DLX.map(x=>[x.n,'Examen y simulacro',fsent(x.cert),'#dele-'+x.id,[x.lv.slice(0,2)]]).concat([['SIELE','Examen multinivel','Pruebas, tiempos y práctica.','#siele',lvR('A1–C1')],['CCSE','Nacionalidad española','Curso guiado y simulacro.','#ccse',lvR('A2–B1')]])],
 ['juego','practicar','Juegos y cuestionarios','🎲',()=>Object.keys(G17N).filter(k=>k!=='clasif').map(k=>[G17N[k][1],'Juego',G17N[k][2],'#juegos',AZLV.slice()]).concat(QZLV.map(l=>['Cuestionario '+l,(QZ[l]||[]).length+' preguntas con puntos y medallas','Para jugar por equipos en clase.','#cuestionarios',[l]]))],
 ['act','practicar','Actividades por destreza','🧩',()=>ACTS.map(a=>['Actividades para '+a[1].toLowerCase(),'Actividades por destreza','Banco de actividades con explicación.','#actividades',AZLV.slice()]).concat([['Clase exprés','Una clase completa en un minuto','Elige nivel, duración y foco.','#clase',AZLV.slice()],['Prueba de nivel','De A1 a C2','Para situar a un grupo nuevo.','#prueba',AZLV.slice()]])],
 ['alf','practicar','Alfabetización','🔡',()=>ALF.map(t=>[t.t,'Alfabetización · '+ALFEM[t.e].n,fsent(t.obj),'#alf-'+t.id,['A1']])],
 ['inf','practicar','ELE escolar e infantil','🧸',()=>NIU.map(u=>[u[1],'ELE infantil',u[4].map(w=>w[1]).join(', '),'#infantil',lvR('A1–A2')])]
];
const AZDOORS={leer:'Leer',ver:'Ver',escuchar:'Escuchar',entender:'Entender',practicar:'Practicar'};
let AZC=null;
const azCat=()=>{if(AZC)return AZC;AZC={};AZ19T.forEach(T=>{let L=[];try{L=(T[4]()||[]).filter(Boolean)}catch(e){L=[]}AZC[T[0]]=L.map(x=>({t:azT(x[0]),s:azT(x[1]),d:azT(x[2]),h:x[3],lv:(x[4]||[]).filter(l=>AZLV.includes(l))}))});return AZC};
const azItems=(u,lv)=>AZ19T.filter(T=>T[1]===u).map(T=>({k:T[0],n:T[2],ic:T[3],L:azCat()[T[0]].filter(x=>x.lv.includes(lv))})).filter(g=>g.L.length);
const azCount=(u,lv)=>azItems(u,lv).reduce((n,g)=>n+g.L.length,0);
const renderAzP19=focus=>{const o=$('#azp');if(!o)return;const z=AZU.find(x=>x[0]===S.hu),lv=S.hl;
 if(!z||!GL[lv]){o.innerHTML='<p class="azhint">Pulsa un nivel en cualquiera de los cinco azulejos y aquí aparecerán todos sus materiales.</p>';return}
 const G=azItems(z[0],lv),tot=G.reduce((n,g)=>n+g.L.length,0),fk=G.some(g=>g.k===S.azk)?S.azk:'',q=fold(S.azq||'').trim(),X=S.azx||{};
 const G2=G.filter(g=>!fk||g.k===fk).map(g=>({...g,L:q?g.L.filter(x=>fold(x.t+' '+x.s+' '+x.d).includes(q)):g.L})).filter(g=>g.L.length);
 o.innerHTML='<section class="azpanel az19" style="--c:'+z[3]+';--l:'+GL[lv].c+'" aria-labelledby="azh"><div class="azph"><h2 id="azh" tabindex="-1">'+z[1]+' · '+lv+' <span>'+GL[lv].n+'</span></h2><p class="mini"><b>'+tot+'</b> materiales en '+G.length+' secciones</p></div>'
 +'<div class="az19bar"><label class="az19s"><span class="sr">Buscar en '+z[1]+' '+lv+'</span><input type="search" id="az19q" placeholder="Buscar aquí…" value="'+esc(S.azq||'')+'" autocomplete="off"></label><div class="dchips" role="group" aria-label="Secciones"><button type="button" data-act="az19k" data-k="" aria-pressed="'+(!fk)+'" style="--c:'+z[3]+'">Todo ('+tot+')</button>'+G.map(g=>'<button type="button" data-act="az19k" data-k="'+g.k+'" aria-pressed="'+(g.k===fk)+'" style="--c:'+z[3]+'">'+g.ic+' '+g.n+' ('+g.L.length+')</button>').join('')+'</div></div>'
 +(G2.length?G2.map(g=>{const open=X[g.k]||fk===g.k||g.L.length<=9,show=open?g.L:g.L.slice(0,9);return '<section class="az19g"><h3 class="h4">'+g.ic+' '+g.n+' <span class="mini">'+g.L.length+'</span></h3><div class="azcards">'+show.map(c=>'<a class="azc" href="'+c.h+'"><span class="azcl" style="--c:'+GL[lv].c+'">'+(c.lv.length>1?c.lv[0]+'–'+c.lv[c.lv.length-1]:c.lv[0])+'</span><h3>'+esc(c.t)+'</h3>'+(c.s?'<p class="mini">'+esc(c.s)+'</p>':'')+(c.d?'<p>'+esc(c.d)+'</p>':'')+'</a>').join('')+'</div>'+(open?'':'<div class="row"><button type="button" class="btn ghost" data-act="az19x" data-k="'+g.k+'">Ver los '+g.L.length+'</button></div>')+'</section>'}).join(''):'<p class="aznote">No hay resultados con esa búsqueda.</p>')
 +'</section>';
 if(focus){const h=$('#azh');if(h){h.scrollIntoView({behavior:'smooth',block:'start'});h.focus({preventScroll:true})}}};
let AZQT=null;
document.addEventListener('input',ev=>{const t=ev.target;if(t&&t.id==='az19q'){S.azq=t.value.slice(0,60);clearTimeout(AZQT);AZQT=setTimeout(()=>{const p=t.selectionStart;renderAzP19(false);const n=$('#az19q');if(n){n.focus();try{n.setSelectionRange(p,p)}catch(e){}}},220)}});
const v19az=(a,b)=>{
 if(a==='az19k'){S.azk=b.dataset.k;S.azx={};renderAzP19(false);refo('[data-act="az19k"][data-k="'+b.dataset.k+'"]');return true}
 if(a==='az19x'){S.azx=S.azx||{};S.azx[b.dataset.k]=true;renderAzP19(false);return true}
 return false};
/* Al llegar por un enlace profundo (#aic-…, #elh-…, #lnp-…), abrir y mostrar el elemento */
window.addEventListener('leroute',()=>{const sel=S.v19f;if(!sel)return;S.v19f='';setTimeout(()=>{const e=document.querySelector(sel);if(!e)return;if(e.tagName==='DETAILS')e.open=true;e.scrollIntoView({block:'start'});e.classList.add('v19hl');setTimeout(()=>e.classList.remove('v19hl'),2400)},90)});
