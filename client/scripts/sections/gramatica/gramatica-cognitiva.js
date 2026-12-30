/* ELEnautas · Gramática cognitiva: tarjetas y vista */
/* ===== Gramática ampliada: fusión de datos ===== */
GN.forEach(g=>GC.push(g));
GC.forEach(g=>{const D=GD[g.id];if(D){g.d=D.d;g.p=D.p;g.us=D.u;g.lit=D.l}});
GC.sort((a,b)=>GLS.indexOf(a.lv)-GLS.indexOf(b.lv));
const DOMC={n:'#c8102e',p:'#0f7a52',v:'#1f3fae',t:'#c2410c',m:'#8e24aa',r:'#0b7285',o:'#a16207',d:'#be185d'};
const DOMI={n:'Aa',p:'yo',v:'ser',t:'⏳',m:'✶',r:'→',o:'¶',d:'«»'};
const domChips=(cur,act,list)=>['Todos'].concat(list).map(k=>'<button type="button" data-act="'+act+'" data-d="'+k+'" style="--c:'+(DOMC[k]||'#3a2a1a')+'" aria-pressed="'+(cur===k?'true':'false')+'">'+(k==='Todos'?'Todos los ámbitos':CTD[k])+'</button>').join('');

/* ===== Gramática cognitiva ===== */
const gcCard=g=>{const L=GL[g.lv];return '<article class="gcc" id="gc-'+g.id+'" style="--c:'+L.c+';--dc:'+(DOMC[g.d]||L.c)+'">'
 +'<header class="gch"><p class="gtags"><span class="lvb">'+g.lv+' · '+L.n+'</span>'+(g.d?'<span class="dtag">'+CTD[g.d]+'</span>':'')+'</p><h3>'+g.t+'</h3></header>'
 +'<div class="gcb"><div class="gcl"><p class="gidea">'+g.i+'</p>'+gfig(g.id)+(g.p?'<h4>Por qué funciona así</h4><p>'+g.p+'</p>':'')
 +(g.lit?'<blockquote class="lit">'+g.lit+'</blockquote>':'')
 +'<h4>Ejemplos</h4><ul class="gex">'+g.e.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
 +(g.oj?'<p class="ojo"><b>Ojo:</b> '+g.oj+'</p>':'')+(()=>{try{return GIM[g.id]?'<p class="gi28lk"><a href="#gi-'+g.id+'">🔎 Descúbrelo tú: lección inductiva con '+gi28Items(GIM[g.id]).length+' ejercicios</a></p>':''}catch(e){return ''}})()+(g.u&&UM[g.u]?'<p class="mini">Lo encontrarás en ELEnautas: <a href="#u-'+g.u+'">'+UM[g.u].obra+'</a></p>':'')+'</div>'
 +'<div class="gcr">'+(g.us?'<h4>Usos y valores</h4><table class="usos"><tbody>'+g.us.map(x=>'<tr><th scope="row">'+x[0]+'</th><td>'+x[1]+'</td></tr>').join('')+'</tbody></table>':'')
 +exHTML('gc-'+g.id,{t:'choice',tit:'Compruébalo',hint:'relee la explicación y los ejemplos.',items:[g.q]},0,{g:g.id})+'</div></div></article>'};
const renderGC=()=>{
 const raw=$('#gq').value||'',q=fold(raw),lv=S.gl||'A1',dm=S.gd||'Todos';
 $('#glv').innerHTML=lvChips(lv,'gl',true);
 $('#gdm').innerHTML=domChips(dm,'gd',Object.keys(CTD));
 let list=q?GC.filter(g=>fold(g.t+' '+g.i+' '+(g.p||'')+' '+g.e.join(' ')+' '+(g.oj||'')+' '+(g.us||[]).map(x=>x.join(' ')).join(' ')).includes(q)):(lv==='Todos'?GC:GC.filter(g=>g.lv===lv));
 if(!q&&dm!=='Todos')list=list.filter(g=>g.d===dm);
 $('#gcinfo').textContent=q?(list.length+(list.length===1?' resultado':' resultados')+' para «'+raw+'»'):((lv==='Todos'?'De A1 a C2':'Nivel '+lv+' · '+GL[lv].n)+(dm!=='Todos'?' · '+CTD[dm]:'')+': '+list.length+(list.length===1?' explicación':' explicaciones'));
 $('#gindex').innerHTML=list.length>1?'<p class="mini" style="margin:0 0 8px"><b>Índice</b> · toca un tema para ir a su explicación</p><div class="gidxl">'+list.map(g=>'<a href="#gc-'+g.id+'" style="--c:'+GL[g.lv].c+'"><b>'+g.lv+'</b> '+g.t+'</a>').join('')+'</div>':'';
 $('#gcgrid').innerHTML=list.length?list.map(gcCard).join(''):'<p class="empty">No hay resultados. Prueba con otra palabra: subjuntivo, por, se, imperfecto…</p>';
};
