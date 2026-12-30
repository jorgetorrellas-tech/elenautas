/* ELEnautas · Arranque de la página */
$('#shelf').addEventListener('keydown',ev=>{if(ev.target!==ev.currentTarget)return;if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();ev.currentTarget.scrollBy({left:ev.key==='ArrowRight'?260:-260,behavior:'smooth'})}});
$('#mu').innerHTML=U.map(u=>'<option value="'+u.id+'">'+u.lv+' · '+u.obra+'</option>').join('');
$('#mform').addEventListener('submit',ev=>{
 ev.preventDefault();const t=$('#mt').value.trim();
 if(t.length<10){toast('Escribe al menos una frase.');return}
 const first=!S.mural.length;
 S.mural.push({n:$('#mn').value.trim().slice(0,40),u:$('#mu').value,t:t.slice(0,800),d:new Date().toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})});
 $('#mt').value='';renderMural();if(first)addPts(5,'Publicado en el mural. +5 puntos');else{save();toast('Publicado en el mural')}
});

renderLv();renderFichas();renderMedia();renderTable();applyPrefs();updPts();loadV();
window.addEventListener('hashchange',route);
route();
