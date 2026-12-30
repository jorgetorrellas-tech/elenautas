/* ELEnautas · Direcciones propias de cada página, títulos y resúmenes para buscadores */
/* ===== Direcciones propias por página =====
   En la versión con servidor (window.ELEPATHS) cada apartado tiene su dirección real: /clases/..., /gramatica/..., /infografias/...
   En la versión de Claude se siguen usando las direcciones con #. */
const LEP=!!(window.ELEPATHS&&window.history&&history.pushState&&/^https?:$/.test(location.protocol));
const LPPRE=[['tema-','clases'],['ig-','infografias'],['gc-','gramatica'],['efe-','efe'],['u-','lecturas'],['f-','cine'],['pa-','paises'],['pr-','presentaciones'],['axc-','clases-de-una-hora'],['g-','gramatica-visual'],['n-','itinerarios'],['m-','misiones'],['dele-','dele'],['auto-','autoaprendizaje'],['alf-','alfabetizacion'],['tarea-','tareas'],['can-','canciones'],['art-','artistas'],['nivel-','niveles'],['ficha-','fichas-de-aula'],['mus-','musica'],['mat-','materiales'],['fg-','fichas'],['gal-','arte'],['pue-','puentes'],['acg-','academico'],['palo-','flamenco'],['ritmo-','ritmos'],['on-','clases-online'],['cv-','conversacion'],['gf-','gramatica-funcional'],['gi-','gramatica-inductiva'],['com-','comics'],['err-','errores'],['conv-','conversar'],['pod-','podcast'],['dic-','dictado'],['aic-','aicle'],['elh-','herencia'],['lnp-','lengua'],['lcx-','lenguas-contacto'],['mu-','museos'],['vid-','videos']].sort((a,b)=>b[0].length-a[0].length);
const LPVA={temas:'clases'},LPVR={clases:'temas'};
const lpSlug=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,70).replace(/-+$/,'')||'pagina';
let LPSL=null;
const lpSlugs=()=>{if(LPSL)return LPSL;const T={},TR={},I={},IR={},uniq=(R,base)=>{let s=base,n=2;while(R[s])s=base+'-'+(n++);return s};
 TMS.forEach(t=>{const s=uniq(TR,lpSlug(t.t));T[t.id]=s;TR[s]=t.id});
 const A=IGALL();Object.keys(A).forEach(k=>{const s=uniq(IR,lpSlug(A[k].t));I[k]=s;IR[s]=k});
 return LPSL={T,TR,I,IR}};
const lpIsRoute=h=>!!h&&(h==='inicio'||h==='clase'||VIEWS.includes(h)||LPPRE.some(p=>h.startsWith(p[0])&&h.length>p[0].length));
const lpPath=h=>{if(!h||h==='inicio')return '/';for(const [pre,seg] of LPPRE)if(h.startsWith(pre)){let id=h.slice(pre.length);if(pre==='tema-')id=lpSlugs().T[id]||id;else if(pre==='ig-')id=lpSlugs().I[id]||id;return '/'+seg+'/'+encodeURIComponent(id)}return '/'+encodeURIComponent(LPVA[h]||h)};
const lpFromPath=p=>{let s='';try{s=decodeURIComponent(p||'/')}catch(e){s=p||'/'}s=s.replace(/\/+$/,'');if(!s||s==='/index.html')return 'inicio';const P=s.slice(1).split('/');if(P.length===1)return LPVR[P[0]]||P[0];if(P.length!==2)return 'inicio';const x=LPPRE.find(q=>q[1]===P[0]);if(!x)return 'inicio';let id=P[1];if(x[0]==='tema-')id=lpSlugs().TR[id]||id;else if(x[0]==='ig-')id=lpSlugs().IR[id]||id;return x[0]+id};
const lpHash=()=>{try{return decodeURIComponent((location.hash||'').slice(1))}catch(e){return (location.hash||'').slice(1)}};
const lpCur=()=>{const hh=lpHash();if(!LEP)return hh;if(hh&&lpIsRoute(hh))return hh;return lpFromPath(location.pathname)};
/* al principio de route(): las anclas internas (#main) no cambian de página; las direcciones antiguas con # se convierten en direcciones reales */
const lpSkip=()=>{if(!LEP)return false;const hh=lpHash();if(!hh)return false;if(lpIsRoute(hh)){try{history.replaceState(history.state,'',lpPath(hh))}catch(e){}return false}return true};
const lpGo=h=>{const p=lpPath(h);if(p!==location.pathname||location.hash)history.pushState(null,'',p);route()};
const lpFix=root=>{if(!LEP||!root||!root.querySelectorAll)return;const L=root.matches&&root.matches('a[href^="#"]')?[root]:[];L.concat([...root.querySelectorAll('a[href^="#"]')]).forEach(a=>{let hh=a.getAttribute('href').slice(1);try{hh=decodeURIComponent(hh)}catch(e){}if(lpIsRoute(hh))a.setAttribute('href',lpPath(hh))})};
const lpCut=(s,n)=>{s=String(s||'').replace(/\s+/g,' ').trim();n=n||158;if(s.length<=n)return s;const c=s.slice(0,n-1),r=c.slice(0,Math.max(c.lastIndexOf(' '),n-30)).replace(/[,;:·\s]+$/,'');return /[.!?…]$/.test(r)?r:r+'…'};
const lpTxt=el=>{if(!el)return '';const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),a=[];let n;while((n=w.nextNode()))a.push(n.nodeValue);return a.join(' ').replace(/\s+/g,' ').replace(/\s+([,.;:!?»)])/g,'$1').replace(/([«(¿¡])\s+/g,'$1').trim()};
/* título y descripción propios de cada página */
const lpMeta=h=>{h=h||lpCur()||'inicio';const id=p=>h.slice(p.length),pick=(T,D)=>{D=String(D||'').trim();if(D.length<70)D=(D?D.replace(/([^.!?…])$/,'$1.')+' ':'')+'Material de ELEnautas para aprender y enseñar español, con actividades y explicaciones.';return {t:T,d:lpCut(D)}};
 try{
  if(h.startsWith('tema-')&&TMM[id('tema-')]){const x=TMM[id('tema-')];return pick(x.t+' · Clase de español '+x.lv,'Clase completa de español '+x.lv+' sobre '+x.t.replace(/^[¡¿]/,'').toLowerCase()+': '+x.fun+'. Con vídeo, lectura, gramática, ejercicios interactivos, juego, infografía y ficha para imprimir.')}
  if(h.startsWith('ig-')&&IGALL()[id('ig-')]){const o=IGALL()[id('ig-')];return pick('Infografía: '+o.t+(o.lv&&o.lv.length<4?' ('+o.lv+')':''),'Infografía para la clase de español'+(o.lv?' ('+o.lv+')':'')+' sobre '+o.t+': '+(o.voc?'vocabulario, ':'')+(o.gram?'gramática, ':'')+'frases útiles y un dato cultural. Descárgala gratis en PNG o SVG.')}
  if(h.startsWith('gc-')){const g=gcGet(id('gc-'));if(g)return pick(g.t+' · Gramática de español '+g.lv,xStrip(g.i)+' Explicación con imágenes, usos, ejemplos y ejercicios con corrección.')}
  if(h.startsWith('efe-')){const a=EFE.find(e=>e.id===id('efe-'));if(a)return pick(a.t+' · Español con fines específicos','Español para fines específicos: '+a.t.toLowerCase()+' ('+a.lv+'). Treinta actividades: fichas para imprimir, ejercicios interactivos, simulaciones con tarjetas de rol, juegos e infografías.')}
  if(h.startsWith('u-')&&UM[id('u-')]){const u=UM[id('u-')];return pick(u.obra+', de '+u.autor+' · Lectura de español '+u.lv,'Lectura adaptada de '+u.obra+' ('+u.autor+') para estudiantes de español de nivel '+u.lv+': texto con glosario, contexto, gramática y actividades.')}
  if(h.startsWith('f-')&&FM2[id('f-')]){const f=FM2[id('f-')];return pick(f.t+' ('+f.y+') · Cine en español '+f.lv,f.sin)}
  if(h.startsWith('pa-')&&PAIM[id('pa-')]){const p=PAIM[id('pa-')];return pick(p.n+' · Países hispanohablantes',p.hist||(p.n+': historia, lenguas, música, gastronomía, literatura y cine.'))}
  if(h.startsWith('on-')&&ONM[h]){const a=ONM[h];return pick(a[1]+' · Clase online de español '+a[2],'Clase online gamificada de español, nivel '+a[2]+': '+a[5]+'. Presentación a pantalla completa, PowerPoint descargable, retos por equipos, juego y tarea en grupo.')}
  if(h.startsWith('cv-')&&CVM[h]){const a=CVM[h];return pick(a[1]+' · Clase de conversación en español '+a[2],'Clase online de conversación en español, nivel '+a[2]+': tarjetas de conversación, juego de rol, debate («'+a[9]+'»), juego y tarea en grupo.')}
  if(h.startsWith('gf-')&&GFM[h]){const g=GFM[h];return pick(g[2]+' · Gramática funcional del español','Cómo '+g[2].toLowerCase()+' en español: exponentes de A1 a C2, ejercicios en situaciones, juego de rol y tarea en grupo.')}
  if(h.startsWith('com-')){const m=cm30Meta(h);if(m)return pick(m.t,m.d)}
  if((h==='errores'||h.startsWith('err-'))&&typeof pn35ErrMeta==='function'){const m=pn35ErrMeta(h);if(m)return pick(m.t,m.d)}
  if((h==='conversar'||h.startsWith('conv-'))&&typeof cv36Meta==='function'){const m=cv36Meta(h);if(m)return pick(m.t,m.d)}
  if(h.startsWith('vid-')&&typeof vd34Meta==='function'){const m=vd34Meta(h);if(m)return pick(m.t,m.d)}
  if(h.startsWith('gi-')&&GIM[id('gi-')]){const g=GIM[id('gi-')];return pick(giT(g)+' · Gramática inductiva '+giLv(g),'Descubre la regla de «'+giT(g)+'» (nivel '+giLv(g)+', PCIC): observa frases reales, responde preguntas, formula la regla y practica con '+gi28Items(g).length+' ejercicios, audio, dictado, vídeo y un contrarreloj.')}
  if(h.startsWith('pod-')&&PODM[id('pod-')]){const e=PODM[id('pod-')];return pick(e.t+' · Pódcast para aprender español '+e.lv,'Pódcast de español de nivel '+e.lv+(e.te?' sobre '+e.te.toLowerCase():'')+': '+e.tm+'. Con audio, transcripción, vocabulario, preguntas y programación para el aula.')}
  if(h.startsWith('dic-')&&DICM[id('dic-')]){const d=DICM[id('dic-')];return pick(d.t+' · Dictado de español '+d.lv,'Dictado de español de nivel '+d.lv+' con audio y corrección automática. Se practica: '+String(d.f).toLowerCase()+'.')}
  if(h.startsWith('aic-')){const u=AIU.find(x=>x.id===id('aic-'));if(u)return pick(u.t+' · AICLE / CLIL en español '+u.lv,'Unidad AICLE de '+u.m+' en español (nivel '+u.lv+'): '+u.obj+' Con vocabulario, actividades, juego de rol y programación.')}
  if(h.startsWith('elh-')){const x=ELH.find(y=>y[0]===id('elh-'));if(x)return pick(x[5]+' · Español como lengua de herencia','Actividad de español como lengua de herencia para '+ELHE[x[1]][0].toLowerCase()+' ('+ELHE[x[1]][1]+'), nivel '+x[2]+': '+x[6])}
  if(h.startsWith('lnp-')){let x=null,k='';Object.keys(LNP).forEach(q=>{const y=LNP[q].find(z=>z.id===id('lnp-'));if(y){x=y;k=q}});if(x)return pick(x.t+' · '+((LNT.find(y=>y[0]===k)||['','',''])[1])+' para la clase de español','Programación de aula de nivel '+x.lv+' ('+x.min+' minutos): '+x.tx)}
  if(/^lcx-/.test(h)){const [,k,lv]=h.split('-'),l=LCXM[k];if(l)return pick(l[1]+' · Unidad '+lv,l[1]+' ('+l[2]+'): '+l[3])}
  if(h.startsWith('mu-')&&ARMM[id('mu-')]){const m=ARMM[id('mu-')];return pick(m[1]+' · Museo para la clase de español',m[1]+' ('+m[2]+'): '+m[9]+' Obras destacadas con su historia y tareas de A1 a C2.')}
  if(h.startsWith('axc-')&&typeof axc33Get==='function'&&axc33Get(id('axc-'))){const c=axc33Get(id('axc-'));return pick(c.t+' · Clase de una hora para auxiliares '+c.lv,'Clase de español de una hora para auxiliares de conversación (nivel '+c.lv+', '+String(AXC33PUB[c.publico]||'').toLowerCase()+'): '+c.obj.join(' ')+' Con plan minuto a minuto, vídeo, ejercicio de arrastrar, canción, presentación cultural y hojas para imprimir.')}
  if(h.startsWith('pr-')){const p=PRES.find(x=>x[0]===id('pr-'));if(p)return pick(p[1]+' · Presentación para la clase de español','Presentación para auxiliares y profesores de español: '+p[1]+'.')}
  if(h.startsWith('g-')&&FM[id('g-')]){const g=FM[id('g-')];return pick(g.t+' · Gramática visual',g.idea||g.t)}
  if(h.startsWith('dele-')&&DLXM[id('dele-')]){const d=DLXM[id('dele-')];return pick(d.n+' · Examen y simulacro','Cómo es el '+d.n+': pruebas, tiempos, calificación y consejos, con simulacro y tareas de práctica.')}
  if(h.startsWith('alf-')&&ALFM[id('alf-')]){const a=ALFM[id('alf-')];return pick(a.t+' · Alfabetización en español','Actividad de alfabetización en español para personas adultas: '+a.t.toLowerCase()+'. '+(a.obj||'')+' '+(a.how||''))}
  if(h.startsWith('tarea-')&&TARM[id('tarea-')]){const t=TARM[id('tarea-')];return pick(t.t+' · Tarea de español '+t.lv,t.fin||t.mcer||t.t)}
  if(/^can-(A1|A2|B1|B2|C1|C2)-\d+$/.test(h)){const [lv,i]=id('can-').split('-'),m=MUS[lv]&&MUS[lv][+i];if(m)return pick(m[0]+' ('+m[1]+') · Canción para la clase de español '+lv,'Ficha de la canción «'+m[0]+'», de '+m[1]+' ('+m[2]+', '+m[3]+'), para la clase de español de nivel '+lv+': '+m[4]+'. '+m[5])}
  if(/^art-\d+$/.test(h)&&CANT[+id('art-')]){const c=CANT[+id('art-')];return pick(c[0]+' · Música en español',c[4]||c[0])}
  if(/^nivel-(A1|A2|B1|B2|C1|C2)$/.test(h)){const l=id('nivel-');return pick('Español nivel '+l+' · Materiales y actividades','Todo lo que corresponde al nivel '+l+' del MCER: gramática, lecturas, canciones, películas, clases temáticas y ejercicios con corrección.')}
  if(/^ficha-(A1|A2|B1|B2|C1|C2)-\d+$/.test(h)){const [lv,i]=id('ficha-').split('-'),a=MAT[lv]&&MAT[lv][+i];if(a)return pick(a[1]+' · Actividad de español '+lv,'Actividad de aula de español de nivel '+lv+' ('+String(a[0]).toLowerCase()+', '+String(a[2]).toLowerCase()+', '+a[3]+' minutos): '+(a[5]||a[1]))}
  if(/^n-(a2|b1|b2|c1)$/.test(h))return pick('Itinerario de lectura '+id('n-').toUpperCase()+' · Literatura en español','Itinerario de lecturas literarias para el nivel '+id('n-').toUpperCase()+': textos adaptados con glosario, contexto, gramática y actividades.');
  if(h==='clase')return pick('Clase exprés: tu clase de español en un minuto','Elige nivel, duración y foco, y ELEnautas compone una sesión completa de español paso a paso, lista para el aula.');
  if(/^mus-(A1|A2|B1|B2|C1|C2)$/.test(h))return pick('Canciones para aprender español '+id('mus-'),'Canciones en español para el nivel '+id('mus-')+' con su ficha didáctica, gramática y tarea.');
  if(/^mat-(A1|A2|B1|B2|C1|C2)$/.test(h))return pick('Actividades de aula de español '+id('mat-'),'Cincuenta actividades de aula de nivel '+id('mat-')+' con tiempo, agrupación y explicación, listas para imprimir.');
  if(h.startsWith('fg-')&&FCHM[id('fg-')]){const f=FCHM[id('fg-')];return pick(f.t+' · Ficha de gramática '+f.lv,(f.sub||f.t)+'. Explicación, diez actividades y versión para imprimir.')}
  if(h.startsWith('gal-')&&GALM[id('gal-')]){const g=GALM[id('gal-')];return pick(g.t+', de '+g.a+' · Arte en la clase de español','Actividad de arte para la clase de español con «'+g.t+'» ('+g.a+', '+g.y+'): vocabulario, descripción y debate.')}
  if(h.startsWith('pue-')&&PUEM[id('pue-')]){const p=PUEM[id('pue-')];return pick(p.t+' · Puentes culturales',p.sub||p.t)}
  if(h.startsWith('acg-')&&ACGM[id('acg-')]){const a=ACGM[id('acg-')];return pick(a.t+' · Español académico',a.d||a.t)}
  if(h.startsWith('palo-')&&FLPM[id('palo-')]){const p=FLPM[id('palo-')];return pick(p.t+' · Palo flamenco',p.car||p.t)}
  if(h.startsWith('ritmo-')&&RITM[id('ritmo-')]){const r=RITM[id('ritmo-')];return pick(r.T+' · Ritmos de América',r.h||r.T)}
 }catch(e){}
 const v=document.querySelector('.view:not([hidden])'),h1=v&&v.querySelector('h1'),T=lpTxt(h1)||TIT[h]||'ELEnautas';
 const p=v&&[...v.querySelectorAll('p')].find(x=>!x.closest('.ttsbar,.hubnav,.bcrumb,nav,.mini')&&lpTxt(x).length>60);
 return pick(h==='inicio'?'ELEnautas · Aprende y enseña español de A1 a C2':T,h==='inicio'?'Clases temáticas, gramática con imágenes, literatura, cine, música, países, EFE, exámenes DELE y SIELE, juegos e infografías para aprender y enseñar español de A1 a C2.':lpTxt(p)||T)};
const lpSetMeta=(name,val,prop)=>{const sel=prop?'meta[property="'+name+'"]':'meta[name="'+name+'"]';let m=document.head.querySelector(sel);if(!m){m=document.createElement('meta');m.setAttribute(prop?'property':'name',name);document.head.appendChild(m)}m.setAttribute('content',val)};
const lpApplyMeta=()=>{const h=lpCur()||'inicio',m=lpMeta(h),t=/ELEnautas/.test(m.t)?m.t:m.t+' · ELEnautas';document.title=t;if(!LEP)return;lpSetMeta('description',m.d);lpSetMeta('og:title',t,1);lpSetMeta('og:description',m.d,1);lpSetMeta('og:url',location.origin+lpPath(h),1);
 let c=document.head.querySelector('link[rel="canonical"]');if(!c){c=document.createElement('link');c.rel='canonical';document.head.appendChild(c)}c.href=location.origin+lpPath(h)};
/* lista de todas las páginas (para el mapa del sitio de la versión Node) */
const lpAllRoutes=()=>{const R=['inicio'],add=x=>{if(!R.includes(x))R.push(x)};
 VIEWS.filter(v=>!['inicio','tema','unidad','pelicula','examen','tarea','cancion','artista','ficha','infografia'].includes(v)).forEach(add);add('clase');
 TMS.forEach(t=>add('tema-'+t.id));Object.keys(IGALL()).forEach(k=>add('ig-'+k));GC.forEach(g=>add('gc-'+g.id));EFE.forEach(e=>add('efe-'+e.id));
 Object.keys(UM).forEach(k=>add('u-'+k));Object.keys(FM2).forEach(k=>add('f-'+k));Object.keys(PAIM).forEach(k=>add('pa-'+k));PRES.forEach(p=>add('pr-'+p[0]));Object.keys(FM).forEach(k=>add('g-'+k));
 ['a2','b1','b2','c1'].forEach(n=>add('n-'+n));Object.keys(DLXM).forEach(k=>add('dele-'+k));Object.keys(ALFM).forEach(k=>add('alf-'+k));Object.keys(TARM).forEach(k=>add('tarea-'+k));
 GLS.forEach(l=>{(MUS[l]||[]).forEach((m,i)=>add('can-'+l+'-'+i));(MAT[l]||[]).forEach((m,i)=>add('ficha-'+l+'-'+i));add('nivel-'+l);add('mus-'+l);add('mat-'+l)});
 CANT.forEach((c,i)=>add('art-'+i));ONL.forEach(a=>add(a[0]));CVL.forEach(a=>add(a[0]));GFL.forEach(g=>add(g[0]));GIND.forEach(g=>add('gi-'+g.id));cm30Routes().forEach(r=>add(r));PODE.forEach(e=>add('pod-'+e.id));DIC.forEach(d=>add('dic-'+d.id));AIU.forEach(u=>add('aic-'+u.id));ELH.forEach(x=>add('elh-'+x[0]));Object.keys(LNP).forEach(k=>LNP[k].forEach(x=>add('lnp-'+x.id)));LCX.forEach(l=>['A1','A2','B1','B2'].forEach(v=>add('lcx-'+l[0]+'-'+v)));ARM.forEach(m=>add('mu-'+m[0]));Object.keys(FCHM).forEach(k=>add('fg-'+k));Object.keys(GALM).forEach(k=>add('gal-'+k));Object.keys(PUEM).forEach(k=>add('pue-'+k));Object.keys(ACGM).forEach(k=>add('acg-'+k));Object.keys(FLPM).forEach(k=>add('palo-'+k));Object.keys(RITM).forEach(k=>add('ritmo-'+k));
 if(typeof AXC33!=='undefined')AXC33.forEach(c=>add('axc-'+c.id));
 if(typeof pn35ErrRoutes==='function')pn35ErrRoutes().forEach(add);
 if(typeof cv36Routes==='function')cv36Routes().forEach(add);
 if(typeof vd34Routes==='function')vd34Routes().forEach(add);
 return R};
if(LEP){
 document.addEventListener('click',ev=>{if(ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;const a=ev.target.closest&&ev.target.closest('a[href]');if(!a||a.target==='_blank'||a.hasAttribute('download')||a.getAttribute('role')==='button')return;
  const href=a.getAttribute('href');if(href.startsWith('#')){let hh=href.slice(1);try{hh=decodeURIComponent(hh)}catch(e){}if(lpIsRoute(hh)){ev.preventDefault();lpGo(hh)}return}
  if(/^\/(?!\/)/.test(href)&&!/^\/(api|fonts|js|app)\//.test(href)&&!/\.[a-z0-9]{2,5}$/i.test(href.split(/[?#]/)[0])){ev.preventDefault();if(href!==location.pathname+location.search+location.hash)history.pushState(null,'',href);route()}},true);
 window.addEventListener('popstate',()=>route());
 new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)lpFix(n)}).observe(document.documentElement,{childList:true,subtree:true});
}
/* página de cada infografía (#ig-clave) */
const renderIgOne=()=>{const o=$('#igone');if(!o)return;const A=IGALL(),K=Object.keys(A),k=A[S.igk]?S.igk:K[0],x=A[k],G=K.filter(q=>A[q].grp===x.grp),i=G.indexOf(k),nx=d=>G[(i+d+G.length)%G.length];TIT.infografia='Infografía: '+x.t;
 const L=(t,a)=>a&&a.length?'<h3 class="h4">'+t+'</h3><ul>'+a.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>':'';
 o.innerHTML='<article class="igone" style="--c:'+x.c+'"><p class="kicker2">Infografía · '+esc(x.grp||'')+' · '+esc(x.lv||'')+'</p><h1 tabindex="-1">'+esc(x.t)+'</h1><p>'+esc(x.sub||'')+'. Infografía original de ELEnautas, de uso libre en clase: descárgala en PNG para proyectarla o imprimirla, o en SVG para editarla.</p>'+igBtns(k).replace(/<button type="button" class="btn ghost" data-act="igv"[^>]*>[^<]*<\/button>/,'')
  +'<div class="subtabs igvar" role="group" aria-label="Versión de la infografía"><button type="button" data-act="igvar" data-v="a" aria-pressed="'+(S.igvar!=='p')+'">🎒 Para el alumno</button><button type="button" data-act="igvar" data-v="p" aria-pressed="'+(S.igvar==='p')+'">👩‍🏫 Para el profesor</button></div><div class="igonef"><figure class="igbig">'+igSVG(x,{prof:S.igvar==='p'})+'<figcaption class="sr">Infografía: '+esc(x.t)+'</figcaption></figure><section class="card igtxt"><h2 class="h3">Versión en texto</h2>'
  +(x.extra?x.extra.map(e=>'<h3 class="h4">'+esc(e[0])+'</h3><p>'+esc(e[1])+'</p>').join(''):'')+L(x.vt||'Vocabulario',(x.voc||[]).map(v=>v[0]+(v[2]?': '+v[2]:'')))+L(x.gt||'Gramática',x.gram)+L(x.ft||'Frases útiles',x.fr)+(x.tip?'<h3 class="h4">'+esc(x.tipt||'¿Sabías que…?')+'</h3><p>'+esc(x.tip)+'</p>':'')
  +'<p class="row"><a class="btn" href="'+x.href+'">Ir a la '+(x.grp==='Clases'?'clase':x.grp==='EFE'?'sección de EFE':x.grp==='Contrastiva'?'gramática contrastiva':x.grp==='Lenguas en contacto'?'sección de lenguas en contacto':'explicación de gramática')+'</a><a class="btn ghost" href="#infografias">Todas las infografías</a></p></section></div>'
  +'<p class="row igonenav"><a class="btn ghost" href="#ig-'+nx(-1)+'">← '+esc(A[nx(-1)].t)+'</a><a class="btn ghost" href="#ig-'+nx(1)+'">'+esc(A[nx(1)].t)+' →</a></p></article>';
 lpFix(o)};
/* resumen en HTML sencillo de la página actual (lo usa el servidor para que los buscadores lean cada página sin ejecutar JavaScript) */
const lpSnap=h=>{h=h||lpCur();const v=document.querySelector('.view:not([hidden])');if(!v)return {v:'',html:''};
 const tgid=/^(gc|g|n|m|palo|pue)-/.test(h)?h:h.startsWith('gal-')?'galout':h.startsWith('acg-')?'acgout':h==='clase'?'cxsec':/^mus-/.test(h)?'mu1':'';
 const el=(tgid&&document.getElementById(tgid))||v,skip='nav,.ttsbar,.hubnav,.bcrumb,.snav,.x30,.g17,button,select,textarea,script,style,[hidden],.sr,.igbtns,.tmbar,.tmidx,.dchips,.subtabs,.fz,#mm,.tbfil,form';
 const out=[],seen=new Set();let n=0,inUl=false;const m=lpMeta(h),put=(tag,t)=>{if(n>9000||!t||seen.has(tag+t))return;seen.add(tag+t);if(tag==='li'&&!inUl){out.push('<ul>');inUl=true}if(tag!=='li'&&inUl){out.push('</ul>');inUl=false}out.push('<'+tag+'>'+esc(t)+'</'+tag+'>');n+=t.length};
 const h1=el.querySelector('h1')||(el!==v?el.querySelector('h2,h3'):v.querySelector('h1')),t1=lpTxt(h1)||m.t.replace(/ · ELEnautas$/,'');put('h1',t1);seen.add('h2'+t1);
 el.querySelectorAll('h2,h3,h4,p,li,dt,dd,figcaption,blockquote').forEach(x=>{if(x.closest(skip))return;if(x.tagName==='LI'&&x.querySelector('p,li,h3,h4'))return;const t=lpTxt(x);if(t.length<2)return;put(/^H[234]$/.test(x.tagName)?'h2':x.tagName==='LI'?'li':'p',t)});
 if(inUl)out.push('</ul>');
 const svg=h.startsWith('ig-')?el.querySelector('.igbig svg'):null;
 const L=[],hs=new Set();el.querySelectorAll('a[href^="/"]').forEach(a=>{if(a.closest('nav,.hubnav,.bcrumb,.snav'))return;const p=a.getAttribute('href'),t=lpTxt(a);if(!t||hs.has(p)||L.length>=60)return;hs.add(p);L.push('<li><a href="'+esc(p)+'">'+esc(t)+'</a></li>')});
 return {v:v.dataset.view,html:(svg?'<figure>'+svg.outerHTML+'</figure>':'')+out.join('')+(L.length?'<h2>En esta página</h2><ul>'+L.join('')+'</ul>':'')}};
if(LEP)window.ELENAUTAS={go:lpGo,routes:lpAllRoutes,meta:lpMeta,path:lpPath,from:lpFromPath,snap:lpSnap,cur:lpCur,pre:()=>LPPRE,views:()=>VIEWS.slice()};
