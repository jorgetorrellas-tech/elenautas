/* ELEnautas · Vídeos: índice, reproductor en canvas (16:9 y 9:16), voces de los personajes, exportación, cuestionario y kit para publicar */
/* ===== v34 · Vídeos de ELEnautas =====
   Los guiones están en data/videos/guiones-<nivel>.js; hacen VID.push(...) y quedan en VID34 (ver data/videos/indice.js).
   Ruta de cada vídeo: #vid-<clave>, donde la clave es el id del guion sin «vid-» (vid-a1-genero → #vid-a1-genero, /videos/a1-genero).
   Todo se dibuja en un <canvas>: lo que se reproduce es exactamente lo que se exporta.
   API pública
     vd34Has(clave) · vd34Get(clave) · vd34Routes() · vd34Meta(ruta) · vd34Search(add) · vd34View(vista) · renderVD34()
     vd34Plan(v, 'h'|'v')                 escenas con su duración, primera aparición de cada personaje y escena del astronauta
     vd34Frame(ctx, plan, i, ms, op)      dibuja un fotograma de la escena i en el milisegundo ms (op: sp habla, sub progreso del subtítulo, rm sin movimiento)
     vd34Thumb(canvas, v)                 miniatura 1280 × 720 (escalada al tamaño del canvas) · vd34ThumbPNG(v) → Promise<dataURL>
     vd34Srt(v, fmt) / vd34Vtt(v, fmt)    subtítulos a partir de las escenas y sus tiempos
     vd34Export({fmt, maxMs, sinVoz, subs}) graba el canvas con MediaRecorder → Promise<Blob|null> (descarga el archivo salvo con op.noDescarga) */
const VD34C={rosa:'#f0287a',noche:'#151a33',turq:'#006f86',amar:'#ffd200',rojo:'#e4002b',verde:'#0f8a4c'};
const VD34LV=['A1','A2','B1','B2','C1','C2'];
const VD34SER=[
 {id:'mision',n:'Misión gramática',ic:'🚀',c:'#f0287a',d:'Observa ejemplos, descubre la regla y practica.'},
 {id:'diario',n:'Diario de a bordo',ic:'📔',c:'#006f86',d:'Situaciones de la vida diaria para comunicarte.'},
 {id:'capsula',n:'Cápsula ELE',ic:'🔊',c:'#ffd200',d:'Sonidos, letras, tildes y entonación.'}];
const VD34SM=Object.fromEntries(VD34SER.map(s=>[s.id,s]));
const VD34FT="'Atkinson Hyperlegible','Alegreya Sans',system-ui,sans-serif";
const VD34FW="'Alegreya',Georgia,serif";
const VD34CAST=['jorge','candela','giusi','patri','marcelo','eduardo','odair','svieta'];
/* fondos por personaje: a y b, degradado; x e y, círculos de color */
const VD34TH=[{a:'#151a33',b:'#006f86',x:'#f0287a',y:'#ffd200'},{a:'#00495a',b:'#006f86',x:'#ffd200',y:'#f0287a'},{a:'#a3104f',b:'#f0287a',x:'#ffd200',y:'#151a33'},{a:'#151a33',b:'#2b2160',x:'#ffd200',y:'#006f86'}];

/* ---------- datos ---------- */
const vd34All=()=>{const L=(typeof VID34!=='undefined'&&VID34.length)?VID34:((typeof VID!=='undefined'&&Array.isArray(VID))?VID:[]);return L.filter(v=>v&&v.id&&v.largo&&Array.isArray(v.largo.escenas))};
const vd34Key=v=>String(v&&v.id||'').replace(/^vid-/,'');
let VD34MAP={n:-1,m:new Map()};
const vd34Map=()=>{const L=vd34All();if(VD34MAP.n!==L.length){const m=new Map();L.forEach(v=>m.set(vd34Key(v),v));VD34MAP={n:L.length,m}}return VD34MAP.m};
const vd34Get=k=>vd34Map().get(String(k||'').replace(/^vid-/,''))||null;
const vd34Has=k=>!!vd34Get(k);
const vd34Lv=lv=>(typeof GL!=='undefined'&&GL[lv])?GL[lv]:{n:lv||'',c:'#34385a'};
const vd34Ser=v=>{if(v.serie){const s=VD34SER.find(x=>x.id===v.serie||x.n===v.serie);if(s)return s}const p=String(v.pcic||'');return /Funciones/i.test(p)?VD34SM.diario:/Pronunciaci|Ortograf|prosodia/i.test(p)?VD34SM.capsula:VD34SM.mision};
const vd34Dur=s=>{const m=String(s||'').match(/(\d+):(\d{1,2})/);return m?(+m[1])*60+(+m[2]):0};
const vd34Clock=sec=>{sec=Math.max(0,Math.floor(sec));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')};
const vd34Name=k=>k==='voz'?'Narración':((typeof CHR!=='undefined'&&CHR[k])?CHR[k].n:String(k||''));
const vd34City=k=>{try{return String(CHR[k].vive||'').split(',')[0].trim()}catch(e){return ''}};
const vd34Hash=s=>{let h=2166136261;const t=String(s);for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const vd34RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const vd34E=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3);
const vd34Plain=t=>String(t==null?'':t).replace(/\*/g,'').replace(/\s+/g,' ').trim();
const vd34Cast=(v,fmt)=>{const s=[];(((fmt==='v'?v.corto:v.largo)||{}).escenas||[]).forEach(e=>{if(e.quien&&e.quien!=='voz'&&!s.includes(e.quien))s.push(e.quien)});return s};
/* tiempo que se tarda en decir una frase (ms), según el nivel: lo que marca la guía para leer subtítulos */
const vd34Hab=(t,lv)=>{const cps=/^A/.test(lv||'')?12.5:/^B/.test(lv||'')?14:15.5;return Math.max(1400,vd34Plain(t).length/cps*1000+300)};
/* escenas de un formato (h = largo 16:9, v = corto 9:16) con su duración según el guion */
const vd34Esc=(v,fmt)=>{const o=(fmt==='v'?v.corto:v.largo)||{};const E=(o.escenas||[]).filter(e=>e&&typeof e.s==='number').slice().sort((a,b)=>a.s-b.s);
 const ul=E[E.length-1],tot=ul?Math.max(vd34Dur(o.dur),ul.s+vd34Hab(ul.dice,v.lv)/1000+1.5):0;
 return E.map((e,i)=>Object.assign({},e,{i,quien:e.quien||'voz',d:Math.max(2,(i<E.length-1?E[i+1].s:tot)-e.s)}))};
/* plan de un vídeo: escenas, primera aparición de cada personaje (rótulo), escena del astronauta y fondo de cada personaje */
const vd34Plan=(v,fmt)=>{fmt=fmt==='v'?'v':'h';const E=vd34Esc(v,fmt),first={},seen=new Set(),th={};let n=0;
 E.forEach(e=>{const q=e.quien;if(q!=='voz'&&!seen.has(q)){seen.add(q);first[e.i]=1}if(!(q in th))th[q]=q==='voz'?3:(n++)%3});
 let ai=E.findIndex(e=>e.i>0&&e.s>=2&&e.i<E.length-1&&/astronauta/i.test(e.visual||''));if(ai<0)ai=Math.min(E.length-1,Math.max(1,Math.floor(E.length*.45)));
 const ul=E[E.length-1];
 return {v,fmt,E,first,ai,th,W:fmt==='v'?720:1280,H:fmt==='v'?1280:720,lv:vd34Lv(v.lv),ser:vd34Ser(v),tot:ul?ul.s+ul.d:0,sc:new Map()}};

/* ---------- imágenes: personajes (CHR) y logotipo convertidos en imagen con un data URI, en caché ---------- */
const VD34IMG=new Map();
const vd34Load=(key,src)=>{let e=VD34IMG.get(key);if(e)return e.p;e={img:new Image(),ok:false};e.p=new Promise(r=>{e.img.onload=()=>{e.ok=true;r(e.img)};e.img.onerror=()=>r(null)});e.img.decoding='async';e.img.src=src;VD34IMG.set(key,e);return e.p};
const vd34Ok=key=>{const e=VD34IMG.get(key);return e&&e.ok?e.img:null};
const vd34Uri=(svg)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
const vd34ChK=(k,e)=>'ch:'+k+':'+e;
const vd34ChLoad=(k,e)=>{if(typeof CHR==='undefined'||!CHR[k])return Promise.resolve(null);let g='';try{g=CHR[k].g(e)}catch(er){return Promise.resolve(null)}
 return vd34Load(vd34ChK(k,e),vd34Uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="600" height="720">'+g+'</svg>'))};
const vd34LogoLoad=()=>{const L=typeof LOGOSVG==='string'?LOGOSVG:'',M=typeof LOGOMONO==='string'?LOGOMONO:'';
 return Promise.all([L?vd34Load('logo',vd34Uri(L.replace(/<svg[^>]*>/,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512">'))):null,
  M?vd34Load('mono',vd34Uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="256" height="256" color="#ffffff">'+M.replace(/currentColor/g,'#ffffff')+'</svg>')):null])};
let VD34FP=null;
const vd34Fonts=()=>VD34FP||(VD34FP=(document.fonts&&document.fonts.load?Promise.all(['700 40px "Atkinson Hyperlegible"','400 40px "Atkinson Hyperlegible"','700 40px "Alegreya Sans"','800 40px "Alegreya"'].map(f=>document.fonts.load(f).catch(()=>null))):Promise.resolve()).then(()=>null));
const vd34Pre=pl=>{const ks=new Set(pl.E.map(e=>e.quien));const L=[vd34Fonts(),vd34LogoLoad()];ks.forEach(k=>{if(k!=='voz'){L.push(vd34ChLoad(k,'feliz'),vd34ChLoad(k,'habla'))}});return Promise.all(L)};

/* ---------- dibujo: utilidades ---------- */
const vd34Font=(fs,w,f)=>(w||700)+' '+Math.round(fs)+'px '+(f||VD34FT);
const vd34RR=(c,x,y,w,h,r)=>{r=Math.min(r,h/2,w/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
/* texto en pantalla: lo marcado con * es incorrecto (rojo y tachado); lo que va tras «→» después de un error es la forma correcta (verde) */
const vd34Runs=line=>{const R=[],P=String(line).split(/(\s*→\s*|\s+·\s+|\s+\/\s+|\s+=\s+|\s+[ou]\s+|,\s*|[¿?¡!()])/);let fix=false,lastX=false;
 P.forEach((p,i)=>{if(!p)return;if(i%2===1){fix=/→/.test(p)&&lastX;R.push({t:p,k:'n'});if(!/→/.test(p))lastX=false;return}
  const j=p.indexOf('*');if(j>0){R.push({t:p.slice(0,j),k:'n'});p=p.slice(j)}
  if(p.trim().startsWith('*')){R.push({t:p,k:'x'});lastX=true}else{R.push({t:p,k:fix?'ok':'n'});lastX=false}fix=false});
 return R};
const vd34Wrap=(c,txt,maxW,fs)=>{c.font=vd34Font(fs);const out=[];let wide=0;
 String(txt).split('\n').forEach(line=>{line=line.trim();if(!line)return;const T=[];vd34Runs(line).forEach(r=>r.t.split(/(\s+)/).forEach(w=>{if(w)T.push({t:/^\s+$/.test(w)?' ':w,k:r.k})}));
  let cur=[],cw=0;const fin=()=>{while(cur.length&&(cur[cur.length-1].t===' '||cur[cur.length-1].t==='·'))cur.pop();if(cur.length)out.push(cur);cur=[];cw=0};
  T.forEach(tk=>{const w=c.measureText(tk.t).width;if((tk.t===' '||tk.t==='·')&&!cur.length)return;if(tk.t!==' '&&cw+w>maxW&&cur.length)fin();if(tk.t===' '&&!cur.length)return;cur.push(tk);cw+=w;wide=Math.max(wide,w)});fin()});
 out.wide=wide;return out};
const vd34LineW=(c,L)=>L.reduce((s,t)=>s+c.measureText(t.t).width,0);
const vd34DrawLine=(c,L,x,y,fs,dark)=>{c.font=vd34Font(fs);let xx=x;
 L.forEach((tk,j)=>{const w=c.measureText(tk.t).width;c.fillStyle=tk.k==='x'?(dark?'#ff6b8a':'#d0021b'):tk.k==='ok'?(dark?'#5ee59a':'#0a7a3f'):(dark?'#ffffff':VD34C.noche);c.fillText(tk.t,xx,y);
  if(tk.k==='x'&&!(tk.t===' '&&(!L[j+1]||L[j+1].k!=='x'))){c.fillRect(xx,y-fs*.33,w,Math.max(3,fs*.075))}
  if(tk.k==='ok'&&tk.t!==' '){c.fillRect(xx,y+fs*.14,w,Math.max(2,fs*.05))}
  xx+=w})};
/* subtítulos: cortes por unidades de sentido, sin dejar un artículo o una preposición al final de línea */
const VD34CORTA=/^(el|la|los|las|un|una|unos|unas|de|del|a|al|en|y|e|o|u|que|me|te|se|lo|le|les|nos|os|mi|tu|su|por|para|con|sin|muy|no|es|ya)$/i;
const vd34Split=(txt,n)=>{const W=vd34Plain(txt).split(' ').filter(Boolean),L=[];let cur='';
 W.forEach(w=>{if(cur&&(cur+' '+w).length>n){let ws=cur.split(' ');let tail=[];while(ws.length>1&&VD34CORTA.test(ws[ws.length-1].replace(/[«¿¡]/g,''))){tail.unshift(ws.pop())}L.push(ws.join(' '));cur=tail.concat([w]).join(' ')}else cur=cur?cur+' '+w:w});
 if(cur)L.push(cur);return L};
/* bloques de dos líneas como máximo; cada frase empieza un bloque nuevo */
const vd34Cue=(txt,n)=>{const F=vd34Plain(txt).match(/[^.!?…]+[.!?…]+[»"”]?\s*|[^.!?…]+$/g)||[],B=[];
 F.forEach(f=>{const L=vd34Split(f.trim(),n);for(let i=0;i<L.length;i+=2){const ls=L.slice(i,i+2);B.push({l:ls,n:ls.join(' ').length})}});
 for(let i=B.length-1;i>0;i--){if(B[i].l.length===1&&B[i-1].l.length===1&&(B[i-1].l[0]+' '+B[i].l[0]).length<=n*1.9&&B[i-1].l[0].length<=n&&B[i].l[0].length<=n){B[i-1]={l:[B[i-1].l[0],B[i].l[0]],n:B[i-1].n+B[i].n+1};B.splice(i,1)}}
 return B};

/* ---------- partes del fotograma ---------- */
const vd34Bg=(c,pl,q,g,rm)=>{const {W,H}=pl,T=VD34TH[pl.th[q]!=null?pl.th[q]:3],k=rm?0:g/1000,m=Math.min(W,H);
 const gr=c.createLinearGradient(0,0,W*.6,H);gr.addColorStop(0,T.a);gr.addColorStop(1,T.b);c.fillStyle=gr;c.fillRect(0,0,W,H);
 c.save();c.globalAlpha=.2;c.fillStyle=T.x;c.beginPath();c.arc(W*.9+Math.sin(k*.3)*18,H*.1+Math.cos(k*.25)*14,m*.34,0,7);c.fill();
 c.globalAlpha=.16;c.fillStyle=T.y;c.beginPath();c.arc(W*.05+Math.cos(k*.2)*16,H*.95+Math.sin(k*.3)*12,m*.42,0,7);c.fill();
 c.globalAlpha=.12;c.strokeStyle='#ffffff';c.lineWidth=2;c.setLineDash([3,12]);c.beginPath();c.ellipse(W*.5,H*.55,W*.62,H*.3,-.12,0,7);c.stroke();c.setLineDash([]);
 c.fillStyle='#ffffff';for(let s=0;s<46;s++){const r=vd34Hash(pl.v.id+'*'+s),x=(r%997)/997*W,y=((r>>>10)%991)/991*H,z=1+((r>>>20)%3);c.globalAlpha=(rm?.5:.3+.5*Math.abs(Math.sin(k*1.1+s)))*.75;c.beginPath();c.arc(x,y,z,0,7);c.fill()}
 c.restore()};
const vd34Word=(c,x,y,fs,dark)=>{c.font=vd34Font(fs,800,VD34FW);c.textBaseline='alphabetic';c.fillStyle=dark?'#ff3352':VD34C.rojo;c.fillText('ELE',x,y);const w=c.measureText('ELE').width;c.fillStyle=dark?'#ffffff':VD34C.noche;c.fillText('nautas',x+w,y);return w+c.measureText('nautas').width};
const vd34Pill=(c,x,y,h,txt,bg,fg,fs,w)=>{c.font=vd34Font(fs,w||700);const tw=c.measureText(txt).width,bw=tw+h*.9;c.fillStyle=bg;vd34RR(c,x,y,bw,h,h/2);c.fill();c.fillStyle=fg;c.textBaseline='middle';c.fillText(txt,x+h*.45,y+h/2+1);c.textBaseline='alphabetic';return bw};
/* marca de agua: logotipo pequeño y nombre en una esquina; nivel y serie */
const vd34Top=(c,pl,o)=>{const V=pl.fmt==='v',W=pl.W,lg=vd34Ok('logo');
 c.save();
 if(V){const x=36,y=150,h=54;c.font=vd34Font(30,800,VD34FW);const ww=c.measureText('ELEnautas').width,pw=h+ww+22;
  c.globalAlpha=.9;c.fillStyle='#ffffff';vd34RR(c,x,y,pw,h,h/2);c.fill();c.globalAlpha=1;if(lg)c.drawImage(lg,x+6,y+5,h-10,h-10);vd34Word(c,x+h+2,y+h/2+10,30);
  const bw=vd34Pill(c,x+pw+12,y+4,46,pl.v.lv,pl.lv.c,'#ffffff',28,800);
  if(o.chip)vd34Pill(c,x,y+h+14,40,'¿Dónde está el astronauta?','rgba(255,210,0,.95)',VD34C.noche,20);
  else vd34Pill(c,x,y+h+14,40,pl.ser.n,'rgba(10,12,30,.45)','#ffffff',20);
  c.globalAlpha=.75;c.fillStyle='#ffffff';c.font=vd34Font(17,700);c.textAlign='right';c.fillText((typeof maCopy==='function'?maCopy():'© ELEnautas'),W-93,y+h+40);c.textAlign='left';void bw}
 else{const bw=vd34Pill(c,40,30,48,pl.v.lv,pl.lv.c,'#ffffff',28,800);const sw=vd34Pill(c,40+bw+10,34,40,pl.ser.n,'rgba(10,12,30,.45)','#ffffff',21);
  if(o.chip)vd34Pill(c,40+bw+sw+20,34,40,'¿Lo encuentras? Hay un astronauta escondido.','rgba(255,210,0,.95)',VD34C.noche,21);
  const h=50;c.font=vd34Font(27,800,VD34FW);const ww=c.measureText('ELEnautas').width,pw=h+ww+20,x=W-40-pw,y=28;
  c.globalAlpha=.88;c.fillStyle='#ffffff';vd34RR(c,x,y,pw,h,h/2);c.fill();c.globalAlpha=1;if(lg)c.drawImage(lg,x+5,y+5,h-10,h-10);vd34Word(c,x+h+1,y+h/2+9,27);
  c.globalAlpha=.72;c.fillStyle='#ffffff';c.font=vd34Font(16,700);c.textAlign='right';c.fillText((typeof maCopy==='function'?maCopy():'© ELEnautas')+' · elenautas.com',W-24,pl.H-12);c.textAlign='left'}
 c.restore()};
const vd34ChBox=pl=>pl.fmt==='v'?{x:(720-358)/2,y:1000-430+8,w:358,h:430}:{x:40,y:720-560+30,w:467,h:560};
const vd34CardBox=pl=>pl.fmt==='v'?{x:36,w:591,cy:430,hMax:330,fs:[62,32],pad:28}:{x:540,w:700,cy:318,hMax:410,fs:[70,34],pad:36};
const vd34CardFit=(c,pl,txt)=>{const B=vd34CardBox(pl),k=pl.fmt+'|'+txt;let r=pl.sc.get(k);if(r)return r;const maxW=B.w-B.pad*2-14;let fs=B.fs[0],L=[];
 for(;fs>=B.fs[1];fs-=2){L=vd34Wrap(c,txt,maxW,fs);if(L.length*fs*1.2+B.pad*2<=B.hMax&&L.length<=4&&L.wide<=maxW)break}
 /* líneas equilibradas: el ancho más estrecho que no añade líneas */
 if(L.length>1){let lo=maxW*.4,hi=maxW;for(let k=0;k<12;k++){const mid=(lo+hi)/2,M=vd34Wrap(c,txt,mid,fs);if(M.length<=L.length&&M.wide<=mid)hi=mid;else lo=mid}L=vd34Wrap(c,txt,hi,fs)}
 const lh=fs*1.2,h=L.length*lh+B.pad*2-fs*.15;r={L,fs,lh,x:B.x,w:B.w,h,y:B.cy-h/2,pad:B.pad};pl.sc.set(k,r);return r};
const vd34Card=(c,pl,F,ms,rm)=>{const k=rm?1:vd34E((ms-120)/420),off=(1-k)*28;c.save();c.globalAlpha=k;
 c.fillStyle='rgba(5,8,25,.28)';vd34RR(c,F.x+8,F.y+12+off,F.w,F.h,28);c.fill();
 c.fillStyle='#ffffff';vd34RR(c,F.x,F.y+off,F.w,F.h,28);c.fill();
 c.save();vd34RR(c,F.x,F.y+off,F.w,F.h,28);c.clip();c.fillStyle=pl.lv.c;c.fillRect(F.x,F.y+off,14,F.h);c.restore();
 F.L.forEach((ln,j)=>{c.font=vd34Font(F.fs);const lw=vd34LineW(c,ln),kk=rm?1:vd34E((ms-200-j*130)/380);c.globalAlpha=k*kk;
  vd34DrawLine(c,ln,F.x+7+(F.w-7-lw)/2,F.y+off+F.pad+F.fs*.86+j*F.lh+(1-kk)*14,F.fs,false)});
 c.restore()};
const vd34Char=(c,pl,e,ms,g,sp,rm)=>{const B=vd34ChBox(pl),q=e.quien,enter=rm?1:vd34E(ms/450),bob=rm?0:(sp?Math.abs(Math.sin(ms/150))*-7:Math.sin(g/700)*3),dy=(1-enter)*70+bob;
 const col=q==='voz'?VD34C.amar:((CHR[q]||{}).c||VD34C.rosa);
 c.save();c.globalAlpha=.3*enter;c.fillStyle=col;c.beginPath();c.arc(B.x+B.w/2,B.y+B.h*.42+dy*.4,B.w*.47,0,7);c.fill();
 c.globalAlpha=.55*enter;c.strokeStyle='#ffffff';c.lineWidth=3;c.setLineDash([2,10]);c.beginPath();c.arc(B.x+B.w/2,B.y+B.h*.42+dy*.4,B.w*.53,0,7);c.stroke();c.setLineDash([]);c.restore();
 c.save();c.globalAlpha=enter;
 if(q==='voz'){const V=pl.fmt==='v',lg=vd34Ok('logo'),s=B.w*(V?.62:.6),x=B.x+(B.w-s)/2,y=B.y+(V?10:30)+dy;if(lg)c.drawImage(lg,x,y,s,s);
  const fs=V?34:44;c.font=vd34Font(fs,800,VD34FW);const ww=c.measureText('ELEnautas').width,pw=ww+44,px=B.x+(B.w-pw)/2,py=y+s+12;c.fillStyle='#ffffff';vd34RR(c,px,py,pw,fs+22,(fs+22)/2);c.fill();vd34Word(c,px+22,py+fs+3,fs)}
 else{const img=vd34Ok(vd34ChK(q,sp?'habla':'feliz'))||vd34Ok(vd34ChK(q,'feliz'));
  if(img){c.drawImage(img,B.x,B.y+dy,B.w,B.h)}
  else{c.fillStyle=col;c.beginPath();c.arc(B.x+B.w/2,B.y+B.h*.45+dy,B.w*.33,0,7);c.fill();c.fillStyle='#fff';c.font=vd34Font(B.w*.3,800);c.textAlign='center';c.fillText(vd34Name(q).slice(0,1),B.x+B.w/2,B.y+B.h*.45+dy+B.w*.1);c.textAlign='left'}}
 c.restore();return B};
const vd34Rotulo=(c,pl,e,ms,rm)=>{if(!pl.first[e.i]||e.quien==='voz'||typeof CHR==='undefined'||!CHR[e.quien])return;const a=300,b=5000;if(ms<a||ms>b+400)return;
 const V=pl.fmt==='v',C=CHR[e.quien],txt=C.n+' · '+vd34City(e.quien),fs=V?30:30;c.save();c.font=vd34Font(fs,700);const tw=c.measureText(txt).width,bh=fs+28,bw=tw+56;
 const kin=rm?1:vd34E((ms-a)/420),kout=ms>b?Math.max(0,1-(ms-b)/400):1,B=vd34ChBox(pl);
 const x=V?(pl.W-bw)/2:B.x+Math.max(0,(B.w-bw)/2),y=V?B.y+6:B.y-8;c.globalAlpha=kout;c.translate((1-kin)*-(x+bw+20),0);
 c.fillStyle='rgba(5,8,25,.3)';vd34RR(c,x+5,y+6,bw,bh,bh/2);c.fill();c.fillStyle=C.c||VD34C.rosa;vd34RR(c,x,y,bw,bh,bh/2);c.fill();c.strokeStyle='#ffffff';c.lineWidth=3;vd34RR(c,x,y,bw,bh,bh/2);c.stroke();
 c.fillStyle='#ffffff';c.textBaseline='middle';c.fillText(txt,x+28,y+bh/2+1);c.restore()};
/* «¿Lo encuentras?»: el astronauta asoma una sola vez, al menos 2,4 s, detrás de la tarjeta o del personaje (nunca tapa el texto) */
const vd34Astro=(c,pl,e,ms,F,rm)=>{if(e.i!==pl.ai)return;const a=900,b=a+2600;if(ms<a||ms>b)return;const lg=vd34Ok('logo');if(!lg)return;
 const V=pl.fmt==='v',s=V?88:90,B=vd34ChBox(pl),f=Math.min(1,(ms-a)/250,(b-ms)/250),rise=rm?1:vd34E((ms-a)/500);let x,y;
 if(F&&V){x=F.x+F.w-s*.72;y=F.y+F.h-s*.45+s*.55*rise}else if(F){x=F.x-s*.36;y=F.y-s*.6*rise}else{x=B.x+B.w*.74;y=B.y-s*.3*rise}
 c.save();c.globalAlpha=f;c.translate(x+s/2,y+s/2);if(!rm)c.rotate(Math.sin(ms/260)*.2);c.drawImage(lg,-s/2,-s/2,s,s);c.restore()};
const vd34Count=(c,pl,e,ms)=>{if(!/cuenta atr[aá]s/i.test(e.visual||'')||ms<300||ms>5600)return;const n=Math.max(1,Math.ceil(5-(ms-300)/1000)),fr=((ms-300)%1000)/1000;
 const V=pl.fmt==='v',x=V?566:pl.W-110,y=V?700:600,r=V?50:54;c.save();c.fillStyle='rgba(5,8,25,.55)';c.beginPath();c.arc(x,y,r,0,7);c.fill();
 c.strokeStyle=VD34C.amar;c.lineWidth=9;c.lineCap='round';c.beginPath();c.arc(x,y,r-7,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-fr));c.stroke();
 c.fillStyle='#ffffff';c.font=vd34Font(r*1.05,800);c.textAlign='center';c.textBaseline='middle';c.fillText(String(n),x,y+3);c.restore()};
const vd34Subs=(c,pl,e,p)=>{if(p<0||!vd34Plain(e.dice))return;const V=pl.fmt==='v',n=V?32:42,k=pl.fmt+'#'+e.i;let B=pl.sc.get(k);if(!B){B=vd34Cue(e.dice,n);pl.sc.set(k,B)}if(!B.length)return;
 const tot=B.reduce((s,b)=>s+b.n,0);let acc=0,j=0;for(;j<B.length-1;j++){acc+=B[j].n;if(p*tot<acc)break}
 const L=B[j].l;let fs=V?36:34;c.save();c.font=vd34Font(fs,700);const maxW=V?591:1000;let w=Math.max(...L.map(l=>c.measureText(l).width));if(w>maxW-40){fs=fs*(maxW-40)/w;c.font=vd34Font(fs,700);w=Math.max(...L.map(l=>c.measureText(l).width))}
 const lh=fs*1.28,bh=L.length*lh+22,bw=w+44,bot=V?990:pl.H-34,x=V?36+(591-bw)/2:(pl.W-bw)/2,y=bot-bh;
 c.fillStyle='rgba(8,10,28,.82)';vd34RR(c,x,y,bw,bh,14);c.fill();c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='alphabetic';
 L.forEach((l,i)=>c.fillText(l,x+bw/2,y+11+fs*.95+i*lh));c.restore()};
const vd34EndCard=(c,pl,g)=>{const W=pl.W,H=pl.H,V=pl.fmt==='v',lg=vd34Ok('logo');vd34Top(c,pl,{});
 c.save();c.textAlign='center';const s=V?260:230;if(lg)c.drawImage(lg,(W-s)/2,V?320:150,s,s);
 c.fillStyle='#ffffff';c.font=vd34Font(V?54:56,800);c.fillText('¡Misión cumplida!',W/2,V?660:440);
 c.font=vd34Font(V?30:30,700);c.fillStyle=VD34C.amar;c.fillText('Ahora, el cuestionario. Está debajo del vídeo.',W/2,V?720:494);
 c.fillStyle='#ffffff';c.font=vd34Font(26,400);c.fillText('elenautas.com · @elenautas',W/2,V?780:546);c.restore()};
/* un fotograma completo. op: sp (el personaje habla), sub (progreso del subtítulo de 0 a 1, o -1 si no hay), g (reloj global para el fondo), rm (sin movimiento) */
const vd34Frame=(c,pl,i,ms,op)=>{op=op||{};const rm=!!op.rm,g=op.g==null?ms:op.g,e=pl.E[i];c.save();c.setTransform(c.canvas.width/pl.W,0,0,c.canvas.height/pl.H,0,0);c.textAlign='left';c.textBaseline='alphabetic';
 vd34Bg(c,pl,e?e.quien:'voz',g,rm);
 if(!e){vd34EndCard(c,pl,g);c.restore();return}
 vd34Top(c,pl,{chip:i===0&&ms>1200&&ms<5600});
 const txt=String(e.pantalla||'').trim(),F=txt?vd34CardFit(c,pl,txt):null;
 vd34Astro(c,pl,e,ms,F,rm);
 vd34Char(c,pl,e,ms,g,!!op.sp,rm);
 if(F)vd34Card(c,pl,F,ms,rm);
 vd34Rotulo(c,pl,e,ms,rm);vd34Count(c,pl,e,ms);
 vd34Subs(c,pl,e,op.sub==null?-1:op.sub);
 c.restore()};

/* ---------- miniatura 1280 × 720 (guía: personaje a la izquierda, palabras clave a la derecha, nivel arriba, astronauta abajo, franja de la serie) ---------- */
const vd34ThumbQ=v=>{const m=v.miniatura||{};if(m.quien&&typeof CHR!=='undefined'&&CHR[m.quien])return m.quien;return vd34Cast(v,'h')[0]||'jorge'};
const vd34ThumbE=v=>/duda|piens|despist|confus|pregunt|busca/i.test((v.miniatura||{}).gesto||'')?'piensa':'feliz';
const vd34Thumb=async(cv,v)=>{const q=vd34ThumbQ(v),ex=vd34ThumbE(v);await Promise.all([vd34ChLoad(q,ex),vd34LogoLoad(),vd34Fonts()]);
 const c=cv.getContext('2d'),W=1280,H=720,L=vd34Lv(v.lv),S=vd34Ser(v),m=v.miniatura||{};c.save();c.setTransform(cv.width/W,0,0,cv.height/H,0,0);
 const gr=c.createLinearGradient(0,0,W,H);gr.addColorStop(0,VD34C.noche);gr.addColorStop(.62,'#123a55');gr.addColorStop(1,VD34C.turq);c.fillStyle=gr;c.fillRect(0,0,W,H);
 c.fillStyle='#ffffff';for(let s=0;s<40;s++){const r=vd34Hash(v.id+'+'+s);c.globalAlpha=.25+((r>>>5)%50)/100;c.beginPath();c.arc((r%997)/997*W,((r>>>10)%991)/991*H,1+(r>>>20)%3,0,7);c.fill()}c.globalAlpha=1;
 c.fillStyle=VD34C.rosa;c.beginPath();c.arc(262,400,262,0,7);c.fill();c.fillStyle=VD34C.amar;c.globalAlpha=.9;c.beginPath();c.arc(262,400,262,-.5,.9);c.lineTo(262,400);c.fill();c.globalAlpha=1;
 c.strokeStyle='#ffffff';c.lineWidth=6;c.setLineDash([4,14]);c.beginPath();c.arc(262,400,290,0,7);c.stroke();c.setLineDash([]);
 const img=vd34Ok(vd34ChK(q,ex));if(img)c.drawImage(img,-8,108,540,648);
 c.font=vd34Font(120,800);c.lineWidth=12;c.strokeStyle=VD34C.noche;c.fillStyle=VD34C.amar;c.lineJoin='round';
 const sym=ex==='piensa'?'?':'!';[[430,210,-.2],[478,150,.18]].forEach(([x,y,r],j)=>{c.save();c.translate(x,y);c.rotate(r);c.font=vd34Font(j?88:118,800);c.strokeText(sym,0,0);c.fillText(sym,0,0);c.restore()});
 /* palabras clave: las que van en mayúsculas, en una caja del color del nivel */
 const txt=String(m.texto||v.gancho||v.tema).trim(),T=txt.split(/\s+/).map(w=>({t:w,key:/[A-ZÁÉÍÓÚÜÑ0-9]{1,}/.test(w)&&w===w.toUpperCase()&&/[A-ZÁÉÍÓÚÜÑ0-9]/.test(w),x:/^\W*\*/.test(w)}));
 /* cada línea se parte en tramos: las palabras clave seguidas comparten una caja */
 const segs=(ln,fs)=>{c.font=vd34Font(fs,800);const sp=fs*.26,pad=fs*.36,S2=[];ln.forEach(t=>{const l=S2[S2.length-1];if(l&&l.key&&t.key)l.toks.push(t);else S2.push({key:t.key,x:t.x,toks:[t]})});
  S2.forEach(s=>{s.w=s.toks.reduce((a,t)=>a+c.measureText(t.t).width,0)+sp*(s.toks.length-1)+(s.key?pad:0)});S2.w=S2.reduce((a,s)=>a+s.w,0)+sp*(S2.length-1);return S2};
 const x0=560,maxW=W-x0-56;let fs=150,lines=[];
 for(;fs>=64;fs-=6){lines=[];let cur=[];T.forEach(t=>{if(cur.length&&segs(cur.concat([t]),fs).w>maxW){lines.push(cur);cur=[]}cur.push(t)});if(cur.length)lines.push(cur);if(lines.length<=3&&lines.every(l=>segs(l,fs).w<=maxW))break}
 const lh=fs*1.24,ty=350-(lines.length*lh)/2+fs*.42;
 c.font=vd34Font(30,700);c.fillStyle=VD34C.amar;c.fillText(S.n.toUpperCase(),x0,ty-fs*.98);
 lines.forEach((ln,j)=>{let x=x0;const y=ty+j*lh,sp=fs*.26,pad=fs*.36;segs(ln,fs).forEach(sg=>{c.font=vd34Font(fs,800);
  if(sg.key){c.fillStyle=sg.x?VD34C.rojo:L.c;vd34RR(c,x,y-fs*.86,sg.w,fs*1.08,fs*.2);c.fill();c.lineWidth=6;c.strokeStyle='#ffffff';c.stroke()}
  let xx=x+(sg.key?pad/2:0);sg.toks.forEach(t=>{const w=c.measureText(t.t).width;
   if(!sg.key){c.lineWidth=fs*.12;c.lineJoin='round';c.strokeStyle=VD34C.noche;c.strokeText(t.t,xx,y)}c.fillStyle='#ffffff';c.fillText(t.t,xx,y);
   if(t.x){c.fillStyle=sg.key?'#ffffff':VD34C.rojo;c.fillRect(xx,y-fs*.36,w,fs*.08)}xx+=w+sp});
  x+=sg.w+sp})});
 const bw=vd34Pill(c,36,32,72,v.lv,L.c,'#ffffff',46,800);c.lineWidth=5;c.strokeStyle='#ffffff';vd34RR(c,36,32,bw,72,36);c.stroke();vd34Pill(c,36+bw+12,44,48,L.n,'rgba(255,255,255,.92)',VD34C.noche,26);
 const lg=vd34Ok('logo');if(lg){c.save();c.translate(W-110,H-118);c.rotate(-.15);c.drawImage(lg,-60,-60,120,120);c.restore()}
 c.fillStyle=S.c;c.fillRect(0,H-16,W,16);c.restore()};
const vd34ThumbPNG=async v=>{const cv=document.createElement('canvas');cv.width=1280;cv.height=720;await vd34Thumb(cv,v);return cv.toDataURL('image/png')};

/* ---------- subtítulos .srt y .vtt ---------- */
const VD34TL={};/* línea de tiempo real de la última exportación con voz (id+formato) */
const vd34Cues=(v,fmt)=>{const pl=vd34Plan(v,fmt),tl=VD34TL[v.id+'|'+pl.fmt],n=pl.fmt==='v'?32:42,C=[];
 pl.E.forEach((e,i)=>{const st=tl?tl.OFF[i]:e.s*1000,dur=tl?tl.D[i]:e.d*1000,sp=Math.min(dur-100,tl?tl.SP[i]:vd34Hab(e.dice,v.lv));const B=vd34Cue(e.dice,n);if(!B.length)return;
  const tot=B.reduce((s,b)=>s+b.n,0);let a=st;B.forEach(b=>{const d=Math.max(1100,sp*b.n/tot),z=Math.min(st+dur-60,a+d);C.push({a,b:Math.max(a+500,z),t:b.l.join('\n')});a+=d})});
 return C};
const vd34Ts=(ms,sep)=>{ms=Math.max(0,Math.round(ms));const h=Math.floor(ms/36e5),m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1000)%60,x=ms%1000;return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+sep+String(x).padStart(3,'0')};
const vd34Srt=(v,fmt)=>vd34Cues(v,fmt).map((q,i)=>(i+1)+'\n'+vd34Ts(q.a,',')+' --> '+vd34Ts(q.b,',')+'\n'+q.t+'\n').join('\n');
const vd34Vtt=(v,fmt)=>'WEBVTT\n\n'+vd34Cues(v,fmt).map(q=>vd34Ts(q.a,'.')+' --> '+vd34Ts(q.b,'.')+'\n'+q.t+'\n').join('\n');

/* ---------- textos para publicar ---------- */
const vd34Url=(v,red)=>{const r=(v.rel||[])[0]||'videos';let p='/';try{p=lpPath(r)}catch(e){p='/'+r}return 'https://'+((typeof MARCA!=='undefined'&&MARCA.web)||'elenautas.com')+p+'?utm_source='+(red||'youtube')+'&utm_medium=video&utm_campaign='+(typeof lpSlug==='function'?lpSlug(vd34Ser(v).n):'videos')};
const vd34Desc=v=>String((v.yt||{}).descripcion||'').replace(/\{enlace\}/g,vd34Url(v,'youtube'));
const vd34Tags=v=>{const H=[].concat(String((v.yt||{}).descripcion||'').match(/#[\wáéíóúüñÁÉÍÓÚÜÑ]+/g)||[],((v.social||{}).hashtags)||[]).map(h=>h.replace(/^#/,''));
 const tema=String(v.tema||'').split(/[.|]/)[0].trim().toLowerCase(),A=['aprender español','learn spanish','español '+v.lv,'gramática española',tema,vd34Ser(v).n.toLowerCase(),'ELE','ELEnautas'].concat(H),out=[];
 A.forEach(t=>{t=String(t).trim();if(t&&!out.some(x=>x.toLowerCase()===t.toLowerCase())&&(out.join(', ')+', '+t).length<=480)out.push(t)});return out.join(', ')};
const vd34Social=v=>{const s=v.social||{},h=(s.hashtags||[]).slice(0,5);return String(s.texto||'')+(h.length?'\n\n'+h.join(' '):'')};
const vd34RelT=r=>{try{if(r.startsWith('gi-')&&typeof GIM!=='undefined'&&GIM[r.slice(3)])return giT(GIM[r.slice(3)])+' · Gramática inductiva';
  if(r.startsWith('gc-')&&typeof gcGet==='function'){const g=gcGet(r.slice(3));if(g)return xStrip(g.t)+' · Gramática'}
  if(r.startsWith('gf-')&&typeof GFM!=='undefined'&&GFM[r])return GFM[r][2]+' · Gramática funcional';
  if(VIEWS.includes(r))return TIT[r]||r;
  if(typeof lpIsRoute==='function'&&lpIsRoute(r)&&typeof lpMeta==='function'){const m=lpMeta(r),z=lpMeta('zz-nada');if(m&&m.t&&m.t!==z.t)return m.t}}catch(e){}return null};
const vd34RelI=r=>/^gi-/.test(r)?'🔎':/^gc-/.test(r)?'🧠':/^gf-/.test(r)?'💬':r==='cuestionarios'?'❓':r==='juegos'?'🎲':/pronun/.test(r)?'🗣️':'📘';
const vd34Rel=v=>(v.rel||[]).map(r=>[r,vd34RelT(r)]).filter(x=>x[1]);

/* ---------- búsqueda, rutas y títulos ---------- */
const vd34Search=add=>{const L=vd34All();if(!L.length)return;
 add('Vídeos para aprender español',L.length+' vídeos con los personajes de ELEnautas, en versión larga para YouTube y corta para Shorts, Reels y TikTok','Vídeos','#videos',{x:'vídeo vídeos video youtube shorts reels tiktok canal personajes astronauta subtítulos'});
 L.forEach(v=>add(v.tema,'Vídeo '+v.lv+' · '+vd34Ser(v).n+' · '+vd34Plain(v.gancho),'Vídeos','#vid-'+vd34Key(v),{lv:v.lv,x:'vídeo video '+[v.pcic,v.gancho,(v.yt||{}).titulo,(v.social||{}).titulo,vd34Cast(v,'h').map(vd34Name).join(' ')].join(' ')}))};
const vd34Routes=()=>['videos'].concat(vd34All().map(v=>'vid-'+vd34Key(v)));
const vd34Meta=h=>{const v=vd34Get(String(h||'').replace(/^vid-/,''));if(!v)return null;const nm=vd34Cast(v,'h').map(vd34Name),ls=nm.length>1?nm.slice(0,-1).join(', ')+' y '+nm[nm.length-1]:nm.join('');
 return {t:v.tema+' · Vídeo de español '+v.lv,d:'Vídeo de español de nivel '+v.lv+' ('+vd34Ser(v).n+')'+(ls?' con '+ls:'')+'. '+vd34Plain(v.gancho)+' Versión larga de '+((v.largo||{}).dur||'')+' para YouTube y corta de '+((v.corto||{}).dur||'')+' para Shorts, Reels y TikTok, con subtítulos, cuestionario y enlace a la lección.'}};

/* ---------- índice ---------- */
const VD34F={lv:'',ser:'',q:''};
let VD34IO=null;
const vd34Card2=v=>{const k=vd34Key(v),L=vd34Lv(v.lv),s=vd34Ser(v),nm=vd34Cast(v,'h').map(vd34Name).join(', ');
 return '<a class="vd34c" href="#vid-'+esc(k)+'" style="--c:'+L.c+';--s:'+s.c+'"><span class="vd34thw"><canvas class="vd34th" width="480" height="270" data-k="'+esc(k)+'" role="img" aria-label="Miniatura: '+esc(vd34Plain((v.miniatura||{}).texto||v.tema))+'"></canvas><span class="vd34pb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></span>'
  +'<span class="vd34cb"><span class="vd34tags"><span class="vd34lvb">'+esc(v.lv)+'</span><span class="vd34ser">'+s.ic+' '+esc(s.n)+'</span></span><h3 class="vd34ct">'+esc(v.tema)+'</h3><span class="vd34gc">«'+esc(vd34Plain(v.gancho).replace(/^«|»$/g,''))+'»</span>'
  +'<span class="vd34du"><span><span class="vd34fi h" aria-hidden="true"></span>Largo '+esc((v.largo||{}).dur||'')+'</span><span><span class="vd34fi v" aria-hidden="true"></span>Corto '+esc((v.corto||{}).dur||'')+'</span></span>'+(nm?'<span class="vd34nm">Con '+esc(nm)+'</span>':'')+'</span></a>'};
const vd34Filt=()=>{const q=(typeof fold==='function'?fold:(s=>String(s).toLowerCase()))(VD34F.q||''),T=q.split(/\s+/).filter(Boolean),ff=typeof fold==='function'?fold:(s=>String(s).toLowerCase());
 return vd34All().filter(v=>(!VD34F.lv||v.lv===VD34F.lv)&&(!VD34F.ser||vd34Ser(v).id===VD34F.ser)&&(!T.length||(k=>T.every(t=>k.includes(t)))(ff([v.tema,v.gancho,v.pcic,(v.yt||{}).titulo,(v.social||{}).titulo,vd34Cast(v,'h').map(vd34Name).join(' '),vd34Ser(v).n].join(' ')))))};
const vd34List=()=>{const o=$('#vd34list'),n=$('#vd34cnt');if(!o)return;const A=vd34All(),R=vd34Filt();
 if(n)n.textContent=R.length===A.length?A.length+' vídeos':R.length+' de '+A.length+' vídeos';
 if(!R.length){o.innerHTML='<p class="vd34none">No hay vídeos con esos filtros. Prueba con otra palabra o elige «Todos los niveles».</p>';return}
 if(!VD34F.lv&&!VD34F.q&&!VD34F.ser){o.innerHTML=VD34LV.map(l=>{const X=R.filter(v=>v.lv===l),L=vd34Lv(l);return '<section class="vd34lvs" style="--c:'+L.c+'" aria-labelledby="vd34h-'+l+'"><h2 id="vd34h-'+l+'" class="vd34lvh"><span class="vd34lvb">'+l+'</span> '+esc(L.n)+' <small>'+(X.length?X.length+' vídeos':'en preparación')+'</small></h2>'+(X.length?'<div class="vd34grid">'+X.map(vd34Card2).join('')+'</div>':'<p class="vd34none">Los vídeos de '+l+' están en preparación. Mientras tanto, prueba con la <a href="#gramatica-inductiva">gramática inductiva</a>.</p>')+'</section>'}).join('')}
 else o.innerHTML='<div class="vd34grid">'+R.map(vd34Card2).join('')+'</div>';
 vd34Thumbs(o)};
const vd34Thumbs=root=>{const L=[...root.querySelectorAll('canvas.vd34th:not([data-ok])')];const go=cv=>{cv.dataset.ok='1';const v=vd34Get(cv.dataset.k);if(v)vd34Thumb(cv,v).catch(()=>{})};
 if(!('IntersectionObserver' in window)){L.forEach(go);return}if(VD34IO)VD34IO.disconnect();VD34IO=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){VD34IO.unobserve(en.target);go(en.target)}}),{rootMargin:'300px'});L.forEach(cv=>VD34IO.observe(cv))};
const vd34Index=()=>{const A=vd34All(),cnt=VD34LV.map(l=>[l,A.filter(v=>v.lv===l).length]);
 return '<header class="vd34hero"><div class="vd34ht"><p class="vd34k">Vídeos · 16:9 para YouTube y 9:16 para Shorts, Reels y TikTok</p><h1 tabindex="-1">Vídeos para aprender español</h1>'
  +'<p class="vd34lede">'+A.length+' vídeos con Jorge, Candela, Giusi, Patri, Marcelo, Eduardo, Odair y Svieta. Cada uno explica un tema del PCIC en unos cinco minutos, tiene una versión corta de menos de un minuto y termina con un cuestionario. En todos hay un astronauta escondido. ¿Lo encuentras?</p>'
  +'<p class="vd34stats">'+cnt.map(([l,n])=>'<a href="#vd34h-'+l+'" data-vd34="go-lv" data-l="'+l+'" style="--c:'+vd34Lv(l).c+'"><b>'+l+'</b> '+(n?n+' vídeos':'pronto')+'</a>').join('')+'</p></div>'
  +'<div class="vd34cast" aria-hidden="true">'+VD34CAST.map(k=>{try{return chSVG(k,92,'feliz')}catch(e){return ''}}).join('')+'</div></header>'
  +'<div class="vd34fil"><div class="vd34qw"><label for="vd34q">Buscar un vídeo</label><input id="vd34q" type="search" placeholder="Ser y estar, subjuntivo, la r, saludar…" value="'+esc(VD34F.q)+'" autocomplete="off"></div>'
  +'<div class="vd34chips" role="group" aria-label="Nivel">'+[''].concat(VD34LV).map(l=>'<button type="button" data-vd34="lv" data-l="'+l+'" aria-pressed="'+(VD34F.lv===l)+'"'+(l?' style="--c:'+vd34Lv(l).c+'"':'')+'>'+(l||'Todos los niveles')+'</button>').join('')+'</div>'
  +'<div class="vd34chips" role="group" aria-label="Serie">'+[{id:'',n:'Todas las series',ic:'🎬'}].concat(VD34SER).map(s=>'<button type="button" data-vd34="ser" data-s="'+s.id+'" aria-pressed="'+(VD34F.ser===s.id)+'" title="'+esc(s.d||'')+'">'+s.ic+' '+esc(s.n)+'</button>').join('')+'</div>'
  +'<p class="vd34cnt" id="vd34cnt" role="status"></p></div><div id="vd34list"></div>'};

/* ---------- página de cada vídeo ---------- */
const VD34I={play:'<path d="M8 5v14l11-7z"/>',pause:'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>',prev:'<path d="M6 5h2.5v14H6zM19 5v14L9 12z"/>',next:'<path d="M15.5 5H18v14h-2.5zM5 5v14l10-7z"/>',
 cc:'<rect x="2.5" y="5" width="19" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.5 10.2a2.4 2.4 0 1 0 0 3.6M17.5 10.2a2.4 2.4 0 1 0 0 3.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 voz:'<path d="M3 9.5v5h4l5 4.5v-14L7 9.5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 full:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
 down:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'};
const vd34Ic=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+VD34I[k]+'</svg>';
const vd34Blank=s=>esc(s).replace(/_{3,}/g,'<span class="vd34bl">&nbsp;</span>');
const vd34Quiz=v=>{const Q=Array.isArray(v.quiz)?v.quiz:(v.quiz?[v.quiz]:[]);if(!Q.length)return '<p>Este vídeo todavía no tiene cuestionario.</p>';
 return Q.map((q,j)=>'<fieldset class="vd34q" data-j="'+j+'"><legend><span class="sr">Pregunta '+(j+1)+'. Completa la frase. </span>'+vd34Blank(q.q)+'</legend><div class="vd34qo">'+(q.o||[]).map((o,n)=>'<button type="button" data-vd34="qa" data-j="'+j+'" data-n="'+n+'" aria-pressed="false">'+esc(o)+'</button>').join('')+'</div><p class="vd34qf" role="status"></p></fieldset>').join('')};
const vd34RelHTML=v=>{const R=vd34Rel(v);return R.length?'<ul class="vd34rel">'+R.map(([r,t])=>'<li><a href="#'+esc(r)+'" data-vd34go="'+esc(r)+'"><span aria-hidden="true">'+vd34RelI(r)+'</span> '+esc(t)+'</a></li>').join('')+'</ul>':'<p><a href="#gramatica-inductiva">Gramática inductiva</a></p>'};
const vd34Field=(lab,val,id,big)=>'<div class="vd34fd"><label for="'+id+'">'+lab+'</label>'+(big?'<textarea id="'+id+'" readonly rows="9">'+esc(val||'')+'</textarea>':'<input id="'+id+'" readonly value="'+esc(val||'')+'">')+'<button type="button" class="btn ghost" data-vd34="copy" data-t="'+id+'">Copiar</button></div>';
const vd34Kit=v=>{const yt=v.yt||{},so=v.social||{},m=v.miniatura||{};
 return '<details class="vd34kit card" id="vd34kit"><summary><span class="h3">📣 Para publicar</span> <small>Títulos, descripciones, etiquetas, miniatura, subtítulos y guion</small></summary><div class="vd34kg">'
  +'<section><h3 class="h4">YouTube · vídeo largo (16:9)</h3>'+vd34Field('Título',yt.titulo,'vd34y1')+vd34Field('Descripción',vd34Desc(v),'vd34y2',1)+vd34Field('Etiquetas',vd34Tags(v),'vd34y3')+'<p class="mini">Antes de publicar, comprueba que el doblaje automático de YouTube está desactivado y sube el archivo .srt revisado.</p></section>'
  +'<section><h3 class="h4">Instagram y TikTok · vídeo corto (9:16)</h3>'+vd34Field('Título del corto',so.titulo,'vd34s1')+vd34Field('Texto y etiquetas',vd34Social(v),'vd34s2',1)+'<p class="mini">Cinco etiquetas como máximo. En Instagram y TikTok, «Enlace en el perfil». Sube a cada red el archivo limpio, sin la marca de agua de otra aplicación.</p></section>'
  +'<section><h3 class="h4">Miniatura 1280 × 720</h3><canvas id="vd34mini" class="vd34mini" width="640" height="360" role="img" aria-label="Miniatura del vídeo: '+esc(vd34Plain(m.texto||v.tema))+'"></canvas><p class="mini">Protagonista: '+esc(vd34Name(vd34ThumbQ(v)))+(m.gesto?'. Gesto: '+esc(m.gesto):'')+'.</p><button type="button" class="btn" data-vd34="png">'+vd34Ic('down')+' Descargar la miniatura (PNG)</button></section>'
  +'<section><h3 class="h4">Subtítulos y guion</h3><p class="mini">Los tiempos salen de las escenas del guion. Si exportas el vídeo con las voces del servidor, los subtítulos siguen los tiempos de esa exportación.</p><div class="vd34row">'
  +[['h','srt','Largo .srt'],['h','vtt','Largo .vtt'],['v','srt','Corto .srt'],['v','vtt','Corto .vtt']].map(x=>'<button type="button" class="btn ghost" data-vd34="sub" data-f="'+x[0]+'" data-x="'+x[1]+'">'+vd34Ic('down')+' '+x[2]+'</button>').join('')+'</div>'
  +'<button type="button" class="btn ghost" data-vd34="print">🖨️ Guion completo para imprimir</button></section></div></details>'};
const vd34Trans=v=>{const T=(fmt,tit)=>{const E=vd34Esc(v,fmt);return E.length?'<h3 class="h4">'+tit+'</h3><ol class="vd34tr">'+E.map(e=>'<li><span class="vd34ts">'+vd34Clock(e.s)+'</span> <b>'+esc(vd34Name(e.quien))+'.</b> '+esc(vd34Plain(e.dice))+'</li>').join('')+'</ol>':''};
 return '<details class="vd34trd card"><summary><span class="h3">📝 Transcripción</span> <small>Lo que se dice en cada escena</small></summary>'+T('h','Vídeo largo · '+esc((v.largo||{}).dur||''))+T('v','Vídeo corto · '+esc((v.corto||{}).dur||''))+'</details>'};
const vd34Page=v=>{const L=vd34Lv(v.lv),s=vd34Ser(v),A=vd34All().filter(x=>x.lv===v.lv),j=A.indexOf(v),pv=A[j-1],nx=A[j+1],f=VD34FMT;
 return '<article class="vd34p" style="--c:'+L.c+'"><p class="crumbs"><a href="#videos">← Vídeos</a> · Nivel '+esc(v.lv)+' · '+esc(L.n)+' · '+s.ic+' '+esc(s.n)+'</p>'
  +'<h1 tabindex="-1">'+esc(v.tema)+'</h1><p class="vd34sub"><span class="vd34lvb">'+esc(v.lv)+'</span> '+esc(v.pcic||'')+'</p><p class="vd34hook">«'+esc(vd34Plain(v.gancho).replace(/^«|»$/g,''))+'»</p>'
  +'<section class="vd34pl" data-f="'+f+'" aria-label="Reproductor del vídeo" tabindex="-1">'
  +'<div class="vd34fmt" role="group" aria-label="Formato del vídeo"><button type="button" data-vd34="fmt" data-f="h" aria-pressed="'+(f==='h')+'"><span class="vd34fi h" aria-hidden="true"></span>16:9 · YouTube <small>'+esc((v.largo||{}).dur||'')+'</small></button><button type="button" data-vd34="fmt" data-f="v" aria-pressed="'+(f==='v')+'"'+(v.corto&&(v.corto.escenas||[]).length?'':' disabled')+'><span class="vd34fi v" aria-hidden="true"></span>9:16 · Shorts, Reels y TikTok <small>'+esc((v.corto||{}).dur||'')+'</small></button></div>'
  +'<div class="vd34stage" tabindex="0" aria-describedby="vd34keys"><canvas id="vd34cv" width="'+(f==='v'?720:1280)+'" height="'+(f==='v'?1280:720)+'" role="img" aria-label="Vídeo: '+esc(v.tema)+'"></canvas><button type="button" class="vd34big" data-vd34="play" aria-label="Reproducir el vídeo">'+vd34Ic('play')+'</button></div>'
  +'<div class="vd34prog"><div class="vd34seg" id="vd34seg" aria-hidden="true"></div><input type="range" id="vd34rng" min="0" max="0" step="1" value="0" aria-label="Escena"></div>'
  +'<div class="vd34ctl" role="group" aria-label="Controles del vídeo">'
  +'<button type="button" data-vd34="prev" aria-label="Escena anterior" title="Escena anterior (flecha izquierda)">'+vd34Ic('prev')+'</button>'
  +'<button type="button" class="vd34pp" data-vd34="play" aria-label="Reproducir" title="Reproducir o pausar (espacio)">'+vd34Ic('play')+'</button>'
  +'<button type="button" data-vd34="next" aria-label="Escena siguiente" title="Escena siguiente (flecha derecha)">'+vd34Ic('next')+'</button>'
  +'<span class="vd34time" id="vd34time" aria-live="off">0:00 / 0:00</span><span class="vd34sp"></span>'
  +'<label class="vd34vel"><span class="sr">Velocidad</span><select id="vd34vel" title="Velocidad"><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label>'
  +'<button type="button" data-vd34="subs" aria-pressed="true" aria-label="Subtítulos" title="Subtítulos (C)">'+vd34Ic('cc')+'<span class="vd34bt">Subtítulos</span></button>'
  +'<button type="button" data-vd34="voz" aria-pressed="true" aria-label="Voces" title="Voces de los personajes">'+vd34Ic('voz')+'<span class="vd34bt">Voces</span></button>'
  +'<button type="button" data-vd34="full" aria-label="Pantalla completa" title="Pantalla completa (F)">'+vd34Ic('full')+'</button></div>'
  +'<p class="mini vd34keys" id="vd34keys">Teclado: espacio para reproducir o pausar, flechas para cambiar de escena, F para la pantalla completa y C para los subtítulos.</p>'
  +'<div class="vd34exp"><button type="button" class="btn" data-vd34="exp">'+vd34Ic('down')+' Descargar vídeo</button><button type="button" class="btn ghost" data-vd34="quiz">❓ Ir al cuestionario</button><div id="vd34xs" class="vd34xs" hidden></div></div>'
  +'<p class="sr" id="vd34live" aria-live="polite"></p></section>'
  +'<section class="vd34fin card" id="vd34fin" hidden aria-labelledby="vd34fint" tabindex="-1"><h2 id="vd34fint" class="h3">¿Lo has entendido?</h2>'+vd34Quiz(v)+'<h3 class="h4">Practica en ELEnautas</h3>'+vd34RelHTML(v)+'<p class="vd34row"><button type="button" class="btn ghost" data-vd34="again">↺ Ver otra vez</button>'+(nx?'<a class="btn" href="#vid-'+esc(vd34Key(nx))+'">Siguiente vídeo: '+esc(nx.tema)+' →</a>':'')+'</p></section>'
  +'<section class="vd34side card"><h2 class="h3">Practica después del vídeo</h2>'+vd34RelHTML(v)+'</section>'
  +vd34Kit(v)+vd34Trans(v)
  +'<nav class="tmnav vd34nav" aria-label="Más vídeos de '+esc(v.lv)+'">'+(pv?'<a class="btn ghost" href="#vid-'+esc(vd34Key(pv))+'">← '+esc(pv.tema)+'</a>':'<span></span>')+'<a class="btn ghost" href="#videos">Todos los vídeos</a>'+(nx?'<a class="btn ghost" href="#vid-'+esc(vd34Key(nx))+'">'+esc(nx.tema)+' →</a>':'<span></span>')+'</nav></article>'};
const vd34Paper=v=>{const L=vd34Lv(v.lv),s=vd34Ser(v),yt=v.yt||{},so=v.social||{},Q=Array.isArray(v.quiz)?v.quiz:(v.quiz?[v.quiz]:[]);
 const tab=(fmt,tit)=>{const E=vd34Esc(v,fmt);return E.length?'<h3>'+tit+'</h3><table class="vd34gt"><thead><tr><th>Tiempo</th><th>Quién</th><th>Dice</th><th>En pantalla</th><th>Montaje</th></tr></thead><tbody>'+E.map(e=>'<tr><td>'+vd34Clock(e.s)+'</td><td>'+esc(vd34Name(e.quien))+'</td><td>'+esc(e.dice||'')+'</td><td>'+esc(e.pantalla||'').replace(/\n/g,'<br>')+'</td><td>'+esc(e.visual||'')+'</td></tr>').join('')+'</tbody></table>':''};
 return '<article class="paper vd34paper"><header class="ph"><span class="plogo">'+(typeof LOGOSVG==='string'?LOGOSVG:'')+'<b>ELEnautas</b> · Guion de vídeo</span><span class="plv">'+esc(v.lv)+' · '+esc(s.n)+'</span></header>'
  +'<h2>'+esc(v.tema)+'</h2><p><b>'+esc(v.pcic||'')+'</b></p><p>Gancho: «'+esc(vd34Plain(v.gancho).replace(/^«|»$/g,''))+'»</p>'
  +tab('h','Vídeo largo · 16:9 · YouTube · '+esc((v.largo||{}).dur||''))+tab('v','Vídeo corto · 9:16 · Shorts, Reels y TikTok · '+esc((v.corto||{}).dur||''))
  +'<h3>YouTube</h3><p><b>'+esc(yt.titulo||'')+'</b></p><p class="vd34pre">'+esc(vd34Desc(v)).replace(/\n/g,'<br>')+'</p><p>Etiquetas: '+esc(vd34Tags(v))+'</p>'
  +'<h3>Instagram y TikTok</h3><p><b>'+esc(so.titulo||'')+'</b></p><p>'+esc(vd34Social(v)).replace(/\n/g,'<br>')+'</p>'
  +'<h3>Miniatura</h3><p>Texto: «'+esc((v.miniatura||{}).texto||'')+'» · Protagonista: '+esc(vd34Name(vd34ThumbQ(v)))+' · Gesto: '+esc((v.miniatura||{}).gesto||'')+'</p>'
  +(Q.length?'<h3>Cuestionario</h3><ol>'+Q.map(q=>'<li>'+esc(q.q)+' ('+(q.o||[]).map((o,n)=>n===q.c?'<b>'+esc(o)+'</b>':esc(o)).join(' / ')+')</li>').join('')+'</ol>':'')
  +'<h3>Lecciones relacionadas</h3><ul>'+vd34Rel(v).map(([r,t])=>'<li>'+esc(t)+' · elenautas.com'+esc((()=>{try{return lpPath(r)}catch(e){return '/'+r}})())+'</li>').join('')+'</ul>'
  +'<footer class="pf">ELEnautas · Guion de vídeo · Nivel '+esc(v.lv)+' · '+esc(L.n)+'</footer></article>'};

/* ---------- reproductor ---------- */
let VD34P=null,VD34FMT='h';
const vd34Can=()=>{try{return hasTTS||vzUse()}catch(e){return false}};
const vd34ServerVoice=()=>{try{return vzUse()&&VZ.voces.length>0}catch(e){return false}};
const vd34VzId=q=>{try{const p=CHV31[q];if(p&&p.vz&&VZ.voces.some(x=>x.id===p.vz))return p.vz;return vzId()}catch(e){return ''}};
const vd34VzR=q=>{try{return (CHV31[q]&&CHV31[q].vr)||1}catch(e){return 1}};
const vd34New=(v,fmt,cv)=>{const pl=vd34Plan(v,fmt);return {v,pl,fmt:pl.fmt,cv,c:cv.getContext('2d'),i:0,t:0,on:false,ended:false,speed:+(($('#vd34vel')||{}).value||1),subs:true,voz:true,tok:0,vd:true,vm:false,ve:null,raf:0,last:0,rm:vd34RM(),exp:null,ui:0}};
/* estado de voz y subtítulo de la escena actual */
const vd34State=P=>{const e=P.pl.E[P.i];if(!e)return {sp:false,sub:-1};const est=vd34Hab(e.dice,P.v.lv)/P.speed;let sp=false,sub=-1;
 if(P.vm){if(!P.vd){sp=P.on;sub=Math.min(.995,P.t/est)}else sub=(P.ve!=null&&P.t>P.ve+700)?-1:1}
 else{sp=P.on&&P.t<est;sub=P.t<est+700?Math.min(1,P.t/est):-1}
 if(!P.on&&P.t===0)sub=0;
 return {sp,sub:P.subs?sub:-1}};
const vd34Draw=()=>{const P=VD34P;if(!P||!P.c||P.exp)return;
 if(P.ended){vd34Frame(P.c,P.pl,-1,0,{g:performance.now(),rm:P.rm});return}
 const st=vd34State(P),ms=P.on?P.t:Math.max(P.t,1700);vd34Frame(P.c,P.pl,P.i,ms,{sp:st.sp,sub:st.sub,g:P.on?performance.now():0,rm:P.rm})};
const vd34Ui=force=>{const P=VD34P;if(!P)return;const now=performance.now();if(!force&&now-P.ui<220)return;P.ui=now;
 const E=P.pl.E,e=E[P.i],r=$('#vd34rng'),tm=$('#vd34time');
 if(r){r.max=String(Math.max(0,E.length-1));if(document.activeElement!==r||force)r.value=String(Math.min(P.i,E.length-1));r.setAttribute('aria-valuetext',e?'Escena '+(P.i+1)+' de '+E.length+', '+vd34Clock(e.s)+', '+vd34Name(e.quien):'Final')}
 if(tm){const cur=P.ended?P.pl.tot:(e?e.s+Math.min(e.d,P.t/1000*P.speed):0);tm.textContent=vd34Clock(cur)+' / '+vd34Clock(P.pl.tot)}
 const sg=$('#vd34seg');if(sg){if(sg.dataset.n!==P.fmt+E.length){sg.dataset.n=P.fmt+E.length;sg.innerHTML=E.map(x=>'<i style="flex-grow:'+x.d+'"><b></b></i>').join('')}
  [...sg.children].forEach((x,j)=>{const b=x.firstChild;const p=P.ended||j<P.i?1:j>P.i?0:Math.min(1,P.t*P.speed/(E[j].d*1000));b.style.width=(p*100).toFixed(1)+'%';x.classList.toggle('on',j===P.i&&!P.ended)})}
 $$('[data-vd34="play"]').forEach(b=>{b.innerHTML=vd34Ic(P.on?'pause':'play');b.setAttribute('aria-label',P.on?'Pausa':(P.ended?'Ver otra vez':'Reproducir'))});
 const pl=$('.vd34pl');if(pl){pl.classList.toggle('on',P.on);pl.dataset.f=P.fmt}};
const vd34Loop=now=>{const P=VD34P;if(!P){return}P.raf=0;const dt=Math.min(120,now-(P.last||now));P.last=now;
 if(P.on&&!P.exp){P.t+=dt;const e=P.pl.E[P.i];if(e&&P.t>=e.d*1000/P.speed&&P.vd){vd34Go(P.i+1,true)}}
 vd34Draw();vd34Ui();if(P.on&&!P.exp&&VD34P===P)P.raf=requestAnimationFrame(vd34Loop)};
const vd34Kick=()=>{const P=VD34P;if(!P||P.raf)return;P.last=performance.now();P.raf=requestAnimationFrame(vd34Loop)};
const vd34Hush=P=>{P.tok++;if(P.vm&&!P.vd){try{apStop()}catch(e){}}P.vd=true};
const vd34Speak=P=>{const e=P.pl.E[P.i];P.ve=null;P.vm=!!(P.voz&&e&&vd34Plain(e.dice)&&vd34Can());if(!P.vm){P.vd=true;return}
 P.vd=false;const tok=++P.tok;let pr;try{pr=chHabla(e.quien==='voz'?'':e.quien,vd34Plain(e.dice),{r:P.speed})}catch(er){pr=Promise.resolve()}
 Promise.resolve(pr).then(()=>{if(VD34P===P&&tok===P.tok){P.vd=true;P.ve=P.t;vd34Kick()}})};
const vd34Go=(i,auto)=>{const P=VD34P;if(!P)return;vd34Hush(P);const N=P.pl.E.length;
 if(i>=N){P.on=false;P.ended=true;P.i=N;P.t=0;vd34Draw();vd34Ui(true);vd34Fin(true);return}
 P.ended=false;P.i=Math.max(0,i);P.t=0;if(P.on)vd34Speak(P);
 if(!auto){const e=P.pl.E[P.i],lv=$('#vd34live');if(lv&&e)lv.textContent='Escena '+(P.i+1)+' de '+N+'. '+vd34Name(e.quien)+': '+vd34Plain(e.dice)}
 vd34Draw();vd34Ui(true);if(P.on)vd34Kick()};
const vd34Play=()=>{const P=VD34P;if(!P||P.exp)return;if(P.ended){P.ended=false;P.i=0;P.t=0;const f=$('#vd34fin');if(f)f.hidden=true}
 P.on=true;let resumed=false;try{if(P.vm&&!P.vd&&AP.paused){apToggle();resumed=true}}catch(e){}
 if(!resumed&&(P.t===0||(P.vm&&!P.vd)))vd34Speak(P);
 vd34Kick();vd34Ui(true)};
const vd34Pause=()=>{const P=VD34P;if(!P)return;P.on=false;try{if(P.vm&&!P.vd&&AP.on&&!AP.paused)apToggle()}catch(e){}cancelAnimationFrame(P.raf);P.raf=0;vd34Draw();vd34Ui(true)};
const vd34Toggle=()=>{const P=VD34P;if(!P)return;if(P.on)vd34Pause();else vd34Play()};
const vd34Stop=()=>{const P=VD34P;if(!P)return;if(P.exp)P.exp.cancel=true;vd34Hush(P);P.on=false;cancelAnimationFrame(P.raf);P.raf=0;VD34P=null};
const vd34Fin=show=>{const f=$('#vd34fin');if(!f)return;f.hidden=false;f.classList.add('vd34hi');if(show){try{f.scrollIntoView({behavior:vd34RM()?'auto':'smooth',block:'start'})}catch(e){}f.focus({preventScroll:true})}};
const vd34SetFmt=f=>{const P=VD34P;if(!P||P.exp)return;f=f==='v'?'v':'h';VD34FMT=f;vd34Hush(P);P.on=false;cancelAnimationFrame(P.raf);P.raf=0;
 const cv=P.cv;cv.width=f==='v'?720:1280;cv.height=f==='v'?1280:720;P.pl=vd34Plan(P.v,f);P.fmt=f;P.i=0;P.t=0;P.ended=false;
 $$('[data-vd34="fmt"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===f)));const pl=P.pl;vd34Pre(pl).then(()=>{pl.sc.clear();if(VD34P===P)vd34Draw()});vd34Draw();vd34Ui(true)};
const vd34Mount=v=>{const cv=$('#vd34cv');if(!cv)return;if(VD34FMT==='v'&&!(v.corto&&(v.corto.escenas||[]).length))VD34FMT='h';cv.width=VD34FMT==='v'?720:1280;cv.height=VD34FMT==='v'?1280:720;const P=vd34New(v,VD34FMT,cv);VD34P=P;
 const tm=setTimeout(()=>{if(VD34P===P)vd34Draw()},400);vd34Pre(P.pl).then(()=>{clearTimeout(tm);P.pl.sc.clear();if(VD34P===P)vd34Draw()});vd34Draw();vd34Ui(true);
 const mc=$('#vd34mini');if(mc)vd34Thumb(mc,v).catch(()=>{})};
const vd34Full=()=>{const el=$('.vd34pl'),no=()=>toast('Tu navegador no permite la pantalla completa en esta página.');if(!el)return;
 try{if(document.fullscreenElement){document.exitFullscreen();return}if(el.requestFullscreen){const r=el.requestFullscreen();if(r&&r.catch)r.catch(no)}else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen();else no()}catch(e){no()}};

/* ---------- exportación con MediaRecorder ---------- */
/* Lista de formatos admitidos, del preferido al último recurso. Sin pista de audio no se pide códec de audio:
   algunos navegadores devuelven un archivo vacío si el formato espera un audio que no llega. */
const vd34Mimes=audio=>{const L=audio?['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1,opus','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']:['video/mp4;codecs=avc1.42E01E','video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];try{return L.filter(m=>MediaRecorder.isTypeSupported(m))}catch(e){return []}};
const vd34Mime=audio=>vd34Mimes(audio)[0]||'';
const vd34ExpUI=(X,fin)=>{const o=$('#vd34xs');if(!o)return;if(fin&&!X.blob&&!X.err){o.hidden=true;o.innerHTML='';return}o.hidden=false;
 if(X.blob){const u=X.url||(X.url=URL.createObjectURL(X.blob));o.innerHTML='<p>✅ Vídeo listo ('+(X.blob.size/1048576).toFixed(1).replace('.',',')+' MB, '+esc(X.name.split('.').pop().toUpperCase())+(X.useV?', con voces':', sin voz')+'). <a class="btn" href="'+u+'" download="'+esc(X.name)+'">'+vd34Ic('down')+' Guardar '+esc(X.name)+'</a></p>'+(/webm$/.test(X.name)?'<p class="mini">YouTube, Instagram y TikTok aceptan WebM. Si una aplicación pide MP4, conviértelo con un programa de edición de vídeo.</p>':'');return}
 if(X.err){o.innerHTML='<p>⚠️ '+esc(X.err)+'</p>';return}
 const pc=X.T?Math.min(100,(X.el||0)/X.T*100):0;
 o.innerHTML='<p>'+esc(X.msg||'Preparando…')+'</p>'+(X.phase==='rec'?'<progress max="100" value="'+pc.toFixed(0)+'" aria-label="Progreso de la grabación">'+pc.toFixed(0)+' %</progress><p class="mini">Mantén esta pestaña abierta y visible: la grabación se hace en tiempo real.</p>':'')+'<button type="button" class="btn ghost" data-vd34="exp-x">Cancelar</button>'};
const vd34ExpAsk=()=>{const o=$('#vd34xs');if(!o)return;o.hidden=false;
 o.innerHTML='<p>⚠️ Las voces de esta web no están disponibles para grabar: la voz del navegador suena, pero no se puede guardar en un archivo. El vídeo saldrá sin voz.</p><p class="vd34row"><button type="button" class="btn" data-vd34="exp-ok">Exportar con subtítulos</button><button type="button" class="btn ghost" data-vd34="exp-no">Cancelar</button></p>';const b=$('[data-vd34="exp-ok"]',o);if(b)b.focus()};
const vd34ExpFrame=(P,X,el)=>{const {OFF,D,SP}=X;let i=0;while(i<OFF.length-1&&el>=OFF[i]+D[i])i++;const ms=el-OFF[i],e=P.pl.E[i];
 const sub=(P.subs||X.subs)?(ms<SP[i]+700?Math.min(1,ms/SP[i]):-1):-1;vd34Frame(P.c,P.pl,i,ms,{sp:ms<SP[i],sub:e&&vd34Plain(e.dice)?sub:-1,g:el,rm:false});
 const tm=$('#vd34time');if(tm)tm.textContent=vd34Clock(el/1000)+' / '+vd34Clock(X.T/1000)};
const vd34Export=async op=>{op=op||{};const P=VD34P;if(!P||P.exp)return null;
 if(op.fmt&&op.fmt!==P.fmt)vd34SetFmt(op.fmt);
 if(typeof MediaRecorder==='undefined'||!P.cv.captureStream){toast('Tu navegador no puede grabar vídeo. Prueba con Chrome, Edge o Firefox actualizados.');return null}
 vd34Pause();const E=P.pl.E,useV=!op.sinVoz&&vd34ServerVoice(),X={cancel:false,phase:'voz',subs:!!op.subs,useV:false,msg:'Preparando…'};P.exp=X;vd34ExpUI(X);$$('.vd34pl [data-vd34="play"],.vd34pl [data-vd34="fmt"],.vd34pl [data-vd34="prev"],.vd34pl [data-vd34="next"],.vd34pl [data-vd34="exp"]').forEach(b=>{b.disabled=true});
 let ac=null,stream=null;const buf=[];
 try{
  await vd34Pre(P.pl);
  if(useV){ac=new (window.AudioContext||window.webkitAudioContext)();
   for(let i=0;i<E.length;i++){if(X.cancel)break;X.msg='Preparando las voces: '+(i+1)+' de '+E.length;vd34ExpUI(X);const t=vd34Plain(E[i].dice);buf[i]=null;if(!t)continue;
    try{const r=await fetch(vzUrl((typeof tts21s==='function'?tts21s(t):t),vd34VzId(E[i].quien),vd34VzR(E[i].quien)));if(!r.ok)throw new Error('voz');buf[i]=await ac.decodeAudioData(await r.arrayBuffer())}catch(er){buf[i]=null}}
   if(!buf.some(Boolean)){try{ac.close()}catch(e){}ac=null}}
  if(X.cancel)throw new Error('cancel');
  const D=[],SP=[],OFF=[];let T=0;E.forEach((e,i)=>{const b=buf[i],sp=b?b.duration*1000:vd34Hab(e.dice,P.v.lv);SP[i]=sp;D[i]=Math.max(e.d*1000,b?sp+600:0);OFF[i]=T;T+=D[i]});
  const total=op.maxMs?Math.min(op.maxMs,T):T;
  stream=P.cv.captureStream(30);let dest=null;if(ac){dest=ac.createMediaStreamDestination();dest.stream.getAudioTracks().forEach(tr=>stream.addTrack(tr))}
  Object.assign(X,{phase:'rec',D,SP,OFF,T:total,el:0,useV:!!ac,msg:'Grabando el vídeo '+(P.fmt==='v'?'9:16':'16:9')+(ac?' con las voces':' sin voz')+'…'});
  /* Graba una pasada completa con el formato «mt». Devuelve el Blob (puede venir vacío si el códec falla). */
  const srcs=[];
  const grabar=async mt=>{let rec;try{rec=new MediaRecorder(stream,mt?{mimeType:mt,videoBitsPerSecond:P.fmt==='v'?5e6:6e6}:{})}catch(er){rec=new MediaRecorder(stream)}
   const parts=[];let fallo=null;rec.ondataavailable=ev=>{if(ev.data&&ev.data.size)parts.push(ev.data)};rec.onerror=ev=>{fallo=ev&&ev.error||ev};const parado=new Promise(r=>{rec.onstop=r});
   X.el=0;vd34ExpFrame(P,X,0);vd34ExpUI(X);
   rec.start(1000);let t0=performance.now()+100;
   if(ac){if(ac.state==='suspended')await ac.resume();const base=ac.currentTime+.1;t0=performance.now()+100;E.forEach((e,i)=>{if(buf[i]&&OFF[i]<total){const s=ac.createBufferSource();s.buffer=buf[i];s.connect(dest);s.start(base+OFF[i]/1000);srcs.push(s)}})}
   let ui=0;await new Promise(res=>{const step=()=>{if(X.cancel||fallo){res();return}const el=performance.now()-t0;if(el>=total){vd34ExpFrame(P,X,Math.max(0,total-1));res();return}vd34ExpFrame(P,X,Math.max(0,el));X.el=el;if(performance.now()-ui>500){ui=performance.now();vd34ExpUI(X)}requestAnimationFrame(step)};requestAnimationFrame(step)});
   await new Promise(r=>setTimeout(r,150));try{if(rec.state!=='inactive')rec.stop()}catch(e){}await Promise.race([parado,new Promise(r=>setTimeout(r,3000))]);
   srcs.splice(0).forEach(s=>{try{s.stop()}catch(e){}});
   const type=String(rec.mimeType||mt||'video/webm').split(';')[0]||'video/webm';return {blob:new Blob(parts,{type}),type}};
  /* Primero el formato preferido (MP4 si el navegador lo graba). Si sale vacío, se repite en WebM. */
  const L=vd34Mimes(!!ac);let r=await grabar(L[0]||'');
  if(!X.cancel&&!r.blob.size){const alt=L.find(m=>/webm/.test(m)&&m!==L[0]);if(alt){X.msg='Repitiendo la grabación en formato WebM…';r=await grabar(alt)}}
  if(X.cancel)throw new Error('cancel');
  if(!r.blob.size)throw new Error('el navegador ha devuelto un archivo vacío');
  const type=r.type,blob=r.blob;
  if(ac&&!op.maxMs)VD34TL[P.v.id+'|'+P.fmt]={OFF,D,SP};
  X.blob=blob;X.name='elenautas-'+P.v.id+'-'+(P.fmt==='v'?'9x16':'16x9')+'.'+(/mp4/.test(type)?'mp4':'webm');
  if(!op.noDescarga&&blob.size){try{const a=document.createElement('a');a.href=X.url=URL.createObjectURL(blob);a.download=X.name;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),2000)}catch(e){}}
  return blob}
 catch(er){if(!X.cancel)X.err='No se ha podido grabar el vídeo: '+(er&&er.message||er);return null}
 finally{if(stream)stream.getTracks().forEach(t=>{try{t.stop()}catch(e){}});if(ac){try{ac.close()}catch(e){}}P.exp=null;vd34ExpUI(X,true);
  $$('.vd34pl [data-vd34]').forEach(b=>{if(b.dataset.vd34!=='fmt'||b.dataset.f!=='v'||(P.v.corto&&(P.v.corto.escenas||[]).length))b.disabled=false});vd34Draw();vd34Ui(true)}};

/* ---------- descargas y copias ---------- */
const vd34Save=(name,data,type)=>{const b=data instanceof Blob?data:new Blob([data],{type:type||'text/plain;charset=utf-8'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},4000)};
const vd34Copy=t=>{try{if(typeof copy==='function'){copy(t);return}}catch(e){}try{navigator.clipboard.writeText(t).then(()=>toast('Copiado'))}catch(e){toast('No se ha podido copiar.')}};

/* ---------- eventos ---------- */
const vd34Cur=()=>{const h=(()=>{try{return lpCur()||''}catch(e){return ''}})();return h.startsWith('vid-')?vd34Get(h.slice(4)):null};
document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;const b=t.closest('[data-vd34]');if(!b||!b.closest('[data-view="videos"]'))return;const a=b.dataset.vd34,P=VD34P,v=P?P.v:vd34Cur();
 if(a==='go-lv'){ev.preventDefault();VD34F.lv=b.dataset.l;VD34F.ser='';VD34F.q='';renderVD34();return}
 if(a==='lv'){VD34F.lv=b.dataset.l;$$('[data-vd34="lv"]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));vd34List();return}
 if(a==='ser'){VD34F.ser=b.dataset.s;$$('[data-vd34="ser"]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));vd34List();return}
 if(a==='play'){vd34Toggle();return}
 if(a==='prev'&&P){vd34Go(P.ended?P.pl.E.length-1:(P.t*P.speed>2500?P.i:P.i-1));return}
 if(a==='next'&&P){if(!P.ended)vd34Go(P.i+1);return}
 if(a==='fmt'){vd34SetFmt(b.dataset.f);return}
 if(a==='subs'&&P){P.subs=!P.subs;b.setAttribute('aria-pressed',String(P.subs));vd34Draw();toast(P.subs?'Subtítulos activados':'Subtítulos desactivados');return}
 if(a==='voz'&&P){P.voz=!P.voz;b.setAttribute('aria-pressed',String(P.voz));if(!P.voz){vd34Hush(P);P.vm=false}else if(P.on){P.t=0;vd34Speak(P)}toast(P.voz?'Voces activadas':'Voces desactivadas: el vídeo sigue el tiempo del guion');return}
 if(a==='full'){vd34Full();return}
 if(a==='quiz'){vd34Fin(true);return}
 if(a==='again'&&P){const f=$('#vd34fin');if(f)f.hidden=true;P.ended=false;P.i=0;P.t=0;const s=$('.vd34pl');if(s)s.scrollIntoView({block:'start'});vd34Play();return}
 if(a==='exp'){if(vd34ServerVoice())vd34Export({});else vd34ExpAsk();return}
 if(a==='exp-ok'){vd34Export({sinVoz:true,subs:true});return}
 if(a==='exp-no'){const o=$('#vd34xs');if(o){o.hidden=true;o.innerHTML=''}return}
 if(a==='exp-x'&&P&&P.exp){P.exp.cancel=true;toast('Grabación cancelada');return}
 if(a==='copy'){const f=document.getElementById(b.dataset.t);if(f)vd34Copy(f.value);return}
 if(a==='png'&&v){vd34ThumbPNG(v).then(u=>{const x=document.createElement('a');x.href=u;x.download='elenautas-'+v.id+'-miniatura.png';document.body.appendChild(x);x.click();setTimeout(()=>x.remove(),1000)});return}
 if(a==='sub'&&v){const f=b.dataset.f,x=b.dataset.x;vd34Save('elenautas-'+v.id+'-'+(f==='v'?'9x16':'16x9')+'.'+x,x==='vtt'?vd34Vtt(v,f):vd34Srt(v,f),x==='vtt'?'text/vtt;charset=utf-8':'application/x-subrip;charset=utf-8');return}
 if(a==='print'&&v){PZ={html:vd34Paper(v)};drawPZ();return}
 if(a==='qa'&&v){const Q=Array.isArray(v.quiz)?v.quiz:[v.quiz],j=+b.dataset.j,n=+b.dataset.n,q=Q[j];if(!q)return;const fs=b.closest('.vd34q'),fb=$('.vd34qf',fs),ok=n===q.c;
  b.setAttribute('aria-pressed','true');b.classList.add(ok?'ok':'no');
  if(ok){$$('button',fs).forEach(x=>{x.disabled=true});const bl=$('.vd34bl',fs);if(bl)bl.textContent=q.o[q.c];fb.textContent='¡Correcto! «'+q.o[q.c]+'».';
   S.vd34ok=S.vd34ok||{};if(!S.vd34ok[v.id]){S.vd34ok[v.id]=1;try{addPts(5,'¡Correcto! +5 puntos')}catch(e){try{save()}catch(e2){}}}}
  else{b.disabled=true;fb.textContent='Casi. «'+q.o[n]+'» no es correcto aquí. Vuelve a escuchar la regla y prueba otra vez.'}
  try{rgEj('vídeo',v.id,q.q,q.o[n],q.o[q.c],ok)}catch(e){}return}});
document.addEventListener('input',ev=>{const t=ev.target;if(!t)return;if(t.id==='vd34q'){VD34F.q=t.value.slice(0,60);vd34List()}else if(t.id==='vd34rng'&&VD34P){vd34Go(+t.value)}});
document.addEventListener('change',ev=>{const t=ev.target;if(t&&t.id==='vd34vel'&&VD34P){const P=VD34P,on=P.on;P.speed=+t.value||1;if(on&&P.vm&&!P.vd){P.t=0;vd34Speak(P)}vd34Ui(true)}});
document.addEventListener('keydown',ev=>{const t=ev.target;if(!t||!t.closest||!VD34P)return;const pl=t.closest('.vd34pl');if(!pl||ev.ctrlKey||ev.metaKey||ev.altKey)return;
 const tag=t.tagName,field=/^(INPUT|SELECT|TEXTAREA)$/.test(tag),btn=tag==='BUTTON',k=ev.key;
 if((k===' '||k==='k'||k==='K')&&!field&&!btn){ev.preventDefault();vd34Toggle()}
 else if(k==='ArrowRight'&&!field){ev.preventDefault();const P=VD34P;if(!P.ended)vd34Go(P.i+1)}
 else if(k==='ArrowLeft'&&!field){ev.preventDefault();const P=VD34P;vd34Go(P.ended?P.pl.E.length-1:P.i-1)}
 else if((k==='f'||k==='F')&&!field){ev.preventDefault();vd34Full()}
 else if((k==='c'||k==='C')&&!field){ev.preventDefault();const b=$('[data-vd34="subs"]');if(b)b.click()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&VD34P&&VD34P.on&&!VD34P.exp)vd34Pause()});
try{matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>{if(VD34P){VD34P.rm=vd34RM();vd34Draw()}})}catch(e){}

/* ---------- vista ---------- */
const renderVD34=()=>{const o=$('#vd34out');if(!o)return;const v=vd34Cur();vd34Stop();
 if(v){if(VD34FMT==='v'&&!(v.corto&&(v.corto.escenas||[]).length))VD34FMT='h';TIT.videos=v.tema+' · Vídeo '+v.lv;o.innerHTML=vd34Page(v);vd34Mount(v)}
 else{TIT.videos='Vídeos para aprender español';o.innerHTML=vd34Index();vd34List()}
 try{lpFix(o)}catch(e){}};
const vd34View=v=>{document.body.classList.toggle('vd34on',v==='videos');if(v==='videos')renderVD34();else vd34Stop()};
/* traducción del nombre del menú */
try{const r=['Vídeos para aprender','Learning videos','Обучающие видео','فيديوهات تعليمية','学习视频','Vidéos pour apprendre','Lernvideos','Filmy do nauki','Tanulóvideók','Výuková videa','सीखने के वीडियो','学習動画','Video per imparare'];if(typeof I18M!=='undefined'&&!I18M.has(r[0])){I18.push(r);I18M.set(r[0],r)}}catch(e){}
