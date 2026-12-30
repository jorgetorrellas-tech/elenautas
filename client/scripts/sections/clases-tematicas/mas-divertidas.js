/* ELEnautas · Clases temáticas: canciones, vídeos y juegos de fiesta */
/* ---------- Clases temáticas más divertidas ---------- */
const TMSONG20={
 cumple:['Las mañanitas','canción tradicional mexicana','Levantar la mano cada vez que se oiga «despierta» o «cumpleaños»; después, cantar el estribillo a quien cumpla años este mes.'],
 bici:['La bicicleta','Carlos Vives y Shakira','Buscar en el vídeo tres lugares de Colombia y apuntar todas las palabras de transporte y de la ciudad que se oigan.'],
 aficiones:['Vivir mi vida','Marc Anthony','Anotar lo que el cantante quiere hacer con su vida; en parejas, decir tres cosas que le gusta hacer a cada persona con «me gusta + infinitivo».'],
 ayudar:['Color esperanza','Diego Torres','Apuntar los verbos que se oigan y escribir en grupo tres propuestas concretas para ayudar a alguien del barrio.'],
 futbol:['La copa de la vida','Ricky Martin','Canción del Mundial de Francia de 1998: anotar las palabras de ánimo y crear un cántico de cuatro versos para el equipo de clase.'],
 carnaval:['La vida es un carnaval','Celia Cruz','Explicar con palabras propias qué idea de la vida transmite el estribillo y diseñar un disfraz para el carnaval de la clase.'],
 cumbia:['La pollera colorá','Wilson Choperena','Marcar el compás con palmas y buscar en el vídeo cómo es la pollera, la falda tradicional; describirla con cinco adjetivos.'],
 agua:['Ojalá que llueva café','Juan Luis Guerra','Anotar los deseos que expresa la canción con «ojalá» y escribir tres deseos para cuidar el agua.'],
 despoblacion:['Pueblo blanco','Joan Manuel Serrat','Anotar las imágenes del pueblo que aparecen en la canción y compararlas con un pueblo conocido.'],
 naturaleza:['Madre Tierra (Oye)','Chayanne','Apuntar los elementos de la naturaleza que nombra la canción y crear un eslogan para cuidar el planeta.'],
 racismo:['Somos Sur','Ana Tijoux','Escuchar la canción y anotar los lugares y pueblos que se nombran; debatir qué quiere decir «somos sur».'],
 semanasanta:['La saeta','Joan Manuel Serrat (poema de Antonio Machado)','Localizar las preguntas del poema y explicar qué es una saeta en la Semana Santa andaluza.'],
 sanfermin:['Uno de enero','canción popular de los sanfermines','Cantar la cuenta de fechas del uno de enero al siete de julio y crear una versión con los cumpleaños de la clase.'],
 quince:['De niña a mujer','Julio Iglesias','Este vals suena a menudo en las fiestas de quince años: anotar las palabras que hablan de cambio y de crecer.'],
 intiraymi:['El cóndor pasa','Daniel Alomía Robles','Melodía peruana de 1913 inspirada en la música andina: escuchar una versión instrumental y describir el paisaje que imagina cada persona.'],
 guelaguetza:['La Sandunga','canción tradicional del istmo de Tehuantepec','Escuchar el vals istmeño y fijarse en la ropa de las bailarinas; describir el traje de tehuana.'],
 transicion:['Libertad sin ira','Jarcha','Canción de 1976 asociada a la Transición: anotar las palabras clave y explicar por qué se convirtió en un himno de la época.'],
 ochom:['Canción sin miedo','Vivir Quintana','Canción de 2020 que se canta en las marchas del 8M en México: anotar los temas que trata y debatir su papel en las manifestaciones.']};
const fun20Song=t=>{const s=TMSONG20[t.id];if(s)return '<div class="tmsong"><p class="tmst">🎵 <b>«'+esc(s[0])+'»</b>, '+esc(s[1])+'</p><p>'+esc(s[2])+'</p>'+ytl(s[0]+' '+(s[1].startsWith('canción')?'':s[1]),'▶️ Escuchar en YouTube')+'<p class="mini">ELEnautas no reproduce letras de canciones: búscalas en sitios con licencia o en las plataformas oficiales.</p></div>';
 const w=t.voc.slice(0,3).map(v=>v[0]);
 return '<div class="tmsong"><p class="tmst">🎤 <b>Reto musical: «'+esc(t.t)+'»</b></p><ol><li>Buscar una canción en español sobre el tema (el enlace está abajo) y escucharla una vez sin leer nada.</li><li>Cada equipo apunta todas las palabras de la clase que oiga: '+w.map(x=>'«'+esc(x)+'»').join(', ')+'…</li><li>Inventar en grupo un estribillo de cuatro versos con el vocabulario de hoy.</li><li>Cantarlo o recitarlo con ritmo (palmas, mesa, rap): la clase vota el más pegadizo.</li></ol>'+ytl('canción en español '+t.t.replace(/[¡!¿?:]/g,''),'▶️ Buscar canciones en YouTube')+'<p class="mini">ELEnautas no reproduce letras de canciones: búscalas en sitios con licencia o en las plataformas oficiales.</p></div>'};
const fun20Vid=t=>{const q=t.voc.slice(0,2).map(v=>v[0].replace(/^(el|la|los|las) /,'')).join(' ');
 return '<div class="fun20vid"><h4>🎬 Segundo vídeo: el reto de la pantalla</h4><p>Buscar un vídeo corto (menos de cuatro minutos) con estas palabras. Mientras lo veis, cada equipo grita «¡Bingo!» al oír una palabra de la clase: un punto por palabra. Después, grabar o representar un vídeo de treinta segundos para un canal imaginario de la clase.</p>'+ytl('español '+q+' '+(t.lv<'B1'?'para niños':'reportaje'),'🔎 Buscar el segundo vídeo')+'</div>'};
const F20L='ABCDEFGILMNOPRSTV';
const fun20Party=t=>{const r=xRng(hs('party'+t.id)),V=t.voc.filter(v=>v[0]),stop=/^(que|para|como|cuando|donde|porque|este|esta|esto|unas|unos|algo|hace|tiene|muy|más|pero|sobre|entre|desde|hasta|todo|toda|cosa|persona|puede|sirve|hacer|forma|parte|del|las|los|una|con|sin|por|sus|alguien|alguno|alguna|también|otro|otra|otros|otras|mucho|mucha|muchos|muchas|cada|tiene|tienen|está|están|sirve|usar|algo)$/i;
 const tabu=xMix(V,r).slice(0,3).map(v=>{const seen=new Set(),F=(v[1]||'').replace(/[^A-Za-zÁÉÍÓÚÑÜáéíóúñü ]/g,' ').split(/\s+/).filter(w=>{const l=w.toLowerCase();if(w.length<4||stop.test(l)||v[0].toLowerCase().includes(l)||seen.has(l))return false;seen.add(l);return true}).slice(0,3);return [v[0],F.length?F:[t.t.toLowerCase().replace(/[¡!¿?]/g,'')]]});
 const mim=xMix(V,r).slice(0,4).map(v=>v[2]+' '+v[0]);
 return '<div class="fun20"><h3 class="h4">🎉 Juegos de fiesta con el vocabulario</h3><div class="fun20g">'
  +'<article class="card"><h4>🚫 Tabú</h4><p class="mini">Explica la palabra sin decir las prohibidas. Tu equipo tiene un minuto.</p>'+tabu.map(x=>'<div class="tabuc"><b>'+esc(x[0])+'</b><small>🚫 '+x[1].map(esc).join(' · ')+'</small></div>').join('')+'</article>'
  +'<article class="card"><h4>🎭 Mímica, dibujo o tarareo</h4><p class="mini">Un estudiante elige una tarjeta y la representa sin hablar; su equipo tiene sesenta segundos.</p><p class="fun20m">'+mim.map(esc).join(' · ')+'</p><button type="button" class="btn ghost" data-act="f20t" data-s="60">⏱️ Empezar 60 segundos</button><p class="fun20out" aria-live="polite"></p></article>'
  +'<article class="card"><h4>✋ ¡Basta!</h4><p class="mini">Con la letra que salga, escribir: una palabra de la clase, un verbo, un lugar, una comida y un nombre de persona famosa hispana. El primero que termina grita «¡Basta!».</p><button type="button" class="btn ghost" data-act="f20l">🔤 Sacar letra</button><p class="fun20out fun20big" aria-live="polite"></p></article>'
  +'<article class="card"><h4>🥔 Patata caliente</h4><p class="mini">La «patata» pasa de mano en mano (o de nombre en nombre en la videollamada). Quien la tenga cuando se queme responde la pregunta.</p><button type="button" class="btn ghost" data-act="f20p" data-id="'+t.id+'">🔥 Pasar la patata</button><p class="fun20out" aria-live="polite"></p></article>'
  +'</div></div>'};
const tm20Grp=t=>'<div class="grp20box card"><h3 class="h4">👥 Tarea en grupo (15 minutos)</h3><p>En grupos de cuatro, con roles (portavoz, secretario o secretaria, moderador o moderadora y guardián del tiempo): '+esc(t.prod)+'</p><p class="mini">Presentar el resultado a la clase. Los demás equipos puntúan de 1 a 3: contenido, uso del vocabulario de la clase y trabajo en equipo.</p></div>';
const tm20HostK=t=>['Gramática','Vocabulario','Funciones'].includes(t.cat)?'patri':'giusi';
const tm20SayT=t=>tm20HostK(t)==='patri'?'¡Hola! Soy Patri. Hoy aprendemos a '+t.fun+'.':'¡Hola! Soy Giusi. Bienvenidos a la clase «'+t.t+'».';
const tm20Host=t=>{const h=tm20HostK(t),O=ig20Otros(h,t.t);return ch20Say(h,(h==='patri'?'Hoy aprendemos a '+esc(t.fun)+'. ':'Bienvenidos a la clase «'+esc(t.t)+'». ')+'Me ayudan '+CHR[O[0]].n+' y '+CHR[O[1]].n+': en la infografía te preguntan quién tiene razón.')};
let F20T=null;
const v20fun=(a,b)=>{
 if(a==='f20t'){const out=b.parentNode.querySelector('.fun20out');let s=+b.dataset.s||60;clearInterval(F20T);out.textContent='⏱️ '+s;F20T=setInterval(()=>{s--;out.textContent=s>0?'⏱️ '+s:'⏰ ¡Tiempo!';if(s<=0)clearInterval(F20T)},1000);return true}
 if(a==='f20l'){const out=b.parentNode.querySelector('.fun20out');let n=0;const sp=setInterval(()=>{out.textContent=F20L[Math.floor(Math.random()*F20L.length)];if(++n>10){clearInterval(sp);out.textContent='Letra: '+F20L[Math.floor(Math.random()*F20L.length)]}},70);return true}
 if(a==='f20p'){const t=TMM[b.dataset.id],out=b.parentNode.querySelector('.fun20out');if(!t)return true;const Q=(t.q||[]).map(q=>q[0]).concat(t.voc.map(v=>'Explica qué es «'+v[0]+'» sin decir la palabra.'));let s=5+Math.floor(Math.random()*10);out.textContent='🥔 ¡Pasa la patata!';clearInterval(F20T);F20T=setInterval(()=>{s--;if(s<=0){clearInterval(F20T);out.textContent='🔥 ¡Se ha quemado! Pregunta: '+Q[Math.floor(Math.random()*Q.length)]}},1000);return true}
 if(a==='gfc'){S.gfc=b.dataset.v;save();renderGF20();return true}
 if(a==='gfl'){S.gfl=b.dataset.v;save();renderGF20();return true}
 if(a==='ac20'){S.ac20=b.dataset.t;save();renderAcad20();return true}
 return false};
