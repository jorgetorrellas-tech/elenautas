/* ELEnautas · Navegación: migas, mapa de secciones, botones flotantes y portada */
/* ===== v13 · Navegación: migas, mapa de secciones, anterior/siguiente, accesos directos y portada ===== */
HUB.aula={n:'Aula',v:[['infantil','ELE escolar e infantil'],['aicle','AICLE / CLIL'],['podcast','Pódcasts'],['dictado','Dictados'],['cuestionarios','Cuestionarios']]};
const HORD=['niv','auto','dele','aula','lit','arte','cine','mus','len','pai','acc','pro','mi'];
const HICO={niv:'🎯',auto:'🧭',dele:'🎓',aula:'🏫',lit:'📚',arte:'🖼️',cine:'🎬',mus:'🎵',len:'🔤',pai:'🌎',acc:'♿',pro:'👩‍🏫',mi:'⭐'};
const HDES={niv:'Todo lo que te corresponde según tu nivel del MCER.',auto:'Plan personal y actividades para aprender por tu cuenta.',dele:'DELE, DELE escolar, SIELE y CCSE con simulacros.',aula:'Infantil, AICLE, pódcasts, dictados y cuestionarios.',lit:'Lecturas por niveles, autores, teatro y refranero.',arte:'Museos del mundo hispano en un mapa.',cine:'Películas con guía didáctica y vídeos.',mus:'Canciones por niveles y artistas.',len:'Gramática, pronunciación, historia y variedades.',pai:'Los países hispanohablantes y sus lugares.',acc:'Recursos para personas ciegas y sordas.',pro:'Tareas, fichas, alfabetización y guías.',mi:'Misiones, taller, pasaporte y sugerencias.'};
const HSEQ=[].concat(...HORD.filter(k=>HUB[k]).map(k=>HUB[k].v.map(x=>({v:x[0],n:x[1],k}))));
const HREL={infantil:['aicle','cuestionarios','alfabetizacion'],aicle:['infantil','tareas','materiales'],podcast:['dictado','fonoteca','musica'],dictado:['podcast','gramatica','pronunciacion'],cuestionarios:['niveles','autoaprendizaje','dele']};
const hName=v=>{const x=HSEQ.find(s=>s.v===v);return x?x.n:(TIT[v]||v)};
const v13nav=v=>{document.body.dataset.v=v;const view=$('.view[data-view="'+v+'"]');if(!view)return;$$('.bcrumb,.snav',view).forEach(n=>n.remove());if(v==='inicio')return;const own=v==='unidad'||v==='pelicula';
 const k=hubOf(v),H=k?HUB[k]:null,cur=v==='unidad'&&CUR?CUR.obra:(TIT[v]||hName(v));
 const cr=document.createElement('div');cr.className='wrap bcrumb';
 cr.innerHTML='<nav aria-label="Estás en"><ol><li><a href="#inicio">Inicio</a></li>'+(H?'<li><a href="#'+H.v[0][0]+'">'+H.n+'</a></li>':'')+(H&&H.n===cur?'':'<li aria-current="page">'+esc(cur)+'</li>')+'</ol></nav><button type="button" class="tb bcsec" data-act="secopen" aria-haspopup="dialog">☰ Todas las secciones</button>';
 if(!own){const fz=$('.fz',view);if(fz)fz.after(cr);else view.prepend(cr)}
 const i=HSEQ.findIndex(s=>s.v===v),pv=i>0?HSEQ[i-1]:null,nx=i>=0&&i<HSEQ.length-1?HSEQ[i+1]:null,up=i<0&&H?{v:H.v[0][0],n:H.v[0][1]}:null;
 const rel=(HREL[v]||(H?H.v.filter(x=>x[0]!==v).slice(0,4).map(x=>x[0]):[])).filter(x=>x!==v);
 const pn=document.createElement('nav');pn.className='wrap snav';pn.setAttribute('aria-label','Seguir navegando');
 pn.innerHTML=(rel.length?'<div class="snrel"><span class="snk">'+(HREL[v]?'También te puede interesar':'Más en '+(H?H.n:'ELEnautas'))+'</span>'+rel.map(r=>'<a href="#'+r+'">'+hName(r)+'</a>').join('')+'</div>':'')
  +'<div class="sngrid">'+(up?'<a class="snprev" href="#'+up.v+'"><span>‹ Volver a</span><b>'+up.n+'</b></a>':pv?'<a class="snprev" href="#'+pv.v+'"><span>‹ Anterior</span><b>'+pv.n+'</b></a>':'<span></span>')
  +'<div class="snmid"><a class="tb" href="#inicio">⌂ Inicio</a><button type="button" class="tb" data-act="secopen" aria-haspopup="dialog">☰ Secciones</button><button type="button" class="tb" data-act="top">↑ Arriba</button></div>'
  +(nx?'<a class="snnext" href="#'+nx.v+'"><span>Siguiente ›</span><b>'+nx.n+'</b></a>':'<span></span>')+'</div>';
 view.append(pn)};
/* Mapa de todas las secciones (ventana) */
const secHTML=()=>'<div class="srbox secbox"><div class="srhead"><h2 class="srt" id="sect">Todas las secciones</h2><button type="button" class="tb" data-act="secx" aria-label="Cerrar">✕</button></div><div class="secgrid">'+HORD.filter(k=>HUB[k]).map(k=>'<section><h3><span aria-hidden="true">'+HICO[k]+'</span> '+HUB[k].n+'</h3><ul>'+HUB[k].v.map(x=>'<li><a href="#'+x[0]+'">'+x[1]+'</a></li>').join('')+'</ul></section>').join('')+'</div><p class="mini">Atajos: Ctrl+K o / para buscar · Esc para cerrar.</p></div>';
let SECB=null;
const secOpen=b=>{const z=$('#secdlg');if(!z)return;SECB=b||null;z.innerHTML=secHTML();z.hidden=false;document.body.classList.add('srop');const f=$('a',z);if(f)f.focus()};
const secClose=()=>{const z=$('#secdlg');if(!z||z.hidden)return;z.hidden=true;z.innerHTML='';document.body.classList.remove('srop');if(SECB&&document.body.contains(SECB))SECB.focus({preventScroll:true});SECB=null};
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){const z=$('#secdlg');if(z&&!z.hidden){ev.preventDefault();secClose()}}});
document.addEventListener('click',ev=>{const z=$('#secdlg');if(z&&!z.hidden&&(ev.target===z||ev.target.closest('#secdlg a'))){SECB=null;secClose()}});
/* Botones flotantes */
const dockSync=()=>{const d=$('#dock');if(d)d.classList.toggle('up',scrollY>500)};
window.addEventListener('scroll',dockSync,{passive:true});
/* Portada: mapa de secciones en tarjetas */
const HCOL={niv:'#1f3fae',auto:'#00897b',dele:'#9b1f84',aula:'#ff7a00',lit:'#e4002b',arte:'#c2185b',cine:'#2a2340',mus:'#ff3d8b',len:'#0f8a4c',pai:'#0077a8',acc:'#455a64',pro:'#d4430b',mi:'#a86f00'};
const renderExplora=()=>{const o=$('#explora');if(!o)return;mmExplora(o);return;o.innerHTML='<h2 class="azt">Explora ELEnautas</h2><p class="azsub">Todas las secciones, a un clic.</p><div class="exgrid">'+HORD.filter(k=>HUB[k]).map(k=>'<article class="exc" style="--c:'+HCOL[k]+'"><h3><a href="#'+HUB[k].v[0][0]+'"><span aria-hidden="true">'+HICO[k]+'</span> '+HUB[k].n+'</a></h3><p>'+HDES[k]+'</p><div class="exlinks">'+HUB[k].v.map(x=>'<a href="#'+x[0]+'">'+x[1]+'</a>').join('')+'</div></article>').join('')+'</div>'};
/* Azulejos de la portada, versión serena */
const AZU13=[['leer','Leer','','#1f3fae','#ffd200'],['ver','Ver','','#2a2340','#00b5d6'],['escuchar','Escuchar','','#e4002b','#ffc400'],['entender','Entender','','#0f8a4c','#ffd200'],['practicar','Practicar','','#9b3fd1','#ff3d8b']];
AZU.forEach((z,i)=>{if(AZU13[i]){z[3]=AZU13[i][3];z[4]=AZU13[i][4]}});
const azSVG13=(id,c1,c2)=>{let p='',q='';for(let k=0;k<8;k++){p+='<path d="M100 14C109 26 109 38 100 45C91 38 91 26 100 14Z" fill="'+c2+'" stroke="'+c1+'" stroke-width="1.5" transform="rotate('+(k*45+22.5)+' 100 100)"/>';q+='<circle cx="100" cy="22" r="3" fill="#e4002b" transform="rotate('+(k*45)+' 100 100)"/>'}
 const cor=[[0,0],[200,0],[0,200],[200,200]].map(c=>'<circle cx="'+c[0]+'" cy="'+c[1]+'" r="34" fill="'+c1+'"/><circle cx="'+c[0]+'" cy="'+c[1]+'" r="22" fill="'+c2+'"/><circle cx="'+c[0]+'" cy="'+c[1]+'" r="10" fill="#fff"/>').join('');
 return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><rect width="200" height="200" rx="14" fill="#fffaf0"/>'+cor+'<g fill="none" stroke="'+c1+'" stroke-width="3"><rect x="46" y="46" width="108" height="108"/><rect x="46" y="46" width="108" height="108" transform="rotate(45 100 100)"/></g>'+p+q+'<circle cx="100" cy="100" r="56" fill="#fff" stroke="'+c2+'" stroke-width="4"/><circle cx="100" cy="100" r="50" fill="'+c1+'"/>'+AZI[id]+'<rect x="3" y="3" width="194" height="194" rx="12" fill="none" stroke="'+c1+'" stroke-width="5"/></svg>'};
/* Despacho de acciones y ciclo de vista */
const v13act=(a,b)=>{
 if(a==='tsay'){speak(b.dataset.t);return true}
 if(a==='secopen'){secOpen(b);return true}
 if(a==='secx'){secClose();return true}
 if(a==='top'){window.scrollTo({top:0,behavior:'smooth'});const h=$('.view:not([hidden]) h1');if(h)h.focus({preventScroll:true});return true}
 return v13ni(a,b)||v13ai(a,b)||v13pod(a,b)||v13di(a,b)||v13qz(a,b)};
const v13leave=()=>{try{POD.on=false;recStop();qzStop();secClose()}catch(e){}};
const v13view=v=>{if(v==='infantil')renderNinos();if(v==='aicle')renderAicle();if(v==='podcast')renderPodcast();if(v==='dictado')renderDictado();if(v==='cuestionarios')renderCuest();if(v==='inicio')renderExplora()};
