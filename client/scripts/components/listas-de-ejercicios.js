/* ELEnautas · Listas de ejercicios y enlaces a vídeos */
/* ===== Enlaces a vídeos para lengua, teatro del siglo XX, Guinea Ecuatorial, folclóricas, literatura actual, música y variedades ===== */
const ytl=(q,t)=>'<a class="btn ghost ytb" href="'+yt(q)+'" target="_blank" rel="noopener">'+(t||'Buscar en YouTube')+'<span class="sr"> (se abre en una pestaña nueva)</span></a>';
const exList=(pre,arr)=>arr.map((e,n)=>exHTML(pre+'-'+n,e,n+1,{})).join('');
