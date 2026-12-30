/* ELEnautas · Cuentas: conexión con el servidor y puntos */
/* ===== Cuentas de profesores y alumnos (versión con servidor) =====
   Profesorado: clases con código, alumnos adultos (también con cuenta de clase sin correo), visitas, puntos, actividades y tareas.
   Alumnado: tareas del profesor, envío de trabajos al profesor, puntos y clases. */
const AC={on:false,u:null,prov:{},tab:'',cid:'',clase:null,clases:{},tareas:null,cred:null,pend:{mas:0,hechas:0},t:0,last:'',msg:'',err:''};
const acApi=(p,d,m)=>fetch(p,{method:m||(d?'POST':'GET'),credentials:'same-origin',headers:d?{'Content-Type':'application/json'}:{},body:d?JSON.stringify(d):undefined}).then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok)throw new Error(j.error||'No se ha podido completar.');return j}));
const acChip=()=>{const c=$('#acchip');if(!c)return;c.hidden=!AC.on;const t=$('#acchipt');if(t)t.textContent=AC.u?(AC.u.nombre||'Mi cuenta').split(' ')[0]:'Entrar';nvSync();try{tvSync()}catch(e){}};
const acInit=()=>{if(!(window.ELENODE&&window.ELENODE.cuentas))return;AC.on=true;AC.prov=window.ELENODE.proveedores||{};acApi('/api/cuenta').then(j=>{AC.u=j.usuario;acChip();if(lpCur()==='cuenta')renderCuenta();if(lpCur()==='aula-virtual')renderAula19()}).catch(()=>{acChip()})};
window.addEventListener('lenode',acInit);
/* puntos y actividades: la página los suma y el servidor los guarda en la cuenta */
const acPts=n=>{if(!AC.u)return;AC.pend.mas+=Math.max(0,+n||0);AC.pend.hechas++;clearTimeout(AC.t);AC.t=setTimeout(acFlush,3500)};
const acFlush=()=>{if(!AC.u||(!AC.pend.mas&&!AC.pend.hechas))return;const d=AC.pend;AC.pend={mas:0,hechas:0};acApi('/api/cuenta/progreso',d).then(j=>{AC.u.pts=j.pts;AC.u.hechas=j.hechas}).catch(()=>{AC.pend.mas+=d.mas;AC.pend.hechas+=d.hechas})};
window.addEventListener('pagehide',()=>{if(AC.u&&(AC.pend.mas||AC.pend.hechas)){try{navigator.sendBeacon('/api/cuenta/progreso',new Blob([JSON.stringify(AC.pend)],{type:'application/json'}))}catch(e){}}});
