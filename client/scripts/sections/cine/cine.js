/* ELEnautas · Cine en español: fichas y vista */
/* Cine */
const LVH6={A1:'#0f9a55',A2:'#0f9a55',B1:'#e09a00',B2:'#ff7a00',C1:'#9b3fd1'};
const filmCard=f=>'<a class="fcard3" href="#f-'+f.id+'" style="--c:'+LVH6[f.lv]+'"><span class="fstrip" aria-hidden="true"></span>'+por({pt:f.pt},'fpor')+'<span class="ftop"><span class="lvb">'+f.lv+'</span>'+((S.films||{})[f.id]?'<span class="fok">Butaca conseguida</span>':'')+'</span><b class="ft">'+f.t+'</b><span class="fy">'+f.y+' · '+f.pais+'</span><span class="fd">'+f.dir+'</span><span class="fg">'+f.gen+'</span></a>';
const renderCine=()=>{const l=S.cnl||'Todos';const L=FILMS.filter(f=>l==='Todos'||f.lv===l);
 $('#cinelv').innerHTML=['Todos','A2','B1','B2','C1'].map(x=>'<button type="button" data-act="cnl" data-l="'+x+'" style="--c:'+(LVH6[x]||'#2a2340')+'" aria-pressed="'+(x===l?'true':'false')+'">'+(x==='Todos'?'Todas':x)+'</button>').join('');
 $('#fgrid').innerHTML=L.map(filmCard).join('');
 $('#cep').innerHTML=CEP.map((e,i)=>'<article class="cepc" style="--c:'+e[3]+'"><p class="cepy">'+e[0]+'</p><h3>'+e[1]+'</h3><p>'+e[2]+'</p><p class="cepf">'+FILMS.filter(f=>f.ep===i).sort((a,b)=>a.y-b.y).map(f=>'<a href="#f-'+f.id+'">'+f.t+' ('+f.y+')</a>').join('')+'</p></article>').join('');
 const nb=Object.keys(S.films||{}).length;$('#cineprog').textContent=nb?'Tienes '+nb+(nb===1?' butaca conseguida':' butacas conseguidas')+' de '+FILMS.length+'.':'Completa las actividades de una película para conseguir su butaca: +30 puntos.';
};
const renderFilm=id=>{const f=FM2[id];if(!f)return;TIT.pelicula=f.t;const i=FILMS.indexOf(f),pv=FILMS[i-1],nx=FILMS[i+1];
 $('#film').innerHTML='<header class="fhead" style="--c:'+LVH6[f.lv]+'"><div class="wrap"><p class="crumbs"><a href="#cine">Cine en español</a> › '+f.t+'</p><div class="fhg"><div><p class="clap" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></p><p class="fgen">'+f.gen+'</p><h1 tabindex="-1">'+f.t+'</h1><p class="fmeta"><span class="lvb">'+f.lv+'</span><span>'+f.y+'</span><span>'+f.pais+'</span><span>Dirección: '+f.dir+'</span></p></div>'+por({pt:f.pt},'fbig')+'</div></div></header>'
 +'<section class="wrap band"><div class="fcols"><div><h2>Sinopsis</h2><p class="flead">'+f.sin+'</p><h2>Contexto</h2><p>'+f.ctx+'</p><h3>Claves para entenderla</h3><p class="fkeys">'+f.claves.map(x=>'<span>'+x+'</span>').join('')+'</p>'+(f.lit?'<div class="card flit"><h3>Cine y literatura</h3><p>'+f.lit+'</p></div>':'')+'</div>'
 +'<aside class="card fdir"><p class="mini">Dirección</p><h3>'+f.dir+'</h3><p>'+f.bio+'</p><a class="btn" href="'+yt(f.q)+'" target="_blank" rel="noopener">Buscar el tráiler en YouTube</a><p class="mini" style="margin-top:10px">Para verla entera, consulta las plataformas legales de tu país, la biblioteca de tu centro o la filmoteca de tu ciudad.</p></aside></div></section>'
 +'<section class="band" style="background:var(--y)"><div class="wrap fsteps"><div class="card"><h2 class="h3">Antes de ver</h2><ol>'+f.antes.map(x=>'<li>'+x+'</li>').join('')+'</ol></div><div class="card"><h2 class="h3">Mientras ves</h2><ol>'+f.mientras.map(x=>'<li>'+x+'</li>').join('')+'</ol></div><div class="card"><h2 class="h3">Lengua en pantalla</h2><p>'+f.lengua+'</p></div></div></section>'
 +'<section class="wrap band"><h2>Actividades</h2>'+f.ej.map((e,n)=>exHTML('cine-'+f.id+'-'+n,e,n+1,{c:f.id})).join('')
 +'<div class="card ftask"><h2 class="h3">Tu tarea después de ver la película</h2><p>'+f.tarea+'</p><p class="mini">Comparte tu texto en el <a href="#taller">taller de lectores</a> o en el muro de tu clase.</p></div></section>'
 +filmLvHTML(f)+'<nav class="wrap pn" aria-label="Otras películas">'+(pv?'<a href="#f-'+pv.id+'">‹ '+pv.t+'</a>':'<a href="#cine">‹ Todas las películas</a>')+(nx?'<a href="#f-'+nx.id+'">'+nx.t+' ›</a>':'<a href="#cine">Todas las películas ›</a>')+'</nav>';
 loadV();
};

const closeMore=()=>$$('.more').forEach(m=>{m.classList.remove('open');const b=$('.moreb',m);if(b)b.setAttribute('aria-expanded','false')});
const goSlide=d=>{if(!PV)return;const n=PV.p[4].length,ni=Math.max(0,Math.min(n,PV.i+d));if(ni===PV.i)return;const fs=document.fullscreenElement;
 if(fs&&fs.id==='slide'&&ni<n){PV.i=ni;const sl=PV.p[4][ni];$('h2',fs).innerHTML=sl[0];$('.stx',fs).innerHTML=sl[1];$('.sfoot span:last-child',fs).textContent=(ni+1)+' / '+n;return}
 if(fs){try{document.exitFullscreen()}catch(e){}}
 PV.i=ni;renderAux();const sl=$('#slide');if(sl)sl.focus({preventScroll:true});else{const q=$('.pquiz');if(q)q.scrollIntoView({block:'start'})}};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&PV&&$('#slide'))renderAux()});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'){if(PZ){closePZ();return}closeMore();return}
 const av=$('.view[data-view="auxiliares"]');if(!PV||!av||av.hidden)return;
 const t=ev.target;if(t.matches&&t.matches('input,textarea,select'))return;
 if(ev.key==='ArrowRight'||ev.key==='PageDown'){ev.preventDefault();goSlide(1)}else if(ev.key==='ArrowLeft'||ev.key==='PageUp'){ev.preventDefault();goSlide(-1)}});
