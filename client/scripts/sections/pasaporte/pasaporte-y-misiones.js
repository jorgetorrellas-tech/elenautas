/* ELEnautas · Portada diaria, misiones, bingo, mural, pasaporte e insignias */
const dayIdx=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const reto=()=>MIS[dayIdx()%MIS.length];
const renderHome=()=>{updPts();renderAz()};
const xpHTML=()=>{const r=rank(S.pts);return '<h2>'+r.n+'</h2><p style="margin:0">'+S.pts+' puntos · '+streak()+(streak()===1?' día seguido':' días seguidos')+' · '+Object.keys(S.mis).length+' de '+MIS.length+' misiones</p><div class="xpbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+r.prog+'" aria-label="Progreso hacia el siguiente rango"><span style="width:'+r.prog+'%"></span></div><p class="mini" style="margin:0;color:#4b5172">'+(r.next?'Te faltan '+r.need+' puntos para ser '+r.next+'.':'Has alcanzado el rango más alto.')+'</p><div class="ranks">'+RANKS.map((x,i)=>'<span class="'+(i===r.i?'on':'')+'">'+x[1]+' · '+x[0]+'</span>').join('')+'</div>'};
const misHTML=m=>{const d=S.mis[m.id];const us=U.filter(u=>u.mis===m.id);return '<article class="mis'+(d?' done':'')+'" id="m-'+m.id+'" style="--c:'+CAT[m.cat].c+'"><p style="margin:0"><span class="pp">+'+m.p+' puntos</span></p><h3>'+m.t+'</h3><p>'+m.d+'</p>'+(us.length?'<p class="mini">Relacionada con: '+us.map(u=>'<a href="#u-'+u.id+'">'+u.obra+'</a>').join(' · ')+'</p>':'')+(d?'<p class="ok">Misión cumplida el '+esc(d.d)+'</p>'+(d.note?'<p class="mini">'+esc(d.note)+'</p>':'')+'<div class="row"><button type="button" class="btn ghost" data-act="mis-undo" data-m="'+m.id+'">Deshacer</button></div>':'<label class="mini" for="mn-'+m.id+'">Tu prueba: una nota breve (opcional)</label><textarea id="mn-'+m.id+'" maxlength="400"></textarea><label class="mini" for="mf-'+m.id+'">Foto (opcional; solo se muestra aquí, no se guarda)</label><input type="file" accept="image/*" id="mf-'+m.id+'" data-m="'+m.id+'"><div class="mprev"></div><div class="row"><button type="button" class="btn" data-act="mis-done" data-m="'+m.id+'">¡Misión cumplida!</button></div>')+'</article>'};
const renderMisiones=()=>{
 $('#xpbox').innerHTML=xpHTML();const r=reto();$('#mReto').innerHTML='<a href="#m-'+r.id+'" style="color:#fff">'+r.t+'</a> (+'+r.p+' puntos)';
 $('#mcats').innerHTML=Object.keys(CAT).map(c=>'<section class="mcat"><div class="wrap"><h2 style="--c:'+CAT[c].c+'">'+CAT[c].n+'</h2><div class="mgrid">'+MIS.filter(m=>m.cat===c).map(misHTML).join('')+'</div></div></section>').join('');
 $('#stops').innerHTML=STOPS.map(s=>'<li class="'+(S.route[s.id]?'on':'')+'"><input type="checkbox" id="st-'+s.id+'" data-st="'+s.id+'"'+(S.route[s.id]?' checked':'')+'><label for="st-'+s.id+'"><b>'+s.t+'</b><br>'+s.d+'</label></li>').join('');
 $('#myroute').innerHTML=S.myroute.map((v,i)=>'<label class="mini" for="mr-'+i+'">Parada '+(i+1)+'</label><input id="mr-'+i+'" value="'+esc(v)+'" placeholder="Lugar y relación con la literatura" maxlength="120">').join('');
 renderBingo();renderReto();
};
const lines=()=>{const L=[];for(let i=0;i<4;i++){L.push([0,1,2,3].map(j=>i*4+j));L.push([0,1,2,3].map(j=>j*4+i))}L.push([0,5,10,15]);L.push([3,6,9,12]);return L.filter(l=>l.every(x=>S.bingo[x])).length};
const renderBingo=()=>{$('#bingo').innerHTML=BINGO.map((t,i)=>'<button type="button" data-act="bg" data-b="'+i+'" aria-pressed="'+(S.bingo[i]?'true':'false')+'">'+t+'</button>').join('')};
const renderReto=()=>{const sel=$('#retoSel');if(!sel.options.length)sel.innerHTML=MIS.map(m=>'<option value="'+m.id+'">'+m.t+'</option>').join('');const m=MM[sel.value]||MIS[0];const txt='Te reto a la misión «'+m.t+'» de ELEnautas: '+m.d+' ¿Aceptas? #ELEnautas';$('#retoTxt').textContent=txt;$('#retoWa').href='https://wa.me/?text='+encodeURIComponent(txt)};
const renderMural=()=>{
 const m=$('#murl');
 if(!S.mural.length){m.innerHTML='<p class="empty">El mural está vacío en este dispositivo. Escribe la primera reacción: elige una lectura y usa una de las frases para empezar.</p>';return}
 m.innerHTML=S.mural.slice().reverse().map(p=>{const u=UM[p.u];return '<article class="post" style="--lc:'+(u?LV[u.lv].c:'var(--co)')+'"><p class="mini"><b>'+esc(p.n||'Lector anónimo')+'</b> · '+esc(u?u.obra:'')+' · '+esc(p.d)+'</p><p>'+esc(p.t)+'</p></article>'}).join('');
};
const renderNotes=()=>{
 const n=$('#notes'),us=U.filter(u=>S.w[u.id]);
 n.innerHTML=us.length?us.map(u=>'<details><summary>'+u.obra+'</summary><p class="wtx">'+esc(S.w[u.id])+'</p></details>').join(''):'<p class="mini" style="margin:0">Todavía no has guardado textos. En cada lectura, la sección «Tu voz» te propone una tarea de escritura o de expresión oral.</p>';
};
const lvDone=l=>U.filter(u=>u.lv===l).every(u=>S.units[u.id]);
const catN=c=>MIS.filter(m=>m.cat===c&&S.mis[m.id]).length;
const BAD=[
 {t:'Primeras páginas',d:'Completa tu primera actividad.',ok:()=>Object.keys(S.done).length>0},
 {t:'Sello A2',d:'Termina las lecturas de A2.',ok:()=>lvDone('A2')},
 {t:'Sello B1',d:'Termina las lecturas de B1.',ok:()=>lvDone('B1')},
 {t:'Sello B2',d:'Termina las lecturas de B2.',ok:()=>lvDone('B2')},
 {t:'Sello C1',d:'Termina las lecturas de C1.',ok:()=>lvDone('C1')},
 {t:'Pícaro de Tormes',d:'Consigue el sello del Lazarillo.',ok:()=>!!S.units.lazarillo},
 {t:'Caballero andante',d:'Consigue el sello del Quijote.',ok:()=>!!S.units.quijote},
 {t:'Poeta en ciernes',d:'Guarda tres textos en tu cuaderno.',ok:()=>Object.keys(S.w).length>=3},
 {t:'Gramática con sentido',d:'Supera las cuatro pruebas de las imágenes clave.',ok:()=>F.every(f=>S.fic[f.id])},
 {t:'De A1 a C2',d:'Supera las '+GC.length+' pruebas de gramática cognitiva.',ok:()=>GC.every(g=>S.done['gc-'+g.id])},
 {t:'Oído fino',d:'Gana tres juegos de pares mínimos.',ok:()=>PM.filter(p=>S.done['pm-'+p.id]).length>=3},
 {t:'Explorador urbano',d:'Cumple tres misiones en la ciudad.',ok:()=>catN('ciudad')>=3},
 {t:'Embajador de la lengua',d:'Cumple tres misiones con hispanohablantes.',ok:()=>catN('personas')>=3},
 {t:'Cocina y cultura',d:'Cumple dos misiones en casa.',ok:()=>catN('casa')>=2},
 {t:'Voz en la red',d:'Cumple dos misiones en redes y en clase.',ok:()=>catN('redes')>=2},
 {t:'Paseante del Barrio de las Letras',d:'Completa la ruta de Madrid.',ok:()=>STOPS.every(s=>S.route[s.id])},
 {t:'¡Línea!',d:'Completa una línea del bingo lector.',ok:()=>lines()>0},
 {t:'Cartón lleno',d:'Completa todo el bingo lector.',ok:()=>BINGO.every((x,i)=>S.bingo[i])},
 {t:'Racha de tres días',d:'Suma puntos tres días seguidos.',ok:()=>streak()>=3},
 {t:'Voz en el mural',d:'Publica una reacción en el mural.',ok:()=>S.mural.length>0},
 {t:'Lector de ELEnautas',d:'Consigue todos los sellos.',ok:()=>U.every(u=>S.units[u.id])},
 {t:'Voces de mujer',d:'Consigue los sellos de cinco lecturas escritas por mujeres.',ok:()=>U.filter(u=>AU[u.au].pt&&AU[u.au].pt.g==='f'&&S.units[u.id]).length>=5},
 {t:'En el corral de comedias',d:'Completa las cinco actividades de teatro del Siglo de Oro.',ok:()=>TEA.ej.every((e,i)=>S.done['tea-'+i])},
 {t:'Refranero',d:'Completa las seis actividades del refranero.',ok:()=>REFEJ.every((e,i)=>S.done['ref-'+i])},
 {t:'Butaca de oro',d:'Consigue la butaca de cinco películas.',ok:()=>Object.keys(S.films||{}).length>=5},
 {t:'Embajada cultural',d:'Supera cinco pruebas de cultura general de las presentaciones.',ok:()=>PRES.filter(p=>S.done['pres-'+p[0]]).length>=5},
 {t:'Español profesional',d:'Completa las actividades de los seis ámbitos de EFE.',ok:()=>EFE.every(a=>S.done['efe-'+a.id])},
 {t:'Trotamundos',d:'Explora todos los países del mapa hispanohablante.',ok:()=>PAI.every(p=>(S.pv||{})[p.id])},
 {t:'Melómano',d:'Marca veinte canciones como escuchadas.',ok:()=>Object.keys(S.mh||{}).length>=20}];
const ROS='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" class="r1"/><path d="M32 8l6 14 15-3-8 13 8 13-15-3-6 14-6-14-15 3 8-13-8-13 15 3z" class="r2"/><circle cx="32" cy="32" r="7" class="r3"/></svg>';
const code=()=>{try{return btoa(unescape(encodeURIComponent(JSON.stringify(Object.assign({},S,{mural:S.mural.slice(-20)})))))}catch(e){return ''}};
const dipHTML=()=>{const r=rank(S.pts),got=U.filter(u=>S.units[u.id]).length,nb=BAD.filter(b=>b.ok()).length;const d=new Date();return '<div class="dip"><p style="margin:0;letter-spacing:.02em">ELEnautas certifica que</p><p class="dn">'+esc(S.name||'tu nombre aquí')+'</p><h3>'+r.n+'</h3><p>ha reunido <b>'+S.pts+' puntos</b>, <b>'+got+' sellos de lectura</b>, <b>'+Object.keys(S.mis).length+' misiones fuera del aula</b> y <b>'+nb+' insignias</b> leyendo literaturas hispánicas en español.</p><p class="mini" style="color:#4b5172">'+d.toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})+'</p><p class="mini dipcopy">'+maCopy()+' · '+MARCA.web+'</p></div>'};
const renderPass=()=>{
 const got=U.filter(u=>S.units[u.id]).length,r=rank(S.pts);
 $('#pass').innerHTML='<div class="pstat"><div class="big"><span>'+S.pts+'</span>puntos</div><div class="big"><span>'+r.n+'</span>rango</div><div class="big"><span>'+got+' / '+U.length+'</span>sellos</div><div class="big"><span>'+Object.keys(S.mis).length+'</span>misiones</div><div class="big"><span>'+streak()+'</span>días seguidos</div></div>'
 +'<h2>Progreso por nivel</h2><div class="bars">'+LVS.map(l=>{const us=U.filter(u=>u.lv===l),n=us.filter(u=>S.units[u.id]).length;return '<div class="bar" style="--lc:'+LV[l].c+'"><span>'+l+' · '+LV[l].n+'</span><span class="bt"><span style="width:'+Math.round(n/us.length*100)+'%"></span></span><span class="bn">'+n+' / '+us.length+'</span></div>'}).join('')+'</div>'
 +'<h2>Sellos de lectura</h2><div class="stamps">'+U.map(u=>'<a class="stamp'+(S.units[u.id]?' got':'')+'" href="#u-'+u.id+'" style="--lc:'+LV[u.lv].c+'"><span class="sc">'+u.lv+'</span><b>'+u.spine+'</b><span class="mini">'+(S.units[u.id]?'Conseguido':'Pendiente')+'</span></a>').join('')+'</div>'
 +'<h2>Insignias</h2><div class="badges">'+BAD.map(b=>{const o=b.ok();return '<div class="badge'+(o?' got':'')+'">'+ROS+'<b>'+b.t+'</b><span class="mini">'+(o?'Conseguida':b.d)+'</span></div>'}).join('')+'</div>'
 +'<div class="pcols"><section><h2>Tu diploma</h2><div class="field" style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px"><label for="dipName">Tu nombre para el diploma</label><input id="dipName" value="'+esc(S.name)+'" maxlength="60" style="min-height:44px;padding:6px 12px;border:2px solid var(--line);border-radius:10px;background:var(--card);font-size:1rem"></div><div id="dip">'+dipHTML()+'</div><div class="row"><button type="button" class="btn" data-act="print" title="Imprimir o guardar en PDF">🖨️ Imprimir</button></div><p class="mini">Si la impresión no se abre, haz una captura de pantalla del diploma.</p></section>'
 +'<section><h2>Código de pasaporte</h2><p>Copia este código para llevar tu progreso a otro dispositivo o para enviárselo a tu docente como prueba de tus misiones.</p><textarea class="code" id="codeOut" readonly>'+code()+'</textarea><div class="row"><button type="button" class="btn" data-act="code-copy">Copiar el código</button></div><h3 style="margin-top:20px">Cargar un pasaporte</h3><label class="mini" for="codeIn">Pega aquí un código de pasaporte</label><textarea class="code" id="codeIn"></textarea><div class="row"><button type="button" class="btn ghost" data-act="code-load">Cargar</button><button type="button" class="btn ghost" data-act="reset">Borrar mi progreso</button></div></section></div>';
};
const applyPrefs=()=>{
 const r=document.documentElement;r.style.setProperty('--fs',S.fs);r.dataset.hc=S.hc?'1':'0';r.dataset.easy=S.easy?'1':'0';
 $('#hc').setAttribute('aria-pressed',S.hc?'true':'false');$('#easy').setAttribute('aria-pressed',S.easy?'true':'false');
};
const copy=t=>{
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>toast('Copiado'),()=>toast('Selecciona el texto y cópialo con Ctrl+C'))}
 else toast('Selecciona el texto y cópialo con Ctrl+C');
};

const lvChips=(cur,act,withAll)=>(withAll?['Todos']:[]).concat(GLS).map(l=>'<button type="button" data-act="'+act+'" data-l="'+l+'" style="--c:'+(GL[l]?GL[l].c:'#1f3fae')+'" aria-pressed="'+(cur===l?'true':'false')+'">'+l+'</button>').join('');
const langBtns=(cur,act)=>CL.map(l=>'<button type="button" data-act="'+act+'" data-lg="'+l.id+'" aria-pressed="'+(cur===l.id?'true':'false')+'"><b>'+l.n+'</b><span lang="'+l.lang+'"'+(RTL.includes(l.id)?' dir="rtl"':'')+'>'+l.nat+'</span></button>').join('');
