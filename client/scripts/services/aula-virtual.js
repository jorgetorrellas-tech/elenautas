/* ELEnautas · Aula virtual: conexión con el servidor */
/* ===== v19 · Aula virtual: chat, equipos, salas con pizarra, archivos y videollamada, biblioteca de clase ===== */
const AU19={cid:'',st:null,tab:'chat',canal:'clase',msgs:{},last:{},sala:'',piz:{gen:-1,v:0,t:[]},err:'',busy:false,tmr:0,tmr2:0,call:null,ptool:{c:'#22203a',w:4}};
const au19Api=(p,d)=>acApi('/api/aula/'+AU19.cid+(p?'/'+p:''),d);
const au19Hora=t=>{const d=new Date(t),h=new Date();return (d.toDateString()===h.toDateString()?'':d.toLocaleDateString('es-ES',{day:'numeric',month:'short'})+' ')+d.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})};
const au19Tam=b=>b>1048576?(Math.round(b/104857.6)/10)+' MB':Math.max(1,Math.round(b/1024))+' KB';
const AU19IC={pdf:'📕',png:'🖼️',jpg:'🖼️',webp:'🖼️',gif:'🖼️',mp3:'🎧',m4a:'🎧',ogg:'🎧',wav:'🎧',weba:'🎧',mp4:'🎬',webm:'🎬',txt:'📄',docx:'📝',odt:'📝',pptx:'📊',odp:'📊',xlsx:'📈',ods:'📈'};
const au19Msg=(m,t)=>{AU19.err=t?m:'';AU19.ok=t?'':m;const e=$('#au19msg');if(e){e.textContent=m||'';e.className='acmsg'+(m?(t?' bad':' ok'):'')}};
const au19Clases=()=>(AC.u&&AC.u.clases)||[];
/* ---------- carga ---------- */
const au19Load=(keep)=>{if(!AU19.cid)return Promise.resolve();return au19Api('').then(j=>{AU19.st=j;if(!keep)AU19.err='';if(AU19.sala&&!j.salas.some(s=>s.id===AU19.sala)){au19Leave();AU19.sala=''}if(!j.canales.some(c=>c.id===AU19.canal))AU19.canal='clase';renderAula19()}).catch(e=>{AU19.st=null;au19Msg(e.message,1);renderAula19()})};
const au19Poll=()=>{clearInterval(AU19.tmr);clearInterval(AU19.tmr2);if(!AU19.cid||lpCur()!=='aula-virtual')return;
 AU19.tmr=setInterval(()=>{if(document.hidden||lpCur()!=='aula-virtual'){if(lpCur()!=='aula-virtual')au19Stop();return}const c=AU19.sala?'sala:'+AU19.sala:AU19.canal;if(AU19.tab==='chat'||AU19.sala)au19Fetch(c);if(AU19.sala)au19PizFetch()},3000);
 AU19.tmr2=setInterval(()=>{if(!document.hidden&&lpCur()==='aula-virtual'&&!AU19.busy)au19Api('').then(j=>{const prev=JSON.stringify([AU19.st&&AU19.st.canales.map(c=>c.id),AU19.st&&AU19.st.salas,AU19.st&&AU19.st.archivos.length,AU19.st&&AU19.st.avisos.length]);AU19.st=j;if(JSON.stringify([j.canales.map(c=>c.id),j.salas,j.archivos.length,j.avisos.length])!==prev&&!au19Typing())renderAula19();else au19Dots()}).catch(()=>{})},20000)};
const au19Typing=()=>{const a=document.activeElement;return a&&(a.id==='au19tx'||a.closest&&a.closest('.au19form'))};
const au19Stop=()=>{clearInterval(AU19.tmr);clearInterval(AU19.tmr2);au19Leave()};
const au19Fetch=(canal,full)=>{const cid=AU19.cid,L=AU19.msgs[canal]||[],d=full?0:(AU19.last[canal]||0);return au19Api('mensajes?canal='+encodeURIComponent(canal)+'&desde='+d).then(j=>{let ch=false;j.mensajes.forEach(m=>{const i=L.findIndex(x=>x.id===m.id);if(i>=0){if(JSON.stringify(L[i])!==JSON.stringify(m)){L[i]=m;ch=true}}else{L.push(m);ch=true}});AU19.msgs[canal]=L;AU19.last[canal]=Math.max(AU19.last[canal]||0,j.ahora-1500);if(ch||full)au19DrawMsgs(canal);nvLeido(cid,canal,L)}).catch(()=>{})};
