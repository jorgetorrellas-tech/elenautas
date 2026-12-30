/* ELEnautas · Navegación por universos y azulejos de la portada */
/* ===== v9: universos con subpestañas, portada de cinco azulejos, Literatura y Profes ===== */
const HUB={
 lit:{n:'Literatura',v:[['literatura','Literatura'],['itinerarios','Lecturas por niveles'],['autores','Autores y épocas'],['teatro','Teatro'],['actuales','Escritores actuales'],['guinea','Guinea Ecuatorial'],['refranero','Refranero']],x:['unidad']},
 cine:{n:'Cine',v:[['cine','Películas'],['fonoteca','Vídeos y audio']],x:['pelicula']},
 mus:{n:'Música',v:[['musica','Canciones y cantantes'],['folcloricas','Copla y folclóricas']],x:['cancion','artista']},
 len:{n:'Lengua',v:[['gramatica','Gramática cognitiva'],['contrastiva','Gramática contrastiva'],['pronunciacion','Pronunciación'],['lengua','Historia, léxico y fonética'],['variedades','Variedades del español'],['lenguas','Lenguas del mundo hispánico']]},
 pai:{n:'Países',v:[['paises','Países']]},
 niv:{n:'Niveles',v:[['niveles','Niveles']]},
 auto:{n:'Aprende solo',v:[['autoaprendizaje','Autoaprendizaje']]},
 dele:{n:'Exámenes',v:[['dele','DELE de A1 a C2'],['escolares','DELE para escolares'],['siele','SIELE'],['ccse','CCSE']],x:['examen']},
 arte:{n:'Arte',v:[['arte','Historia del Arte']]},
 acc:{n:'Accesibilidad',v:[['accesible','Personas ciegas'],['senas','ELE y lengua de signos']]},
 pro:{n:'Profes',v:[['profes','Profes'],['tareas','Tareas con ficha'],['alfabetizacion','Alfabetización'],['materiales','Materiales y fichas'],['auxiliares','Auxiliares'],['lectores','Lectores'],['efe','Fines específicos'],['profesorado','Guía del profesorado']],x:['ficha','tarea']},
 mi:{n:'Mi espacio',v:[['misiones','Misiones'],['taller','Taller'],['pasaporte','Pasaporte'],['sugerencias','Sugerencias']]}};
const hubOf=v=>Object.keys(HUB).find(k=>HUB[k].v.some(x=>x[0]===v)||(HUB[k].x||[]).includes(v))||'';
const hubNav=v=>{const k=hubOf(v);$$('.nav a').forEach(a=>{if(a.dataset.h===(k||v))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(!k||HUB[k].v.length<2)return;const view=$('.view[data-view="'+v+'"]');if(!view)return;let n=$('.hubnav',view);
 if(!n){const w=document.createElement('div');w.className='wrap hubwrap';w.innerHTML='<nav class="subtabs hubnav" aria-label="Apartados de '+HUB[k].n+'"></nav>';const fz=$('.fz',view);if(fz)fz.after(w);else view.prepend(w);n=$('.hubnav',w)}
 n.innerHTML='<span class="hubk" aria-hidden="true">'+HUB[k].n+'</span>'+HUB[k].v.map(x=>'<a href="#'+x[0]+'"'+(x[0]===v?' aria-current="page"':'')+'>'+x[1]+'</a>').join('')};
/* Azulejos de la portada */
const AZI={
 leer:'<path d="M58 72c14-8 28-8 42 2v52c-14-10-28-10-42-2zM142 72c-14-8-28-8-42 2v52c14-10 28-10 42-2z" fill="#fff"'+GST+'/><path d="M68 88h22M68 100h22M110 88h22M110 100h22" stroke="#2a2340" stroke-width="2"/>',
 ver:'<rect x="58" y="86" width="84" height="50" rx="6" fill="#fff"'+GST+'/><path d="M58 70l80-14 4 22-80 14z" fill="#2a2340"'+GST+'/><path d="M74 67l8 14M96 63l8 14M118 59l8 14" stroke="#fff" stroke-width="5"/><path d="M90 100v24l22-12z" fill="#e4002b"/>',
 escuchar:'<circle cx="86" cy="118" r="22" fill="#fff"'+GST+'/><circle cx="104" cy="98" r="16" fill="#fff"'+GST+'/><circle cx="90" cy="112" r="6" fill="#2a2340"/><path d="M104 94l30-32" stroke="#2a2340" stroke-width="7" stroke-linecap="round"/><rect x="128" y="50" width="14" height="18" rx="3" fill="#2a2340" transform="rotate(42 135 59)"/>',
 entender:'<text x="100" y="128" text-anchor="middle" font-size="68" font-weight="800" fill="#fff" stroke="#2a2340" stroke-width="3" paint-order="stroke">Ñ</text>',
 practicar:'<rect x="66" y="58" width="58" height="76" rx="6" fill="#fff"'+GST+'/><path d="M76 78h38M76 92h38M76 106h26" stroke="#2a2340" stroke-width="2.2"/><path d="M118 128l22-40 9 5-22 40-11 5z" fill="#ffd200"'+GST+'/>'};
const AZU=[['leer','Leer','Lecturas, autores, puentes culturales, países, teatro y textos académicos','#1f3fae','#ffd200'],['ver','Ver','Películas, museos, obras de arte, infografías y presentaciones','#2a2340','#00b5d6'],['escuchar','Escuchar','Canciones, pódcasts, dictados, flamenco y ritmos de América','#e4002b','#ffc400'],['entender','Entender','Gramática, la lengua por dentro, variedades, lenguas en contacto y AICLE','#0f8a4c','#ffd200'],['practicar','Practicar','Clases temáticas, tareas, juegos, misiones, exámenes y EFE','#9b3fd1','#ff3d8b']];
const azSVG=(id,c1,c2)=>{let p='';for(let k=0;k<8;k++)p+='<ellipse cx="100" cy="46" rx="13" ry="26" fill="'+c2+'" transform="rotate('+(k*45)+' 100 100)"/>';
 return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><rect width="200" height="200" rx="16" fill="'+c1+'"/><circle cx="0" cy="0" r="44" fill="'+c2+'"/><circle cx="200" cy="0" r="44" fill="'+c2+'"/><circle cx="0" cy="200" r="44" fill="'+c2+'"/><circle cx="200" cy="200" r="44" fill="'+c2+'"/><circle cx="0" cy="0" r="26" fill="#fff"/><circle cx="200" cy="0" r="26" fill="#fff"/><circle cx="0" cy="200" r="26" fill="#fff"/><circle cx="200" cy="200" r="26" fill="#fff"/><path d="M100 14L186 100 100 186 14 100z" fill="none" stroke="#fff" stroke-width="4"/>'+p+'<circle cx="100" cy="100" r="54" fill="'+c1+'" stroke="#fff" stroke-width="5"/>'+AZI[id]+'<rect x="4" y="4" width="192" height="192" rx="13" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6" opacity=".55"/></svg>'};
const renderAz=()=>{const azg=$('#azg');if(!azg)return;azg.innerHTML=AZU.map(z=>'<article class="azu" style="--c:'+z[3]+'"><div class="azimg">'+azSVG13(z[0],z[3],z[4])+'</div><h2>'+z[1]+'</h2><p>'+z[2]+'</p><div class="azlv" role="group" aria-label="'+z[1]+': elige tu nivel">'+GLS.map(l=>'<button type="button" data-act="hz" data-u="'+z[0]+'" data-l="'+l+'" style="--c:'+GL[l].c+'" aria-pressed="'+(S.hu===z[0]&&S.hl===l?'true':'false')+'" aria-label="'+z[1]+', nivel '+l+'">'+l+'</button>').join('')+'</div></article>').join('');renderAzP(false)};
const fsent=t=>{t=String(t||'');const m=t.match(/^.{20,150}?[.:;](\s|$)/);return m?m[0].trim():(t.length>150?t.slice(0,147).replace(/\s\S*$/,'')+'…':t)};
const azData=(u,lv)=>{const up=LVN[lv],C=[],X=[];let note='';
 if(u==='leer'){let L=U.filter(x=>x.lv===lv);if(!L.length){L=U.filter(x=>x.lv===(lv==='A1'?'A2':'C1'));note=lv==='A1'?'Las lecturas de ELEnautas empiezan en A2: estas son las más accesibles para leer con ayuda del glosario y la voz.':'En C2, lee las obras de C1 completas y sin glosario, y sigue con los escritores actuales y el teatro del siglo XX.'}
  L.forEach(x=>C.push([x.obra,x.autor+' · '+x.pais+' · '+x.anio,x.gen+'. '+x.foco+'.','#u-'+x.id,x.lv]));
  X.push(['Autores y épocas','#autores'],['Refranero','#refranero']);if(up>=3)X.push(['Teatro del siglo XX','#teatro'],['Guinea Ecuatorial','#guinea']);if(up>=4)X.push(['Escritores actuales','#actuales']);X.push(['Todo Literatura','#literatura'])}
 else if(u==='ver'){let L=FILMS.filter(f=>f.lv===lv);if(!L.length){L=FILMS.filter(f=>f.lv===(lv==='A1'?'A2':'C1'));note=lv==='A1'?'La película más accesible es un cortometraje de animación casi sin palabras: perfecto para empezar.':'En C2, mira las películas de C1 en versión original sin subtítulos y compara con la novela cuando la haya.'}
  L.forEach(f=>C.push([f.t,f.dir+' · '+f.pais+' · '+f.y,f.gen+'.','#f-'+f.id,f.lv]));X.push(['Vídeos y audio','#fonoteca'],['Todo Cine','#cine'])}
 else if(u==='escuchar'){(MUS[lv]||[]).forEach((m,i)=>C.push([m[0],m[1]+' · '+m[2]+' · '+m[3],'Lengua: '+m[4]+'.','#can-'+lv+'-'+i,lv]));X.push(['Cantantes del mundo hispano','#musica']);if(up>=3)X.push(['Copla y folclóricas','#folcloricas'])}
 else if(u==='entender'){GC.filter(g=>g.lv===lv).forEach(g=>C.push([g.t,'Gramática cognitiva',fsent(g.i),'#gc-'+g.id,lv]));X.push(['Gramática contrastiva','#contrastiva'],['Pronunciación','#pronunciacion'],['Historia, léxico y fonética','#lengua']);if(up>=3)X.push(['Variedades del español','#variedades'])}
 else{TAR.filter(t=>t.lv===lv).forEach(t=>C.push(['Tarea: '+t.t,t.amb+' · '+tkMin(t)+' min',t.mcer,'#tarea-'+t.id,lv]));(MAT[lv]||[]).forEach((a,i)=>C.push([a[1],a[0]+' · '+a[2]+' · '+a[3]+' min',a[5],'#ficha-'+lv+'-'+i,lv]));X.push(['Materiales de '+lv,'#mat-'+lv]);if(up<=4)X.push(['Fichas de auxiliares','#auxiliares']);if(up>=3)X.push(['Fines específicos','#efe'])}
 return {C,X,note}};
const renderAzP=focus=>renderAzP19(focus);const renderAzP0=focus=>{const o=$('#azp');if(!o)return;const z=AZU.find(x=>x[0]===S.hu),lv=S.hl;
 if(!z||!GL[lv]){o.innerHTML='<p class="azhint">Pulsa un nivel en cualquiera de los cinco azulejos y aquí aparecerán sus materiales.</p>';return}
 const {C,X,note}=azData(z[0],lv);
 o.innerHTML='<section class="azpanel" style="--c:'+z[3]+';--l:'+GL[lv].c+'" aria-labelledby="azh"><div class="azph"><h2 id="azh" tabindex="-1">'+z[1]+' · '+lv+' <span>'+GL[lv].n+'</span></h2><p class="mini">'+C.length+' materiales</p></div>'+(note?'<p class="aznote">'+note+'</p>':'')
 +'<div class="azcards">'+C.map(c=>'<a class="azc" href="'+c[3]+'"><span class="azcl" style="--c:'+GL[c[4]].c+'">'+c[4]+'</span><h3>'+c[0]+'</h3><p class="mini">'+c[1]+'</p><p>'+c[2]+'</p></a>').join('')+'</div>'
 +'<div class="azx"><span class="mini"><b>También:</b></span>'+X.map(x=>'<a class="btn ghost" href="'+x[1]+'">'+x[0]+'</a>').join('')+'</div></section>';
 if(focus){const h=$('#azh');if(h){h.scrollIntoView({behavior:'smooth',block:'start'});h.focus({preventScroll:true})}}};
