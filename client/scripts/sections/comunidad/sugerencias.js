/* ELEnautas · Sugerencias */
/* Sugerencias */
const SUGMAIL='info@elenautas.com';
const SUGIDEAS=[['Si estudias por tu cuenta','#0f8a4c',['Sigue un itinerario de lectura de tu nivel y consigue los sellos.','Elige tu lengua en la gramática contrastiva y en la pronunciación.','Ve una película al mes con su guía y completa sus actividades.']],
 ['Si das clase de ELE','#0077a8',['Usa las explicaciones cognitivas con sus dibujos para presentar la gramática.','Filtra los materiales para el aula por nivel y por la lengua de tu grupo.','Proyecta las presentaciones de países y cierra con su prueba de cultura.']],
 ['Si eres auxiliar de conversación','#e4002b',['Imprime una ficha por sesión y guarda las soluciones para ti.','Gira la ruleta de gamificación para empezar o terminar la clase.','Usa la sección de países para preparar tus presentaciones culturales.']],
 ['Si eres profesor lector','#9b3fd1',['Elige el curso de tu nivel y el país de tu grupo.','Imprime el programa para presentarlo en tu departamento.','Combina cada sesión con materiales para el aula de la misma lengua.']]];
const renderSug=()=>{const L=S.sug||[];
 $('#sideas').innerHTML=SUGIDEAS.map(s=>'<article class="card sidea" style="--c:'+s[1]+'"><h3>'+s[0]+'</h3><ul>'+s[2].map(x=>'<li>'+x+'</li>').join('')+'</ul></article>').join('');
 $('#smail').hidden=!SUGMAIL;
 $('#slist').innerHTML=L.length?'<h3 class="h3">Tus sugerencias guardadas en este navegador</h3>'+L.map((x,i)=>'<article class="card sitem"><p class="mini">'+esc(x.d)+' · '+esc(x.tipo)+' · '+esc(x.sec)+(x.nom?' · '+esc(x.nom):'')+'</p><p>'+esc(x.msg)+'</p><div class="row"><button type="button" class="btn ghost" data-act="sug-copy" data-i="'+i+'">Copiar</button><button type="button" class="btn ghost" data-act="sug-del" data-i="'+i+'">Borrar</button></div></article>').join(''):'';
};
const sugText=x=>'Sugerencia para ELEnautas ('+x.tipo+', sección: '+x.sec+')'+(x.perf?', perfil: '+x.perf:'')+(x.nom?', de '+x.nom:'')+':\n'+x.msg;

document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-pai]');if(t&&t.tagName!=='BUTTON')pickPai(t.dataset.pai,true)});
document.addEventListener('submit',ev=>{if(ev.target&&ev.target.id==='sform')ev.preventDefault()});
document.addEventListener('keydown',ev=>{const t=ev.target;if((ev.key==='Enter'||ev.key===' ')&&t.matches&&t.matches('path[data-pai]')){ev.preventDefault();pickPai(t.dataset.pai,true)}});
