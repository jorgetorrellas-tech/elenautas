/* ELEnautas · Lecturas: unidades, estantería, itinerarios, autores y medios */
const renderUnit=id=>{
 const u=UM[id],i=U.indexOf(u),pv=U[i-1],nx=U[i+1],f=FM[u.fic],L=LV[u.lv],A=AU[u.au],m=MM[u.mis],v=VID[u.id];
 CUR=u;AD=false;
 const box=$('#unit');box.style.setProperty('--lc',L.c);box.style.setProperty('--hc',L.hc);box.style.setProperty('--ht',L.ht);
 box.innerHTML=`<div class="uhead"><div class="wrap"><div>
<p class="crumbs"><a href="#inicio">Inicio</a> › <a href="#n-${u.lv.toLowerCase()}">Itinerario ${u.lv}</a> › ${u.spine}</p>
<h1 tabindex="-1">${u.obra}</h1><p class="by"><b>${u.autor}</b> · ${A.lugar}</p>
<p class="chips"><span class="chip">${u.lv} · ${L.n}</span><span class="chip">${u.gen}</span><span class="chip">${u.pais}</span><span class="chip">${u.anio}</span></p>
<p class="prog" id="uprog">${progText(u)}</p></div>${por(A)}</div></div>
<div class="wrap band ugrid">
<div class="umain">
<section class="card pre"><h2 class="h3">Antes de leer</h2><ul>${u.pre.map(p=>'<li>'+p+'</li>').join('')}</ul></section>
<section class="card"><h2 class="h3">El autor y su época</h2><div class="auth">${por(A)}<div><p><b>${A.n}</b> · ${MV[A.mc].n}${A.mn?' · '+A.mn:''}</p><p>${A.bio}</p><p><b>Su época.</b> ${A.ep}</p><p class="dato"><b>¿Sabías que...?</b> ${A.dato}</p><p class="mini" style="margin:0">Obras clave: ${A.obras.join(' · ')}. <a href="#autores">Ver la línea del tiempo</a></p></div></div></section>
<section class="reader" aria-labelledby="rd-h"><div class="rh"><h2 id="rd-h" class="h3">${u.frag}</h2>${u.ad?'<div class="seg" role="group" aria-label="Versión del texto"><button type="button" class="tb" data-act="ver" data-v="0" aria-pressed="true">Original</button><button type="button" class="tb" data-act="ver" data-v="1" aria-pressed="false">Versión adaptada B1</button></div>':''}</div>
${ttsBar()}
${u.guia?'<p class="guiab">Guía de lectura: esta obra está protegida por derechos de autor. ELEnautas no reproduce el texto; te acompaña para leerlo en tu edición.</p>':''}<div class="page" id="page">${body(u.tx,u.verse)}</div>
<p class="defbar" aria-live="polite">Toca una palabra resaltada para ver qué significa.</p></section>
${v?'<section><h2>Mira y escucha</h2>'+vidHTML(v,LVHEX[u.lv])+'</section>':''}
<section class="gbox"><p class="kick">La gramática del texto</p><h2 class="h3">${u.gt}</h2><div class="pic2">${pic(f.a)}${pic(f.b)}</div><p>${u.gx}</p><a class="more" href="#g-${f.id}">Ficha completa: ${f.t}</a></section>
<section><h2>Practica con cinco actividades</h2>${u.ej.map((e,n)=>exHTML(u.id+'-'+n,e,n+1,{u:u.id})).join('')}</section>
<section class="card voice"><h2 class="h3">Tu voz</h2><p>${u.task}</p><label class="mini" for="w-${u.id}">Tu texto (se guarda en este dispositivo y, si has entrado, en tu cuenta)</label><textarea id="w-${u.id}">${esc(S.w[u.id]||'')}</textarea><div class="row"><button type="button" class="btn" data-act="w-save">Guardar en mi cuaderno</button><button type="button" class="btn ghost" data-act="w-copy">Copiar</button><a class="btn ghost" href="#taller">Ir al mural</a></div></section>
${m?'<section class="mcall"><div><p class="mini" style="color:#e8f6ec;margin:0">Misión fuera del aula · +'+m.p+' puntos</p><h2 class="h3">'+m.t+'</h2><p>'+m.d+'</p></div><a class="btn" href="#m-'+m.id+'">'+(S.mis[m.id]?'Misión cumplida':'Aceptar la misión')+'</a></section>':''}
</div>
<aside class="uside">
<section class="card"><h2 class="h3">La obra</h2><p>${u.ctx}</p><p class="mini"><b>PCIC:</b> ${u.pcic}<br><b>MCER, Volumen complementario:</b> ${u.mcer}</p></section>
<section class="card cando"><h2 class="h3">Puedo...</h2>${u.cando.map((c,j)=>'<label><input type="checkbox" data-cd="'+u.id+'-'+j+'"'+(S.cd[u.id+'-'+j]?' checked':'')+'><span>'+c+'</span></label>').join('')}<p class="mini">Marca lo que ya sabes hacer: es tu autoevaluación.</p></section>
<section class="card links"><h2 class="h3">Más allá del texto</h2>${u.links.map(l=>'<a href="'+l.u+'" target="_blank" rel="noopener"><span class="k">'+l.k+'</span>'+l.t+'</a>').join('')}</section>
</aside></div>
<nav class="wrap pn" aria-label="Otras lecturas">${pv?'<a href="#u-'+pv.id+'">‹ '+pv.spine+'</a>':'<span></span>'}${nx?'<a href="#u-'+nx.id+'">'+nx.spine+' ›</a>':'<a href="#pasaporte">Mi pasaporte ›</a>'}</nav>`;
 loadV();
};

const H=U.map((u,i)=>[88,76,92,96,82,90,100,84,94,98,80,90,100][i%13]),W=U.map((u,i)=>[62,54,66,74,54,70,74,52,70,66,58,64,68][i%13]);
const renderShelf=()=>{
 $('#shelf').innerHTML=LVS.map(l=>'<div class="grp" role="group" aria-label="Nivel '+l+'"><div class="books">'+U.filter(u=>u.lv===l).map(u=>{const i=U.indexOf(u);return '<a class="spine'+(l==='B1'||l==='B2'?' dk':'')+(S.units[u.id]?' got':'')+'" href="#u-'+u.id+'" style="--c:'+LV[l].c+';--h:'+H[i]+'%;--w:'+W[i]+'px" aria-label="'+u.obra+', de '+u.autor+'. Nivel '+l+(S.units[u.id]?'. Sello conseguido':'')+'"><span class="st">'+u.spine+'</span><span class="sa">'+u.short+'</span></a>'}).join('')+'</div><p class="glab"><b>'+l+'</b>'+LV[l].n+'</p></div>').join('');
};
const renderLv=()=>{
 $('#lvcards').innerHTML=LVS.map(l=>{const L=LV[l];return '<article class="lvc" style="--lc:'+L.c+'"><p class="lvk">'+l+'</p><h3>'+L.n+'</h3><p class="mini" style="margin:0 0 6px">PCIC, '+L.f+' (orientativo)</p><p style="margin:0">'+L.d+'</p><ul>'+U.filter(u=>u.lv===l).map(u=>'<li><a href="#u-'+u.id+'">'+u.obra+'</a><span class="mini">'+u.autor+' · '+u.pais+'</span></li>').join('')+'</ul></article>'}).join('');
};
const renderItins=()=>{
 $('#itins').innerHTML=LVS.map(l=>{const L=LV[l];return '<section class="lvsec" id="n-'+l.toLowerCase()+'" style="--lc:'+L.c+';--lb:'+L.lb+'"><div class="wrap"><div class="lvhead"><p class="lvk">'+l+'</p><div><h2>'+L.n+'</h2><p>'+L.d+'</p><p class="mini">Referentes culturales del PCIC: '+L.f+'.</p></div></div><div class="ucards">'+U.filter(u=>u.lv===l).map(u=>'<a class="ucard" href="#u-'+u.id+'">'+por(AU[u.au])+'<span class="ug">'+u.gen+' · '+u.pais+', '+u.anio+'</span><b class="ut">'+u.obra+'</b><span>'+u.autor+'</span><span class="uf">'+u.foco+'</span><span class="us">'+(S.units[u.id]?'Sello conseguido':'5 actividades · sello pendiente')+'</span></a>').join('')+'</div></div></section>'}).join('');
};
const Y0=1440,Y1=2025,pc=y=>((y-Y0)/(Y1-Y0)*100).toFixed(2)+'%';
const renderAutores=()=>{
 const order=Object.keys(AU).filter(k=>U.some(u=>u.au===k)).sort((a,b)=>AU[a].a-AU[b].a);
 const unitOf=k=>U.filter(u=>u.au===k);
 $('#tlleg').innerHTML=Object.keys(MV).map(k=>'<span style="--c:'+MV[k].c+'">'+MV[k].n+'</span>').join('');
 const bands=Object.keys(MV).map(k=>'<i style="--c:'+MV[k].c+';left:'+pc(MV[k].r[0])+';width:calc('+pc(MV[k].r[1])+' - '+pc(MV[k].r[0])+')" title="'+MV[k].n+'"></i>').join('');
 let rows='<div class="tlbands" style="grid-row:1 / span '+(order.length+1)+'" aria-hidden="true">'+bands+'</div>';
 order.forEach((k,i)=>{const A=AU[k],us=unitOf(k),c=MV[A.mc].c,r=i+1;
  rows+='<a class="tln" style="grid-row:'+r+'" href="#u-'+us[0].id+'"><b>'+A.n.replace('Autor anónimo del Lazarillo','Lazarillo (anónimo)')+'</b><span>'+(A.a===A.b?A.a:(A.ap?'h. ':'')+A.a+'–'+A.b)+'</span></a>';
  rows+='<div class="tlt" style="grid-row:'+r+';--c:'+c+'" role="img" aria-label="'+A.n+': '+A.a+(A.a===A.b?'':' a '+A.b)+'">'+(A.a===A.b?'':'<span class="life" style="left:'+pc(A.a)+';width:calc('+pc(A.b)+' - '+pc(A.a)+')"></span>')+us.map(u=>'<span class="work" style="left:'+pc(u.y)+'"></span>').join('')+'</div>'});
 rows+='<div class="tlax" style="grid-row:'+(order.length+1)+'">'+[1500,1600,1700,1800,1900,2000].map(y=>'<span style="left:'+pc(y)+'">'+y+'</span>').join('')+'</div>';
 $('#tl').innerHTML=rows;
 $('#events').innerHTML=['1492 · Gramática de Nebrija y llegada de Colón a América','1571 · Batalla de Lepanto','1605 · Primera parte del Quijote','1810-1825 · Independencias de la América hispana','1898 · Fin del imperio colonial español','1936-1939 · Guerra Civil española','1609 · Arte nuevo de hacer comedias, de Lope','1945 · Premio Nobel para Gabriela Mistral','1967 · Cien años de soledad'].map(t=>'<span class="chip">'+t+'</span>').join('');
 $('#agrid').innerHTML=order.map(k=>{const A=AU[k],c=MV[A.mc].c,us=unitOf(k);return '<article class="acard" style="--c:'+c+'"><div class="ah">'+por(A)+'<div><h3>'+A.n+'</h3><p class="mini" style="margin:0">'+A.lugar+'</p><p class="mini" style="margin:0"><b>'+MV[A.mc].n+(A.mn?' · '+A.mn:'')+'</b></p></div></div><p>'+A.bio+'</p><p><b>Su época.</b> '+A.ep+'</p><p class="dato"><b>¿Sabías que...?</b> '+A.dato+'</p><p class="mini">Obras clave: '+A.obras.join(' · ')+'</p><p style="margin:0">Leer en ELEnautas: '+us.map(u=>'<a href="#u-'+u.id+'">'+u.obra+' ('+u.lv+')</a>').join(' · ')+'</p></article>'}).join('');
};
const renderFichas=()=>{
 $('#gidx').innerHTML=F.map(f=>'<a class="chip" href="#g-'+f.id+'">'+f.t.split(':')[0]+'</a>').join('');
 $('#fichas').innerHTML=F.map(f=>'<article class="ficha" id="g-'+f.id+'"><div class="fh"><h2>'+f.t+'</h2><p class="mini" style="margin:0">'+f.ref+'</p></div><p class="idea">'+f.idea+'</p><div class="igbig">'+igSVG(IGALL()['fl-'+f.id])+'</div>'+igBtns('fl-'+f.id)+'<div class="fcols"><div><h3>En los textos</h3><ul class="quotes">'+f.ej.map(x=>'<li>'+x+'</li>').join('')+'</ul><p class="clave"><b>La pregunta clave:</b> '+f.clave+'</p><p class="mini">Lecturas: '+f.un.map(id=>'<a href="#u-'+id+'">'+UM[id].obra+'</a>').join(' · ')+'</p></div><div>'+exHTML('f-'+f.id,{t:'choice',tit:'Prueba rápida',hint:f.hint,items:f.test},0,{f:f.id})+'</div></div></article>').join('');
};
const renderMedia=()=>{
 $('#vnote').textContent=EMBED?'Toca «Reproducir aquí» para ver cada vídeo sin salir de la página.':'Los vídeos se abren en YouTube, en una pestaña nueva.';
 $('#vgrid').innerHTML=U.filter(u=>VID[u.id]).map(u=>'<div>'+vidHTML(VID[u.id],LVHEX[u.lv])+'<p class="vlink">Lectura: <a href="#u-'+u.id+'">'+u.obra+'</a> · '+u.lv+'</p></div>').join('')+VEXTRA.map(v=>'<div>'+vidHTML(v,'#1f3fae')+'<p class="vlink">Lectura: <a href="#u-'+v.un+'">'+UM[v.un].obra+'</a></p></div>').join('');
 $('#media').innerHTML=MED.map(g=>'<section class="mg"><h2>'+g.g+'</h2><div class="mcards">'+g.it.map(m=>'<article class="mc"><span class="k">'+m.k+'</span><h3><a href="'+m.u+'" target="_blank" rel="noopener">'+m.t+'</a></h3><p>'+m.d+'</p>'+(m.un?'<p class="mini">Lectura: <a href="#u-'+m.un+'">'+UM[m.un].obra+'</a></p>':'')+'</article>').join('')+'</div></section>').join('');
};
const renderTable=()=>{
 $('#ctab').innerHTML='<thead><tr><th>Lectura</th><th>Nivel</th><th>Foco gramatical</th><th>PCIC</th><th>MCER</th><th>Misión</th></tr></thead><tbody>'+U.map(u=>'<tr><td data-l="Lectura"><a href="#u-'+u.id+'">'+u.obra+'</a><br><span class="mini">'+u.autor+' · '+u.pais+'</span></td><td data-l="Nivel">'+u.lv+'</td><td data-l="Foco">'+u.foco+'</td><td data-l="PCIC">'+u.pcic+'</td><td data-l="MCER">'+u.mcer+'</td><td data-l="Misión">'+MM[u.mis].t+'</td></tr>').join('')+'</tbody>';
};
