/* ELEnautas · Cómics en español: 42 obras, 5 temas culturales y 10 ejercicios por página */
/* Derechos: solo datos, resúmenes propios, expresiones explicadas y enlaces a fuentes enciclopédicas o editoriales.
   No se reproducen viñetas, imágenes ni textos de las obras. Las ilustraciones de la sección son SVG originales
   con el elenco de ELEnautas (sections/comics/comics.js). Memín Pinguín se ha dejado fuera a propósito
   por su representación racista de un niño afromexicano. */
const COM=[],COMT=[];
(()=>{
/* ---------- utilidades internas (no salen de este archivo) ---------- */
const rng=seed=>{let s=(seed%2147483646)+1;return ()=>(s=s*16807%2147483647)/2147483647};
const hh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))%2147483647;return h||1};
const mix=(a,r)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P=s=>'<p>'+E(s)+'</p>';
const YT=q=>(typeof yt==='function'?yt(q):'https://www.youtube.com/results?search_query='+encodeURIComponent(q));
const RAW=[],RAWT=[];
const W=o=>RAW.push(o),T=o=>RAWT.push(o);
/* ---------- onomatopeyas para relacionar (cada obra recibe un grupo) ---------- */
const ONO={
 zas:['¡Zas!','golpe rápido o bofetada'],plaf:['¡Plaf!','caída o golpe contra el suelo'],nam:['¡Ñam, ñam!','comer con muchas ganas'],glups:['¡Glups!','tragar saliva por miedo o sorpresa'],
 pum:['¡Pum!','golpe fuerte o explosión'],toc:['¡Toc, toc!','llamar a la puerta'],achis:['¡Achís!','estornudo'],zzz:['¡Zzz!','dormir profundamente'],
 crac:['¡Crac!','algo que se rompe'],ring:['¡Riiing!','suena el teléfono o el timbre'],splash:['¡Splash!','caer al agua'],muac:['¡Muac!','dar un beso'],
 brrr:['¡Brrr!','tener mucho frío'],puaj:['¡Puaj!','sentir asco'],buaaa:['¡Buaaa!','llorar'],grrr:['¡Grrr!','estar muy enfadado'],
 jaja:['¡Jajaja!','reírse'],uf:['¡Uf!','cansancio o alivio'],clic:['¡Clic!','pulsar un botón o un interruptor'],plop:['¡Plop!','caerse de espaldas ante un final absurdo'],
 guau:['¡Guau!','ladrido de un perro'],miau:['¡Miau!','maullido de un gato']};
const ONOS=[['zas','plaf','nam','glups'],['pum','toc','achis','zzz'],['crac','ring','splash','muac'],['brrr','puaj','buaaa','zas'],['nam','grrr','jaja','plaf'],['glups','uf','clic','toc']];
/* ---------- piezas de los ejercicios (formato del motor x30) ---------- */
const mc=(lab,ins,q,o,exp,r)=>{const m=mix(o,r);return {lab,ins,q:E(q),o:m,c:m.indexOf(o[0]),ex:P(exp)}};
const mt=(lab,ins,pairs,r,tail)=>{const R=mix(pairs.map(p=>p[1]),r);return {ty:'mt',lab,ins,L:pairs.map(p=>p[0]),R,c:pairs.map(p=>R.indexOf(p[1])),ex:'<ul>'+pairs.map(p=>'<li><b>'+E(p[0])+'</b>: '+E(p[1])+'</li>').join('')+'</ul>'+(tail||'')}};
const gp=(g)=>({ty:'gp',lab:'Completa',ins:'Escribe la palabra que falta.',q:E(g[0]).replace('___','_____'),a:g[1],hn:g[1][0].length+(/^\d+$/.test(g[1][0])?' cifras':' letras'),ex:P(g[2])});
const cl=(c,r)=>({ty:'cl',lab:'Clasifica',ins:'Arrastra cada elemento a su caja. También puedes tocar un elemento y después la caja.',bx:[c[0],c[1]],w:mix(c[2].map(x=>[x,1]).concat(c[3].map(x=>[x,2])),r),ans:c[0]+': '+c[2].join(', ')+' / '+c[1]+': '+c[3].join(', '),ex:'<p><b>'+E(c[0])+':</b> '+E(c[2].join(', '))+'.</p><p><b>'+E(c[1])+':</b> '+E(c[3].join(', '))+'.</p>'+(c[4]?P(c[4]):'')});
const TOK=s=>s.split(' ').map(w=>w.replace(/^[¿¡«"“(]+|[.,;:!?»"”)]+$/g,'')).filter(Boolean);
const ordena=(o,r)=>{const txt=[o.resumen,o.importancia,o.curiosidad].join(' '),F=txt.split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(s=>/[.!?]$/.test(s)&&!/^[¿¡]/.test(s));
 let S=F.filter(s=>!/[;:—()«»"’]/.test(s)).map(s=>[s,TOK(s)]).filter(x=>x[1].length>=5&&x[1].length<=11);
 if(!S.length)S=F.filter(s=>!/[;:—()"’]/.test(s)).map(s=>[s,TOK(s)]).filter(x=>x[1].length>=5&&x[1].length<=14);
 if(!S.length)S=F.filter(s=>!/[;:—()"’]/.test(s)).map(s=>[s,TOK(s)]).filter(x=>x[1].length>=5&&x[1].length<=16);
 if(!S.length)return null;S.sort((a,b)=>Math.abs(a[1].length-8)-Math.abs(b[1].length-8));const [s,t]=S[hh(o.id+'or')%Math.min(3,S.length)];
 const names=new Set();[o.t,o.autor,(o.personajes||[]).join(' '),o.pais].join(' ').split(/[\s,()]+/).forEach(w=>{if(/^[A-ZÁÉÍÓÚÑ]/.test(w))names.add(w.replace(/[.,;:«»]/g,''))});txt.split(/\s+/).forEach((w,k,a)=>{if(k>0&&!/[.!?]$/.test(a[k-1])&&/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(w))names.add(w.replace(/[.,;:«»!?]/g,''))});
 const tk=t.map((w,k)=>k===0&&!names.has(w)?w.charAt(0).toLowerCase()+w.slice(1):w);
 return {ty:'or',lab:'Ordena la frase',ins:'Ordena las palabras para formar una frase de esta página.',w:mix(tk,r),ans:tk.join(' '),ex:'<p>La frase es «'+E(s)+'»</p><p>En español el orden más frecuente es sujeto, verbo y complementos, pero puede cambiar para destacar la información nueva.</p>'}};
const BIG=lv=>/^C/.test(lv)?[60,150,2]:/^B/.test(lv)?[45,120,1]:[25,90,0];
const bocadillos=(q,lv)=>{const b=BIG(lv);return {ty:'pr',lab:'Escribe los bocadillos',ins:'Expresión escrita · '+lv,q:E(q),mn:b[0],mx:b[1],cn:b[2],
 ck:['He escrito un texto para cada bocadillo y está claro quién habla.','He usado al menos una onomatopeya o una exclamación.','He revisado los signos de apertura y cierre (¿…? y ¡…!).','He leído los bocadillos en voz alta y suenan naturales.'],
 ex:'<p><b>Consejos.</b> En un bocadillo caben pocas palabras. Usa frases cortas, expresivas y con los signos de interrogación y exclamación de apertura y cierre. La cartela, el recuadro del narrador, sirve para situar la escena («Al día siguiente…», «Mientras tanto…»).</p><p class="mini">Puedes dibujar tu tira en el <a href="#com-taller">Taller de viñetas</a> y pedir a tu profesor o a Eñe, el asistente, que revise el texto.</p>'}};
const video=(t,q)=>({ty:'vd',lab:'Vídeo',ins:'Vídeo con guía de visionado',q:'Busca un vídeo sobre «'+E(t)+'» y míralo con esta guía.',url:YT(q),
 ck:['En el primer visionado, anota en una frase de qué trata el vídeo.','En el segundo visionado, escribe tres datos nuevos sobre la obra o sobre quien la creó.','Copia dos palabras o expresiones nuevas y busca su significado.','Compara lo que dice el vídeo con el resumen de esta página.'],
 ex:'<p><b>Visionado activo.</b> El primer visionado sirve para la idea general y el segundo, para los detalles.</p><p class="mini">Los vídeos se abren en YouTube. Elige un canal fiable (una televisión pública, una biblioteca, una editorial o un festival de cómic) y evita los que suben obras completas sin permiso.</p>'});
const ONOTAIL='<p>Las onomatopeyas cambian de una lengua a otra. ¿Cómo suenan en la tuya?</p><p class="mini">Más en <a href="#com-tema-onomatopeyas">Onomatopeyas: ¿«achís» o «atchoo»?</a></p>';
const VOCTAIL='<p>Repite cada expresión en voz alta y escribe una frase con dos de ellas.</p>';

/* ================= Clásicos del tebeo español ================= */
W({id:'tbo',t:'TBO',autor:'Revista colectiva con muchos dibujantes',pais:'España',anio:1917,revista:'TBO, revista semanal de historietas (Barcelona)',lv:'A2',edad:'infantil',bloque:'clasicos_espana',mo:'revista',
 personajes:['La familia Ulises','muchas series de humor de distintos dibujantes'],
 resumen:'TBO fue una revista de historietas para niños que nació en Barcelona en 1917. Cada semana traía chistes, aventuras y series de muchos dibujantes distintos. Tuvo tanto éxito que su nombre se convirtió en una palabra nueva del español. Hoy, en España, un tebeo es una revista infantil de historietas, y mucha gente usa esta palabra para hablar de cualquier cómic.',
 importancia:'Es el origen de la palabra «tebeo», que la Real Academia Española incluyó en su diccionario en 1968. Pocas revistas han dado nombre a un género entero.',
 curiosidad:'Si lees «TBO» en voz alta, suena casi como «te veo». El origen exacto del título tiene varias versiones.',
 lengua:[['el tebeo','revista infantil de historietas','Viene de TBO y se usa sobre todo en España. «De pequeña leía tebeos en el pueblo».'],['más visto que el tebeo','muy conocido, nada original','Expresión coloquial de España. «Ese chiste está más visto que el tebeo».'],['la historieta','relato contado con viñetas','Es la palabra general en todo el mundo hispánico y la más usada en Argentina.'],['el quiosco','tienda pequeña de prensa en la calle','Allí se compraban los tebeos cada semana.']],
 fuente:'https://dle.rae.es/tebeo',
 actividades:{antes:'Pregunta cómo se dice «cómic» en las lenguas de la clase y si conocen palabras que nacieron de una marca o de un título.',durante:'Leed el resumen y subrayad las palabras relacionadas con la lectura (revista, historieta, chiste, serie). Pronunciad «TBO» letra a letra y comparadlo con «te veo».',despues:'Cada estudiante diseña la portada de una revista de historietas imaginaria cuyo nombre sean unas siglas y explica qué significan.'},
 q:[['¿Dónde nació la revista TBO?',['En Barcelona','En Madrid','En Buenos Aires'],'El resumen dice que nació en Barcelona en 1917.'],['¿Qué significa hoy «tebeo» en España?',['Una revista infantil de historietas','Un programa de televisión','Un tipo de quiosco'],'La palabra viene del título de la revista y hoy designa una revista infantil de historietas.']],
 gp:['La RAE incluyó la palabra «tebeo» en su diccionario en ___.',['1968'],'La palabra entró en el diccionario de la Real Academia Española en 1968, medio siglo después del primer número de la revista.'],
 cl:['Personas','Publicaciones',['dibujante','lector','quiosquero'],['revista','tebeo','periódico']],
 bal:'Imagina una escena de 1917: una niña compra el TBO en el quiosco. Escribe los bocadillos de la niña y del quiosquero, y añade una onomatopeya.',vq:'historia revista TBO tebeo'});

W({id:'carpanta',t:'Carpanta',autor:'Josep Escobar',pais:'España',anio:1947,revista:'Pulgarcito (Bruguera)',lv:'B1',edad:'juvenil',bloque:'clasicos_espana',mo:'comida',
 personajes:['Carpanta'],
 resumen:'Carpanta es un vagabundo que vive debajo de un puente y siempre tiene hambre. En cada historieta inventa un plan para conseguir comida, sobre todo el pollo asado con el que sueña, pero casi siempre fracasa. Josep Escobar lo creó en 1947, en los años duros de la posguerra española. El humor nace del contraste entre su optimismo y su mala suerte.',
 importancia:'Muestra con humor la pobreza y el hambre de la posguerra, algo que muchos lectores de la época conocían bien. Además, su nombre es una palabra del diccionario.',
 curiosidad:'En el diccionario de la RAE, «carpanta» significa «hambre violenta», así que el nombre del personaje ya lo dice todo.',
 lengua:[['tener carpanta','tener muchísima hambre','Coloquial. «Después del partido tengo una carpanta tremenda».'],['estar a dos velas','no tener dinero','Coloquial de España. «A final de mes estoy a dos velas».'],['buscarse la vida','encontrar maneras de salir adelante','«Carpanta se busca la vida cada día».'],['hacérsele la boca agua','desear mucho una comida','«Cuando ve un pollo asado, se le hace la boca agua».']],
 fuente:'https://en.wikipedia.org/wiki/Carpanta',
 actividades:{antes:'Muestra la palabra «carpanta» y pide que adivinen su significado. Después, comentad qué sabe el grupo de la posguerra española.',durante:'Leed el resumen y buscad las palabras que expresan contraste (pero, casi siempre). Explicad por qué un personaje que fracasa puede hacer reír.',despues:'En parejas, inventad el plan número cien de Carpanta para conseguir comida y contadlo en cinco frases con el futuro (primero irá…, después dirá…).'},
 q:[['¿Dónde vive Carpanta?',['Debajo de un puente','En un palacio','En una pensión'],'El resumen dice que vive debajo de un puente porque es un vagabundo.'],['¿Por qué tiene gracia la serie?',['Por el contraste entre su optimismo y su mala suerte','Porque Carpanta siempre gana','Porque no tiene texto'],'El humor nace de que Carpanta nunca pierde la esperanza, aunque sus planes fracasen.']],
 gp:['Carpanta sueña con comer un pollo ___.',['asado'],'El pollo asado es el gran sueño del personaje y aparece en muchas historietas.'],
 cl:['Comida','Dinero',['pollo','bocadillo','tortilla'],['moneda','billete','cartera']],
 bal:'Un personaje muy hambriento ve un pollo asado en el escaparate de una tienda. Escribe tres textos, que son lo que piensa (globo de pensamiento), lo que le dice al dependiente y lo que responde el dependiente. Usa el condicional para expresar deseos (me comería…, ¡qué bien me sentaría…!).',vq:'Carpanta Escobar historieta posguerra'});

W({id:'zipi-y-zape',t:'Zipi y Zape',autor:'Josep Escobar',pais:'España',anio:1948,revista:'Pulgarcito (Bruguera)',lv:'A2',edad:'infantil',bloque:'clasicos_espana',mo:'colegio',
 personajes:['Zipi, el rubio','Zape, el moreno','don Pantuflo Zapatilla, su padre','doña Jaimita, su madre'],
 resumen:'Zipi y Zape son dos hermanos gemelos muy traviesos. Zipi es rubio y Zape es moreno. Siempre hacen trastadas en casa y en el colegio, y su padre, don Pantuflo, un catedrático muy serio, los castiga. Josep Escobar los creó en 1948 para la revista Pulgarcito. Varias generaciones de niños españoles han crecido con sus historietas.',
 importancia:'Es una de las series más queridas de la Escuela Bruguera. La expresión «ser como Zipi y Zape» se usa para hablar de dos personas inseparables o muy traviesas.',
 curiosidad:'En los años setenta tuvieron una revista propia, y han protagonizado varias películas, la primera en 1981 y otras dos ya en el siglo XXI.',
 lengua:[['ser como Zipi y Zape','ser inseparables o muy traviesos','«Mis sobrinos son como Zipi y Zape, siempre juntos y siempre haciendo de las suyas».'],['hacer una trastada','hacer una travesura','Una trastada es una broma o travesura, normalmente de niños.'],['castigar','poner una pena por portarse mal','«Su padre los castiga sin postre».'],['los gemelos','hermanos que nacen en el mismo parto','Zipi y Zape son gemelos, aunque no tienen el mismo color de pelo.']],
 fuente:'https://en.wikipedia.org/wiki/Zipi_y_Zape',
 actividades:{antes:'Pregunta qué travesuras hacían de pequeños y si tienen hermanos. Escribe en la pizarra «trastada» y «travesura».',durante:'Leed el resumen en parejas. Uno lee una frase y el otro la repite cambiando el sujeto (Zipi es rubio → Yo soy…).',despues:'Cada pareja describe a dos personas inseparables que conoce y explica por qué «son como Zipi y Zape».'},
 q:[['¿Cómo se distinguen Zipi y Zape?',['Zipi es rubio y Zape es moreno','Zipi es alto y Zape es bajo','Zipi lleva gafas y Zape no'],'El resumen lo dice. Zipi es rubio y Zape, moreno.'],['¿Quién castiga a los gemelos?',['Su padre, don Pantuflo','Su profesora','Un policía'],'Don Pantuflo es su padre, un catedrático muy serio que los castiga por sus trastadas.']],
 gp:['Zipi y Zape hacen ___ en casa y en el colegio.',['trastadas'],'Una trastada es una travesura. La palabra es muy frecuente para hablar de niños.'],
 cl:['En casa','En el colegio',['cocina','sofá','dormitorio'],['pizarra','recreo','pupitre']],
 bal:'Dos hermanos traviesos (inventa sus nombres) esconden el mando de la tele de su padre. Escribe cuatro bocadillos con el plan, la búsqueda del padre, la excusa y el final. Usa el presente y una onomatopeya.',vq:'Zipi y Zape Escobar historia'});

W({id:'dona-urraca',t:'Doña Urraca',autor:'Miguel Bernet Toledano, que firmaba «Jorge»',pais:'España',anio:1948,revista:'Pulgarcito (Bruguera)',lv:'A2',edad:'infantil',bloque:'clasicos_espana',mo:'paraguas',
 personajes:['Doña Urraca'],
 say:'¿Sabéis que el autor de Doña Urraca firmaba «Jorge»? ¡Como yo! Aunque yo no le hago maldades a nadie, os lo prometo.',
 resumen:'Doña Urraca es una señora mayor, vestida de negro y siempre con su paraguas, a la que le encanta hacer maldades a los vecinos. Prepara trampas y bromas pesadas, pero casi siempre le salen mal y acaba ella misma en apuros. La creó en 1948 el dibujante Miguel Bernet Toledano, que firmaba «Jorge». Fue una protagonista malvada, algo poco común en los tebeos para niños de la época.',
 importancia:'Es uno de los primeros protagonistas «malos» del tebeo infantil español. Sirve para hablar del carácter de las personas y del humor de la Escuela Bruguera.',
 curiosidad:'Cuando el autor murió en 1960, otros dibujantes continuaron la serie, entre ellos su hijo Jordi Bernet.',
 lengua:[['la urraca','pájaro de plumas blancas y negras','Urraca es también un nombre de reina medieval, como doña Urraca de León y Castilla.'],['hacer una maldad','hacer daño a alguien a propósito','«Le encanta hacer maldades a los vecinos».'],['salir el tiro por la culata','conseguir lo contrario de lo que se buscaba','Le pasa siempre a doña Urraca. Prepara una trampa y cae ella.'],['estar en apuros','estar en una situación difícil','«¡Ayuda, que estoy en apuros!».']],
 fuente:'https://en.wikipedia.org/wiki/Jorge_(comics)',
 actividades:{antes:'Escribe en la pizarra adjetivos de carácter (malvado, amable, envidioso, generoso) y pide que los clasifiquen en positivos y negativos.',durante:'Leed el resumen y buscad la expresión que explica qué le pasa siempre a doña Urraca. Comentad «salir el tiro por la culata» con un ejemplo de la vida real.',despues:'Cada grupo inventa una maldad de un personaje malvado que termina mal para él y la cuenta en cuatro frases.'},
 q:[['¿Qué le gusta hacer a doña Urraca?',['Hacer maldades a los vecinos','Cuidar a los niños del barrio','Cocinar para todos'],'Es una protagonista malvada que prepara trampas y bromas pesadas.'],['¿Qué pasa casi siempre con sus planes?',['Le salen mal','Le salen perfectos','Nunca los termina'],'Sus trampas suelen volverse contra ella. Le sale el tiro por la culata.']],
 gp:['Doña Urraca siempre lleva su ___.',['paraguas'],'El paraguas es su objeto inseparable. «Paraguas» es igual en singular y en plural (el paraguas, los paraguas).'],
 cl:['Rasgos positivos','Rasgos negativos',['generosa','amable','simpática'],['malvada','envidiosa','tacaña']],
 bal:'Una vecina malvada pone una piel de plátano en la puerta del portal para que resbale el cartero, pero… Escribe tres bocadillos y una onomatopeya. ¿A quién le sale el tiro por la culata?',vq:'Doña Urraca Jorge Bruguera'});

W({id:'hermanas-gilda',t:'Las hermanas Gilda',autor:'Manuel Vázquez',pais:'España',anio:1949,revista:'Pulgarcito (Bruguera)',lv:'B1',edad:'juvenil',bloque:'clasicos_espana',mo:'corazon',
 personajes:['Hermenegilda (Herme)','Leovigilda (Leo)'],
 resumen:'Herme y Leo son dos hermanas solteras que viven juntas y no paran de discutir. Herme es ingenua, romántica y sueña con encontrar novio. Leo, en cambio, es seca, desconfiada y muy mandona. Manuel Vázquez las creó en 1949 para Pulgarcito. Detrás de las risas, muchos críticos ven un retrato de la vida gris y llena de frustraciones de la España de la posguerra.',
 importancia:'Son dos protagonistas femeninas en un mundo del tebeo dominado por hombres, y permiten hablar de cómo vivían muchas mujeres en la España de la dictadura.',
 curiosidad:'Sus nombres juegan con la película «Gilda» (1946) y con el rey visigodo Leovigildo y su hijo Hermenegildo.',
 lengua:[['ser un mandón, ser una mandona','dar órdenes todo el rato','«Leo es muy mandona con su hermana».'],['echarse en cara algo','reprocharse algo mutuamente','«Se echan en cara todos sus defectos».'],['en cambio','une dos ideas opuestas','«Herme es romántica; Leo, en cambio, es desconfiada».'],['quedarse para vestir santos','expresión antigua para «no casarse»','Hoy se considera anticuada y machista. Conviene entenderla, pero no usarla.']],
 fuente:'https://en.wikipedia.org/wiki/Las_hermanas_Gilda',
 actividades:{antes:'Pregunta si tienen hermanos y por qué discuten los hermanos. Anota en la pizarra los motivos más frecuentes.',durante:'Leed el resumen y completad una tabla con los rasgos de Herme y de Leo. Fijaos en «en cambio» y buscad otros conectores de contraste.',despues:'Comentad la expresión «quedarse para vestir santos». ¿Existe algo parecido en vuestras lenguas? ¿Por qué hoy se considera machista?'},
 q:[['¿Cómo es Herme?',['Ingenua y romántica','Seca y mandona','Desconfiada y triste'],'Herme es la hermana ingenua que sueña con un novio. Leo es la seca y mandona.'],['¿Qué ven muchos críticos en la serie?',['Un retrato de la vida gris de la posguerra','Una historia de ciencia ficción','Una parodia de los superhéroes'],'Detrás del humor, la serie refleja las frustraciones de la sociedad de la época.']],
 gp:['Herme es romántica; Leo, en ___, es desconfiada.',['cambio'],'«En cambio» es un conector de contraste que une dos ideas opuestas.'],
 cl:['Herme','Leo',['ingenua','romántica','soñadora'],['seca','desconfiada','mandona']],
 bal:'Dos hermanas que viven juntas discuten porque una quiere ir a un baile y la otra no quiere ir. Escribe cuatro bocadillos con argumentos y reproches. Usa conectores de contraste (pero, en cambio, sin embargo).',vq:'Las hermanas Gilda Manuel Vázquez'});

W({id:'mortadelo-y-filemon',t:'Mortadelo y Filemón',autor:'Francisco Ibáñez',pais:'España',anio:1958,revista:'Pulgarcito (Bruguera)',lv:'A2',edad:'infantil',bloque:'clasicos_espana',mo:'lupa',
 personajes:['Mortadelo, maestro del disfraz','Filemón, su jefe','el Súper','el profesor Bacterio','Ofelia'],
 resumen:'Mortadelo y Filemón son dos agentes secretos muy torpes. Trabajan para la T.I.A., una agencia que parodia a la CIA, y su jefe, el Súper, les encarga misiones absurdas. Mortadelo se disfraza de cualquier cosa y Filemón suele llevarse los golpes. Cada aventura termina con persecuciones, explosiones y desastres. Francisco Ibáñez los creó en 1958 y los dibujó durante más de sesenta años.',
 importancia:'Es la serie de humor más popular de la historia del cómic español. Ha acompañado a varias generaciones y se ha traducido a muchas lenguas.',
 curiosidad:'Al principio eran detectives privados de una «agencia de información», y la T.I.A. llegó más tarde. En 2025, Bruguera reeditó sus doscientas primeras historietas.',
 lengua:[['disfrazarse de algo','ponerse ropa para parecer otra cosa','Mortadelo se disfraza de lámpara, de vaca o de bombero.'],['meter la pata','equivocarse','Coloquial. «Mortadelo vuelve a meter la pata».'],['salir pitando','irse muy deprisa','Coloquial. «Cuando ve a Filemón enfadado, sale pitando».'],['la T.I.A.','agencia de la serie que imita a la CIA','Es un juego de palabras, porque «tía» es también una palabra común del español.']],
 fuente:'https://en.wikipedia.org/wiki/Mort_%26_Phil',
 actividades:{antes:'Juego rápido de mímica. Cada estudiante imita un disfraz (vaca, farola, bombero) y el resto lo adivina con «Te has disfrazado de…».',durante:'Leed el resumen y subrayad las palabras de acción (persecuciones, explosiones, golpes). Relacionadlas con las onomatopeyas del ejercicio.',despues:'En grupos, escribid la misión absurda que el Súper encarga a dos agentes torpes y representadla en un minuto.'},
 q:[['¿Para quién trabajan Mortadelo y Filemón?',['Para la T.I.A.','Para un periódico','Para un colegio'],'Trabajan para la T.I.A., una agencia que parodia a la CIA.'],['¿Qué hace Mortadelo con frecuencia?',['Se disfraza','Canta','Cocina'],'Mortadelo es el maestro del disfraz y puede convertirse en cualquier cosa.']],
 gp:['Mortadelo se ___ de cualquier cosa.',['disfraza'],'«Disfrazarse» es un verbo pronominal (me disfrazo, te disfrazas, se disfraza).'],
 cl:['Animales','Objetos',['vaca','gallina','pez'],['lámpara','paraguas','escoba'],'Mortadelo se disfraza tanto de animales como de objetos.'],
 bal:'Dos agentes secretos muy torpes reciben una misión, recuperar el bocadillo robado de su jefe. Uno de ellos se disfraza de algo inesperado. Escribe cuatro bocadillos y dos onomatopeyas.',vq:'Mortadelo y Filemón Ibáñez historia'});

W({id:'13-rue-del-percebe',t:'13, Rue del Percebe',autor:'Francisco Ibáñez',pais:'España',anio:1961,revista:'Tío Vivo (Bruguera)',lv:'A2',edad:'infantil',bloque:'clasicos_espana',mo:'edificio',
 personajes:['los vecinos del edificio','la portera','el sastre','la señora de los animales','el moroso de la azotea','un ladrón muy torpe'],
 resumen:'Cada página de 13, Rue del Percebe muestra un edificio sin fachada, como una casa de muñecas. En cada piso vive un vecino distinto y en todos pasa algo a la vez, desde la azotea hasta el sótano. Hay una portera muy cotilla, un sastre desastroso, una pensión con huéspedes muy raros y hasta un ratón. Francisco Ibáñez la publicó desde 1961 en la revista Tío Vivo.',
 importancia:'Su formato es muy original porque permite leer muchas historias en una sola imagen. Es perfecta para practicar la descripción de una casa y el vocabulario de los vecinos.',
 curiosidad:'Ibáñez tomó la idea de una página de Manuel Vázquez publicada en Pulgarcito en 1959.',
 lengua:[['la azotea','tejado plano donde se puede estar','En la azotea de Rue del Percebe pasan cosas muy raras.'],['la portera','persona que cuida un edificio','En los edificios antiguos de España, la portera sabía todo lo que pasaba.'],['ser un cotilla','hablar de la vida de los demás','«La vecina del segundo es una cotilla».'],['el percebe','marisco; en sentido figurado, persona torpe','Coloquialmente, «percebe» se dice de una persona torpe o ignorante.']],
 fuente:'https://en.wikipedia.org/wiki/13,_Rue_del_Percebe',
 actividades:{antes:'Dibuja en la pizarra un edificio de cuatro plantas y repasad el vocabulario (planta baja, primero, segundo, ático, azotea, sótano).',durante:'Leed el resumen y situad a cada vecino en un piso del dibujo. Practicad «En el primero vive…» y «Mientras tanto, en el segundo…».',despues:'Cada estudiante inventa el vecino de un piso nuevo. Juntos componéis el edificio de la clase en un mural.'},
 q:[['¿Cómo es cada página de la serie?',['Un edificio sin fachada con historias en cada piso','Una sola viñeta con un chiste','Un mapa de una ciudad'],'Cada página muestra el edificio abierto, como una casa de muñecas.'],['¿Cuándo pasan las historias de los pisos?',['A la vez','Una cada semana','Solo por la noche'],'En todos los pisos pasa algo al mismo tiempo, desde la azotea hasta el sótano.']],
 gp:['En cada ___ vive un vecino distinto.',['piso'],'«Piso» es cada planta de un edificio y, en España, también la vivienda. «Vivo en un piso de alquiler».'],
 cl:['Arriba','Abajo',['azotea','ático','tejado'],['sótano','portería','alcantarilla']],
 bal:'Imagina un edificio de tres pisos en el que pasa algo distinto en cada piso a la vez. Escribe un bocadillo para cada vecino y una cartela que empiece con «Mientras tanto, en el segundo…».',vq:'13 Rue del Percebe Ibáñez'});

W({id:'botones-sacarino',t:'El botones Sacarino',autor:'Francisco Ibáñez',pais:'España',anio:1963,revista:'El DDT (Bruguera)',lv:'A2',edad:'infantil',bloque:'clasicos_espana',mo:'periodico',
 personajes:['Sacarino, el botones','el director del periódico'],
 resumen:'Sacarino es el botones de la redacción de un periódico. Le encargan tareas sencillas, como llevar un paquete o servir un café, pero todo lo convierte en un desastre. El director grita, los periodistas huyen y la oficina queda patas arriba. Francisco Ibáñez lo creó en 1963 para la revista El DDT.',
 importancia:'Muestra con humor el mundo del trabajo y de la oficina. Además, tuvo una serie de televisión.',
 curiosidad:'Primero trabaja en un periódico llamado «El aullido vespertino» y después en la redacción de la propia revista El DDT.',
 lengua:[['el botones','chico que hace recados en un hotel u oficina','Termina en -s también en singular (el botones, los botones).'],['hacer un recado','llevar o traer algo por encargo','«Sacarino, haz este recado ahora mismo».'],['patas arriba','muy desordenado','«Después de la fiesta, la casa quedó patas arriba».'],['la redacción','oficina donde se escribe un periódico','También es el texto que escribe un alumno en clase.']],
 fuente:'https://en.wikipedia.org/wiki/El_botones_Sacarino',
 actividades:{antes:'Preguntad qué tareas hace un ayudante en una oficina. Escribid una lista de verbos (llevar, traer, servir, fotocopiar).',durante:'Leed el resumen y transformad las tareas en órdenes con el imperativo (lleva el paquete, sirve el café).',despues:'Juego de rol. Un estudiante es el director y da tres órdenes; otro es el botones y las cumple con mímica… pero todo sale mal.'},
 q:[['¿Dónde trabaja Sacarino?',['En la redacción de un periódico','En un hospital','En un supermercado'],'Es el botones de un periódico.'],['¿Cómo queda la oficina después de sus encargos?',['Patas arriba','Más limpia que antes','Cerrada por vacaciones'],'Todo lo convierte en un desastre y la oficina queda muy desordenada.']],
 gp:['Le encargan a Sacarino que sirva un ___.',['café'],'Servir un café es una de las tareas sencillas que Sacarino convierte en desastre.'],
 cl:['Personas de la oficina','Objetos de la oficina',['director','periodista','botones'],['grapadora','teléfono','ordenador']],
 bal:'Es el primer día de trabajo de un botones despistado. El jefe le pide tres cosas y todas salen mal. Escribe cuatro bocadillos con órdenes en imperativo (lleva, trae, no toques…).',vq:'El botones Sacarino Ibáñez'});

W({id:'rompetechos',t:'Rompetechos',autor:'Francisco Ibáñez',pais:'España',anio:1964,revista:'Tío Vivo (Bruguera)',lv:'A2',edad:'infantil',bloque:'clasicos_espana',mo:'gafas',
 personajes:['Rompetechos'],
 resumen:'Rompetechos es un señor muy bajito, muy miope y muy testarudo. Como no ve casi nada y nunca lo reconoce, confunde todo lo que tiene delante. Puede tomar una farola por un amigo o un perro por un sombrero. Sus confusiones provocan malentendidos en cadena. Francisco Ibáñez lo creó en 1964.',
 importancia:'Su humor se basa en malentendidos visuales, por eso es perfecto para trabajar el vocabulario de objetos que se parecen.',
 curiosidad:'Ibáñez dijo muchas veces que era su personaje favorito. El nombre es irónico, porque es tan bajito que nunca podría romper un techo con la cabeza.',
 lengua:[['ser miope','no ver bien de lejos','«Soy miope y necesito gafas para conducir».'],['ser testarudo','no cambiar nunca de opinión','Un sinónimo coloquial es «ser cabezota».'],['confundir una cosa con otra','tomar una cosa por otra','«Confundió la farola con un amigo».'],['no ver tres en un burro','ver muy mal','Expresión coloquial de España.']],
 fuente:'https://en.wikipedia.org/wiki/Rompetechos',
 actividades:{antes:'Enseña un objeto envuelto en tela y pide que adivinen qué es con «Parece un…» y «Puede ser un…».',durante:'Leed el resumen y explicad por qué el nombre es irónico. Buscad otros nombres irónicos en vuestras lenguas.',despues:'En parejas, inventad tres confusiones de Rompetechos con objetos de la clase y escribidlas con «Confunde… con…».'},
 q:[['¿Qué problema tiene Rompetechos?',['No ve casi nada','No oye nada','No puede andar'],'Es muy miope. No ve casi nada y lo confunde todo.'],['¿Qué provocan sus confusiones?',['Malentendidos en cadena','Premios y regalos','Nuevas amistades'],'Cada confusión provoca otra, como en una cadena.']],
 gp:['Rompetechos puede tomar una farola por un ___.',['amigo'],'«Tomar una cosa por otra» es confundirlas, como hace siempre Rompetechos.'],
 cl:['Ver bien','Ver mal',['tener buena vista','ver de lejos','ver con claridad'],['ser miope','no ver tres en un burro','ver borroso']],
 bal:'Un señor que ve muy mal entra en una tienda y habla con un maniquí porque cree que es el dependiente. Escribe cuatro bocadillos con su pregunta, el silencio del maniquí, su enfado y la explicación del dependiente de verdad.',vq:'Rompetechos Ibáñez'});

W({id:'anacleto',t:'Anacleto, agente secreto',autor:'Manuel Vázquez',pais:'España',anio:1964,revista:'Pulgarcito (Bruguera)',lv:'B1',edad:'juvenil',bloque:'clasicos_espana',mo:'lupa',
 personajes:['Anacleto','su jefe','un villano con el nombre del propio autor'],
 resumen:'Anacleto es un agente secreto que parodia a James Bond y las películas de espías de los años sesenta. Su jefe le da misiones disparatadas y él usa aparatos absurdos que nunca funcionan como debían. Su gran enemigo lleva el nombre del propio autor, Manuel Vázquez, que creó la serie en 1964. La historieta se ríe de la moda internacional del espionaje desde el humor español.',
 importancia:'Es un buen ejemplo de parodia. Toma un género internacional muy conocido y lo lleva al terreno del humor español.',
 curiosidad:'En 2015 se estrenó la película «Anacleto: Agente secreto», dirigida por Javier Ruiz Caldera.',
 lengua:[['el agente secreto','espía','«Anacleto es agente secreto, aunque todo el mundo lo reconoce».'],['parodiar','imitar algo para reírse de ello','«La serie parodia las películas de espías».'],['disparatado','absurdo, sin lógica','«Le encargan misiones disparatadas».'],['misión cumplida','tarea terminada con éxito','Se dice en broma al terminar cualquier tarea. «¡Platos fregados, misión cumplida!».']],
 fuente:'https://en.wikipedia.org/wiki/Anacleto,_agente_secreto',
 actividades:{antes:'Pregunta qué películas de espías conocen y qué objetos tiene siempre un espía. Haced una lista en la pizarra.',durante:'Leed el resumen y explicad qué es una parodia. Buscad un ejemplo de parodia en la televisión o en internet de vuestro país.',despues:'Cada grupo diseña un aparato absurdo de espía y lo presenta con el futuro (servirá para…, podrás…), como en un anuncio.'},
 q:[['¿A quién parodia Anacleto?',['A James Bond','A Superman','A Sherlock Holmes'],'Anacleto parodia a James Bond y las películas de espías.'],['¿Cómo funcionan sus aparatos?',['Nunca funcionan como debían','Funcionan perfectamente','No usa aparatos'],'Sus aparatos absurdos fallan y provocan situaciones cómicas.']],
 gp:['La serie se ríe de la moda internacional del ___.',['espionaje'],'«Espionaje» es la actividad de espiar. La persona que espía es un espía o una espía.'],
 cl:['Palabras de espías','Palabras de cocina',['misión','disfraz','contraseña'],['receta','sartén','horno']],
 bal:'Un agente secreto muy torpe recibe un mensaje en clave de su jefe. Escribe cuatro bocadillos con la orden, la contraseña, la pregunta del agente y la respuesta. Usa el futuro (irás, encontrarás, tendrás que…).',vq:'Anacleto agente secreto Vázquez'});

W({id:'pepe-gotera-y-otilio',t:'Pepe Gotera y Otilio',autor:'Francisco Ibáñez',pais:'España',anio:1966,revista:'Tío Vivo (Bruguera)',lv:'A2',edad:'infantil',bloque:'clasicos_espana',mo:'herramienta',
 personajes:['Pepe Gotera, el jefe','Otilio, el ayudante'],
 resumen:'Pepe Gotera y su ayudante Otilio hacen reparaciones a domicilio. Van a arreglar un grifo, una pared o la luz de una casa, y siempre la dejan peor de lo que estaba. Pepe da órdenes y Otilio, que prefiere el bocadillo al trabajo, rompe casi todo. Francisco Ibáñez los creó en 1966.',
 importancia:'Ha hecho todavía más popular la palabra «chapuza». Es muy útil para aprender el vocabulario de la casa y de los oficios.',
 curiosidad:'El título completo es «Pepe Gotera y Otilio, chapuzas a domicilio». Debutaron en la revista Tío Vivo y no en Gran Pulgarcito, como a veces se dice.',
 lengua:[['la chapuza','trabajo mal hecho','«Esta reparación es una chapuza».'],['el chapuzas','persona que trabaja mal','Coloquial. «Mi vecino es un chapuzas».'],['la gotera','agua que cae del techo','El apellido del jefe es un juego de palabras, porque una gotera es una avería típica de una casa.'],['a domicilio','en casa del cliente','«Servicio a domicilio» significa que van a tu casa.']],
 fuente:'https://en.wikipedia.org/wiki/Pepe_Gotera_y_Otilio',
 actividades:{antes:'Mostrad fotos de herramientas y averías de una casa (un grifo que gotea, un enchufe roto) y repasad el vocabulario.',durante:'Leed el resumen y buscad el juego de palabras del apellido «Gotera». Comentad otros apellidos o nombres con doble sentido.',despues:'Juego de rol. Un cliente llama por teléfono para quejarse de una chapuza y el operario se disculpa y propone una solución.'},
 q:[['¿A qué se dedican Pepe Gotera y Otilio?',['Hacen reparaciones a domicilio','Venden periódicos','Son detectives'],'Van a las casas a arreglar cosas.'],['¿Cómo quedan las casas después de su trabajo?',['Peor de lo que estaban','Como nuevas','Igual que antes'],'Siempre dejan las cosas peor, porque hacen chapuzas.']],
 gp:['Un trabajo mal hecho es una ___.',['chapuza'],'«Chapuza» es un trabajo mal hecho. A la persona que trabaja mal se la llama, coloquialmente, «chapuzas».'],
 cl:['Herramientas','Partes de la casa',['martillo','destornillador','llave inglesa'],['grifo','pared','enchufe']],
 bal:'Dos operarios vienen a arreglar un grifo que gotea y terminan inundando la cocina. Escribe cuatro bocadillos entre la clienta y los operarios. Incluye una queja educada y una excusa.',vq:'Pepe Gotera y Otilio Ibáñez'});

W({id:'superlopez',t:'Superlópez',autor:'Jan (Juan López Fernández)',pais:'España',anio:1973,revista:'Euredit (chistes mudos); en Bruguera desde 1974',lv:'B1',edad:'juvenil',bloque:'clasicos_espana',mo:'capa',
 personajes:['Superlópez, que en su vida diaria es Juan López','Luisa Lanas','Jaime González'],
 resumen:'Superlópez es un superhéroe con bigote que, cuando no salva el mundo, trabaja en una oficina con el nombre de Juan López. Nació como una parodia de Superman, pero con problemas muy cotidianos, como los de cualquier oficinista. Jan lo creó en 1973 con chistes mudos de cuatro viñetas. Con los años, sus historias se hicieron más largas y empezaron a hablar de ecología, de política y de injusticias.',
 importancia:'Es el gran superhéroe del cómic español. Muestra cómo una parodia puede convertirse en aventura con crítica social.',
 curiosidad:'Sus primeras apariciones fueron chistes sin texto publicados por la editorial Euredit, antes de pasar a Bruguera en 1974.',
 lengua:[['el superhéroe, la superheroína','persona con superpoderes que ayuda a los demás','El prefijo «super-» se escribe junto, como en superhéroe o supermercado.'],['el oficinista','persona que trabaja en una oficina','Superlópez es oficinista en su vida diaria.'],['el chiste mudo','chiste sin palabras','Las primeras historias de Superlópez eran mudas.'],['salvar el mundo','evitar una gran catástrofe','También se usa en broma. «Hoy no puedo salvar el mundo, solo fregar los platos».']],
 fuente:'https://www.tebeosfera.com/series/superlopez_1973_jan.html',
 actividades:{antes:'Pregunta qué superhéroes conocen y qué superpoder elegirían para su vida diaria. Usad «Me gustaría…» y «Si tuviera…».',durante:'Leed el resumen y comparad a Superlópez con Superman en una tabla (nombre, trabajo, problemas, país).',despues:'Cada estudiante crea un superhéroe de su país con un problema cotidiano y lo presenta en cinco frases.'},
 q:[['¿Qué hace Juan López cuando no es superhéroe?',['Trabaja en una oficina','Es profesor de música','Es piloto de aviones'],'En su vida diaria es oficinista.'],['¿Cómo cambiaron sus historias con los años?',['Se hicieron más largas y con crítica social','Se convirtieron en historias de amor','Dejaron de publicarse en 1974'],'Pasaron de la parodia a aventuras largas sobre ecología, política e injusticias.']],
 gp:['Superlópez nació como una ___ de Superman.',['parodia'],'Una parodia imita algo conocido para hacer humor.'],
 cl:['Superpoderes','Problemas cotidianos',['volar','visión de rayos X','fuerza sobrehumana'],['atasco','reunión','factura']],
 bal:'Un superhéroe tiene que elegir entre salvar la ciudad y llegar a tiempo a una reunión con su jefe. Escribe cuatro bocadillos con el dilema y una solución. Usa «tener que» y «poder».',vq:'Superlópez Jan historia'});

W({id:'capitan-trueno',t:'El Capitán Trueno',autor:'Víctor Mora (guion) y Ambrós (dibujo)',pais:'España',anio:1956,revista:'Cuadernos de aventuras de Bruguera',lv:'B1',edad:'juvenil',bloque:'clasicos_espana',mo:'espada',
 personajes:['el Capitán Trueno','Goliath','Crispín','Sigrid'],
 resumen:'El Capitán Trueno es un caballero medieval que recorre el mundo con sus amigos Goliath y Crispín. Juntos defienden a los débiles y luchan contra los tiranos. Sus aventuras los llevan a castillos, mares y países lejanos. Su novia, Sigrid, es la reina de un país del norte y también vive muchas aventuras. Lo crearon en 1956 el guionista Víctor Mora y el dibujante Ambrós, y se publicó en cuadernos semanales.',
 importancia:'Fue el tebeo de aventuras más popular de España entre 1956 y 1968, con tiradas de hasta 350.000 ejemplares semanales.',
 curiosidad:'Los especialistas todavía discuten la fecha exacta del primer cuaderno, que salió entre mayo y junio de 1956.',
 lengua:[['el caballero','guerrero noble de la Edad Media','Hoy también es un hombre educado y amable.'],['el tirano','gobernante cruel e injusto','«Lucha contra los tiranos».'],['defender a los débiles','proteger a quien no puede defenderse','Es la misión de muchos héroes de aventuras.'],['la tirada','número de ejemplares que se imprimen','«Una tirada de 350.000 ejemplares».']],
 fuente:'https://www.tebeosfera.com/documentos/las_fechas_del_capitan_trueno.html',
 actividades:{antes:'Pregunta qué saben de la Edad Media y qué personajes de aventuras conocen. Haced una lluvia de ideas con palabras medievales.',durante:'Leed el resumen y situad en un mapa los lugares que podrían visitar los personajes. Explicad qué significa «defender a los débiles».',despues:'Cada grupo escribe la sinopsis de una nueva aventura en cinco frases con el pretérito indefinido y la presenta como si fuera la portada de un cuaderno.'},
 q:[['¿Quiénes acompañan al Capitán Trueno?',['Goliath y Crispín','Zipi y Zape','Mortadelo y Filemón'],'Sus inseparables compañeros son Goliath y Crispín.'],['¿Contra quién luchan?',['Contra los tiranos','Contra los extraterrestres','Contra los profesores'],'Defienden a los débiles frente a los tiranos.']],
 gp:['El Capitán Trueno es un ___ medieval.',['caballero'],'Un caballero era un guerrero noble de la Edad Media.'],
 cl:['Edad Media','Hoy',['castillo','espada','armadura'],['móvil','avión','ordenador']],
 bal:'Un caballero y sus dos amigos llegan a un pueblo donde un tirano cobra impuestos injustos. Escribe cuatro bocadillos (la queja de los vecinos, la promesa del héroe, el desafío y la victoria) y una cartela final en pretérito indefinido.',vq:'Capitán Trueno Víctor Mora Ambrós'});

W({id:'jabato',t:'El Jabato',autor:'Víctor Mora (guion) y Francisco Darnís (dibujo)',pais:'España',anio:1958,revista:'Cuadernos de Bruguera (dentro de El Capitán Trueno)',lv:'B1',edad:'juvenil',bloque:'clasicos_espana',mo:'casco',
 personajes:['el Jabato','Taurus','Fideo de Mileto'],
 resumen:'El Jabato es un joven guerrero íbero que lucha contra los invasores romanos en la Hispania antigua. Lo acompaña su amigo Taurus, un gigante muy fuerte y muy comilón. Más tarde se une al grupo Fideo de Mileto, un poeta griego bastante cómico. Lo crearon en 1958 el guionista Víctor Mora y el dibujante Francisco Darnís.',
 importancia:'Acerca a los lectores la historia de la Hispania antigua y fue el gran compañero de quiosco del Capitán Trueno.',
 curiosidad:'Su primer episodio salió el 20 de octubre de 1958, dentro del número 107 de los cuadernos de El Capitán Trueno.',
 lengua:[['el jabato','cría del jabalí; persona valiente','Coloquialmente, «¡Eres un jabato!» significa «¡Eres muy valiente!».'],['ser un comilón','comer muchísimo','Taurus es un comilón.'],['íbero','de los pueblos antiguos de la península','Los íberos vivían en la península ibérica antes de los romanos.'],['invadir','entrar por la fuerza en un territorio','«Los romanos invadieron Hispania».']],
 fuente:'https://en.wikipedia.org/wiki/El_Jabato',
 actividades:{antes:'Enseña un mapa de la Hispania romana y pregunta qué saben de los romanos en su país.',durante:'Leed el resumen y buscad el doble significado de «jabato». Comparad con expresiones de animales para hablar de personas en otras lenguas.',despues:'En parejas, escribid un diálogo entre un íbero y un romano que no se entienden y que al final encuentran algo en común.'},
 q:[['¿Contra quién lucha el Jabato?',['Contra los invasores romanos','Contra los piratas','Contra los vikingos'],'Es un guerrero íbero que lucha contra los romanos.'],['¿Cómo es Taurus?',['Un gigante fuerte y comilón','Un poeta griego','Un niño muy listo'],'Taurus es su amigo gigante. El poeta griego es Fideo de Mileto.']],
 gp:['Coloquialmente, «¡Eres un ___!» significa «¡Eres muy valiente!».',['jabato'],'El jabato es la cría del jabalí, un animal fuerte y valiente.'],
 cl:['Hispania antigua','España actual',['íberos','legión romana','calzada'],['autopista','tren de alta velocidad','euro']],
 bal:'Un guerrero de la Antigüedad viaja en el tiempo y aparece en tu ciudad. Escribe cuatro bocadillos sobre qué ve, qué le sorprende, qué pregunta y qué le explicas tú.',vq:'El Jabato Víctor Mora Darnís'});

W({id:'roberto-alcazar',t:'Roberto Alcázar y Pedrín',autor:'Juan Bautista Puerto (guion) y Eduardo Vañó (dibujo)',pais:'España',anio:1940,revista:'Editorial Valenciana (cuadernos, 1940-1976)',lv:'B2',edad:'adulto',bloque:'clasicos_espana',mo:'avion',
 personajes:['Roberto Alcázar, aventurero','Pedrín, su joven ayudante'],
 sens:'Refleja la ideología oficial del franquismo y estereotipos de su época. Úsalo para analizar la historia y la propaganda, no como lectura de entretenimiento.',
 resumen:'Roberto Alcázar es un aventurero elegante que viaja por todo el mundo con Pedrín, su joven ayudante. En cada cuaderno se enfrentan a villanos, espías y bandidos, y siempre ganan a puñetazos. La crearon el editor y guionista Juan Bautista Puerto y el dibujante Eduardo Vañó, y se publicó en Valencia de 1940 a 1976. Hoy se lee también como un documento histórico, porque refleja los valores oficiales de la España de Franco.',
 importancia:'Es uno de los tebeos de aventuras más longevos de España, con 1.219 cuadernos en unos 35 años. Conviene presentarlo con su contexto histórico.',
 curiosidad:'Su éxito, junto con el de «Jaimito» y «Pumby», mantuvo a flote a la Editorial Valenciana durante décadas.',
 lengua:[['a puñetazos','dando golpes con el puño','«Lo resolvían todo a puñetazos».'],['mantener a flote','evitar que algo se hunda o fracase','«El éxito de la serie mantuvo a flote la editorial».'],['longevo','que dura mucho tiempo','«Uno de los tebeos más longevos de España».'],['el villano','el personaje malo de una historia','En inglés se dice de forma parecida, «villain».']],
 fuente:'https://en.wikipedia.org/wiki/Roberto_Alc%C3%A1zar_y_Pedr%C3%ADn',
 actividades:{antes:'Pregunta qué es la propaganda y cómo puede aparecer en productos para niños (dibujos, juguetes, tebeos).',durante:'Leed el resumen y debatid qué valores puede transmitir un héroe que siempre resuelve los problemas a puñetazos.',despues:'Comparad un héroe de 1940 con uno actual. Escribid un párrafo argumentativo sobre cómo han cambiado los modelos de héroe.'},
 q:[['¿Quién es Pedrín?',['El joven ayudante de Roberto','El villano de la serie','El editor de la revista'],'Pedrín acompaña a Roberto Alcázar en sus aventuras.'],['¿Por qué se lee hoy como un documento histórico?',['Porque refleja los valores oficiales de la España de Franco','Porque cuenta la Revolución francesa','Porque es un libro de texto'],'La serie nació en la posguerra y transmite la ideología de la época.']],
 gp:['La serie se publicó en Valencia de 1940 a ___.',['1976'],'Duró unos 35 años, hasta 1976, poco después de la muerte de Franco (1975).'],
 cl:['Personajes buenos','Personajes malos',['héroe','ayudante','aliado'],['villano','bandido','espía enemigo']],
 bal:'Reescribe una escena típica de los tebeos antiguos, en la que el héroe derrota al villano a puñetazos, con un final diferente en el que el conflicto se resuelve hablando. Escribe cinco bocadillos y una cartela. Usa conectores para argumentar.',vq:'Roberto Alcázar y Pedrín tebeo historia'});

W({id:'esther',t:'Esther y su mundo',autor:'Purita Campos (dibujo) y Philip Douglas (guion)',autora:true,pais:'España y Reino Unido',anio:1971,revista:'Patty’s World (Reino Unido, 1971); en España, revista Lily desde 1974',lv:'A2',edad:'juvenil',bloque:'clasicos_espana',mo:'corazon',
 personajes:['Esther','sus amigas','su familia'],
 resumen:'Esther es una adolescente que vive las cosas de cada día, como los amigos, el instituto, la familia y el primer amor. La serie nació en el Reino Unido en 1971 con el título «Patty’s World», dibujada por la española Purita Campos con guion de Philip Douglas. En España se publicó en la revista Lily desde 1974 y, desde 1981, en una revista propia. Fue una de las series más leídas por las chicas españolas de los años setenta y ochenta.',
 importancia:'Su dibujante, Purita Campos, es una de las grandes autoras del cómic español. La serie da protagonismo a la vida cotidiana de una chica.',
 curiosidad:'Purita Campos recibió la Medalla de Oro al Mérito en las Bellas Artes en 2009 y el Gran Premio del Salón del Cómic de Barcelona en 2013.',
 lengua:[['el instituto','centro de educación secundaria','En España se dice coloquialmente «el insti».'],['el primer amor','la primera persona de la que te enamoras','«Nunca se olvida el primer amor».'],['la amiga del alma','la mejor amiga','También «la mejor amiga» o, coloquialmente, «la amiga de toda la vida».'],['estar colado por alguien','estar muy enamorado','Coloquial de España. «Está colada por su vecino».']],
 fuente:'https://en.wikipedia.org/wiki/Purita_Campos',
 actividades:{antes:'Pregunta qué temas interesan a los adolescentes de hoy y si han cambiado desde los años setenta.',durante:'Leed el resumen y anotad los datos de la autora. Comentad por qué es importante recordar a las mujeres dibujantes.',despues:'En parejas, escribid el mensaje que Esther le enviaría hoy a su mejor amiga para contarle un problema del instituto.'},
 q:[['¿De qué tratan las historias de Esther?',['De la vida diaria de una adolescente','De viajes espaciales','De guerras medievales'],'Hablan de la amistad, el instituto, la familia y el primer amor.'],['¿Dónde nació la serie?',['En el Reino Unido','En Argentina','En Francia'],'Nació en el Reino Unido con el título «Patty’s World», dibujada por una española.']],
 gp:['La dibujante de la serie se llama Purita ___.',['Campos'],'Purita Campos es una de las grandes autoras del cómic español.'],
 cl:['En el instituto','En casa',['examen','recreo','taquilla'],['cena familiar','habitación','salón']],
 bal:'Dos amigas hablan en el recreo. Una está colada por alguien y la otra le da consejos. Escribe cuatro bocadillos. Usa «deberías», «¿por qué no…?» y «yo que tú…».',vq:'Purita Campos Esther y su mundo'});

/* ================= Novela gráfica española ================= */
W({id:'paracuellos',t:'Paracuellos',autor:'Carlos Giménez',pais:'España',anio:1976,revista:'Revista Muchas Gracias',lv:'B2',edad:'adulto',bloque:'novela_grafica_espana',mo:'ventana',
 personajes:['los niños del hogar, entre ellos el alter ego del autor','los cuidadores del internado'],
 sens:'Trata la violencia contra menores en instituciones de la posguerra. Recomendado para adolescentes mayores y adultos.',
 resumen:'Paracuellos reúne los recuerdos de infancia de Carlos Giménez en los Hogares de Auxilio Social, internados para niños pobres o huérfanos de la posguerra. El autor vivió en ellos aproximadamente entre 1946 y 1954. Las historietas cuentan el hambre, los castigos y el miedo, pero también la amistad y la imaginación de los niños. Empezó a publicarse en 1976 en la revista Muchas Gracias.',
 importancia:'Es una obra pionera del cómic de memoria histórica en España y se estudia en universidades de muchos países.',
 curiosidad:'El título es el nombre de Paracuellos de Jarama, un pueblo de Madrid donde estaba uno de aquellos hogares.',
 lengua:[['la posguerra','época que sigue a una guerra','En España, los años posteriores a la Guerra Civil, que terminó en 1939.'],['el internado','colegio donde los alumnos viven y duermen','Los hogares de Auxilio Social funcionaban como internados.'],['el alter ego','personaje que representa al autor','El niño protagonista es el alter ego de Giménez.'],['la memoria histórica','recuerdo colectivo de hechos del pasado','La expresión se usa mucho en España al hablar de la Guerra Civil y la dictadura.']],
 fuente:'https://crisol.parisnanterre.fr/index.php/crisol/article/download/259/320',
 actividades:{antes:'Presenta brevemente la posguerra española con una línea del tiempo (1936, 1939, 1975). Avisa al grupo de que la obra trata temas duros.',durante:'Leed el resumen y separad en dos columnas lo que hacía sufrir a los niños y lo que los ayudaba a resistir.',despues:'Debate. ¿Por qué es importante que el cómic cuente la memoria de un país? Cada persona escribe un párrafo con su opinión.'},
 q:[['¿Qué cuenta Paracuellos?',['Los recuerdos de infancia del autor en internados de la posguerra','La vida de un superhéroe','Un viaje a la Luna'],'Son recuerdos autobiográficos de Carlos Giménez en los Hogares de Auxilio Social.'],['¿Qué aparece en las historietas además del hambre y los castigos?',['La amistad y la imaginación de los niños','Fiestas y viajes de lujo','Batallas medievales'],'Junto al sufrimiento, la obra muestra la amistad y la imaginación de los niños.']],
 gp:['Carlos Giménez vivió en esos hogares aproximadamente entre 1946 y ___.',['1954'],'Fueron unos ocho años de su infancia.'],
 cl:['Recuerdos tristes','Recuerdos alegres',['hambre','castigo','miedo'],['amistad','juego','risa']],
 bal:'Piensa en un recuerdo de tu infancia, en el colegio, en casa o de vacaciones, y cuéntalo en tres viñetas. Escribe una cartela en imperfecto para describir la situación y los bocadillos con lo que dijeron las personas. Usa el indefinido para la acción principal.',vq:'Carlos Giménez Paracuellos entrevista'});

W({id:'arrugas',t:'Arrugas',autor:'Paco Roca',pais:'España',anio:2007,revista:'Delcourt (Francia) y Astiberri (España)',lv:'B1',edad:'adulto',bloque:'novela_grafica_espana',mo:'reloj',
 personajes:['Emilio','Miguel'],
 resumen:'Emilio, un antiguo empleado de banca, empieza a sufrir alzhéimer y su familia lo lleva a una residencia de mayores. Allí conoce a Miguel, su compañero de habitación, un hombre irónico y un poco pícaro. Miguel lo ayuda a esconder sus despistes para que no lo trasladen a la planta de los asistidos, el piso que todos temen. Paco Roca cuenta con humor y ternura la vejez, la amistad y la pérdida de la memoria.',
 importancia:'Ganó el Premio Nacional del Cómic en 2008 y acercó la novela gráfica al gran público en España.',
 curiosidad:'La película de animación basada en el cómic, dirigida por Ignacio Ferreras en 2011, ganó el Goya al mejor guion adaptado.',
 lengua:[['la residencia de mayores','casa donde viven y reciben cuidados las personas mayores','También se dice «residencia de ancianos».'],['el alzhéimer','enfermedad que hace perder la memoria','Se escribe con tilde y con minúscula.'],['el despiste','olvido o distracción','«Tener un despiste» es olvidar algo sin querer.'],['las arrugas','líneas que salen en la piel con la edad','El título habla de la vejez.']],
 fuente:'https://www.tebeosfera.com/numeros/arrugas_2007_astiberri.html',
 actividades:{antes:'Pregunta qué recuerdos les gustaría no olvidar nunca. Cada persona escribe uno en un papel.',durante:'Leed el resumen y describid a Emilio y a Miguel con tres adjetivos cada uno. Comentad qué significa que Miguel sea «un poco pícaro».',despues:'Escribid una carta de Emilio a su hijo en la que cuenta cómo es su nueva vida en la residencia.'},
 q:[['¿Quién es Miguel?',['El compañero de habitación de Emilio','El hijo de Emilio','El médico de la residencia'],'Miguel comparte habitación con Emilio y se hace su amigo.'],['¿Qué intenta evitar Miguel?',['Que trasladen a Emilio a la planta de los asistidos','Que Emilio vuelva a trabajar','Que la familia visite a Emilio'],'Miguel ayuda a Emilio a esconder sus despistes para que no lo cambien de planta.']],
 gp:['Emilio trabajaba en un ___.',['banco'],'Emilio es un antiguo empleado de banca, es decir, trabajaba en un banco.'],
 cl:['Juventud','Vejez',['adolescencia','primer trabajo','universidad'],['jubilación','residencia','arrugas']],
 bal:'Dos personas mayores que viven en una residencia planean una pequeña aventura, salir a tomar un helado sin que se enteren las enfermeras. Escribe cinco bocadillos con humor y ternura. Usa el subjuntivo con «para que» y «antes de que».',vq:'Arrugas Paco Roca'});

W({id:'la-casa',t:'La casa',autor:'Paco Roca',pais:'España',anio:2015,revista:'Astiberri',lv:'B1',edad:'adulto',bloque:'novela_grafica_espana',mo:'casa',
 personajes:['tres hermanos','el recuerdo de su padre'],
 resumen:'Un año después de la muerte de su padre, tres hermanos vuelven a la casa de campo familiar. Quieren arreglarla para venderla, pero cada rincón les trae recuerdos de la infancia y de su relación con él. Mientras pintan, podan y reparan, aparecen también viejas discusiones entre ellos. Paco Roca se inspiró en su propio padre para escribir esta historia sobre la familia y el duelo.',
 importancia:'Es una obra muy personal sobre la familia, el paso del tiempo y el duelo. Es ideal para trabajar los tiempos del pasado.',
 curiosidad:'En 2024 se estrenó la película «La casa», dirigida por Álex Montoya, y ese mismo año el cómic se publicó también en catalán y en euskera.',
 lengua:[['el duelo','dolor por la muerte de alguien','También es el proceso de aceptar una pérdida.'],['la casa de campo','casa fuera de la ciudad','En otras zonas se habla de «la casita», «el chalé» o «la quinta».'],['echar de menos','sentir la falta de alguien','En América se dice también «extrañar».'],['salir a la luz','hacerse visible algo escondido','«Al ordenar la casa salen a la luz muchos recuerdos».']],
 fuente:'https://www.astiberri.com/international/products/la-casa',
 actividades:{antes:'Cada estudiante describe en tres frases un lugar de su infancia al que le gustaría volver.',durante:'Leed el resumen y subrayad los verbos de acción (pintar, podar, reparar). Después, contad qué tareas hacíais de pequeños en casa con el imperfecto.',despues:'Escribid el diálogo de los tres hermanos cuando deciden si venden o no la casa. Cada uno da un argumento.'},
 q:[['¿Por qué vuelven los hermanos a la casa?',['Para arreglarla y venderla','Para pasar allí las vacaciones','Para vivir allí con su padre'],'Quieren arreglar la casa para venderla.'],['¿Qué aparece mientras trabajan en la casa?',['Recuerdos y viejas discusiones','Un tesoro escondido','Unos vecinos nuevos'],'Cada rincón trae recuerdos y también vuelven las tensiones entre hermanos.']],
 gp:['Los tres hermanos echan de ___ a su padre.',['menos'],'«Echar de menos» significa sentir la falta de alguien. En América también se dice «extrañar».'],
 cl:['Trabajos en la casa','Sentimientos',['pintar','podar','reparar'],['nostalgia','tristeza','cariño']],
 bal:'Tres hermanos encuentran en un cajón una foto antigua de su padre. Escribe cuatro bocadillos en los que cada uno recuerda algo distinto. Usa el imperfecto (siempre decía…, cuando éramos pequeños…).',vq:'La casa Paco Roca'});

W({id:'el-arte-de-volar',t:'El arte de volar',autor:'Antonio Altarriba (guion) y Kim (dibujo)',pais:'España',anio:2009,revista:'Edicions de Ponent',lv:'B2',edad:'adulto',bloque:'novela_grafica_espana',mo:'pajaro',
 personajes:['Antonio Altarriba Lope, padre del guionista'],
 sens:'Trata la guerra y el suicidio del padre del autor en 2001. Recomendado para adultos.',
 resumen:'El guionista Antonio Altarriba cuenta la vida de su padre, también llamado Antonio, a lo largo de casi todo el siglo XX español. El relato recorre su juventud en el campo, la Guerra Civil, el exilio en Francia, el regreso a la España de la dictadura y una vejez llena de soledad. Lo dibujó Kim, conocido por su serie satírica «Martínez el facha». Es una historia sobre los sueños de libertad de toda una generación.',
 importancia:'Ganó el Premio Nacional del Cómic en 2010 y se considera una de las novelas gráficas españolas más importantes.',
 curiosidad:'Tiene una obra hermana, «El ala rota», dedicada a la madre del autor.',
 lengua:[['el exilio','salida del propio país por motivos políticos','Muchos republicanos españoles se exiliaron en Francia en 1939.'],['a lo largo de','durante todo un periodo','«A lo largo del siglo XX».'],['tocar fondo','llegar al peor momento','«Después de la guerra, tocó fondo».'],['volar','moverse por el aire; liberarse','El título juega con el sueño de libertad del protagonista.']],
 fuente:'https://en.wikipedia.org/wiki/Antonio_Altarriba',
 actividades:{antes:'Construid una línea del tiempo del siglo XX español con cinco fechas clave. Avisa de que la obra trata temas duros.',durante:'Leed el resumen y relacionad cada etapa de la vida del protagonista con un momento de la historia de España.',despues:'Escribid la biografía de una persona mayor de vuestra familia en un párrafo, combinando su vida con la historia de su país.'},
 q:[['¿De quién es la vida que cuenta el cómic?',['Del padre del guionista','De un pintor famoso','De un rey medieval'],'Antonio Altarriba narra la vida de su padre.'],['¿Qué periodos recorre el relato?',['La Guerra Civil, el exilio y la dictadura','La Edad Media y el Renacimiento','El futuro y otros planetas'],'La obra recorre casi todo el siglo XX español.']],
 gp:['Muchos republicanos españoles se ___ en Francia en 1939.',['exiliaron'],'«Exiliarse» es irse del propio país, normalmente por motivos políticos. Aquí está en pretérito indefinido.'],
 cl:['Hechos históricos','Etapas de la vida',['Guerra Civil','exilio','dictadura'],['infancia','madurez','vejez']],
 bal:'Imagina la conversación entre un joven que se va al exilio y su madre en la estación. Escribe cuatro bocadillos y una cartela con la fecha. Usa el futuro y el subjuntivo (cuando vuelvas…, ojalá…).',vq:'El arte de volar Altarriba Kim'});

W({id:'maria-y-yo',t:'María y yo',autor:'Miguel Gallardo (con María Gallardo)',pais:'España',anio:2007,revista:'Astiberri',lv:'A2',edad:'juvenil',bloque:'novela_grafica_espana',mo:'sol',
 personajes:['Miguel','María, su hija'],
 resumen:'Miguel Gallardo cuenta unas vacaciones con su hija María en un hotel de Gran Canaria. María tiene autismo, y su padre explica cómo ve ella el mundo, qué le gusta, qué le molesta y cómo se comunican los dos. Lo hace con mucho humor y mucho cariño, sin dramatismo. Es un libro corto, con dibujos sencillos, que ayuda a entender mejor a las personas autistas.',
 importancia:'Representa la diversidad y la discapacidad con naturalidad, humor y cariño. Se usa mucho en colegios e institutos.',
 curiosidad:'Gallardo dibuja pictogramas para que María pueda saber qué va a pasar cada día. El libro tuvo un documental en 2010 y una continuación, «María cumple 20 años».',
 lengua:[['el autismo','condición que afecta a la comunicación','Se dice «tener autismo», «ser autista» o «persona autista».'],['el pictograma','dibujo que representa una idea','María usa pictogramas para anticipar su día.'],['con cariño','con amor y ternura','«Lo cuenta con mucho cariño».'],['ir de vacaciones','viajar en el tiempo libre','«Este verano vamos de vacaciones a Canarias».']],
 fuente:'https://www.tebeosfera.com/documentos/maria_y_yo_de_gallardo.html',
 actividades:{antes:'Enseña algunos pictogramas (comer, dormir, playa) y pide que adivinen qué significan.',durante:'Leed el resumen y buscad las palabras que expresan sentimientos (humor, cariño). Comentad por qué el autor evita el dramatismo.',despues:'Cada estudiante dibuja su día de mañana con cinco pictogramas y lo explica a un compañero con «primero», «después» y «por último».'},
 q:[['¿Dónde pasan las vacaciones María y su padre?',['En un hotel de Gran Canaria','En una casa de campo','En un barco'],'El libro cuenta unas vacaciones en un hotel de Gran Canaria.'],['¿Cómo cuenta el autor la historia?',['Con humor y cariño','Con miedo y tristeza','Sin dibujos'],'Gallardo habla del autismo de su hija con humor y cariño, sin dramatismo.']],
 gp:['Gallardo dibuja ___ para que María sepa qué va a pasar.',['pictogramas'],'Un pictograma es un dibujo sencillo que representa una acción o una idea.'],
 cl:['Lugares del hotel','Actividades de vacaciones',['piscina','comedor','recepción'],['nadar','tomar el sol','pasear']],
 bal:'Diseña el día de vacaciones de una niña con cuatro viñetas de pictogramas (desayuno, playa, comida y piscina). Escribe una frase corta para cada viñeta y un bocadillo del padre. Usa «primero», «después», «luego» y «por último».',vq:'María y yo Miguel Gallardo'});

W({id:'bardin',t:'Bardín el superrealista',autor:'Max (Francesc Capdevila)',pais:'España',anio:2006,revista:'Ediciones La Cúpula',lv:'C1',edad:'adulto',bloque:'novela_grafica_espana',mo:'ojo',
 personajes:['Bardín'],
 resumen:'Bardín es un personaje que vive aventuras extrañas y oníricas, en las que los sueños, los objetos y las palabras cambian de forma sin previo aviso. Su mundo se inspira en el surrealismo de Luis Buñuel y Salvador Dalí. Su autor, Max, reunió estas historietas en un libro en 2006. Leerlo es como entrar en un sueño lleno de humor y de preguntas filosóficas.',
 importancia:'Ganó el primer Premio Nacional del Cómic, en 2007. Es un ejemplo del cómic de autor más experimental.',
 curiosidad:'Max empezó en el cómic underground de Barcelona en los años setenta y ochenta.',
 lengua:[['onírico','propio de los sueños','«Un paisaje onírico».'],['surrealista','absurdo, como un sueño','En España se usa mucho en la vida diaria. «¡Qué situación tan surrealista!».'],['sin previo aviso','de repente, sin avisar','«Las cosas cambian de forma sin previo aviso».'],['underground','cultura alternativa y no comercial','Es un anglicismo y en los textos cuidados se escribe en cursiva.']],
 fuente:'https://cccb.org/en/participants/file/max/22530',
 actividades:{antes:'Proyecta un cuadro surrealista de dominio público o describe un sueño absurdo y pregunta qué sensaciones provoca.',durante:'Leed el resumen y comentad el uso coloquial de «surrealista» en España. Recoged situaciones reales que os parezcan surrealistas.',despues:'Escribid un microrrelato onírico de cien palabras que empiece con «Aquella mañana, sin previo aviso,…».'},
 q:[['¿En qué se inspira el mundo de Bardín?',['En el surrealismo de Buñuel y Dalí','En el fútbol','En la cocina mediterránea'],'Su mundo onírico se inspira en el surrealismo.'],['¿Qué premio ganó en 2007?',['El primer Premio Nacional del Cómic','El Óscar','El Premio Cervantes'],'Fue la primera obra premiada con el Premio Nacional del Cómic.']],
 gp:['Cuando algo es muy absurdo, en España se dice «¡Qué situación tan ___!».',['surrealista'],'El adjetivo viene del movimiento artístico y se usa mucho en la lengua coloquial.'],
 cl:['Realidad','Sueño',['despertador','oficina','autobús'],['reloj que se derrite','pez que vuela','escalera infinita']],
 bal:'Escribe una tira surrealista de cuatro viñetas en la que un personaje abre la puerta de su casa y aparece en un lugar imposible. Escribe los bocadillos y una cartela final que haga pensar. Usa alguna estructura con «como si» + subjuntivo.',vq:'Max Bardín el superrealista'});

W({id:'las-meninas',t:'Las Meninas',autor:'Santiago García (guion) y Javier Olivares (dibujo)',pais:'España',anio:2014,revista:'Astiberri',lv:'B2',edad:'adulto',bloque:'novela_grafica_espana',mo:'marco',
 personajes:['Diego Velázquez','la corte de Felipe IV'],
 resumen:'Este cómic cuenta cómo pintó Diego Velázquez su cuadro más famoso, «Las Meninas», en la corte de Felipe IV. También muestra cómo el cuadro ha influido en artistas posteriores, como Goya o Picasso. El dibujo cambia de estilo según la época que cuenta. Lo escribió Santiago García y lo dibujó Javier Olivares.',
 importancia:'Ganó el Premio Nacional del Cómic en 2015. Une el cómic, la historia del arte y el Museo del Prado.',
 curiosidad:'Se publicó en inglés con el título «The Ladies-in-Waiting».',
 lengua:[['la menina','joven dama al servicio de la infanta','Es una palabra de origen portugués.'],['la corte','el rey y las personas que lo rodean','«Velázquez era pintor de la corte».'],['el lienzo','tela sobre la que se pinta','«Pintar un lienzo».'],['el autorretrato','retrato que un artista hace de sí mismo','Velázquez se pintó a sí mismo en Las Meninas.']],
 fuente:'https://www.astiberri.com/international/products/las-meninas',
 actividades:{antes:'Proyecta «Las Meninas» desde la web del Museo del Prado y pide que describan quién aparece y dónde está cada personaje.',durante:'Leed el resumen y explicad qué tiene de especial que el pintor aparezca dentro del cuadro.',despues:'Cada grupo elige otro cuadro famoso y propone en un párrafo cómo lo contaría en un cómic.'},
 q:[['¿Qué cuenta este cómic?',['Cómo pintó Velázquez «Las Meninas» y su influencia','La vida de un futbolista','Un viaje a Marte'],'Narra la creación del cuadro y su huella en otros artistas.'],['¿Quién dibujó el cómic?',['Javier Olivares','Diego Velázquez','Francisco Ibáñez'],'El guion es de Santiago García y el dibujo, de Javier Olivares.']],
 gp:['Velázquez se pintó a sí mismo en el cuadro, así que es un ___.',['autorretrato'],'Un autorretrato es el retrato que un artista hace de sí mismo.'],
 cl:['Pintura','Cómic',['lienzo','pincel','caballete'],['viñeta','bocadillo','cartela']],
 bal:'Imagina que los personajes de un cuadro famoso hablan cuando el museo cierra por la noche. Escribe cinco bocadillos. ¿De qué se quejan? ¿Qué opinan de los visitantes? Usa fórmulas de cortesía y el tratamiento de usted.',vq:'Las Meninas cómic Santiago García Javier Olivares'});

W({id:'estamos-todas-bien',t:'Estamos todas bien',autor:'Ana Penyas',autora:true,pais:'España',anio:2017,revista:'Salamandra Graphic',lv:'B1',edad:'adulto',bloque:'novela_grafica_espana',mo:'taza',
 personajes:['Maruja y Herminia, las abuelas de la autora'],
 resumen:'Ana Penyas cuenta la vida de sus dos abuelas, Maruja y Herminia. Ambas fueron amas de casa durante el franquismo y dedicaron su vida a cuidar de los demás. Ahora, ya mayores, recuerdan su juventud, su matrimonio y sus sueños. Con un dibujo muy personal, la autora da voz a unas mujeres cuyas historias casi nunca se cuentan.',
 importancia:'Con esta obra, Ana Penyas fue la primera mujer que ganó el Premio Nacional del Cómic, en 2018.',
 curiosidad:'Antes había ganado el Premio Fnac-Salamandra Graphic y el de Autora Revelación del Salón del Cómic de Barcelona.',
 lengua:[['el ama de casa','persona que se dedica a las tareas del hogar','Es femenina, pero en singular lleva «el» (el ama de casa, las amas de casa).'],['cuidar de alguien','atender a una persona que lo necesita','«Cuidó de sus padres y de sus hijos».'],['dar voz a alguien','permitir que alguien se exprese','«El libro da voz a las mujeres mayores».'],['la abuela materna','la madre de tu madre','La madre de tu padre es la abuela paterna.']],
 fuente:'https://en.wikipedia.org/wiki/Ana_Penyas',
 actividades:{antes:'Pregunta qué saben de la vida de sus abuelas cuando eran jóvenes y qué les gustaría preguntarles.',durante:'Leed el resumen y comentad el título. ¿Por qué «todas» y no «todos»? ¿Quién lo dice y en qué situación?',despues:'Preparad una entrevista de cinco preguntas para una persona mayor y, si es posible, hacedla en casa.'},
 q:[['¿Sobre quién escribe Ana Penyas?',['Sobre sus dos abuelas','Sobre una astronauta','Sobre un equipo de fútbol'],'Cuenta la vida de sus abuelas, Maruja y Herminia.'],['¿Qué consiguió Ana Penyas en 2018?',['Ser la primera mujer que ganó el Premio Nacional del Cómic','Abrir una editorial','Ganar un Goya'],'Fue la primera autora premiada con el Premio Nacional del Cómic.']],
 gp:['Maruja y Herminia fueron ___ de casa durante el franquismo.',['amas'],'«Ama» es femenino, pero en singular lleva «el» porque empieza por a tónica. En plural, las amas.'],
 cl:['Tareas de casa','Recuerdos de juventud',['planchar','cocinar','limpiar'],['primer baile','boda','viaje']],
 bal:'Entrevista a una persona mayor de tu familia, real o imaginaria, y convierte una de sus respuestas en una viñeta. Escribe tres bocadillos de la conversación y una cartela con su recuerdo. Usa el imperfecto y el indefinido.',vq:'Ana Penyas Estamos todas bien'});

W({id:'un-medico-novato',t:'Un médico novato',autor:'Sento (Vicente Llobell)',pais:'España',anio:2013,revista:'Salamandra Graphic y Sins Entido',lv:'B2',edad:'adulto',bloque:'novela_grafica_espana',mo:'cruz',
 personajes:['Pablo Uriel, joven médico'],
 sens:'Trata la violencia de la Guerra Civil. Recomendado para adultos.',
 resumen:'Un médico novato se basa en las memorias de Pablo Uriel, que acababa de terminar la carrera de Medicina cuando empezó la Guerra Civil, en 1936. El joven médico queda atrapado en el conflicto y vive de cerca la violencia y el miedo. El dibujante Sento convierte su testimonio en una historia emocionante y humana. Es el primer tomo de una trilogía sobre la guerra.',
 importancia:'Forma una trilogía con «Atrapado en Belchite» y «Vencedor y vencido», que permite seguir la guerra a través de la experiencia de una persona.',
 curiosidad:'Ganó el VI Premio Internacional Fnac-Sins Entido de Novela Gráfica, al que se presentaron 153 obras.',
 lengua:[['el novato','persona sin experiencia','«Soy novato en este trabajo».'],['la carrera','estudios universitarios','«Terminar la carrera de Medicina».'],['las memorias','libro en el que alguien cuenta su vida','Se usa en plural. «Escribió sus memorias».'],['quedar atrapado','no poder salir de un lugar o de una situación','«Quedó atrapado en la guerra».']],
 fuente:'https://www.astiberri.com/international/products/dr-uriel',
 actividades:{antes:'Pregunta cómo se sienten las personas en su primer día de trabajo y anota las emociones en la pizarra.',durante:'Leed el resumen y explicad la diferencia entre «memorias», «biografía» y «testimonio».',despues:'Escribid una entrada de diario del joven médico en su primer día en el hospital, con el pretérito perfecto o el indefinido.'},
 q:[['¿En qué se basa el cómic?',['En las memorias de Pablo Uriel','En una novela de ciencia ficción','En una película de Hollywood'],'Se basa en las memorias de un joven médico.'],['¿Cuándo empieza la historia?',['Al comienzo de la Guerra Civil, en 1936','En el año 2000','En la Edad Media'],'Pablo Uriel acababa de terminar Medicina cuando empezó la guerra.']],
 gp:['Una persona sin experiencia es un ___.',['novato'],'Novato o novata significa principiante.'],
 cl:['Hospital','Guerra',['enfermera','quirófano','venda'],['frente','trinchera','bombardeo']],
 bal:'Tu primer día en un trabajo nuevo, como novato o novata. Escribe una tira de cuatro viñetas con sus bocadillos (los nervios, el primer error, la ayuda de un compañero y el final). Usa expresiones de ánimo como «¡ánimo!», «no te preocupes» o «todos empezamos así».',vq:'Sento Un médico novato'});

W({id:'una-posibilidad-entre-mil',t:'Una posibilidad entre mil',autor:'Cristina Durán y Miguel Ángel Giner Bou',autora:true,pais:'España',anio:2009,revista:'Sins Entido',lv:'B1',edad:'adulto',bloque:'novela_grafica_espana',mo:'estrella',
 personajes:['Cristina, Miguel Ángel y su hija'],
 resumen:'Cristina Durán y Miguel Ángel Giner Bou cuentan su experiencia como madre y padre de una niña con parálisis cerebral. La historia empieza con el nacimiento de su hija y sigue con las visitas a los médicos, las terapias y las dudas. También muestra los pequeños avances que llenan de alegría a la familia. Es un relato sincero sobre el amor, el esfuerzo y la diversidad funcional.',
 importancia:'Habla de la diversidad funcional en primera persona. El dúo ganó después el Premio Nacional del Cómic 2019 con «El día 3», junto a Laura Ballester.',
 curiosidad:'Fue finalista del Premio Nacional del Cómic en 2010.',
 lengua:[['la parálisis cerebral','trastorno que afecta al movimiento','Se produce por una lesión en el cerebro, a menudo durante el nacimiento.'],['la diversidad funcional','expresión alternativa a «discapacidad»','Se usa para destacar que hay capacidades diferentes.'],['el avance','paso hacia delante, progreso','«Cada pequeño avance era una fiesta».'],['salir adelante','superar una dificultad','«Juntos salieron adelante».']],
 fuente:'https://www.astiberri.com/international/products/una-posibilidad',
 actividades:{antes:'Pregunta qué palabras conocen para hablar de la discapacidad y comentad por qué algunas se consideran respetuosas y otras no.',durante:'Leed el resumen y buscad las palabras que expresan esfuerzo y las que expresan alegría.',despues:'Escribid un mensaje de felicitación a una familia por un pequeño gran logro, con exclamaciones y el pretérito perfecto (¡lo habéis conseguido!).'},
 q:[['¿Quiénes cuentan esta historia?',['La madre y el padre de la niña','Los médicos del hospital','Una periodista'],'Cristina Durán y Miguel Ángel Giner Bou narran su propia experiencia.'],['¿Qué llena de alegría a la familia?',['Los pequeños avances de su hija','Un viaje en barco','Un premio de lotería'],'El relato muestra cómo cada pequeño avance se vive como una gran alegría.']],
 gp:['Es un relato sobre el amor, el esfuerzo y la diversidad ___.',['funcional'],'«Diversidad funcional» es una expresión que se usa como alternativa a «discapacidad».'],
 cl:['Palabras del hospital','Palabras de la familia',['terapia','diagnóstico','consulta'],['abrazo','cumpleaños','paseo']],
 bal:'Escribe una tira de tres viñetas sobre una pequeña victoria de cada día, como dar un paso, decir una palabra nueva o montar en bici. Escribe los bocadillos de la familia que lo celebra. Usa exclamaciones como «¡qué bien!» o «¡lo has conseguido!».',vq:'Una posibilidad entre mil Cristina Durán Giner Bou'});

W({id:'el-cuerpo-de-cristo',t:'El cuerpo de Cristo',autor:'Bea Lema',autora:true,pais:'España',anio:2023,revista:'Astiberri (origen en «O corpo de Cristo», premio Castelao 2017)',lv:'C1',edad:'adulto',bloque:'novela_grafica_espana',mo:'hilo',
 personajes:['una niña','su madre'],
 sens:'Trata la enfermedad mental y la religión, y recibió críticas de un grupo religioso. Recomendado para adultos.',
 resumen:'Una niña cuenta cómo es crecer junto a una madre que sufre una enfermedad mental. Viven en Galicia, en un ambiente muy religioso, y la madre busca alivio tanto en los médicos como en la fe. La niña observa, pregunta y trata de entender lo que pasa en su casa. Bea Lema mezcla el dibujo con el bordado y otras técnicas para expresar emociones difíciles de poner en palabras.',
 importancia:'Ganó el Premio Nacional del Cómic en 2024. Es una obra muy innovadora por su forma y muy valiente por su tema.',
 curiosidad:'Su edición francesa ganó el Premio del Público del festival de Angulema en 2024. Nació de una versión en gallego, «O corpo de Cristo», premiada en 2017.',
 lengua:[['la salud mental','bienestar emocional y psicológico','Hoy se habla de ella con más naturalidad que antes.'],['el bordado','dibujo hecho con hilo y aguja','Bea Lema borda algunas páginas de su libro.'],['buscar alivio','intentar que algo duela menos','«Buscaba alivio en la fe».'],['poner en palabras','expresar algo difícil con el lenguaje','«Hay emociones difíciles de poner en palabras».']],
 fuente:'https://en.wikipedia.org/wiki/Bea_Lema',
 actividades:{antes:'Avisa del tema. Pregunta cómo se habla de la salud mental en sus países y qué ha cambiado en los últimos años.',durante:'Leed el resumen y analizad el punto de vista. ¿Qué cambia cuando una historia adulta la cuenta una niña?',despues:'Escribid una reseña crítica de unas 150 palabras sobre por qué el cómic es un buen medio para hablar de temas difíciles.'},
 q:[['¿Desde qué mirada se cuenta la historia?',['Desde la de una niña','Desde la de un médico','Desde la de un sacerdote'],'La narradora es una niña que intenta entender la enfermedad de su madre.'],['¿Qué técnica original usa la autora?',['El bordado junto al dibujo','Solo fotografías','Esculturas de barro'],'Bea Lema combina el dibujo, el bordado y otras técnicas.']],
 gp:['La madre busca ___ en los médicos y en la fe.',['alivio'],'«Buscar alivio» es intentar que el sufrimiento sea menor.'],
 cl:['Técnicas artísticas','Emociones',['bordado','acuarela','collage'],['angustia','ternura','confusión']],
 bal:'Escribe una viñeta en la que una niña hace a un adulto una pregunta difícil sobre algo que no entiende en su familia. Escribe los dos bocadillos y un globo de pensamiento con lo que la niña no se atreve a decir. Cuida el registro y la empatía.',vq:'Bea Lema El cuerpo de Cristo'});

W({id:'lo-sabes-aunque-no-te-lo-he-dicho',t:'Lo sabes aunque no te lo he dicho',autor:'Candela Sierra',autora:true,pais:'España',anio:2024,revista:'Astiberri, colección Sillón Orejero',lv:'B2',edad:'adulto',bloque:'novela_grafica_espana',mo:'bocadillo',
 personajes:['personajes de la vida diaria y sus pequeñas miserias'],
 say:'La autora se llama Candela, como yo. ¡Y además habla de lo que nos callamos! Este libro tenía que presentarlo yo.',
 resumen:'Este libro reúne historias sobre las cosas que pensamos pero no decimos. Sus personajes conviven con pequeñas miserias cotidianas, como el ego o los malentendidos, y muchas veces no se atreven a hablar claro. Candela Sierra observa con humor y con una mirada muy fresca lo difícil que es comunicarse. El título ya anuncia el tema central, todo lo que queda sin decir.',
 importancia:'Ganó el Premio Nacional del Cómic en 2025 y representa a la nueva generación de autoras.',
 curiosidad:'El jurado destacó su mirada fresca sobre las posibilidades del cómic.',
 lengua:[['hablar claro','decir las cosas directamente','«Prefiero que me hables claro».'],['no atreverse a algo','no tener valor para hacerlo','«No me atrevo a decírselo».'],['tirar indirectas','decir algo sin decirlo abiertamente','«No me tires indirectas y dímelo a la cara».'],['el malentendido','error al entender a otra persona','«Fue solo un malentendido».']],
 fuente:'https://www.astiberri.com/international/products/lo-sabes-aunque-no-te-lo-he-dicho',
 actividades:{antes:'Pregunta en qué situaciones prefieren no decir lo que piensan (en una cena familiar, en el trabajo, con amigos).',durante:'Leed el resumen y explicad el título. ¿Qué tiempo verbal tiene cada parte («lo sabes» y «no te lo he dicho») y por qué?',despues:'Escribid una tira en la que los bocadillos y los globos de pensamiento se contradicen, y representadla en voz alta.'},
 q:[['¿De qué tratan las historias?',['De lo que pensamos pero no decimos','De viajes en el tiempo','De competiciones deportivas'],'El tema central es todo lo que queda sin decir.'],['¿Cómo observa la autora la comunicación?',['Con humor y una mirada fresca','Con el tono de un manual técnico','Sin personajes'],'El jurado del premio destacó su mirada fresca.']],
 gp:['Fue solo un ___, porque no te entendí bien.',['malentendido'],'Un malentendido es un error al interpretar lo que dice otra persona.'],
 cl:['Hablar claro','Tirar indirectas',['Me molesta que llegues tarde.','Necesito ayuda.','No estoy de acuerdo.'],['¡Qué pronto llegas hoy!','Algunos no ayudan nunca…','Bueno, si tú lo dices…'],'Una indirecta dice algo sin nombrarlo. «¡Qué pronto llegas hoy!», dicho a alguien que llega tarde, es una ironía.'],
 bal:'Escribe una tira de tres viñetas con dos personajes que dicen una cosa en los bocadillos y piensan otra en los globos de pensamiento. El contraste debe hacer gracia. Usa al menos una indirecta.',vq:'Candela Sierra Lo sabes aunque no te lo he dicho'});

/* ================= Historieta latinoamericana ================= */
W({id:'patoruzu',t:'Patoruzú e Isidoro Cañones',autor:'Dante Quinterno',pais:'Argentina',anio:1928,revista:'Diario Crítica (Buenos Aires); revista propia desde 1936',lv:'B1',edad:'juvenil',bloque:'latinoamerica',mo:'montana',
 personajes:['Patoruzú, cacique de la Patagonia','Isidoro Cañones, su padrino'],
 sens:'Las historietas antiguas pueden mostrar estereotipos sobre los pueblos indígenas. Coméntalos en clase con espíritu crítico.',
 resumen:'Patoruzú es un cacique de la Patagonia con una fuerza enorme, un gran corazón y muchísimo dinero. Su padrino, Isidoro Cañones, es un joven de Buenos Aires vividor y caradura que siempre se mete en líos. Patoruzú, noble e ingenuo, lo ayuda una y otra vez. Dante Quinterno creó al personaje en 1928 y en 1936 le dio revista propia.',
 importancia:'Es uno de los personajes más populares de la historieta argentina. Según varias fuentes, su revista llegó a vender 300.000 ejemplares por semana.',
 curiosidad:'Isidoro tuvo después su propia revista. Hoy conviene comentar en clase cómo representaban las historietas antiguas a los pueblos indígenas.',
 lengua:[['el padrino','protector; hombre que acompaña en un bautizo','Isidoro es el padrino de Patoruzú, aunque es él quien siempre necesita ayuda.'],['el vividor','persona que vive bien sin trabajar','«Isidoro es un vividor».'],['el caradura','persona que no tiene vergüenza','«¡Qué caradura! Me pidió plata otra vez». En Argentina, «plata» es dinero.'],['meterse en líos','tener problemas por culpa propia','«Siempre se mete en líos».']],
 fuente:'https://en.wikipedia.org/wiki/Patoruz%C3%BA',
 actividades:{antes:'Localiza la Patagonia en un mapa y pregunta qué saben de los pueblos originarios de Argentina.',durante:'Leed el resumen y comparad a Patoruzú e Isidoro con adjetivos opuestos (noble y caradura, generoso y vividor).',despues:'Debate breve. ¿Cómo debería representarse hoy a un personaje indígena en una historieta? Escribid tres recomendaciones.'},
 q:[['¿Cómo es Patoruzú?',['Fuerte, noble y muy rico','Débil y tacaño','Vago y mentiroso'],'Es un cacique patagónico con una fuerza enorme, un gran corazón y mucho dinero.'],['¿Qué hace siempre Isidoro?',['Se mete en líos','Salva el mundo','Trabaja en un banco'],'Isidoro es un vividor que siempre se mete en problemas.']],
 gp:['Isidoro es un ___ porque no tiene vergüenza.',['caradura'],'«Caradura» se escribe en una sola palabra y sirve para hombres y mujeres (un caradura, una caradura).'],
 cl:['Patoruzú','Isidoro',['noble','generoso','fuerte'],['vividor','caradura','juerguista']],
 bal:'Un amigo rico y generoso y otro que siempre pide favores hablan por teléfono. Escribe cuatro bocadillos (la petición, la excusa, la respuesta generosa y la sorpresa final). Usa el voseo rioplatense (vos tenés, vos podés) en uno de los personajes.',vq:'Patoruzú Quinterno historieta'});

W({id:'el-eternauta',t:'El Eternauta',autor:'Héctor Germán Oesterheld (guion) y Francisco Solano López (dibujo)',pais:'Argentina',anio:1957,revista:'Hora Cero Semanal (1957-1959)',lv:'B2',edad:'juvenil',bloque:'latinoamerica',mo:'nieve',
 personajes:['Juan Salvo','Favalli','Franco'],
 resumen:'Una noche, en Buenos Aires, empieza a caer una nieve brillante que mata a todo el que la toca. Juan Salvo y un grupo de amigos, que estaban jugando a las cartas en su casa, se protegen con trajes improvisados y descubren que es el comienzo de una invasión extraterrestre. Juntos intentan sobrevivir y resistir. Lo escribió Héctor Germán Oesterheld y lo dibujó Francisco Solano López entre 1957 y 1959.',
 importancia:'Es la obra cumbre de la historieta argentina, famosa por su «héroe colectivo», porque nadie se salva solo. Su guionista fue desaparecido por la dictadura militar en 1977.',
 curiosidad:'En Argentina, el 4 de septiembre es el Día de la Historieta, porque ese día de 1957 salió la primera entrega. En 2025 se estrenó una serie basada en la obra.',
 lengua:[['la nevada','caída de nieve','«Una nevada mortal cubre la ciudad».'],['nadie se salva solo','solo se sobrevive en grupo','Es la idea central de la obra y se cita mucho en Argentina.'],['el desaparecido','persona secuestrada por la dictadura','En la historia argentina designa a las víctimas de la dictadura de 1976 a 1983 cuyo destino se ocultó.'],['el héroe colectivo','un grupo que actúa como protagonista','En lugar de un único superhéroe, el protagonista es el grupo.']],
 fuente:'https://en.wikipedia.org/wiki/The_Eternaut',
 actividades:{antes:'Pregunta qué historias de invasiones extraterrestres conocen y qué suele hacer el héroe en ellas.',durante:'Leed el resumen y explicad la idea del «héroe colectivo». Comparadla con los superhéroes que actúan solos.',despues:'Investigad la historia de Oesterheld y escribid una breve nota biográfica con el pretérito indefinido y la voz pasiva.'},
 q:[['¿Qué cae sobre Buenos Aires?',['Una nieve mortal','Una lluvia de flores','Granizo de colores'],'Una nevada brillante mata a quien la toca.'],['¿Qué descubren Juan Salvo y sus amigos?',['El comienzo de una invasión extraterrestre','Un tesoro enterrado','Una cura para la nieve'],'La nevada es el inicio de una invasión.']],
 gp:['Oesterheld fue ___ por la dictadura militar en 1977.',['desaparecido'],'En la historia argentina, «desaparecido» designa a las personas secuestradas por la dictadura cuyo destino se ocultó.'],
 cl:['Ciencia ficción','Vida cotidiana',['invasión','extraterrestre','traje aislante'],['partida de cartas','barrio','vecino']],
 bal:'Una tarde normal en tu barrio empieza a pasar algo imposible. Escribe una tira de cuatro viñetas con bocadillos y cartelas (la calma, la señal extraña, el miedo y la decisión del grupo). Usa el pluscuamperfecto en una cartela (ya había empezado…).',vq:'El Eternauta Oesterheld Solano López'});

W({id:'mafalda',t:'Mafalda',autor:'Quino (Joaquín Salvador Lavado)',pais:'Argentina',anio:1964,revista:'Primera Plana; después El Mundo y Siete Días Ilustrados',lv:'A2',edad:'juvenil',bloque:'latinoamerica',mo:'mundo',
 personajes:['Mafalda','Felipe','Manolito','Susanita','Miguelito','Libertad','Guille'],
 resumen:'Mafalda es una niña de clase media que vive en Buenos Aires. Es muy curiosa y hace preguntas incómodas sobre el mundo, la paz, la justicia y la política. Odia la sopa y se preocupa mucho por el planeta. Sus amigos tienen personalidades muy distintas, como el soñador Felipe, el comerciante Manolito o Susanita, que sueña con formar una familia y discute a menudo con Mafalda. Quino publicó la tira entre 1964 y 1973.',
 importancia:'Es la tira latinoamericana más famosa del mundo. Se ha traducido a decenas de lenguas y se usa en clases de español de todos los niveles.',
 curiosidad:'Durante el franquismo, la editorial Lumen tuvo que poner «para adultos» en la portada de los libros de Mafalda por la censura.',
 lengua:[['la pregunta incómoda','pregunta difícil de responder','Mafalda siempre hace preguntas incómodas.'],['el vos','forma de «tú» en Argentina','En Buenos Aires se dice «vos sos» en lugar de «tú eres».'],['la tira cómica','historieta corta de pocas viñetas','Se publica en periódicos y revistas.'],['¡Qué asco!','expresión de rechazo','Lo que dice cualquier niño ante una comida que odia.']],
 fuente:'https://en.wikipedia.org/wiki/Mafalda',
 actividades:{antes:'Pregunta qué preguntas incómodas hacen los niños a los adultos. Escribid tres en la pizarra.',durante:'Leed el resumen y relacionad a cada amigo de Mafalda con su rasgo. Después, practicad el voseo con los verbos ser, tener y poder.',despues:'Cada estudiante escribe la pregunta incómoda que Mafalda haría hoy sobre el mundo actual y la comenta con el grupo.'},
 q:[['¿Dónde vive Mafalda?',['En Buenos Aires','En Madrid','En Lima'],'Mafalda es una niña de Buenos Aires.'],['¿Qué comida odia Mafalda?',['La sopa','El chocolate','La pizza'],'Su odio a la sopa es uno de sus rasgos más conocidos.']],
 gp:['Mafalda hace preguntas ___ sobre el mundo.',['incómodas'],'El adjetivo concuerda con «preguntas» en femenino plural.'],
 cl:['Tú (España y otros países)','Vos (Argentina)',['tú eres','tú tienes','tú puedes'],['vos sos','vos tenés','vos podés']],
 bal:'Una niña muy curiosa le hace a su padre una pregunta difícil durante la cena. Escribe una tira de tres viñetas (la pregunta, la respuesta que no responde y el comentario final de la niña). Si quieres, usa el voseo.',vq:'Mafalda Quino historia'});

W({id:'inodoro-pereyra',t:'Inodoro Pereyra',autor:'Roberto Fontanarrosa',pais:'Argentina',anio:1972,revista:'Revista Hortensia (Córdoba); diario Clarín desde 1976',lv:'C1',edad:'adulto',bloque:'latinoamerica',mo:'mate',
 personajes:['Inodoro Pereyra, gaucho','Mendieta, su perro que habla','Eulogia Tapia'],
 resumen:'Inodoro Pereyra es un gaucho solitario que vive en la pampa argentina con Mendieta, un perro que habla y opina de todo. La serie parodia la imagen heroica del gaucho de la literatura y del folclore, como la del «Martín Fierro». Sus diálogos están llenos de refranes inventados, juegos de palabras y rasgos del español rural rioplatense. Roberto Fontanarrosa la creó en 1972.',
 importancia:'Juega con la lengua del campo argentino y con la tradición literaria. Es excelente para estudiar las variedades del español en niveles altos.',
 curiosidad:'En el Paseo de la Historieta de Buenos Aires hay esculturas de Inodoro y Mendieta.',
 lengua:[['el gaucho','jinete de la pampa','Es una figura central de la cultura rioplatense.'],['la pampa','gran llanura de Argentina','También se habla de «el campo».'],['¡Che!','palabra para llamar o dirigirse a alguien','Muy típica del Río de la Plata. «¡Che, vení!».'],['el refrán','frase popular con una enseñanza','Inodoro inventa refranes absurdos que parecen sabios.']],
 fuente:'https://en.wikipedia.org/wiki/Inodoro_Pereyra',
 actividades:{antes:'Presenta el «Martín Fierro» y la figura del gaucho con imágenes de dominio público.',durante:'Leed el resumen y localizad los rasgos del español rioplatense que conocéis. Explicad qué es una parodia literaria.',despues:'Inventad tres refranes absurdos con la estructura de refranes reales («Quien mucho…», «No por mucho…») y explicad su falsa enseñanza.'},
 q:[['¿Quién es Mendieta?',['El perro que habla de Inodoro','Su vecino del pueblo','Su caballo'],'Mendieta es un perro que habla y opina de todo.'],['¿Qué parodia la serie?',['La imagen heroica del gaucho','Las películas de espías','Los superhéroes estadounidenses'],'Se ríe de la imagen idealizada del gaucho en la literatura y el folclore.']],
 gp:['La pampa es una gran ___ de Argentina.',['llanura'],'Una llanura es un terreno extenso y sin montañas.'],
 cl:['Campo','Ciudad',['gaucho','pampa','caballo'],['subte','rascacielos','semáforo'],'«Subte» es el metro de Buenos Aires.'],
 bal:'Escribe una tira de tres viñetas en la que un gaucho y su perro filósofo discuten sobre la vida moderna (el móvil, las redes sociales). Inventa un refrán absurdo para el final e incluye rasgos del español rioplatense.',vq:'Inodoro Pereyra Fontanarrosa'});

W({id:'mujeres-alteradas',t:'Mujeres alteradas',autor:'Maitena (Maitena Burundarena)',autora:true,pais:'Argentina',anio:1993,revista:'Revista Para Ti (Buenos Aires)',lv:'B2',edad:'adulto',bloque:'latinoamerica',mo:'taza',
 personajes:['mujeres urbanas de distintas edades'],
 resumen:'Mujeres alteradas es una serie de viñetas de humor sobre la vida cotidiana de mujeres de distintas edades. Trata temas como la pareja, el trabajo, el cuerpo, la familia o la amistad, y se ríe de las contradicciones de todos los días. Maitena empezó a publicarla en 1993 en la revista argentina Para Ti. Sus recopilaciones tuvieron un gran éxito en Argentina y en España.',
 importancia:'Maitena es una de las autoras de humor gráfico más leídas en español, y sus libros se han traducido a varias lenguas.',
 curiosidad:'Más tarde publicó en el diario La Nación y en su revista dominical. De allí salieron libros como «Superadas» y «Curvas peligrosas».',
 lengua:[['estar alterado','estar nervioso o agitado','«Hoy estoy un poco alterada».'],['la contradicción','cosa que se opone a otra','«Las contradicciones de la vida diaria».'],['¡No doy más!','estoy agotada (Argentina)','En España se diría «¡No puedo más!».'],['reírse de uno mismo','tomarse con humor los propios defectos','Es la clave del humor de Maitena.']],
 fuente:'https://en.wikipedia.org/wiki/Maitena_Burundarena',
 actividades:{antes:'Pregunta qué contradicciones cotidianas reconocen en sí mismos (apuntarse al gimnasio y no ir, prometer dormir pronto…).',durante:'Leed el resumen y comparad expresiones argentinas y españolas. ¿Qué otras diferencias de vocabulario conocéis?',despues:'Cada grupo prepara una viñeta de humor sobre una contradicción y la presenta a la clase.'},
 q:[['¿De qué trata la serie?',['De la vida cotidiana de las mujeres','De aventuras en la selva','De robots del futuro'],'Habla con humor de la pareja, el trabajo, el cuerpo, la familia y la amistad.'],['¿Dónde se publicó primero?',['En la revista argentina Para Ti','En un periódico de México','En una revista de Chile'],'Maitena la publicó desde 1993 en Para Ti.']],
 gp:['Hoy estoy un poco ___ porque tengo demasiado trabajo.',['alterada','alterado'],'«Estar alterado» significa estar nervioso. Con «estar» expresamos un estado.'],
 cl:['Argentina','España',['¡No doy más!','laburo','pibe'],['¡No puedo más!','curro','chaval'],'«Laburo» y «curro» significan trabajo; «pibe» y «chaval», chico.'],
 bal:'Escribe una viñeta de humor sobre una contradicción de la vida diaria, como apuntarse al gimnasio y no ir nunca. Escribe un bocadillo y un globo de pensamiento que se contradigan. Usa el registro coloquial.',vq:'Maitena Mujeres alteradas'});

W({id:'macanudo',t:'Macanudo',autor:'Liniers (Ricardo Siri)',pais:'Argentina',anio:2002,revista:'Diario La Nación (Buenos Aires)',lv:'A2',edad:'infantil',bloque:'latinoamerica',mo:'luna',
 personajes:['Enriqueta y su gato Fellini','Martín y Olga, un monstruo imaginario','los pingüinos','los duendes'],
 resumen:'Macanudo es una tira poética y surrealista que no tiene un protagonista fijo. Cada día puede aparecer un personaje distinto, como Enriqueta, una niña a la que le encanta leer, y su gato Fellini, o Martín y su amiga imaginaria Olga, un monstruo peludo. También hay pingüinos, duendes y personajes misteriosos. Liniers empezó a publicarla en 2002 en el diario argentino La Nación.',
 importancia:'Liniers es uno de los autores latinoamericanos más reconocidos del siglo XXI. Su humor tierno funciona con todas las edades.',
 curiosidad:'Olga, el monstruo peludo, solo dice «Olga». Y «macanudo» es una palabra del Río de la Plata que significa «estupendo».',
 lengua:[['¡Macanudo!','¡estupendo! (Río de la Plata)','«¿Vamos al cine?». «¡Macanudo!».'],['peludo','con mucho pelo','«Un monstruo azul y peludo».'],['imaginario','que solo existe en la imaginación','«Una amiga imaginaria».'],['la contratapa','la última página de un periódico','En España se dice «contraportada».']],
 fuente:'https://buenosaires.gob.ar/gcaba_historico/construccionciudadana/paseodelahistorieta/autores/liniers',
 actividades:{antes:'Pregunta si tuvieron un amigo imaginario de pequeños y cómo era.',durante:'Leed el resumen y describid a los personajes con adjetivos. Aprended a usar «¡Macanudo!» para aceptar un plan.',despues:'Cada estudiante dibuja un personaje nuevo para la tira y lo presenta con tres frases.'},
 q:[['¿Quién es Olga?',['Un monstruo imaginario y peludo','La abuela de Enriqueta','Una pingüina'],'Olga es la amiga imaginaria de Martín, un monstruo peludo.'],['¿Qué significa «macanudo»?',['Estupendo','Aburrido','Pequeño'],'Es una palabra rioplatense que significa «estupendo».']],
 gp:['Enriqueta tiene un gato que se llama ___.',['Fellini'],'El gato de Enriqueta se llama como el famoso director de cine italiano.'],
 cl:['Personas','Seres fantásticos',['Enriqueta','Martín','un lector'],['duende','monstruo','hada']],
 bal:'Inventa un amigo imaginario para ti. Escribe una tira de tres viñetas (cómo es, qué dice, ¡solo una palabra!, y qué aventura vivís juntos). Usa adjetivos de descripción física.',vq:'Liniers Macanudo'});

W({id:'condorito',t:'Condorito',autor:'Pepo (René Ríos Boettiger)',pais:'Chile',anio:1949,revista:'Revista Okey (Zig-Zag); revista propia desde 1955',lv:'A2',edad:'juvenil',bloque:'latinoamerica',mo:'montana',ono:['plop','plaf','nam','glups'],
 personajes:['Condorito','Yayita, su novia','don Chuma','Coné, su sobrino','Pepe Cortisona, su rival'],
 resumen:'Condorito es un cóndor con rasgos humanos que vive en Pelotillehue, un pueblo imaginario de Chile. Es pícaro, simpático y un poco fanfarrón, y casi siempre termina en apuros. Cada página es un chiste completo. Cuando el final es absurdo, algún personaje se cae de espaldas en la última viñeta. Pepo lo creó en 1949 para la revista Okey.',
 importancia:'Es el personaje de historieta más popular de Chile y es conocido en toda América Latina.',
 curiosidad:'La onomatopeya más famosa de la serie es «¡Plop!», el sonido del personaje que se cae de espaldas ante un final absurdo.',
 lengua:[['¡Plop!','caerse de espaldas ante un final absurdo','Hoy se usa en Chile para expresar sorpresa o perplejidad.'],['el fanfarrón','persona que presume de lo que no es','«No seas fanfarrón».'],['pícaro','astuto y travieso','Condorito es pícaro, pero buena persona.'],['el cóndor','gran ave de los Andes','Aparece en el escudo de Chile y en el de otros países andinos.']],
 fuente:'https://www.memoriachilena.gob.cl/602/w3-article-3343.html',
 actividades:{antes:'Muestra una foto de un cóndor y localiza los Andes en un mapa. Pregunta qué animales son símbolo de sus países.',durante:'Leed el resumen y explicad qué es un remate. Practicad «¡Plop!» con chistes cortos que terminan de forma absurda.',despues:'En grupos, escribid un chiste de cuatro viñetas con final absurdo y representadlo. El público responde «¡Plop!».'},
 q:[['¿Qué animal es Condorito?',['Un cóndor con rasgos humanos','Un perro que habla','Un loro'],'Condorito es un cóndor, la gran ave de los Andes.'],['¿Qué pasa en la última viñeta cuando el final es absurdo?',['Un personaje se cae de espaldas','Todos se ponen a cantar','Aparece un superhéroe'],'Es el famoso «¡Plop!» de la serie.']],
 gp:['Condorito vive en ___, un pueblo imaginario de Chile.',['Pelotillehue'],'Pelotillehue es el pueblo ficticio de la serie.'],
 cl:['Aves','Mamíferos',['cóndor','loro','pingüino'],['perro','huemul','llama'],'El huemul es un ciervo de los Andes del sur y, como el cóndor, aparece en el escudo de Chile.'],
 bal:'Escribe un chiste de cuatro viñetas con un final absurdo. En la última viñeta, alguien se cae de espaldas y dice «¡Plop!». Escribe los bocadillos y piensa bien el remate.',vq:'Condorito Pepo historia'});

W({id:'mampato',t:'Mampato',autor:'Eduardo Armstrong y Óscar Vega; después, Themo Lobos',pais:'Chile',anio:1968,revista:'Revista Mampato (Editorial Lord Cochrane)',lv:'A2',edad:'infantil',bloque:'latinoamerica',mo:'reloj',
 personajes:['Mampato','Ogú, un cavernícola','Rena, una niña del futuro'],
 resumen:'Mampato es un niño chileno que tiene un cinturón espacio-temporal, un aparato que le permite viajar al pasado y al futuro. En cada época vive aventuras y hace nuevos amigos, como Ogú, un cavernícola muy fuerte, o Rena, una niña del futuro. Eduardo Armstrong, que dirigía la revista Mampato, ideó al personaje en 1968 y Óscar Vega dibujó sus primeras aventuras. Poco después, Themo Lobos se encargó de los guiones y de los dibujos.',
 importancia:'Es un clásico infantil chileno. Sus viajes en el tiempo son perfectos para practicar los tiempos del pasado y del futuro.',
 curiosidad:'Ogú, el amigo cavernícola de Mampato, y Rena, la niña del futuro, son creaciones del dibujante Themo Lobos.',
 lengua:[['viajar en el tiempo','ir al pasado o al futuro','«Si pudiera viajar en el tiempo, iría al año 3000».'],['el cavernícola','persona que vivía en cavernas','Ogú es un cavernícola muy fuerte.'],['el cinturón','tira que se lleva en la cintura','El de Mampato es espacio-temporal.'],['la época','periodo de la historia','«En la época de los romanos…».']],
 fuente:'https://www.memoriachilena.gob.cl/602/w3-article-100696.html',
 actividades:{antes:'Pregunta a qué época viajarían si pudieran y por qué. Usad «Me gustaría ir a…».',durante:'Leed el resumen y clasificad las palabras en pasado y futuro. Practicad el condicional con «Si pudiera viajar en el tiempo…».',despues:'Cada estudiante escribe una postal desde otra época contando qué ha visto y a quién ha conocido.'},
 q:[['¿Qué aparato tiene Mampato?',['Un cinturón para viajar en el tiempo','Un coche volador','Un teléfono mágico'],'Su cinturón espacio-temporal le permite viajar al pasado y al futuro.'],['¿Quién es Ogú?',['Un cavernícola muy fuerte','Un robot del futuro','El profesor de Mampato'],'Ogú es su amigo cavernícola.']],
 gp:['Si pudiera viajar en el tiempo, ___ al año 3000.',['iría'],'«Iría» es el condicional de «ir». Lo usamos para situaciones imaginarias.'],
 cl:['Pasado','Futuro',['dinosaurios','cavernas','pirámides'],['robots','naves espaciales','ciudades en Marte']],
 bal:'Viajas en el tiempo y conoces a alguien de otra época. Escribe una tira de cuatro viñetas (la llegada, la sorpresa, un malentendido y la despedida). Usa el pasado para contar y el futuro para hacer promesas.',vq:'Mampato historieta chilena'});

W({id:'familia-burron',t:'La familia Burrón',autor:'Gabriel Vargas',pais:'México',anio:1948,revista:'Editorial Panamericana; desde 1978, editorial G y G',lv:'B2',edad:'adulto',bloque:'latinoamerica',mo:'tijeras',
 personajes:['Borola Tacuche','don Regino Burrón','Macuca','Regino hijo','Foforito'],
 resumen:'La familia Burrón vive en una vecindad humilde del centro de la Ciudad de México. Don Regino, el padre, es un peluquero honrado y trabajador. Su esposa, Borola Tacuche, es la verdadera estrella, porque siempre inventa negocios disparatados que acaban en desastre. Gabriel Vargas retrató durante más de seis décadas, desde 1948, la vida y el habla de los barrios populares mexicanos.',
 importancia:'Es un retrato humorístico de la sociedad mexicana durante más de sesenta años, con muchísimo vocabulario popular de México.',
 curiosidad:'Según algunas fuentes, Vargas ya había dibujado antes a esta familia en «El señor Burrón o Vida de perro».',
 lengua:[['la vecindad','edificio con viviendas alrededor de un patio (México)','Muy típica del centro histórico de la Ciudad de México.'],['¡Órale!','expresión de ánimo o de acuerdo (México)','«¡Órale, vamos!».'],['el negocio','actividad para ganar dinero','Borola siempre inventa negocios.'],['¿Qué onda?','¿qué tal?, ¿qué pasa? (México)','Es un saludo coloquial muy frecuente.']],
 fuente:'https://www.mexicodesconocido.com.mx/la-familia-burron-la-vida-de-mexico-en-una-historieta.html',
 actividades:{antes:'Pregunta qué expresiones mexicanas conocen por el cine, las series o la música. Candela, que vive en Ciudad de México, añade «ahorita».',durante:'Leed el resumen y explicad qué es una vecindad. Comparad el vocabulario mexicano y el español peninsular con el ejercicio de clasificar.',despues:'Cada grupo inventa un negocio disparatado para Borola y lo presenta como un anuncio de radio.'},
 q:[['¿Dónde vive la familia Burrón?',['En una vecindad de la Ciudad de México','En una mansión de Madrid','En una granja de Chile'],'Viven en una vecindad humilde del centro de la capital mexicana.'],['¿Qué hace siempre Borola?',['Inventa negocios disparatados','Corta el pelo en la peluquería','Escribe novelas'],'Borola es la estrella y siempre inventa negocios que acaban mal.']],
 gp:['Don Regino trabaja como ___.',['peluquero'],'Un peluquero corta el pelo. Don Regino es honrado y trabajador.'],
 cl:['México','España',['¡Órale!','¿Qué onda?','¡Qué padre!'],['¡Vale!','¿Qué pasa, tío?','¡Qué guay!'],'«¡Qué padre!» y «¡Qué guay!» significan lo mismo, «¡qué bien!».'],
 bal:'Una vecina con mucha imaginación propone un negocio disparatado a los demás vecinos de su edificio. Escribe cuatro bocadillos (la propuesta, las dudas, el entusiasmo y el desastre). Incluye dos expresiones mexicanas.',vq:'La familia Burrón Gabriel Vargas'});

W({id:'los-supermachos',t:'Los Supermachos',autor:'Rius (Eduardo del Río)',pais:'México',anio:1965,revista:'Historieta semanal (Editorial Meridiano)',lv:'C1',edad:'adulto',bloque:'latinoamerica',mo:'periodico',
 personajes:['Juan Calzonzin','los vecinos de San Garabato'],
 resumen:'Los Supermachos transcurre en San Garabato Cucuchán de las Tunas, un pueblo imaginario de México. Allí, el indígena Juan Calzonzin observa con ironía los abusos de las autoridades y de los poderosos. A través del humor, la historieta critica la corrupción, la pobreza y la manipulación política. Rius, el seudónimo de Eduardo del Río, la creó en 1965.',
 importancia:'Fue una historieta política y educativa muy influyente en México. Después, Rius creó «Los agachados» (1968).',
 curiosidad:'Rius dejó la serie tras un conflicto con la editorial y otros dibujantes la continuaron. En 1974 se estrenó la película «Calzonzin Inspector».',
 lengua:[['la sátira','crítica a través del humor','«Una sátira política».'],['el cacique','persona que abusa de su poder en un pueblo','También designa al jefe de algunos pueblos indígenas.'],['el seudónimo','nombre falso de un autor','Rius es el seudónimo de Eduardo del Río.'],['la corrupción','uso del poder para el beneficio propio','Es el tema central de la historieta.']],
 fuente:'https://www.lambiek.net/artists/r/rius.htm',
 actividades:{antes:'Pregunta qué humoristas o dibujantes critican la política en sus países y si el humor puede cambiar algo.',durante:'Leed el resumen y analizad el nombre inventado del pueblo. ¿Qué efecto tiene un nombre tan largo y sonoro?',despues:'Escribid un texto de opinión de unas 150 palabras sobre el papel del humor gráfico en la crítica política.'},
 q:[['¿Dónde transcurre la historieta?',['En un pueblo imaginario de México','En la Ciudad de México','En Madrid'],'San Garabato Cucuchán de las Tunas es un pueblo inventado.'],['¿Qué critica la serie?',['La corrupción y los abusos de poder','La comida rápida','Los deportes de invierno'],'Es una sátira política y social.']],
 gp:['Rius es el ___ de Eduardo del Río.',['seudónimo','pseudónimo'],'Un seudónimo es el nombre que usa un autor en lugar del suyo. La RAE admite también «pseudónimo».'],
 cl:['Política','Humor',['elecciones','alcalde','impuestos'],['chiste','ironía','caricatura']],
 bal:'Escribe una tira satírica de tres viñetas sobre una promesa electoral imposible en un pueblo inventado. Un vecino ingenioso responde con ironía. Usa el condicional y el futuro.',vq:'Rius Los Supermachos'});

W({id:'kaliman',t:'Kalimán, el hombre increíble',autor:'Rafael Cutberto Navarro y Modesto Vázquez González',pais:'México',anio:1965,revista:'Radionovela desde 1963; historieta desde 1965',lv:'B1',edad:'juvenil',bloque:'latinoamerica',mo:'radio',
 personajes:['Kalimán','Solín, su joven compañero'],
 resumen:'Kalimán es un héroe misterioso, vestido de blanco, que domina las artes marciales y tiene grandes poderes mentales. Viaja por el mundo con Solín, un niño que lo acompaña en sus aventuras, y combate el mal con inteligencia. Nació como radionovela en 1963 y, por su enorme éxito, se convirtió en historieta en 1965. Fue muy popular en México y en Colombia.',
 importancia:'Es uno de los héroes más populares de México y de Colombia. Muestra cómo la radio y la historieta se alimentaban mutuamente.',
 curiosidad:'Su autoría se atribuye a varios creadores y guionistas, y todavía se discute quién aportó más al personaje.',
 lengua:[['la radionovela','historia por capítulos en la radio','Era muy popular antes de la televisión.'],['las artes marciales','técnicas de lucha orientales','Kalimán domina las artes marciales.'],['los poderes mentales','capacidades extraordinarias de la mente','Por ejemplo, leer el pensamiento.'],['por capítulos','en partes que salen una tras otra','«Una historia por capítulos».']],
 fuente:'https://www.mexicodesconocido.com.mx/kaliman-el-superheroe-mexicano-que-marco-a-toda-una-generacion.html',
 actividades:{antes:'Pregunta si han escuchado alguna radionovela o algún pódcast de ficción y qué tiene de especial contar solo con sonidos.',durante:'Leed el resumen y escribid en la pizarra los sonidos que necesitaría una aventura de Kalimán en la radio.',despues:'En grupos, grabad un minuto de radionovela con voces, efectos de sonido y un narrador.'},
 q:[['¿Quién acompaña a Kalimán?',['Solín, un niño','Su hermano gemelo','Un perro que habla'],'Su compañero de aventuras es Solín.'],['¿Cómo nació Kalimán?',['Como radionovela','Como película','Como videojuego'],'Empezó en la radio en 1963 y pasó a la historieta en 1965.']],
 gp:['Kalimán nació en la radio como ___.',['radionovela'],'Una radionovela es una historia por capítulos que se emite en la radio.'],
 cl:['Radio','Historieta',['locutor','micrófono','oyente'],['viñeta','dibujante','lector']],
 bal:'Convierte una escena de aventuras en historieta. Escribe tres bocadillos y una cartela del narrador, y piensa qué onomatopeyas necesitas para que el lector «oiga» la escena.',vq:'Kalimán el hombre increíble historia'});

W({id:'virus-tropical',t:'Virus tropical',autor:'Power Paola (Paola Gaviria)',autora:true,pais:'Colombia y Ecuador',anio:2009,revista:'La Silueta Ediciones, Bogotá (antes había sido un blog)',lv:'B2',edad:'adulto',bloque:'latinoamerica',mo:'palmera',
 personajes:['Paola, la autora de niña y de adolescente','su madre','sus hermanas'],
 resumen:'Paola Gaviria, conocida como Power Paola, cuenta su infancia y su adolescencia entre Quito y Cali. Creció en una familia de mujeres, con su madre y sus hermanas, en una casa llena de risas, discusiones y cambios. El libro habla con humor y sinceridad del cuerpo, del colegio, de los primeros amores y de la búsqueda de identidad.',
 importancia:'Es un referente del cómic autobiográfico escrito por mujeres en América Latina.',
 curiosidad:'En 2017 se estrenó una película de animación basada en el libro, dirigida por Santiago Caicedo, en blanco y negro y dibujada a mano.',
 lengua:[['la búsqueda de identidad','descubrir quién eres','Es un tema típico de la adolescencia.'],['crecer','hacerse mayor','«Creció entre Quito y Cali».'],['¡Qué chévere!','¡qué bien! (Colombia y otros países)','Lo dice mucho Patri, que vive en Bogotá.'],['autobiográfico','que cuenta la vida de quien lo escribe','«Un cómic autobiográfico».']],
 fuente:'https://en.wikipedia.org/wiki/Power_Paola',
 actividades:{antes:'Localizad Quito y Cali en un mapa. Pregunta qué recuerdan de su adolescencia (música, colegio, amistades).',durante:'Leed el resumen y buscad los temas del libro. ¿Cuáles aparecen también en vuestras propias historias?',despues:'Escribid una página autobiográfica en primera persona sobre un momento clave de vuestra adolescencia.'},
 q:[['¿Entre qué ciudades creció la autora?',['Entre Quito y Cali','Entre Madrid y Sevilla','Entre Lima y Cuzco'],'Paola Gaviria creció entre Quito, en Ecuador, y Cali, en Colombia.'],['¿Cómo era su familia?',['Una familia de mujeres','Una familia de músicos famosos','Una familia de pescadores'],'Creció con su madre y sus hermanas.']],
 gp:['Un cómic que cuenta la vida de su autora es ___.',['autobiográfico'],'«Autobiográfico» viene de «autobiografía», es decir, auto (uno mismo), bio (vida) y grafía (escritura).'],
 cl:['Ecuador','Colombia',['Quito','Guayaquil','Cuenca'],['Cali','Bogotá','Medellín']],
 bal:'Recuerda una escena de tu adolescencia con tu familia (una comida, un viaje, una discusión). Escribe una tira de tres viñetas con cartelas en primera persona y bocadillos. Usa el imperfecto y el indefinido.',vq:'Power Paola Virus tropical'});

W({id:'el-cuy',t:'El Cuy',autor:'Juan Acevedo',pais:'Perú',anio:1979,revista:'Semanario La Calle (Lima); El Diario de Marka desde 1980',lv:'B1',edad:'juvenil',bloque:'latinoamerica',mo:'raton',
 personajes:['el Cuy'],
 say:'En Lima el cuy es un animal muy querido, y este Cuy de papel es todo un clásico. Me lo recomendó un pata del trabajo. Por cierto, «pata» significa «amigo» en Perú.',
 resumen:'El Cuy es un cuy, un pequeño roedor de los Andes, que comenta la realidad del Perú con humor e ingenio. A través de sus diálogos, la tira habla de la política, de la sociedad y de la vida diaria de los peruanos. Juan Acevedo lo creó en 1979 para el semanario La Calle, de Lima. Es uno de los personajes más queridos de la historieta peruana.',
 importancia:'Es un clásico de la historieta peruana y permite presentar vocabulario andino, porque el cuy es un animal muy presente en la cultura del Perú.',
 curiosidad:'En 2019 cumplió cuarenta años y su autor lo seguía dibujando.',
 lengua:[['el cuy','roedor de los Andes, la cobaya','En España se llama cobaya o conejillo de Indias.'],['el ingenio','capacidad para inventar o para ser gracioso','«Comenta la realidad con ingenio».'],['el pata','amigo, compañero (Perú)','«Es mi pata». Lo dice Svieta, que vive en Lima.'],['el semanario','publicación que sale cada semana','La Calle era un semanario de Lima.']],
 fuente:'https://www.lambiek.net/artists/a/acevedo_juan.htm',
 actividades:{antes:'Muestra una foto de un cuy y pregunta cómo se llama ese animal en sus lenguas.',durante:'Leed el resumen y aprended la diferencia entre diario, semanario y mensual. Practicad «pata» con Svieta.',despues:'Cada estudiante elige un animal de su país que comente una noticia actual y escribe su opinión en tres bocadillos.'},
 q:[['¿Qué animal es el Cuy?',['Un roedor de los Andes','Un pájaro de la selva','Un pez del Pacífico'],'El cuy es un pequeño roedor que en España se llama cobaya.'],['¿De qué habla la tira?',['De la realidad política y social del Perú','De la vida en la Luna','De recetas de cocina'],'El Cuy comenta con humor la realidad peruana.']],
 gp:['La Calle era un ___ que salía cada semana.',['semanario'],'Semanario, cada semana. Diario, cada día. Mensual, cada mes.'],
 cl:['Animales de los Andes','Animales del mar',['cuy','llama','cóndor'],['delfín','pulpo','ballena']],
 bal:'Un animal típico de tu país comenta una noticia del día. Escribe una tira de tres viñetas con sus bocadillos (la noticia, su opinión y un remate con humor). Usa «creo que», «me parece que» y «no creo que» con subjuntivo.',vq:'El Cuy Juan Acevedo historieta'});

W({id:'elpidio-valdes',t:'Elpidio Valdés',autor:'Juan Padrón',pais:'Cuba',anio:1970,revista:'Semanario Pionero (La Habana); después, revista Zunzún',lv:'B1',edad:'juvenil',bloque:'latinoamerica',mo:'estrella',
 personajes:['Elpidio Valdés, coronel mambí','Palmiche, su caballo'],
 sens:'Presenta el colonialismo español desde la perspectiva cubana. Es una buena ocasión para comparar puntos de vista históricos en clase.',
 resumen:'Elpidio Valdés es un joven coronel del ejército mambí, que luchó por la independencia de Cuba contra el ejército colonial español en el siglo XIX. Monta a Palmiche, su caballo, y con valor e ingenio siempre consigue burlar a sus enemigos. Juan Padrón lo creó en 1970 para el semanario Pionero, de La Habana. Más tarde protagonizó dibujos animados muy populares en Cuba.',
 importancia:'Es el personaje más popular de la historieta y de la animación cubanas. Sirve para hablar de la historia de Cuba y de su relación con España.',
 curiosidad:'Su nombre recuerda a la novela «Cecilia Valdés», de Cirilo Villaverde. Nació dentro de una historieta de samuráis que Padrón dibujaba.',
 lengua:[['el mambí','independentista cubano del siglo XIX','El plural es «mambises».'],['la independencia','libertad política de un país','España perdió Cuba en 1898.'],['burlar a alguien','escapar de alguien con astucia','«Siempre burla a sus enemigos».'],['el coronel','grado militar alto','Elpidio es un coronel muy joven.']],
 fuente:'https://en.wikipedia.org/wiki/Elpidio_Vald%C3%A9s',
 actividades:{antes:'Presenta la guerra de independencia de Cuba con una línea del tiempo (1868, 1895, 1898).',durante:'Leed el resumen y comentad desde qué punto de vista se cuenta la historia. ¿Cómo la contaría un tebeo español de la época?',despues:'Escribid el mismo episodio histórico en dos versiones breves, una desde Cuba y otra desde España, y comparadlas.'},
 q:[['¿Por qué luchaban los mambises?',['Por la independencia de Cuba','Por conquistar España','Por un tesoro'],'Los mambises lucharon contra el ejército colonial español por la independencia.'],['¿Cómo se llama el caballo de Elpidio?',['Palmiche','Rocinante','Babieca'],'Rocinante es el caballo de don Quijote y Babieca, el del Cid. El de Elpidio es Palmiche.']],
 gp:['España perdió Cuba en ___.',['1898'],'En 1898 terminó el dominio colonial español en Cuba.'],
 cl:['Siglo XIX','Siglo XXI',['caballo','machete','telegrama'],['móvil','avión','correo electrónico']],
 bal:'Escribe una escena de cuatro viñetas en la que un personaje ingenioso consigue escapar de una trampa. Escribe los bocadillos, dos onomatopeyas y las cartelas en presente histórico.',vq:'Elpidio Valdés Juan Padrón'});

/* ================= Temas culturales ================= */
T({id:'tema-tebeo',t:'¿Por qué en España decimos «tebeo»?',ic:'📰',lv:'A2',edad:'todas',ono:1,
 resumen:'La palabra «tebeo» viene de TBO, una revista de historietas que nació en Barcelona en 1917. Fue tan popular que su nombre empezó a usarse para cualquier revista infantil de historietas, y la RAE incluyó la palabra en su diccionario en 1968. Hoy, en España, se usan «tebeo», «cómic» e «historieta». En Argentina y en otros países se prefiere «historieta», y en México también se habla de «monitos». Cada palabra tiene su matiz, y todas son correctas.',
 importancia:'Comparar cómo se llama el cómic en cada país es una forma sencilla de descubrir la variedad del español.',
 lengua:[['el tebeo','revista infantil de historietas (España)','Viene del título de la revista TBO.'],['el cómic','historia contada en viñetas','Es la palabra más general. Su plural es «cómics».'],['la historieta','relato en viñetas, muy usado en América','En Argentina es la palabra preferida.'],['los monitos','historietas, en el habla de México','Viene de «mono», que en México también significa «dibujo».'],['el quiosco','tienda de prensa en la calle','Allí se compraban los tebeos y las revistas.']],
 fuente:'https://dle.rae.es/tebeo',
 actividades:{antes:'Escribe en la pizarra «cómic», «tebeo», «historieta» y «monitos», y pregunta cuáles conocen y dónde las han oído.',durante:'Leed el texto y marcad en un mapa qué palabra se prefiere en cada país. Añadid la palabra de vuestra lengua.',despues:'Haced una pequeña encuesta en la clase o en redes. ¿Qué palabra usa cada persona y por qué?'},
 q:[['¿De dónde viene la palabra «tebeo»?',['Del título de una revista, TBO','Del inglés «to be»','Del nombre de un dibujante'],'Viene de TBO, una revista de Barcelona fundada en 1917.'],['¿Qué palabra se prefiere en Argentina?',['Historieta','Tebeo','Monitos'],'En Argentina y en otros países se prefiere «historieta».'],['¿En qué año entró «tebeo» en el diccionario de la RAE?',['En 1968','En 1917','En 2001'],'La RAE la incluyó en 1968.']],
 gp:['En México también se habla de «___» para referirse a las historietas.',['monitos'],'«Monitos», de «mono» (dibujo), es una forma coloquial mexicana.'],
 cl:['Personas','Publicaciones',['dibujante','guionista','lector'],['tebeo','revista','álbum']],
 bal:'Escribe una tira de tres viñetas en la que tres amigos de distintos países discuten con buen humor cuál es la palabra «correcta» (cómic, tebeo, historieta o monitos). Termina con una conclusión que ponga de acuerdo a todos.',vq:'origen palabra tebeo TBO'});

T({id:'tema-escuela-bruguera',t:'La Escuela Bruguera',ic:'🏫',lv:'B1',edad:'todas',ono:4,
 resumen:'La editorial Bruguera nació en Barcelona en 1910 con el nombre de El Gato Negro, fundada por Joan Bruguera, y después de la Guerra Civil pasó a llamarse Bruguera. Después de la guerra publicó revistas como Pulgarcito, Tío Vivo o El DDT, en las que trabajaron Escobar, Vázquez, Jorge, Ibáñez y muchos otros. En 1968, el escritor Terenci Moix llamó «Escuela Bruguera» a este grupo de dibujantes. Su humor se reconoce enseguida por los golpes y las caídas, los personajes perdedores y la sátira de costumbres. La editorial cerró en 1986, y el Grupo Zeta la convirtió en Ediciones B.',
 importancia:'Varias generaciones aprendieron a leer con sus revistas, y muchas expresiones del español coloquial vienen de sus personajes.',
 lengua:[['la editorial','empresa que publica libros y revistas','«Bruguera fue la editorial de tebeos más importante de España».'],['el historietista','persona que crea historietas','También se dice «dibujante» o «autor de cómics».'],['la sátira','crítica a través del humor','La sátira de costumbres se ríe de la vida diaria.'],['el personaje perdedor','personaje al que todo le sale mal','Carpanta o Rompetechos son buenos ejemplos.'],['la sátira de costumbres','humor sobre la vida diaria de una sociedad','Era una crítica suave, porque había censura.']],
 fuente:'https://en.wikipedia.org/wiki/Ediciones_B',
 actividades:{antes:'Enseña los títulos de varias series de Bruguera y pregunta qué tienen en común por sus nombres (Carpanta, Rompetechos, Pepe Gotera…).',durante:'Leed el texto y construid una línea del tiempo de la editorial con las fechas que aparecen.',despues:'Cada grupo crea un personaje perdedor original, con nombre y rasgos, y lo presenta con una historieta de cuatro viñetas.'},
 q:[['¿Cómo se llamaba la editorial cuando nació?',['El Gato Negro','Tío Vivo','Pulgarcito'],'Nació en 1910 como El Gato Negro. Pulgarcito y Tío Vivo eran revistas.'],['¿Quién inventó la expresión «Escuela Bruguera»?',['El escritor Terenci Moix','Francisco Ibáñez','Joan Bruguera'],'La propuso Terenci Moix en 1968.'],['¿Cuál de estos rasgos es típico de la Escuela Bruguera?',['Los personajes perdedores','Los superhéroes invencibles','Las historias de terror'],'Golpes, caídas y personajes a los que todo les sale mal.']],
 gp:['La editorial Bruguera cerró en ___.',['1986'],'Después, el Grupo Zeta la convirtió en Ediciones B.'],
 cl:['Revistas','Dibujantes',['Pulgarcito','Tío Vivo','El DDT'],['Escobar','Vázquez','Ibáñez']],
 bal:'Crea un personaje perdedor con tu propio dibujo y tu propio estilo. ¿Cómo se llama? ¿Qué quiere? ¿Por qué siempre le sale todo mal? Escribe una tira de cuatro viñetas con bocadillos y onomatopeyas.',vq:'Escuela Bruguera historia tebeo'});

T({id:'tema-onomatopeyas',t:'Onomatopeyas: ¿«achís» o «atchoo»?',ic:'💥',lv:'A2',edad:'todas',ono:2,
 resumen:'Las onomatopeyas son palabras que imitan sonidos, y cambian de una lengua a otra. En español un perro dice «guau» y no «woof», y al estornudar decimos «¡achís!», aunque la RAE recoge también «atchís». Muchas onomatopeyas del cómic español vienen del inglés, como «bang» o «crash», porque durante décadas se tradujeron muchos cómics estadounidenses. Otras son muy nuestras, como «¡ñam, ñam!» para comer o «¡toc, toc!» para llamar a la puerta. En Chile, gracias a Condorito, «¡plop!» expresa sorpresa ante algo absurdo.',
 importancia:'Las onomatopeyas son pequeñas pero muy expresivas, y ayudan a entender el humor y el ritmo de los cómics.',
 lengua:[['¡Achís!','estornudo','La RAE recoge «achís» y «atchís». Al oírlo, se dice «¡Jesús!» o «¡Salud!».'],['¡Guau!','ladrido de un perro','También expresa admiración. «¡Guau, qué bonito!».'],['¡Toc, toc!','llamar a la puerta','Se usa también para empezar algunos chistes.'],['¡Ñam, ñam!','comer con muchas ganas','Muy útil con niños pequeños.'],['¡Glups!','tragar saliva por miedo','Se usa cuando alguien se da cuenta de que está en apuros.'],['¡Plop!','sorpresa ante un final absurdo','Nació en Condorito y hoy se dice en Chile.']],
 fuente:'https://www.rae.es/buen-uso-español/las-onomatopeyas',
 actividades:{antes:'Haz sonidos con objetos de la clase (una puerta, una hoja, un vaso) y pide que los escriban como palabras.',durante:'Leed el texto y completad una tabla con la onomatopeya en español, en inglés y en vuestra lengua.',despues:'Cada estudiante cuenta una historia de cuatro viñetas solo con onomatopeyas y el resto la adivina.'},
 q:[['¿Qué son las onomatopeyas?',['Palabras que imitan sonidos','Dibujos sin texto','Nombres de personajes'],'Imitan sonidos, como guau, miau o achís.'],['¿Por qué muchas onomatopeyas del cómic español vienen del inglés?',['Porque se tradujeron muchos cómics estadounidenses','Porque el español no tiene onomatopeyas','Porque lo decidió la RAE'],'Las traducciones de cómics de Estados Unidos trajeron «bang» o «crash».'],['¿Qué dice un perro en español?',['Guau','Woof','Miau'],'«Woof» es la forma inglesa. En español, «guau».']],
 gp:['Al estornudar, en español decimos «¡___!».',['achís','atchís'],'La RAE recoge «achís» y «atchís».'],
 cl:['Sonidos de animales','Sonidos de acciones',['guau','miau','pío'],['toc, toc','ñam, ñam','achís']],
 bal:'Cuenta una pequeña historia de cuatro viñetas solo con onomatopeyas y una palabra al final (por ejemplo, ¡riiing!, ¡toc, toc!, ¡ñam, ñam!, ¡zzz!). Después explica con frases completas qué pasa en cada viñeta.',vq:'onomatopeyas en español cómic'});

T({id:'tema-bocadillos-vinetas',t:'Partes de un cómic: viñeta, bocadillo y cartela',ic:'💬',lv:'A2',edad:'todas',ono:5,
 resumen:'Un cómic es una serie de viñetas que cuentan una historia. La viñeta es cada recuadro con un dibujo, y el espacio en blanco entre dos viñetas se llama calle. Las palabras de los personajes van en el bocadillo o globo, y su rabillo señala quién habla. Si el borde parece una nube, el personaje piensa, y si es en zigzag, grita o habla a través de un aparato. La cartela es el recuadro del narrador, y las onomatopeyas pueden ir dentro o fuera del globo.',
 importancia:'Conocer las partes del cómic ayuda a leerlo mejor y a crear tus propias historias en el Taller de viñetas.',
 lengua:[['la viñeta','cada recuadro con un dibujo','Una tira cómica suele tener tres o cuatro viñetas.'],['el bocadillo','espacio con las palabras de un personaje','En España, «bocadillo» es también un pan con algo dentro. ¡Cuidado con el contexto!'],['el rabillo','punta del bocadillo que señala quién habla','También se llama «delta».'],['la cartela','recuadro con la voz del narrador','«Al día siguiente…», «Mientras tanto…».'],['la calle','espacio en blanco entre viñetas','Es un término técnico del cómic.'],['el globo de pensamiento','bocadillo con borde de nube','Lo que el personaje piensa y no dice.']],
 fuente:'https://www.rae.es/dpd/cómic',
 actividades:{antes:'Enseña la viñeta de ejemplo de esta página sin los nombres y pide que señalen dónde habla, dónde piensa y dónde narra alguien.',durante:'Leed el texto y poned nombre a cada parte del dibujo. Comentad el doble sentido de «bocadillo» en España.',despues:'Pasad al Taller de viñetas y completad una tira usando los tres tipos de globo y una cartela.'},
 q:[['¿Qué indica el rabillo del bocadillo?',['Quién habla','Qué hora es','Dónde pasa la historia'],'El rabillo apunta al personaje que habla.'],['Si el borde del globo parece una nube, el personaje…',['piensa','grita','duerme'],'El globo con forma de nube es un globo de pensamiento.'],['¿Qué es la cartela?',['El recuadro del narrador','El título del cómic','La última página'],'En la cartela habla el narrador, por ejemplo «Mientras tanto…» o «Al día siguiente…».']],
 gp:['El espacio en blanco entre dos viñetas se llama ___.',['calle'],'Es un término técnico del cómic. La calle separa las viñetas.'],
 cl:['Partes del cómic','Tipos de globo',['viñeta','cartela','calle'],['globo de pensamiento','globo en zigzag','globo de diálogo']],
 bal:'Escribe el texto de una viñeta con un bocadillo normal, un globo de pensamiento, un grito en zigzag y una cartela. Cada texto debe encajar con su tipo de globo.',vq:'partes del cómic viñeta bocadillo cartela'});

T({id:'tema-festivales',t:'Festivales y premios del cómic en español',ic:'🏆',lv:'B1',edad:'todas',ono:3,
 resumen:'En España, el gran encuentro del cómic es Comic Barcelona. Nació en mayo de 1981 como Salón del Cómic de Barcelona y hoy lo organiza Ficomic, que entrega premios como el Gran Premio, que recibió Purita Campos en 2013. En Argentina destaca Crack Bang Boom, en Rosario, que se celebra desde 2010 y fue impulsado por el dibujante Eduardo Risso. En Chile hay encuentros como el FIC Santiago. Además, el Ministerio de Cultura de España concede desde 2007 el Premio Nacional del Cómic, y en 2018 Ana Penyas fue la primera mujer que lo ganó.',
 importancia:'Los festivales son el lugar donde lectores, autoras, autores y editoriales se encuentran, y los premios ayudan a descubrir obras nuevas.',
 lengua:[['el festival','encuentro con actividades culturales','«El festival dura cuatro días».'],['la firma de ejemplares','el autor firma sus libros a los lectores','«Hice dos horas de cola para la firma de ejemplares».'],['el cosplay','disfrazarse de un personaje','Es un anglicismo muy usado en los festivales.'],['el galardón','premio importante','«Recibió el galardón en 2018».'],['el jurado','grupo de personas que decide un premio','«El jurado destacó su originalidad».']],
 premios:[[2007,'Max','Bardín el superrealista'],[2008,'Paco Roca','Arrugas'],[2010,'Antonio Altarriba y Kim','El arte de volar'],[2015,'Santiago García y Javier Olivares','Las Meninas'],[2017,'Rayco Pulido','Lamia'],[2018,'Ana Penyas','Estamos todas bien'],[2019,'Cristina Durán, Miguel Ángel Giner Bou y Laura Ballester','El día 3'],[2020,'Javier de Isusi','La divina comedia de Oscar Wilde'],[2023,'Borja González','Grito nocturno'],[2024,'Bea Lema','El cuerpo de Cristo'],[2025,'Candela Sierra','Lo sabes aunque no te lo he dicho']],
 fuente:'https://ficomic.com/en/rewind-comic-barcelona.cfm/ed/1',
 actividades:{antes:'Pregunta si han ido alguna vez a un festival de cómic, de cine o de música y qué se hace allí.',durante:'Leed el texto y la lista de premios. Contad cuántas mujeres aparecen y comentad la evolución.',despues:'Organizad en clase un pequeño premio de cómic. Cada grupo defiende una obra de esta sección ante un jurado.'},
 q:[['¿Cuándo nació el Salón del Cómic de Barcelona?',['En 1981','En 1917','En 2010'],'Nació en mayo de 1981.'],['¿En qué ciudad se celebra Crack Bang Boom?',['En Rosario (Argentina)','En Barcelona','En Santiago de Chile'],'Se celebra en Rosario desde 2010.'],['¿Quién fue la primera mujer que ganó el Premio Nacional del Cómic?',['Ana Penyas','Purita Campos','Maitena'],'Ana Penyas lo ganó en 2018 con «Estamos todas bien».']],
 gp:['El Ministerio de Cultura de España concede el Premio Nacional del Cómic desde ___.',['2007'],'El primer premiado fue Max, con «Bardín el superrealista».'],
 cl:['España','Argentina',['Comic Barcelona','Ficomic','Premio Nacional del Cómic'],['Crack Bang Boom','Rosario','Día de la Historieta']],
 bal:'Vas a un festival de cómic y conoces a tu autora favorita en la firma de ejemplares. Escribe una tira de cuatro viñetas (la cola, el saludo, tu pregunta y su dedicatoria). Usa el tratamiento de usted y fórmulas de cortesía.',vq:'Comic Barcelona festival'});

/* ================= construcción de los ejercicios ================= */
const CULT=(o,i,all,r)=>{const k=i%3,others=all.filter(x=>x.id!==o.id);
 if(k===0){let a=o.anio-11,b=o.anio+13;if(b>2025)b=o.anio-23;return mc('Cultura','Elige la respuesta correcta.','¿En qué año apareció por primera vez «'+o.t+'»?',[String(o.anio),String(a),String(b)],'«'+o.t+'» apareció por primera vez en '+o.anio+'. En la ficha tienes más datos sobre su primera publicación.',r)}
 if(k===1){const sameA=x=>x.autor.split(/[ (,]/)[0]===o.autor.split(/[ (,]/)[0];const A=[...new Set(mix(others.filter(x=>!sameA(x)),r).map(x=>x.autor))].slice(0,2);return mc('Cultura','Elige la respuesta correcta.','¿Quién creó «'+o.t+'»?',[o.autor].concat(A),'«'+o.t+'» es obra de '+o.autor+'.',r)}
 const C=['España','Argentina','Chile','México','Perú','Cuba','Colombia y Ecuador'].filter(c=>c!==o.pais&&!o.pais.includes(c));return mc('Cultura','Elige la respuesta correcta.','¿De dónde es «'+o.t+'»?',[o.pais].concat(mix(C,r).slice(0,2)),'«'+o.t+'» es de '+o.pais+' y es obra de '+o.autor+'.',r)};
const COMMON=(o,r,onoKeys)=>{const ono=onoKeys.map(k=>ONO[k]);return {
 voc:mt('Vocabulario','Relaciona cada expresión con su significado.',o.lengua.slice(0,4).map(l=>[l[0],l[1]]),r,VOCTAIL),
 ono:mt('Onomatopeyas','Relaciona cada onomatopeya con lo que expresa.',ono,r,ONOTAIL),
 or:ordena(o,r),gp:gp(o.gp),cl:cl(o.cl,r),pr:bocadillos(o.bal,o.lv),vd:video(o.t,o.vq)}};
const FIELDS=['id','t','autor','autora','pais','anio','revista','lv','edad','bloque','mo','personajes','say','sens','resumen','importancia','curiosidad','lengua','fuente','actividades'];
const FIELDST=['id','t','ic','lv','edad','resumen','importancia','lengua','premios','fuente','actividades'];
const pick=(o,F)=>{const x={};F.forEach(f=>{if(o[f]!==undefined)x[f]=o[f]});return x};
RAW.forEach((o,i)=>{const r=rng(hh('com-'+o.id)),C=COMMON(o,r,o.ono||ONOS[i%ONOS.length]);
 const q=o.q.map(x=>mc('Comprensión','Lee el resumen y elige la respuesta correcta.',x[0],x[1],x[2],r));
 const ex=[q[0],q[1],C.voc,CULT(o,i,RAW,r),C.or,C.gp,C.ono,C.cl,C.pr,C.vd].filter(Boolean);
 ex.forEach(e=>{e.lv=o.lv});const w=pick(o,FIELDS);w.autora=!!o.autora;w.ex=ex;COM.push(w)});
RAWT.forEach(o=>{const r=rng(hh('comt-'+o.id)),C=COMMON(o,r,ONOS[o.ono||0]);
 const q=o.q.map(x=>mc('Comprensión','Lee el texto y elige la respuesta correcta.',x[0],x[1],x[2],r));
 const ex=[q[0],q[1],q[2],C.voc,C.or,C.gp,C.ono,C.cl,C.pr,C.vd].filter(Boolean);
 ex.forEach(e=>{e.lv=o.lv});const t=pick(o,FIELDST);t.ex=ex;COMT.push(t)});
})();
