/* ELEnautas · Dictados: corrección palabra por palabra */
const DICM=Object.fromEntries(DIC.map(d=>[d.id,d]));
const DIPN=[[/¿/g,' abre interrogación, '],[/\?/g,', cierra interrogación. '],[/¡/g,' abre exclamación, '],[/!/g,', cierra exclamación. '],[/:/g,', dos puntos. '],[/;/g,', punto y coma. '],[/,/g,', coma, '],[/\.(?=\s|$)/g,', punto. ']];
const diSpoken=(t,p)=>p?DIPN.reduce((a,[r,w])=>a.replace(r,w),t):t;
const diParts=t=>t.match(/[^,.;:?!]+[,.;:?!]*\s*/g).map(x=>x.trim()).filter(Boolean).reduce((a,x)=>{if(a.length&&a[a.length-1].split(' ').length<3)a[a.length-1]+=' '+x;else a.push(x);return a},[]);
let DIS={id:null,i:0};
const diTok=t=>(String(t).replace(/\s+/g,' ').trim().match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*|[¿?¡!.,;:«»"—()]/gu)||[]);
const diFold=w=>w.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const diPun=w=>/^[¿?¡!.,;:«»"—()]$/.test(w);
/* Alineación de palabras (distancia de edición) y tipo de error */
const diAlign=(ref,hyp)=>{const n=ref.length,m=hyp.length,D=Array.from({length:n+1},()=>new Array(m+1).fill(0));
 for(let i=0;i<=n;i++)D[i][0]=i;for(let j=0;j<=m;j++)D[0][j]=j;
 const cost=(a,b)=>a===b?0:(diFold(a)===diFold(b)?.4:(diPun(a)!==diPun(b)?2:1));
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+cost(ref[i-1],hyp[j-1]));
 const out=[];let i=n,j=m;
 while(i>0||j>0){if(i>0&&j>0&&Math.abs(D[i][j]-(D[i-1][j-1]+cost(ref[i-1],hyp[j-1])))<1e-9){out.push([ref[i-1],hyp[j-1]]);i--;j--}else if(i>0&&Math.abs(D[i][j]-(D[i-1][j]+1))<1e-9){out.push([ref[i-1],null]);i--}else{out.push([null,hyp[j-1]]);j--}}
 return out.reverse()};
const diKind=(r,h)=>{if(r===h)return 'ok';if(r===null)return 'sobra';if(h===null)return diPun(r)?'puntuación':'falta';if(diPun(r)||diPun(h))return 'puntuación';
 if(diFold(r)===diFold(h))return r.toLowerCase()===h.toLowerCase()?'mayúscula':'tilde';return 'letra'};
const DIKN={tilde:'Tilde',mayúscula:'Mayúscula',puntuación:'Puntuación',letra:'Ortografía',falta:'Falta una palabra',sobra:'Sobra una palabra'};
const diCorrect=id=>{const d=DICM[id],inp=$('#ditx'),out=$('#dires');if(!d||!inp||!out)return;
 if(!inp.value.trim()){out.innerHTML='<p class="fb bad">Escribe el dictado antes de corregir.</p>';return}
 const A=diAlign(diTok(d.tx),diTok(inp.value)),cnt={};let ok=0,tot=0;
 const html=A.map(([r,h])=>{const k=diKind(r,h);if(r!==null)tot++;if(k==='ok'){ok++;return '<span class="dok">'+esc(r)+'</span>'}cnt[k]=(cnt[k]||0)+1;
  return '<span class="dbad" data-k="'+k+'" title="'+DIKN[k]+'">'+(h!==null&&r!==null?'<del>'+esc(h)+'</del><ins>'+esc(r)+'</ins>':h===null?'<ins>'+esc(r)+'</ins>':'<del>'+esc(h)+'</del>')+'<span class="sr"> ('+DIKN[k]+')</span></span>'}).join(' ').replace(/ (<span class="d(?:ok|bad)"[^>]*>(?:<(?:del|ins)>)?[.,;:?!»)]<)/g,'$1');
 const pct=tot?Math.round(ok*100/tot):0;
 out.innerHTML='<div class="dscore" style="--p:'+pct+'"><b>'+pct+' %</b><span>'+ok+' de '+tot+' palabras y signos bien escritos</span></div>'
  +(Object.keys(cnt).length?'<p class="dlegend">'+Object.keys(cnt).map(k=>'<span class="dbad" data-k="'+k+'">'+DIKN[k]+': '+cnt[k]+'</span>').join(' ')+'</p>':'<p class="fb good">¡Perfecto! Ni un error.</p>')
  +'<p class="dcmp" aria-label="Corrección">'+html+'</p><p class="mini">Tachado: lo que escribiste. Subrayado en verde: la forma correcta.</p>';
  rgEj('dictado',id,d.t,inp.value,esc(d.tx),!Object.keys(cnt).length,{aciertos:ok,total:tot});
 if(pct>=90&&!S.done['di-'+id]){S.done['di-'+id]=1;addPts(10,'+10 puntos: dictado superado')}};
const diPaper=id=>{const d=DICM[id];return '<article class="paper"><header class="ph"><span class="plogo">'+LOGOSVG+'<b>ELEnautas</b> · Dictados</span><span class="plv">'+d.lv+'</span></header><h2>'+d.t+'</h2><p class="pmeta">'+d.f+'</p><p>Nombre: ______________________________</p><div class="plines"></div><div class="plines"></div><h3>Texto del dictado para docentes</h3><p>'+d.tx+'</p>'+(d.src?'<p class="mini">'+d.src+'</p>':'')+'<h3>Claves</h3><ul>'+d.g.map(x=>'<li><b>'+x[0]+'</b>: '+x[1]+'</li>').join('')+'</ul><footer class="pf">ELEnautas · Dictados</footer></article>'};
const diSayPart=()=>{const d=DICM[DIS.id];if(!d)return;const P=diParts(d.tx),i=Math.min(DIS.i,P.length-1);speak(diSpoken(P[i],S.dipn));const st=$('#dist');if(st)st.textContent='Fragmento '+(i+1)+' de '+P.length};
const renderDictado=()=>{const o=$('#diout');if(!o)return;const id=DICM[S.dic]?S.dic:DIC[0].id,d=DICM[id];if(DIS.id!==id)DIS={id,i:0};
 const dfl=S.dil||d.lv;$('#disel').innerHTML='<div class="lvchips podlvf" role="group" aria-label="Nivel de los dictados">'+['A1','A2','B1','B2','C1','C2','Todos'].map(l=>'<button type="button" data-act="dil" data-l="'+l+'" aria-pressed="'+(l===dfl)+'" style="--c:'+(GL[l]?GL[l].c:'#34385a')+'">'+l+' <small>('+(l==='Todos'?DIC.length:DIC.filter(x=>x.lv===l).length)+')</small></button>').join('')+'</div>'+DIC.filter(x=>dfl==='Todos'||x.lv===dfl).map(x=>'<button type="button" class="podep" data-act="dic" data-d="'+x.id+'" aria-pressed="'+(x.id===id)+'" style="--c:'+GL[x.lv].c+'"><span class="podlvb">'+x.lv+'</span><b>'+x.t+'</b><span>'+x.f+'</span></button>').join('');
 const P=diParts(d.tx);
 o.innerHTML='<article class="card dicard"><h2 class="h3">'+d.t+' <span class="podlvb" style="--c:'+GL[d.lv].c+'">'+d.lv+'</span></h2><p class="mini">Te fijarás en: '+d.f+'.'+(d.src?' Texto: '+d.src:'')+'</p>'
 +'<div class="dimodes"><div><h3 class="h4">1. Escucha el texto entero</h3><div class="row"><button type="button" class="btn" data-act="diall">🔊 Todo el texto</button><button type="button" class="btn ghost" data-act="hush">■ Parar</button>'+apBtns+'</div></div>'
 +'<div><h3 class="h4">2. Escribe por fragmentos</h3><div class="row"><button type="button" class="btn" data-act="dipart">🔊 Fragmento</button><button type="button" class="btn ghost" data-act="dinext">Siguiente ›</button><button type="button" class="btn ghost" data-act="direst">Desde el principio</button></div><p class="mini" id="dist" aria-live="polite">Fragmento '+(DIS.i+1)+' de '+P.length+'</p></div></div>'
 +'<div class="row"><label class="mini dichk"><input type="checkbox" id="dipn"'+(S.dipn?' checked':'')+'> Dictar también los signos de puntuación («coma», «punto», «abre interrogación»)</label><label class="mini">Velocidad <select class="rsel"><option value="0.75">lenta</option><option value="0.9">pausada</option><option value="1">normal</option></select></label></div>'
 +'<label for="ditx" class="h4 dilab">3. Escribe aquí</label><textarea id="ditx" class="ditx" rows="5" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Escribe lo que oyes, con mayúsculas, tildes y signos."></textarea>'
 +'<div class="row"><button type="button" class="btn" data-act="dicor" data-d="'+id+'">Comprobar</button><button type="button" class="btn ghost" data-act="disee">Ver el texto</button><button type="button" class="btn ghost" data-act="dipr" data-d="'+id+'" title="Imprimir o guardar en PDF">🖨️ Imprimir</button></div><div id="dires" aria-live="polite"></div>'
 +'<details class="dikeys"><summary>Claves de ortografía y vocabulario</summary><ul>'+d.g.map(x=>'<li><b>'+x[0]+'</b>: '+x[1]+'</li>').join('')+'</ul></details><p class="ditxt" id="ditxt" hidden>'+d.tx+'</p></article>'+'<section class="card podpg"><h2 class="h3">Programación de la sesión</h2>'+pgHTML('dic-'+id,{t:d.t,lv:d.lv,sub:d.f,min:45,sec:'Dictados',obj:['Escribir al dictado con corrección ortográfica','Reconocer y aplicar las reglas: '+d.f,'Reflexionar sobre los errores propios'],voc:d.g.map(x=>[x[0].replace(/[«»¡!¿?:,;.()]/g,'').trim(),x[1]]).filter(x=>x[0]&&x[0].split(' ').length<4),q:d.q,rul:d.rul||[],rol:{s:'Dictado por parejas: cada persona tiene la mitad del texto y se la dicta a la otra.',a:'Tu mitad: «'+esc(diParts(d.tx).slice(0,Math.ceil(diParts(d.tx).length/2)).join(' '))+'»',b:'Tu mitad: «'+esc(diParts(d.tx).slice(Math.ceil(diParts(d.tx).length/2)).join(' '))+'»',ev:'¿Dictan con claridad y piden repeticiones con cortesía (¿puedes repetir?, ¿cómo se escribe…?)? ¿Corrigen juntos al final?'},ind:d.ta||'',grp:'Dictado en la pared: pegar el texto en el pasillo; por parejas, una persona corre, lee y memoriza una frase, vuelve y la dicta. Gana la pareja que termine antes con menos errores.',tk:['Antes: repasar las claves de ortografía.','Durante: escribir por fragmentos y comprobar.','Después: clasificar los errores (tilde, mayúscula, puntuación, letra) y escribir una regla para cada uno.']},{nox:1,secs:false})+'</section>';try{g17Mount()}catch(err){}
 $$('.rsel').forEach(s=>{const o=[...s.options].map(x=>+x.value);s.value=String(o.reduce((a,b)=>Math.abs(b-RT)<Math.abs(a-RT)?b:a))});
};
const v13di=(a,b)=>{
 if(a==='dil'){S.dil=b.dataset.l;const f=DIC.find(x=>S.dil==='Todos'||x.lv===S.dil);if(f&&S.dil!=='Todos'&&(!DICM[S.dic]||DICM[S.dic].lv!==S.dil))S.dic=f.id;save();DIS={id:S.dic,i:0};renderDictado();return true}
 if(a==='dic'){S.dic=b.dataset.d;save();DIS={id:S.dic,i:0};hush();renderDictado();refo('#disel [data-d="'+S.dic+'"]');return true}
 if(a==='diall'){const d=DICM[DIS.id];if(d)speak(diSpoken(d.tx,S.dipn));return true}
 if(a==='dipart'){diSayPart();return true}
 if(a==='dinext'){const d=DICM[DIS.id];if(!d)return true;DIS.i=Math.min(DIS.i+1,diParts(d.tx).length-1);diSayPart();return true}
 if(a==='direst'){DIS.i=0;diSayPart();return true}
 if(a==='dicor'){diCorrect(b.dataset.d);return true}
 if(a==='disee'){const t=$('#ditxt');if(t){t.hidden=!t.hidden;b.textContent=t.hidden?'Ver el texto':'Ocultar el texto'}return true}
 if(a==='dipr'){PZ={html:diPaper(b.dataset.d)};drawPZ();return true}
 return false};
document.addEventListener('change',ev=>{if(ev.target&&ev.target.id==='dipn'){S.dipn=ev.target.checked;save()}});
