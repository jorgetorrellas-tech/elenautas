/* ELEnautas · Tablón de clases */
/* ===== Tablón de clases: anuncios de docentes que ofrecen clases y de estudiantes que las buscan, con revisión previa ===== */
const TBTIPO=['Clases individuales','Clases en grupo','Curso intensivo','Preparación DELE o SIELE','Español profesional (EFE)','Conversación','Taller o seminario','Clases para niños'];
const TBMOD=['En línea','Presencial','Mixta'];
const TBDIAS=90;
const TBCL={profe:['Docentes que ofrecen clases','🧑‍🏫 Busca estudiantes'],alumno:['Estudiantes que buscan clases','🎒 Busca clases']};
let TB={mode:'',db:null,user:null,uid:null,admin:false,canw:null,ads:[],pend:[],mine:null,loaded:false,err:'',sent:false,un:[],t:0};
const tbEmail=s=>/^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[a-z]{2,24}$/i.test(s);
const tbContact=c=>{c=String(c||'').trim();if(/^https:\/\/[^\s<>"']+$/i.test(c))return '<a href="'+esc(c)+'" target="_blank" rel="noopener nofollow">'+esc(c.replace(/^https:\/\//,'').slice(0,60))+'</a>';if(tbEmail(c))return '<a href="mailto:'+esc(c)+'">'+esc(c)+'</a>';return esc(c)};
const tbDate=t=>{const d=new Date(+t||0);return isNaN(d)||!+t?'':pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()};
const tbClean=x=>{const s=(v,n)=>String(v==null?'':v).replace(/[\u0000-\u001f]/g,' ').trim().slice(0,n);return {clase:x.clase==='alumno'?'alumno':'profe',nombre:s(x.nombre,80),perfil:s(x.perfil,600),tipo:TBTIPO.includes(x.tipo)?x.tipo:TBTIPO[0],modalidad:TBMOD.includes(x.modalidad)?x.modalidad:TBMOD[0],lugar:s(x.lugar,90),niveles:(Array.isArray(x.niveles)?x.niveles:[]).filter(l=>GLS.includes(l)),idiomas:s(x.idiomas,90),precio:s(x.precio,60),contacto:s(x.contacto,140)}};
const tbCard=(a,adm)=>{const x=tbClean(a),old=a.pub&&Date.now()-a.pub>TBDIAS*864e5,al=x.clase==='alumno';return '<article class="tbc card tbc-'+x.clase+(old?' tbold':'')+'"><header><p class="tbkind">'+TBCL[x.clase][1]+'</p><h3 class="h4">'+esc(x.nombre)+'</h3><p class="mini">'+esc(x.tipo)+' · '+esc(x.modalidad)+(x.lugar?' · '+esc(x.lugar):'')+'</p></header>'
 +'<p class="tblvs">'+x.niveles.map(l=>'<span class="lvb" style="--c:'+GL[l].c+'">'+l+'</span>').join('')+'</p><p>'+esc(x.perfil)+'</p>'
 +'<dl class="tbdl">'+(x.idiomas?'<div><dt>'+(al?'Lenguas que habla':'Idiomas')+'</dt><dd>'+esc(x.idiomas)+'</dd></div>':'')+(x.precio?'<div><dt>'+(al?'Presupuesto':'Precio')+'</dt><dd>'+esc(x.precio)+'</dd></div>':'')+'<div><dt>Contacto</dt><dd>'+tbContact(x.contacto)+'</dd></div></dl>'
 +(a.pub?'<p class="mini">Publicado el '+tbDate(a.pub)+(old?' · caducado':'')+'</p>':'')
 +(adm==='pub'?'<div class="row"><button type="button" class="btn ghost" data-act="tbdel" data-id="'+esc(a.id)+'">Retirar el anuncio</button></div>':'')
 +(adm==='pend'?'<p class="mini">Enviado el '+tbDate(a.env)+'</p><div class="row"><button type="button" class="btn" data-act="tbok" data-id="'+esc(a.id)+'">Aprobar y publicar</button><button type="button" class="btn ghost" data-act="tbno" data-id="'+esc(a.id)+'">Rechazar</button></div>':'')+'</article>'};
const tbForm=()=>{const al=S.tbf==='alumno';return '<form id="tbform" class="tbform card" novalidate><h2 class="h3">Publica tu anuncio</h2><p class="mini">Los anuncios se publican después de que el equipo de ELEnautas los revise y se mantienen '+TBDIAS+' días.</p>'
 +'<div class="actabs" role="group" aria-label="Qué tipo de anuncio quieres publicar"><button type="button" data-act="tbf" data-f="profe" aria-pressed="'+!al+'">🧑‍🏫 Doy clases y busco estudiantes</button><button type="button" data-act="tbf" data-f="alumno" aria-pressed="'+al+'">🎒 Busco clases de español</button></div><input type="hidden" name="clase" value="'+(al?'alumno':'profe')+'">'
 +'<div class="tbgrid"><label>'+(al?'Tu nombre o alias *':'Nombre o centro *')+'<input name="nombre" maxlength="80" required autocomplete="'+(al?'nickname':'name')+'"></label><label>'+(al?'Qué tipo de clase buscas':'Tipo de clase')+'<select name="tipo">'+TBTIPO.map(t=>'<option>'+t+'</option>').join('')+'</select></label>'
 +'<label>Modalidad<select name="modalidad">'+TBMOD.map(t=>'<option>'+t+'</option>').join('')+'</select></label><label>Ciudad y país<input name="lugar" maxlength="90" placeholder="'+(al?'Si buscas clases presenciales':'Si das clases presenciales')+'"></label></div>'
 +'<label>'+(al?'Qué necesitas y para qué *':'Formación y experiencia *')+'<textarea name="perfil" maxlength="600" rows="4" required placeholder="'+(al?'Quiero preparar el DELE B2 en tres meses; puedo los martes y jueves por la tarde…':'Máster en ELE, diez años de experiencia, examinadora DELE…')+'"></textarea></label>'
 +'<fieldset class="tbniv"><legend>'+(al?'Tu nivel o el que quieres alcanzar *':'Niveles *')+'</legend>'+GLS.map(l=>'<label><input type="checkbox" name="niv" value="'+l+'"> '+l+'</label>').join('')+'</fieldset>'
 +'<div class="tbgrid"><label>'+(al?'Lenguas que hablas':'Otros idiomas de apoyo')+'<input name="idiomas" maxlength="90" placeholder="inglés, francés…"></label><label>'+(al?'Presupuesto orientativo':'Precio orientativo')+'<input name="precio" maxlength="60" placeholder="'+(al?'hasta 20 € la hora':'25 € la hora')+'"></label>'
 +'<label class="tbwide">Contacto * (correo o enlace https)<input name="contacto" maxlength="140" required placeholder="nombre@correo.com"></label></div>'
 +'<label class="tbhp" aria-hidden="true">No rellenes este campo<input name="web" tabindex="-1" autocomplete="off"></label>'
 +(al?'<label class="tbok"><input type="checkbox" name="mayor" required> Soy mayor de edad, o publico este anuncio como madre, padre o tutor de un menor. Los menores no deben publicar sus datos de contacto.</label>':'')
 +'<label class="tbok"><input type="checkbox" name="ok" required> Acepto que estos datos se publiquen en ELEnautas después de la revisión y sé que puedo pedir su retirada en cualquier momento.</label>'
 +'<div class="row"><button type="submit" class="btn">Enviar para revisión</button></div><p class="mini" id="tbfst" aria-live="polite"></p></form>'};
const tbList=()=>{const q=fold(($('#tbq')||{}).value||''),m=S.tbm||'Todas',l=S.tbl||'Todos',c=S.tbc||'todos',now=Date.now();
 const L=TB.ads.filter(a=>!(a.pub&&now-a.pub>TBDIAS*864e5)).filter(a=>(c==='todos'||(a.clase==='alumno'?'alumno':'profe')===c)&&(m==='Todas'||a.modalidad===m)&&(l==='Todos'||(a.niveles||[]).includes(l))&&(!q||fold([a.nombre,a.perfil,a.lugar,a.tipo,a.idiomas].join(' ')).includes(q))).sort((a,b)=>(b.pub||0)-(a.pub||0));
 return L};
const tbRender=()=>{const o=$('#tbout');if(!o)return;const m=S.tbm||'Todas',l=S.tbl||'Todos';
 const c=S.tbc||'todos',ck=$('#tbcl');if(ck)ck.innerHTML=[['todos','Todos los anuncios'],['profe',TBCL.profe[0]],['alumno',TBCL.alumno[0]]].map(x=>'<button type="button" data-act="tbc" data-c="'+x[0]+'" aria-pressed="'+(x[0]===c)+'" style="--c:#7a2f8f">'+x[1]+'</button>').join('');
 $('#tbmod').innerHTML=['Todas'].concat(TBMOD).map(x=>'<button type="button" data-act="tbm" data-m="'+x+'" aria-pressed="'+(x===m)+'" style="--c:#0f6e70">'+x+'</button>').join('');
 $('#tblv').innerHTML=['Todos'].concat(GLS).map(x=>'<button type="button" data-act="tbl" data-l="'+x+'" aria-pressed="'+(x===l)+'" style="--c:'+(GL[x]?GL[x].c:'#34385a')+'">'+x+'</button>').join('');
 const L=tbList();let h='';
 if(!TB.mode)h='<p class="empty">Cargando el tablón…</p>';
 else if(TB.err)h='<p class="empty">'+esc(TB.err)+'</p>';
 else if(!TB.loaded&&TB.mode!=='none')h='<p class="empty">Cargando los anuncios…</p>';
 else h=L.length?'<p class="mini">'+L.length+(L.length===1?' anuncio':' anuncios')+'</p><div class="tbcards">'+L.map(a=>tbCard(a,TB.admin&&TB.mode==='db'?'pub':'')).join('')+'</div>':'<p class="empty">'+(TB.ads.length?'Ningún anuncio coincide con los filtros.':'Todavía no hay anuncios publicados. ¡Sé la primera persona en anunciar tus clases o en buscar clases!')+'</p>';
 o.innerHTML=h;
 const f=$('#tbfw');if(f&&!f.dataset.m){f.dataset.m=TB.mode||'x'}
 if(f){if(TB.mode==='none')f.innerHTML='<p class="card tbnote"><b>Esta copia de ELEnautas no tiene servidor.</b> Puedes consultar el tablón, pero no enviar anuncios desde aquí. Usa la web de ELEnautas, que guarda los anuncios y los revisa antes de publicarlos.</p>';
  else if(TB.mode==='db'&&TB.canw===false&&!TB.admin)f.innerHTML='<p class="card tbnote"><b>Para enviar un anuncio necesitas permiso de colaboración en esta página.</b> Pídeselo a quien gestiona la página o escríbenos desde <a href="#contacto">Contacto</a> con los datos del anuncio.</p>';
  else if(TB.mode&&!$('#tbform',f)){f.innerHTML=tbForm()}
  const st=$('#tbmine');if(st)st.innerHTML=TB.mine?'<p class="card tbnote"><b>Tu anuncio está pendiente de revisión.</b> «'+esc(TB.mine.nombre||'')+'», enviado el '+tbDate(TB.mine.env)+'. Si envías el formulario otra vez, lo sustituyes. <button type="button" class="lnk" data-act="tbwd">Retirar mi solicitud</button></p>':(TB.sent?'<p class="card tbnote"><b>¡Recibido!</b> Tu anuncio se publicará cuando el equipo lo revise.</p>':'')}
 const ad=$('#tbadm');if(ad)ad.innerHTML=TB.admin&&TB.mode==='db'?'<section class="tbadm card"><h2 class="h3">Moderación · '+TB.pend.length+(TB.pend.length===1?' pendiente':' pendientes')+'</h2><p class="mini">Esta sección solo la ven las personas con permiso de edición.</p>'+(TB.pend.length?'<div class="tbcards">'+TB.pend.sort((a,b)=>(a.env||0)-(b.env||0)).map(a=>tbCard(a,'pend')).join('')+'</div>':'<p class="empty">No hay anuncios pendientes.</p>')+'</section>':(TB.mode==='node'?'<p class="mini">Cada anuncio se revisa antes de publicarse.</p>':'')};
const tbNodeLoad=async()=>{try{const r=await fetch('/api/tablon',{headers:{Accept:'application/json'}});const j=await r.json();TB.ads=Array.isArray(j.items)?j.items:[];TB.loaded=true}catch(e){TB.err='No se han podido cargar los anuncios del servidor.'}};
const xReady=()=>new Promise(r=>document.readyState==='loading'?document.addEventListener('DOMContentLoaded',()=>r(),{once:true}):r());
const tbInit=async()=>{if(TB.mode)return;TB.mode='...';tbRender();await xReady();
 if(window.ELENODE&&window.ELENODE.tablon){TB.mode='node';await tbNodeLoad();tbRender();return}
 let db=null;try{if(window.claude&&typeof claude.use==='function')db=await claude.use('db')}catch(e){db=null}
 if(!db){TB.mode='none';TB.loaded=true;tbRender();return}
 TB.mode='db';TB.db=db;try{const u=await claude.use('user');TB.user=u;if(u){TB.uid=await u.id();TB.admin=!!(await u.canEdit());TB.canw=await u.can('data.write')}}catch(e){}
 clearTimeout(TB.t);TB.t=setTimeout(()=>{if(!TB.loaded){TB.err='No se puede acceder al tablón en este momento. Vuelve a intentarlo más tarde.';tbRender()}},10000);
 TB.un.push(db.collection('anuncios').onSnapshot(s=>{TB.ads=s.docs.map(d=>Object.assign({id:d.id},d.data()));if(!s.metadata.fromCache){TB.loaded=true;TB.err='';clearTimeout(TB.t)}else TB.loaded=true;tbRender()},e=>{clearTimeout(TB.t);TB.err='El tablón no está disponible ahora mismo.';tbRender()}));
 if(TB.uid)TB.un.push(db.doc('propuestas/'+TB.uid).onSnapshot(d=>{TB.mine=d.exists?d.data():null;tbRender()},()=>{}));
 if(TB.admin)TB.un.push(db.collection('propuestas').onSnapshot(s=>{TB.pend=s.docs.map(d=>Object.assign({id:d.id},d.data()));tbRender()},()=>{}));
 tbRender()};
const tbSubmit=async f=>{const st=$('#tbfst',f),F=new FormData(f),x=tbClean({clase:F.get('clase'),nombre:F.get('nombre'),perfil:F.get('perfil'),tipo:F.get('tipo'),modalidad:F.get('modalidad'),lugar:F.get('lugar'),niveles:F.getAll('niv'),idiomas:F.get('idiomas'),precio:F.get('precio'),contacto:F.get('contacto')});
 const bad=[];if(x.nombre.length<2)bad.push('el nombre');if(x.perfil.length<20)bad.push('la formación y experiencia (al menos 20 caracteres)');if(!x.niveles.length)bad.push('al menos un nivel');if(!(tbEmail(x.contacto)||/^https:\/\/\S+$/i.test(x.contacto)))bad.push('un correo o un enlace https de contacto');if(x.clase==='alumno'&&!F.get('mayor'))bad.push('la declaración de mayoría de edad');if(!F.get('ok'))bad.push('la aceptación de la publicación');
 if(bad.length){st.textContent='Revisa: '+bad.join(', ')+'.';return}
 const btn=$('button[type=submit]',f);btn.disabled=true;st.textContent='Enviando…';
 try{if(TB.mode==='db'){if(!TB.uid)throw {code:'no-user'};await TB.db.doc('propuestas/'+TB.uid).set(Object.assign(x,{env:Date.now()}));st.textContent='¡Enviado! Lo verás publicado cuando el equipo lo revise.';f.reset()}
  else if(TB.mode==='node'){const r=await fetch('/api/tablon',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign(x,{web:F.get('web')||'',mayor:!!F.get('mayor')}))});if(r.status===429)throw {code:'rate'};if(!r.ok)throw {code:'http'};TB.sent=true;st.textContent='¡Enviado! Lo verás publicado cuando el equipo lo revise.';f.reset()}
  else st.textContent='En esta copia no se pueden enviar anuncios.'}
 catch(e){st.textContent=e&&e.code==='rate'?'Has enviado varios anuncios seguidos. Espera unos minutos.':e&&e.code==='invalid_argument'?'No tienes permiso para enviar anuncios en esta página.':e&&e.code==='quota_exceeded'?'El tablón está lleno en este momento. Escríbenos desde Contacto.':'No se ha podido enviar. Inténtalo de nuevo más tarde.'}
 finally{btn.disabled=false;tbRender()}};
const v16tb=(a,b)=>{if(!/^tb/.test(a))return false;
 if(a==='tbm'){S.tbm=b.dataset.m;save();tbRender();return true}
 if(a==='tbl'){S.tbl=b.dataset.l;save();tbRender();return true}
 if(a==='tbc'){S.tbc=b.dataset.c;save();tbRender();return true}
 if(a==='tbf'){S.tbf=b.dataset.f;save();const f=$('#tbfw');if(f){f.innerHTML=tbForm();const x=$('#tbform [name=nombre]');if(x)x.focus()}return true}
 const id=b.dataset.id;
 if(a==='tbok'&&TB.admin&&TB.db){const p=TB.pend.find(x=>x.id===id);if(!p)return true;b.disabled=true;(async()=>{try{await TB.db.collection('anuncios').doc().set(Object.assign(tbClean(p),{pub:Date.now(),env:p.env||0}));await TB.db.doc('propuestas/'+id).delete();toast('Anuncio publicado.')}catch(e){toast('No se ha podido publicar el anuncio.');b.disabled=false}})();return true}
 if(a==='tbno'&&TB.admin&&TB.db){b.disabled=true;TB.db.doc('propuestas/'+id).delete().then(()=>toast('Solicitud rechazada.'),()=>{toast('No se ha podido borrar.');b.disabled=false});return true}
 if(a==='tbdel'&&TB.admin&&TB.db){b.disabled=true;TB.db.doc('anuncios/'+id).delete().then(()=>toast('Anuncio retirado.'),()=>{toast('No se ha podido retirar.');b.disabled=false});return true}
 if(a==='tbwd'&&TB.db&&TB.uid){TB.db.doc('propuestas/'+TB.uid).delete().then(()=>toast('Solicitud retirada.'),()=>toast('No se ha podido retirar.'));return true}
 return true};
document.addEventListener('submit',ev=>{const f=ev.target;if(f&&f.id==='tbform'){ev.preventDefault();tbSubmit(f)}});
document.addEventListener('input',ev=>{if(ev.target&&ev.target.id==='tbq'){clearTimeout(TB.qt);TB.qt=setTimeout(tbRender,200)}});
