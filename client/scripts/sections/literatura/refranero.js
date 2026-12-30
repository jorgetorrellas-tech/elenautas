/* ELEnautas · Refranero literario (B2-C2) */
/* ===== Refranero literario (B2–C2) ===== */
const REF=[
 {g:'Refranes del Quijote',c:'#e4002b',it:[
  ['Donde una puerta se cierra, otra se abre.','Cuando una oportunidad se pierde, aparece otra.','Aparece en el Quijote: Don Quijote lo dice para animar a Sancho.'],
  ['Quien canta sus males espanta.','Cantar ayuda a olvidar las penas.','Aparece en el episodio de los galeotes.'],
  ['Una golondrina sola no hace verano.','Un caso aislado no permite sacar una regla general.','Aparece en el Quijote.'],
  ['Cada uno es hijo de sus obras.','Lo que somos depende de lo que hacemos, no de nuestro origen.','Aparece varias veces en el Quijote.'],
  ['Más vale pájaro en mano que buitre volando.','Es mejor algo seguro, aunque sea poco, que algo grande pero inseguro.','En el Quijote aparece con buitre; hoy decimos «que ciento volando».'],
  ['Dime con quién andas y te diré quién eres.','Las compañías dicen mucho de una persona.','En el Quijote aparece en la forma antigua «decirte he quién eres».'],
  ['No busques tres pies al gato.','No compliques las cosas ni busques problemas donde no los hay.','Aparece en el Quijote; hoy decimos «buscarle tres pies al gato».'],
  ['Al buen entendedor, pocas palabras.','Quien es inteligente entiende sin largas explicaciones.','Aparece en el Quijote; hoy se dice también «a buen entendedor, pocas palabras bastan».']]},
 {g:'Frases que nacieron en las lecturas de ELEnautas',c:'#00a3c4',it:[
  ['¡Qué largo me lo fiáis!','Falta mucho para eso; no me preocupa ahora.','El burlador de Sevilla: don Juan cree que siempre tendrá tiempo.',  'burlador'],
  ['Fuenteovejuna, todos a una.','Un grupo actúa unido y asume en común la responsabilidad.','Fuenteovejuna, de Lope de Vega.','fuenteovejuna'],
  ['Escapar del trueno y dar en el relámpago.','Salir de una situación mala para caer en otra peor.','El Lazarillo, cuando Lázaro pasa del ciego al clérigo.','lazarillo'],
  ['Verse en un aprieto.','Estar en una situación difícil.','El soneto de Violante, de Lope.','violante'],
  ['Entrar con buen pie.','Empezar algo con buena suerte.','El soneto de Violante dice «con pie derecho».','violante'],
  ['Se hace camino al andar.','El camino de cada uno se construye con sus propias acciones.','Antonio Machado: el verso se ha hecho proverbial.','caminante'],
  ['La vida es sueño.','La realidad es engañosa y pasajera.','Calderón de la Barca: el título se usa como frase hecha.','calderon']]},
 {g:'Frases hechas de todos los días',c:'#ff3d8b',it:[
  ['Tomar el pelo.','Burlarse de alguien o engañarlo en broma.',''],
  ['Meter la pata.','Equivocarse, decir o hacer algo inoportuno.',''],
  ['Estar en las nubes.','Estar distraído, pensando en otra cosa.',''],
  ['Ser pan comido.','Ser muy fácil.',''],
  ['Costar un ojo de la cara.','Ser muy caro.',''],
  ['No tener pelos en la lengua.','Decir lo que se piensa con total franqueza.',''],
  ['Echar leña al fuego.','Empeorar una discusión o un conflicto.',''],
  ['Estar como pez en el agua.','Sentirse cómodo en un lugar o una situación.','']]},
 {g:'Refranes vivos',c:'#ff7a00',it:[
  ['Más vale tarde que nunca.','Es mejor hacer algo tarde que no hacerlo.',''],
  ['En boca cerrada no entran moscas.','A veces es mejor callar.',''],
  ['No hay mal que por bien no venga.','De una desgracia puede salir algo bueno.',''],
  ['Perro ladrador, poco mordedor.','Quien amenaza mucho suele hacer poco.',''],
  ['Ojos que no ven, corazón que no siente.','Lo que no sabemos no nos hace sufrir.',''],
  ['Camarón que se duerme se lo lleva la corriente.','Quien no está atento pierde oportunidades (muy usado en América).','']]}];
const REFEJ=[
 {t:'choice',tit:'Completa el refrán (B2)',hint:'Repasa los refranes de arriba.',items:[
  {q:'Donde una puerta se cierra, ___',o:['otra se abre','otra se rompe','nadie entra'],c:0,fb:'Siempre hay otra oportunidad.'},
  {q:'Quien canta ___',o:['sus males espanta','mucho llora','no trabaja'],c:0,fb:'Cantar espanta las penas.'},
  {q:'Más vale pájaro en mano que ___',o:['ciento volando','dos en el árbol','ninguno'],c:0,fb:'En el Quijote: «que buitre volando».'},
  {q:'Dime con quién andas y ___',o:['te diré quién eres','te diré adónde vas','no me digas nada'],c:0,fb:'Las compañías revelan quiénes somos.'}]},
 {t:'choice',tit:'¿Qué significa? (B2–C1)',hint:'Busca el sentido figurado.',items:[
  {q:'Una golondrina sola no hace verano.',o:['un caso aislado no es una regla','en invierno no hay golondrinas','hay que esperar el verano'],c:0,fb:'No generalices a partir de un solo ejemplo.'},
  {q:'Escapar del trueno y dar en el relámpago.',o:['ir de mal en peor','tener mucha suerte','asustarse por nada'],c:0,fb:'Lázaro pasa del ciego al clérigo, que es aún peor.'},
  {q:'¡Qué largo me lo fiáis!',o:['aún falta mucho, no me preocupa','me lo explicáis muy despacio','no me fío de vosotros'],c:0,fb:'Don Juan confía en que tendrá tiempo de arrepentirse.'},
  {q:'No tener pelos en la lengua.',o:['hablar con total franqueza','no saber hablar','hablar muy deprisa'],c:0,fb:'Dice lo que piensa sin filtros.'}]},
 {t:'sort',tit:'¿Refrán o frase hecha? (C1)',hint:'El refrán es una frase completa con una enseñanza; la frase hecha es una expresión que se usa dentro de una oración.',cats:['Refrán','Frase hecha'],items:[{q:'Más vale tarde que nunca.',c:0},{q:'meter la pata',c:1},{q:'Quien canta sus males espanta.',c:0},{q:'tomar el pelo',c:1},{q:'No hay mal que por bien no venga.',c:0},{q:'estar en las nubes',c:1}],fb:'Los refranes son enunciados completos y sentenciosos; las frases hechas necesitan un sujeto y se conjugan: yo metí la pata.'},
 {t:'choice',tit:'¿Qué dirías? (C1)',hint:'Elige la paremia que encaja con la situación.',items:[
  {q:'Tu amiga no consiguió el trabajo que quería, pero al día siguiente le ofrecen otro mejor.',o:['Donde una puerta se cierra, otra se abre.','Perro ladrador, poco mordedor.','En boca cerrada no entran moscas.'],c:0,fb:'Una oportunidad sustituye a otra.'},
  {q:'Tu compañero siempre amenaza con dejar el equipo, pero nunca lo hace.',o:['Perro ladrador, poco mordedor.','Cada uno es hijo de sus obras.','Más vale tarde que nunca.'],c:0,fb:'Mucho ruido y pocas acciones.'},
  {q:'Alguien dice que todos los madrileños son antipáticos porque conoció a uno.',o:['Una golondrina sola no hace verano.','Ojos que no ven, corazón que no siente.','Quien canta sus males espanta.'],c:0,fb:'No se generaliza a partir de un caso.'},
  {q:'Un estudiante entrega el trabajo con un mes de retraso, pero lo entrega.',o:['Más vale tarde que nunca.','Escapar del trueno y dar en el relámpago.','No busques tres pies al gato.'],c:0,fb:'Mejor tarde que no hacerlo.'}]},
 {t:'gap',tit:'Frases hechas en contexto (C1–C2)',hint:'Conjuga el verbo de la frase hecha.',items:[
  {q:'Ayer ___ la pata: le pregunté por su novio y habían roto. (meter, yo)',a:['metí'],fb:'Meter la pata: equivocarse.'},
  {q:'No me ___ el pelo, que no soy tonto. (tomar, tú)',a:['tomes'],fb:'Imperativo negativo: no me tomes el pelo.'},
  {q:'Ese abrigo me ___ un ojo de la cara. (costar)',a:['costó','ha costado'],fb:'Costar un ojo de la cara: muy caro.'},
  {q:'En las fiestas, mi hermana ___ como pez en el agua. (estar)',a:['está'],fb:'Estar como pez en el agua: cómodo.'}]},
 {t:'order',tit:'Reconstruye la cita de Machado (C2)',lines:['Caminante, no hay camino,','se hace camino al andar.'],fb:'El verso se ha hecho tan popular que funciona como un refrán moderno.'}];
const renderRef=()=>{
 $('#refgrid').innerHTML=REF.map(g=>'<section class="refg" style="--c:'+g.c+'"><h3>'+g.g+'</h3><div class="refl">'+g.it.map(r=>'<article class="refc"><p class="rr">'+r[0]+' <button type="button" class="sayb" data-act="sayw" data-w="'+esc(r[0])+'" aria-label="Escuchar: '+esc(r[0])+'">▶</button></p><p>'+r[1]+'</p>'+(r[2]?'<p class="mini">'+r[2]+(r[3]&&UM[r[3]]?' <a href="#u-'+r[3]+'">Ir a la lectura</a>':'')+'</p>':'')+'</article>').join('')+'</div></section>').join('');
 $('#refej').innerHTML=REFEJ.map((e,n)=>exHTML('ref-'+n,e,n+1,{})).join('');
 loadV();
};
