/* ELEnautas · Enganches de la versión 17 */
/* v17 · enganches */
X30R.push({sel:'#tmout',key:()=>'tema-'+(TMM[S.tmid]?S.tmid:TMS[0].id),src:k=>{const t=TMM[k.slice(5)];if(!t)return null;return {t:t.t,lv:t.lv,tags:[t.g],txt:[t.tx,t.tip,t.cal],voc:t.voc.map(v=>[v[0],v[1]]),words:t.voc.map(v=>v[0]),vid:t.vid[0]}}});
const v17act=(a,b)=>v17g(a,b)||v17ig(a,b)||v17tm(a,b)||v17jg(a,b)||v17igg(a,b)||v17efe(a,b)||(a==='mmx'?(mmClose(true),true):false);
const v17leave=()=>{g17StopAll();mmClose()};
const v17view=v=>{if(v==='temas')renderTemas();if(v==='tema')renderTema();if(v==='juegos')renderJuegos();if(v==='infografias')renderIg();if(v==='inicio'){tmHome();ofHome();ofInit()}if(v==='infografia')renderIgOne();if(LEP){const sp=document.getElementById('seo-pre');if(sp)sp.remove()}setTimeout(()=>{mmMark(v);lpApplyMeta()},0)};
