/* ELEnautas · Aula virtual: videollamada (WebRTC) */
/* ---------- videollamada (WebRTC, malla de hasta ocho personas) ---------- */
const au19CallDraw=()=>{const o=$('#au19call');if(!o)return;const st=AU19.st,s=st&&st.salas.find(x=>x.id===AU19.sala),c=AU19.call;
 if(!s||!s.video){o.innerHTML='<h3 class="h4">Videollamada</h3><p class="mini">'+(st&&st.yo.profesor?'Actívala en la lista de salas (botón «Activar vídeo»).':'El profesor no ha activado la videollamada en esta sala.')+'</p>';return}
 if(!window.RTCPeerConnection||!navigator.mediaDevices){o.innerHTML='<h3 class="h4">Videollamada</h3><p class="mini">Este navegador no permite videollamadas.</p>';return}
 o.innerHTML='<h3 class="h4">Videollamada</h3><p class="mini">Gratuita y directa entre los dispositivos. En algunas redes de centros escolares no conecta sin un servidor de retransmisión: si no ves a las demás personas, sigue con el chat y la pizarra.</p>'
 +(c?'<div class="au19vids" id="au19vids"></div><div class="row"><button type="button" class="btn ghost" data-act="au19mic">'+(c.mic?'🎙️ Silenciar':'🔇 Activar micrófono')+'</button>'+(c.local.getVideoTracks().length?'<button type="button" class="btn ghost" data-act="au19cam">'+(c.cam?'📷 Apagar cámara':'📷 Encender cámara')+'</button>':'<span class="mini">Sin cámara: solo audio</span>')+'<button type="button" class="btn" data-act="au19colgar">📞 Salir de la llamada</button></div><p class="mini" id="au19cst" aria-live="polite"></p>':'<button type="button" class="btn" data-act="au19llamar">🎥 Unirse a la videollamada</button>');
 if(c)au19Vids()};
const au19Vids=()=>{const o=$('#au19vids'),c=AU19.call;if(!o||!c)return;const want=['me'].concat(Object.keys(c.peers));
 [...o.children].forEach(el=>{if(!want.includes(el.dataset.p))el.remove()});
 want.forEach(k=>{let el=o.querySelector('[data-p="'+k+'"]');if(!el){el=document.createElement('figure');el.dataset.p=k;el.className='au19v';el.innerHTML='<video autoplay playsinline'+(k==='me'?' muted':'')+'></video><figcaption></figcaption>';o.appendChild(el)}const v=el.querySelector('video'),st=k==='me'?c.local:c.peers[k].stream;if(k==='me')v.muted=true;if(st&&v.srcObject!==st){v.srcObject=st;const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}el.querySelector('figcaption').textContent=k==='me'?'Tú':(c.peers[k].nombre||'')+(c.peers[k].estado&&c.peers[k].estado!=='connected'?' · '+({new:'conectando',connecting:'conectando',checking:'conectando',failed:'no conecta',disconnected:'desconectado'}[c.peers[k].estado]||c.peers[k].estado):'')})};
const au19Signal=(para,tipo,datos)=>au19Api('llamada/'+AU19.sala,{accion:'senal',para,tipo,datos}).catch(()=>{});
const au19Peer=(pid,nombre)=>{const c=AU19.call;if(c.peers[pid])return c.peers[pid];const pc=new RTCPeerConnection({iceServers:AU19.st.ice});const P={pc,nombre,stream:null,cola:[],estado:'new'};c.peers[pid]=P;
 c.local.getTracks().forEach(t=>pc.addTrack(t,c.local));
 pc.onicecandidate=e=>{if(e.candidate)au19Signal(pid,'ice',e.candidate.toJSON())};
 pc.ontrack=e=>{P.stream=e.streams[0];au19Vids()};
 pc.onconnectionstatechange=()=>{P.estado=pc.connectionState;au19Vids();const s=$('#au19cst');if(s&&pc.connectionState==='failed')s.textContent='No se ha podido conectar con '+nombre+'. Puede que la red del centro lo impida.'};
 return P};
const au19CallTick=()=>{const c=AU19.call;if(!c)return;au19Api('llamada/'+AU19.sala).then(async j=>{if(!AU19.call)return;const me=AU19.st.yo.id,ids=j.presentes.map(p=>p.id);
 for(const k of Object.keys(c.peers))if(!ids.includes(k)){try{c.peers[k].pc.close()}catch(e){}delete c.peers[k]}
 for(const p of j.presentes)if(p.id!==me&&!c.peers[p.id]&&me<p.id){const P=au19Peer(p.id,p.nombre);const of=await P.pc.createOffer();await P.pc.setLocalDescription(of);au19Signal(p.id,'offer',{type:of.type,sdp:of.sdp})}
 for(const s of j.senales){const nombre=(j.presentes.find(p=>p.id===s.de)||{}).nombre||'';let P=c.peers[s.de];
  try{if(s.tipo==='offer'){P=P||au19Peer(s.de,nombre);await P.pc.setRemoteDescription(s.datos);for(const ic of P.cola)await P.pc.addIceCandidate(ic);P.cola=[];const an=await P.pc.createAnswer();await P.pc.setLocalDescription(an);au19Signal(s.de,'answer',{type:an.type,sdp:an.sdp})}
   else if(s.tipo==='answer'&&P){await P.pc.setRemoteDescription(s.datos);for(const ic of P.cola)await P.pc.addIceCandidate(ic);P.cola=[]}
   else if(s.tipo==='ice'&&P){if(P.pc.remoteDescription)await P.pc.addIceCandidate(s.datos);else P.cola.push(s.datos)}}catch(e){}}
 au19Vids()}).catch(()=>{})};
const au19Call=()=>{navigator.mediaDevices.getUserMedia({audio:true,video:{width:{ideal:640},height:{ideal:360}}}).catch(()=>navigator.mediaDevices.getUserMedia({audio:true})).then(local=>au19Api('llamada/'+AU19.sala,{accion:'entrar'}).then(()=>{AU19.call={local,peers:{},mic:true,cam:local.getVideoTracks().length>0,tmr:setInterval(au19CallTick,1500)};au19CallDraw();au19CallTick()}).catch(e=>{local.getTracks().forEach(t=>t.stop());au19Msg(e.message,1)})).catch(()=>au19Msg('No hay permiso para usar la cámara o el micrófono. Revisa los permisos del navegador.',1))};
const au19Leave=()=>{const c=AU19.call;if(!c)return;AU19.call=null;clearInterval(c.tmr);Object.values(c.peers).forEach(p=>{try{p.pc.close()}catch(e){}});c.local.getTracks().forEach(t=>t.stop());if(AU19.sala)au19Api('llamada/'+AU19.sala,{accion:'salir'}).catch(()=>{});au19CallDraw()};
window.addEventListener('pagehide',()=>{if(AU19.call&&AU19.sala){try{navigator.sendBeacon&&fetch('/api/aula/'+AU19.cid+'/llamada/'+AU19.sala,{method:'POST',keepalive:true,credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({accion:'salir'})})}catch(e){}}});
