/* ELEnautas · Aula virtual: biblioteca, avisos y acciones */
/* ---------- biblioteca ---------- */
const au19Up=amb=>'<div class="au19up"><input type="hidden" id="au19amb" value="'+esc(amb)+'"><label class="btn ghost au19upb">⬆️ Subir archivo<input type="file" id="au19file" accept=".pdf,.png,.jpg,.jpeg,.webp,.gif,.mp3,.m4a,.ogg,.wav,.mp4,.webm,.txt,.docx,.pptx,.xlsx,.odt,.odp,.ods"></label><span class="mini">Hasta '+AU19.st.maxMB+' MB · PDF, imágenes, audio, vídeo corto, texto y documentos de oficina.'+(AU19.st.clase.menores&&!AU19.st.yo.profesor?' El profesor revisa los archivos antes de que los vean los demás.':'')+'</span></div>';
const au19Files=F=>F.length?'<ul class="au19files">'+F.map(f=>'<li><span class="au19fi" aria-hidden="true">'+(AU19IC[f.ext]||'📄')+'</span><span class="au19fn"><b>'+esc(f.nombre)+'</b><span class="mini">'+au19Tam(f.bytes)+' · '+esc(f.deNombre)+' · '+au19Hora(f.fecha)+(f.aprobado?'':' · <b>pendiente de revisión</b>')+'</span></span><span class="au19fo">'+(['pdf','png','jpg','webp','gif','mp3','m4a','ogg','wav','weba','mp4','webm','txt'].includes(f.ext)?'<a class="lnk" target="_blank" rel="noopener" href="/api/aula/'+AU19.cid+'/archivos/'+f.id+'?ver=1">Abrir</a>':'')+'<a class="lnk" href="/api/aula/'+AU19.cid+'/archivos/'+f.id+'" download>Descargar</a>'+(AU19.st.yo.profesor&&!f.aprobado?'<button type="button" class="lnk" data-act="au19fap" data-f="'+f.id+'">Aprobar</button>':'')+(AU19.st.yo.profesor||f.de===AU19.st.yo.id?'<button type="button" class="lnk" data-act="au19fdel" data-f="'+f.id+'">Borrar</button>':'')+'</span></li>').join('')+'</ul>':'<p class="mini">Todavía no hay archivos.</p>';
const au19Biblio=()=>{const st=AU19.st,P=st.yo.profesor,am=[['clase','Toda la clase']].concat(st.equipos.map(e=>['eq:'+e.id,'Equipo '+e.nombre]),st.salas.map(s=>['sala:'+s.id,'Sala '+s.nombre])),fa=AU19.bamb||'todo';
 const F=st.archivos.filter(f=>fa==='todo'||f.ambito===fa);
 return '<section class="card"><h3 class="h4">Biblioteca de clase</h3><p class="mini">Los archivos se guardan en el servidor de ELEnautas y solo los ven las personas de la clase (o del equipo o la sala donde se suben). Uso: '+st.usoMB+' MB de '+st.limiteMB+' MB.</p>'
 +'<div class="row"><label class="au19cl"><span>Subir a</span><select id="au19ambsel">'+am.map(a=>'<option value="'+a[0]+'">'+esc(a[1])+'</option>').join('')+'</select></label>'+au19Up('clase').replace('<input type="hidden" id="au19amb" value="clase">','')+'</div>'
 +'<div class="dchips" role="group" aria-label="Filtrar archivos"><button type="button" data-act="au19bamb" data-a="todo" aria-pressed="'+(fa==='todo')+'">Todos ('+st.archivos.length+')</button>'+am.map(a=>'<button type="button" data-act="au19bamb" data-a="'+a[0]+'" aria-pressed="'+(fa===a[0])+'">'+esc(a[1])+' ('+st.archivos.filter(f=>f.ambito===a[0]).length+')</button>').join('')+'</div>'
 +au19Files(F)+'</section>'};
const au19Upload=(file,amb)=>{const sel=$('#au19ambsel');if(sel&&!$('#au19amb'))amb=sel.value;if(file.size>AU19.st.maxMB*1048576){au19Msg('El archivo supera los '+AU19.st.maxMB+' MB.',1);return}au19Msg('Subiendo «'+file.name+'»…');
 fetch('/api/aula/'+AU19.cid+'/archivos?ambito='+encodeURIComponent(amb),{method:'POST',credentials:'same-origin',headers:{'Content-Type':file.type||'application/octet-stream','X-Nombre':encodeURIComponent(file.name)},body:file}).then(r=>r.json().then(j=>{if(!r.ok)throw new Error(j.error||'No se ha podido subir.');return j})).then(()=>{au19Msg('Archivo subido.');return au19Load(true)}).catch(e=>au19Msg(e.message,1))};
/* ---------- avisos (profesor) ---------- */
const au19Avisos=()=>{const st=AU19.st,S2=st.miembros.filter(m=>m.silenciado);
 return '<section class="card"><h3 class="h4">Avisos del alumnado</h3>'+(st.avisos.length?'<ul class="au19av">'+st.avisos.slice().reverse().map(v=>'<li><p><b>'+esc(v.porNombre)+'</b> avisa de un mensaje de <b>'+esc(v.autorNombre)+'</b> · <time>'+au19Hora(v.fecha)+'</time></p><blockquote>'+esc(v.texto)+'</blockquote>'+(v.motivo?'<p class="mini">Motivo: '+esc(v.motivo)+'</p>':'')+'<div class="row"><button type="button" class="btn ghost" data-act="au19ocu" data-id="'+v.msg+'" data-canal="'+v.canal+'" data-v="ocultar">Ocultar el mensaje</button><button type="button" class="btn ghost" data-act="au19sil" data-a="'+v.autor+'" data-v="silenciar">Pausar los mensajes de '+esc(v.autorNombre)+'</button><button type="button" class="btn" data-act="au19res" data-v="'+v.id+'">Resuelto</button></div></li>').join('')+'</ul>':'<p class="mini">No hay avisos pendientes.</p>')+'</section>'
 +'<section class="card"><h3 class="h4">Mensajes pausados</h3>'+(S2.length?'<ul>'+S2.map(m=>'<li>'+esc(m.nombre)+' <button type="button" class="lnk" data-act="au19sil" data-a="'+m.id+'" data-v="permitir">Permitir de nuevo</button></li>').join('')+'</ul>':'<p class="mini">Nadie tiene los mensajes pausados. Un alumno pausado puede seguir escribiéndote en privado.</p>')+'</section>'
 +'<section class="card"><h3 class="h4">Registro</h3><p class="mini">Descarga todos los mensajes de la clase (también los ocultos) en una hoja de cálculo. Guárdala solo el tiempo necesario.</p><p><a class="btn ghost" href="/api/aula/'+AU19.cid+'/registro" download>⬇️ Descargar el registro (CSV)</a></p></section>'};
/* ---------- acciones ---------- */
const au19Do=(p,d,msg)=>{au19Api(p,d).then(j=>{if(j&&j.clase&&j.canales)AU19.st=j;au19Msg(msg||'');renderAula19()}).catch(e=>au19Msg(e.message,1))};
const v19aula=(a,b)=>{if(!a.startsWith('au19'))return false;const st=AU19.st;
 if(a==='au19tab'){AU19.tab=b.dataset.t;AU19.err=AU19.ok='';if(AU19.tab==='tareas')TV27.tareas=null;if(AU19.tab==='tablero')TV27.tab=null;renderAula19();return true}
 if(a==='au19can'){AU19.canal=b.dataset.c;if(b.dataset.go)AU19.tab='chat';renderAula19();const t=$('#au19tx');if(t)t.focus();return true}
 if(a==='au19avisa'){const r=window.prompt?prompt('¿Por qué avisas a tu docente? (opcional)'):'';if(r===null)return true;const motivo=r||'';au19Api('avisar',{canal:$('#au19list').dataset.c,id:b.dataset.id,motivo}).then(()=>au19Msg('Gracias. Tu docente ha recibido el aviso.')).catch(e=>au19Msg(e.message,1));return true}
 if(a==='au19ocu'){const canal=b.dataset.canal||$('#au19list').dataset.c;au19Api('moderar',{accion:b.dataset.v,canal,id:b.dataset.id}).then(j=>{AU19.st=j;return au19Fetch(canal,1)}).then(()=>{au19Msg(b.dataset.v==='ocultar'?'Mensaje ocultado para el alumnado.':'Mensaje visible de nuevo.');if(AU19.tab==='avisos')renderAula19()}).catch(e=>au19Msg(e.message,1));return true}
 if(a==='au19sil'){au19Do('moderar',{accion:b.dataset.v,alumno:b.dataset.a},b.dataset.v==='silenciar'?'Mensajes pausados en los canales comunes.':'Mensajes permitidos de nuevo.');return true}
 if(a==='au19res'){au19Do('moderar',{accion:'resolver',aviso:b.dataset.v});return true}
 if(a==='au19eqazar'){au19Do('equipos',{accion:'azar',tam:+($('#au19tam')||{value:4}).value},'Equipos hechos al azar.');return true}
 if(a==='au19eqnuevo'){au19Do('equipos',{accion:'crear'});return true}
 if(a==='au19eqren'){const e=st.equipos.find(x=>x.id===b.dataset.e),n=prompt('Nombre del equipo',e?e.nombre:'');if(n)au19Do('equipos',{accion:'renombrar',equipo:b.dataset.e,nombre:n});return true}
 if(a==='au19eqdel'){if(confirmar('¿Borrar este equipo? Sus miembros quedan sin equipo.'))au19Do('equipos',{accion:'borrar',equipo:b.dataset.e});return true}
 if(a==='au19eqtarea'){AU19.tareaEq=b.dataset.e;renderAula19();const f=$('.au19tform input');if(f)f.focus();return true}
 if(a==='au19tareas'){AC.tab='tareas';AC.tareas=null;TV27.tareas=null;return false}
 if(a==='au19sa'){const acc=b.dataset.a;if(acc==='borrar'&&!confirmar('¿Borrar esta sala, con su pizarra?'))return true;au19Do('salas',{accion:acc,sala:b.dataset.s,valor:b.dataset.v==='1',nombre:''},{abrir:'Sala abierta.',cerrar:'Sala cerrada.','abrir-todas':'Salas abiertas. Cada estudiante ve la suya.','cerrar-todas':'Salas cerradas: todos vuelven a la clase.','desde-equipos':'Una sala por equipo, con sus miembros. Ábrelas cuando quieras.'}[acc]||'');return true}
 if(a==='au19saren'){const s=st.salas.find(x=>x.id===b.dataset.s),n=prompt('Nombre de la sala',s?s.nombre:'');if(n)au19Do('salas',{accion:'renombrar',sala:b.dataset.s,nombre:n});return true}
 if(a==='au19vauth'){au19Do('salas',{accion:'autorizar-video',valor:b.dataset.v==='1',confirmo:!!($('#au19vconf')&&$('#au19vconf').checked)});return true}
 if(a==='au19entrar'){AU19.sala=b.dataset.s;AU19.err=AU19.ok='';renderAula19();window.scrollTo({top:($('#au19out')||document.body).offsetTop-60});return true}
 if(a==='au19salir'){au19Leave();AU19.sala='';renderAula19();return true}
 if(a==='au19pc'){AU19.ptool.c=b.dataset.c;$$('[data-act="au19pc"]').forEach(x=>x.setAttribute('aria-pressed',x===b));return true}
 if(a==='au19pw'){AU19.ptool.w=+b.dataset.w;$$('[data-act="au19pw"]').forEach(x=>x.setAttribute('aria-pressed',x===b));return true}
 if(a==='au19pundo'){au19Api('pizarra/'+AU19.sala,{accion:'deshacer'}).then(()=>au19PizFetch(true));return true}
 if(a==='au19pclear'){if(confirmar('¿Borrar la pizarra para todos?'))au19Api('pizarra/'+AU19.sala,{accion:'borrar'}).then(()=>au19PizFetch(true)).catch(e=>au19Msg(e.message,1));return true}
 if(a==='au19ppng'){const cv=$('#au19cv');if(cv)cv.toBlob(bl=>dlBlob('pizarra-'+lpSlug((st.salas.find(x=>x.id===AU19.sala)||{}).nombre||'sala')+'.png',bl));return true}
 if(a==='au19llamar'){au19Call();return true}
 if(a==='au19colgar'){au19Leave();return true}
 if(a==='au19mic'){const c=AU19.call;if(c){c.mic=!c.mic;c.local.getAudioTracks().forEach(t=>t.enabled=c.mic);au19CallDraw()}return true}
 if(a==='au19cam'){const c=AU19.call;if(c){c.cam=!c.cam;c.local.getVideoTracks().forEach(t=>t.enabled=c.cam);au19CallDraw()}return true}
 if(a==='au19fap'){au19Do('archivos/'+b.dataset.f+'/aprobar',{},'Archivo aprobado: ya lo ven los demás.');return true}
 if(a==='au19fdel'){if(confirmar('¿Borrar este archivo?'))au19Do('archivos/'+b.dataset.f+'/borrar',{},'Archivo borrado.');return true}
 if(a==='au19bamb'){AU19.bamb=b.dataset.a;renderAula19();return true}
 return false};
const confirmar=t=>{try{return window.confirm(t)}catch(e){return true}};
