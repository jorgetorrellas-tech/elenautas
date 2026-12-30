/* ELEnautas · Utilidades para generar preguntas */
/* --- utilidades para generar preguntas --- */
const x10pick=(arr,n,seed)=>{const o=shuf(arr.length,seed);return o.slice(0,Math.min(n,arr.length)).map(i=>arr[i])};
const x10q=(q,ok,pool,seed,fb,avoid)=>{const P=[...new Set(pool.filter(v=>v&&v!==ok&&!(avoid||[]).includes(v)))];const d=x10pick(P,2,seed);return {q,o:[ok].concat(d),c:0,fb:fb||('Respuesta: '+ok+'.')}};
const x10cl=v=>String(v||'').split(' · ')[0].split(',')[0].replace(/\s*\(.*?\)/g,'').trim();
const x10dec=y=>{const m=String(y).match(/\d{4}/);if(!m)return String(y);const n=+m[0],d=Math.floor(n/10)*10;return n>=2000?'la década de '+d:'los años '+String(d).slice(2)};
const x10siglo=y=>{const n=parseInt(String(y).match(/\d{3,4}/)?String(y).match(/\d{3,4}/)[0]:0);const s=Math.floor((n-1)/100)+1;const R=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];return 'siglo '+(R[s]||s)};
const x10ch=(tit,hint,items)=>({t:'choice',tit,hint,items});
const x10checks=(id,list)=>'<ul class="chkl">'+list.map((x,i)=>'<li><label><input type="checkbox" data-ck="'+id+'-'+i+'"'+((S.ck||{})[id+'-'+i]?' checked':'')+'> '+x+'</label></li>').join('')+'</ul>';
