/* ELEnautas · Actividades por destreza y «Clase exprés» */
/* ===== v14 · Actividades por destreza y nivel + «Clase exprés» para el profesorado sin tiempo de preparar ===== */
const ACTS=[['hablar','Hablar','🗣️','#e0006b'],['escribir','Escribir','✍️','#2b3a8f'],['leer','Leer','📖','#0f8a4c'],['escuchar','Escuchar','🎧','#0083b0'],['fonetica','Fonética','🔤','#0f8a8a'],['gramatica','Gramática','🧩','#9b3fd1'],['vocabulario','Vocabulario','📚','#0089b8'],['cultura','Cultura','🌎','#d14900'],['mediacion','Mediación','🤝','#5e5470'],['juegos','Juegos','🎲','#e4002b']];
const ACTSM=Object.fromEntries(ACTS.map(a=>[a[0],a]));
const ACTMAP={'Gramática':'gramatica','Vocabulario':'vocabulario','Pronunciación':'fonetica','Expresión oral':'hablar','Expresión escrita':'escribir','Cultura':'cultura','Mediación':'mediacion','Juego':'juegos'};
let ACTIX=null;
const actIndex=()=>{if(ACTIX)return ACTIX;const L=[],add=(s,lv,t,k,m,g,d,h)=>L.push({s,lv,t,k,m,g,d,h});
 try{GLS.forEach(lv=>(MAT[lv]||[]).forEach((a,i)=>{let s=ACTMAP[a[0]];if(!s&&a[0]==='Comprensión')s=/escuch|audio|canci|vídeo|video|oír/i.test(a[5])?'escuchar':'leer';if(s)add(s,lv,a[1],'Ficha de aula',a[3],a[2],a[5],'#ficha-'+lv+'-'+i)}))}catch(e){}
 try{TAR.forEach(t=>{const D=t.dest||[],m=tkMin(t);const map=[[/oral|Interacción/,'hablar'],[/escrita/,'escribir'],[/lectora/,'leer'],[/auditiva/,'escuchar'],[/Mediación/,'mediacion']];const done={};
  D.forEach(d=>map.forEach(([r,s])=>{if(r.test(d)&&!done[s]){done[s]=1;add(s,t.lv,t.t,'Tarea con ficha',m,'Clase',t.amb+' · '+D.join(', '),'#tarea-'+t.id)}}))})}catch(e){}
 try{U.forEach(u=>add('leer',u.lv,u.obra,'Lectura',30,'Individual',u.autor+' · '+u.gen,'#u-'+u.id))}catch(e){}
 try{GLS.forEach(lv=>(MUS[lv]||[]).forEach((m,i)=>add('escuchar',lv,m[0],'Canción',20,'Grupo',m[1]+' · '+m[4],'#can-'+lv+'-'+i)))}catch(e){}
 try{FILMS.forEach(f=>add('escuchar',f.lv,f.t,'Película',60,'Grupo',f.dir+' · '+f.gen,'#f-'+f.id))}catch(e){}
 try{GC.forEach(g=>add('gramatica',g.lv,g.t,'Gramática cognitiva',15,'Individual',fsent(g.i),'#gc-'+g.id))}catch(e){}
 try{FCH.forEach(f=>add('gramatica',f.lv,f.t,'Ficha de gramática',50,'Clase',f.sub,'#fg-'+f.id))}catch(e){}
 try{DIC.forEach(d=>{add('escuchar',d.lv,d.t,'Dictado',15,'Individual',d.f,'#dictado');add('escribir',d.lv,d.t,'Dictado',15,'Individual',d.f,'#dictado')})}catch(e){}
 try{PODE.forEach(e=>{add('escuchar',e.lv,e.t,'Pódcast',20,'Individual',e.tm,'#podcast');add('hablar',e.lv,'Tu turno: '+e.t,'Pódcast',10,'Individual',e.tu,'#podcast')})}catch(e){}
 try{QZLV.forEach(l=>add('juegos',l,'Cuestionario '+l,'Cuestionario',10,'Equipos','Puntos por rapidez, rachas y medallas.','#cuestionarios'))}catch(e){}
 try{PRS.forEach(p=>GLS.slice(0,3).forEach(lv=>add('fonetica',lv,p.t,'Pronunciación',10,'Clase',p.d,'#pronunciacion')))}catch(e){}
 try{GAL.forEach(g=>['A2','B1','B2','C1'].forEach(lv=>add('cultura',lv,g.t,'Galería de arte',30,'Grupo',g.a+' · diez tareas y juego del detective','#gal-'+g.id)))}catch(e){}
 try{PUE.forEach(p=>add('cultura',p.lv,p.t,'Puentes culturales',40,'Grupo',p.sub,'#pue-'+p.id));PUE.forEach(p=>add('mediacion',p.lv,p.t,'Puentes culturales',40,'Grupo','Mediación intercultural: '+p.sub,'#pue-'+p.id))}catch(e){}
 try{ACG.forEach(g=>['B1','B2','C1','C2'].forEach(lv=>add('escribir',lv,g.t,'Español académico',45,'Individual',g.d,'#acg-'+g.id)))}catch(e){}
 try{FLP.forEach(p=>add('escuchar',p.lv,p.t,'Flamenco',20,'Clase',p.car,'#palo-'+p.id));add('juegos','A2','¿Qué compás suena?','Flamenco',10,'Clase','Juego de escucha con cinco palos y reto de las palmas.','#flamenco');FLCO.forEach(c=>add('escribir','B1',c.t,'Flamenco',15,'Individual','Cuenta las sílabas y escribe tu propia copla.','#flamenco'))}catch(e){}
 try{RIT.forEach(r=>{add('cultura','B1',r.T,'Ritmos de América',30,'Grupo',r.pais+' · '+r.h[0],'#ritmo-'+r.id);add('escuchar','A2',r.T+': el ritmo','Ritmos de América',15,'Clase','Escucha el patrón y síguelo en la cuadrícula.','#ritmo-'+r.id)});add('juegos','A2','¿Qué ritmo es?','Ritmos de América',10,'Equipos','Ocho rondas para reconocer ritmos de oído.','#ritmos')}catch(e){}
 ACTIX=L;return L};
const actMin=(L,s)=>L.filter(x=>x.s===s);
/* --- Clase exprés --- */
const CXF=[['equilibrada','Equilibrada'],['hablar','Más expresión oral'],['escribir','Más escritura'],['gramatica','Más gramática'],['vocabulario','Más vocabulario'],['fonetica','Más pronunciación'],['cultura','Más cultura']];
const cxPick=(L,pred,seed,avoid)=>{const P=L.filter(x=>pred(x)&&!(avoid||[]).includes(x));return P.length?P[seed%P.length]:null};
const cxPlan=(lv,dur,foco,seed)=>{const L=actIndex().filter(x=>x.lv===lv),used=[],st=[];
 const take=(name,min,preds,why)=>{for(const p of preds){const x=cxPick(L,p,seed+st.length*7,used);if(x){used.push(x);st.push({name,min,x,why});return}}};
 const S=s=>x=>x.s===s,K=k=>x=>x.k===k;
 take('Calentamiento',dur>=90?10:5,[x=>x.s==='juegos'&&x.k==='Ficha de aula',S('vocabulario'),S('juegos')],'Activa al grupo y recupera vocabulario.');
 take('Presentación',dur>=90?15:10,[x=>x.k==='Ficha de gramática',x=>x.k==='Gramática cognitiva',S('gramatica')],'Explica la forma y el uso con apoyo visual.');
 take('Práctica guiada',dur>=90?15:10,[x=>x.s===(foco==='vocabulario'?'vocabulario':'gramatica')&&x.k==='Ficha de aula',S('vocabulario')],'Practica con control y corrección inmediata.');
 if(dur>=60)take('Comprensión',15,[foco==='cultura'?S('cultura'):x=>x.k==='Canción',S('leer'),S('escuchar')],'Lengua en contexto: escuchar o leer.');
 const prod=foco==='escribir'?'escribir':'hablar';
 take('Producción',dur>=90?25:15,[x=>x.s===prod&&x.k==='Tarea con ficha',x=>x.s===prod&&x.k==='Ficha de aula',S(prod)],'El alumnado usa la lengua para hacer algo.');
 if(dur>=90||foco==='fonetica')take('Pronunciación',10,[S('fonetica')],'Ritmo, sonidos y entonación.');
 take('Cierre',5,[x=>x.k==='Cuestionario',S('juegos')],'Repaso rápido y gamificado.');
 const tot=st.reduce((a,p)=>a+p.min,0),pi=st.findIndex(p=>p.name==='Producción');if(pi>=0)st[pi].min=Math.max(10,st[pi].min+dur-tot);
 const ex=st.reduce((a,p)=>a+p.min,0)-dur,ci=st.findIndex(p=>p.name==='Comprensión');if(ex>0&&ci>=0)st[ci].min=Math.max(10,st[ci].min-ex);
 return st};
const cxHTML=(lv,dur,foco,seed)=>{const P=cxPlan(lv,dur,foco,seed),tot=P.reduce((a,p)=>a+p.min,0);
 return '<div class="cxplan"><p class="cxsum"><b>Clase de '+lv+' · '+tot+' minutos</b> · foco: '+CXF.find(f=>f[0]===foco)[1].toLowerCase()+'</p><ol class="cxsteps">'+P.map((p,i)=>'<li style="--c:'+ACTSM[p.x.s][3]+'"><div class="cxt"><span class="cxmin">'+p.min+' min</span><b>'+(i+1)+'. '+p.name+'</b><span class="mini">'+p.why+'</span></div><a class="cxa" href="'+p.x.h+'"><span class="cxk">'+ACTSM[p.x.s][2]+' '+p.x.k+'</span><b>'+esc(p.x.t)+'</b><span>'+esc(String(p.x.d||'').slice(0,150))+'</span></a></li>').join('')+'</ol><div class="row"><button type="button" class="btn" data-act="cxnew">🔄 Otra propuesta</button><button type="button" class="btn ghost" data-act="cxpr" title="Imprimir o guardar en PDF">🖨️ Imprimir el plan</button></div></div>'};
const cxPaper=()=>{const c=S.cx||{};const P=cxPlan(c.lv||'A2',c.d||60,c.f||'equilibrada',c.s||1);return '<article class="paper"><header class="ph"><span class="plogo">'+LOGOSVG+'<b>ELEnautas</b> · Clase exprés</span><span class="plv">'+(c.lv||'A2')+' · '+P.reduce((a,p)=>a+p.min,0)+' min</span></header><h2>Plan de clase</h2><table class="psort"><tr><th>Fase</th><th>Min</th><th>Actividad</th><th>Qué hacer</th></tr>'+P.map(p=>'<tr><td><b>'+p.name+'</b></td><td>'+p.min+'</td><td>'+esc(p.x.t)+'<br><span class="mini">'+p.x.k+' · '+p.x.g+'</span></td><td>'+esc(String(p.x.d||''))+'</td></tr>').join('')+'</table><h3>Notas</h3><div class="plines"></div><footer class="pf">ELEnautas · Clase exprés · Abre cada actividad en elenautas para ver la ficha completa</footer></article>'};
const renderActiv=()=>{const o=$('#actout');if(!o)return;const L=actIndex(),s=ACTSM[S.acs]?S.acs:'hablar',lv=S.acl||'A2',c=S.cx||(S.cx={lv,d:60,f:'equilibrada',s:1});
 $('#cxform').innerHTML='<label>Nivel <select id="cxlv">'+GLS.map(l=>'<option'+(l===c.lv?' selected':'')+'>'+l+'</option>').join('')+'</select></label><label>Duración <select id="cxd">'+[50,60,90].map(d=>'<option value="'+d+'"'+(d===c.d?' selected':'')+'>'+d+' minutos</option>').join('')+'</select></label><label>Foco <select id="cxf">'+CXF.map(f=>'<option value="'+f[0]+'"'+(f[0]===c.f?' selected':'')+'>'+f[1]+'</option>').join('')+'</select></label><button type="button" class="btn" data-act="cxgo">⚡ Preparar mi clase</button>';
 $('#cxout').innerHTML=S.cxon?cxHTML(c.lv,c.d,c.f,c.s):'<p class="mini">Elige nivel, duración y foco: ELEnautas te propone una clase completa con calentamiento, presentación, práctica, producción y cierre, y enlaces a cada actividad.</p>';
 $('#acsk').innerHTML=ACTS.map(a=>{const n=L.filter(x=>x.s===a[0]&&(lv==='Todos'||x.lv===lv)).length;return '<button type="button" class="acskb" data-act="acs" data-s="'+a[0]+'" style="--c:'+a[3]+'" aria-pressed="'+(a[0]===s)+'"><span aria-hidden="true">'+a[2]+'</span><b>'+a[1]+'</b><span class="acn">'+n+'</span></button>'}).join('');
 $('#aclv').innerHTML=['Todos'].concat(GLS).map(l=>'<button type="button" data-act="acl" data-l="'+l+'" style="--c:'+(GL[l]?GL[l].c:'#2a2340')+'" aria-pressed="'+(l===lv)+'">'+l+'</button>').join('');
 const R=L.filter(x=>x.s===s&&(lv==='Todos'||x.lv===lv)),kinds=[...new Set(R.map(x=>x.k))];
 o.innerHTML='<p class="acsum"><b>'+R.length+'</b> actividades de '+ACTSM[s][1].toLowerCase()+(lv==='Todos'?'':' para '+lv)+' · '+kinds.join(' · ')+'</p><div class="acgrid">'+R.slice(0,S.acm||48).map(x=>'<a class="acc" href="'+x.h+'" style="--c:'+ACTSM[x.s][3]+'"><span class="acck">'+x.k+' · '+x.lv+(x.m?' · '+x.m+' min':'')+'</span><b>'+esc(x.t)+'</b><span>'+esc(String(x.d||'').slice(0,120))+'</span></a>').join('')+'</div>'+(R.length>(S.acm||48)?'<div class="row"><button type="button" class="btn ghost" data-act="acmore">Ver más ('+(R.length-(S.acm||48))+')</button></div>':'')};
/* --- Clase exprés en la portada: el mismo formulario; el botón guarda la elección y abre la clase ya preparada --- */
const hcxMount=()=>{const o=$('#hcxform');if(!o)return;const c=S.cx||{lv:'A2',d:60,f:'equilibrada'};
 o.innerHTML='<label>Nivel <select id="hcxlv">'+GLS.map(l=>'<option'+(l===c.lv?' selected':'')+'>'+l+'</option>').join('')+'</select></label><label>Duración <select id="hcxd">'+[50,60,90].map(d=>'<option value="'+d+'"'+(d===c.d?' selected':'')+'>'+d+' minutos</option>').join('')+'</select></label><label>Foco <select id="hcxf">'+CXF.map(f=>'<option value="'+f[0]+'"'+(f[0]===c.f?' selected':'')+'>'+f[1]+'</option>').join('')+'</select></label><button type="button" class="btn" data-act="hcxgo">⚡ Preparar mi clase</button>'};
window.addEventListener('leroute',ev=>{if(ev&&ev.detail==='inicio')try{hcxMount()}catch(e){}});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{try{hcxMount()}catch(e){}});else try{hcxMount()}catch(e){}
const v14acts=(a,b)=>{
 if(a==='hcxver'){const x=$('.hcxbox');if(x){x.scrollIntoView({behavior:'smooth',block:'center'});const s=$('#hcxlv');if(s)setTimeout(()=>s.focus({preventScroll:true}),400)}return true}
 if(a==='hcxgo'){S.cx={lv:$('#hcxlv').value,d:+$('#hcxd').value,f:$('#hcxf').value,s:(S.cx&&S.cx.s)||1};S.cxon=1;save();if(typeof lpGo==='function'&&typeof LEP!=='undefined'&&LEP)lpGo('clase');else location.hash='clase';setTimeout(()=>{try{renderActiv();const s=$('#cxsec');if(s){s.scrollIntoView({block:'start'});window.scrollBy(0,-80)}const n=$('#cxout .cxsum');if(n){n.tabIndex=-1;n.focus({preventScroll:true})}}catch(e){}},150);return true}
 if(a==='acs'){S.acs=b.dataset.s;S.acm=48;save();renderActiv();refo('#acsk [data-s="'+S.acs+'"]');return true}
 if(a==='acl'){S.acl=b.dataset.l;S.acm=48;save();renderActiv();refo('#aclv [data-l="'+S.acl+'"]');return true}
 if(a==='acmore'){S.acm=(S.acm||48)+48;renderActiv();return true}
 if(a==='cxgo'){S.cx={lv:$('#cxlv').value,d:+$('#cxd').value,f:$('#cxf').value,s:(S.cx&&S.cx.s)||1};S.cxon=1;save();renderActiv();refo('#cxout [data-act=cxnew]');return true}
 if(a==='cxnew'){S.cx.s=(S.cx.s||1)+1;save();$('#cxout').innerHTML=cxHTML(S.cx.lv,S.cx.d,S.cx.f,S.cx.s);refo('#cxout [data-act=cxnew]');return true}
 if(a==='cxpr'){PZ={html:cxPaper()};drawPZ();return true}
 return false};
