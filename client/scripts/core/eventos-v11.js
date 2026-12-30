/* ELEnautas · Eventos del DELE, el autoaprendizaje, la alfabetización y el buscador */
/* ===== v11 · Conexiones: eventos del DELE, autoaprendizaje, alfabetización y buscador ===== */
document.addEventListener('toggle',ev=>{const d=ev.target;if(!d.matches||!d.open)return;
 if(d.matches('details.auc')&&d.dataset.id){const b=$('.aubody',d);if(b.dataset.done)return;const a=auById(d.dataset.id);if(!a)return;b.innerHTML=auBuild(a);b.dataset.done='1';loadV()}
 else if(d.matches('details.alcard')){const w=$('.alw',d);if(!w.dataset.done){w.dataset.done='1';alDraw(d.dataset.id)}}},true);
let DLWT=null;
document.addEventListener('input',ev=>{const t=ev.target;if(!t||!t.matches)return;
 if(t.matches('textarea[data-dlw]')){const k=t.dataset.dlw,n=dlWc(t.value),c=document.getElementById('wc-'+k);if(c){const mn=+t.dataset.wmin||0,mx=+t.dataset.wmax||0;c.textContent=n+' palabras'+(mx?' (orientativo: '+mn+'-'+mx+')':'');c.className='dlwc mini'+(mx?(n<mn?' lo':n>mx?' hi':' ok'):'')}S.dlw=S.dlw||{};S.dlw[k]=t.value.slice(0,6000);clearTimeout(DLWT);DLWT=setTimeout(save,600)}
 else if(t.matches('input[data-dlf]')){S.dlw=S.dlw||{};S.dlw[t.dataset.dlf]=t.value.slice(0,200);clearTimeout(DLWT);DLWT=setTimeout(save,600)}
 else if(t.id==='srq'){S.sxo={};sxDraw()}});
document.addEventListener('change',ev=>{const t=ev.target;if(!t)return;
 if(t.id==='aul1'){if(t.value){S.lang=t.value}save();renderAuto()}
 else if(t.id==='aupend'){S.au.pend=t.checked;save();auList()}
 else if(t.id==='aukl'){S.au.kl=t.checked;save();auList()}});
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('#srr a, .srquick a');if(!a)return;if(a.dataset.lg){S.lang=a.dataset.lg;save()}sxClose()});
document.addEventListener('keydown',ev=>{const z=$('#srch'),op=z&&!z.hidden,t=ev.target;
 if((ev.ctrlKey||ev.metaKey)&&(ev.key==='k'||ev.key==='K')){ev.preventDefault();op?sxClose():sxOpen();return}
 if(!op&&ev.key==='/'&&!(t.matches&&t.matches('input,textarea,select,[contenteditable]'))){ev.preventDefault();sxOpen();return}
 if(!op)return;
 if(ev.key==='Escape'){ev.preventDefault();sxClose();return}
 if(ev.key==='ArrowDown'&&t.id==='srq'){const f=$('#srr a');if(f){ev.preventDefault();f.focus()}return}
 if((ev.key==='ArrowDown'||ev.key==='ArrowUp')&&t.matches&&t.matches('#srr a')){const L=$$('#srr a'),i=L.indexOf(t);ev.preventDefault();const n=L[i+(ev.key==='ArrowDown'?1:-1)];if(n)n.focus();else if(ev.key==='ArrowUp')$('#srq').focus();return}
 if(ev.key==='Tab'){const F=$$('#srch button, #srch input, #srch a').filter(x=>x.offsetParent!==null);if(!F.length)return;const f0=F[0],f1=F[F.length-1];if(ev.shiftKey&&document.activeElement===f0){ev.preventDefault();f1.focus()}else if(!ev.shiftKey&&document.activeElement===f1){ev.preventDefault();f0.focus()}}});
document.addEventListener('click',ev=>{const z=$('#srch');if(z&&!z.hidden&&ev.target===z)sxClose()});
const v11act=(a,b)=>{
 if(a==='dtgo')dtGo(b.dataset.id);
 else if(a==='dtrs')dtReset(b.dataset.id);
 else if(a==='dlaud'){const id=b.dataset.id;S.dla=S.dla||{};S.dla[id]=(S.dla[id]||0)+1;save();const c=$('#dlac-'+id);if(c)c.textContent='Escuchas: '+S.dla[id]+(S.dla[id]>2?' (en el examen solo se oye dos veces)':'');speak(dlScript(DLS[id].aud))}
 else if(a==='dlq'||a==='alsay')speak(b.dataset.t);
 else if(a==='dlprint'){PZ={html:dlPaper(b.dataset.id)};drawPZ()}
 else if(a==='dlx'){S.der=S.der||{};S.der[b.dataset.id]=(S.der[b.dataset.id]||0)+1;save();renderExamen();const e=$('#dlout .dlp:last-child');if(e)e.scrollIntoView({block:'start'})}
 else if(a==='audone'){const id=b.dataset.id;auMark(id,!auIsDone(id))}
 else if(a==='aulv'){S.au.lv=b.dataset.l;save();auList();const l=$('#aulist');if(l&&b.closest('#auprog'))$('#aulvc').scrollIntoView({block:'start'});refo('#aulvc button[data-l="'+S.au.lv+'"]')}
 else if(a==='auinv'){S.au.inv=b.dataset.i;save();auList();refo('#auinvc button[data-i="'+S.au.inv+'"]')}
 else if(a==='aust'){S.au.start=b.dataset.l;if(GLS.indexOf(S.au.goal)<GLS.indexOf(S.au.start))S.au.goal=S.au.start;S.au.lv=S.au.start;save();renderAuto();refo('#aust button[data-l="'+S.au.start+'"]')}
 else if(a==='augo'){S.au.goal=b.dataset.l;save();renderAuto();refo('#augo button[data-l="'+S.au.goal+'"]')}
 else if(a==='aupt'){AT={};$('#aupto').innerHTML=auTestHTML();$('#aupto').scrollIntoView({block:'start'})}
 else if(a==='aupa'){const j=+b.dataset.j,o=+b.dataset.o;AT=AT||{};AT[j]=o;$$('[data-act=aupa][data-j="'+j+'"]').forEach(x=>{const on=+x.dataset.o===o;x.classList.toggle('sel',on);x.setAttribute('aria-pressed',on)})}
 else if(a==='aupr'){const r=auTestResult();renderAuto();$('#aupto').innerHTML=r;$('#aupto').scrollIntoView({block:'center'})}
 else if(a==='aupx'){$('#aupto').innerHTML='';AT=null}
 else if(a==='alop')alAnswer(b.dataset.id,+b.dataset.o);
 else if(a==='albt')alBuild(b.dataset.id,+b.dataset.x);
 else if(a==='albk'){const s=ALS[b.dataset.id];if(s){s.sel=[];alDraw(b.dataset.id)}}
 else if(a==='alck')alCheck(b.dataset.id);
 else if(a==='alnx'){const t=ALFM[b.dataset.id],s=ALS[t.id];s.i++;if(s.i>=t.it.length){s.i=0;alDone(t)}else alDraw(t.id)}
 else if(a==='alcl'){const c=$('#altr-'+b.dataset.id);if(c)alCanvas(c)}
 else if(a==='alnm'){S.alname=($('#alname').value||'').toUpperCase().slice(0,24);save();alDraw('e1')}
 else if(a==='alfs'){S.alfd={};$$('[data-alf]').forEach(x=>{S.alfd[x.dataset.alf]=x.value.slice(0,80)});save();alDone(ALFM[b.dataset.id])}
 else if(a==='alrs'){ALS[b.dataset.id]={i:0,sel:[],ok:0};alDraw(b.dataset.id)}
 else if(a==='alfe'){S.alfe=b.dataset.e;save();renderAlf();refo('#alfe button[data-e="'+S.alfe+'"]')}
 else if(a==='alw'){S.alw=S.alw===0?1:0;save();renderAlf();refo('#alw')}
 else if(a==='alpr'){PZ={html:alPaper(b.dataset.k)};drawPZ()}
 else if(a==='sr')sxOpen();
 else if(a==='srx')sxClose();
 else if(a==='sxa'){S.sxa=b.dataset.a;save();sxDraw();refo('#srfa button[data-a="'+S.sxa+'"]')}
 else if(a==='sxl'){S.sxl=b.dataset.l;save();sxDraw();refo('#srfl button[data-l="'+S.sxl+'"]')}
 else if(a==='sxs'){$('#srq').value=b.dataset.q;sxDraw();$('#srq').focus()}
 else if(a==='sxm'){S.sxo=S.sxo||{};S.sxo[b.dataset.k]=1;sxDraw()}
 else return false;
 return true};
const nvV11=l=>{const E=DLX.filter(x=>x.lv.split('/').includes(l));const [d,n]=auStat(l);return '<div class="azcards nvv11"><a class="azc" href="#auto-'+l+'-001" style="border-color:'+GL[l].c+'"><h3>Autoaprendizaje '+l+'</h3><p>Cien actividades de los doce inventarios del PCIC para avanzar por tu cuenta, adaptadas a tu lengua. Llevas '+d+' de '+n+'.</p></a>'+E.map(x=>'<a class="azc" href="#dele-'+x.id+'" style="border-color:'+x.c+'"><h3>'+x.n+'</h3><p>Estructura oficial, consejos y simulacro ELEnautas con cronómetro.</p></a>').join('')+'</div>'};
