/* ELEnautas · Registro de ejercicios: guarda en la cuenta cada respuesta a un ejercicio, un juego o un texto */
/* Cada motor de ejercicios llama a rgEj con la pregunta y la respuesta. Solo se guarda si la persona ha entrado en su cuenta;
   los registros se mandan por lotes a POST /api/cuenta/ejercicios y el servidor los guarda en la base de datos. */
const RG23={Q:[],t:0,en:null,ult:{}};
const RGT={choice:'elegir',sort:'clasificar',order:'ordenar',gap:'completar',dict:'dictado'};
/* texto legible a partir del HTML de un enunciado o de una opción */
const rgTx=h=>{const t=document.createElement('textarea');t.innerHTML=xStrip(h);return t.value};
/* tipo, clave del ejercicio, enunciado (HTML), respuesta (texto), solución (HTML), ¿correcta? (true, false o null) y otros datos:
   aciertos, total, puntos y una:1 para no repetir la misma respuesta cuando se comprueban varios huecos a la vez */
const rgEj=(tipo,clave,q,r,s,ok,x)=>{try{if(!AC.u)return;x=x||{};clave=String(clave||'');r=String(r==null?'':r).slice(0,12000);
  const u=tipo+'|'+clave;if(x.una&&RG23.ult[u]===r)return;if(x.una)RG23.ult[u]=r;
  RG23.Q.push({uid:AC.u.id,cuando:Date.now(),d:{tipo,clave,enunciado:rgTx(q||'').slice(0,1500),respuesta:r,solucion:rgTx(s||'').slice(0,1500),correcta:ok==null?null:!!ok,aciertos:x.aciertos,total:x.total,puntos:x.puntos,
   pagina:(location.pathname+location.hash).slice(0,200),titulo:document.title.replace(/^\(\d+\+?\) /,'').slice(0,200)}});
  if(RG23.Q.length>1000)RG23.Q.shift();rgPronto(4000)}catch(e){}};
const rgPronto=ms=>{if(!RG23.t)RG23.t=setTimeout(()=>{RG23.t=0;rgEnvia()},ms)};
/* saca de la cola un lote que cabe en una petición (el servidor admite 20 KB y 60 registros) */
const rgLote=()=>{const uid=AC.u&&AC.u.id;RG23.Q=RG23.Q.filter(x=>x.uid===uid);const L=[],J=[];let n=20;
 while(RG23.Q.length&&L.length<60){const x=RG23.Q[0],d=Object.assign({hace:Date.now()-x.cuando},x.d);let j=JSON.stringify(d),b=new Blob([j]).size;
  while(b>17000){d.respuesta=d.respuesta.slice(0,Math.floor(d.respuesta.length*.8));j=JSON.stringify(d);b=new Blob([j]).size}
  if(L.length&&n+b+1>18000)break;L.push(RG23.Q.shift());J.push(j);n+=b+1}
 return {L,body:'{"lista":['+J.join(',')+']}'}};
const rgEnvia=()=>{if(RG23.en)return RG23.en;const p=RG23.en=rgManda();p.finally(()=>{RG23.en=null;if(RG23.Q.length)rgPronto(4000)});return p};
const rgManda=async()=>{while(AC.u&&RG23.Q.length){const {L,body}=rgLote();if(!L.length)break;let st=0;
   /* keepalive deja terminar el envío aunque se cierre la página, pero el navegador solo reserva 64 KB para esas peticiones y
      no los libera hasta leer la respuesta: se lee siempre, y si un envío falla, el siguiente intento va sin keepalive */
   try{const r=await fetch('/api/cuenta/ejercicios',{method:'POST',credentials:'same-origin',keepalive:!RG23.sinKa,headers:{'Content-Type':'application/json'},body});st=r.status;RG23.sinKa=0;await r.text()}catch(e){if(!st&&!RG23.sinKa){RG23.sinKa=1;RG23.Q=L.concat(RG23.Q);continue}}
   /* sin conexión, servidor ocupado o reiniciándose: se vuelve a intentar */
   if(!st||st===429||st>=500){RG23.Q=L.concat(RG23.Q);rgPronto(30000);break}}};
/* al salir de la página o cambiar de pestaña */
const rgFin=()=>{const a=document.activeElement;if(a&&a.tagName==='TEXTAREA')rgTexto(a);try{while(AC.u&&RG23.Q.length){const {L,body}=rgLote();if(!L.length)break;if(!navigator.sendBeacon('/api/cuenta/ejercicios',new Blob([body],{type:'application/json'}))){RG23.Q=L.concat(RG23.Q);break}}}catch(e){}};
window.addEventListener('pagehide',rgFin);
document.addEventListener('visibilitychange',()=>{if(document.hidden)rgFin()});
/* textos libres (lecturas, exámenes, misiones, producción escrita): se guarda cada versión al terminar de escribir.
   No se guardan los formularios de datos personales, los de contacto ni lo que se escribe en el buscador. */
const RGTA='textarea[data-dlw],textarea.x30ta,textarea.tmtka,textarea[id^="w-"],textarea[data-m18n],textarea[id^="mn-"],textarea[id^="fgpt-"],textarea#mt,input[data-eff]';
const rgTexto=t=>{if(!AC.u||!t.matches||!t.matches(RGTA))return;const v=t.value.trim();if(!v||t.dataset.rg===v)return;t.dataset.rg=v;
 const l=(t.labels&&t.labels[0]&&t.labels[0].innerText)||t.getAttribute('aria-label')||'',c=t.closest('.x30c,article,li,section,details'),h=c&&c.querySelector('h2,h3,h4,legend,summary,header b'),i=c&&c.querySelector('.x30q,.x30ins');
 rgEj('texto',t.dataset.dlw||t.dataset.w||(t.dataset.eff?t.dataset.eff+'-'+t.dataset.f:t.id||t.dataset.t||''),esc([h&&h.textContent,i&&i.textContent,l].filter(Boolean).join(' · ')),v,'',null)};
document.addEventListener('change',ev=>rgTexto(ev.target));
