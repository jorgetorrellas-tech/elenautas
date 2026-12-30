/* ELEnautas · Pares mínimos, misiones, ruta, bingo lector, rangos y medallas */
const PRS=[
 {t:'Cinco vocales puras',d:'El español tiene cinco vocales que suenan siempre igual, tónicas o átonas, sin diptongar ni reducirse.',w:['a','e','i','o','u','mamá']},
 {t:'Sílabas iguales',d:'El ritmo es silábico: cada sílaba dura más o menos lo mismo. Da una palmada por sílaba.',w:['caminante','literatura','universidad']},
 {t:'Acento y tilde',d:'Cada palabra tiene una sílaba tónica; la tilde la marca cuando no sigue la regla general. Cambiarla cambia el significado.',w:['término','termino','terminó']},
 {t:'Enlace entre palabras',d:'Al hablar, la consonante final se une a la vocal siguiente y dos vocales se funden (sinalefa).',w:['los amigos','mi amigo','la hora']},
 {t:'b, d, g suaves',d:'Entre vocales, b, d y g se relajan: los labios o la lengua se acercan sin cerrar del todo.',w:['haba','cada','lago','abogado']},
 {t:'r y rr',d:'La r simple es un solo golpe; la rr, varios. Cambian el significado.',w:['pero','perro','caro','carro']},
 {t:'j y g ante e, i',d:'Un sonido áspero que se produce en el velo del paladar.',w:['jamón','gente','girasol']},
 {t:'Muchos acentos correctos',d:'En casi toda América, Canarias y parte de Andalucía, la c y la z suenan como s (seseo); en casi todo el mundo hispánico, ll e y suenan igual (yeísmo). Todas son pronunciaciones cultas.',w:['casa','caza','calle','valla','vaya']}];
const PM=[
 {id:'rr',n:'r / rr',p:[['pero','perro'],['caro','carro'],['cero','cerro'],['coro','corro']]},
 {id:'lr',n:'l / r',p:[['pelo','pero'],['pala','para'],['hola','hora'],['loma','Roma']]},
 {id:'pb',n:'p / b',p:[['pala','bala'],['peso','beso'],['pino','vino'],['poca','boca']]},
 {id:'td',n:'t / d',p:[['tos','dos'],['tía','día'],['teja','deja'],['tomar','domar']]},
 {id:'ei',n:'e / i',p:[['peso','piso'],['mesa','misa'],['pela','pila'],['lema','lima']]},
 {id:'ou',n:'o / u',p:[['modo','mudo'],['loto','luto'],['poro','puro']]},
 {id:'nn',n:'n / ñ',p:[['cana','caña'],['pena','peña'],['mono','moño'],['sueno','sueño']]},
 {id:'sz',n:'s / z (España)',p:[['casa','caza'],['coser','cocer'],['sumo','zumo'],['siento','ciento']]}];

const CAT={ciudad:{n:'En la ciudad',c:'var(--co)'},personas:{n:'Con hispanohablantes',c:'var(--sb2)'},casa:{n:'En casa',c:'var(--sa2)'},redes:{n:'En redes y en clase',c:'var(--sc1)'}};
const MIS=[
 {id:'teatro',cat:'personas',t:'Compañía de una tarde',p:40,d:'Reúne a dos o tres personas y haced una lectura dramatizada de una escena de ELEnautas: Fuenteovejuna, El burlador de Sevilla o La vida es sueño. Grabad el audio o el vídeo y escribid tres frases sobre cómo os sentisteis en escena.'},
 {id:'refranes',cat:'personas',t:'Cazador de refranes',p:30,d:'Pregunta a tres hispanohablantes por su refrán favorito y en qué situación lo usan. Anótalos con su significado y comprueba si alguno aparece en el refranero de ELEnautas o en el Quijote.'},
 {id:'calle',cat:'ciudad',t:'Cazador de calles',p:30,d:'Encuentra en tu ciudad una calle, una plaza, una biblioteca o una estatua dedicada a un escritor o una escritora de lengua española. Hazle una foto y escribe dos frases: quién es y por qué crees que la ciudad lo recuerda.'},
 {id:'libreria',cat:'ciudad',t:'Detective en la librería',p:30,d:'Visita una librería o una biblioteca y busca una edición de una de las obras de ELEnautas. Anota la editorial, el año y cómo es la cubierta.'},
 {id:'verso',cat:'ciudad',t:'Un verso en la calle',p:30,d:'Copia un verso de ELEnautas en una tarjeta y déjalo, con permiso, en el tablón de una biblioteca, de tu escuela o de una cafetería. Fotografía el lugar.'},
 {id:'ruta',cat:'ciudad',t:'Ruta literaria',p:50,d:'Recorre la ruta del Barrio de las Letras de Madrid o diseña la ruta literaria de tu ciudad con al menos cinco paradas (más abajo en esta página).'},
 {id:'entrevista',cat:'personas',t:'Entrevista a un hispanohablante',p:40,d:'Pregunta a una persona hispanohablante qué poema o libro leyó en la escuela, qué recuerda de él y si le gustó. Escribe un resumen de la entrevista.'},
 {id:'recita',cat:'personas',t:'Te leo un poema',p:30,d:'Lee en voz alta un poema de ELEnautas a un amigo o a tu familia y pídele que te lea otro en su lengua. Comentad qué tienen en común.'},
 {id:'cancion',cat:'personas',t:'Poemas que se cantan',p:20,d:'Escucha con alguien «Guantanamera», «Cantares» o «Alfonsina y el mar» y comparad la canción con el poema. ¿Qué versos se conservan? ¿Qué cambia?'},
 {id:'debate',cat:'personas',t:'Debate en la sobremesa',p:30,d:'Plantea en una comida con amigos o familia la pregunta de Sor Juana: ¿se juzga igual a hombres y mujeres? Anota tres opiniones distintas.'},
 {id:'menu',cat:'casa',t:'El menú del hidalgo',p:40,d:'Cocina lentejas o duelos y quebrantos (huevos con tocino), como don Quijote. Escribe la receta en español con imperativos y fotografía el plato.'},
 {id:'mascota',cat:'casa',t:'Tu propio Platero',p:20,d:'Describe a tu mascota o a un objeto querido como Juan Ramón describe a Platero y grábate leyendo la descripción durante un minuto.'},
 {id:'cine',cat:'casa',t:'Cine de domingo',p:40,d:'Mira una adaptación: El Lazarillo de Tormes (1959), El Quijote de TVE (1991) o la serie Juana Inés (2016). Escribe una reseña de 80 palabras.'},
 {id:'video',cat:'redes',t:'Videopoema',p:50,d:'Graba un vídeo de 30 segundos recitando un fragmento de ELEnautas en un lugar que encaje con el poema. Compártelo en el muro de tu clase con #ELEnautas.'},
 {id:'becquer',cat:'redes',t:'Reto Bécquer',p:30,d:'Publica en el muro de tu clase tu propia versión de la Rima XXI («¿Qué es ___? ___ eres tú») con una foto que la ilustre.'},
 {id:'storni',cat:'redes',t:'Carta a Alfonsina',p:30,d:'Escribe una carta breve a Alfonsina Storni contándole cómo ha cambiado, o no, la vida de las mujeres desde 1918, y compártela en el muro de tu clase.'}];
const STOPS=[
 {id:'huertas',t:'Calle de las Huertas',d:'En el pavimento hay versos de autores del Siglo de Oro grabados en letras doradas. Busca uno de Cervantes, de Lope o de Quevedo y cópialo en tu cuaderno.'},
 {id:'lope',t:'Casa Museo Lope de Vega',d:'Calle de Cervantes, 11. Lope vivió aquí sus últimos años. Primera paradoja del barrio: ¿cómo se llama la calle donde está la casa de Lope?'},
 {id:'leon',t:'Calle del León, esquina con Cervantes',d:'Aquí estaba la casa donde murió Cervantes en 1616. Busca alguna placa o inscripción que lo recuerde.'},
 {id:'trinitarias',t:'Convento de las Trinitarias Descalzas',d:'Calle de Lope de Vega. Aquí reposan los restos de Cervantes, y una placa lo recuerda. Segunda paradoja: Cervantes, en la calle de Lope.'},
 {id:'sebastian',t:'Iglesia de San Sebastián',d:'Calle de Atocha. Allí se registró la defunción de Cervantes y allí fue enterrado Lope de Vega.'},
 {id:'santaana',t:'Plaza de Santa Ana',d:'Busca las estatuas de Calderón de la Barca y de Federico García Lorca. ¿Cuántos siglos separan a los dos dramaturgos?'}];
const BINGO=['Lee un poema en el transporte público','Escucha una canción basada en un poema','Encuentra una calle con nombre de escritor','Aprende cuatro versos de memoria','Recomienda un libro en español a un amigo','Deja un verso escrito en un pósit','Busca una palabra del glosario en un periódico','Lee diez minutos en voz alta','Visita una biblioteca','Pregunta a alguien por su poema favorito','Mira una película basada en un libro','Usa el subjuntivo en un mensaje real','Haz una foto que ilustre un verso','Escucha un programa de radio en español','Cuenta una historia en pasado a alguien','Escribe una reseña de 50 palabras'];
const RANKS=[[0,'Aprendiz de lector'],[100,'Juglar'],[250,'Trovador'],[500,'Cronista'],[800,'Poeta'],[1200,'Leyenda de las letras']];

const MED=[
 {g:'Audiolibros, radio y documentales',it:[
  {k:'Audiolibros',t:'LibriVox',d:'Audiolibros gratuitos de dominio público leídos por voluntarios. Busca «Lazarillo de Tormes» en su versión en español.',u:'https://librivox.org/',un:'lazarillo'},
  {k:'Radio',t:'RTVE Play: Poesía exterior',d:'Programa de Radio Exterior de España dedicado a la poesía en español.',u:'https://www.rtve.es/play/audios/poesia-exterior/'},
  {k:'Documental',t:'RTVE Play: Imprescindibles',d:'Documentales sobre grandes figuras de la cultura en español.',u:'https://www.rtve.es/play/videos/imprescindibles/'},
  {k:'Texto y audio',t:'Liter·Alia',d:'Literaturas hispánicas en contexto: textos anotados y poemas para escuchar, como el Soneto XXIII de Garcilaso.',u:'https://scalar.usc.edu/works/literalia/soneto-xxiii',un:'garcilaso'}]},
 {g:'Bibliotecas y textos completos',it:[
  {k:'Biblioteca',t:'Biblioteca Virtual Miguel de Cervantes',d:'La gran biblioteca digital de textos en español: ediciones, estudios y portales de autor.',u:'https://www.cervantesvirtual.com/'},
  {k:'Biblioteca',t:'Wikisource en español',d:'Textos de dominio público, libres y editables.',u:'https://es.wikisource.org/'},
  {k:'Biblioteca',t:'Proyecto Gutenberg: Lazarillo de Tormes',d:'Texto completo de la edición de Burgos (1554).',u:'https://www.gutenberg.org/ebooks/320',un:'lazarillo'},
  {k:'Referencia',t:'Centro Virtual Cervantes',d:'MCER, Plan curricular y materiales para la enseñanza del español.',u:'https://cvc.cervantes.es/'}]}];

Object.assign(MV,{med:{n:'Edad Media tardía',c:'#00a3c4',r:[1440,1500]},real:{n:'Realismo y Naturalismo',c:'#ff7a00',r:[1870,1905]},posm:{n:'Posmodernismo',c:'#ff3d8b',r:[1905,1930]},n27:{n:'Generación del 27',c:'#e4002b',r:[1920,1936]},boom:{n:'Boom latinoamericano',c:'#19b36b',r:[1960,1980]}});
Object.assign(MV.ren,{c:'#0091d5'});Object.assign(MV.bar,{c:'#9b3fd1'});Object.assign(MV.rom,{c:'#ff5a1f'});Object.assign(MV.mod,{c:'#14a85f'});Object.assign(MV.n98,{c:'#e0a100'});Object.assign(MV.van,{c:'#d61f69'});
Object.assign(AU,{
 pinar:{n:'Florencia Pinar',a:1470,b:1500,ap:1,lugar:'Castilla, finales del siglo XV',mc:'med',
  bio:'Es una de las pocas poetas de la Edad Media castellana cuya obra conocemos con su nombre. Sus canciones se conservan en el Cancionero general de Hernando del Castillo, impreso en 1511, junto a las de los grandes poetas de la corte.',
  ep:'En la corte de los Reyes Católicos la poesía es un juego social: se escriben canciones, glosas y preguntas en verso sobre el amor cortés, lleno de paradojas, cárceles y heridas. Muy pocas mujeres llegan a la imprenta.',
  dato:'Una de sus canciones está dedicada a unas perdices que le regalaron vivas: muchos la leen como una imagen de la mujer encerrada.',obras:['Canciones del Cancionero general (1511)'],
  pt:{g:'f',s:'#f3d2b6',h:'tocado',hc:'#7a4a2a',c:'#e4002b',k:'alto',bg:'#bdf0fb',x:['pendientes']}},
 teresa:{n:'Santa Teresa de Jesús',a:1515,b:1582,lugar:'Ávila, 1515 – Alba de Tormes, 1582',mc:'ren',mn:'Mística',
  bio:'Teresa de Cepeda y Ahumada reformó la orden del Carmelo y fundó por toda Castilla y Andalucía conventos de carmelitas descalzas. Escribió prosa y poesía con una lengua sencilla y viva, muy cercana a la conversación.',
  ep:'Es la España de la Contrarreforma: la Inquisición vigila los libros y desconfía de las mujeres que escriben sobre Dios. La mística intenta decir con palabras una experiencia que, según sus autores, no se puede decir.',
  dato:'Escribió el Libro de la vida por mandato de sus confesores, y la Inquisición lo retuvo durante años.',obras:['Libro de la vida','Camino de perfección','Las moradas','Poesías'],
  pt:{g:'f',s:'#f2cdb0',h:'toca_c',hc:'#6b4a2e',c:'#8a5a3b',k:'toca',bg:'#ffe14d'}},
 zayas:{n:'María de Zayas',a:1590,b:1661,ap:1,lugar:'Madrid, 1590 – ¿1661?',mc:'bar',mn:'Siglo de Oro',
  bio:'Fue una de las novelistas más leídas del siglo XVII. Sus Novelas amorosas y ejemplares (1637) y sus Desengaños amorosos (1647) cuentan historias de amor, engaño y violencia desde el punto de vista de las mujeres.',
  ep:'En el Barroco las novelas cortas se leen en voz alta en reuniones y saraos. Zayas usa ese marco para que sus narradoras discutan sobre la educación de las mujeres y sobre los engaños de los hombres.',
  dato:'Apenas sabemos nada de su vida: ni siquiera la fecha exacta de su muerte.',obras:['Novelas amorosas y ejemplares (1637)','Desengaños amorosos (1647)','La traición en la amistad (comedia)'],
  pt:{g:'f',s:'#f3d4b8',h:'recogido',hc:'#4a2c1a',c:'#00a3c4',k:'gola',bg:'#ffc2dc',x:['pendientes']}},
 anacaro:{n:'Ana Caro de Mallén',a:1601,b:1646,ap:1,lugar:'Andalucía, h. 1601 – Sevilla, h. 1646',mc:'bar',mn:'Siglo de Oro',
  bio:'Fue una de las primeras escritoras profesionales de España: cobraba por sus relaciones de fiestas y por sus comedias, que se representaron en Sevilla y en Madrid. Se movió en los círculos literarios de la corte.',
  ep:'El teatro es el gran espectáculo del Barroco. En los corrales de comedias se mezclan nobles y artesanos, y las compañías necesitan obras nuevas sin parar. Escribir comedias era un oficio casi siempre masculino.',
  dato:'La Compañía Nacional de Teatro Clásico estrenó Valor, agravio y mujer en el Teatro de la Comedia de Madrid en 2023.',obras:['Valor, agravio y mujer','El conde Partinuplés','Relaciones de fiestas'],
  pt:{g:'f',s:'#eec6a3',h:'recogido',hc:'#2e1b10',c:'#ff3d8b',k:'gola',bg:'#ffe14d',x:['pendientes','flor']}},
 lope:{n:'Lope de Vega',a:1562,b:1635,lugar:'Madrid, 1562 – Madrid, 1635',mc:'bar',mn:'Siglo de Oro',
  bio:'Llamado el Fénix de los ingenios, creó la comedia nueva, el modelo del teatro español del Siglo de Oro. Tuvo una vida de novela: amores, destierro, guerra en la Armada Invencible y, al final, el sacerdocio.',
  ep:'En su Arte nuevo de hacer comedias (1609) defiende un teatro para el público: tres actos, mezcla de lo trágico y lo cómico, versos variados según la situación y el honor como motor de la acción.',
  dato:'Decía haber escrito más de mil quinientas comedias; hoy se conservan unas cuatrocientas.',obras:['Fuenteovejuna','El perro del hortelano','El caballero de Olmedo','Arte nuevo de hacer comedias','La Dorotea'],
  pt:{g:'m',s:'#efc6a4',h:'entradas',hc:'#3a2416',f:'perilla',c:'#9b3fd1',k:'gola',bg:'#bdf0fb'}},
 tirso:{n:'Tirso de Molina',a:1579,b:1648,lugar:'Madrid, 1579 – Almazán, 1648',mc:'bar',mn:'Siglo de Oro',
  bio:'Fray Gabriel Téllez, fraile mercedario, escribió con el seudónimo de Tirso de Molina. Es el autor tradicional de El burlador de Sevilla, la obra que creó el mito de don Juan, aunque algunos estudiosos la atribuyen a Andrés de Claramonte.',
  ep:'El teatro barroco convierte en espectáculo las preguntas morales de la época: el honor, el castigo, la salvación del alma. Don Juan desafía a todos, hasta a los muertos, y confía en que siempre tendrá tiempo para arrepentirse.',
  dato:'Don Juan Tenorio, de José Zorrilla (1844), retoma su personaje y todavía se representa en noviembre en muchos teatros.',obras:['El burlador de Sevilla','Don Gil de las calzas verdes','El vergonzoso en palacio'],
  pt:{g:'m',s:'#efc8a8',h:'capucha',hc:'#4a3020',c:'#f5f0e6',k:'habito',bg:'#ffd0d6'}},
 avellaneda:{n:'Gertrudis Gómez de Avellaneda',a:1814,b:1873,lugar:'Puerto Príncipe (Cuba), 1814 – Madrid, 1873',mc:'rom',
  bio:'Nació en Cuba y llegó a España en 1836. Fue poeta, dramaturga y novelista de enorme éxito: su novela Sab (1841) critica la esclavitud y es una de las primeras novelas antiesclavistas en español.',
  ep:'El Romanticismo pone en el centro al yo, la pasión, la libertad y la nostalgia. Muchas escritoras publican por primera vez, pero la crítica las trata con condescendencia.',
  dato:'En 1853 la Real Academia Española rechazó su candidatura porque era mujer.',obras:['Sab (1841)','Poesías (1841)','Baltasar (drama)','Dos mujeres'],
  pt:{g:'f',s:'#f0cba9',h:'tirabuzones',hc:'#2e1b10',c:'#ff7a00',k:'escote',bg:'#bdf0fb',x:['pendientes']}},
 rosalia:{n:'Rosalía de Castro',a:1837,b:1885,lugar:'Santiago de Compostela, 1837 – Padrón, 1885',mc:'rom',mn:'Posromanticismo',
  bio:'Es la gran figura del Rexurdimento, el renacimiento de la literatura en gallego, con Cantares gallegos (1863) y Follas novas (1880). En castellano escribió En las orillas del Sar (1884), uno de los libros que anuncian la poesía moderna.',
  ep:'Galicia vive la pobreza y la emigración a América. Rosalía da voz a las mujeres que se quedan, a la tierra y a la saudade, y renueva el verso con ritmos nuevos.',
  dato:'El 17 de mayo se celebra el Día de las Letras Gallegas, en recuerdo de la fecha de Cantares gallegos.',obras:['Cantares gallegos (1863)','Follas novas (1880)','En las orillas del Sar (1884)'],
  pt:{g:'f',s:'#f2d2b8',h:'recogido',hc:'#3a2416',c:'#14a85f',k:'alto',bg:'#ffe14d'}},
 pardobazan:{n:'Emilia Pardo Bazán',a:1851,b:1921,lugar:'A Coruña, 1851 – Madrid, 1921',mc:'real',
  bio:'Novelista, cuentista, periodista y crítica, introdujo en España el debate sobre el Naturalismo con La cuestión palpitante (1883). Escribió Los pazos de Ulloa (1886) y cientos de cuentos, y defendió toda su vida la educación de las mujeres.',
  ep:'El Realismo y el Naturalismo quieren retratar la sociedad con la precisión de la ciencia: el ambiente, la herencia, la pobreza, la violencia. Sus cuentos sobre la Galicia rural denuncian la vida de las mujeres del campo.',
  dato:'En 1916 fue la primera mujer catedrática de universidad en España.',obras:['Los pazos de Ulloa (1886)','La madre naturaleza (1887)','Insolación (1889)','Cuentos de la tierra'],
  pt:{g:'f',s:'#f0caa8',h:'recogido',hc:'#5a3a24',c:'#9b3fd1',k:'alto',bg:'#ffc2dc',x:['pendientes']}},
 zamudio:{n:'Adela Zamudio',a:1854,b:1928,lugar:'Cochabamba, 1854 – Cochabamba, 1928',mc:'rom',mn:'Romanticismo tardío',
  bio:'Poeta, narradora y maestra boliviana, firmó sus primeros versos con el seudónimo de Soledad. Defendió la educación laica y los derechos de las mujeres, y dirigió escuelas para niñas en Cochabamba.',
  ep:'A finales del siglo XIX las nuevas repúblicas discuten quién es ciudadano: las mujeres no votan ni pueden estudiar en la universidad. La poesía se convierte en una tribuna para pedir igualdad.',
  dato:'En Bolivia, el 11 de octubre, día de su nacimiento, es el Día de la Mujer Boliviana.',obras:['Ensayos poéticos (1887)','Íntimas (novela, 1913)','Ráfagas (1914)'],
  pt:{g:'f',s:'#e6b994',h:'recogido',hc:'#2e1b10',c:'#00a3c4',k:'alto',bg:'#ffe14d',x:['gafas']}},
 urena:{n:'Salomé Ureña',a:1850,b:1897,lugar:'Santo Domingo, 1850 – Santo Domingo, 1897',mc:'rom',
  bio:'Es la gran poeta nacional de la República Dominicana. En 1881 fundó el Instituto de Señoritas, el primer centro de enseñanza secundaria y normal para mujeres del país, y formó a las primeras maestras normales.',
  ep:'La joven república vive guerras y dictaduras. Ureña escribe poemas cívicos sobre la patria, el progreso y la educación, y también poemas íntimos sobre su familia.',
  dato:'Mi Pedro, dedicado a su hijo Pedro Henríquez Ureña, fue uno de los últimos poemas que escribió.',obras:['Poesías (1880)','La fe en el porvenir','Mi Pedro (1897)'],
  pt:{g:'f',s:'#c99068',h:'recogido',hc:'#1f140c',c:'#e4002b',k:'alto',bg:'#bdf0fb',x:['pendientes']}},
 matto:{n:'Clorinda Matto de Turner',a:1852,b:1909,lugar:'Cuzco, 1852 – Buenos Aires, 1909',mc:'real',
  bio:'Periodista, editora y novelista peruana, dirigió El Perú Ilustrado y fundó su propia imprenta. Su novela Aves sin nido (1889) denuncia los abusos contra los indígenas en los Andes y es una de las primeras novelas indigenistas.',
  ep:'Tras la Guerra del Pacífico, Perú busca reconstruirse. Los escritores realistas creen que la novela puede cambiar la sociedad si muestra sus vicios con la exactitud de una fotografía.',
  dato:'En 1895 una turba saqueó su casa y su imprenta en Lima, y tuvo que exiliarse en Argentina.',obras:['Aves sin nido (1889)','Índole (1891)','Herencia (1895)','Tradiciones cuzqueñas'],
  pt:{g:'f',s:'#ecc3a0',h:'recogido',hc:'#2e1b10',c:'#ff7a00',k:'alto',bg:'#ffd0d6',x:['broche']}},
 agustini:{n:'Delmira Agustini',a:1886,b:1914,lugar:'Montevideo, 1886 – Montevideo, 1914',mc:'mod',
  bio:'Publicó El libro blanco (1907), Cantos de la mañana (1910) y Los cálices vacíos (1913). Su poesía habla del deseo femenino con una audacia que escandalizó a la sociedad de su tiempo. Su exmarido la asesinó en 1914.',
  ep:'El Modernismo busca la belleza en la música del verso, en los símbolos y en lo exótico. Agustini toma ese lenguaje y lo pone al servicio de una voz de mujer que desea.',
  dato:'Rubén Darío escribió unas palabras de presentación para Los cálices vacíos.',obras:['El libro blanco (1907)','Cantos de la mañana (1910)','Los cálices vacíos (1913)'],
  pt:{g:'f',s:'#f3d4bb',h:'lazo',hc:'#c98a3a',c:'#ff3d8b',k:'escote',bg:'#bdf0fb'}},
 mistral:{n:'Gabriela Mistral',a:1889,b:1957,lugar:'Vicuña (Chile), 1889 – Nueva York, 1957',mc:'posm',
  bio:'Lucila Godoy Alcayaga fue maestra rural antes de ser poeta, diplomática y defensora de la infancia. Escribió Desolación (1922), Ternura (1924), Tala (1938) y Lagar (1954).',
  ep:'Después del Modernismo, la poesía busca una lengua más sencilla y honda. Mistral escribe rondas y canciones de cuna que se cantan en las escuelas de toda América.',
  dato:'En 1945 fue la primera persona de América Latina en recibir el Premio Nobel de Literatura.',obras:['Desolación (1922)','Ternura (1924)','Tala (1938)','Lagar (1954)'],
  pt:{g:'f',s:'#ddb08a',h:'corto_f',hc:'#6b5a4a',c:'#00a3c4',k:'camisa',bg:'#ffe14d'}},
 ibarbourou:{n:'Juana de Ibarbourou',a:1892,b:1979,lugar:'Melo (Uruguay), 1892 – Montevideo, 1979',mc:'posm',
  bio:'Juana Fernández Morales publicó en 1919 Las lenguas de diamante, un libro de amor, cuerpo y naturaleza que la hizo famosa en todo el continente. Siguió escribiendo poesía y prosa durante sesenta años.',
  ep:'En el Río de la Plata de los años veinte, varias poetas (Storni, Agustini, Ibarbourou) hablan del cuerpo y del deseo con voz propia. La naturaleza es para Ibarbourou alegría y paso del tiempo.',
  dato:'En 1929 recibió en el Palacio Legislativo de Montevideo el título de «Juana de América».',obras:['Las lenguas de diamante (1919)','Raíz salvaje (1922)','La rosa de los vientos (1930)'],
  pt:{g:'f',s:'#f3d2b6',h:'melena',hc:'#2e1b10',c:'#14a85f',k:'escote',bg:'#ffc2dc',x:['flor']}},
 lorca:{n:'Federico García Lorca',a:1898,b:1936,lugar:'Fuente Vaqueros (Granada), 1898 – Víznar (Granada), 1936',mc:'n27',
  bio:'Poeta, dramaturgo, músico y dibujante, es el autor español más leído y traducido del siglo XX. Escribió Canciones (1927), Romancero gitano (1928) y Poeta en Nueva York, y tragedias como Bodas de sangre, Yerma y La casa de Bernarda Alba. Fue asesinado al comienzo de la Guerra Civil.',
  ep:'La Generación del 27 une tradición y vanguardia: el romance y la canción popular conviven con la metáfora más audaz. Granada, la luna, el caballo y la muerte vuelven una y otra vez en su obra.',
  dato:'Dirigió La Barraca, un teatro universitario que llevó obras de Lope y de Calderón a los pueblos de España.',obras:['Canciones (1927)','Romancero gitano (1928)','Poeta en Nueva York','Bodas de sangre','La casa de Bernarda Alba'],
  pt:{g:'m',s:'#e7b98f',h:'raya',hc:'#1f140c',c:'#e4002b',k:'corbata',bg:'#ffe14d',x:['cejas']}},
 neruda:{n:'Pablo Neruda',a:1904,b:1973,lugar:'Parral (Chile), 1904 – Santiago de Chile, 1973',mc:'van',
  bio:'Ricardo Eliécer Neftalí Reyes adoptó el seudónimo de Pablo Neruda. Con veinte años publicó Veinte poemas de amor y una canción desesperada (1924), uno de los libros de poesía más vendidos en español. Recibió el Premio Nobel en 1971.',
  ep:'Neruda recorre casi todo el siglo XX: el amor juvenil, el surrealismo de Residencia en la tierra, el compromiso político de Canto general y la sencillez de las Odas elementales.',
  dato:'En 1939 organizó el viaje del barco Winnipeg, que llevó a Chile a unos dos mil refugiados españoles.',obras:['Veinte poemas de amor y una canción desesperada (1924)','Residencia en la tierra','Canto general (1950)','Odas elementales'],
  pt:{g:'m',s:'#e3b48c',h:'gorra',hc:'#3a2416',c:'#00a3c4',k:'camisa',bg:'#ffc2dc'}},
 cortazar:{n:'Julio Cortázar',a:1914,b:1984,lugar:'Bruselas, 1914 – París, 1984',mc:'boom',
  bio:'Escritor argentino nacido en Bélgica, vivió en París desde 1951. Es un maestro del cuento fantástico (Bestiario, Final del juego) y autor de Rayuela (1963), una novela que se puede leer en más de un orden.',
  ep:'En los años sesenta, el Boom latinoamericano lleva a todo el mundo a García Márquez, Vargas Llosa, Fuentes y Cortázar. La novela experimenta con el tiempo, el punto de vista y el juego con el lector.',
  dato:'En Historias de cronopios y de famas (1962) incluyó unas instrucciones para llorar, para cantar o para subir una escalera.',obras:['Bestiario (1951)','Historias de cronopios y de famas (1962)','Rayuela (1963)','Final del juego'],
  pt:{g:'m',s:'#f0cbab',h:'corto',hc:'#2e1b10',f:'barba',c:'#ff7a00',k:'camisa',bg:'#bdf0fb'}},
 gabo:{n:'Gabriel García Márquez',a:1927,b:2014,lugar:'Aracataca (Colombia), 1927 – Ciudad de México, 2014',mc:'boom',
  bio:'Periodista antes que novelista, creó el mundo de Macondo y lo hizo universal con Cien años de soledad (1967). Escribió también Crónica de una muerte anunciada (1981) y El amor en los tiempos del cólera (1985). Recibió el Premio Nobel en 1982.',
  ep:'El realismo mágico cuenta lo extraordinario con la naturalidad de lo cotidiano: en Macondo llueve durante años y nadie se sorprende. Detrás de la magia están la historia de Colombia, las guerras civiles y las compañías bananeras.',
  dato:'Nunca dejó el periodismo: lo llamaba «el mejor oficio del mundo».',obras:['Cien años de soledad (1967)','Crónica de una muerte anunciada (1981)','El amor en los tiempos del cólera (1985)','Relato de un náufrago'],
  pt:{g:'m',s:'#d9a77f',h:'rizado',hc:'#2e1b10',f:'bigote',c:'#f5f0e6',k:'guayabera',bg:'#ffe14d'}}
});
Object.assign(AU.garcilaso,{pt:{g:'m',s:'#f0cba9',h:'corto',hc:'#6b4426',f:'barba',c:'#0091d5',k:'gola',bg:'#ffe14d'}});
Object.assign(AU.anon,{pt:{g:'m',s:'#e3b48c',h:'anon',hc:'#6b4426',c:'#ff7a00',k:'camisa',bg:'#ffd0d6'}});
Object.assign(AU.cervantes,{pt:{g:'m',s:'#efc6a4',h:'entradas',hc:'#8a6a4a',f:'perilla',c:'#9b3fd1',k:'gola',bg:'#bdf0fb'}});
Object.assign(AU.calderon,{pt:{g:'m',s:'#efc6a4',h:'ondas',hc:'#3a2416',f:'perilla',c:'#e4002b',k:'gola',bg:'#ffe14d',x:['cruz']}});
Object.assign(AU.sorjuana,{pt:{g:'f',s:'#f0cba9',h:'toca_j',hc:'#2e1b10',c:'#f5f0e6',k:'toca',bg:'#ffc2dc',x:['escudo']}});
Object.assign(AU.becquer,{pt:{g:'m',s:'#f0cfb3',h:'ondas',hc:'#2e1b10',f:'patillas',c:'#00a3c4',k:'pajarita',bg:'#ffe14d'}});
Object.assign(AU.marti,{pt:{g:'m',s:'#efc8a8',h:'entradas',hc:'#2e1b10',f:'bigote',c:'#e4002b',k:'pajarita',bg:'#bdf0fb'}});
Object.assign(AU.dario,{pt:{g:'m',s:'#cf9a70',h:'raya',hc:'#1f140c',f:'bigote',c:'#14a85f',k:'corbata',bg:'#ffc2dc'}});
Object.assign(AU.machado,{pt:{g:'m',s:'#efc8a8',h:'sombrero',hc:'#8a8070',c:'#9b3fd1',k:'corbata',bg:'#ffe14d'}});
Object.assign(AU.jrj,{pt:{g:'m',s:'#e9bf9a',h:'corto',hc:'#1f140c',f:'barba',c:'#0091d5',k:'corbata',bg:'#ffd0d6'}});
Object.assign(AU.storni,{pt:{g:'f',s:'#f3d4bb',h:'bob',hc:'#6b4426',c:'#ff3d8b',k:'camisa',bg:'#bdf0fb'}});
Object.assign(AU.vallejo,{pt:{g:'m',s:'#b98058',h:'rapado',hc:'#1f140c',c:'#ff7a00',k:'corbata',bg:'#ffe14d'}});
