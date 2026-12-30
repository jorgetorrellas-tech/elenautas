/* ELEnautas · Enganches de la versión 20 */
/* ---------- Acciones de v20 ---------- */
const v20act=(a,b)=>(a==='reto-sh'?(shOpen((($('#retoTxt')||{}).textContent||'').replace(/ #ELEnautas$/,''),''),true):false)||v20on(a,b)||v20fun(a,b)||(typeof v20sh==='function'&&v20sh(a,b))||(typeof v20ap==='function'&&v20ap(a,b));
const v20view=v=>{if(v==='clases-online')renderOn20('on');if(v==='conversacion')renderOn20('cv');if(v==='gramatica-funcional')renderGF20();if(v==='formacion')renderAcad20();try{grp20View(v)}catch(e){}};
const igBlob=id=>{const o=IGALL()[id];return o?igPNG(igSVG(o)).catch(()=>null):Promise.resolve(null)};
if(typeof LCXM!=='undefined')LCX.forEach(l=>{if(!LCXM[l[0]])LCXM[l[0]]=l});
IGC=null;
