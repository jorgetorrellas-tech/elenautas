/* ELEnautas · Auxiliares · Clases de una hora: lista con filtros, ficha minuto a minuto, vídeo, arrastrar, canción con huecos, cultura proyectable e impresión */
AXT.splice(1,0,['clases','Clases de una hora',String(AXC33.length)]);
const AXC33FC={'Calentamiento':'#e8a61c','Vídeo':'#e4002b','Práctica':'#0089b8','Arrastrar':'#9b3fd1','Canción':'#e0006b','Cultura':'#d14900','Producción':'#0f8a4c','Conversación':'#0f8a4c','Cierre':'#2b3a8f'};
let AXC33CUR=null,AXC33DD=null,AXC33SL=0,AXC33PZ=null,AXC33PD=null,AXC33NC=0,AXC33GAP=null;
const axc33F=()=>{if(!S.axc33||typeof S.axc33!=='object')S.axc33={lv:'Todos',pub:'',tema:'',q:''};return S.axc33};
const axc33Url=id=>LEP?location.origin+lpPath('axc-'+id):location.href.split('#')[0]+'#axc-'+id;
const axc33Guia=c=>(typeof CHR!=='undefined'&&CHR[c.guia])||{n:c.guia,c:'#2a2340'};
const axc33Mmss=s=>Math.floor((+s||0)/60)+':'+String((+s||0)%60).padStart(2,'0');
const axc33Mezcla=(n,seed)=>{let s=0;for(const ch of String(seed))s=(s*31+ch.charCodeAt(0))%2147483647;s=s||7;const r=()=>(s=s*16807%2147483647)/2147483647;const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const axc33Lic=k=>k.licencia==='dominio público'?'Dominio público':'Canción original de ELEnautas';
const axc33Sec=(k,t,body,ico)=>'<section class="axc33sec" id="axc33-s-'+k+'" aria-labelledby="axc33h-'+k+'"><h3 id="axc33h-'+k+'"><span aria-hidden="true">'+(ico||'')+'</span> '+t+'</h3>'+body+'</section>';

/* ---------- lista ---------- */
const axc33Filtra=()=>{const f=axc33F(),W=fold(f.q||'').split(/\s+/).filter(Boolean);
 return axc33Lista().filter(c=>(f.lv==='Todos'||c.lv===f.lv)&&(!f.pub||c.publico===f.pub||c.publico==='todos')&&(!f.tema||c.tema===f.tema)
  &&(!W.length||(k=>W.every(w=>k.includes(w)))(fold([c.id,c.t,c.tema,c.obj.join(' '),(c.cultura||{}).titulo||'',AXC33PUB[c.publico],axc33Guia(c).n].join(' ')))))};
const axc33Card=c=>{const C=axc33Guia(c);return '<a class="axc33card" href="#axc-'+c.id+'" style="--c:'+GL[c.lv].c+'"><span class="axc33fig" aria-hidden="true">'+chSVG(c.guia,56)+'</span><span class="axc33ct"><span class="gtags"><span class="lvb">'+c.lv+'</span><span class="dtag">'+AXC33PUB[c.publico]+'</span><span class="dtag">60 min</span></span><b>'+esc(c.t)+'</b><small>'+esc(c.tema)+' · con '+esc(C.n)+'</small><span class="axc33ob">'+esc(c.obj[0])+'</span></span></a>'};
const axc33Res=()=>{const L=axc33Filtra();return '<p class="mini axc33n" role="status">'+(L.length===1?'1 clase':L.length+' clases')+' con estos filtros</p>'+(L.length?'<div class="axc33grid">'+L.map(axc33Card).join('')+'</div>':'<p class="empty">No hay clases con estos filtros. Prueba con otro nivel, otro público o quita la búsqueda.</p>')};
const axc33ListaHTML=()=>{const f=axc33F(),chip=(act,val,lab,on,c)=>'<button type="button" data-act="'+act+'" data-v="'+val+'" style="--c:'+c+'" aria-pressed="'+on+'">'+lab+'</button>',T=axc33TemasUsados();
 return '<div class="axc33">'+(typeof ch20Say==='function'?ch20Say('jorge','Aquí tienes clases completas de una hora, minuto a minuto. Cada una trae vídeo, ejercicio de arrastrar, canción, presentación cultural y conversación, y se imprime en dos hojas, una para ti y otra para el grupo.'):'')
  +'<div class="axc33fil"><div class="axf"><p class="mini" id="axc33l1">Nivel</p><div class="lvchips" role="group" aria-labelledby="axc33l1">'+['Todos'].concat(AXC33LV).map(x=>chip('axc33-lv',x,x,f.lv===x,GL[x]?GL[x].c:'#2a2340')).join('')+'</div></div>'
  +'<div class="axf"><p class="mini" id="axc33l2">Público</p><div class="lvchips" role="group" aria-labelledby="axc33l2">'+[['','Todos'],['primaria','Primaria'],['secundaria','Secundaria'],['adultos','Personas adultas']].map(x=>chip('axc33-pub',x[0],x[1],f.pub===x[0],'#2a2340')).join('')+'</div></div>'
  +'<div class="axc33row"><label>Tema <select id="axc33tema"><option value="">Todos los temas</option>'+T.map(t=>'<option'+(f.tema===t?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label><label>Buscar <input type="search" id="axc33q" value="'+esc(f.q||'')+'" placeholder="saludos, comida, fiestas…" autocomplete="off"></label></div></div>'
  +'<div id="axc33res">'+axc33Res()+'</div></div>'};

/* ---------- vídeo con fachada: el iframe de youtube-nocookie.com solo se carga al pulsar ---------- */
const axc33Fig=(id,tit,canal,ini,fin)=>{const tramo=(ini||fin)?'Del '+axc33Mmss(ini)+' al '+(fin?axc33Mmss(fin):'final'):'',ext=ytu(encodeURIComponent(id))+(ini?'&t='+(+ini)+'s':''),img='<img src="https://i.ytimg.com/vi/'+encodeURIComponent(id)+'/hqdefault.jpg" alt="" loading="lazy" decoding="async">';
 return '<figure class="axc33vid"><div class="axc33vs">'+(EMBED?'<button type="button" class="axc33vf" data-act="axc33-vid" data-y="'+esc(id)+'" data-s="'+(+ini||0)+'" data-e="'+(+fin||0)+'" data-t="'+esc(tit)+'" aria-label="Reproducir el vídeo «'+esc(tit)+'». Se carga desde YouTube al pulsar.">'+img+PLAY+(tramo?'<span class="axc33tramo">'+tramo+'</span>':'')+'</button>':'<a class="axc33vf" href="'+ext+'" target="_blank" rel="noopener" aria-label="Ver «'+esc(tit)+'» en YouTube">'+img+PLAY+'</a>')+'</div>'
  +'<figcaption><b>'+esc(tit)+'</b><span>'+esc(canal||'')+(tramo?' · '+tramo:'')+'</span><a href="'+ext+'" target="_blank" rel="noopener">Abrir en YouTube</a></figcaption><p class="mini">Por privacidad, el vídeo no se carga hasta que lo pulsas y se reproduce desde youtube-nocookie.com.</p></figure>'};
const axc33Bus=q=>'<div class="axc33vbus"><p>Busca un vídeo adecuado y míralo antes de la clase.</p><a class="btn" href="'+yt(q)+'" target="_blank" rel="noopener">Buscar en YouTube «'+esc(q)+'»</a></div>';
const axc33Video=c=>{const v=c.video;if(!v)return '';const col=(t,a)=>a&&a.length?'<div><h4>'+t+'</h4><ol>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div>':'';
 return axc33Sec('video','Vídeo',(v.id?axc33Fig(v.id,v.titulo,v.canal,v.ini,v.fin):axc33Bus(v.buscar))+'<div class="axc33q3">'+col('Antes de ver',v.antes)+col('Mientras lo ves',v.durante)+col('Después de ver',v.despues)+'</div>','🎬')};

/* ---------- arrastrar entre dos cajas (puntero, toque, botones A/B y teclado) ---------- */
const axc33DDInit=c=>{if(!AXC33DD||AXC33DD.k!==c.id)AXC33DD={k:c.id,ord:axc33Mezcla(c.arrastra.items.length,c.id),pos:{},sel:-1,chk:false,msg:''}};
const axc33DDHTML=c=>{const A=c.arrastra,D=AXC33DD,lab=z=>z==='a'?A.a:z==='b'?A.b:'las tarjetas por colocar';
 const it=i=>{const x=A.items[i],p=D.pos[i]||'',ok=D.chk&&p?p===x[1]:null,mv=(z,t,al)=>'<button type="button" data-act="axc33-mv" data-i="'+i+'" data-to="'+z+'" aria-label="'+al+'">'+t+'</button>';
  return '<li class="axc33it'+(D.sel===i?' sel':'')+(ok===true?' ok':ok===false?' bad':'')+'" data-i="'+i+'"><button type="button" class="axc33tk" data-act="axc33-sel" data-i="'+i+'" aria-pressed="'+(D.sel===i)+'" aria-describedby="axc33ddh">'+esc(x[0])+(ok===true?' <span class="sr">correcto</span><span aria-hidden="true">✓</span>':ok===false?' <span class="sr">incorrecto</span><span aria-hidden="true">✗</span>':'')+'</button>'
   +'<span class="axc33ab">'+(p!=='a'?mv('a','A','Llevar «'+esc(x[0])+'» a '+esc(A.a)):'')+(p!=='b'?mv('b','B','Llevar «'+esc(x[0])+'» a '+esc(A.b)):'')+(p?mv('','↺','Devolver «'+esc(x[0])+'» a las tarjetas por colocar'):'')+'</span>'
   +(D.chk&&p&&x[2]?'<small class="axc33ex">'+esc(x[2])+'</small>':'')+'</li>'};
 const zona=z=>{const L=D.ord.filter(i=>(D.pos[i]||'')===z);return '<div class="axc33box'+(z?' z'+z:' pool')+'" data-box="'+z+'" role="group" aria-label="'+esc(z?'Caja '+z.toUpperCase()+': '+lab(z):'Tarjetas por colocar')+'">'
  +'<p class="axc33bt">'+(z?'<b class="axc33let">'+z.toUpperCase()+'</b> '+esc(lab(z)):'Tarjetas por colocar')+' <span class="mini">('+L.length+')</span></p>'
  +(z?'<button type="button" class="axc33put" data-act="axc33-put" data-to="'+z+'"'+(D.sel<0?' disabled':'')+'>Poner aquí la tarjeta elegida</button>':'')
  +(L.length?'<ul class="axc33drop">'+L.map(it).join('')+'</ul>':'<p class="axc33vac">'+(z?'Suelta aquí las tarjetas.':'¡Todas colocadas! Pulsa «Comprobar».')+'</p>')+'</div>'};
 return '<p class="axc33cons">'+esc(A.consigna)+'</p><p class="mini" id="axc33ddh">Arrastra cada tarjeta a su caja. También puedes tocar una tarjeta y después la caja, o usar los botones A y B. Con el teclado, sitúate en una tarjeta y pulsa A o B.</p>'
  +'<div class="axc33dd">'+zona('')+'<div class="axc33boxes">'+zona('a')+zona('b')+'</div></div>'
  +'<div class="row"><button type="button" class="btn" data-act="axc33-chk">Comprobar</button><button type="button" class="btn ghost" data-act="axc33-rst">Empezar de nuevo</button></div><p class="axc33fb" role="status" aria-live="polite">'+esc(D.msg||'')+'</p>'};
const axc33DDDraw=fi=>{const w=$('#axc33ddw'),c=AXC33CUR;if(!w||!c)return;w.innerHTML=axc33DDHTML(c);if(fi!=null){const b=$('.axc33tk[data-i="'+fi+'"]',w);if(b)b.focus({preventScroll:true})}};
const axc33Mover=(i,z)=>{const D=AXC33DD,c=AXC33CUR;if(!D||!c||!(i>=0)||!c.arrastra.items[i])return;D.pos[i]=z||'';D.sel=-1;D.chk=false;const A=c.arrastra;D.msg='«'+A.items[i][0]+'» está ahora en '+(z==='a'?A.a:z==='b'?A.b:'las tarjetas por colocar')+'.';axc33DDDraw(i)};
const axc33Chk=()=>{const D=AXC33DD,c=AXC33CUR;if(!D||!c)return;const A=c.arrastra,n=A.items.length;let ok=0,pl=0;A.items.forEach((x,i)=>{if(D.pos[i])pl++;if(D.pos[i]===x[1])ok++});D.chk=true;D.sel=-1;
 D.msg=(pl<n?'Te faltan '+(n-pl)+(n-pl===1?' tarjeta':' tarjetas')+' por colocar. ':'')+'Aciertos: '+ok+' de '+n+'.'+(ok===n?' ¡Perfecto!':' Lee las explicaciones y vuelve a intentarlo.');
 axc33DDDraw();if(ok===n&&!S.done['axc-'+c.id+'-dd']){S.done['axc-'+c.id+'-dd']=1;try{addPts(10,'¡Clasificación perfecta! +10 puntos')}catch(e){save()}}};
const axc33BoxAt=(x,y)=>{const e=document.elementFromPoint(x,y);return e&&e.closest?e.closest('.axc33box'):null};
const axc33PDEnd=()=>{const P=AXC33PD;AXC33PD=null;if(P&&P.g){P.g.remove();P.li.classList.remove('drag')}$$('.axc33box.over').forEach(x=>x.classList.remove('over'));return P};
document.addEventListener('pointerdown',ev=>{const li=ev.target.closest&&ev.target.closest('.axc33it');if(!li||ev.target.closest('.axc33ab')||(ev.pointerType==='mouse'&&ev.button!==0))return;AXC33PD={i:+li.dataset.i,x:ev.clientX,y:ev.clientY,li,g:null,id:ev.pointerId}});
document.addEventListener('pointermove',ev=>{const P=AXC33PD;if(!P||ev.pointerId!==P.id)return;
 if(!P.g){if(Math.hypot(ev.clientX-P.x,ev.clientY-P.y)<6)return;const r=P.li.getBoundingClientRect();P.dx=P.x-r.left;P.dy=P.y-r.top;P.g=P.li.cloneNode(true);P.g.classList.add('axc33ghost');P.g.setAttribute('aria-hidden','true');P.g.style.width=r.width+'px';document.body.appendChild(P.g);P.li.classList.add('drag')}
 P.g.style.left=(ev.clientX-P.dx)+'px';P.g.style.top=(ev.clientY-P.dy)+'px';const b=axc33BoxAt(ev.clientX,ev.clientY);$$('.axc33box.over').forEach(x=>{if(x!==b)x.classList.remove('over')});if(b)b.classList.add('over');if(ev.cancelable)ev.preventDefault()},{passive:false});
document.addEventListener('pointerup',ev=>{const P=AXC33PD;if(!P||ev.pointerId!==P.id)return;const drag=!!P.g;axc33PDEnd();if(!drag)return;AXC33NC=Date.now();const b=axc33BoxAt(ev.clientX,ev.clientY);if(b)axc33Mover(P.i,b.dataset.box)});
document.addEventListener('pointercancel',()=>{axc33PDEnd()});

/* ---------- canción con huecos ---------- */
const axc33Cancion=c=>{const k=c.cancion;if(!k)return '';
 if(k.enlace){const e=k.enlace;return axc33Sec('cancion','Canción','<p><b>«'+esc(e.titulo)+'»</b>, '+esc(e.artista)+'</p><p class="mini">Por derechos de autor, aquí no copiamos la letra. Escuchad la canción en el vídeo oficial y haced estas actividades.</p>'+(e.id?axc33Fig(e.id,e.titulo,e.artista,0,0):axc33Bus(e.buscar||e.titulo+' '+e.artista))+'<ol class="axc33act">'+(k.actividad||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>','🎵')}
 const H=axc33Huecos(c);let n=0;const est=[[]];(k.letra||[]).forEach(v=>{if(v==='')est.push([]);else est[est.length-1].push(v)});
 const verso=v=>axc33Partes(v).map(p=>{if(p.t)return esc(p.t);const j=n++;return '<input type="text" class="axc33gap" data-n="'+j+'" size="'+Math.max(4,p.h[0].length+1)+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Hueco '+(j+1)+' de '+H.length+'">'}).join('');
 const banco=k.banco?'<div class="axc33banco" role="group" aria-label="Banco de palabras">'+axc33Mezcla(H.length,c.id+'b').map(i=>'<button type="button" class="axc33bw" data-act="axc33-bw" data-w="'+esc(H[i][0])+'">'+esc(H[i][0])+'</button>').join('')+'</div>':'';
 return axc33Sec('cancion','Canción','<p class="axc33cred"><b>«'+esc(k.titulo)+'»</b> · Letra: '+esc(k.autor)+', '+esc(k.ano)+' · <span class="axc33lic">'+axc33Lic(k)+'</span></p>'+(k.melodia?'<p class="mini">🎵 '+esc(k.melodia)+'</p>':'')+'<p class="mini">'+esc(k.nota||'')+'</p>'
  +banco+'<div class="axc33letra" id="axc33letra">'+est.filter(e=>e.length).map(e=>'<p>'+e.map(verso).join('<br>')+'</p>').join('')+'</div>'
  +'<div class="row"><button type="button" class="btn" data-act="axc33-gchk">Comprobar</button><button type="button" class="btn ghost" data-act="axc33-gsol">Ver la solución</button><button type="button" class="btn ghost" data-act="axc33-gsay">🔊 Leer la letra</button></div><p class="axc33fb" id="axc33gfb" role="status" aria-live="polite"></p>','🎵')};
const axc33GapNorm=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
const axc33GapChk=(sol)=>{const c=AXC33CUR;if(!c)return;const H=axc33Huecos(c),G=$$('#axc33letra .axc33gap');let ok=0,til=0;
 G.forEach(g=>{const h=H[+g.dataset.n]||[];if(sol)g.value=h[0];const v=axc33GapNorm(g.value),good=h.some(a=>axc33GapNorm(a)===v),casi=!good&&v&&h.some(a=>fold(a)===fold(v));g.classList.toggle('ok',good);g.classList.toggle('bad',!good&&!casi);g.classList.toggle('casi',casi);g.setAttribute('aria-invalid',good?'false':'true');if(good)ok++;if(casi)til++});
 const fb=$('#axc33gfb');if(fb)fb.textContent=sol?'Aquí tienes la solución. Cantadla todos juntos.':'Aciertos: '+ok+' de '+G.length+'.'+(til?' Revisa la tilde en '+til+(til===1?' hueco.':' huecos.'):'')+(ok===G.length?' ¡Muy bien!':'');
 axc33BancoSync();if(!sol&&ok===G.length&&!S.done['axc-'+c.id+'-can']){S.done['axc-'+c.id+'-can']=1;try{addPts(10,'¡Canción completa! +10 puntos')}catch(e){save()}}};
const axc33BancoSync=()=>{const V=$$('#axc33letra .axc33gap').map(g=>axc33GapNorm(g.value)),cnt={};$$('.axc33bw').forEach(b=>{const w=axc33GapNorm(b.dataset.w);cnt[w]=(cnt[w]||0)+1;const used=V.filter(v=>v===w).length>=cnt[w];b.classList.toggle('used',used);b.setAttribute('aria-pressed',used?'true':'false')})};

/* ---------- presentación cultural ---------- */
const axc33Slide=c=>{const L=c.cultura.diapos,i=Math.min(AXC33SL,L.length-1),d=L[i];return '<div class="axc33slide" role="group" aria-roledescription="diapositiva" aria-label="Diapositiva '+(i+1)+' de '+L.length+'"><span class="axc33ico" aria-hidden="true">'+d.ico+'</span><h4>'+esc(d.t)+'</h4><p>'+esc(d.txt)+'</p><p class="axc33sf"><span>ELEnautas</span><span>'+(i+1)+' / '+L.length+'</span></p></div>'};
const axc33Cultura=c=>{const k=c.cultura;if(!k)return '';const n=k.diapos.length,i=Math.min(AXC33SL,n-1);
 return axc33Sec('cultura','Cultura','<p class="axc33ctit">'+esc(k.titulo)+'</p><div id="axc33slw" aria-live="polite">'+axc33Slide(c)+'</div>'
  +'<div class="axc33snav"><button type="button" class="btn ghost" data-act="axc33-sl" data-d="-1"'+(i?'':' disabled')+'>‹ Anterior</button><span class="axc33dots" aria-hidden="true">'+k.diapos.map((x,j)=>'<i class="'+(j===i?'on':'')+'"></i>').join('')+'</span><button type="button" class="btn ghost" data-act="axc33-sl" data-d="1"'+(i<n-1?'':' disabled')+'>Siguiente ›</button><button type="button" class="btn ghost" data-act="axc33-ssay">🔊 Escuchar</button><button type="button" class="btn" data-act="axc33-proy">📽️ Proyectar</button></div>'
  +'<h4>Para conversar</h4><ul class="axc33ul">'+k.preguntas.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>','🌎')};
const axc33SlGo=d=>{const c=AXC33CUR;if(!c||!c.cultura)return;const n=c.cultura.diapos.length;AXC33SL=Math.max(0,Math.min(n-1,AXC33SL+d));const w=$('#axc33slw');if(w)w.innerHTML=axc33Slide(c);
 $$('.axc33dots i').forEach((x,j)=>x.classList.toggle('on',j===AXC33SL));const p=$('[data-act="axc33-sl"][data-d="-1"]'),q=$('[data-act="axc33-sl"][data-d="1"]');if(p)p.disabled=!AXC33SL;if(q)q.disabled=AXC33SL>=n-1;const f=document.activeElement;if(f&&f.disabled)(AXC33SL?p:q).focus()};
const axc33PzDraw=()=>{const P=AXC33PZ;if(!P)return;const c=P.c,L=c.cultura.diapos,n=L.length+2,i=P.i;let d=document.getElementById('axc33pz');
 if(!d){d=document.createElement('div');d.id='axc33pz';d.className='pz20 axc33pz';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Presentación cultural');document.body.appendChild(d)}
 d.hidden=false;d.style.setProperty('--c',GL[c.lv].c);d.style.setProperty('--fg','#fff');
 const cover=()=>typeof pzSlideHTML==='function'?pzSlideHTML({ty:'cover',ic:'🌎',t:c.cultura.titulo,sub:c.t+' · '+c.lv}):'<div class="pzcover"><span class="pzic">🌎</span><h2>'+esc(c.cultura.titulo)+'</h2><p>'+esc(c.t)+'</p></div>';
 const b=i===0?cover():i<=L.length?'<div class="axc33pzs"><span class="axc33ico" aria-hidden="true">'+L[i-1].ico+'</span><h2>'+esc(L[i-1].t)+'</h2><p>'+esc(L[i-1].txt)+'</p></div>':'<div class="axc33pzs"><span class="axc33ico" aria-hidden="true">💬</span><h2>Para conversar</h2><ul>'+c.cultura.preguntas.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>';
 d.innerHTML='<div class="pzbar"><b>'+esc(c.cultura.titulo)+'</b><span aria-live="polite">'+(i+1)+' / '+n+'</span><button type="button" data-act="axc33-pzx" aria-label="Salir de la presentación">✕</button></div><div class="pzslide">'+b+'</div><div class="pznav axc33pznav"><button type="button" data-act="axc33-pzg" data-d="-1" aria-label="Anterior"'+(i?'':' disabled')+'>◀</button><button type="button" data-act="axc33-pzg" data-d="1" aria-label="Siguiente"'+(i<n-1?'':' disabled')+'>▶</button></div>';
 const f=d.querySelector('[data-act="axc33-pzg"][data-d="1"]:not([disabled])')||d.querySelector('[data-act="axc33-pzg"]:not([disabled])')||d.querySelector('[data-act="axc33-pzx"]');if(f)f.focus({preventScroll:true})};
const axc33PzGo=dd=>{const P=AXC33PZ;if(!P)return;const n=P.c.cultura.diapos.length+2;P.i=Math.max(0,Math.min(n-1,P.i+dd));axc33PzDraw()};
const axc33PzClose=()=>{const d=document.getElementById('axc33pz');if(d){d.hidden=true;d.innerHTML=''}AXC33PZ=null;try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}const b=$('[data-act="axc33-proy"]');if(b)b.focus({preventScroll:true})};
document.addEventListener('keydown',ev=>{const d=document.getElementById('axc33pz');if(d&&!d.hidden&&AXC33PZ){if(ev.key==='ArrowRight'||ev.key==='PageDown'||(ev.key===' '&&!/^(BUTTON|INPUT)$/.test(ev.target.tagName))){axc33PzGo(1);ev.preventDefault()}else if(ev.key==='ArrowLeft'||ev.key==='PageUp'){axc33PzGo(-1);ev.preventDefault()}else if(ev.key==='Escape'){axc33PzClose();ev.preventDefault()}return}
 const t=ev.target;if(t&&t.classList&&t.classList.contains('axc33tk')){const i=+t.dataset.i,k=ev.key.toLowerCase();if(k==='a'||k==='1'){axc33Mover(i,'a');ev.preventDefault()}else if(k==='b'||k==='2'){axc33Mover(i,'b');ev.preventDefault()}else if(k==='0'||k==='backspace'||k==='delete'){axc33Mover(i,'');ev.preventDefault()}else if(k==='escape'&&AXC33DD&&AXC33DD.sel>=0){AXC33DD.sel=-1;AXC33DD.msg='';axc33DDDraw(i)}}});

/* ---------- impresión: plan del auxiliar y hoja del alumnado (con marca de agua y © de drawPZ) ---------- */
const axc33PHead=(c,sub)=>'<header class="ph"><span class="plogo">'+(typeof LOGOSVG!=='undefined'?LOGOSVG:'')+'<b>ELEnautas</b> · Auxiliares de conversación</span><span class="plv">'+c.lv+' · '+sub+'</span></header>';
const axc33Ul=a=>'<ul>'+(a||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
const axc33Letra=(k,modo)=>{const est=[[]];(k.letra||[]).forEach(v=>{if(v==='')est.push([]);else est[est.length-1].push(v)});return '<div class="axc33plw">'+est.filter(e=>e.length).map(e=>'<p class="axc33pl">'+e.map(v=>axc33Partes(v).map(p=>p.t?esc(p.t):modo==='sol'?'<b>'+esc(p.h.join(' / '))+'</b>':'<span class="blank"></span>').join('')).join('<br>')+'</p>').join('')+'</div>'};
const axc33PlanPaper=c=>{let t=0;const v=c.video,A=c.arrastra,k=c.cancion,P=c.pcic||{};
 return '<article class="paper axc33p">'+axc33PHead(c,'Plan del auxiliar')+'<h2>'+esc(c.t)+'</h2><p class="pobj"><b>Clase de una hora</b> · '+AXC33PUB[c.publico]+' · '+esc(c.tema)+' · Te acompaña '+esc(axc33Guia(c).n)+'</p>'
  +'<h3>Objetivos</h3>'+axc33Ul(c.obj)+'<h3>Materiales</h3>'+axc33Ul(c.mat)
  +'<h3>Referencias del PCIC</h3><dl class="axc33dl"><dt>Funciones</dt><dd>'+esc(P.fun||'')+'</dd><dt>Gramática</dt><dd>'+esc(P.gra||'')+'</dd><dt>Nociones</dt><dd>'+esc(P.noc||'')+'</dd><dt>Referentes culturales</dt><dd>'+esc(P.cul||'')+'</dd></dl>'
  +'<h3>Plan minuto a minuto</h3><table class="axc33pt"><thead><tr><th>Minutos</th><th>Fase</th><th>Qué haces</th></tr></thead><tbody>'+c.pasos.map(p=>{const a=t;t+=p.min;return '<tr><td>'+a+'–'+t+'</td><td>'+esc(p.fase)+'</td><td>'+esc(p.txt)+'</td></tr>'}).join('')+'</tbody></table>'
  +(v?'<h3>Vídeo</h3><p>'+(v.id?'«'+esc(v.titulo)+'» ('+esc(v.canal)+'). '+esc(ytu(v.id)+(v.ini?'&t='+v.ini+'s':''))+((v.ini||v.fin)?' · del '+axc33Mmss(v.ini)+' al '+(v.fin?axc33Mmss(v.fin):'final'):''):'Busca en YouTube «'+esc(v.buscar)+'».')+'</p><p><b>Antes:</b> '+esc((v.antes||[]).join(' '))+'</p><p><b>Durante:</b> '+esc((v.durante||[]).join(' '))+'</p><p><b>Después:</b> '+esc((v.despues||[]).join(' '))+'</p>':'')
  +(A?'<h3>Arrastrar (soluciones)</h3><p>'+esc(A.consigna)+'</p><p><b>A · '+esc(A.a)+':</b> '+A.items.filter(x=>x[1]==='a').map(x=>esc(x[0])).join(' · ')+'</p><p><b>B · '+esc(A.b)+':</b> '+A.items.filter(x=>x[1]==='b').map(x=>esc(x[0])).join(' · ')+'</p>':'')
  +(k?'<h3>Canción</h3>'+(k.enlace?'<p>«'+esc(k.enlace.titulo)+'», '+esc(k.enlace.artista)+'. '+(k.enlace.id?esc(ytu(k.enlace.id)):'Busca en YouTube «'+esc(k.enlace.buscar||k.enlace.titulo)+'».')+'</p>'+axc33Ul(k.actividad):'<p>«'+esc(k.titulo)+'» · Letra: '+esc(k.autor)+', '+esc(k.ano)+' · '+axc33Lic(k)+'. '+esc(k.melodia||'')+'</p>'+axc33Letra(k,'sol')):'')
  +(c.cultura?'<h3>Cultura: '+esc(c.cultura.titulo)+'</h3>'+c.cultura.diapos.map(d=>'<p><b>'+d.ico+' '+esc(d.t)+'.</b> '+esc(d.txt)+'</p>').join('')+'<p><b>Para conversar:</b> '+esc(c.cultura.preguntas.join(' '))+'</p>':'')
  +'<h3>Conversación y cierre</h3>'+axc33Ul(c.conversa)+(c.tarea?'<p><b>Para casa:</b> '+esc(c.tarea)+'</p>':'')+'</article>'};
const axc33AluPaper=c=>{const v=c.video,A=c.arrastra,k=c.cancion,ln='<span class="pl"></span>';let n=0;const h=t=>'<h3>'+(++n)+'. '+t+'</h3>';
 return '<article class="paper axc33p">'+axc33PHead(c,'Hoja del alumnado')+'<p class="pname">Nombre: '+ln+' Fecha: <span class="pl short"></span></p><h2>'+esc(c.t)+'</h2>'
  +(v?h('Vídeo')+'<ol class="pitems">'+[].concat(v.antes||[],v.durante||[],v.despues||[]).map(q=>'<li>'+esc(q)+' '+ln+'</li>').join('')+'</ol>':'')
  +(A?h(esc(A.consigna))+'<div class="pbox">'+axc33Mezcla(A.items.length,c.id).map(i=>'<span>'+esc(A.items[i][0])+'</span>').join('')+'</div><table class="axc33pt axc33pt2"><thead><tr><th>A · '+esc(A.a)+'</th><th>B · '+esc(A.b)+'</th></tr></thead><tbody>'+Array.from({length:Math.ceil(A.items.length/2)+1},()=>'<tr><td></td><td></td></tr>').join('')+'</tbody></table>':'')
  +(k?h('Canción «'+esc(k.enlace?k.enlace.titulo:k.titulo)+'»')+(k.enlace?'<p>'+esc(k.enlace.artista)+'</p><ol class="pitems">'+(k.actividad||[]).map(x=>'<li>'+esc(x)+' '+ln+'</li>').join('')+'</ol>':(k.banco?'<div class="pbox">'+axc33Mezcla(axc33Huecos(c).length,c.id+'b').map(i=>'<span>'+esc(axc33Huecos(c)[i][0])+'</span>').join('')+'</div>':'')+axc33Letra(k,'alu')+'<p class="mini">Letra: '+esc(k.autor)+', '+esc(k.ano)+' · '+axc33Lic(k)+'</p>'):'')
  +(c.cultura?h(esc(c.cultura.titulo))+'<ol class="pitems">'+c.cultura.preguntas.map(q=>'<li>'+esc(q)+' '+ln+'</li>').join('')+'</ol>':'')
  +h('Mis notas para conversar')+'<p class="axc33lines">'+ln+ln+ln+'</p>'+(c.tarea?h('Para casa')+'<p>'+esc(c.tarea)+'</p>':'')+'</article>'};

/* ---------- ficha de una clase ---------- */
const axc33Ficha=c=>{const C=axc33Guia(c),P=c.pcic||{};axc33DDInit(c);if(AXC33CUR!==c)AXC33SL=0;AXC33CUR=c;let t=0;
 const plan='<div class="axc33bar">'+c.pasos.map(p=>{const s=AXC33FASES[p.fase],st=' style="flex:'+p.min+' 1 0;--fc:'+(AXC33FC[p.fase]||'#555')+'"',in_='<b>'+p.min+'′</b><span>'+esc(p.fase)+'</span>';return s&&c[s]?'<button type="button" class="axc33seg" data-act="axc33-ir" data-s="'+s+'"'+st+' aria-label="'+esc(p.fase)+', '+p.min+' minutos. Ir al apartado">'+in_+'</button>':'<span class="axc33seg"'+st+'>'+in_+'</span>'}).join('')+'</div><div class="axc33ticks" aria-hidden="true"><span>0</span><span>15</span><span>30</span><span>45</span><span>60 min</span></div>'
  +'<ol class="axc33pasos">'+c.pasos.map(p=>{const a=t;t+=p.min;return '<li style="--fc:'+(AXC33FC[p.fase]||'#555')+'"><span class="axc33min">'+a+'–'+t+' min</span><b>'+esc(p.fase)+'</b><p>'+esc(p.txt)+'</p></li>'}).join('')+'</ol>';
 return '<article class="axc33f" id="axc33top" style="--c:'+GL[c.lv].c+'" data-k="'+esc(c.id)+'">'
  +'<p class="axc33back"><a class="btn ghost" href="#auxiliares">‹ Todas las clases de una hora</a></p>'
  +'<header class="axc33hd"><p class="axc33kick"><span class="lvb">'+c.lv+'</span><span>Clase de una hora · '+AXC33PUB[c.publico]+' · '+esc(c.tema)+'</span></p><h2>'+esc(c.t)+'</h2>'+(typeof ch20Say==='function'?ch20Say(c.guia,esc(c.saludo)):'<p>'+esc(c.saludo)+'</p>')
  +'<div class="row axc33acts">'+(typeof chHabla==='function'?'<button type="button" class="btn ghost" data-act="axc33-hab">▶ Escuchar a '+esc(C.n)+'</button>':'')+'<button type="button" class="btn" data-act="axc33-pplan">🖨️ Imprimir plan del auxiliar</button><button type="button" class="btn" data-act="axc33-palu">🖨️ Imprimir hoja del alumnado</button><button type="button" class="btn ghost" data-act="axc33-link">🔗 Copiar enlace</button></div></header>'
  +'<section class="axc33sec axc33obj"><div><h3>Objetivos</h3>'+axc33Ul(c.obj)+'</div><div><h3>Materiales</h3>'+axc33Ul(c.mat)+'</div>'
  +'<details class="axc33pcic"><summary>Referencias del PCIC</summary><dl class="axc33dl"><dt>Funciones</dt><dd>'+esc(P.fun||'')+'</dd><dt>Gramática</dt><dd>'+esc(P.gra||'')+'</dd><dt>Nociones</dt><dd>'+esc(P.noc||'')+'</dd><dt>Referentes culturales</dt><dd>'+esc(P.cul||'')+'</dd></dl></details></section>'
  +axc33Sec('plan','Plan minuto a minuto',plan,'⏱️')
  +axc33Video(c)
  +(c.arrastra?axc33Sec('arrastra','Arrastrar','<div id="axc33ddw">'+axc33DDHTML(c)+'</div>','🧩'):'')
  +axc33Cancion(c)+axc33Cultura(c)
  +axc33Sec('conversa','Conversación y cierre','<ul class="axc33ul">'+(c.conversa||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+(c.tarea?'<p class="axc33tarea"><b>Para casa.</b> '+esc(c.tarea)+'</p>':''),'💬')
  +'</article>'};
const axc33HTML=()=>{let h='';try{h=lpCur()||''}catch(e){}const c=h.startsWith('axc-')?axc33Get(h.slice(4)):null;if(!c){AXC33CUR=null;return axc33ListaHTML()}return axc33Ficha(c)};

/* ---------- eventos ---------- */
document.addEventListener('click',ev=>{
 const box=ev.target.closest&&ev.target.closest('.axc33box');
 if(box&&!ev.target.closest('button')&&AXC33DD&&AXC33DD.sel>=0&&Date.now()-AXC33NC>350){axc33Mover(AXC33DD.sel,box.dataset.box);return}
 const b=ev.target.closest&&ev.target.closest('button[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='axt'){let h='';try{h=lpCur()||''}catch(e){}if(h.startsWith('axc-')){try{history.replaceState(history.state,'',LEP?lpPath('auxiliares'):'#auxiliares')}catch(e){}}return}
 if(!a.startsWith('axc33-'))return;const c=AXC33CUR,f=axc33F();
 if(a==='axc33-lv'){f.lv=b.dataset.v;save();renderAux();refo('[data-act="axc33-lv"][data-v="'+f.lv+'"]')}
 else if(a==='axc33-pub'){f.pub=b.dataset.v;save();renderAux();refo('[data-act="axc33-pub"][data-v="'+f.pub+'"]')}
 else if(a==='axc33-hab'){if(c&&typeof chHabla==='function')chHabla(c.guia,c.saludo,{el:$('.axc33hd .ch20say')})}
 else if(a==='axc33-ir'){const s=document.getElementById('axc33-s-'+b.dataset.s);if(s){s.scrollIntoView({behavior:'smooth',block:'start'});const hh=s.querySelector('h3');if(hh){hh.tabIndex=-1;hh.focus({preventScroll:true})}}}
 else if(a==='axc33-vid'){const sc=b.parentElement;if(!sc)return;const p='autoplay=1&rel=0&modestbranding=1'+(+b.dataset.s?'&start='+(+b.dataset.s):'')+(+b.dataset.e?'&end='+(+b.dataset.e):'');sc.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.dataset.y)+'?'+p+'" title="'+esc(b.dataset.t)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';const fr=sc.querySelector('iframe');if(fr)fr.focus()}
 else if(a==='axc33-sel'){if(Date.now()-AXC33NC<350||!AXC33DD||!c)return;const i=+b.dataset.i;AXC33DD.sel=AXC33DD.sel===i?-1:i;AXC33DD.msg=AXC33DD.sel<0?'':'Has elegido «'+c.arrastra.items[i][0]+'». Ahora toca una caja o pulsa A o B.';axc33DDDraw(i)}
 else if(a==='axc33-mv')axc33Mover(+b.dataset.i,b.dataset.to);
 else if(a==='axc33-put'){if(AXC33DD&&AXC33DD.sel>=0)axc33Mover(AXC33DD.sel,b.dataset.to)}
 else if(a==='axc33-chk')axc33Chk();
 else if(a==='axc33-rst'){if(!c)return;AXC33DD=null;axc33DDInit(c);axc33DDDraw();const f1=$('#axc33ddw .axc33tk');if(f1)f1.focus({preventScroll:true})}
 else if(a==='axc33-bw'){const G=$$('#axc33letra .axc33gap');let g=AXC33GAP&&G.includes(AXC33GAP)&&!AXC33GAP.value.trim()?AXC33GAP:G.find(x=>!x.value.trim());if(!g){toast('Todos los huecos tienen ya una palabra.');return}g.value=b.dataset.w;g.classList.remove('ok','bad','casi');AXC33GAP=null;axc33BancoSync();const nx=G.find(x=>!x.value.trim());(nx||g).focus({preventScroll:true})}
 else if(a==='axc33-gchk')axc33GapChk(false);
 else if(a==='axc33-gsol')axc33GapChk(true);
 else if(a==='axc33-gsay'){if(c&&c.cancion&&c.cancion.letra)speak(c.cancion.letra.filter(Boolean).map(v=>v.replace(/\{([^{}|]+)[^{}]*\}/g,'$1')).join('\n'))}
 else if(a==='axc33-sl')axc33SlGo(+b.dataset.d);
 else if(a==='axc33-ssay'){if(c&&c.cultura){const d=c.cultura.diapos[AXC33SL];speak(d.t+'. '+d.txt)}}
 else if(a==='axc33-proy'){if(!c||!c.cultura)return;AXC33PZ={c,i:Math.min(AXC33SL+1,c.cultura.diapos.length)};axc33PzDraw();try{const d=document.getElementById('axc33pz');if(d.requestFullscreen){const r=d.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}}catch(e){}}
 else if(a==='axc33-pzg')axc33PzGo(+b.dataset.d);
 else if(a==='axc33-pzx')axc33PzClose();
 else if(a==='axc33-pplan'){if(c){PZ={html:axc33PlanPaper(c)};drawPZ()}}
 else if(a==='axc33-palu'){if(c){PZ={html:axc33AluPaper(c)};drawPZ()}}
 else if(a==='axc33-link'){if(!c)return;const u=axc33Url(c.id);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(()=>toast('Enlace copiado: '+u),()=>copy(u));else copy(u)}
});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='axc33q'){axc33F().q=t.value.slice(0,60);save();const r=$('#axc33res');if(r)r.innerHTML=axc33Res()}else if(t.classList&&t.classList.contains('axc33gap')){t.classList.remove('ok','bad','casi');axc33BancoSync()}});
document.addEventListener('change',ev=>{const t=ev.target;if(t.id==='axc33tema'){axc33F().tema=t.value;save();const r=$('#axc33res');if(r)r.innerHTML=axc33Res()}});
document.addEventListener('focusin',ev=>{const t=ev.target;if(t.classList&&t.classList.contains('axc33gap'))AXC33GAP=t});
document.addEventListener('keydown',ev=>{const t=ev.target;if(ev.key==='Enter'&&t.classList&&t.classList.contains('axc33gap')){ev.preventDefault();axc33GapChk(false)}});
