/* ELEnautas · Lenguas en contacto: actividades con Marcelo y Eduardo */
/* ---------- Lenguas en contacto: actividades de Cristian ---------- */
/* v31: Cristian se retira. Las actividades las presentan Marcelo o Eduardo según la variedad (chv31Lcx, en personajes-nuevos.js). El nombre del archivo se mantiene */
const lcx20Items=L=>{const k='lcxa-'+L[0];if(X30C[k])return X30C[k].L;const r=xRng(hs(k)),V=L[4].map(u=>lmVoc(u[3]).filter(p=>p[0]&&p[1]).map(p=>[p[0].trim(),p[1].trim(),u[0]])),all=[].concat(...V),out=[];
 const cl=s=>s.replace(/\s*\([^)]*\)/g,'').trim();
 V.forEach((vv,i)=>{if(vv.length<3)return;const p=vv[Math.floor(r()*vv.length)],o=xMix([cl(p[1])].concat(xMix(vv.filter(q=>q!==p).map(q=>cl(q[1])),r).slice(0,2)),r);out.push({lab:'¿Qué significa?',ins:'Elige el significado en español general.',q:'«'+esc(p[0])+'»',o,c:o.indexOf(cl(p[1])),ex:'<p><b>'+esc(p[0])+'</b>: '+esc(p[1])+'.</p>',lv:p[2]})});
 V.forEach((vv,i)=>{if(vv.length<3)return;const p=vv[Math.floor(r()*vv.length)],o=xMix([p[0]].concat(xMix(vv.filter(q=>q!==p).map(q=>q[0]),r).slice(0,2)),r);out.push({lab:'¿Cómo se dice?',ins:'Elige la forma de '+L[1].replace(/^(El|La|Las|Los) /,'')+'.',q:'«'+esc(cl(p[1]))+'»',o,c:o.indexOf(p[0]),ex:'<p>'+esc(cl(p[1]))+' → <b>'+esc(p[0])+'</b>.</p>',lv:p[2]})});
 [[0,1],[2,3]].forEach(([a,b])=>{const P=xMix((V[a]||[]).concat(V[b]||[]),r).slice(0,4);if(P.length<3)return;const R=xMix(P.map(p=>cl(p[1])),r);out.push({ty:'mt',lab:'Relaciona',ins:'Relaciona cada forma con su significado.',L:P.map(p=>p[0]),R,c:P.map(p=>R.indexOf(cl(p[1]))),ex:'<p>'+P.map(p=>esc(p[0])+' = '+esc(cl(p[1]))).join('<br>')+'</p>',lv:P[0][2]})});
 const pl=LCX.filter(x=>x[0]!==L[0]).map(x=>x[2]).filter(x=>x!==L[2]),po=xMix([L[2]].concat(xMix([...new Set(pl)],r).slice(0,2)),r);
 out.push({lab:'¿Dónde se habla?',ins:'Elige el lugar.',q:esc(L[1]),o:po,c:po.indexOf(L[2]),ex:'<p>'+esc(L[1])+': '+esc(L[2])+'.</p>',lv:'A2'});
 const sn=xSents([L[3]]).filter(s=>{const n=s.split(' ').length;return n>=6&&n<=14});
 if(sn.length){const s=sn[0];out.push({ty:'or',lab:'Ordena la frase',ins:'Ordena esta frase de la presentación de la variedad.',w:xMix(s.split(' '),r),ans:s,ex:'<p>'+esc(s)+'</p>',lv:'B1'})}
 const dd=sn[1]||all.map(p=>cl(p[1])).filter(x=>x.split(' ').length>=3&&!/[=;|]/.test(x)).sort((a,b)=>b.length-a.length)[0];
 if(dd)out.push({ty:'dc',lab:'Dictado',ins:'Escucha y escribe la frase.',say:dd,a:[dd],ex:'<p>'+esc(dd)+'</p>',lv:'A2'});
 out.push({ty:'pr',lab:'Escribe',ins:'Explica a un compañero qué es '+L[1].replace(/^(El|La|Las|Los) /,m=>m.toLowerCase())+' (entre 50 y 110 palabras). Incluye tres palabras o expresiones de esta variedad con su significado.',mn:50,mx:110,cn:1,ck:['Digo dónde se habla.','Incluyo tres palabras con su significado.','Explico por qué existe esta variedad (contacto, historia, migraciones).'],ex:'<p>Recuerda: las variedades de contacto no son errores; tienen su historia y sus reglas.</p>',lv:'B1'});
 X30C[k]={S:{t:L[1],lv:'A1'},L:out.slice(0,12)};return X30C[k].L};
const LCX20T={grupo:['👥','En grupo'],rol:['🎭','Juego de rol'],investiga:['🔎','Investiga'],crea:['🎨','Crea']};
const lcx20Acts=L=>{const k='lcxa-'+L[0],it=lcx20Items(L),A=(typeof LCXA!=='undefined'&&LCXA[L[0]])||[],h=chv31Lcx(L[0]);
 return '<section class="card lcx20"><h3 class="h3">Actividades con '+CHR[h].n+'</h3>'+ch20Say(h,'Te propongo '+it.length+' ejercicios con palabras de todos los niveles y '+A.length+' tareas para hacer en grupo. ¡Las lenguas en contacto se aprenden mejor hablando!')
  +'<p class="row"><a class="btn ghost" href="#ig-lcx-'+L[0]+'">🖼️ Infografía de '+esc(L[1].replace(/^(El|La|Las|Los) /,m=>m.toLowerCase()))+'</a><button type="button" class="btn ghost" data-act="sh-open" data-t="'+esc(L[1])+'">📤 Compartir</button></p>'
  +'<div class="x30" data-k="'+k+'"><div class="x30g">'+it.map((e,j)=>x30Card(k,j,e,(S.x30&&(S.x30[k]||[]).includes(j)))).join('')+'</div></div>'
  +(A.length?'<h3 class="h4">Tareas para la clase</h3><div class="lcx20t">'+A.map(a=>'<article class="'+(a[0]==='grupo'?'grp20box ':'')+'card"><p class="kicker2">'+(LCX20T[a[0]]||['📌',''])[0]+' '+(LCX20T[a[0]]||['',a[0]])[1]+'</p><h4>'+esc(a[1])+'</h4><p>'+esc(a[2])+'</p></article>').join('')+'</div>':'')+'</section>'};
