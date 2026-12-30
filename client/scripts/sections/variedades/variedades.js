/* ELEnautas · Variedades del español: vistas */
/* Variedades */
const renderVarT=()=>{const q=(S.vq||'').trim(),f=fold(q);
 const rows=VAR.filter(r=>!q||r.some(c=>fold(c).includes(f)));
 $('#vcount').textContent=rows.length+' de '+VAR.length+' conceptos';
 $('#vtab').innerHTML='<table class="vtab"><caption class="sr">Diferencias léxicas entre las variedades del español</caption><thead><tr><th scope="col">Concepto</th>'+VARZ.map(z=>'<th scope="col" style="--c:'+z[2]+'">'+z[1]+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr><th scope="row"><span aria-hidden="true">'+r[1]+'</span> '+r[0]+'</th>'+r.slice(2).map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+(rows.length?'':'<p class="empty">No hay resultados para esa búsqueda.</p>');
};
const renderVar=()=>{
 $('#varz').innerHTML=VARZ.map(z=>'<article class="varz" style="--c:'+z[2]+'"><h3>'+z[1]+'</h3><p>'+VARD[z[0]]+'</p></article>').join('');
 renderVarT();
 $('#varf').innerHTML=VARF.map((v,i)=>'<article class="varf" style="--c:'+VARZ[i%7][2]+'"><h3>'+v[0]+'<button type="button" class="sayb" data-act="sayw" data-w="'+esc(v[0])+'" aria-label="Escuchar: '+esc(v[0])+'">▶</button></h3><p>'+v[1]+'</p><p>'+v[2]+'</p><p class="mini">'+v[3]+'</p></article>').join('');
 $('#varej').innerHTML=exList('var',VAREJ);
};

LECT.sort((a,b)=>a.n.localeCompare(b.n,'es'));
ACT.sort((a,b)=>parseInt(a[1])-parseInt(b[1]));
const vowSay=t=>{const g=t.closest&&t.closest('g.vow');if(g){speak(g.dataset.w);return true}return false};
document.addEventListener('click',ev=>{vowSay(ev.target)});
document.addEventListener('keydown',ev=>{if((ev.key==='Enter'||ev.key===' ')&&ev.target.matches&&ev.target.matches('g.vow')){ev.preventDefault();vowSay(ev.target)}});
const refo=sel=>{const n=$(sel);if(n)n.focus()};
