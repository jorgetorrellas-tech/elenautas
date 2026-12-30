/* ELEnautas · Reproductor único de audio con pausa, atrás y adelante */
/* ===== v20 · Reproductor único: todos los audios de ELEnautas con pausa, atrás y adelante ===== */
const AP={L:[],i:0,tok:0,on:false,paused:false,cur:null,onEach:null,onEnd:null};
const apSpeakU=(it,done)=>{if(!hasTTS){done();return}
 try{const v=it.bv||curVoice(),nat=v&&vq(v)>=50,u=new SpeechSynthesisUtterance(it.t);u.lang=v?v.lang:'es-ES';if(v)u.voice=v;u.rate=RT*(it.r||1)*(it.bv?1:(nat?1:.95));u.pitch=it.p||(nat?1:.94);u.onend=done;u.onerror=done;speechSynthesis.speak(u)}catch(e){done()}};
const apHalt=()=>{if(AP.cur){try{AP.cur.onended=AP.cur.onerror=null;AP.cur.pause();AP.cur.src=''}catch(e){}AP.cur=null}if(hasTTS){try{speechSynthesis.cancel()}catch(e){}}};
const apRun=resume=>{const tok=++AP.tok;if(AP.i>=AP.L.length){apEnd();return}const it=AP.L[AP.i];AP.on=true;AP.paused=false;apBar();if(AP.onEach){try{AP.onEach(AP.i)}catch(e){}}
 let done=false;const next=()=>{if(done||tok!==AP.tok)return;done=true;AP.cur=null;AP.i++;setTimeout(()=>{if(tok===AP.tok)apRun()},it.g||120)};
 if(resume&&AP.cur){const a=AP.cur;a.onended=next;a.onerror=next;const p=a.play();if(p&&p.catch)p.catch(()=>next());return}
 apHalt();
 if(it.vz&&vzUse()){const a=new Audio();a.preload='auto';a.src=vzUrl(it.t,it.vz,it.r);AP.cur=a;
  const fall=()=>{if(done||tok!==AP.tok)return;a.onended=a.onerror=null;AP.cur=null;apSpeakU(it,next)};a.onended=next;a.onerror=fall;
  const p=a.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name==='AbortError')return;fall()})}
 else apSpeakU(it,next)};
const apEnd=()=>{const f=AP.onEnd;AP.on=false;AP.paused=false;AP.tok++;AP.cur=null;AP.onEach=AP.onEnd=null;apBar();if(f){try{f()}catch(e){}}};
const apPlay=(L,onEach,onEnd)=>{apStop();L=(L||[]).map(x=>x&&Object.assign({},x,{t:tts21s(x.t)})).filter(x=>x&&String(x.t||'').trim());if(!L.length)return;
 if(!hasTTS&&!vzUse()){toast('Tu navegador no ofrece lectura en voz alta. Pide a alguien que te lea la frase.');return}
 AP.L=L;AP.i=0;AP.onEach=onEach||null;AP.onEnd=onEnd||null;apRun()};
const apSay=t=>{let D=null;try{if(S.dlg21!==false)D=dlg21Items(t)}catch(e){D=null}if(D&&D.length){apPlay(D);return}const id=vzUse()?vzId():null;apPlay(chunks(tts21s(t)).map((c,i,a)=>({t:c,vz:id,g:i===a.length-1?120:220})))};
const apStop=()=>{AP.tok++;apHalt();const was=AP.on;AP.on=false;AP.paused=false;AP.onEach=AP.onEnd=null;if(was)apBar()};
const apToggle=()=>{if(!AP.on&&!AP.paused)return;if(AP.paused){apRun(true);return}
 AP.paused=true;AP.tok++;if(AP.cur){try{AP.cur.pause()}catch(e){}}else if(hasTTS){try{speechSynthesis.cancel()}catch(e){}}apBar()};
const apJump=d=>{if(!AP.L.length||(!AP.on&&!AP.paused))return;AP.tok++;apHalt();AP.i=Math.max(0,Math.min(AP.L.length-1,AP.i+d));apRun()};
/* barra flotante */
const apBar=()=>{let b=document.getElementById('ap20');if(!b){b=document.createElement('div');b.id='ap20';b.className='ap20';b.setAttribute('role','region');b.setAttribute('aria-label','Reproductor de audio');document.body.appendChild(b)}
 const act=(AP.on||AP.paused)&&(AP.L.length>1||String((AP.L[0]||{}).t||'').length>60);b.hidden=!act;if(!act){b.innerHTML='';return}const it=AP.L[AP.i]||{t:''},tx=String(it.t);
 b.innerHTML='<span class="ap20i" aria-hidden="true">'+(AP.paused?'⏸️':'🔊')+'</span><span class="ap20t"><b>'+(AP.i+1)+'/'+AP.L.length+'</b> '+esc(tx.length>70?tx.slice(0,68)+'…':tx)+'</span>'
  +'<span class="ap20b"><button type="button" data-act="ap-prev" aria-label="Frase anterior" title="Atrás">⏪</button><button type="button" data-act="ap-tog" aria-label="'+(AP.paused?'Seguir':'Pausa')+'" title="'+(AP.paused?'Seguir':'Pausa')+'">'+(AP.paused?'▶️':'⏸️')+'</button><button type="button" data-act="ap-next" aria-label="Frase siguiente" title="Adelante">⏩</button><button type="button" data-act="ap-stop" aria-label="Parar" title="Parar">⏹️</button></span>'};
const apBtns='<span class="ap20in" role="group" aria-label="Control del audio"><button type="button" class="btn ghost" data-act="ap-prev" title="Frase anterior">⏪ Atrás</button><button type="button" class="btn ghost" data-act="ap-tog" title="Pausa o seguir">⏯ Pausa</button><button type="button" class="btn ghost" data-act="ap-next" title="Frase siguiente">⏩ Adelante</button></span>';
const v20ap=(a,b)=>{if(a==='ap-prev'){apJump(-1);return true}if(a==='ap-next'){apJump(1);return true}if(a==='ap-tog'){apToggle();return true}if(a==='ap-stop'){apStop();try{if(POD&&POD.on)podStop()}catch(e){}return true}return false};
document.addEventListener('keydown',ev=>{if(!(AP.on||AP.paused))return;const t=ev.target;if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable))return;if(ev.altKey&&ev.key==='ArrowLeft'){apJump(-1);ev.preventDefault()}else if(ev.altKey&&ev.key==='ArrowRight'){apJump(1);ev.preventDefault()}else if(ev.altKey&&(ev.key==='p'||ev.key==='P')){apToggle();ev.preventDefault()}});

const vzStop=()=>{try{apStop()}catch(e){}VZ.tok++;VZ.q=[];if(VZ.cur){try{VZ.cur.pause();VZ.cur.src=''}catch(e){}VZ.cur=null}};
/* reproduce una lista de [texto, voz] seguidos; si falla un trozo, lo lee la voz del navegador y sigue */
const vzPlayList=(L,onEach,onEnd)=>apPlay(L.map(x=>({t:x[0],vz:x[1],g:x[2]})),onEach,onEnd);
const vzPlayList0=(L,onEach,onEnd)=>{vzStop();const tok=++VZ.tok;let i=0;const mk=j=>{const a=new Audio();a.preload='auto';a.src=vzUrl(L[j][0],L[j][1]);return a};let nx=L.length?mk(0):null;
 const step=()=>{if(tok!==VZ.tok)return;if(i>=L.length){VZ.cur=null;if(onEnd)onEnd();return}const a=nx,j=i;nx=i+1<L.length?mk(i+1):null;VZ.cur=a;if(onEach)onEach(j);
  let done=false;const next=()=>{if(done||tok!==VZ.tok)return;done=true;i++;setTimeout(step,L[j][2]||120)};
  const fall=()=>{if(done||tok!==VZ.tok)return;a.onended=a.onerror=null;try{if(!hasTTS)throw 0;const v=curVoice(),u=new SpeechSynthesisUtterance(L[j][0]);u.lang=v?v.lang:'es-ES';if(v)u.voice=v;u.rate=RT;u.onend=next;u.onerror=next;speechSynthesis.speak(u)}catch(e){next()}};
  a.onended=next;a.onerror=fall;
  const p=a.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name==='AbortError')return;fall()})};step()};
const vzSpeak=t=>{if(!vzUse())return false;try{speechSynthesis.cancel()}catch(e){}const id=vzId();vzPlayList(chunks(t).map(c=>[c,id]));return true};
const vzOpts=()=>VZ.on?'<optgroup label="Voces neuronales de ELEnautas">'+VZ.voces.map(v=>'<option value="vz:'+v.id+'">★ '+esc(v.nombre)+' · '+esc(v.zona)+' (neuronal)</option>').join('')+'</optgroup><optgroup label="Voces de tu navegador">':'';

const loadV=()=>{
 if(hasTTS){try{VO=speechSynthesis.getVoices().filter(v=>/^es([-_]|$)/i.test(v.lang)).sort((a,b)=>vq(b)-vq(a))}catch(e){VO=[]}}
 const o='<option value="">automática: la más natural</option>'+VO.map(v=>'<option value="'+esc(v.name)+'">'+(vq(v)>=50?'★ ':'')+esc(v.name.replace(/^Microsoft /,''))+' · '+esc(v.lang)+'</option>').join('');
 const oo=vzOpts()+o+(VZ.on?'</optgroup>':'');$$('.vsel').forEach(s=>{s.innerHTML=oo;s.value=S.vn&&VO.some(v=>v.name===S.vn)?S.vn:(VZ.on&&S.vz&&VZ.voces.some(v=>v.id===S.vz)?'vz:'+S.vz:'')});
 $$('.rsel').forEach(s=>{const o=[...s.options].map(x=>+x.value);if(o.length)s.value=String(o.reduce((a,b)=>Math.abs(b-RT)<Math.abs(a-RT)?b:a))});
 const g=S.vg||'f';$$('.vgen').forEach(x=>{x.innerHTML='<button type="button" class="tb" data-act="vg" data-g="f" aria-pressed="'+(g==='f'&&!S.vn)+'">Voz de mujer</button><button type="button" class="tb" data-act="vg" data-g="m" aria-pressed="'+(g==='m'&&!S.vn)+'">Voz de hombre</button>'+(()=>{try{return dlg21Btn()}catch(e){return ''}})()});
 const v=curVoice(),h=vzUse()?'Suena '+esc((VZ.voces.find(x=>x.id===vzId())||{}).nombre||'')+', una voz neuronal de ELEnautas generada en nuestro servidor. Puedes elegir otra voz o una de tu navegador.':!hasTTS?'Tu navegador no ofrece lectura en voz alta.':(!v?'Tu navegador no tiene voces en español instaladas.':(vq(v)>=50?'Suena '+esc(v.name.replace(/^Microsoft /,''))+', una de las voces más naturales de tu navegador.':'Para una voz más humana: en Microsoft Edge elige «Elvira» o «Álvaro (Natural)»; en Chrome, «Google español»; en Mac o iPhone, descarga «Mónica» o «Marisol» mejorada en los ajustes de accesibilidad.'));
 $$('.vhint').forEach(x=>{x.innerHTML=h});
};
const chunks=t=>{const raw=String(t).replace(/\s+/g,' ').trim().match(/[^.!?;:…]+[.!?;:…»”"]*\s*/g)||[String(t)],out=[];
 raw.forEach(c=>{c=c.trim();if(!c)return;while(c.length>200){let i=c.lastIndexOf(',',200);if(i<60)i=c.lastIndexOf(' ',200);if(i<1)i=200;out.push(c.slice(0,i+1));c=c.slice(i+1).trim()}if(out.length&&out[out.length-1].length<28)out[out.length-1]+=' '+c;else out.push(c)});return out};
const speak=t=>{apSay(t)};
const speak0=t=>{
 if(vzSpeak(t))return;
 if(!hasTTS){toast('Tu navegador no ofrece lectura en voz alta. Pide a alguien que te lea la frase.');return}
 try{speechSynthesis.cancel();const v=curVoice(),nat=v&&vq(v)>=50;
  chunks(t).forEach(c=>{const u=new SpeechSynthesisUtterance(c);u.lang=v?v.lang:'es-ES';if(v)u.voice=v;u.rate=RT*(nat?1:.95);u.pitch=nat?1:.94;speechSynthesis.speak(u)});
 }catch(e){toast('No se ha podido reproducir el audio.')}
};

if(hasTTS){try{speechSynthesis.onvoiceschanged=loadV}catch(e){}}
const hush=()=>{vzStop();if(hasTTS){try{speechSynthesis.cancel()}catch(e){}}};
const ttsBar=()=>'<div class="ttsbar"><button type="button" class="btn" data-act="say" data-src="unit">▶ Escuchar</button><button type="button" class="btn ghost" data-act="hush">■ Parar</button>'+apBtns+'<label class="mini">Velocidad <select class="rsel"><option value="0.75">lenta</option><option value="0.9">pausada</option><option value="1">normal</option></select></label><label class="mini">Voz <select class="vsel"></select></label></div>';
