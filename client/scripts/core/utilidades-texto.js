/* ELEnautas · Utilidades de texto, azar con semilla y vídeos */
const gl=t=>t.replace(/\{([^|{}]+)\|([^{}]+)\}/g,(m,w,d)=>'<button type="button" class="gw" aria-pressed="false" data-d="'+esc(d)+'">'+w+'</button>');
const plain=t=>t.replace(/\{([^|{}]+)\|[^{}]+\}/g,'$1');
const body=(t,verse)=>verse
 ?'<div class="poem">'+t.trim().split(/\n\s*\n/).map(s=>'<p>'+s.split('\n').map(l=>/^[A-ZÁÉÍÓÚÑ ]{3,}$/.test(l.trim())?'<span class="vl spk">'+l.trim()+'</span>':'<span class="vl">'+gl(l.trim())+'</span>').join('')+'</p>').join('')+'</div>'
 :t.trim().split(/\n\s*\n/).map(p=>'<p>'+gl(p.trim())+'</p>').join('');
const hs=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%2147483647;return h||1};
const shuf=(n,seed)=>{let s=seed;const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){s=s*16807%2147483647;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}if(a.every((x,i)=>x===i))a.reverse();return a};
const pic=x=>'<figure class="pic">'+x.svg+'<figcaption><b>'+x.h+'</b>'+x.p+'</figcaption></figure>';
const nrm=s=>String(s).toLowerCase().replace(/[¿?¡!.,;:«»"“”…()—–\-]/g,' ').replace(/\s+/g,' ').trim();
const fold=s=>nrm(s).normalize('NFD').replace(/[̀-ͯ]/g,'');
const PLAY='<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="#fff"/><path d="M32 24 L58 40 L32 56z" fill="#151a33"/></svg>';
const ytu=y=>'https://www.youtube.com/watch?v='+y;
const vidHTML=(v,c)=>'<figure class="vid" style="--lc:'+c+'"><div class="vscreen">'+PLAY+'<div><p class="vk">'+v.k+'</p><p class="vt">'+v.t+'</p><p class="vb">'+v.by+'</p></div></div><figcaption class="row">'+(EMBED?'<button type="button" class="btn" data-act="play" data-y="'+v.y+'" data-t="'+esc(v.t)+'">Reproducir aquí</button><a class="btn ghost" href="'+ytu(v.y)+'" target="_blank" rel="noopener">Abrir en YouTube</a>':'<a class="btn" href="'+ytu(v.y)+'" target="_blank" rel="noopener">Ver en YouTube</a>')+'</figcaption></figure>';
