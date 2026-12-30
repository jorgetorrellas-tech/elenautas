/* ELEnautas · Sobre nosotros: quién hace la web, por qué nació y qué es el proyecto */
/* Se pinta al entrar en la vista «nosotros» (evento leroute que lanza el enrutador). Prefijo ns37. */
const NS37ORCID='https://orcid.org/0009-0007-8007-6679';
const NS37RUTA=[
 ['🗣️','Auxiliar de conversación','Mis primeros pasos en el aula, en Novara (Italia): acompañar al profesorado, animar a hablar y celebrar cada frase que alguien se atreve a decir en español.'],
 ['📚','Profesor de español','Preparar, explicar, escuchar y volver a empezar. Dar clase me enseñó que cada grupo necesita su propio camino.'],
 ['🌎','Profesor lector en la UNESP','Profesor lector de español en la Universidade Estadual Paulista (UNESP), en Brasil, con el programa de lectorados MAEC-AECID.'],
 ['🔭','Investigador predoctoral','Hoy soy investigador predoctoral en la Universidad Complutense de Madrid.']];
const NS37PROY=[
 ['🎯','Nuestra misión','Ofrecer materiales cuidados y gratuitos para aprender y enseñar español de A1 a C2: clases completas, gramática explicada con imágenes, literatura, cine, música, países, exámenes y un aula virtual para trabajar en grupo.'],
 ['🤝','Para quién es','Para quien aprende español en cualquier lugar del mundo y para quien lo enseña: profesorado de ELE, auxiliares de conversación, lectores y lectoras, centros educativos y familias.'],
 ['🎁','Gratis y sin ánimo de lucro','Sin publicidad, sin suscripciones y sin cookies de seguimiento. Casi todo se usa sin registrarse; la cuenta solo hace falta para el aula virtual, las tareas y para conservar tu progreso en cualquier dispositivo.']];
const ns37Elenco=()=>{if(typeof CHR!=='object'||typeof chSVG!=='function')return '';
 const ks=Object.keys(CHR).filter(k=>CHR[k]&&CHR[k].n&&typeof CHR[k].g==='function');ks.sort((a,b)=>(a==='jorge'?-1:b==='jorge'?1:0));
 return '<ul class="ns37chr">'+ks.map(k=>'<li style="--c:'+esc(CHR[k].c||'#1f3fae')+'"><span class="ns37av" aria-hidden="true">'+chSVG(k,84,'feliz')+'</span><b>'+esc(CHR[k].n)+'</b><span>'+esc(CHR[k].r||'')+'</span></li>').join('')+'</ul>'};
const ns37Pubs=()=>{if(typeof ACAD20!=='object'||!ACAD20||!Array.isArray(ACAD20.propias)||typeof acad20Ref!=='function')return '';
 return '<ul class="ac20bib ns37pub">'+ACAD20.propias.map(acad20Ref).join('')+'</ul>'};
const ns37Card=x=>'<article class="ns37card"><span class="ns37ic" aria-hidden="true">'+x[0]+'</span><h3>'+esc(x[1])+'</h3><p>'+esc(x[2])+'</p></article>';
const renderNos37=()=>{const o=$('#ns37out');if(!o||o.dataset.ok)return;
 const mail=(typeof MARCA==='object'&&MARCA.correo)||'info@elenautas.com';
 const pubs=ns37Pubs();
 o.innerHTML=
  '<section class="ns37yo" aria-labelledby="ns37h-yo"><div class="ns37foto">'+(typeof chSVG==='function'?chSVG('jorge',150,'feliz'):'')+'</div><div class="ns37txt">'
  +'<h2 id="ns37h-yo">Hola, soy Jorge</h2>'
  +'<p>Soy profesor de español. He sido auxiliar de conversación en Novara (Italia), profesor de español y profesor lector de español en la Universidade Estadual Paulista (UNESP), en Brasil, con el programa de lectorados MAEC-AECID. Hoy soy investigador predoctoral en la Universidad Complutense de Madrid.</p>'
  +'<p>El español es mi pasión, y ELEnautas nace de ahí: de las ganas de ayudar y de colaborar con todas las personas que aprenden y enseñan español, estén donde estén. Quería un lugar abierto, cuidado y gratuito donde encontrar lo que a mí me habría gustado tener a mano en cada clase.</p>'
  +'</div></section>'
  +'<section class="ns37lejos" aria-labelledby="ns37h-lejos"><h2 id="ns37h-lejos">Enseñar lejos de casa</h2>'
  +'<p>Enseñar lejos de casa te cambia la mirada. Llegas con tus materiales, tus planes y tus certezas, y enseguida descubres que el aula es un camino de ida y vuelta. Mientras tú explicas una regla, una canción o una costumbre, tu alumnado te muestra su país, su manera de entender el mundo y sus propias palabras para la alegría y para la nostalgia.</p>'
  +'<p>Descubrir otra cultura a través de los ojos de tus estudiantes es un regalo. Con ellos aprendí tanto como enseñé: a escuchar antes de corregir, a buscar el ejemplo que de verdad sirve y a celebrar cada pequeño avance como una conquista compartida.</p>'
  +'<blockquote class="ns37cita"><p>El español no es solo una asignatura. Es un puente que une a personas que viven a miles de kilómetros, abre puertas de estudio y de trabajo y permite que dos culturas se miren con curiosidad y con respeto.</p></blockquote>'
  +'</section>'
  +'<section class="ns37alum" aria-labelledby="ns37h-alum"><h2 id="ns37h-alum">Mis alumnos y alumnas, el origen de todo</h2>'
  +'<p>Esta web existe gracias a ellos. Sus preguntas al final de la clase, sus dudas, su curiosidad y su esfuerzo me inspiraron a abrir ELEnautas. Muchas de las cosas que vas a encontrar aquí nacieron pensando en personas como ellos: una explicación más clara, un juego para repasar, una lectura que despierte las ganas de seguir.</p>'
  +'<p>Cada actividad guarda un poco de lo que compartimos en el aula. Por eso esta web también es suya.</p>'
  +'</section>'
  +'<section aria-labelledby="ns37h-ruta"><h2 id="ns37h-ruta">Mi recorrido</h2><div class="ns37ruta">'+NS37RUTA.map(ns37Card).join('')+'</div>'
  +'<p class="ns37links"><a class="btn ghost" href="'+NS37ORCID+'" target="_blank" rel="noopener">Perfil en ORCID<span class="sr"> (se abre en una pestaña nueva)</span></a> <a class="btn ghost" href="#formacion" data-ns37pub="1">Mis publicaciones y la bibliografía de ELEnautas</a></p>'
  +(pubs?'<details class="ns37det"><summary>Ver mis publicaciones</summary>'+pubs+'</details>':'')
  +'</section>'
  +'<section class="ns37proy" aria-labelledby="ns37h-proy"><h2 id="ns37h-proy">El proyecto ELEnautas</h2><div class="ns37grid">'+NS37PROY.map(ns37Card).join('')+'</div>'
  +'<div class="ns37astro"><img src="/img/emblema-elenautas.svg" alt="" width="120" height="120" loading="lazy"><div><h3>El astronauta de Salamanca</h3>'
  +'<p>Nuestro emblema es una ilustración original inspirada en el astronauta que se talló en 1992 en la Puerta de Ramos de la Catedral Nueva de Salamanca. Una figura moderna escondida entre piedras con siglos de historia: así imaginamos a quien aprende una lengua, explorando con curiosidad un mundo nuevo y antiguo a la vez. Por eso somos ELEnautas, exploradores y exploradoras del español.</p></div></div>'
  +'<h3 class="ns37h3">Los personajes que te acompañan</h3><p>Jorge no viaja solo. Un grupo de personajes te acompaña por la web: cada uno presenta una parte de ELEnautas, conversa contigo y puedes escucharlo con su propia voz.</p>'+ns37Elenco()
  +'</section>'
  +'<section class="ns37gracias" aria-labelledby="ns37h-gra"><h2 id="ns37h-gra">Gracias</h2>'
  +'<p>A mis alumnos y alumnas, a los de ayer y a los de hoy, gracias por la paciencia, por las preguntas y por cada sonrisa al entender algo nuevo. ELEnautas es mi manera de devolveros un poco de todo lo que me habéis enseñado.</p><p class="ns37firma">Jorge</p></section>'
  +'<section class="ns37cont" aria-labelledby="ns37h-cont"><h2 id="ns37h-cont">Hablemos</h2>'
  +'<p>¿Tienes una idea, has encontrado un error o quieres colaborar? Escríbenos a <a href="mailto:'+esc(mail)+'">'+esc(mail)+'</a> o desde el formulario de <a href="#contacto">contacto</a>. Te leemos con mucho gusto.</p>'
  +(typeof maRedes==='function'?'<p class="maredes">'+maRedes()+'</p>':'')
  +'<p class="mini">Consulta también el <a href="#aviso-legal">aviso legal</a> y la información sobre <a href="#privacidad">privacidad y cookies</a>.</p></section>';
 o.dataset.ok='1';try{if(typeof lpFix==='function')lpFix(o)}catch(e){}};
window.addEventListener('leroute',ev=>{if(ev&&ev.detail==='nosotros')try{renderNos37()}catch(e){console.error(e)}});
/* antes que el enrutador (fase de captura en window): la pestaña de publicaciones ya está elegida al pintar Formación */
window.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('[data-ns37pub]');if(a){S.ac20='publicaciones';try{save()}catch(e){}}},true);
