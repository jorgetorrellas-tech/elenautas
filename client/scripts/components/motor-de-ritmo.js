/* ELEnautas · Motor de ritmo con Web Audio */
/* ===== v15 · Motor de ritmo con Web Audio: palmas, cajón, claves, güira, tambores, bajo y acordes ===== */
let RA=null,RAG=null,RANB=null;
const raCtx=()=>{try{if(!RA){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;RA=new C();RAG=RA.createGain();RAG.gain.value=.75;RAG.connect(RA.destination)}if(RA.state==='suspended')RA.resume();return RA}catch(e){return null}};
const raNoise=c=>{if(RANB)return RANB;const n=Math.floor(c.sampleRate*.6),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;RANB=b;return b};
const raEnv=(c,t,g0,dec)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,g0),t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dec);g.connect(RAG);return g};
const raN=(c,t,type,f,q,g0,dec)=>{const s=c.createBufferSource();s.buffer=raNoise(c);const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;s.connect(fl);fl.connect(raEnv(c,t,g0,dec));s.start(t,Math.random()*.3);s.stop(t+dec+.03)};
const raO=(c,t,type,f0,f1,g0,dec)=>{const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+dec*.8);o.connect(raEnv(c,t,g0,dec));o.start(t);o.stop(t+dec+.03)};
/* Instrumentos sintetizados (aproximaciones para el aula) */
const RAI={
 pc:(c,t,v)=>{raN(c,t,'bandpass',2300,.9,.9*v,.09);raN(c,t+.011,'bandpass',1750,1,.5*v,.07)},
 ps:(c,t,v)=>raN(c,t,'bandpass',820,1.5,.8*v,.06),
 cj:(c,t,v)=>{raO(c,t,'sine',96,52,.95*v,.2);raN(c,t,'lowpass',420,1,.3*v,.07)},
 ct:(c,t,v)=>{raN(c,t,'highpass',1500,.7,.6*v,.11);raO(c,t,'triangle',230,180,.22*v,.08)},
 k:(c,t,v)=>raO(c,t,'sine',125,45,1.05*v,.28),
 cl:(c,t,v)=>{raO(c,t,'sine',2500,0,.5*v,.05);raO(c,t,'triangle',1250,0,.2*v,.04)},
 sh:(c,t,v)=>raN(c,t,'highpass',5200,.7,.38*v,.05),
 gu:(c,t,v)=>raN(c,t,'highpass',6500,.8,.42*v,.065),
 bo:(c,t,v)=>raO(c,t,'sine',430,330,.6*v,.12),
 co:(c,t,v)=>raO(c,t,'sine',265,215,.75*v,.2),
 cb:(c,t,v)=>{raO(c,t,'square',560,0,.11*v,.14);raO(c,t,'square',845,0,.09*v,.14)},
 bs:(c,t,v,s,n)=>raO(c,t,'triangle',[110,110,82.4,98][Math.floor(s*4/(n||16))%4],0,.7*v,.3),
 ch:(c,t,v)=>{[220,261.6,329.6].forEach(f=>raO(c,t,'triangle',f,0,.13*v,.17))},
 ya:(c,t,v)=>{raO(c,t,'sine',1900,0,.45*v,.45);raO(c,t,'sine',2870,0,.22*v,.35)}};
const RAIN={pc:'Palmas claras',ps:'Palmas sordas',cj:'Cajón (grave)',ct:'Cajón (agudo)',k:'Bombo o tambora',cl:'Clave',sh:'Maracas o guacharaca',gu:'Güira',bo:'Bongó',co:'Conga o llamador',cb:'Campana',bs:'Bajo',ch:'Acordes',ya:'Yunque'};
/* Reproductor con planificación anticipada: x = golpe, X = golpe fuerte, o = golpe suave */
const RX={on:false,p:null,i:0,t:0,bpm:100,tm:0,vis:[],cb:null,acc:[],max:0,end:null};
const raVel=(str,s)=>{const ch=str[s%str.length];return ch==='X'?1.25:ch==='x'?1:ch==='o'?.45:0};
const raTick=()=>{const c=RA;if(!RX.on||!c)return;const dt=60/RX.bpm/(RX.p.sub||1);
 while(RX.t<c.currentTime+.12){
  if(RX.max&&RX.i>=RX.max){const e=RX.end,cb=RX.cb,w=Math.max(0,(RX.t-c.currentTime)*1000);RX.on=false;clearInterval(RX.tm);setTimeout(()=>{if(cb)try{cb(-1)}catch(x){}if(e)e()},w);return}
  const s=RX.i%RX.p.n;for(const k in RX.p.tr){const v=raVel(RX.p.tr[k],s);if(v&&RAI[k])RAI[k](c,RX.t,v,s,RX.p.n)}
  RX.vis.push([RX.t,s]);if((RX.p.hit||[]).includes(s)){RX.acc.push(RX.t);if(RX.acc.length>48)RX.acc.shift()}
  RX.t+=dt;RX.i++}};
const raDraw=()=>{if(!RX.on||!RA)return;const now=RA.currentTime;while(RX.vis.length&&RX.vis[0][0]<=now){const s=RX.vis.shift()[1];if(RX.cb)try{RX.cb(s)}catch(e){}}requestAnimationFrame(raDraw)};
const raStop=silent=>{RX.on=false;clearInterval(RX.tm);RX.vis=[];const cb=RX.cb;RX.cb=null;RX.end=null;if(cb&&!silent)try{cb(-1)}catch(e){}};
const raPlay=(p,bpm,o)=>{o=o||{};const c=raCtx();if(!c||!p||!p.tr)return false;raStop();Object.assign(RX,{on:true,fl:0,rt:0,p,bpm:bpm||p.bpm||100,i:0,t:c.currentTime+.1,cb:o.cb||null,acc:[],vis:[],max:o.max||0,end:o.end||null});RX.tm=setInterval(raTick,25);raTick();requestAnimationFrame(raDraw);return true};
const raTap=()=>{if(!RX.on||!RA)return 9;const now=RA.currentTime;let b=9;RX.acc.forEach(t=>{const d=Math.abs(now-t);if(d<b)b=d});return b};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&RX.on)raStop()});
