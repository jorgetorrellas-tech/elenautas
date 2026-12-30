/* ELEnautas · Vistas, títulos y enrutador */
const VIEWS=['gramatica-inductiva','comics','errores','galeria','clases-online','conversacion','gramatica-funcional','formacion','aula-virtual','cuenta','privacidad','aviso-legal','nosotros','filipinas','eeuu-hispano','herencia','lenguas-contacto','temas','tema','juegos','infografias','infografia','asistente','tablon','ofertas','flamenco','ritmos','actividades','fichas','academico','prueba','puentes','contacto','infantil','aicle','podcast','dictado','cuestionarios','ccse','siele','arte','accesible','senas','lenguas','autoaprendizaje','dele','escolares','examen','alfabetizacion','tareas','tarea','cancion','artista','niveles','literatura','profes','ficha','inicio','itinerarios','autores','teatro','refranero','cine','paises','efe','auxiliares','lectores','materiales','sugerencias','lengua','guinea','folcloricas','actuales','musica','variedades','gramatica','contrastiva','pronunciacion','fonoteca','misiones','taller','pasaporte','profesorado','videos','conversar'];
const TIT={inicio:'Inicio',conversar:'Conversa con los personajes','clases-online':'Clases online','conversacion':'Clases online de conversación','gramatica-funcional':'Gramática funcional','gramatica-inductiva':'Gramática inductiva',comics:'Cómics en español',errores:'Los errores de Gabriga',formacion:'Formación, congresos y publicaciones','aula-virtual':'Aula virtual',galeria:'Galería de trabajos de clase',cuenta:'Mi cuenta','aviso-legal':'Aviso legal',privacidad:'Privacidad y cookies',nosotros:'Sobre nosotros',filipinas:'Filipinas y el español','eeuu-hispano':'Estados Unidos hispano',herencia:'Español como lengua de herencia','lenguas-contacto':'Llanito, silbo gomero y lenguas en contacto',temas:'Clases temáticas',tema:'Clase temática',juegos:'Juegos',infografias:'Infografías',infografia:'Infografía',asistente:'Asistente Eñe',tablon:'Tablón de profesores y alumnos',ofertas:'Ofertas de trabajo',flamenco:'Flamenco',ritmos:'Ritmos de América',actividades:'Actividades por destreza',fichas:'Fichas de gramática',academico:'Español académico',prueba:'Prueba de nivel',puentes:'Puentes culturales',contacto:'Contacto',infantil:'ELE escolar e infantil',aicle:'AICLE / CLIL',podcast:'Pódcasts',dictado:'Dictados',cuestionarios:'Cuestionarios por niveles',ccse:'Prueba CCSE',siele:'SIELE',arte:'Historia del Arte',accesible:'Accesibilidad para personas ciegas',senas:'ELE y lengua de signos',lenguas:'Lenguas del mundo hispánico',autoaprendizaje:'Autoaprendizaje',dele:'Exámenes DELE',escolares:'DELE para escolares',examen:'Examen DELE',alfabetizacion:'Alfabetización de personas adultas',tareas:'Tareas con ficha',tarea:'Tarea',cancion:'Ficha de canción',artista:'Ficha de cantante',niveles:'Niveles del MCER',literatura:'Literatura',profes:'Profes',ficha:'Ficha de aula',lengua:'Lengua: historia, léxico y voz',guinea:'Literatura de Guinea Ecuatorial',folcloricas:'Folclóricas y prensa del corazón',actuales:'Escritores españoles actuales',musica:'Música en español',variedades:'Variedades del español',paises:'Países hispanohablantes',lectores:'Profesores lectores',materiales:'Materiales para el aula',sugerencias:'Sugerencias',cine:'Cine en español',pelicula:'Cine',efe:'Español para fines específicos',auxiliares:'Auxiliares de conversación',teatro:'Teatro del Siglo de Oro',refranero:'Refranero literario',itinerarios:'Itinerarios',autores:'Autores y épocas',gramatica:'Gramática cognitiva',contrastiva:'Gramática contrastiva',pronunciacion:'Pronunciación',fonoteca:'Vídeos y audio',misiones:'Misiones fuera del aula',taller:'Taller de lectores',pasaporte:'Pasaporte lector',profesorado:'Profesorado',videos:'Vídeos para aprender español'};
const route=()=>{
 if(LEP){if(booted){if(lpSkip())return}else{const hh=lpHash();if(hh&&lpIsRoute(hh)){try{history.replaceState(null,'',lpPath(hh))}catch(e){}}}}
 hush();closePZ();closeMore();dtStop();sxClose();lgClose();AQ=null;v13leave();v14leave();v15leave();v16leave();v17leave();v18leave();
 let h='';try{h=lpCur()}catch(e){h=''}
 h=h||'inicio';let v=h,tg=null;
 if(h.startsWith('u-')&&UM[h.slice(2)]){v='unidad';renderUnit(h.slice(2))}
 else if(h.startsWith('f-')&&FM2[h.slice(2)]){v='pelicula';renderFilm(h.slice(2))}
 else if(h.startsWith('pa-')&&PAIM[h.slice(3)]){v='paises';S.pai=h.slice(3);S.pv=S.pv||{};S.pv[S.pai]=1}
 else if(h.startsWith('axc-')&&typeof axc33Get==='function'&&axc33Get(h.slice(4))){v='auxiliares';S.ax='clases';PV=null;tg='axc33top'}
 else if(h.startsWith('pr-')&&PRES.some(p=>p[0]===h.slice(3))){v='auxiliares';S.ax='pres';PV={p:PRES.find(p=>p[0]===h.slice(3)),i:0}}
 else if(h.startsWith('efe-')&&EFE.some(x=>x.id===h.slice(4))){v='efe';S.efe=h.slice(4)}
 else if(h.startsWith('g-')&&FM[h.slice(2)]){v='gramatica';tg=h}
 else if(h.startsWith('gc-')){const g=GC.find(x=>x.id===h.slice(3));v='gramatica';if(g){S.gl=g.lv;S.gd='Todos';$('#gq').value='';tg=h}}
 else if(/^n-(a2|b1|b2|c1)$/.test(h)){v='itinerarios';tg=h}
 else if(h.startsWith('m-')){v='misiones';tg=h}
 else if(h.startsWith('dele-')&&DLXM[h.slice(5)]){v='examen';S.dle=h.slice(5)}
 else if(/^auto-(A1|A2|B1|B2|C1|C2)-\d{3}$/.test(h)){v='autoaprendizaje';S.au=S.au||{};S.au.lv=h.slice(5,7);S.au.inv='all';S.au.pend=0;S.au.kl=0;S.auo=h.slice(5)}
 else if(h.startsWith('alf-')&&ALFM[h.slice(4)]){v='alfabetizacion';S.alfe='todas';S.alo=h.slice(4)}
 else if(h.startsWith('tarea-')&&TARM[h.slice(6)]){v='tarea';S.tk=h.slice(6)}
 else if(/^can-(A1|A2|B1|B2|C1|C2)-\d+$/.test(h)){v='cancion';S.cn=h.slice(4)}
 else if(/^art-\d+$/.test(h)&&CANT[+h.slice(4)]){v='artista';S.ar=h.slice(4)}
 else if(/^nivel-(A1|A2|B1|B2|C1|C2)$/.test(h)){v='niveles';S.nv=h.slice(6)}
 else if(/^ficha-(A1|A2|B1|B2|C1|C2)-\d+$/.test(h)){v='ficha';S.fik=h.slice(6)}
 else if(/^mus-(A1|A2|B1|B2|C1|C2)$/.test(h)){v='musica';S.msl=h.slice(4);tg='mu1'}
 else if(/^mat-(A1|A2|B1|B2|C1|C2)$/.test(h)){v='materiales';S.mlv=h.slice(4)}
 else if(h.startsWith('fg-')&&FCHM[h.slice(3)]){v='fichas';S.fch=h.slice(3)}
 else if(h.startsWith('gal-')&&GALM[h.slice(4)]){v='arte';S.gal=h.slice(4);GALG=null;tg='galout'}
 else if(h.startsWith('pue-')&&PUEM[h.slice(4)]){v='puentes';S.pue=h.slice(4);tg=h}
 else if(h.startsWith('acg-')&&ACGM[h.slice(4)]){v='academico';S.acg=h.slice(4);tg='acgout'}
 else if(h==='clase'){v='actividades';tg='cxsec'}
 else if(h.startsWith('palo-')&&FLPM[h.slice(5)]){v='flamenco';tg=h}
 else if(h.startsWith('ritmo-')&&RITM[h.slice(6)]){v='ritmos';S.rt=h.slice(6);tg='rtsel'}
 else if(h.startsWith('tema-')&&TMM[h.slice(5)]){v='tema';S.tmid=h.slice(5)}
 else if(h.startsWith('ig-')&&IGALL()[h.slice(3)]){v='infografia';S.igk=h.slice(3)}
 else if(h.startsWith('pod-')&&PODM[h.slice(4)]){v='podcast';S.pde=h.slice(4);S.podl=PODM[S.pde].lv}
 else if(h.startsWith('dic-')&&DICM[h.slice(4)]){v='dictado';S.dic=h.slice(4);S.dil=DICM[S.dic].lv}
 else if(h.startsWith('aic-')&&AIU.some(u=>u.id===h.slice(4))){v='aicle';S.aio=h.slice(4);S.aim='Todas';S.ail=AIU.find(u=>u.id===S.aio).lv;S.v19f='[data-ai="'+S.aio+'"]'}
 else if(h.startsWith('elh-')&&ELH.some(x=>x[0]===h.slice(4))){v='herencia';const x=ELH.find(y=>y[0]===h.slice(4));S.elhe='todas';S.elhl=x[2];S.elhd='todas';S.v19f='#elh-'+x[0]}
 else if(h.startsWith('lnp-')&&Object.keys(LNP).some(k=>LNP[k].some(x=>x.id===h.slice(4)))){v='lengua';const id=h.slice(4);S.lnt=Object.keys(LNP).find(k=>LNP[k].some(x=>x.id===id));S.v19f='details.lnp[data-p="'+id+'"]'}
 else if(/^lcx-[a-z]+-(A1|A2|B1|B2)$/.test(h)&&LCXM[h.split('-')[1]]){v='lenguas-contacto';S.lcx=h.split('-')[1];S.lcxl=h.split('-')[2]}
 else if(h.startsWith('mu-')&&ARMM[h.slice(3)]){v='arte';S.arm=h.slice(3);S.v19f='#armus'}
 else if(h.startsWith('on-')&&ONM[h])v='clases-online';
 else if(h.startsWith('cv-')&&CVM[h])v='conversacion';
 else if(h.startsWith('gf-')&&GFM[h])v='gramatica-funcional';
 else if(h.startsWith('gi-')&&GIM[h.slice(3)])v='gramatica-inductiva';
 else if(h.startsWith('com-')&&cm30Has(h.slice(4)))v='comics';
 else if(h.startsWith('err-'))v='errores';
 else if(h.startsWith('conv-')&&typeof CV36K!=='undefined'&&CV36K.includes(h.slice(5)))v='conversar';
 else if(h.startsWith('vid-')&&typeof vd34Has==='function'&&vd34Has(h.slice(4)))v='videos';
 else if(!VIEWS.includes(h))v='inicio';
 if(v==='inicio')renderHome();
 v13view(v);
 v14view(v);
 v15view(v);
 v16view(v);
 v17view(v);
 v18view(v);
 try{vd34View(v)}catch(e){}
 if(v==='literatura')renderLit();
 if(v==='ccse')renderCcse();
 if(v==='siele')renderSiele();
 if(v==='arte')renderArte();
 if(v==='accesible')renderAcc();
 if(v==='senas')renderSenas();
 if(v==='lenguas')renderLmh();
 if(v==='paises')setTimeout(renderTuris,0);
 if(v==='contrastiva')setTimeout(renderCtT,0);
 if(v==='autoaprendizaje')renderAuto();
 if(v==='dele')renderDele(0);
 if(v==='escolares')renderDele(1);
 if(v==='examen')renderExamen();
 if(v==='alfabetizacion')renderAlf();
 if(v==='tareas')renderTareas();
 if(v==='tarea')renderTarea();
 if(v==='cancion')renderCancion();
 if(v==='artista')renderArtista();
 if(v==='niveles')renderNiv();
 if(v==='profes')renderProfes();
 if(v==='ficha')renderFichaV();
 if(v==='itinerarios')renderItins();
 if(v==='autores')renderAutores();
 if(v==='gramatica')renderGC();
 if(v==='teatro')renderTeatro();
 if(v==='cine')renderCine();
 if(v==='paises')renderPaises();
 if(v==='lengua')renderLengua();
 if(v==='guinea')renderGuinea();
 if(v==='folcloricas')renderFolk();
 if(v==='actuales')renderActuales();
 if(v==='musica')renderMusica();
 if(v==='variedades')renderVar();
 if(v==='lectores')renderLect();
 if(v==='materiales')renderMat();
 if(v==='sugerencias')renderSug();
 if(v==='efe')renderEFE();
 if(v==='auxiliares')renderAux();
 if(v==='refranero')renderRef();
 if(v==='contrastiva')renderCL();
 if(v==='pronunciacion')renderPR();
 if(v==='misiones')renderMisiones();
 if(v==='pasaporte')renderPass();
 if(v==='taller'){renderMural();renderNotes()}
 if(v==='errores'&&typeof pn35ErrRender==='function')pn35ErrRender();
 $$('.view').forEach(x=>{x.hidden=x.dataset.view!==v});
 $$('.nav a').forEach(a=>{if(a.dataset.v===v||(v==='unidad'&&a.dataset.v==='itinerarios')||((v==='contrastiva'||v==='pronunciacion'||v==='gramatica-funcional'||v==='gramatica-inductiva')&&a.dataset.v==='gramatica')||(v==='pelicula'&&a.dataset.v==='cine'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 hubNav(v);lgInject(v);v13nav(v);dockSync();hdSync();$$('.view[data-view="'+v+'"] .prl').forEach(p=>renderPrl(p.dataset.s));
 document.title='ELEnautas · '+(v==='unidad'?CUR.obra:TIT[v]);
 try{el31Pinta(v)}catch(e){}
 try{cv36View(v)}catch(e){}
 if(tg){const el=document.getElementById(tg);if(el){el.scrollIntoView();booted=true;return}}
 window.scrollTo(0,0);
 if(booted){const t=$('.view:not([hidden]) h1');if(t)t.focus({preventScroll:true})}
 booted=true;
};

document.addEventListener('click',ev=>{
 if(!ev.target.closest('.more'))closeMore();
 const b=ev.target.closest('button');if(!b)return;
 if(b.classList.contains('op'))return answer(b);
 if(b.classList.contains('ob'))return opick(b);
 if(b.classList.contains('gw')){
  const r=b.closest('.reader');if(!r)return;
  $$('.gw',r).forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
  $('.defbar',r).innerHTML='<b>'+esc(b.textContent)+'</b>: '+esc(b.dataset.d);return;
 }
 const a=b.dataset.act;if(!a)return;if(v11act(a,b)||v12act(a,b)||v13act(a,b)||v14act(a,b)||v15act(a,b)||v16act(a,b)||v17act(a,b)||v18act(a,b))return;
 const k=b.dataset.k;
 if(a==='ord-check')ocheck(k);
 else if(a==='ord-reset')oreset(k);
 else if(a==='chk')check(k);
 else if(a==='dsay'){const e=EX[k];if(e)speak(e.lines[+b.dataset.j])}
 else if(a==='say'){if(b.dataset.src==='demo')speak($('#demo').textContent);else if(CUR)speak(plain(AD&&CUR.ad?CUR.ad:CUR.tx))}
 else if(a==='hush')hush();
 else if(a==='play'){const sc=b.closest('.vid').querySelector('.vscreen');sc.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.dataset.y)+'?autoplay=1&rel=0" title="'+esc(b.dataset.t)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';b.remove()}
 else if(a==='ver'&&CUR){AD=b.dataset.v==='1';hush();$('#page').innerHTML=body(AD?CUR.ad:CUR.tx,CUR.verse);$$('[data-act="ver"]').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));$('.reader .defbar').textContent='Toca una palabra resaltada para ver qué significa.'}
 else if(a==='w-save'&&CUR){const v=$('#w-'+CUR.id).value.trim();if(v.length<20){toast('Escribe un poco más: al menos 20 caracteres.');return}const first=!S.w[CUR.id];S.w[CUR.id]=v;if(first)addPts(15,'Guardado en tu cuaderno. +15 puntos');else{save();toast('Cuaderno actualizado')}}
 else if(a==='w-copy'&&CUR)copy($('#w-'+CUR.id).value);
 else if(a==='fs+'){S.fs=Math.min(1.4,Math.round((S.fs+0.1)*10)/10);applyPrefs();save()}
 else if(a==='fs-'){S.fs=Math.max(0.9,Math.round((S.fs-0.1)*10)/10);applyPrefs();save()}
 else if(a==='hc'){S.hc=S.hc?0:1;applyPrefs();save()}
 else if(a==='easy'){S.easy=S.easy?0:1;applyPrefs();save()}
 else if(a==='sh'){const s=$('#shelf');s.scrollBy({left:(+b.dataset.d)*Math.max(240,s.clientWidth*0.7),behavior:'smooth'})}
 else if(a==='starter'){const t=$('#mt');t.value=(t.value?t.value.trim()+' ':'')+b.textContent;t.focus();t.setSelectionRange(t.value.length,t.value.length)}
 else if(a==='mis-done'){const id=b.dataset.m,m=MM[id];if(!m||S.mis[id])return;const nt=$('#mn-'+id);S.mis[id]={d:new Date().toLocaleDateString('es-ES',{day:'numeric',month:'long'}),note:nt?nt.value.trim().slice(0,400):''};addPts(m.p,'Misión cumplida: '+m.t+'. +'+m.p+' puntos');$('#m-'+id).outerHTML=misHTML(m);$('#xpbox').innerHTML=xpHTML()}
 else if(a==='mis-undo'){const id=b.dataset.m,m=MM[id];if(!m||!S.mis[id])return;delete S.mis[id];S.pts=Math.max(0,S.pts-m.p);save();updPts();$('#m-'+id).outerHTML=misHTML(m);$('#xpbox').innerHTML=xpHTML();toast('Misión desmarcada')}
 else if(a==='myroute'){S.myroute=[0,1,2,3,4].map(i=>($('#mr-'+i).value||'').trim().slice(0,120));save();const n=S.myroute.filter(x=>x).length;toast(n>=5?'Ruta guardada. Ya puedes marcar la misión «Ruta literaria».':'Ruta guardada: '+n+' de 5 paradas.')}
 else if(a==='bg'){const i=+b.dataset.b;S.bingo[i]=!S.bingo[i];b.setAttribute('aria-pressed',S.bingo[i]?'true':'false');const l=lines();if(l>S.bl){const g=(l-S.bl)*20;S.bl=l;addPts(g,'¡Línea! +'+g+' puntos')}else save();if(BINGO.every((x,j)=>S.bingo[j]))toast('¡Cartón lleno! Nueva insignia.')}
 else if(a==='reto-copy')copy($('#retoTxt').textContent);
 else if(a==='gl'){S.gl=b.dataset.l;$('#gq').value='';save();renderGC()}
 else if(a==='gd'){S.gd=b.dataset.d;$('#gq').value='';save();renderGC()}
 else if(a==='cm'){S.cm=b.dataset.m;save();renderCL()}
 else if(a==='cd'){S.cdm=b.dataset.d;save();renderCL()}
 else if(a==='ctc'){S.cm='comparar';S.ct=b.dataset.t;S.cdm='Todos';save();renderCL();const m=$('.ctpick');if(m)m.scrollIntoView({behavior:'smooth',block:'start'})}
 else if(a==='vg'){S.vg=b.dataset.g;S.vn='';S.vz='';save();loadV();speak(S.vg==='m'?'Hola. Así suena la voz de hombre.':'Hola. Así suena la voz de mujer.')}
 else if(a==='cl'){S.cl=b.dataset.l;save();renderCL()}
 else if(a==='lg'){S.lang=b.dataset.lg;save();renderCL()}
 else if(a==='lgp'){S.lang=b.dataset.lg;save();renderPR()}
 else if(a==='sayw')speak(b.dataset.w);
 else if(a==='pm-set'){const s=PM.find(x=>x.id===b.dataset.s)||PM[0];G={s,i:0,ok:0,n:8,cur:null,ans:false,picked:null};nextQ()}
 else if(a==='pm-say'){if(G&&G.cur)speak(G.cur.w)}
 else if(a==='pm-ans'){if(!G||G.ans)return;G.picked=b.dataset.w;G.ans=true;rgEj('pares mínimos',G.s.id,'¿Qué palabra has oído?',G.picked,G.cur.w,G.picked===G.cur.w);if(G.picked===G.cur.w)G.ok++;renderGame()}
 else if(a==='pm-next'){if(!G)return;G.i++;if(G.i>=G.n){if(G.ok>=7&&!S.done['pm-'+G.s.id]){S.done['pm-'+G.s.id]=1;addPts(10,'¡Oído fino! +10 puntos')}renderGame()}else nextQ()}
 else if(a==='more'){const m=b.closest('.more');const o=!m.classList.contains('open');closeMore();if(o){m.classList.add('open');b.setAttribute('aria-expanded','true')}}
 else if(a==='axt'){S.ax=b.dataset.t;if(S.ax!=='pres')PV=null;save();renderAux()}
 else if(a==='axl'){S.axl=b.dataset.l;save();renderAux()}
 else if(a==='agt'){S.agt=b.dataset.t;save();renderAux()}
 else if(a==='apt'){S.apt=b.dataset.t;save();renderAux()}
 else if(a==='ruleta'){const c=$$('.gcard');if(!c.length)return;const el=c[Math.floor(Math.random()*c.length)];$$('.gcard.pick').forEach(x=>x.classList.remove('pick'));void el.offsetWidth;el.classList.add('pick');el.scrollIntoView({behavior:'smooth',block:'center'});toast('Os toca: '+$('h3',el).textContent.replace(/^\d+/,''))}
 else if(a==='pz-open'){const f=FICHAS.find(x=>x.id===b.dataset.f);if(f){PZ={fs:[f],sol:false};drawPZ()}}
 else if(a==='pz-all'){const l=S.axl||'Todos';PZ={fs:FICHAS.filter(f=>l==='Todos'||f.lv===l),sol:false};drawPZ()}
 else if(a==='pz-sol'){if(PZ){PZ.sol=!PZ.sol;drawPZ()}}
 else if(a==='pz-close')closePZ();
 else if(a==='pz-print'){if(PZ&&PZ.fs){PZ.fs.forEach(f=>{S.fic['ax-'+f.id]=1});save()}try{window.print()}catch(e){toast('Pulsa Ctrl + P para imprimir.')}}
 else if(a==='pr-open'){PV={p:PRES.find(p=>p[0]===b.dataset.p),i:0};renderAux();const sl=$('#slide');if(sl){sl.scrollIntoView({block:'start'});sl.focus({preventScroll:true})}}
 else if(a==='pr-back'){PV=null;renderAux()}
 else if(a==='pr-prev')goSlide(-1);
 else if(a==='pr-next')goSlide(1);
 else if(a==='pr-say'){if(PV&&PV.i<PV.p[4].length)speak(PV.p[4][PV.i][0]+'. '+PV.p[4][PV.i][1])}
 else if(a==='pr-full'){const sl=$('#slide'),no=()=>toast('Tu navegador no permite la pantalla completa en esta página.');try{if(sl&&sl.requestFullscreen){const r=sl.requestFullscreen();if(r&&r.catch)r.catch(no)}else no()}catch(e){no()}}
 else if(a==='efe'){S.efe=b.dataset.e;save();renderEFE()}
 else if(a==='pai')pickPai(b.dataset.p,true);
 else if(a==='hz'){S.hu=b.dataset.u;S.hl=b.dataset.l;save();if(b.dataset.go||!$('#azg')||$('.view[data-view="niveles"]').hidden){location.hash='niveles';setTimeout(()=>renderAzP(true),80)}else{renderAz();renderAzP(true)}}
 else if(a==='tkl'){S.tkl=b.dataset.l;save();renderTareas();refo('#tkl button[data-l="'+S.tkl+'"]')}
 else if(a==='tkprint'){PZ={html:tkPaper(TARM[b.dataset.t])};drawPZ()}
 else if(a==='canprint'){const k=b.dataset.k.split('-');PZ={html:canPaper(k[0],+k[1])};drawPZ()}
 else if(a==='flv'){S.flv=b.dataset.l;save();const f=FM2[b.dataset.f],o=$('#flv');if(f&&o){o.outerHTML=filmLvHTML(f);loadV();refo('#flv button[data-l="'+S.flv+'"]')}}
 else if(a==='fprint'){PZ={html:filmPaper(FM2[b.dataset.f])};drawPZ()}
 else if(a==='prl'){S.prl=S.prl||{};S.prl[b.dataset.s]=b.dataset.l;save();renderPrl(b.dataset.s);loadV();refo('.prl[data-s="'+b.dataset.s+'"] button[data-l="'+b.dataset.l+'"]')}
 else if(a==='prr'){S.prr=S.prr||{};S.prr[b.dataset.s]=(S.prr[b.dataset.s]||0)+1;save();renderPrl(b.dataset.s);loadV();refo('.prl[data-s="'+b.dataset.s+'"] [data-act="prr"]')}
 else if(a==='axp'){S.axp=b.dataset.p;save();renderAux();refo('.axpc button[data-p="'+S.axp+'"]')}
 else if(a==='fiprint'){const k=b.dataset.k.split('-');const L=CLM[S.mlg||S.lang]||CL[0];PZ={html:mfPaper(k[0],+k[1],L)};drawPZ()}
 else if(a==='fiall'){const lv=S.mlv||'A1';const L=CLM[S.mlg||S.lang]||CL[0];PZ={html:MAT[lv].map((x,i)=>mfPaper(lv,i,L)).join('')};drawPZ()}
 else if(a==='lnt'){S.lnt=b.dataset.t;save();renderLengua();refo('#lntabs button[data-t="'+S.lnt+'"]')}
 else if(a==='fon'){const i=+b.dataset.i;S.fsel=i;save();renderArt();refo('.fonbtns button[data-i="'+i+'"]');speak(FON[i][4])}
 else if(a==='msl'){S.msl=b.dataset.l;save();renderSongs();refo('#msl button[data-l="'+S.msl+'"]')}
 else if(a==='mh'){const k=b.dataset.k;S.mh=S.mh||{};if(S.mh[k]){delete S.mh[k];save()}else{S.mh[k]=1;addPts(2,'Canción escuchada. +2 puntos')}renderSongs();refo('#mlist button[data-k="'+k+'"]')}
 else if(a==='cr'){S.cr=b.dataset.r;save();renderCant();refo('#crg button[data-r="'+S.cr+'"]')}
 else if(a==='aex'){S.aex=b.dataset.g;save();renderActL();refo('#acg button[data-g="'+S.aex+'"]')}
 else if(a==='scr'){const o=document.getElementById(b.dataset.t);if(o)o.scrollIntoView({behavior:'smooth',block:'start'})}
 else if(a==='lg-go'){S.lang=b.dataset.lg;save();location.hash='contrastiva'}
 else if(a==='llv'){S.llv=b.dataset.l;save();renderLect()}
 else if(a==='lprint'){PZ={html:lectPaper()};drawPZ()}
 else if(a==='mlv'){S.mlv=b.dataset.l;save();renderMat()}
 else if(a==='mtp'){S.mtp=b.dataset.t;save();renderMat()}
 else if(a==='mprint'){PZ={html:matPaper()};drawPZ()}
 else if(a==='sug-save'){const m=$('#smsg').value.trim();if(m.length<10){toast('Escribe un poco más: al menos 10 caracteres.');return}S.sug=S.sug||[];S.sug.unshift({d:new Date().toLocaleDateString('es-ES'),nom:$('#snom').value.trim().slice(0,60),perf:$('#sper').value,tipo:$('#stip').value,sec:$('#ssec').value,msg:m.slice(0,1500)});save();$('#smsg').value='';renderSug();toast('Sugerencia guardada. ¡Gracias!')}
 else if(a==='sug-copy'){const x=(S.sug||[])[+b.dataset.i];if(x)copy(sugText(x))}
 else if(a==='sug-del'){(S.sug||[]).splice(+b.dataset.i,1);save();renderSug()}
 else if(a==='sug-mail'){const x=(S.sug||[])[0];if(SUGMAIL&&x)location.href='mailto:'+SUGMAIL+'?subject='+encodeURIComponent('Sugerencia para ELEnautas')+'&body='+encodeURIComponent(sugText(x))}
 else if(a==='cnl'){S.cnl=b.dataset.l;save();renderCine()}
 else if(a==='print'){try{window.print()}catch(e){toast('Haz una captura de pantalla del diploma.')}}
 else if(a==='code-copy')copy($('#codeOut').value);
 else if(a==='code-load'){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#codeIn').value.trim()))));if(typeof o!=='object'||typeof o.pts!=='number')throw 0;S=Object.assign(BLANK(),o);save();applyPrefs();updPts();renderPass();renderFichas();toast('Pasaporte cargado')}catch(e){toast('El código no es válido.')}}
 else if(a==='reset'){
  if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='¿Seguro? Pulsa otra vez para borrar';return}
  const p={fs:S.fs,hc:S.hc,easy:S.easy};S=Object.assign(BLANK(),p);save();updPts();renderPass();renderFichas();toast('Progreso borrado');
 }
});
document.addEventListener('change',ev=>{
 const t=ev.target;
 if(t.matches('.rsel')){RT=+t.value;$$('.rsel').forEach(s=>{s.value=t.value})}
 else if(t.matches('.vsel')){if(t.value.startsWith('vz:')){S.vz=t.value.slice(3);S.vn=''}else{S.vn=t.value;if(!t.value)S.vz=''}save();loadV();speak('Hola. Así suena esta voz.')}
 else if(t.id==='ctsel'){S.ct=t.value;save();renderCL()}
 else if(t.dataset&&t.dataset.cd){S.cd[t.dataset.cd]=t.checked;save()}
 else if(t.dataset&&t.dataset.st){const id=t.dataset.st;S.route[id]=t.checked;t.closest('li').className=t.checked?'on':'';if(t.checked){addPts(15,STOPS.every(s=>S.route[s.id])?'¡Ruta completa! Nueva insignia. +15 puntos':'Parada conseguida. +15 puntos')}else{S.pts=Math.max(0,S.pts-15);save();updPts()}}
 else if(t.type==='file'&&t.dataset.m){const f=t.files&&t.files[0];const box=t.parentElement.querySelector('.mprev');if(f&&box){box.innerHTML='';const img=document.createElement('img');img.alt='Tu foto para la misión';img.src=URL.createObjectURL(f);box.appendChild(img)}}
 else if(t.id==='lgrp'){S.lgr=t.value;S.lgl21='';save();renderLect()}
 else if(t.id==='mlg'){S.mlg=t.value;save();renderMat()}
 else if(t.id==='retoSel')renderReto();
});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='dipName'){S.name=t.value.slice(0,60);save();$('#dip').innerHTML=dipHTML()}else if(t.id==='gq')renderGC();else if(t.id==='vq'){S.vq=t.value.slice(0,40);renderVarT()}});
document.addEventListener('keydown',ev=>{const t=ev.target;if(ev.key==='Enter'&&t.matches&&t.matches('.gi input, .di input')){ev.preventDefault();const ex=t.closest('.ex');if(ex)check(ex.id.slice(3))}});
