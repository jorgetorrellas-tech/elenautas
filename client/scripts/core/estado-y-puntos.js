/* ELEnautas · Estado de la persona usuaria, guardado en el navegador, puntos y rachas */
const UM=Object.fromEntries(U.map(u=>[u.id,u]));
const FM=Object.fromEntries(F.map(f=>[f.id,f]));
const MM=Object.fromEntries(MIS.map(m=>[m.id,m]));
const KEY='elenautas-v2';
/* clave con el nombre anterior de la web (LetraELE): se lee una sola vez para no perder el progreso guardado y después se borra */
const KEY0='letraele-v2';
const BLANK=()=>({pts:0,done:{},units:{},w:{},cd:{},fic:{},mural:[],mis:{},route:{},bingo:{},bl:0,days:[],name:'',myroute:['','','','',''],gl:'A1',cl:'Todos',lang:'en',fs:1,hc:0,easy:0});
let S=BLANK();
try{let r=localStorage.getItem(KEY);if(!r){r=localStorage.getItem(KEY0);if(r){localStorage.setItem(KEY,r);localStorage.removeItem(KEY0)}}if(r)S=Object.assign(BLANK(),JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const EX={},ORD={};
let RT=0.92,VI=-1,VO=[],CUR=null,AD=false,booted=false,tT=0;

const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),3000)};
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dkey(new Date());
const streak=()=>{const d=new Date();if(!S.days.includes(dkey(d)))d.setDate(d.getDate()-1);let c=0;while(S.days.includes(dkey(d))){c++;d.setDate(d.getDate()-1)}return c};
const rank=p=>{let i=0;RANKS.forEach((r,j)=>{if(p>=r[0])i=j});const nx=RANKS[i+1];return {i,n:RANKS[i][1],next:nx?nx[1]:null,need:nx?nx[0]-p:0,prog:nx?Math.round((p-RANKS[i][0])/(nx[0]-RANKS[i][0])*100):100}};
const updPts=()=>{const r=rank(S.pts);const pt=$('#ptsTop');if(pt)pt.innerHTML=S.pts+' puntos <small>· '+r.n+'</small>';
 const hr=$('#hRank');if(hr){hr.textContent=r.n;$('#hPts').textContent=S.pts;$('#hStreak').textContent=streak()}};
const addPts=(n,msg)=>{try{acPts(n)}catch(e){}rgEj('puntos','',msg||'+'+n+' puntos','','',null,{puntos:n});const before=rank(S.pts).i;S.pts+=n;if(!S.days.includes(today()))S.days.push(today());save();updPts();const after=rank(S.pts);
 toast(after.i>before?'¡Nuevo rango: '+after.n+'! '+(msg||''):(msg||('+'+n+' puntos')))};
