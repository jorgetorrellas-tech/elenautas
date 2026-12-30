/* ELEnautas · Ejercicios autocorregibles (elegir, ordenar, escribir) */
const exHTML=(k,e,n,owner)=>{
 const done=!!S.done[k];
 const items0=e.t==='sort'?e.items.map(x=>({q:x.q,o:e.cats,c:x.c,fb:x.fb||''})):(e.items||[]);
 const items=e.t==='choice'?items0.map((it,j)=>{if(!it.o||it.o.length<3)return it;const ord=shuf(it.o.length,hs(k+'#'+j));return Object.assign({},it,{o:ord.map(x=>it.o[x]),c:ord.indexOf(it.c)})}):items0;
 EX[k]={t:e.t,items,hint:e.hint||'',fb:e.fb||'',lines:e.lines||[],ok:new Set(),owner};
 let inner='';
 if(e.t==='order'){
  const ord=shuf(e.lines.length,hs(k));
  ORD[k]=done?e.lines.map((x,i)=>i):[];
  inner='<div class="ordg"><div class="pool" role="group" aria-label="Versos desordenados: tócalos en orden">'+ord.map(i=>'<button type="button" class="ob" data-k="'+k+'" data-i="'+i+'"'+(done?' disabled':'')+'>'+e.lines[i]+'</button>').join('')+'</div><div><p class="mini" style="margin:0 0 6px">Tu versión</p><ol class="ans" id="ans-'+k+'">'+(done?e.lines.map(l=>'<li>'+l+'</li>').join(''):'')+'</ol><div class="row"><button type="button" class="btn" data-act="ord-check" data-k="'+k+'">Comprobar</button><button type="button" class="btn ghost" data-act="ord-reset" data-k="'+k+'">Empezar de nuevo</button></div><p class="fb'+(done?' good':'')+'" aria-live="polite">'+(done?'¡Poema completo!':'')+'</p></div></div>';
 }else if(e.t==='gap'){
  inner=items.map((it,j)=>{const p=it.q.split('___');const id='gi-'+k+'-'+j;return '<div class="gi"><label for="'+id+'">'+p[0]+'<input id="'+id+'" autocomplete="off" autocapitalize="off" spellcheck="false"'+(done?' value="'+esc(it.a[0])+'" disabled class="ok"':'')+'>'+(p[1]||'')+'</label><p class="fb" aria-live="polite">'+(done&&it.fb?it.fb:'')+'</p></div>'}).join('')+(done?'':'<div class="row"><button type="button" class="btn" data-act="chk" data-k="'+k+'">Comprobar</button></div>');
 }else if(e.t==='dict'){
  inner=e.lines.map((l,j)=>{const id='gi-'+k+'-'+j;return '<div class="di"><button type="button" class="btn ghost" data-act="dsay" data-k="'+k+'" data-j="'+j+'" aria-label="Escuchar la frase '+(j+1)+'">Frase '+(j+1)+'</button><input id="'+id+'" aria-label="Escribe la frase '+(j+1)+'" autocomplete="off" autocapitalize="off" spellcheck="false"'+(done?' value="'+esc(l)+'" disabled class="ok"':'')+'><p class="fb" aria-live="polite"></p></div>'}).join('')+(done?'':'<div class="row"><button type="button" class="btn" data-act="chk" data-k="'+k+'">Comprobar</button></div>');
 }else{
  inner=items.map((it,j)=>'<fieldset class="it"><legend>'+it.q+'</legend><div class="opts">'+it.o.map((o,x)=>'<button type="button" class="op'+(done&&x===it.c?' ok':'')+'" data-k="'+k+'" data-j="'+j+'" data-o="'+x+'"'+(done?' disabled':'')+'>'+o+'</button>').join('')+'</div><p class="fb'+(done?' good':'')+'" aria-live="polite">'+(done&&it.fb?it.fb:'')+'</p></fieldset>').join('');
 }
 const type={choice:'Elige',sort:'Clasifica',order:'Ordena',gap:'Escribe',dict:'Dictado'}[e.t];
 const hint=e.hint&&e.t!=='order'&&e.t!=='dict'?'<p class="mini" style="margin-top:0">Pista: '+e.hint+'</p>':(e.t==='dict'?'<p class="mini" style="margin-top:0">Toca cada frase para oírla tantas veces como quieras y escríbela. No importan los signos de puntuación.</p>':'');
 return '<article class="ex'+(done?' done':'')+'" id="ex-'+k+'"><div class="exh"><span>'+(n?'Actividad '+n+' · ':'')+type+'</span><span class="st">'+(done?'Hecha':'+10 puntos')+'</span></div><h3 class="h4" style="font-size:1.2rem">'+e.tit+'</h3>'+hint+inner+'<p class="exfb">'+(done&&e.fb?e.fb:'')+'</p></article>';
};

const progText=u=>{const n=u.ej.filter((x,i)=>S.done[u.id+'-'+i]).length;return 'Actividades: '+n+' de '+u.ej.length+' · '+(S.units[u.id]?'<b>Sello conseguido</b>':'Sello pendiente')};
const uprog=()=>{const p=$('#uprog');if(p&&CUR)p.innerHTML=progText(CUR)};

const complete=k=>{
 const e=EX[k];if(!e||S.done[k])return;
 S.done[k]=1;let n=10,msg='+10 puntos';
 const c=document.getElementById('ex-'+k);
 if(c){c.classList.add('done');$('.st',c).textContent='Hecha';if(e.fb)$('.exfb',c).textContent=e.fb}
 if(e.owner&&e.owner.u){const u=UM[e.owner.u];if(!S.units[u.id]&&u.ej.every((x,i)=>S.done[u.id+'-'+i])){S.units[u.id]=1;n+=20;msg='Sello conseguido: '+u.spine+'. +30 puntos'}}
 if(e.owner&&e.owner.f)S.fic[e.owner.f]=1;
 if(e.owner&&e.owner.c){const f=FM2[e.owner.c];S.films=S.films||{};if(f&&!S.films[f.id]&&f.ej.every((x,i)=>S.done['cine-'+f.id+'-'+i])){S.films[f.id]=1;n+=20;msg='Butaca conseguida: '+f.t+'. +30 puntos'}}
 addPts(n,msg);uprog();
 if(e.owner&&e.owner.au)setTimeout(()=>auChk(e.owner.au),0);
};
const answer=b=>{
 const k=b.dataset.k,j=+b.dataset.j,o=+b.dataset.o,e=EX[k];if(!e)return;
 const it=e.items[j],fs=b.closest('.it'),fb=$('.fb',fs);
 rgEj(RGT[e.t],k+'#'+(j+1),it.q,rgTx(it.o[o]),it.o[it.c],o===it.c);
 if(o===it.c){$$('.op',fs).forEach(x=>{x.disabled=true;if(x===b)x.classList.add('ok')});fb.className='fb good';fb.textContent='¡Bien! '+(it.fb||'');e.ok.add(j);if(e.ok.size===e.items.length)complete(k)}
 else{b.classList.add('no');b.disabled=true;fb.className='fb bad';fb.textContent='Todavía no. '+(e.hint?'Pista: '+e.hint:'Vuelve a leer el texto.')}
};
const check=k=>{
 const e=EX[k];if(!e||S.done[k])return;let all=true;
 const n=e.t==='dict'?e.lines.length:e.items.length;
 for(let j=0;j<n;j++){
  const inp=document.getElementById('gi-'+k+'-'+j);const fb=inp.closest(e.t==='dict'?'.di':'.gi').querySelector('.fb');
  const ans=e.t==='dict'?[e.lines[j]]:e.items[j].a;const v=inp.value;
  if(!v.trim()){all=false;inp.className='no';fb.className='fb bad';fb.textContent='Escribe tu respuesta.';continue}
  rgEj(RGT[e.t],k+'#'+(j+1),e.t==='dict'?'Frase '+(j+1):e.items[j].q,v,ans.join(' / '),ans.some(a=>fold(a)===fold(v)),{una:1});
  if(ans.some(a=>nrm(a)===nrm(v))){inp.className='ok';fb.className='fb good';fb.textContent='¡Bien! '+(e.t==='gap'&&e.items[j].fb?e.items[j].fb:'')}
  else if(ans.some(a=>fold(a)===fold(v))){inp.className='ok';fb.className='fb good';fb.textContent='Casi perfecto: revisa las tildes. Se escribe «'+ans[0]+'».'}
  else{all=false;inp.className='no';fb.className='fb bad';fb.textContent=e.t==='dict'?'Todavía no. Vuelve a escuchar la frase, más despacio si lo necesitas.':'Todavía no. '+(e.hint?'Pista: '+e.hint:'')}
 }
 if(all){const c=$('#ex-'+k);$$('input',c).forEach(x=>{x.disabled=true});const r=$('.row',c);if(r)r.remove();complete(k)}
};
const oren=k=>{$('#ans-'+k).innerHTML=(ORD[k]||[]).map(i=>'<li>'+EX[k].lines[i]+'</li>').join('')};
const opick=b=>{const k=b.dataset.k;(ORD[k]=ORD[k]||[]).push(+b.dataset.i);b.disabled=true;oren(k)};
const ocheck=k=>{
 const e=EX[k],a=ORD[k]||[],fb=$('#ex-'+k+' .ordg .fb');if(!e||S.done[k])return;
 if(a.length<e.lines.length){fb.className='fb bad';fb.textContent='Coloca todos los versos antes de comprobar.';return}
 const bad=a.findIndex((x,i)=>x!==i);
 rgEj('ordenar',k,'Ordena los versos',a.map(i=>rgTx(e.lines[i])).join(' / '),e.lines.join(' / '),bad<0);
 if(bad<0){fb.className='fb good';fb.textContent='¡Poema completo!';complete(k)}
 else{fb.className='fb bad';fb.textContent='El verso '+(bad+1)+' no está en su sitio. Fíjate en la puntuación, la rima y el sentido, y toca «Empezar de nuevo».'}
};
const oreset=k=>{if(S.done[k])return;ORD[k]=[];oren(k);$$('#ex-'+k+' .ob').forEach(x=>{x.disabled=false});const fb=$('#ex-'+k+' .ordg .fb');fb.className='fb';fb.textContent=''};
