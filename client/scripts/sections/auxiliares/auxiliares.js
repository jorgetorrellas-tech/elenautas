/* ELEnautas · Auxiliares de conversación: pestañas, fichas, gamificación y presentaciones; zona de impresión */
const AXT=[['fichas','Fichas para imprimir','20'],['paises','Por países','14'],['gami','Gamificación','50'],['juegos','Juegos interactivos','6'],['pres','Presentaciones','30'],['infog','Infografías','8'],['guia','Guía del auxiliar','8']];
const GTC={'Rompehielos':'#e4002b','Vocabulario':'#0089b8','Gramática':'#9b3fd1','Expresión oral':'#e0006b','Cultura':'#d14900','Movimiento':'#0f8a4c','Escritura':'#2b3a8f','Digital':'#0f7c8a'};
const PTC={'España':'#e4002b','América':'#0089b8','África':'#9b3fd1','Cultura':'#d14900'};
const LVI=['A1','A2','B1','B2','C1','C2'];
const lvIn=(r,l)=>{const p=String(r).split(/[–-]/).map(x=>x.trim());const a=LVI.indexOf(p[0]),b=LVI.indexOf(p[1]||p[0]),x=LVI.indexOf(l);return x>=a&&x<=b};
const AXG=[['Tu papel en el aula','Eres la voz nativa y la cultura viva del aula. El profesor titular dirige el curso; tú aportas conversación, acentos, materiales auténticos y la experiencia de quien vive el idioma cada día.'],
 ['El primer día','Preséntate con fotos de tu ciudad, de tu familia y de tus aficiones; lleva un juego para romper el hielo y aprende los nombres del grupo cuanto antes. Pregunta a quien da la clase qué saben ya y qué temas están trabajando.'],
 ['Habla para que te entiendan','Ritmo pausado, frases cortas, gestos e imágenes. Repite y reformula antes de traducir. Deja tiempo de silencio: pensar en otra lengua lleva su tiempo.'],
 ['Material auténtico','Billetes de metro, cartas de restaurante, folletos, canciones, anuncios: el material real despierta la curiosidad y conecta el aula con la vida.'],
 ['Grupos y dinámicas','Alterna parejas, grupos y pleno. Da las instrucciones paso a paso, con un ejemplo antes de empezar, y deja visible el tiempo de cada actividad.'],
 ['Cultura sin tópicos','Muestra la variedad del mundo hispano: veinte países, muchos acentos y muchas formas de vivir. Compara, pregunta y evita las generalizaciones.'],
 ['Corregir sin cortar','En la conversación, la comunicación va primero: reformula el error de manera natural y anota los errores frecuentes para trabajarlos después con todo el grupo.'],
 ['Cuídate tú también','Lleva un cuaderno de clases, comparte materiales con otros auxiliares y pide retroalimentación a quien es titular de la clase. Esta experiencia es también tu formación como docente.']];
const AXUSO=['Antes: enseña la primera diapositiva y pregunta qué saben del tema; anota sus ideas en la pizarra.','Durante: cada estudiante apunta un dato nuevo por diapositiva; lee el texto en voz alta con el botón de audio.','Después: hacer la prueba de cultura por equipos y terminar con una pregunta abierta para comparar con su país.'];
let PZ=null,PV=null;
const blank=s=>s.replace(/___/g,'<span class="blank"></span>');
const fichaCard=f=>'<article class="fcard" style="--c:'+GL[f.lv].c+'"><p class="gtags"><span class="lvb">'+f.lv+'</span><span class="dtag">'+f.tp+'</span>'+(S.fic['ax-'+f.id]?'<span class="dtag">Impresa</span>':'')+'</p><h3>'+f.t+'</h3><p>'+f.obj+'</p><div class="row"><button type="button" class="btn" data-act="pz-open" data-f="'+f.id+'">Ver e imprimir</button></div></article>';
const fichaPaper=(f,sol)=>'<article class="paper"><header class="ph"><span class="plogo">'+LOGOSVG+'<b>ELEnautas</b> · Auxiliares de conversación</span><span class="plv">'+f.lv+' · '+f.tp+'</span></header>'
 +'<p class="pname">Nombre: <span class="pl"></span> Fecha: <span class="pl short"></span></p>'
 +'<h2>'+f.t+'</h2><p class="pobj"><b>Objetivo:</b> '+f.obj+'</p>'
 +(f.text?'<div class="ptext">'+f.text+'</div>':'')
 +(f.box?'<div class="pbox">'+f.box.split(' · ').map(x=>'<span>'+x+'</span>').join('')+'</div>':'')
 +'<p class="pins">'+f.ins+'</p><ol class="pitems">'+f.items.map(i=>'<li>'+(i.includes('___')?blank(i):i+' <span class="pl"></span>')+'</li>').join('')+'</ol>'
 +(sol?'<section class="psol"><h3>Soluciones</h3><ol>'+f.sol.map(x=>'<li>'+x+'</li>').join('')+'</ol></section>':'')
 +'<footer class="pf">ELEnautas · Ficha '+(+f.id.slice(1))+' de '+FICHAS.length+' · Material para fotocopiar</footer></article>';
const drawPZ=()=>{const z=$('#printzone');if(!z||!PZ)return;
 z.innerHTML='<div class="pzbox" role="dialog" aria-modal="true" aria-label="Vista de impresión"><div class="pztools"><button type="button" class="btn" data-act="pz-print" title="Imprimir o guardar en PDF">🖨️ Imprimir</button>'+(PZ.html?'':'<button type="button" class="btn ghost" data-act="pz-sol" aria-pressed="'+(PZ.sol?'true':'false')+'">'+(PZ.sol?'Quitar las soluciones':'Añadir las soluciones')+'</button>')+'<button type="button" class="btn ghost" data-act="pz-close">Cerrar</button><p class="mini">Si no se abre la ventana de impresión, pulsa Ctrl + P (Cmd + P en Mac) o guarda la página como PDF.</p></div>'
 +(PZ.html||PZ.fs.map(f=>fichaPaper(f,PZ.sol)).join(''))+'</div>';
 maPapers(z);z.hidden=false;document.body.classList.add('pz-on');const c=$('[data-act="pz-print"]',z);if(c)c.focus()};
const closePZ=()=>{const z=$('#printzone');if(!z)return;z.hidden=true;z.innerHTML='';document.body.classList.remove('pz-on');PZ=null};
const gamiHTML=()=>{const t=S.agt||'Todos',l=S.axl||'Todos';const L=GAMI.map((g,i)=>[g,i]).filter(([g])=>(t==='Todos'||g[0]===t)&&(l==='Todos'||lvIn(g[2],l)));
 return '<div class="axf"><p class="mini">Tipo de juego</p><div class="lvchips" role="group" aria-label="Tipo de juego">'+['Todos'].concat(Object.keys(GTC)).map(x=>'<button type="button" data-act="agt" data-t="'+x+'" style="--c:'+(GTC[x]||'#2a2340')+'" aria-pressed="'+(x===t?'true':'false')+'">'+x+'</button>').join('')+'</div></div>'
 +'<div class="row ruleta"><button type="button" class="btn" data-act="ruleta">Gira la ruleta</button><span class="mini" id="gcount">'+L.length+(L.length===1?' juego':' juegos')+' con estos filtros</span></div>'
 +(L.length?'<div class="ggrid">'+L.map(([g,i])=>'<article class="gcard" id="ga-'+i+'" style="--c:'+GTC[g[0]]+'"><p class="gtags"><span class="dtag">'+g[0]+'</span><span class="lvb">'+g[2]+'</span></p><h3><span class="gnum">'+(i+1)+'</span>'+g[1]+'</h3><p>'+g[5]+'</p><p class="gmeta"><span>'+g[3]+' minutos</span><span>'+g[4]+'</span></p></article>').join('')+'</div>':'<p class="empty">No hay juegos con estos filtros. Prueba con otro nivel o con todos los tipos.</p>')};
const presGrid=()=>{const tm=S.apt||'Todos';const L=PRES.filter(p=>tm==='Todos'||p[2]===tm);
 return '<div class="axf"><p class="mini">Tema</p><div class="lvchips" role="group" aria-label="Tema">'+['Todos'].concat(Object.keys(PTC)).map(x=>'<button type="button" data-act="apt" data-t="'+x+'" style="--c:'+(PTC[x]||'#2a2340')+'" aria-pressed="'+(x===tm?'true':'false')+'">'+x+'</button>').join('')+'</div></div>'
 +'<div class="pgrid">'+L.map(p=>'<button type="button" class="pcard" data-act="pr-open" data-p="'+p[0]+'" style="--c:'+p[3]+';--tc:'+(p[3]==='#ffc400'?'#2a2340':'#fff')+'"><span class="pnum">'+(+p[0].slice(1))+'</span><b>'+p[1]+'</b><span class="pmeta">'+p[2]+' · '+p[4].length+' diapositivas · prueba de 3 preguntas'+(S.done['pres-'+p[0]]?' · superada':'')+'</span></button>').join('')+'</div>'};
const presView=()=>{const p=PV.p,i=PV.i,n=p[4].length,last=i>=n;
 const dots=p[4].map((s,j)=>'<span class="'+(j===i?'on':'')+'"></span>').join('')+'<span class="'+(last?'on q':'q')+'"></span>';
 const body=last?'<div class="pquiz">'+exHTML('pres-'+p[0],{t:'choice',tit:'Prueba de cultura general: '+p[1],hint:'Recuerda las diapositivas.',fb:'¡Prueba superada! Ya sabes un poco más sobre '+p[1]+'.',items:p[5].map(q=>({q:q[0],o:q[1],c:q[2],fb:q[3]}))},0,{})+'</div>'
  :'<section class="slide" id="slide" tabindex="-1" aria-roledescription="diapositiva" aria-label="Diapositiva '+(i+1)+' de '+n+'"><div class="sdeco" aria-hidden="true"><i></i><i></i><i></i></div><p class="skick">'+p[1]+'</p><h2>'+p[4][i][0]+'</h2><p class="stx">'+p[4][i][1]+'</p><p class="sfoot"><span>ELEnautas</span><span>'+(i+1)+' / '+n+'</span></p></section>';
 return '<div class="pview" style="--c:'+p[3]+';--tc:'+(p[3]==='#ffc400'?'#2a2340':'#fff')+'"><div class="row ptop"><button type="button" class="btn ghost" data-act="pr-back">‹ Todas las presentaciones</button><span class="mini">'+p[2]+' · presentación '+(+p[0].slice(1))+' de '+PRES.length+'</span></div>'+body
 +'<div class="pnav"><button type="button" class="btn ghost" data-act="pr-prev"'+(i===0?' disabled':'')+'>‹ Anterior</button><span class="pdots" aria-hidden="true">'+dots+'</span><button type="button" class="btn" data-act="pr-next"'+(last?' disabled':'')+'>'+(i===n-1?'Prueba de cultura ›':'Siguiente ›')+'</button>'
 +(last?'':'<button type="button" class="btn ghost" data-act="pr-say">▶ Escuchar</button><button type="button" class="btn ghost" data-act="pr-full">Pantalla completa</button>')+'</div>'
 +'<div class="card puse"><h3>Cómo usarla en clase</h3><ol>'+AXUSO.map(x=>'<li>'+x+'</li>').join('')+'</ol></div></div>'};
const renderAux=()=>{const tb=S.ax||'fichas',l=S.axl||'Todos';
 $('#axtabs').innerHTML=AXT.map(t=>'<button type="button" data-act="axt" data-t="'+t[0]+'" aria-pressed="'+(t[0]===tb?'true':'false')+'"><b>'+t[2]+'</b><span>'+t[1]+'</span></button>').join('');
 const lvrow='<div class="axf"><p class="mini">Nivel</p><div class="lvchips" role="group" aria-label="Filtrar por nivel">'+['Todos','A1','A2','B1','B2'].map(x=>'<button type="button" data-act="axl" data-l="'+x+'" style="--c:'+(GL[x]?GL[x].c:'#2a2340')+'" aria-pressed="'+(x===l?'true':'false')+'">'+x+'</button>').join('')+'</div></div>';
 let out='';
 if(tb==='fichas'){const L=FICHAS.filter(f=>l==='Todos'||f.lv===l);
  out=lvrow+'<div class="row" style="margin-bottom:14px"><button type="button" class="btn ghost" data-act="pz-all" title="Imprimir o guardar en PDF">🖨️ Imprimir '+(l==='Todos'?'las '+FICHAS.length+' fichas':'todas las fichas de '+l)+'</button></div><div class="fgrid2">'+L.map(fichaCard).join('')+'</div>'}
 else if(tb==='paises')out=renderAxp();
 else if(tb==='gami')out=lvrow+gamiHTML();
 else if(tb==='pres')out=PV?presView():presGrid();
 else if(tb==='clases'&&typeof axc33HTML==='function')out=axc33HTML();
 else if(tb==='juegos')out=ax21Games();
 else if(tb==='infog')out=ax21Ig();
 else out='<div class="axguide">'+AXG.map((g,i)=>'<article class="card"><span class="gnum">'+(i+1)+'</span><h3>'+g[0]+'</h3><p>'+g[1]+'</p></article>').join('')+'</div>'
  +'<div class="card axlinks"><h3>Más recursos de ELEnautas para tus clases</h3><p>Las <a href="#misiones">misiones fuera del aula</a> sirven como tareas para casa; la <a href="#pronunciacion">pronunciación</a> ofrece trucos según la lengua materna del grupo; el <a href="#refranero">refranero</a> y el <a href="#cine">cine en español</a> dan para muchas clases de conversación.</p></div>';
 $('#axout').innerHTML=out;loadV();
};
