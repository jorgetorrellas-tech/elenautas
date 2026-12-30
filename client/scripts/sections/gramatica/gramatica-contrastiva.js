/* ELEnautas · Gramática contrastiva: tarjetas y vista */
/* ===== Gramática contrastiva ===== */
const CTN=CL.reduce((n,l)=>n+Object.keys(CLT[l.id]||{}).length,0),CLN=CL.reduce((n,l)=>n+GLS.reduce((m,k)=>m+((l.lv||{})[k]||[]).length,0),0);
const ctCard=(t,L,cmp)=>{const c=(CLT[L.id]||{})[t.id];if(!c)return'';return '<article class="clc ctc" style="--c:'+GL[t.lv].c+';--dc:'+DOMC[t.d]+'">'
 +'<p class="gtags"><span class="lvb">'+t.lv+'</span>'+(cmp?'<span class="dtag" lang="'+L.lang+'"'+(RTL.includes(L.id)?' dir="rtl"':'')+'>'+L.nat+'</span>':'')+'</p>'
 +'<h3>'+(cmp?L.n:t.t)+'</h3>'+(cmp?'':'<p class="ces"><b>En español.</b> '+t.es+'</p>')
 +'<p><b>'+(cmp?'Qué cambia':'Desde el '+L.n.toLowerCase())+'.</b> '+iso(c[0])+'</p><p class="cex">'+iso(c[1])+'</p>'
 +(cmp?'':'<button type="button" class="lnk" data-act="ctc" data-t="'+t.id+'">Compara este tema con las demás lenguas</button>')+'</article>'};
const renderCL=()=>{
 const L=CLM[S.lang]||CL[0],lv=S.cl||'Todos',lvs=lv==='Todos'?GLS:[lv],md=S.cm||'temas',dm=S.cdm||'Todos';
 $('#langs-c').innerHTML=langBtns(L.id,'lg');
 $('#clv').innerHTML=lvChips(lv,'cl',true);
 $('#cmode').innerHTML=[['temas','Mapa por temas',CT.length+' temas'],['niveles','Ruta por niveles',CLN/CL.length|0],['comparar','Un tema, todas las lenguas','comparativa']].map(m=>'<button type="button" data-act="cm" data-m="'+m[0]+'" aria-pressed="'+(md===m[0]?'true':'false')+'"><b>'+m[1]+'</b><span>'+(m[0]==='niveles'?'contrastes del '+L.n.toLowerCase():m[2])+'</span></button>').join('');
 $('#cdom').innerHTML=domChips(dm,'cd',Object.keys(CTD));
 $('#clvrow').hidden=md==='comparar';$('#cdomrow').hidden=md==='niveles';
 $('#cltot').textContent=CTN+' contrastes en el mapa por temas y '+CLN+' en las rutas por niveles: '+(CTN+CLN)+' puntos de contraste en total.';
 let out=cl20Intro(L)+'<div class="prof"><div class="card fam"><h3>El '+L.n.toLowerCase()+' y el español</h3><p>'+iso(L.fam)+'</p><p class="mini" style="margin-top:10px"><a href="#pronunciacion">Trucos de pronunciación para hablantes de '+L.n.toLowerCase()+'</a></p></div><div class="card good"><h3>Lo que te ayuda</h3><p>'+iso(L.ayuda)+'</p></div><div class="card hard"><h3>Lo que te costará</h3><p>'+iso(L.cuesta)+'</p></div></div>';
 if(md==='niveles'){
  const nv=lvs.map(l=>{const b=L.lv?(L.lv[l]||[]).map(p=>'<article class="clc" style="--c:'+GL[l].c+'"><h3>'+iso(p[0])+'</h3><p>'+iso(p[1])+'</p><p class="cex">'+iso(p[2])+'</p></article>').join(''):CT.filter(t=>t.lv===l&&(CLT[L.id]||{})[t.id]).map(t=>ctCard(t,L,false)).join('');return b?'<div class="lvhd"><span class="lvb" style="--c:'+GL[l].c+'">'+l+'</span><h2 class="h3">'+GL[l].n+'</h2></div><div class="clgrid">'+b+'</div>':''}).join('');
  out+=(L.lv?'':'<p class="clnote">Para hablantes de '+L.n.toLowerCase()+', la ruta ordena por niveles los diez temas clave del mapa.</p>')+(nv||'<p class="empty">No hay contrastes para este nivel. Prueba con todos los niveles.</p>');
 }else if(md==='comparar'){
  const ts=CT.filter(t=>dm==='Todos'||t.d===dm),t=CTM[S.ct]&&ts.includes(CTM[S.ct])?CTM[S.ct]:ts[0];
  out+='<div class="card ctpick"><label for="ctsel"><b>Elige un tema</b></label><select id="ctsel">'+Object.keys(CTD).filter(k=>dm==='Todos'||k===dm).map(k=>'<optgroup label="'+CTD[k]+'">'+CT.filter(x=>x.d===k).map(x=>'<option value="'+x.id+'"'+(x===t?' selected':'')+'>'+x.lv+' · '+x.t+'</option>').join('')+'</optgroup>').join('')+'</select>'
   +'<h2 class="h3" style="margin:14px 0 6px">'+t.t+' <span class="lvb" style="--c:'+GL[t.lv].c+'">'+t.lv+'</span></h2><p class="ces" style="margin:0"><b>En español.</b> '+t.es+'</p></div>'
   +'<div class="clgrid">'+[L].concat(CL.filter(x=>x!==L)).map(x=>ctCard(t,x,true)).join('')+'</div>';
 }else{
  const ts=CT.filter(t=>lvs.includes(t.lv)&&(dm==='Todos'||t.d===dm)&&(CLT[L.id]||{})[t.id]);const nt=Object.keys(CLT[L.id]||{}).length;if(nt<CT.length)out+='<p class="clnote">El mapa del '+L.n.toLowerCase()+' reúne los '+nt+' temas que más cuestan a sus hablantes. En la comparativa puedes ver cualquier tema en las otras lenguas.</p>';
  out+=ts.length?Object.keys(CTD).map(k=>{const g=ts.filter(t=>t.d===k);return g.length?'<div class="lvhd"><span class="dico" style="--dc:'+DOMC[k]+'" aria-hidden="true">'+DOMI[k]+'</span><h2 class="h3">'+CTD[k]+'</h2><span class="mini">'+g.length+(g.length===1?' tema':' temas')+'</span></div><div class="clgrid">'+g.map(t=>ctCard(t,L,false)).join('')+'</div>':''}).join(''):'<p class="empty">No hay temas con este filtro. Prueba con otro nivel o con todos los ámbitos.</p>';
 }
 $('#clout').innerHTML=out;
};

const wordsHTML=ws=>'<div class="words">'+ws.map(w=>'<button type="button" data-act="sayw" data-w="'+esc(w)+'" aria-label="Escuchar: '+esc(w)+'">'+w+'</button>').join('')+'</div>';
