/* ELEnautas · Ofertas de trabajo en la portada */
/* Ofertas de trabajo destacadas fuera de su sección */
const ofOpen=()=>{const D=OF.data||OFSEED;return D.items.map(x=>Object.assign({d:ofDays(x.pl)},x)).filter(x=>x.d===null||x.d>=0)};
const ofHome=()=>{const o=$('#ofhg');if(!o)return;const L=ofOpen(),N=L.length,S0=L.slice().sort((a,b)=>(a.d===null?1e6:a.d)-(b.d===null?1e6:b.d)),pick=[],seen=new Set();
 S0.forEach(x=>{if(pick.length<4&&!seen.has(x.ty)){seen.add(x.ty);pick.push(x)}});S0.forEach(x=>{if(pick.length<4&&!pick.includes(x))pick.push(x)});
 const n=$('#ofhn');if(n)n.textContent=N;const u=$('#ofhu');if(u){const D=OF.data||OFSEED,fe=ar32Fecha(D.actualizado);u.textContent=(fe?'Actualizado el '+fe+'. ':'')+'La lista se renueva cada dos días.'}
 o.innerHTML=pick.map(x=>'<a class="ofh" href="'+esc(x.u)+'" target="_blank" rel="noopener"><span class="oftag">'+esc(OFTY[x.ty]||'Otras')+'</span><b>'+esc(x.t)+'</b><span class="ofhc">'+esc(x.c)+(x.p?' · '+esc(x.p):'')+'</span><span class="ofhd">'+(x.pl?(x.d===0?'Hoy es el último día':(x.d===1?'Queda 1 día':'Quedan '+x.d+' días')+' · hasta el '+ar32Fecha(x.pl,1)):'Consulta el plazo en la oferta')+'</span><span class="sr"> (se abre en una pestaña nueva)</span></a>').join('')};
