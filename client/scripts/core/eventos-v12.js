/* ELEnautas · Eventos de las secciones de la versión 12 */
/* ===== v12 · Conexiones ===== */
document.addEventListener('toggle',ev=>{const d=ev.target;if(!d.matches||!d.open)return;
 if(d.matches('details.arc')){const b=$('.aubody',d);if(b.dataset.done)return;b.innerHTML=arTaskHTML(ARMM[d.dataset.m],+d.dataset.k);b.dataset.done='1';loadV()}
 else if(d.matches('details.lmu')){const b=$('.aubody',d);if(b.dataset.done)return;b.innerHTML=lmUnit(LMCM[d.dataset.l],d.dataset.v,+d.dataset.i);b.dataset.done='1'}},true);
const arPick=id=>{S.arm=id;save();renderArte();const o=$('#armus');if(o)o.scrollIntoView({block:'start'});const p=$('.arpin[data-arm="'+id+'"]');if(p)p.focus({preventScroll:true})};
document.addEventListener('click',ev=>{const p=ev.target.closest&&ev.target.closest('.arpin');if(p)arPick(p.dataset.arm)});
document.addEventListener('keydown',ev=>{const t=ev.target;
 if((ev.key==='Enter'||ev.key===' ')&&t.matches&&t.matches('.arpin')){ev.preventDefault();arPick(t.dataset.arm);return}
 const z=$('#lgdlg');if(z&&!z.hidden&&ev.key==='Escape'){ev.preventDefault();lgClose();return}
 const av=$('.view[data-view="accesible"]');if(AQ&&av&&!av.hidden&&!(t.matches&&t.matches('input,textarea,select'))){if(['1','2','3'].includes(ev.key)){ev.preventDefault();aqAnswer(+ev.key-1)}else if(ev.key==='r'||ev.key==='R'){ev.preventDefault();aqSay()}else if(ev.key==='n'||ev.key==='N'){ev.preventDefault();AQ.i++;aqSay()}}});
document.addEventListener('focusin',ev=>{if(!S.audm)return;const t=ev.target;if(!t.matches||!t.matches('a,button,input,select,textarea,summary,[tabindex]'))return;const s=(t.getAttribute('aria-label')||t.innerText||t.value||t.placeholder||'').trim().slice(0,180);if(s)speak(s)});
let V12R=0;const v12obs=()=>{cancelAnimationFrame(V12R);V12R=requestAnimationFrame(()=>{if((S.ui||'es')!=='es'||document.documentElement.dataset.ui!=='es')applyI18n();if(S.xpl)xplMark()})};
try{new MutationObserver(v12obs).observe(document.body,{childList:true,subtree:true})}catch(e){}
const v12sync=()=>{const vis=v=>{const x=$('.view[data-view="'+v+'"]');return x&&!x.hidden};
 if(vis('paises')){const o=$('#turis');if(o&&o.dataset.k!==(S.pai||''))renderTuris()}
 if(vis('contrastiva')){const o=$('#cttask');if(o&&o.dataset.k!==((CLM[S.lang]||CL[0]).id+(S.ctl||'A1')))renderCtT()}};
['click','change','keyup'].forEach(e=>document.addEventListener(e,()=>setTimeout(v12sync,40)));
const v12act=(a,b)=>{
 if(a==='ccm'){S.ccm=b.dataset.m;save();renderCcse();refo('#ccmode button[data-m="'+S.ccm+'"]')}
 else if(a==='ccr'){const i=+b.dataset.t;S.ccr=S.ccr||{};S.ccr[i]=(S.ccr[i]||0)+1;save();renderCcse();const d=$$('#ccout details.ccx')[i];if(d){d.open=true;d.scrollIntoView({block:'start'})}}
 else if(a==='cca'){const j=+b.dataset.j,o=+b.dataset.o;CCA=CCA||{};CCA[j]=o;$$('[data-act=cca][data-j="'+j+'"]').forEach(x=>{const on=+x.dataset.o===o;x.classList.toggle('sel',on);x.setAttribute('aria-pressed',on)})}
 else if(a==='ccc')ccCorrect();
 else if(a==='ccn'){S.ccsd=(S.ccsd||1)+1;CCA={};save();renderCcse()}
 else if(a==='ccprint'){PZ={html:ccPaper()};drawPZ()}
 else if(a==='slm'){S.slm=b.dataset.m;save();renderSiele();refo('#slmode button[data-m="'+S.slm+'"]')}
 else if(a==='slest')slEst();
 else if(a==='lgo')lgOpen();
 else if(a==='lgx')lgClose();
 else if(a==='lgok'){const prevL=S.lang,selL=$('#lgl1').value,pa=$('#lgpa').value;S.ui=$('#lgui').value;S.lang=selL;if(pa!==S.pais){S.pais=pa;const G=LECT.find(x=>x.id===pa);if(G){S.lgr=pa;if(selL===prevL&&G.cl&&CLM[G.cl[0]])S.lang=G.cl[0]}}S.xpl=$('#lgxp').checked;save();lgClose();document.documentElement.dataset.ui='';route();applyI18n();toast(t12('Idioma y país')+': '+lgText())}
 else if(a==='ctl'){S.ctl=b.dataset.l;save();renderCtT();refo('#cttask button[data-l="'+S.ctl+'"]')}
 else if(a==='arm')arPick(b.dataset.m);
 else if(a==='lmi'){S.lmi=b.dataset.i;save();renderLmh();const o=$('#lmout');if(o)o.scrollIntoView({block:'start'})}
 else if(a==='lmsay')lmSay(b.dataset.t,b.dataset.l);
 else if(a==='trx')xplGo(b);
 else if(a==='audm'){S.audm=S.audm?0:1;save();renderAcc();speak(S.audm?'Modo audio activado.':'Modo audio desactivado.');refo('[data-act=audm]')}
 else if(a==='aread'){const v=$('.view:not([hidden])');if(v){const h=$('h1',v);const ps=$$('p, li, h2, h3',v).filter(x=>x.offsetParent!==null&&!x.closest('.ex')).slice(0,40).map(x=>x.innerText.trim()).filter(Boolean);speak((h?h.innerText+'. ':'')+ps.join(' ').slice(0,4000))}}
 else if(a==='aql'){S.aql=b.dataset.l;save();AQ=null;renderAcc();refo('[data-act=aql][data-l="'+S.aql+'"]')}
 else if(a==='aqgo'){AQ={items:ACAQ(S.aql||'A1'),i:0,ok:0};aqSay()}
 else if(a==='aqk')aqAnswer(+b.dataset.k);
 else if(a==='aqr')aqSay();
 else if(a==='aqn'){if(AQ){AQ.i++;aqSay()}}
 else return false;
 return true};
