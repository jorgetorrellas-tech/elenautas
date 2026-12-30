/* ELEnautas · Música: canciones y cantantes */
/* Música */
const renderSongs=()=>{const lv=S.msl||'A1',H=S.mh||{};
 const tot=MUSL.reduce((n,l)=>n+MUS[l].length,0),heard=Object.keys(H).length;
 $('#msl').innerHTML=MUSL.map(x=>'<button type="button" data-act="msl" data-l="'+x+'" style="--c:'+GL[x].c+'" aria-pressed="'+(x===lv?'true':'false')+'">'+x+'</button>').join('');
 $('#mprog').textContent='Has escuchado '+heard+' de '+tot+' canciones.';
 $('#mlist').innerHTML=MUS[lv].map((m,i)=>{const k=lv+'-'+i,on=!!H[k];return '<article class="msong'+(on?' on':'')+'" style="--c:'+GL[lv].c+'"><p class="msy">'+m[2]+' · '+m[3]+'</p><h3>'+m[0]+'</h3><p class="msa">'+m[1]+'</p><p class="msf"><b>Lengua:</b> '+m[4]+'</p><p class="msx"><b>Actividad:</b> '+m[5]+'</p><div class="row">'+'<a class="btn" href="#can-'+k+'">Ficha</a>'+ytl(m[0]+' '+m[1].split(' · ')[0],'▶ Escuchar')+'<button type="button" class="btn ghost" data-act="mh" data-k="'+k+'" aria-pressed="'+(on?'true':'false')+'">'+(on?'✓ Escuchada':'Marcar como escuchada')+'</button></div></article>'}).join('');
};
const renderCant=()=>{const r=S.cr||'todas';
 $('#crg').innerHTML=['todas'].concat(Object.keys(CANTR)).map(x=>'<button type="button" data-act="cr" data-r="'+x+'" style="--c:#e4002b" aria-pressed="'+(x===r?'true':'false')+'">'+(x==='todas'?'Todas las regiones':CANTR[x])+'</button>').join('');
 const C=CANT.filter(c=>r==='todas'||c[3]===r);
 $('#cnum').textContent=C.length+(C.length===1?' artista':' artistas');
 $('#clist').innerHTML=C.map(c=>'<article class="cant" style="--c:'+c[6]+'">'+por({pt:c[7]},'cpt')+'<div><p class="msy">'+c[2]+(c[1]?' · '+c[1]:'')+'</p><h3>'+c[0]+'</h3><p>'+c[4]+'</p><p class="mini"><b>Para escuchar:</b> '+c[5]+'</p>'+'<div class="row"><a class="btn" href="#art-'+CANT.indexOf(c)+'">Ficha</a>'+ytl(c[0]+' '+c[5].split(' · ')[0],'▶ Escuchar')+'</div></div></article>').join('');
};
const renderMusica=()=>{renderSongs();renderCant();$('#musej').innerHTML=exList('mus',MUSEJ)};
