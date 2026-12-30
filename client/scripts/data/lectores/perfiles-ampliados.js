/* ELEnautas · Profesores lectores: veintiocho perfiles más */
/* ===== v8: veintiocho perfiles más para profesores lectores ===== */
{const M=LECT.find(x=>x.id==='ma');if(M&&!M.cl.includes('ber'))M.cl.push('ber');}
const LP=(id,n,len,cl,cult,gram,fon,aula)=>LECT.push({id,n,len,cl,cult,gram,fon,aula});
const GSE='Ser identifica y clasifica; estar sitúa y describe estados: la etiqueta y el alfiler.',GSU='La nube del subjuntivo (no declarar) ordena los usos: quiero que, ojalá, cuando + futuro.',GGU='Gustar funciona al revés: la cosa es el sujeto (me gustan los libros).',GPR='Los pronombres átonos van delante del verbo conjugado: lo veo, se lo doy.',GPA='Imperfecto para la escena, indefinido para los hechos: la cámara dentro o fuera.',GAR='Sin artículos en la lengua del grupo: un presenta lo nuevo y el señala lo conocido.',GGE='Sin género en la lengua del grupo: cada nombre se aprende con el o la y con un color.';
LP('am','Armenia','armenio; muchas personas hablan también ruso',['hy','ru'],
 ['La tradición universitaria es exigente y valora la memoria y la gramática explícita.','La diáspora armenia en Argentina y Uruguay es un puente natural con el mundo hispano.','La hospitalidad y la mesa compartida son temas muy cercanos al grupo.'],
 {genero:GGE,articulo:'El artículo armenio va al final de la palabra; en español, delante.',serestar:GSE,gustar:'Դուր գալ funciona como gustar: aprovecha el paralelo.',pasados:'El armenio distingue aoristo e imperfecto: base para indefinido e imperfecto.',subjuntivo:'Որ + subjuntivo armenio se parece a que + subjuntivo.'},
 ['La r simple y la múltiple existen en armenio: ventaja.','La p, la t y la k españolas, sin aire.','La sílaba fuerte no siempre es la última.'],
 ['Proyecto sobre la comunidad armenia de Buenos Aires.','Refranes armenios y españoles comparados.']);
LP('ge','Georgia','georgiano; también ruso e inglés',['ka','ru'],
 ['Georgia tiene una tradición de hospitalidad muy marcada: los brindis (supra) dan pie a tareas orales.','El alfabeto propio hace muy visual la diferencia entre lenguas: empieza con lectura en voz alta.','La enseñanza valora la memoria y la recitación: aprovéchala con poesía.'],
 {genero:GGE,articulo:GAR,serestar:GSE,gustar:'მომწონს funciona como gustar, con la persona en dativo.',pasados:'El georgiano distingue aoristo e imperfecto: buena base.',pronombres:GPR},
 ['Cinco vocales como las españolas: ventaja.','La p, la t y la k sin glotalizar.','La j española suena como la ხ.'],
 ['Brindis en español a la manera de la supra georgiana.','Recitado de poemas de Lorca.']);
LP('tr','Turquía','turco y kurdo',['tr'],
 ['El español crece en universidades y en el turismo; muchos estudiantes buscan una lengua para trabajar.','El respeto al docente es alto: anima la participación con tareas en grupo.','Fiestas como el Ramadán y el Kurban Bayramı cambian el calendario.'],
 {genero:GGE,articulo:'Bir hace de un; el artículo definido es nuevo.',presente:'El verbo va al final en turco y en medio en español.',preposiciones:'Las posposiciones turcas se convierten en preposiciones delante del nombre.',serestar:GSE,subjuntivo:GSU},
 ['La c y la j no suenan como en turco.','Cinco de tus ocho vocales: sin ı, ö ni ü.','Las b, d y g suaves.'],
 ['Palabras comunes de origen árabe en turco y en español.','Simulaciones de turismo en Estambul o Capadocia.']);
LP('az','Azerbaiyán','azerí; también ruso',['az','ru'],
 ['La tradición académica valora la gramática explícita: combínala con mucha práctica oral.','El Novruz, en marzo, es la gran fiesta de la primavera: buen tema cultural.','La hospitalidad y la música (el mugam) dan pie a tareas culturales.'],
 {genero:GGE,articulo:'Bir hace de un; el definido es nuevo.',presente:'El verbo va al final en azerí y en medio en español.',serestar:GSE,gustar:'Xoşuma gəlir funciona como gustar.',subjuntivo:GSU},
 ['La x azerí es la j española: ventaja.','Cinco vocales, sin ə.','La r vibrante.'],
 ['Novruz y las fiestas de primavera del mundo hispano.','Música: mugam y flamenco, dos tradiciones de improvisación.']);
LP('ro','Rumanía','rumano',['ro'],
 ['El rumano es una lengua románica: el grupo reconoce muchísimas palabras desde el primer día.','La comunidad rumana en España es muy numerosa: un puente real para tareas y entrevistas.','Las telenovelas latinoamericanas fueron muy populares en Rumanía: un buen punto de partida.'],
 {genero:'El rumano tiene un tercer género, el neutro, que en plural se comporta como femenino: atención a los nombres que cambian.',articulo:'El artículo definido rumano va pegado al final (casa, casa-a): en español va delante.',serestar:GSE,pasados:'El rumano hablado usa sobre todo el perfecto compuesto: el indefinido español necesita práctica.',subjuntivo:'El conjuntivo rumano con să se parece al subjuntivo: vreau să vii, quiero que vengas.',pronombres:'Los pronombres átonos van delante del verbo, como en español: ventaja.'},
 ['La ă y la î no existen en español: vocales claras y abiertas.','La j de jamón se parece a la h rumana, pero más fuerte.','La rr múltiple pide práctica: tr-tr-tr.'],
 ['Falsos amigos entre el rumano y el español: lista colaborativa.','Proyecto: la comunidad rumana en España.']);
LP('rs','Serbia','serbio (alfabetos cirílico y latino)',['sr','hr','bs'],
 ['La cercanía de las lenguas eslavas meridionales permite usar materiales del croata y el bosnio.','La tradición académica valora la gramática explícita y la corrección.','Las telenovelas latinoamericanas fueron populares: muchas personas reconocen el español de América.'],
 {articulo:GAR,genero:'Tres géneros en serbio y dos en español: los neutros se reparten.',serestar:GSE,pasados:'El aspecto serbio ayuda: imperfectivo, imperfecto; perfectivo, indefinido.',tuusted:'Vi es la cortesía serbia; usted lleva el verbo en tercera persona.',subjuntivo:'Da + presente corresponde a que + subjuntivo.'},
 ['Cinco vocales gemelas.','La h serbia es la j española.','La c española nunca suena ц.'],
 ['Fragmentos de telenovelas para la entonación.','Refranes serbios y españoles.']);
LP('ph','Filipinas','filipino (tagalo), inglés, cebuano y otras lenguas',['tl','en'],
 ['Más de tres siglos de presencia española dejaron miles de palabras en las lenguas filipinas: un puente enorme para el vocabulario.','El inglés es lengua de la universidad; el alumnado suele ser plurilingüe.','La cortesía (po, opo) y el respeto a las personas mayores son centrales.'],
 {genero:'El tagalo no tiene género, aunque muchas palabras de origen español conservan -o y -a.',articulo:'Ang y ng marcan el foco, no la novedad: un y el se trabajan con imágenes.',presente:'Los números, los días y muchas palabras de la casa vienen del español: aprovéchalos.',serestar:GSE,gustar:'Gusto en tagalo significa querer: gusto ko → quiero; en español, me gusta.',pasados:GPA},
 ['Las vocales españolas son cinco; el tagalo tradicional usa tres.','La f y la v se pronuncian como en español: fiesta, vino.','La z y la c ante e, i.'],
 ['Palabras del tagalo que vienen del español: mesa, silya, kutsara, Lunes.','Comparar fiestas: Simbang Gabi y las Navidades hispanas.']);
LP('tn','Túnez','árabe tunecino y árabe estándar; francés',['ar','fr'],
 ['El francés es lengua de estudio habitual: úsalo para el léxico.','El Ramadán cambia los horarios y la energía del grupo.','Trata la religión y la política con prudencia y elige ejemplos cotidianos.'],
 {articulo:'El árabe tiene artículo definido y no indefinido: trabaja un y una.',serestar:'Sin verbo copulativo en presente árabe: recuerda ser o estar.',pasados:'La oposición árabe entre perfecto e imperfecto ayuda con los pasados.',preposiciones:'La a personal no existe en árabe ni en francés.',subjuntivo:'Que + subjuntivo, como que + subjonctif en francés.',pronombres:GPR},
 ['La e y la i, la o y la u distinguen palabras.','La p frente a la b.','La v suena como b.'],
 ['Cartago y la Hispania romana: historia común del Mediterráneo.','Palabras de origen árabe en español.']);
LP('lb','Líbano','árabe libanés; francés e inglés',['ar','fr','en'],
 ['Aulas trilingües: muchas personas pasan del árabe al francés y al inglés en la misma frase.','La diáspora libanesa en México, Argentina, Colombia o Brasil es un puente con el mundo hispano.','Las situaciones de crisis pueden afectar a la asistencia: planifica con flexibilidad.'],
 {articulo:'El árabe tiene definido y no indefinido: un y una, desde el principio.',serestar:GSE,pasados:'Perfecto e imperfecto árabes ayudan con los pasados.',subjuntivo:'Que + subjuntivo, como en francés.',preposiciones:'La a personal: veo a María.',gustar:GGU},
 ['La e y la i, la o y la u.','La p frente a la b.','La r múltiple se parece a la ر árabe.'],
 ['La comunidad libanesa en México y en Argentina.','Gastronomía: tacos al pastor y shawarma, una historia compartida.']);
LP('kz','Kazajistán','kazajo y ruso',['kk','ru'],
 ['El alumnado suele ser bilingüe kazajo-ruso: usa las dos fichas de contraste.','La tradición académica es formal y exigente.','El Nauryz, en marzo, celebra la primavera.'],
 {genero:'El kazajo no tiene género; el ruso tiene tres: el español, dos.',articulo:GAR,presente:'El verbo va al final en kazajo y en medio en español.',serestar:GSE,gustar:'Маған ұнайды funciona como gustar.',pasados:'El aspecto ruso ayuda: imperfectivo, imperfecto; perfectivo, indefinido.'},
 ['La х kazaja es la j española.','Cinco vocales.','La sílaba fuerte se mueve.'],
 ['Nauryz y las fiestas de primavera.','Estepas y pampas: dos paisajes, dos culturas ganaderas.']);
LP('bj','Benín','francés, fon, yoruba y otras lenguas',['fr','fon','yo'],
 ['El francés es la lengua escolar; muchas personas hablan además fon o yoruba.','Las clases pueden ser grandes y con pocos recursos: materiales impresos y juegos sin pantalla.','El saludo y el respeto a las personas mayores son esenciales.'],
 {genero:'El fon y el yoruba no tienen género; el francés sí: compara con el francés.',articulo:'El artículo francés va delante, como el español.',presente:'El verbo fon no cambia; el español marca la persona en la terminación.',serestar:GSE,subjuntivo:'Que + subjuntivo, como que + subjonctif.',pasados:'Passé composé e imparfait ayudan con indefinido e imperfecto.'},
 ['Las lenguas tonales dan sensibilidad a la melodía.','Las consonantes finales españolas.','La r múltiple.'],
 ['El vudú, la diáspora y la herencia africana en Cuba y Brasil.','Guinea Ecuatorial: el español en África.']);
LP('dz','Argelia','árabe argelino, amazige y francés',['ar','ber','fr'],
 ['Plurilingüismo: árabe, amazige y francés conviven en muchas familias.','El Ramadán cambia los horarios del curso.','Orán y el oeste del país tienen huellas de la presencia española: un tema de historia compartida.'],
 {articulo:'El árabe tiene definido y no indefinido; el amazige, ninguno: un y el, desde el principio.',genero:'El árabe y el amazige tienen dos géneros, como el español.',serestar:GSE,pasados:'El aspecto perfectivo e imperfectivo ayuda con los pasados.',subjuntivo:'Que + subjuntivo, como en francés.',preposiciones:'La a personal: veo a María.'},
 ['La e y la i, la o y la u.','La p frente a la b.','La v suena como b.'],
 ['Orán y la historia hispano-argelina.','Palabras de origen árabe en español.']);
LP('th','Tailandia','tailandés',['th'],
 ['Cuidar la imagen propia y ajena es importante: corrige en grupo y celebra los avances.','La cortesía y el respeto al docente marcan el aula; las preguntas abiertas cuestan al principio.','El Songkran, en abril, es el Año Nuevo tailandés.'],
 {genero:GGE,articulo:GAR,presente:'El verbo tailandés no cambia: tablas y ritmos para las terminaciones.',serestar:'เป็น y อยู่ se reparten casi como ser y estar: gran ventaja.',gustar:GGU,pasados:'El tailandés marca el pasado con palabras; el español, con la terminación.'},
 ['El español no tiene tonos.','La s, la l y la r finales.','La r y la l distinguen palabras.'],
 ['Songkran y las fiestas del agua.','Juegos de memoria con tarjetas ilustradas.']);
LP('al','Albania','albanés; muchas personas entienden italiano',['sq','it'],
 ['El italiano, muy presente por la televisión, ayuda con el léxico.','La tradición académica valora la gramática.','La hospitalidad (la besa, palabra dada) es un buen tema cultural.'],
 {articulo:'El artículo definido albanés va al final; en español, delante.',genero:'Dos géneros en albanés y en español, aunque no siempre coinciden.',serestar:GSE,gustar:'Më pëlqen funciona como me gusta.',subjuntivo:'Të + subjuntivo albanés equivale a que + subjuntivo.',pasados:'El aoristo y el imperfecto albaneses ayudan con los pasados.'},
 ['La th albanesa es la z de España.','Las dos erres existen en albanés.','Sin ë ni y.'],
 ['Palabras de origen latino comunes al albanés y al español.','La besa y la palabra de honor en el Siglo de Oro.']);
LP('mz','Mozambique','portugués, macua, changana y otras lenguas bantúes',['pt','vmw'],
 ['El portugués facilita la comprensión desde el primer día: trabaja la precisión y los falsos amigos.','Las clases pueden ser grandes y con pocos recursos.','La música (marrabenta) y la danza son grandes temas.'],
 {genero:'Muchos nombres cambian de género respecto al portugués: el viaje, la sangre.',articulo:'El portugués pone artículo con el posesivo; en español, mi libro.',gustar:'Gostar de frente a gustar: la cosa es el sujeto.',serestar:GSE,pronombres:GPR,futuro:'Quando eu for se dice cuando vaya.'},
 ['Cinco vocales sin nasalizar.','La e y la o finales suenan e y o.','La j española, fuerte.'],
 ['Marrabenta y cumbia: ritmos de baile comparados.','Guinea Ecuatorial: otro país africano de lengua ibérica.']);
LP('za','Sudáfrica','inglés, afrikáans, zulú, xhosa y otras lenguas oficiales',['en','af','zu'],
 ['Sudáfrica tiene doce lenguas oficiales: el aula suele ser plurilingüe.','El inglés es la lengua común de la universidad.','La historia del apartheid y de la reconciliación se trata con cuidado y respeto.'],
 {genero:'El inglés y el afrikáans no tienen género; las clases nominales del zulú sí tienen concordancia.',articulo:'Die y ’n afrikáans funcionan como el y un.',serestar:GSE,gustar:GGU,negacion:'La doble negación del afrikáans se parece a la española.',subjuntivo:GSU},
 ['La g afrikáans es la j española.','Cinco vocales, como en zulú.','La r vibrante.'],
 ['Nelson Mandela y figuras de reconciliación en América Latina.','Música: kwaito y reguetón.']);
LP('uzb','Uzbekistán','uzbeko y ruso',['uz','ru'],
 ['El alumnado suele hablar uzbeko y ruso: usa las dos fichas.','La Ruta de la Seda (Samarcanda, Bujará) conecta con al-Ándalus y Toledo.','El Navruz, en marzo, es la fiesta de la primavera.'],
 {genero:'El uzbeko no tiene género; el ruso, tres: el español, dos.',articulo:GAR,presente:'El verbo va al final en uzbeko.',serestar:GSE,gustar:'Menga yoqadi funciona como gustar.',pasados:GPA},
 ['La x uzbeka es la j española.','Cinco vocales, sin oʻ.','La sílaba fuerte se mueve.'],
 ['Samarcanda y Toledo: ciudades de traductores.','Recetas: plov y paella.']);
LP('ba','Bosnia y Herzegovina','bosnio, croata y serbio',['bs','hr','sr'],
 ['Tres lenguas muy cercanas conviven en el aula: deja que cada estudiante use su referencia.','El pasado reciente del país se trata con cuidado y respeto.','Sarajevo tiene huella sefardí: el judeoespañol es un puente fascinante.'],
 {articulo:GAR,genero:'Tres géneros en bosnio y dos en español.',serestar:GSE,pasados:'El aspecto ayuda: imperfectivo, imperfecto; perfectivo, indefinido.',tuusted:'Vi va en segunda persona del plural; usted, en tercera.',subjuntivo:'Da + presente corresponde a que + subjuntivo.'},
 ['Cinco vocales gemelas.','La h es la j española.','La ñ es tu nj.'],
 ['El judeoespañol de Sarajevo y la Hagadá de Sarajevo.','Canciones sefardíes.']);
LP('gn','Guinea','francés, pular, malinké y susu',['fr','ff'],
 ['El francés es la lengua escolar; muchas personas hablan pular, malinké o susu.','Las clases pueden ser numerosas: juegos sin pantalla y materiales impresos.','El saludo y el respeto a las personas mayores son esenciales.'],
 {genero:'Las clases nominales del pular funcionan como un género con muchos grupos.',articulo:'El artículo francés va delante, como el español.',serestar:GSE,pasados:'Passé composé e imparfait ayudan con indefinido e imperfecto.',subjuntivo:'Que + subjuntivo, como que + subjonctif.',presente:'La persona va en la terminación del verbo.'},
 ['La ñ ya existe en pular.','Sin vocales largas.','La j española, fuerte.'],
 ['No confundir: Guinea, Guinea-Bisáu y Guinea Ecuatorial, la de lengua española.','Canciones con ritmo para conjugar.']);
LP('vn','Vietnam','vietnamita',['vi'],
 ['El respeto al docente y la armonía del grupo son importantes: empieza con trabajo en parejas.','El Tết, Año Nuevo lunar, marca el calendario.','La tradición escolar valora la memoria: combínala con tareas orales.'],
 {genero:GGE,articulo:'Los clasificadores no indican lo nuevo y lo conocido: un y el con imágenes.',presente:'El verbo vietnamita no cambia: tablas y ritmos.',serestar:'Là y ở se reparten como ser y estar: gran ventaja.',gustar:GGU,pasados:'Đã y đang ayudan con el indefinido y estar + gerundio.'},
 ['El español no tiene tonos.','La kh vietnamita es la j española.','La s final y los grupos de consonantes.'],
 ['El Tết y la Nochevieja hispana.','Café vietnamita y café colombiano.']);
LP('jo','Jordania','árabe jordano y árabe estándar; inglés',['ar','en'],
 ['El inglés es lengua académica frecuente: úsalo como puente.','El Ramadán y las fiestas del Eid cambian el ritmo.','Hay estudiantes de origen palestino, sirio o iraquí: cuida el clima del aula.'],
 {articulo:'El árabe tiene definido y no indefinido: un y una.',serestar:'Sin verbo copulativo en presente: recuerda ser o estar.',pasados:'Perfecto e imperfecto árabes ayudan con los pasados.',subjuntivo:'أن + subjuntivo se parece a que + subjuntivo.',pronombres:GPR,preguntas:'La entonación basta para preguntar.'},
 ['La e y la i, la o y la u.','La p frente a la b.','La v suena como b.'],
 ['Petra y las ciudades excavadas en la roca del mundo hispano.','Palabras de origen árabe en español.']);
LP('bg','Bulgaria','búlgaro',['bg'],
 ['La tradición académica es exigente; el español es una lengua muy estudiada en institutos bilingües.','El 24 de mayo se celebra el alfabeto cirílico y la cultura escrita.','Las telenovelas latinoamericanas fueron muy populares.'],
 {articulo:'El artículo definido búlgaro va al final (книгата); en español, delante.',genero:'Tres géneros en búlgaro y dos en español.',serestar:GSE,pasados:'El búlgaro distingue aoristo e imperfecto: una gran ventaja.',subjuntivo:'Да + presente corresponde a que + subjuntivo.',tuusted:'Вие va en segunda persona del plural; usted, en tercera.'},
 ['Cinco vocales: sin ъ.','La х búlgara es la j española.','Las vocales átonas no se reducen.'],
 ['El 24 de mayo y el Día del Libro hispano.','Refranes búlgaros y españoles.']);
LP('sn','Senegal','francés, wólof, pular, serer y diola',['fr','wo','ff'],
 ['El wólof es la lengua común de la calle y el francés la de la escuela.','La teranga (hospitalidad senegalesa) es un gran tema de conversación.','Las clases pueden ser numerosas: juegos sin pantalla.'],
 {genero:'El wólof tiene clases, no género: el francés ayuda con el y la.',articulo:'El determinante wólof va detrás del nombre; el español, delante.',serestar:GSE,presente:'La persona va en la terminación del verbo español.',pasados:'Passé composé e imparfait ayudan con los pasados.',subjuntivo:'Que + subjuntivo, como en francés.'},
 ['La x wólof es la j española.','La ñ ya existe en wólof.','Sin vocales largas.'],
 ['Teranga y hospitalidad hispana.','La salsa en Senegal: la orquesta Baobab y la música cubana.']);
LP('na','Namibia','inglés, afrikáans, oshiwambo y otras lenguas',['en','af','osh'],
 ['El inglés es la lengua oficial; en casa se hablan oshiwambo, afrikáans y otras lenguas.','Clases plurilingües: deja que cada estudiante use su referencia.','Los paisajes del desierto de Namib conectan con el de Atacama.'],
 {genero:'Las clases nominales del oshiwambo tienen concordancia, como el género español.',articulo:'Die y ’n afrikáans funcionan como el y un.',serestar:GSE,gustar:GGU,negacion:'La doble negación del afrikáans se parece a la española.',subjuntivo:GSU},
 ['Cinco vocales estables.','La r vibrante.','La g afrikáans es la j española.'],
 ['Namib y Atacama: dos desiertos costeros.','Música coral y canción popular.']);
LP('hk','Hong Kong','cantonés, inglés y mandarín',['yue','en','zh'],
 ['Aulas trilingües: el inglés es muchas veces la lengua de referencia.','El ritmo de estudio es intenso y orientado a los exámenes: deja claros los objetivos.','El Año Nuevo lunar y el Festival del Medio Otoño marcan el calendario.'],
 {genero:GGE,articulo:GAR,serestar:'係 identifica, como ser; 喺 sitúa, como estar.',presente:'El verbo cantonés no cambia: tablas y ritmos.',pasados:'咗 marca lo terminado: hecho completo del indefinido.',subjuntivo:GSU},
 ['El español no tiene tonos.','Las consonantes finales: s, l, r.','La r y la l distinguen palabras.'],
 ['El Medio Otoño y las fiestas de la cosecha.','Cine de Hong Kong y cine mexicano: géneros populares.']);
LP('be','Bélgica','neerlandés, francés y alemán',['nl','fr','de'],
 ['País plurilingüe: el grupo puede tener el neerlandés o el francés como lengua principal.','La comunidad hispana de Bruselas, ligada a las instituciones europeas, ofrece muchos recursos.','La historia común (Flandes y la monarquía hispánica) es un tema cultural.'],
 {serestar:'Zijn y être cubren ser y estar.',presente:'El neerlandés y el francés necesitan el sujeto; el español lo omite.',pasados:'El perfecto neerlandés y el passé composé cubren el indefinido: ayer comí.',subjuntivo:'Que + subjuntivo, como que + subjonctif.',gustar:'Houden van y aimer tienen a la persona como sujeto.',preposiciones:'La a personal no existe en neerlandés ni en francés.'},
 ['La r española, con la punta de la lengua.','Las vocales sin diptongar.','La j española, fuerte.'],
 ['Flandes en el Siglo de Oro: los tercios y la pintura.','Bruselas hispana: rutas por el barrio europeo.']);
LP('hu','Hungría','húngaro',['hu'],
 ['La tradición académica es exigente y valora la gramática.','El español es una lengua elegida en institutos bilingües.','El 15 de marzo y el 20 de agosto son fiestas nacionales.'],
 {genero:'El húngaro no tiene género: el o la con cada nombre.',articulo:'A, az y egy funcionan como el y un: ventaja.',tuusted:'Ön va en tercera persona, como usted: gran ventaja.',preposiciones:'Los sufijos húngaros se convierten en preposiciones delante del nombre.',serestar:GSE,gustar:'Tetszik funciona como gustar.'},
 ['La fuerza no siempre va en la primera sílaba.','La s española es tu sz.','Sin vocales largas.'],
 ['Sílaba fuerte: concurso de palabras con tilde.','Música: zarzuela y opereta.']);
LP('mr','Mauritania','árabe hassanía, francés, pulaar, wólof y soninké',['ar','fr','ff','wo'],
 ['Sociedad plurilingüe: el hassanía y el francés conviven con lenguas africanas.','El Ramadán cambia los horarios.','La cercanía de Canarias da al español una presencia especial en la costa.'],
 {articulo:'El árabe tiene definido y no indefinido: un y una.',serestar:'Sin verbo copulativo en presente árabe: ser o estar.',pasados:'Perfecto e imperfecto árabes ayudan.',genero:'El árabe tiene dos géneros, aunque no siempre coinciden.',subjuntivo:'Que + subjuntivo, como en francés.',preposiciones:'La a personal: veo a María.'},
 ['La e y la i, la o y la u.','La p frente a la b.','La x wólof y la خ árabe se parecen a la j.'],
 ['Canarias y Mauritania: pesca, comercio y música.','Poesía oral hassanía y romances.']);
