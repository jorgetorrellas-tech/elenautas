/* ELEnautas · Crucigramas */
/* ===== Crucigramas en todas las actividades, contrarreloj, rachas e insignias nuevas ===== */
const CW21={};
const cwNorm=w=>String(w||'').toUpperCase().normalize('NFD').replace(/[̀-̂̄-ͯ]/g,'').normalize('NFC').replace(/[^A-ZÑ]/g,'');
/* pares [palabra, pista] → palabras aptas para un crucigrama */
const cwPairs=pairs=>{const out=[],seen=new Set();(pairs||[]).forEach(p=>{if(!p)return;let w=xStrip(p[0]).replace(/^(el|la|los|las|un|una|unos|unas|lo)\s+/i,'').replace(/[.,;:!?¡¿«»"]/g,'').trim();if(!w||/\s/.test(w))return;
 const a=cwNorm(w);if(a.length<3||a.length>12||seen.has(a))return;let cl=xStrip(p[1]||'');if(!cl||cl.length>150||cl.length<3)return;const f=xFold(w),st=f.slice(0,Math.min(5,f.length));if(st.length>=4&&xFold(cl).includes(st))return;
 cl=cl.charAt(0).toUpperCase()+cl.slice(1);seen.add(a);out.push({a,w,cl})});return out};
/* generador: coloca las palabras cruzándolas y se queda con la mejor de varias tiradas */
const cwMake=(pairs,seed,max)=>{const W0=cwPairs(pairs);if(W0.length<4)return null;const R0=xRng(seed||7);const W=xMix(W0,R0).slice(0,max||12).sort((x,y)=>y.a.length-x.a.length);let best=null;
 for(let at=0;at<14;at++){const r=xRng((seed||7)+at*131),ord=at?[W[at%Math.min(3,W.length)]].concat(xMix(W.filter((_,i)=>i!==at%Math.min(3,W.length)),r)):W.slice();
  const g=new Map(),P=[],K=(x,y)=>x+','+y;
  const can=(a,x,y,d)=>{const dx=d?0:1,dy=d?1:0;let cr=0;if(g.has(K(x-dx,y-dy))||g.has(K(x+dx*a.length,y+dy*a.length)))return -1;
   for(let i=0;i<a.length;i++){const cx=x+dx*i,cy=y+dy*i,c=g.get(K(cx,cy));if(c){if(c.ch!==a[i]||c.d[d])return -1;cr++}else if(g.has(K(cx+dy,cy+dx))||g.has(K(cx-dy,cy-dx)))return -1}return cr};
  const put=(o,x,y,d)=>{const dx=d?0:1,dy=d?1:0;for(let i=0;i<o.a.length;i++){const k=K(x+dx*i,y+dy*i),c=g.get(k)||{ch:o.a[i],d:[0,0]};c.d[d]=1;g.set(k,c)}P.push({o,x,y,d})};
  put(ord[0],0,0,0);let rest=ord.slice(1);
  for(let pass=0;pass<3&&rest.length;pass++){const left=[];rest.forEach(o=>{let bc=null,bs=-1;
   P.forEach(p=>{const pdx=p.d?0:1,pdy=p.d?1:0,d=1-p.d,dx=d?0:1,dy=d?1:0;for(let i=0;i<p.o.a.length;i++)for(let j=0;j<o.a.length;j++){if(p.o.a[i]!==o.a[j])continue;const x=p.x+pdx*i-dx*j,y=p.y+pdy*i-dy*j,c=can(o.a,x,y,d);if(c>0){const sc=c*10+r()*3-Math.abs(x)*.05-Math.abs(y)*.05;if(sc>bs){bs=sc;bc=[x,y,d]}}}});
   if(bc)put(o,bc[0],bc[1],bc[2]);else left.push(o)});rest=left}
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;g.forEach((v,k)=>{const [x,y]=k.split(',').map(Number);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)});
  const w=x1-x0+1,h=y1-y0+1,sc=P.length*100-w*h*.6-Math.abs(w-h)*2;if(P.length>=4&&(!best||sc>best.sc))best={sc,P,g,x0,y0,w,h}}
 if(!best)return null;const {P,x0,y0,w,h}=best;const st={};P.forEach(p=>{p.x-=x0;p.y-=y0});
 const starts=[...new Set(P.map(p=>p.y*100+p.x))].sort((a,b)=>a-b);starts.forEach((s,i)=>st[s]=i+1);
 const cells={};P.forEach(p=>{const dx=p.d?0:1,dy=p.d?1:0;for(let i=0;i<p.o.a.length;i++){const k=(p.x+dx*i)+','+(p.y+dy*i);cells[k]=cells[k]||{ch:p.o.a[i],w:[]};cells[k].w.push([p.d,st[p.y*100+p.x],i])}});
 const L=P.map(p=>({n:st[p.y*100+p.x],d:p.d,x:p.x,y:p.y,a:p.o.a,w:p.o.w,cl:p.o.cl}));
 return {w,h,cells,ac:L.filter(z=>!z.d).sort((a,b)=>a.n-b.n),dn:L.filter(z=>z.d).sort((a,b)=>a.n-b.n)}};
const cwGet=(k,pairs,seed)=>{if(CW21[k]!==undefined)return CW21[k];CW21[k]={P:cwMake(pairs,seed||hs(k)),pairs};return CW21[k]};
const cwDone=k=>!!(S.cw21&&S.cw21[k]);
const cwDN=['horizontal','vertical'];
const cwHTML=(k,P,o)=>{o=o||{};const all=P.ac.concat(P.dn),ok=cwDone(k);let g='';
 for(let y=0;y<P.h;y++)for(let x=0;x<P.w;x++){const c=P.cells[x+','+y];if(!c){g+='<div class="cwb" aria-hidden="true"></div>';continue}
  const n=all.find(z=>z.x===x&&z.y===y),lab=c.w.map(z=>z[1]+' '+cwDN[z[0]]+', letra '+(z[2]+1)+' de '+(all.find(q=>q.n===z[1]&&q.d===z[0])||{a:''}).a.length).join(' y ');
  g+='<div class="cwc">'+(n?'<span class="cwn" aria-hidden="true">'+n.n+'</span>':'')+'<input class="cwi" maxlength="2" autocomplete="off" autocapitalize="characters" spellcheck="false" data-x="'+x+'" data-y="'+y+'" aria-label="'+esc(lab)+'"'+(ok?' value="'+c.ch+'" readonly':'')+'></div>'}
 const cl=d=>(d?P.dn:P.ac).map(z=>'<li data-n="'+z.n+'" data-d="'+z.d+'"><button type="button" class="lnk cwgo" data-act="cw-go" data-n="'+z.n+'" data-d="'+z.d+'"><b>'+z.n+'.</b> '+esc(z.cl)+' <span class="mini">('+z.a.length+')</span></button> <button type="button" class="cwsay" data-act="cw-say" data-n="'+z.n+'" data-d="'+z.d+'" aria-label="Escuchar la pista '+z.n+' '+cwDN[z.d]+'">🔊</button></li>').join('');
 const li=all.map(z=>'<li><label><span><b>'+z.n+' '+cwDN[z.d]+'</b> ('+z.a.length+' letras): '+esc(z.cl)+'</span><input class="cwli" data-n="'+z.n+'" data-d="'+z.d+'" autocomplete="off" spellcheck="false"'+(ok?' value="'+esc(z.a)+'"':'')+'></label></li>').join('');
 return '<div class="cw21'+(ok?' solved':'')+'" data-k="'+esc(k)+'" data-dir="0" style="--cww:'+P.w+'">'
  +'<p class="mini cw21i">'+all.length+' palabras. Toca una casilla y escribe; las flechas te mueven y la barra espaciadora cambia entre horizontal y vertical. Sin tildes: la Ñ sí cuenta.'+(o.lv?' · Nivel '+esc(o.lv):'')+'</p>'
  +'<div class="cw21w"><div class="cw21g" style="grid-template-columns:repeat('+P.w+',var(--cws))">'+g+'</div><div class="cw21cl"><h4>Horizontales</h4><ol>'+cl(0)+'</ol><h4>Verticales</h4><ol>'+cl(1)+'</ol></div></div>'
  +'<div class="row cw21r"><button type="button" class="btn" data-act="cw-chk">Comprobar</button><button type="button" class="btn ghost" data-act="cw-hint">💡 Pista de una letra</button><button type="button" class="btn ghost" data-act="cw-list" aria-expanded="false">⌨️ Responder en lista</button><button type="button" class="btn ghost" data-act="cw-sol">Ver la solución</button><button type="button" class="btn ghost" data-act="cw-print" title="Imprimir o guardar en PDF">🖨️ Imprimir</button><button type="button" class="btn ghost" data-act="cw-new">🔀 Otro crucigrama</button></div>'
  +'<p class="cw21fb" aria-live="polite">'+(ok?'✓ Resuelto':'')+'</p><div class="cw21li" hidden><p class="mini">Modo lista: cómodo con lector de pantalla o en el móvil. Escribe cada palabra y pulsa Intro.</p><ol>'+li+'</ol></div></div>'};
/* bloque desplegable para cualquier página: se dibuja al abrirlo */
const cwBlock=(k,pairs,o)=>{o=o||{};const P=cwGet(k,pairs,o.seed);if(!P.P)return '';return '<details class="cw21d" data-k="'+esc(k)+'"'+(o.open?' open':'')+'><summary><span class="x30t">🧩 Crucigrama'+(o.t?' · '+esc(o.t):'')+'</span><span class="mini">'+(P.P.ac.length+P.P.dn.length)+' palabras · '+(cwDone(k)?'resuelto ✓':'+10 puntos al resolverlo')+'</span></summary><div class="cw21b">'+(o.open?cwHTML(k,P.P,o):'')+'</div></details>'};
document.addEventListener('toggle',ev=>{const d=ev.target;if(!d||!d.matches||!d.matches('details.cw21d')||!d.open)return;const b=d.querySelector('.cw21b');if(b&&!b.firstChild){const c=CW21[d.dataset.k];if(c&&c.P)b.innerHTML=cwHTML(d.dataset.k,c.P)}},true);
/* junto a cada bloque de 30 ejercicios */
const cw21After=(d,k)=>{const el=d.parentNode;if(!el)return;[...el.children].forEach(c=>{if(c.classList&&c.classList.contains('cw21d')&&c.dataset.x30)c.remove()});const c=X30C[k];if(!c||!c.S)return;
 const pairs=(c.S.voc||[]).map(v=>[v[0],v[1]]);if(pairs.length<4)return;const h=cwBlock('cw-'+k,pairs,{t:c.S.t,lv:c.S.lv});if(!h)return;const t=document.createElement('div');t.innerHTML=h;const n=t.firstChild;n.dataset.x30='1';d.after(n)};
/* manejo del teclado */
const cwBox=el=>el&&el.closest&&el.closest('.cw21');
const cwCell=(B,x,y)=>B.querySelector('input.cwi[data-x="'+x+'"][data-y="'+y+'"]');
const cwWordAt=(B,x,y,d)=>{const k=B.dataset.k,P=(CW21[k]||{}).P;if(!P)return null;const c=P.cells[x+','+y];if(!c)return null;const z=c.w.find(q=>q[0]===d)||c.w[0];return (z[0]?P.dn:P.ac).find(q=>q.n===z[1])};
const cwMark=(B,x,y)=>{const d=+B.dataset.dir,z=cwWordAt(B,x,y,d);B.querySelectorAll('.cwc.on').forEach(c=>c.classList.remove('on'));B.querySelectorAll('.cw21cl li.on').forEach(c=>c.classList.remove('on'));if(!z)return;
 if(z.d!==d)B.dataset.dir=z.d;for(let i=0;i<z.a.length;i++){const c=cwCell(B,z.x+(z.d?0:i),z.y+(z.d?i:0));if(c)c.parentNode.classList.add('on')}const li=B.querySelector('.cw21cl li[data-n="'+z.n+'"][data-d="'+z.d+'"]');if(li)li.classList.add('on')};
const cwMove=(B,x,y,dx,dy)=>{const c=cwCell(B,x+dx,y+dy);if(c){c.focus();try{c.select()}catch(e){}}return !!c};
document.addEventListener('focusin',ev=>{const t=ev.target;if(!t.classList||!t.classList.contains('cwi'))return;const B=cwBox(t);if(B)cwMark(B,+t.dataset.x,+t.dataset.y)});
document.addEventListener('input',ev=>{const t=ev.target;if(!t.classList)return;
 if(t.classList.contains('cwi')){const B=cwBox(t);const v=cwNorm(t.value).slice(-1);t.value=v;t.parentNode.classList.remove('bad','good');if(!v)return;const d=+B.dataset.dir;cwMove(B,+t.dataset.x,+t.dataset.y,d?0:1,d?1:0);return}});
document.addEventListener('keydown',ev=>{const t=ev.target;if(!t||!t.classList)return;
 if(t.classList.contains('cwli')&&ev.key==='Enter'){ev.preventDefault();cwListOne(t);return}
 if(!t.classList.contains('cwi'))return;const B=cwBox(t),x=+t.dataset.x,y=+t.dataset.y;
 const M={ArrowRight:[1,0,0],ArrowLeft:[-1,0,0],ArrowDown:[0,1,1],ArrowUp:[0,-1,1]}[ev.key];
 if(M){ev.preventDefault();B.dataset.dir=M[2];if(!cwMove(B,x,y,M[0],M[1]))cwMark(B,x,y);return}
 if(ev.key===' '){ev.preventDefault();B.dataset.dir=1-(+B.dataset.dir);cwMark(B,x,y);const z=cwWordAt(B,x,y,+B.dataset.dir);if(z)cwStat(B,z.n+' '+cwDN[z.d]+': '+z.cl);return}
 if(ev.key==='Backspace'&&!t.value){ev.preventDefault();const d=+B.dataset.dir;cwMove(B,x,y,d?0:-1,d?-1:0);return}
 if(ev.key==='Enter'){ev.preventDefault();cwCheck(B)}});
const cwStat=(B,m)=>{const f=B.querySelector('.cw21fb');if(f){f.className='cw21fb';f.textContent=m}};
const cwFill=(B,z,s)=>{for(let i=0;i<z.a.length;i++){const c=cwCell(B,z.x+(z.d?0:i),z.y+(z.d?i:0));if(c&&s[i]){c.value=s[i];c.parentNode.classList.remove('bad','good')}}};
const cwListOne=inp=>{const B=cwBox(inp),P=(CW21[B.dataset.k]||{}).P;if(!P)return;const z=P.ac.concat(P.dn).find(q=>q.n===+inp.dataset.n&&q.d===+inp.dataset.d);const v=cwNorm(inp.value);if(!z)return;
 if(v.length!==z.a.length){cwStat(B,'La palabra '+z.n+' '+cwDN[z.d]+' tiene '+z.a.length+' letras y has escrito '+v.length+'.');return}cwFill(B,z,v);if(v===z.a){cwStat(B,'¡Bien! '+z.n+' '+cwDN[z.d]+': '+z.w+'.');inp.classList.add('good')}else{cwStat(B,'Revisa la palabra '+z.n+' '+cwDN[z.d]+'.');inp.classList.remove('good')}
 if(B.querySelectorAll('input.cwi').length&&[...B.querySelectorAll('input.cwi')].every(c=>c.value))cwCheck(B)};
const cwCheck=B=>{const k=B.dataset.k,P=(CW21[k]||{}).P;if(!P)return;let bad=0,empty=0;B.querySelectorAll('input.cwi').forEach(c=>{const ch=P.cells[c.dataset.x+','+c.dataset.y].ch;c.parentNode.classList.remove('bad','good');if(!c.value){empty++;return}if(c.value!==ch){bad++;c.parentNode.classList.add('bad')}else c.parentNode.classList.add('good')});
  const pal=z=>z.n+' '+cwDN[z.d]+': '+[...z.a].map((_,i)=>(cwCell(B,z.x+(z.d?0:i),z.y+(z.d?i:0))||{}).value||'_').join(''),PZs=P.ac.concat(P.dn);if(!B.dataset.sol)rgEj('crucigrama',k,'Crucigrama',PZs.map(pal).join(' · '),PZs.map(z=>z.n+' '+cwDN[z.d]+': '+z.a).join(' · '),!bad&&!empty,{una:1});
 const f=B.querySelector('.cw21fb');if(!bad&&!empty){B.classList.add('solved');f.className='cw21fb good';const first=!cwDone(k);S.cw21=S.cw21||{};if(first&&!B.dataset.sol){const h=+(B.dataset.h||0),p=Math.max(4,10-h);S.cw21[k]=1;addPts(p,'¡Crucigrama resuelto! +'+p+' puntos');jg21Combo(1);f.textContent='🎉 ¡Crucigrama resuelto! +'+p+' puntos.'}else{f.textContent='🎉 ¡Crucigrama completo!'}try{if(S.snd21!==false)jgBeep(1)}catch(e){}try{if(k.startsWith('ac-')&&AC21&&AC21.L&&('ac-'+AC21.L.lid)===k.replace(/~\d+$/,''))ac21Mark('cw',1)}catch(e){}const d=B.closest('details.cw21d');if(d){const m=d.querySelector('summary .mini');if(m)m.textContent=m.textContent.replace(/\+10 puntos al resolverlo/,'resuelto ✓')}return true}
 f.className='cw21fb bad';f.textContent=(bad?bad+(bad===1?' letra no encaja':' letras no encajan')+' (en rojo). ':'')+(empty?'Faltan '+empty+(empty===1?' casilla.':' casillas.'):'');return false};
const cwPrint=k=>{const P=(CW21[k]||{}).P;if(!P)return;let g='<table class="cwpt">';for(let y=0;y<P.h;y++){g+='<tr>';for(let x=0;x<P.w;x++){const c=P.cells[x+','+y],n=c&&P.ac.concat(P.dn).find(z=>z.x===x&&z.y===y);g+=c?'<td>'+(n?'<sup>'+n.n+'</sup>':'')+'</td>':'<td class="cwpx"></td>'}g+='</tr>'}g+='</table>';
 const cl=L=>'<ol class="cwpl">'+L.map(z=>'<li value="'+z.n+'">'+esc(z.cl)+' ('+z.a.length+')</li>').join('')+'</ol>';
 PZ={html:'<article class="paper"><header class="ph"><span class="plogo">'+LOGOSVG+'<b>ELEnautas</b> · Crucigrama</span></header>'+g+'<div class="cwpc"><div><h3>Horizontales</h3>'+cl(P.ac)+'</div><div><h3>Verticales</h3>'+cl(P.dn)+'</div></div><p class="mini">Soluciones: '+P.ac.concat(P.dn).map(z=>z.n+(z.d?'V':'H')+' '+z.w).join(' · ')+'</p></article>'};drawPZ()};
const cw21act=(a,b)=>{if(!a.startsWith('cw-'))return false;const B=cwBox(b);if(!B)return true;const k=B.dataset.k,P=(CW21[k]||{}).P;if(!P)return true;
 if(a==='cw-chk')cwCheck(B);
 else if(a==='cw-go'){const z=(+b.dataset.d?P.dn:P.ac).find(q=>q.n===+b.dataset.n);if(z){B.dataset.dir=z.d;const c=cwCell(B,z.x,z.y);if(c)c.focus()}}
 else if(a==='cw-say'){const z=(+b.dataset.d?P.dn:P.ac).find(q=>q.n===+b.dataset.n);if(z)speak(z.n+' '+cwDN[z.d]+'. '+z.a.length+' letras. '+z.cl)}
 else if(a==='cw-hint'){const act=document.activeElement&&document.activeElement.classList.contains('cwi')&&cwBox(document.activeElement)===B?document.activeElement:null;let L=[...B.querySelectorAll('input.cwi')].filter(c=>c.value!==P.cells[c.dataset.x+','+c.dataset.y].ch);
  if(act){const z=cwWordAt(B,+act.dataset.x,+act.dataset.y,+B.dataset.dir);if(z){const W=[];for(let i=0;i<z.a.length;i++){const c=cwCell(B,z.x+(z.d?0:i),z.y+(z.d?i:0));if(c&&L.includes(c))W.push(c)}if(W.length)L=W}}
  if(!L.length){cwCheck(B);return true}const c=L[0];c.value=P.cells[c.dataset.x+','+c.dataset.y].ch;c.parentNode.classList.add('hint');B.dataset.h=(+(B.dataset.h||0))+1;cwStat(B,'Pista: la letra '+c.value+'. Cada pista resta un punto del premio.');c.focus()}
 else if(a==='cw-sol'){B.dataset.sol='1';B.querySelectorAll('input.cwi').forEach(c=>{c.value=P.cells[c.dataset.x+','+c.dataset.y].ch});B.querySelectorAll('input.cwli').forEach(i=>{const z=P.ac.concat(P.dn).find(q=>q.n===+i.dataset.n&&q.d===+i.dataset.d);if(z)i.value=z.a});cwCheck(B);cwStat(B,'Esta es la solución. Prueba con otro crucigrama para ganar puntos.')}
 else if(a==='cw-list'){const L=B.querySelector('.cw21li'),o=L.hidden;L.hidden=!o;b.setAttribute('aria-expanded',String(o));if(o){const i=L.querySelector('input');if(i)i.focus()}}
 else if(a==='cw-print')cwPrint(k);
 else if(a==='cw-new'){const c=CW21[k];c.n=(c.n||0)+1;const nk=k.replace(/~\d+$/,'')+'~'+c.n;CW21[nk]={P:cwMake(c.pairs,hs(nk)+c.n*977),pairs:c.pairs,n:c.n};if(!CW21[nk].P){toast('No hay más palabras para otro crucigrama.');return true}B.outerHTML=cwHTML(nk,CW21[nk].P);}
 return true};
