/* ELEnautas · Literatura de Guinea Ecuatorial */
/* ===== Literatura de Guinea Ecuatorial ===== */
const GQE=[
['La palabra antes de la escritura','#9b3fd1','Las literaturas fang, bubi, ndowé, annobonesa y bisió fueron durante siglos orales. El mvet fang es a la vez un instrumento, una arpa-cítara, y un género épico: el cantor narra durante horas la guerra entre los inmortales de Engong y los mortales. Los cuentos de animales, los proverbios y los cantos rituales siguen vivos y aparecen en la obra de muchos autores actuales.'],
['La época colonial','#e4002b','Durante la colonia española se publican revistas misioneras como La Guinea Española. En 1953 aparece Cuando los combes luchaban, de Leoncio Evita, considerada la primera novela escrita por un autor guineano; en 1962, Una lanza por el boabí, de Daniel Jones Mathama.'],
['Los años del silencio (1968–1979)','#2a2340','Tras la independencia, la dictadura de Francisco Macías obliga a muchos intelectuales al exilio y apenas se publica en el país. La crítica habla de «los años del silencio».'],
['Exilio y diáspora','#00a3c4','Desde España y otros países, la generación del exilio escribe sobre la identidad, la memoria colonial y la dictadura. En 1984 Donato Ndongo publica una antología fundamental de la literatura guineana.'],
['La literatura hispanoafricana hoy','#14b86a','Narradoras, poetas y dramaturgos jóvenes escriben sobre la vida urbana, el género, la diversidad sexual y la tradición. Guinea Ecuatorial es el único país de África con el español como lengua oficial, y su literatura amplía el mapa de la lengua.']];
const GQA=[
['Leoncio Evita','Cuando los combes luchaban (1953)','Novela','Retrata a los combes, un pueblo de la costa, en tiempos de la colonización; es la primera novela escrita por un autor guineano.','#e4002b'],
['Daniel Jones Mathama','Una lanza por el boabí (1962)','Novela','Un hijo de familia bubi cuenta su educación entre la tradición de la isla y la formación en Europa.','#e4002b'],
['Raquel Ilombé','Ceiba (1978)','Poesía','Su libro de poemas, publicado en Madrid, es uno de los primeros firmados por una mujer guineana.','#00a3c4'],
['Juan Balboa Boneke','¿Dónde estás, Guinea? (1978)','Poesía y ensayo','Poeta del exilio, escribe sobre la nostalgia y la reconstrucción de la identidad bubi y guineana.','#00a3c4'],
['María Nsue Angüe','Ekomo (1985)','Novela','Nnanga cuenta el viaje con su marido enfermo por la selva: tradición fang, voz femenina y crisis de un mundo. Es la primera novela de una autora guineana.','#9b3fd1'],
['Donato Ndongo','Las tinieblas de tu memoria negra (1987), Los poderes de la tempestad (1997), El metro (2007)','Novela, ensayo y antologías','Narrador, periodista y antólogo; su trilogía recorre la infancia colonial, la dictadura y la emigración hacia Europa.','#9b3fd1'],
['Francisco Zamora Loboch','Cómo ser negro y no morir en Aravaca (1994)','Ensayo y poesía','Con humor y crítica, reflexiona sobre el racismo cotidiano en la España de los años noventa.','#00a3c4'],
['Joaquín Mbomío Bacheng','El párroco de Niefang (1996)','Novela','Sátira sobre el poder religioso y político en una pequeña ciudad guineana.','#ff7a00'],
['Juan Tomás Ávila Laurel','Arde el monte de noche (2009)','Novela, poesía y teatro','Un niño de la isla de Annobón cuenta la vida de una comunidad aislada; Ávila Laurel es una de las voces más críticas y prolíficas.','#ff7a00'],
['Guillermina Mekuy','El llanto de la perra (2005)','Novela','Una joven narra su descubrimiento del deseo y de la libertad.','#14b86a'],
['César Mba Abogo','El porteador de Marlow (2007)','Cuento y poesía','Textos sobre la diáspora africana en Europa que dialogan con El corazón de las tinieblas de Conrad.','#14b86a'],
['Trifonia Melibea Obono','La bastarda (2016)','Novela','Una adolescente fang busca a su padre y descubre a quienes viven fuera de las normas: la primera novela de una autora guineana traducida al inglés.','#14b86a'],
['Justo Bolekia Boleká','poesía y ensayo','Poesía, lingüística y ensayo','Poeta y lingüista bubi, profesor en España, estudia las lenguas y las culturas de su país.','#00a3c4']];
const GQEJ=[{t:'choice',tit:'Literatura de Guinea Ecuatorial',hint:'Repasa las fichas.',items:[
 {q:'¿Cuál se considera la primera novela de un autor guineano?',o:['Cuando los combes luchaban','Ekomo','La bastarda'],c:0,fb:'Leoncio Evita, 1953.'},
 {q:'Ekomo es la primera novela de...',o:['una autora guineana','un autor cubano','un misionero español'],c:0,fb:'María Nsue Angüe, 1985.'},
 {q:'El mvet es...',o:['un instrumento y un género épico fang','una novela','un baile bubi'],c:0,fb:'Une música y epopeya.'},
 {q:'Los «años del silencio» se refieren a...',o:['la dictadura de Macías','la época romana','el siglo XXI'],c:0,fb:'1968–1979.'},
 {q:'Arde el monte de noche transcurre en...',o:['la isla de Annobón','Madrid','Bioko'],c:0,fb:'Juan Tomás Ávila Laurel, 2009.'}]},
 {t:'order',tit:'Ordena la historia de esta literatura',lines:['La tradición oral del mvet.','Cuando los combes luchaban (1953).','Los años del silencio (1968–1979).','Las tinieblas de tu memoria negra (1987).','La bastarda (2016).'],fb:'De la palabra oral a la novela del siglo XXI.'}];
