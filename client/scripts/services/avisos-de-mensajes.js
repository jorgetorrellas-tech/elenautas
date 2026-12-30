/* ELEnautas · Avisos de mensajes: icono con los mensajes sin leer, sonido y chat rápido en cualquier página */
/* El servidor lleva la cuenta de lo leído (GET /api/aula/novedades y POST /api/aula/:clase/leido); aquí se consulta cada
   pocos segundos, se avisa de lo nuevo y se puede leer y responder sin salir de la página. */
const NV22={on:false,tmr:0,n:0,rx:0,L:[],open:false,cur:null,msgs:[],last:0,tmr2:0,busy:false,marca:{},ac:null,tAv:0};
const nvSon=()=>S.nvson!==0;
const nvKey=(cid,canal)=>cid+'|'+canal;
const nvItem=(cid,canal)=>NV22.L.find(k=>k.cid===cid&&k.canal===canal);
const nvSin=(cid,canal)=>(nvItem(cid,canal)||{}).sinLeer||0;
const nvNum=n=>n>99?'99+':String(n);
/* ---------- sonido: dos notas suaves; los navegadores solo lo permiten tras el primer clic o la primera tecla ---------- */
const nvAudio=()=>{try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;const c=NV22.ac||(NV22.ac=new A());if(c.state==='suspended')c.resume().catch(()=>{});return c}catch(e){return null}};
const nvBeep=()=>{const c=nvAudio();if(!c||c.state!=='running')return;[[784,0],[1047,.13]].forEach(([f,d])=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+d;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.32);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.35)})};
['pointerdown','keydown','touchstart'].forEach(e=>document.addEventListener(e,()=>{if(nvSon()){const c=nvAudio();if(c&&!NV22.unl){NV22.unl=1;try{const x=c.createBufferSource();x.buffer=c.createBuffer(1,1,22050);x.connect(c.destination);x.start(0)}catch(e){}}}},{passive:true}));
/* ¿se puede sonar ya? Si el navegador aún lo bloquea, el aviso lo dice y ofrece activarlo */
const nvSuenaYa=()=>{const c=NV22.ac;return !!(c&&c.state==='running')};
/* ---------- avisos del sistema: aparecen aunque la pestaña esté en segundo plano o el navegador minimizado ---------- */
const nvNotiPuede=()=>'Notification' in window&&window.isSecureContext!==false;
const nvNotiOK=()=>nvNotiPuede()&&Notification.permission==='granted';
const nvNoti=k=>{if(!nvNotiOK()||!k||!k.aviso)return;if(!document.hidden&&document.hasFocus())return;
 try{const n=new Notification(k.aviso.n+' · '+k.clase,{body:String(k.aviso.tx||'').slice(0,180),icon:'/img/apple-touch-icon.png',badge:'/img/favicon-32.png',tag:'elenautas-'+k.cid+'-'+k.canal,renotify:true,lang:'es'});
  n.onclick=()=>{try{window.focus()}catch(e){}nvAbre();nvChat(k.cid,k.canal);n.close()}}catch(e){}};
const nvPermiso=()=>{if(!nvNotiPuede())return;try{const p=Notification.requestPermission(r=>nvPermisoFin(r));if(p&&p.then)p.then(nvPermisoFin)}catch(e){}};
const nvPermisoFin=r=>{S.nvperm=r==='granted'?2:1;save();const o=$('#nvof');if(o)o.innerHTML='';if(r==='granted')toast('Listo: te avisaremos de los mensajes nuevos aunque estés en otra pestaña.');nvPinta()};
/* la primera vez que hay sesión con clases, se ofrece activar los avisos (una sola vez) */
const nvOfrece=()=>{if(!NV22.on||!nvNotiPuede()||Notification.permission!=='default'||S.nvperm)return;const o=$('#nvof');if(!o||o.innerHTML)return;
 o.innerHTML='<div class="nvoc" role="dialog" aria-label="Avisos de mensajes"><b>🔔 ¿Te avisamos de los mensajes?</b><span class="nvot">Así sabrás cuándo te escribe tu '+(AC.u&&AC.u.tipo==='profesor'?'alumnado':'profesor o profesora')+', aunque estés en otra pestaña.</span><span class="nvpb"><button type="button" class="btn" data-nv="permiso">Activar los avisos</button><button type="button" class="btn ghost" data-nv="nopermiso">Ahora no</button></span></div>'};
/* el botón del chat salta, el móvil vibra y, con la pestaña oculta, el título parpadea */
const nvSalta=k=>{const b=$('#nvb');if(b){b.classList.remove('salta');void b.offsetWidth;b.classList.add('salta');setTimeout(()=>b.classList.remove('salta'),2600)}
 try{if(navigator.vibrate&&nvSon())navigator.vibrate([120,60,120])}catch(e){}
 if(document.hidden&&k&&k.aviso){clearInterval(NV22.tBl);let i=0;const t0=document.title;NV22.tBl=setInterval(()=>{if(!document.hidden){clearInterval(NV22.tBl);nvTitulo();return}document.title=(i++%2)?t0:'💬 '+k.aviso.n+' te ha escrito'},1200)}};
/* con varias pestañas abiertas, solo suena en la primera que ve el mensaje */
const nvSuena=rx=>{if(!nvSon())return;try{if(+(localStorage.getItem('elenautas-nv')||0)>=rx)return;localStorage.setItem('elenautas-nv',rx)}catch(e){}nvBeep()};
/* ---------- consulta ---------- */
const nvSync=()=>{const on=!!(AC.on&&AC.u&&AC.u.clases&&AC.u.clases.length),id=on?AC.u.id:'';if(on===NV22.on&&id===NV22.uid)return;
 nvCierra();clearTimeout(NV22.tmr);Object.assign(NV22,{on,uid:id,n:0,rx:0,L:[],cur:null,msgs:[],last:0,marca:{}});nvMonta().hidden=!on;nvPinta();if(on)nvMira()};
const nvMira=()=>{clearTimeout(NV22.tmr);if(!NV22.on)return;const uid=NV22.uid;
 acApi('/api/aula/novedades').then(j=>{if(uid!==NV22.uid)return;const ant=NV22.rx,nue=ant?j.canales.filter(k=>k.rx>ant):[];
  NV22.n=j.total;NV22.L=j.canales;NV22.rx=Math.max(ant||j.ahora,...j.canales.map(k=>k.rx));
  if(nue.length){nvSuena(NV22.rx);const k=nue.filter(x=>!nvViendo(x.cid,x.canal)).sort((a,b)=>b.rx-a.rx)[0];if(k){nvAviso(k);nvNoti(k);nvSalta(k)}}
  else if(!ant)nvOfrece();
  nvPinta();nvSigue(5000,15000)}).catch(()=>{if(uid===NV22.uid)nvSigue(20000,60000)})};
const nvSigue=(a,b)=>{clearTimeout(NV22.tmr);NV22.tmr=setTimeout(nvMira,document.hidden?b:a)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&NV22.on){nvMira();if(NV22.open&&NV22.cur)nvTrae()}});
/* ¿está ese chat a la vista ahora mismo, en el panel o en el aula virtual? */
const nvViendo=(cid,canal)=>{if(document.hidden)return false;if(NV22.open&&NV22.cur&&NV22.cur.cid===cid&&NV22.cur.canal===canal)return true;const l=$('#au19list');return lpCur()==='aula-virtual'&&AU19.cid===cid&&!!l&&l.dataset.c===canal};
/* se marca como leído solo lo que está a la vista */
const nvLeido=(cid,canal,L)=>{const m=L[L.length-1],k=nvKey(cid,canal);if(!m||!nvViendo(cid,canal)||m.t<=(NV22.marca[k]||0))return;NV22.marca[k]=m.t;
 acApi('/api/aula/'+cid+'/leido',{canal,hasta:m.t}).then(j=>{const it=nvItem(cid,canal);if(it){NV22.n=Math.max(0,NV22.n-it.sinLeer+j.sinLeer);it.sinLeer=j.sinLeer}nvPinta()}).catch(()=>{NV22.marca[k]=0})};
/* ---------- icono, aviso y panel ---------- */
const nvMonta=()=>{let r=$('#nv22');if(r)return r;r=document.createElement('div');r.id='nv22';r.className='nv22';r.hidden=true;
 r.innerHTML='<div class="nvof" id="nvof"></div><div class="nvav" id="nvav" role="status" aria-live="polite"></div><section class="nvp" id="nvp" role="dialog" aria-label="Mensajes" hidden></section><button type="button" class="nvb" id="nvb" data-nv="abre" aria-expanded="false" aria-controls="nvp"><span aria-hidden="true">💬</span><b class="nvn" id="nvn" aria-hidden="true" hidden></b></button>';
 document.body.appendChild(r);
 r.addEventListener('click',ev=>{const b=ev.target.closest('[data-nv]');if(b)nvAct(b.dataset.nv,b)});
 r.addEventListener('submit',ev=>{ev.preventDefault();nvEnvia()});
 r.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&NV22.open){ev.stopPropagation();nvCierra();$('#nvb').focus()}else if(ev.target.id==='nvtx'&&ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){ev.preventDefault();nvEnvia()}});
 return r};
const nvPinta=()=>{const b=$('#nvb'),n=NV22.n,e=$('#nvn');if(!b)return;e.hidden=!n;e.textContent=nvNum(n);
 b.setAttribute('aria-label',n?'Mensajes: '+n+' sin leer':'Mensajes: ninguno sin leer');b.title=n?n+(n===1?' mensaje sin leer':' mensajes sin leer'):'Mensajes';
 nvTitulo();au19Dots();if(NV22.open&&!NV22.cur)nvLista();else nvAtras()};
const nvTitulo=()=>{const t=document.title.replace(/^\(\d+\+?\) /,''),x=(NV22.n?'('+nvNum(NV22.n)+') ':'')+t;if(document.title!==x)document.title=x};
/* cada página pone su título: se vuelve a añadir el contador cuando cambia */
new MutationObserver(()=>{if(NV22.n)nvTitulo()}).observe($('title'),{childList:true});
const nvAviso=k=>{const o=$('#nvav'),m=k.aviso;if(!o||!m||NV22.open)return;clearTimeout(NV22.tAv);const of=$('#nvof');if(of)of.innerHTML='';
 o.innerHTML='<div class="nvc nvnew"><button type="button" class="nvcb" data-nv="chat" data-cid="'+k.cid+'" data-canal="'+k.canal+'"><span class="nvk">💬 Mensaje nuevo</span><b>'+esc(m.n)+'</b> <span class="nvs">'+esc(k.clase)+' · '+esc(k.nombre)+'</span><span class="nvt">'+esc(m.tx)+'</span><span class="nvr">Responder</span></button><button type="button" class="nvx" data-nv="quita" aria-label="Cerrar el aviso">✕</button>'+(nvSon()&&!nvSuenaYa()?'<p class="nvmute">🔇 Tu navegador ha silenciado el aviso. <button type="button" class="lnk" data-nv="sonido">Activar el sonido</button></p>':'')+'</div>';
 NV22.tAv=setTimeout(()=>{o.innerHTML=''},20000)};
const nvCab=(t,sub)=>'<header class="nvh">'+(NV22.cur?'<button type="button" class="nvx" data-nv="lista" aria-label="Volver a todos los chats">←<b class="nvn" id="nvotros" hidden></b></button>':'')+'<div class="nvtt"><h2 id="nvtit" tabindex="-1">'+esc(t)+'</h2>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div><button type="button" class="nvx" data-nv="son" aria-pressed="'+nvSon()+'" aria-label="Sonido de los mensajes" title="'+(nvSon()?'Sonido activado':'Sonido desactivado')+'">'+(nvSon()?'🔔':'🔕')+'</button>'+(nvNotiPuede()&&Notification.permission!=='granted'&&Notification.permission!=='denied'?'<button type="button" class="nvx" data-nv="permiso" aria-label="Activar los avisos del navegador" title="Activar los avisos del navegador">📣</button>':'')+'<button type="button" class="nvx" data-nv="cierra" aria-label="Cerrar los mensajes">✕</button></header>';
const nvLista=()=>{const p=$('#nvp'),o=$('.nvlis',p),h=NV22.L.length?NV22.L.map(k=>'<button type="button" class="nvi'+(k.sinLeer?' sin':'')+'" data-nv="chat" data-cid="'+k.cid+'" data-canal="'+k.canal+'"><span class="nvit"><b>'+esc(k.nombre)+'</b>'+(k.t?'<time>'+au19Hora(k.t)+'</time>':'')+'</span><span class="nvs">'+esc(k.clase)+'</span><span class="nvt">'+(k.ultimo?esc((k.ultimo.mio?'Tú':k.ultimo.n)+': '+k.ultimo.tx):'Todavía no hay mensajes')+'</span>'+(k.sinLeer?'<b class="nvn">'+nvNum(k.sinLeer)+'<span class="sr"> sin leer</span></b>':'')+'</button>').join(''):'<p class="mini">Cargando los chats…</p>';
 if(o){if(o.dataset.h!==h){const f=document.activeElement,fk=f&&f.dataset&&o.contains(f)?[f.dataset.cid,f.dataset.canal]:null;o.innerHTML=h;o.dataset.h=h;if(fk){const b=$$('.nvi',o).find(x=>x.dataset.cid===fk[0]&&x.dataset.canal===fk[1]);if(b)b.focus()}}return}
 p.innerHTML=nvCab('Mensajes')+'<div class="nvlis"></div><footer class="nvf"><button type="button" class="lnk" data-nv="aula">Abrir el aula virtual</button></footer>';nvLista()};
const nvAtras=()=>{const e=$('#nvotros');if(!e||!NV22.cur)return;const n=NV22.n-nvSin(NV22.cur.cid,NV22.cur.canal);e.hidden=n<1;e.textContent=nvNum(n)};
const nvChat=(cid,canal)=>{const k=nvItem(cid,canal);if(!k)return;const P=AC.u.tipo==='profesor';NV22.cur={cid,canal};NV22.msgs=[];NV22.last=0;
 $('#nvp').innerHTML=nvCab(k.nombre,k.clase)+'<div class="nvm" id="nvm" role="log" aria-label="Mensajes" tabindex="0"><p class="mini">Cargando…</p></div><p class="nve" id="nve" role="alert"></p><form class="nvfo"><label class="sr" for="nvtx">Escribe un mensaje</label><textarea id="nvtx" rows="2" maxlength="2000" placeholder="Escribe un mensaje…"></textarea><button type="submit" class="btn">Enviar</button></form><footer class="nvf"><button type="button" class="lnk" data-nv="aula">Abrir en el aula virtual</button>'+(P?'':'<span class="mini">Tu profesor puede leer este chat.</span>')+'</footer>';
 nvAtras();nvTrae();clearInterval(NV22.tmr2);NV22.tmr2=setInterval(()=>{if(!document.hidden)nvTrae()},3000);const t=$('#nvtx');if(t)t.focus()};
const nvTrae=()=>{const c=NV22.cur;if(!c)return;acApi('/api/aula/'+c.cid+'/mensajes?canal='+encodeURIComponent(c.canal)+'&desde='+NV22.last).then(j=>{if(NV22.cur!==c)return;const pri=!NV22.last;let ch=pri;
  j.mensajes.forEach(m=>{const i=NV22.msgs.findIndex(x=>x.id===m.id);if(i<0){NV22.msgs.push(m);ch=true}else if(JSON.stringify(NV22.msgs[i])!==JSON.stringify(m)){NV22.msgs[i]=m;ch=true}});
  NV22.last=j.ahora-1500;if(ch){NV22.msgs.sort((a,b)=>a.t-b.t);nvMsgs(pri)}nvLeido(c.cid,c.canal,NV22.msgs)}).catch(e=>{if(NV22.cur===c)nvErr(e.message)})};
const nvErr=m=>{const e=$('#nve');if(e)e.textContent=m||''};
const nvMsgs=abajo=>{const o=$('#nvm');if(!o)return;const cerca=abajo||o.scrollHeight-o.scrollTop-o.clientHeight<80,P=AC.u&&AC.u.tipo==='profesor';
 o.innerHTML=NV22.msgs.length?NV22.msgs.map(m=>'<div class="nvg'+(m.de===NV22.uid?' mio':'')+'"><p class="nvs"><b>'+esc(m.de===NV22.uid?'Tú':m.n)+'</b> <time>'+au19Hora(m.t)+'</time></p><p>'+(m.oculto&&!P?'<i>Mensaje ocultado por el profesor.</i>':esc(m.tx).replace(/\n/g,'<br>')+(m.oculto?' <i>(oculto para los alumnos)</i>':''))+'</p></div>').join(''):'<p class="mini">Todavía no hay mensajes. ¡Saluda!</p>';
 if(cerca)o.scrollTop=o.scrollHeight};
const nvEnvia=()=>{const t=$('#nvtx'),c=NV22.cur;if(!t||!c||NV22.busy)return;const tx=t.value.trim();if(!tx)return;NV22.busy=true;nvErr('');
 acApi('/api/aula/'+c.cid+'/mensajes',{canal:c.canal,texto:tx}).then(j=>{if(NV22.cur!==c)return;t.value='';if(!NV22.msgs.some(x=>x.id===j.mensaje.id))NV22.msgs.push(j.mensaje);nvMsgs(true)}).catch(e=>{if(NV22.cur===c)nvErr(e.message)}).finally(()=>{NV22.busy=false;if(NV22.cur===c)t.focus()})};
const nvAbre=()=>{NV22.open=true;const p=$('#nvp');p.hidden=false;$('#nvb').setAttribute('aria-expanded','true');$('#nvav').innerHTML='';const of=$('#nvof');if(of)of.innerHTML=''};
const nvCierra=()=>{NV22.open=false;NV22.cur=null;clearInterval(NV22.tmr2);const p=$('#nvp');if(p){p.hidden=true;p.innerHTML='';$('#nvb').setAttribute('aria-expanded','false')}};
const nvAct=(a,b)=>{
 if(a==='abre'){if(NV22.open)return nvCierra();nvAbre();nvLista();$('#nvtit').focus();nvMira()}
 else if(a==='cierra'){nvCierra();$('#nvb').focus()}
 else if(a==='quita')$('#nvav').innerHTML='';
 else if(a==='permiso')nvPermiso();
 else if(a==='nopermiso'){S.nvperm=1;save();$('#nvof').innerHTML=''}
 else if(a==='sonido'){const c=nvAudio();if(c&&c.resume)c.resume().then(()=>{nvBeep();const p=$('.nvmute');if(p)p.remove()}).catch(()=>{})}
 else if(a==='lista'){NV22.cur=null;clearInterval(NV22.tmr2);$('#nvp').innerHTML='';nvLista();$('#nvtit').focus()}
 else if(a==='chat'){const {cid,canal}=b.dataset;nvAbre();nvChat(cid,canal)}
 else if(a==='son'){S.nvson=nvSon()?0:1;save();const s=nvSon();b.setAttribute('aria-pressed',s);b.textContent=s?'🔔':'🔕';b.title=s?'Sonido activado':'Sonido desactivado';if(s)nvBeep()}
 else if(a==='aula'){const c=NV22.cur;nvCierra();if(c){if(AU19.cid!==c.cid){AU19.st=null;AU19.msgs={};AU19.last={}}au19Leave();Object.assign(AU19,{cid:c.cid,canal:c.canal,sala:'',tab:'chat'});S.au19c=c.cid;save()}
  if(LEP)lpGo('aula-virtual');else if(location.hash==='#aula-virtual')renderAula19();else location.hash='aula-virtual'}};
