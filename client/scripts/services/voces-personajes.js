/* ELEnautas · Voces de los personajes */
/* ===== v31 · Cada personaje habla con su voz: la variedad del país donde vive, un tono y una velocidad propios =====
   API pública (la usan otras partes de la web):
     chHabla(k, texto[, op])  → Promise. Lee el texto con la voz del personaje k. Para lo que esté sonando y lo sustituye.
                                op: {r: factor de velocidad, el: bocadillo (elemento) que se marca con .habla mientras suena}
     chHablaDialogo(turnos[, op]) → Promise. turnos = [[k, texto], ...] (k puede ser null: narrador). Cada turno con su voz.
                                op: {r, box: contenedor con bocadillos .ch20say que se van marcando, onTurn(i, k)}
     chv31Voz(k) → {v: voz del navegador o null, p: tono, r: velocidad, lang}
   Las voces suenan por el reproductor único (components/reproductor-audio.js), así que «Parar» y la barra flotante también sirven aquí. */

/* Perfil de voz de cada personaje
   g   género de la voz
   v   variedades preferidas, de más a menos ('419' = cualquier variedad de América)
   nm  nombres de voz que encajan especialmente (por ejemplo, un acento andaluz para Candela, si el sistema lo tiene)
   p   tono en las voces del navegador; r, velocidad relativa (se multiplica por RT, la velocidad general)
   vz  voz neuronal del servidor (Piper, src/config/voces.js) y vr, su velocidad. Solo hay cuatro voces neuronales
       (Lucía y Carlos de España, Diego de México y Angelina, de voz neutra), todas con licencia libre: cuando dos personajes
       comparten voz, la velocidad los distingue (Jorge y Eduardo, Marcelo y Odair, Candela y Svieta, Giusi y Patri).
   hola  frase corta de presentación para la prueba de voces */
const CHV31={
 jorge:{g:'m',v:['es-es'],p:1,r:.97,vz:'carlos',vr:.98,hola:'Hola, soy Jorge. Vivo en Salamanca y te explico la gramática con calma.'},
 candela:{g:'f',v:['es-es'],nm:/andaluc|triana|sevill|c[aá]diz|m[aá]laga|granad/i,p:1.08,r:1.06,vz:'lucia',vr:1.06,hola:'Hola, soy Candela. Soy de Sevilla y vivo en Ciudad de México.'},
 giusi:{g:'f',v:['es-ar','es-uy','419'],p:1.03,r:1,vz:'angelina',vr:1,hola:'Hola, soy Giusi. Soy de Nápoles y vivo en Buenos Aires.'},
 patri:{g:'f',v:['es-co','es-ve','419'],p:1.2,r:1.08,vz:'angelina',vr:1.13,hola:'¡Hola! Soy Patri. Soy de Bolonia y vivo en Bogotá.'},
 marcelo:{g:'m',v:['es-uy','es-ar','419'],p:1.12,r:1.12,vz:'diego',vr:1.14,hola:'¡Hola! Soy Marcelo. Soy de São Paulo y vivo en Montevideo.'},
 eduardo:{g:'m',v:['es-cl','419'],p:.78,r:.86,vz:'carlos',vr:.84,hola:'Hola, soy Eduardo. Soy de Recife y vivo en Santiago de Chile.'},
 odair:{g:'m',v:['es-pa','es-us','419'],p:.92,r:1,vz:'diego',vr:.96,hola:'Hola, soy Odair. Soy de Salvador de Bahía y vivo en Panamá.'},
 svieta:{g:'f',v:['es-pe','419'],p:.95,r:.93,vz:'lucia',vr:.9,hola:'Hola, soy Svieta. Soy de San Petersburgo y vivo en Lima.'}};
const chv31On=()=>S.chv31!==0;
const chv31Lg=v=>String((v&&v.lang)||'').toLowerCase().replace('_','-');
const chv31Ok=k=>{try{return !!(k&&CHR[k]&&CHV31[k])}catch(e){return false}};
const chv31Key=k=>{try{return chv31Ret(k)}catch(e){return k}};
/* puntuación de una voz del navegador para un perfil */
const chv31Pt=(P,v)=>{const l=chv31Lg(v),g=vgen(v);let s=vq(v);
 const i=P.v.findIndex(x=>x==='419'?(/^es-/.test(l)&&l!=='es-es'):(l===x||l.indexOf(x+'-')===0));
 if(i>=0)s+=110-i*18-(P.v[i]==='419'?10:0);
 s+=g===P.g?90:(g===''?15:-120);
 if(P.nm&&P.nm.test(v.name))s+=60;
 if(S.vn&&v.name===S.vn)s+=8; /* la voz elegida a mano en ajustes solo desempata */
 return s};
/* reparto: se calcula una vez por cada lista de voces, para que dos personajes no compartan voz si hay alternativa */
let CHV31A={key:'',M:{}};
const chv31Reparte=()=>{const V=(typeof VO!=='undefined'&&VO)||[],key=V.map(v=>v.name+'|'+v.lang).join(';')+'#'+(S.vn||'');if(CHV31A.key===key)return CHV31A.M;
 const M={},uso=new Map(),vistos=new Set();
 Object.keys(CHV31).forEach(k=>{const P=CHV31[k];let v=null,bs=-1e9;
  V.forEach(x=>{const s=chv31Pt(P,x)-Math.min(uso.get(x)||0,3)*40;if(s>bs){bs=s;v=x}});
  if(v)uso.set(v,(uso.get(v)||0)+1);
  const g=v?vgen(v):'';let p=P.p;
  if(v&&g&&g!==P.g)p=P.g==='m'?P.p*.72:P.p*1.3;   /* no hay voz de su género: se cambia el tono */
  else if(v&&!g&&P.g==='m')p=P.p*.9;
  p=Math.round(Math.max(.5,Math.min(2,p))*100)/100;
  const id=(v?v.name:'-')+'|';while(vistos.has(id+p.toFixed(2)))p=Math.round((p+.05)*100)/100; /* misma voz: tonos distintos */
  vistos.add(id+p.toFixed(2));
  const lg=P.v[0]==='419'?'es-419':P.v[0].replace(/-([a-z]+)$/,(m,c)=>'-'+c.toUpperCase());
  M[k]={v,p,r:P.r,lang:v?v.lang:lg}});
 CHV31A={key,M};return M};
const chv31Voz=k=>{k=chv31Key(k);if(!chv31Ok(k)){const v=(()=>{try{return curVoice()}catch(e){return null}})();return {v,p:1,r:1,lang:v?v.lang:'es-ES'}}
 if(!chv31On()){const v=(()=>{try{return curVoice()}catch(e){return null}})();return {v,p:1,r:1,lang:v?v.lang:'es-ES'}}
 return Object.assign({},chv31Reparte()[k])};
/* propiedades de voz para el reproductor (apPlay): voz neuronal si está, voz del navegador con tono y velocidad si no */
const chv31Base=k=>{k=chv31Key(k);let nz=null;try{nz=vzUse()?vzId():null}catch(e){}
 if(!chv31Ok(k)||!chv31On())return {vz:nz};
 const P=CHV31[k],B=chv31Voz(k),o={vz:null,bv:B.v||undefined,p:B.p,r:B.r};
 try{if(vzUse()&&P.vz&&VZ.voces.some(v=>v.id===P.vz))Object.assign(o,{vz:P.vz,r:P.vr})}catch(e){}
 return o};
const chv31Items=(k,t,op,i)=>{op=op||{};const f=op.r||1,b=chv31Base(k),L=chunks(tts21s(String(t==null?'':t)));
 return L.map((c,j,a)=>Object.assign({t:c,g:j===a.length-1?(op.g||160):200},b,{r:(b.r||1)*f,chv:chv31Key(k)||'',chvi:i||0}))};
/* marca el bocadillo que habla: clase .habla y botón ▶/⏹ */
const chv31Marca=(el,on)=>{if(!el||!el.classList)return;el.classList.toggle('habla',!!on);const b=el.querySelector('.chv31b');if(!b)return;const C=CHR[b.dataset.chv]||{n:''};
 b.textContent=on?'⏹':'▶';b.setAttribute('aria-label',(on?'Parar a ':'Escuchar a ')+C.n);b.title=(on?'Parar a ':'Escuchar a ')+C.n;b.setAttribute('aria-pressed',on?'true':'false')};
let CHV31C=null;
const chv31Fin=c=>{if(!c||CHV31C!==c)return;CHV31C=null;clearInterval(c.iv);chv31Marca(c.el,false);(c.box?[...c.box.querySelectorAll('.ch20say.habla')]:[]).forEach(x=>chv31Marca(x,false));try{c.res()}catch(e){}};
const chv31Run=(L,op)=>new Promise(res=>{op=op||{};chv31Fin(CHV31C);
 let ok=false;try{ok=hasTTS||vzUse()}catch(e){}
 if(!L.length||!ok){if(L.length){try{apPlay(L)}catch(e){}}res();return}
 const c={res,el:op.el||null,box:op.box||null,iv:0,L:null};CHV31C=c;
 const B=c.box?[...c.box.querySelectorAll('.ch20say')]:[],nT=op.nT||1;
 const each=i=>{if(CHV31C!==c)return;const it=AP.L[i]||{};
  if(B.length){const w=B.length===nT?B[it.chvi]:B.find(x=>x.dataset.chv===it.chv);B.forEach(x=>chv31Marca(x,x===w))}
  if(op.onTurn&&it.chvi!==c.lt){c.lt=it.chvi;try{op.onTurn(it.chvi,it.chv)}catch(e){}}};
 try{apPlay(L,each,()=>chv31Fin(c))}catch(e){CHV31C=null;res();return}
 c.L=AP.L;chv31Marca(c.el,true);
 /* vigilancia: si otro audio sustituye a este o alguien lo para, la promesa se resuelve. Si una voz no avisa nunca de que ha terminado
    una frase (pasa con algunas voces en línea), se pasa a la siguiente cuando ya ha pasado de sobra el tiempo que necesitaría (sin contar las pausas) */
 const vel=()=>Math.max(.4,(typeof RT==='number'?RT:1));c.ii=-1;c.tt=0;
 c.iv=setInterval(()=>{if(CHV31C!==c){clearInterval(c.iv);return}if(AP.L!==c.L||(!AP.on&&!AP.paused)){chv31Fin(c);return}
  if(AP.paused)return;if(AP.i!==c.ii){c.ii=AP.i;c.tt=0;return}const it=AP.L[AP.i]||{};
  if((c.tt+=300)>6000+String(it.t||'').length*170/(vel()*Math.max(.4,it.r||1))){c.tt=0;if(AP.i<AP.L.length-1){try{apJump(1)}catch(e){}}else{try{apStop()}catch(e){}chv31Fin(c)}}},300)});
/* habla el texto con la voz del personaje */
const chHabla=(k,texto,op)=>{op=op||{};let L=[];try{L=chv31Items(k,texto,op,0)}catch(e){L=[]}return chv31Run(L,op)};
/* diálogo: cada turno con la voz de su personaje */
const chHablaDialogo=(turnos,op)=>{op=op||{};const T=(turnos||[]).map(x=>Array.isArray(x)?x:[x&&(x.k||x.ch),x&&(x.t||x.texto)]).filter(x=>x[1]);let L=[];
 try{T.forEach((x,i)=>{L=L.concat(chv31Items(x[0],x[1],Object.assign({},op,{g:420}),i))})}catch(e){L=[]}
 return chv31Run(L,Object.assign({},op,{nT:T.length}))};
/* botón ▶ de los bocadillos */
const chv31Boton=b=>{const el=b.closest('.ch20say');if(el&&el.classList.contains('habla')&&CHV31C&&CHV31C.el===el){try{apStop()}catch(e){}chv31Fin(CHV31C);return}
 const t=el&&el.querySelector('.chv31t');chHabla(b.dataset.chv,t?t.textContent:'',{el})};
/* ---------- diálogos a dos voces (voz-natural-y-dialogos.js) ---------- */
/* diálogos con nombres: «Jorge: …» en líneas separadas */
const chv31Turnos=t=>{const s=String(t||'');if(!/(Jorge|Candela|Giusi|Patri|Marcelo|Eduardo|Odair|Svieta)\s*(<\/[a-z]+>\s*)?:/.test(s))return null;
 const M={};Object.keys(CHV31).forEach(k=>{M[CHR[k].n.toLowerCase()]=k});
 const ls=s.replace(/<br\s*\/?>|<\/(p|li|div|h\d)>/gi,'\n').replace(/<[^>]+>/g,' ').split(/\n+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean);
 let n=0;const T=ls.map(l=>{const m=l.match(/^([A-ZÁÉÍÓÚ][a-záéíóúñ]+)\s*:\s*(.+)$/),k=m&&M[m[1].toLowerCase()];if(k){n++;return [k,m[2]]}return [null,l]});
 return n>=2?T:null};
const chv31DlgDe=t=>{if(!chv31On())return null;const T=chv31Turnos(t);if(!T)return null;let L=[];T.forEach((x,i)=>{L=L.concat(chv31Items(x[0],x[1],{g:x[0]?420:300},i))});return L.length?L:null};
/* diálogos con raya y sin nombres: dos personajes (una voz de mujer y otra de hombre) que encajan con la sección */
const CHV31PAR=[[/^(u-|au-|lu-|lit|lect|cine|libro|autor)/,['candela','eduardo']],[/(gram|^g-|^fg-|^gi|^gf|cogn)/,['jorge','giusi']],[/(efe|emple|ofert|trabaj|acad)/,['odair','svieta']],
 [/(music|canci|ritmo|infan|jueg|nino|niño)/,['patri','marcelo']],[/(tem|cocin|gastr|onl)/,['giusi','marcelo']],[/(arte|museo|dele|siele|exam)/,['eduardo','candela']],
 [/(pronun|nivel|fonet)/,['svieta','jorge']],[/(lcx|contact|conver|cvl|deport)/,['marcelo','patri']]];
const chv31Par=seed=>{if(!chv31On())return null;let r='';try{r=String(lpCur()||'')}catch(e){r=String(location.hash||'').slice(1)}r=r.toLowerCase();
 const f=CHV31PAR.find(x=>x[0].test(r)),D=[['jorge','candela'],['marcelo','giusi'],['eduardo','svieta'],['odair','patri']],p=f?f[1]:D[seed%D.length],sw=(seed>>2)%2===1;
 const a=chv31Base(p[0]),b=chv31Base(p[1]);a.chv=p[0];b.chv=p[1];return sw?{A:b,B:a}:{A:a,B:b}};
/* ---------- fila «Voces de los personajes» en los ajustes de voz ---------- */
const chv31Fila=()=>{$$('.ttsbar').forEach(bar=>{if(!bar.querySelector('.vgen'))return;let r=bar.querySelector('.chv31row');
 if(!r){r=document.createElement('div');r.className='chv31row';r.setAttribute('role','group');const id='chv31l'+Math.random().toString(36).slice(2,8);r.setAttribute('aria-labelledby',id);
  r.innerHTML='<span class="chv31l" id="'+id+'">Voces de los personajes</span><button type="button" class="chv31sw" role="switch" data-chv31="tog" aria-checked="true"><span class="chv31k" aria-hidden="true"></span><span class="chv31st">Cada personaje con su voz</span></button><button type="button" class="btn ghost chv31pr" data-chv31="prueba">▶ Escucha a los ocho</button>';
  bar.appendChild(r)}
 const on=chv31On(),s=r.querySelector('.chv31sw');s.setAttribute('aria-checked',on?'true':'false');r.querySelector('.chv31st').textContent=on?'Cada personaje con su voz':'Todos con la voz elegida'})};
const chv31Prueba=()=>{if(CHV31C&&CHV31C.prueba){try{apStop()}catch(e){}chv31Fin(CHV31C);return}
 const pr=chHablaDialogo(Object.keys(CHV31).map(k=>[k,CHV31[k].hola]),{onTurn:(i,k)=>{try{toast((CHR[k]||{n:''}).n+' · '+((CHR[k]||{}).vive||''))}catch(e){}}});if(CHV31C)CHV31C.prueba=1;return pr};
document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;
 const b=t.closest('.chv31b');if(b){ev.preventDefault();chv31Boton(b);return}
 const s=t.closest('[data-chv31]');if(!s)return;ev.preventDefault();
 if(s.dataset.chv31==='tog'){S.chv31=chv31On()?0:1;save();chv31Fila();toast(chv31On()?'Cada personaje habla ahora con su propia voz.':'Los personajes usan ahora la voz que has elegido.')}
 else if(s.dataset.chv31==='prueba')chv31Prueba()});
{const go=()=>{try{chv31Fila()}catch(e){}};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else setTimeout(go,0);window.addEventListener('hashchange',go);window.addEventListener('popstate',go);window.addEventListener('lenode',go)}
if(hasTTS){try{speechSynthesis.addEventListener('voiceschanged',()=>{CHV31A.key=''})}catch(e){}}
