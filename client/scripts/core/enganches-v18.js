/* ELEnautas · Enganches de la versión 18 */
/* v18 · enganches */
/* datos del titular (variables TITULAR, TITULAR_NIF...): sustituyen el texto por omisión; [data-lgsi] solo se ve si el dato existe; solo se resalta como pendiente lo que sigue entre corchetes */
const lgFill=()=>{const L=(window.ELENODE&&window.ELENODE.legal)||{};$$('[data-lg]').forEach(e=>{const k=e.dataset.lg;if(L[k]){e.textContent=L[k];if(e.tagName==='A'&&k==='correo')e.href='mailto:'+L[k];e.classList.remove('lgpend')}else e.classList.toggle('lgpend',/^\[/.test(e.textContent.trim()))});$$('[data-lgsi]').forEach(e=>{e.hidden=!L[e.dataset.lgsi]})};
window.addEventListener('lenode',lgFill);
const v18act=(a,b)=>v18ac(a,b)||pg18act(a,b)||v18m(a,b)||v18ar(a,b)||v18elh(a,b)||v18lcx(a,b)||v18ef(a,b)||(typeof v18x==='function'&&v18x(a,b))||v19act(a,b)||(typeof v20act==='function'&&v20act(a,b))||(typeof v21act==='function'&&v21act(a,b));
const v18leave=()=>{acFlush();vzStop();try{au19Stop()}catch(e){}};
const v18view=v=>{if(v==='cuenta'){AC.msg='';renderCuenta()}if(v==='aula-virtual')renderAula19();if(v==='misiones')renderM18();if(v==='filipinas')secRender('filipinas');if(v==='eeuu-hispano')secRender('eeuu');if(v==='herencia')renderELH();if(v==='lenguas-contacto')renderLCX();try{v20view(v)}catch(e){console.error(e)}try{v21view(v)}catch(e){console.error(e)}if(v==='privacidad'||v==='aviso-legal')lgFill();if(typeof v18xview==='function')v18xview(v);try{window.dispatchEvent(new CustomEvent('leroute',{detail:v}))}catch(e){}if(v!=='cuenta'){const h=lpCur();if(h&&h!=='cuenta')AC.last=LEP?lpPath(h):'#'+h}};
