/* ELEnautas · Voz más natural y diálogos a dos voces */
/* ===== v21 · Voz más natural: texto preparado para la lectura y diálogos a dos voces (un hombre y una mujer de variedades distintas) ===== */
const ROM21={I:1,V:5,X:10,L:50,C:100};
const rom21=r=>{let n=0;for(let i=0;i<r.length;i++){const a=ROM21[r[i]],b=ROM21[r[i+1]]||0;n+=a<b?-a:a}return n};
const ORD21=['','primero','segundo','tercero','cuarto','quinto','sexto','séptimo','octavo','noveno','décimo'];
const RX21='(?:X{0,3})(?:IX|IV|V?I{0,3})';
/* prepara el texto para que la voz lo lea con naturalidad */
const tts21=t=>{let s=String(t==null?'':t);
 s=s.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/[\p{Extended_Pictographic}️‍⃣]/gu,' ').replace(/[🇦-🇿]/gu,' ');
 try{if(typeof PN35DICE!=='undefined')PN35DICE.forEach(x=>{s=s.replace(x[0],x[1])})}catch(e){}
 s=s.replace(/\b(siglos?)\s+([IVXL]{1,6})\b/g,(m,a,r)=>a+' '+rom21(r));
 s=s.replace(new RegExp('\\b(Felipe|Carlos|Alfonso|Fernando|Isabel|Juan Pablo|Pío|Luis|Enrique|Pedro|Juan|Benedicto|León|Jaime|Sancho|Juana|Gregorio)\\s+('+RX21+')\\b','g'),(m,a,r)=>{if(!r)return m;const n=rom21(r);return a+' '+(n<=10?ORD21[n]:n)});
 s=s.replace(/\bEE\.\s?UU\.?/g,'Estados Unidos').replace(/\bp\.\s?ej\./gi,'por ejemplo').replace(/\betc\./g,'etcétera').replace(/\bSra\./g,'señora').replace(/\bSr\./g,'señor').replace(/\bDra\./g,'doctora').replace(/\bDr\./g,'doctor').replace(/\bUds\./g,'ustedes').replace(/\bUd\./g,'usted').replace(/\bn\.º\s?/g,'número ').replace(/\bpág\./g,'página').replace(/\baprox\./g,'aproximadamente').replace(/\bh\.\s(?=\d)/g,'hacia ');
 s=s.replace(/(\d)\s?%/g,'$1 por ciento').replace(/(\d)\s?€/g,'$1 euros').replace(/\$\s?(\d[\d.,]*)/g,'$1 dólares').replace(/(\d)\s?km\b/g,'$1 kilómetros').replace(/(\d)\s?min\b/g,'$1 minutos').replace(/(\d)\s?[–-]\s?(\d)/g,'$1 a $2');
 s=s.replace(/\b([A-C][12])\s?[–-]\s?([A-C][12])\b/g,'$1 a $2').replace(/([a-záéíóúñ])\/([a-záéíóúñ])/gi,'$1 o $2').replace(/\s&\s/g,' y ').replace(/[→⇒➜]/g,', ').replace(/\s·\s/g,', ').replace(/_{2,}/g,' … ').replace(/×/g,' por ');
 s=s.replace(/[«»“”"]/g,'').replace(/\(\s*/g,', ').replace(/\s*\)/g,', ').replace(/\[|\]/g,' ');
 s=s.replace(/\s+([,.;:!?…])/g,'$1').replace(/,\s*([,.;:!?…])/g,'$1').replace(/([,;:])\1+/g,'$1').replace(/^[\s,;:]+/,'').replace(/([?!…])\./g,'$1').replace(/\s+/g,' ').trim();return s};
const tts21s=t=>{try{return tts21(t)}catch(e){return String(t||'')}};
/* ---------- diálogos con raya: cada intervención con su voz ---------- */
const dlg21Turns=t=>{const s=String(t||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();if((s.match(/—/g)||[]).length<2)return null;
 const st=[];for(let i=0;i<s.length;i++){if(s[i]!=='—')continue;const prev=s.slice(Math.max(0,i-3),i),nx=s.slice(i+1,i+3);if(!(i===0||/[.!?…»”:"]\s*$/.test(prev)))continue;if(/^\s*[a-záéíóúñü]/.test(nx))continue;st.push(i)}
 if(st.length<2)return null;const intro=s.slice(0,st[0]).trim(),T=[];
 st.forEach((p,k)=>{const seg=s.slice(p+1,k+1<st.length?st[k+1]:s.length).trim();if(!seg)return;const parts=seg.split('—'),bits=[];parts.forEach((x,j)=>{x=x.trim().replace(/^[,.]\s*/,'').trim();if(!x)return;const nar=j%2===1&&/^[a-záéíóúñü]/.test(x);bits.push({t:x.replace(/[,.]$/,nar?'.':'$&'),nar})});if(bits.length)T.push(bits)});
 return T.length>=2?{intro,T}:null};
const vlang=v=>String((v&&v.lang)||'').toLowerCase().replace('_','-');
const dlg21Pair=seed=>{const sw=(seed>>2)%2===1;
 if(vzUse()){const ok=k=>VZ.voces.some(v=>v.id===k);const P=[['carlos','angelina'],['diego','lucia'],['diego','angelina'],['carlos','lucia']].filter(p=>ok(p[0])&&ok(p[1]));
  if(P.length){const p=P[seed%P.length];return sw?{A:{vz:p[1]},B:{vz:p[0]}}:{A:{vz:p[0]},B:{vz:p[1]}}}
  const ids=VZ.voces.map(v=>v.id);if(ids.length>=2)return {A:{vz:ids[0]},B:{vz:ids[1]}}}
 const V=VO||[];if(!V.length)return null;const F=V.filter(v=>vgen(v)==='f'),M=V.filter(v=>vgen(v)==='m');let best=null,bs=-1e9;
 F.forEach(f=>M.forEach(m=>{const sc=vq(f)+vq(m)+(vlang(f)!==vlang(m)?40:0);if(sc>bs){bs=sc;best=[m,f]}}));
 if(best)return sw?{A:{bv:best[1]},B:{bv:best[0]}}:{A:{bv:best[0]},B:{bv:best[1]}};
 const a=V[0],b=V.find(v=>v!==a&&vlang(v)!==vlang(a))||V.find(v=>v!==a)||a;return {A:{bv:a,p:a===b?.84:1},B:{bv:b,p:a===b?1.16:1}}};
/* v31: si el diálogo tiene nombres de personajes («Jorge: …»), cada turno suena con la voz de su personaje;
   en los diálogos con raya, las dos voces son las de dos personajes que encajan con la sección (services/voces-personajes.js).
   Si las voces de los personajes están desactivadas, se usa el par de voces de siempre (dlg21Pair). */
const dlg21Items=t=>{try{const X=chv31DlgDe(t);if(X&&X.length)return X}catch(e){}
 const D=dlg21Turns(t);if(!D)return null;const sd=hs(String(t).slice(0,80));let pr=null;try{pr=chv31Par(sd)}catch(e){pr=null}if(!pr)pr=dlg21Pair(sd);if(!pr)return null;const nid=vzUse()?vzId():null,out=[];
 const add=(x,v,g)=>chunks(tts21s(x)).forEach((c,i,a)=>out.push(Object.assign({t:c,g:i===a.length-1?g:200},v)));
 if(D.intro)add(D.intro,{vz:nid},300);D.T.forEach((bits,k)=>{const v=k%2?pr.B:pr.A;bits.forEach((b,j)=>add(b.t,b.nar?{vz:nid}:v,j===bits.length-1?420:180))});return out};
/* voz por variedad (para las unidades de acentos) */
const vz21Var=(zona,g)=>{if(vzUse()){const Z={es:g==='m'?'carlos':'lucia',mx:g==='m'?'diego':'angelina'};const k=Z[zona];if(k&&VZ.voces.some(v=>v.id===k))return {vz:k};return {vz:vzId(g)}}
 const re={es:/^es-es/,mx:/^es-(mx|us|419)/,ar:/^es-(ar|uy)/}[zona]||/^es/;const V=(VO||[]).filter(v=>re.test(vlang(v)));const w=V.find(v=>vgen(v)===g)||V[0];return w?{bv:w}:{}};
const dlg21Btn=()=>'<button type="button" class="tb" data-act="dlg21" aria-pressed="'+(S.dlg21!==false)+'" title="En los diálogos con raya, cada intervención suena con una voz distinta">Diálogos a dos voces</button>';
const v21voz=(a,b)=>{if(a==='dlg21'){S.dlg21=S.dlg21===false;save();$$('[data-act="dlg21"]').forEach(x=>x.setAttribute('aria-pressed',String(S.dlg21!==false)));toast(S.dlg21!==false?'Diálogos a dos voces: activados':'Diálogos con una sola voz');return true}return false};
