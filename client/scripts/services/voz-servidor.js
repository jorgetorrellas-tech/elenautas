/* ELEnautas · Voz neuronal del servidor (Piper) */
/* ===== Voz neuronal de ELEnautas (versión con servidor): Piper genera el audio; si no está, se usa la mejor voz del navegador ===== */
const VZ={on:false,voces:[],q:[],cur:null,tok:0};
const vzInit=()=>{const L=window.ELENODE&&window.ELENODE.voz;VZ.on=!!(L&&L.voces&&L.voces.length);VZ.voces=VZ.on?L.voces:[];try{loadV()}catch(e){}};
window.addEventListener('lenode',vzInit);
const vzId=g=>{if(!VZ.on)return '';const ok=k=>VZ.voces.some(v=>v.id===k);if(S.vz&&ok(S.vz))return S.vz;const w=(g||S.vg||'f')==='m'?['carlos','diego']:['lucia','angelina'];return w.find(ok)||VZ.voces[0].id};
const vzUrl=(t,id,f)=>'/api/voz?v='+encodeURIComponent(id)+'&r='+(Math.round(RT*(f||1)*100)/100)+'&t='+encodeURIComponent(t);
const vzUse=()=>VZ.on&&!S.vn;
