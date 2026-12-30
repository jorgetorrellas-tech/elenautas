/* ELEnautas · Galería de infografías */
/* ---------- Galería de infografías ---------- */
const renderIg=()=>{const o=$('#igout');if(!o)return;const A=IGALL(),gr=S.igg||'Clases',lv=S.igl||'Todos',q=fold(($('#igq')||{}).value||''),pg=+(S.igp||0);
 const K=Object.keys(A).filter(k=>(gr==='Todas'||A[k].grp===gr)&&(lv==='Todos'||String(A[k].lv).includes(lv))&&(!q||fold(A[k].t+' '+A[k].sub).includes(q)));const per=12,np=Math.max(1,Math.ceil(K.length/per)),p=Math.min(pg,np-1);
 $('#iggr').innerHTML=['Clases','EFE','Gramática','Contrastiva','Lenguas en contacto','Literatura','Auxiliares','Todas'].map(g=>'<button type="button" data-act="igg" data-g="'+g+'" aria-pressed="'+(g===gr)+'" style="--c:#5b3cc4">'+g+' <small>'+(g==='Todas'?Object.keys(A).length:Object.keys(A).filter(k=>A[k].grp===g).length)+'</small></button>').join('');
 $('#iglv').innerHTML=['Todos'].concat(GLS).map(l=>'<button type="button" data-act="igl" data-l="'+l+'" aria-pressed="'+(l===lv)+'" style="--c:'+(GL[l]?GL[l].c:'#34385a')+'">'+l+'</button>').join('');
 o.innerHTML='<p class="mini">'+K.length+' infografías · página '+(p+1)+' de '+np+'</p><div class="iggrid">'+K.slice(p*per,p*per+per).map(k=>'<article class="igc card"><div class="igthumb">'+igSVG(A[k])+'</div><h3 class="h4"><a href="#ig-'+k+'">'+esc(A[k].t)+'</a></h3><p class="mini">'+esc(A[k].sub)+' · '+esc(A[k].lv||'')+' · <a href="'+A[k].href+'">ir a la sección</a></p>'+igBtns(k)+'</article>').join('')+'</div>'
 +(np>1?'<div class="row igpag">'+(p>0?'<button type="button" class="btn ghost" data-act="igp" data-p="'+(p-1)+'">← Anteriores</button>':'')+(p<np-1?'<button type="button" class="btn ghost" data-act="igp" data-p="'+(p+1)+'">Siguientes →</button>':'')+'</div>':'')};
const v17igg=(a,b)=>{if(a==='igg'){S.igg=b.dataset.g;S.igp=0;save();renderIg();return true}if(a==='igl'){S.igl=b.dataset.l;S.igp=0;save();renderIg();return true}if(a==='igp'){S.igp=+b.dataset.p;save();renderIg();const o=$('#igout');if(o)o.scrollIntoView({block:'start'});return true}return false};
document.addEventListener('input',ev=>{if(ev.target&&ev.target.id==='igq'){clearTimeout(IGQT);IGQT=setTimeout(()=>{S.igp=0;renderIg()},250)}});
document.addEventListener('change',ev=>{if(ev.target&&ev.target.id==='jgsrc')jgPlay()});
let IGQT=0;
