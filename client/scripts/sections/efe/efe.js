/* ELEnautas · Vista de Español con fines específicos */
/* EFE */
const renderEFE=()=>{const a=EFE.find(x=>x.id===S.efe)||EFE[0];
 $('#efetabs').innerHTML=EFE.map(x=>'<button type="button" data-act="efe" data-e="'+x.id+'" style="--c:'+x.c+'" aria-pressed="'+(x===a?'true':'false')+'"><span class="eico" aria-hidden="true">'+x.ic+'</span><b>'+x.t+'</b><span>'+x.lv+'</span></button>').join('');
 $('#efeout').innerHTML='<div class="earea" style="--c:'+a.c+'"><div class="ehead"><span class="eico big" aria-hidden="true">'+a.ic+'</span><div><h2>'+a.t+'</h2><p class="gtags"><span class="lvb">'+a.lv+'</span></p></div></div><p class="elead">'+a.d+'</p>'
  +'<div class="ecols"><section class="card"><h3>Situaciones de comunicación</h3><ul class="esit">'+a.sit.map(x=>'<li>'+x+'</li>').join('')+'</ul><h3>Géneros textuales discursivos especializados</h3><p class="mini">Textos especializados en el sentido de Guiomar Ciapuscio: abre la pestaña «Géneros especializados» del banco del área para analizarlos nivel por nivel.</p><p class="egen">'+a.gen.map(x=>'<span>'+x+'</span>').join('')+'</p></section>'
  +'<section class="card"><h3>Fórmulas útiles</h3><ul class="efr">'+a.fr.map(x=>'<li><span>'+x+'</span><button type="button" class="sayb" data-act="sayw" data-w="'+esc(x)+'" aria-label="Escuchar: '+esc(x)+'">▶</button></li>').join('')+'</ul></section></div>'
  +'<h3 class="h3" style="margin-top:22px">Léxico esencial</h3><div class="elex">'+a.lex.map(x=>'<article><b>'+x[0]+'</b><span>'+x[1]+'</span><button type="button" class="sayb" data-act="sayw" data-w="'+esc(x[0])+'" aria-label="Escuchar: '+esc(x[0])+'">▶</button></article>').join('')+'</div>'
  +'<div class="card ecl"><h3>Claves culturales</h3><p>'+a.cl+'</p></div>'
  +exHTML('efe-'+a.id,a.ej,0,{})
  +'<div class="card etask"><h3>Tarea final · Simulación profesional</h3><p>'+a.tarea+'</p></div></div>';efe17(a);
 $('#esteps').innerHTML=EFEPASOS.map(x=>'<li><b>'+x[0]+'</b><span>'+x[1]+'</span></li>').join('');
 loadV();
};
