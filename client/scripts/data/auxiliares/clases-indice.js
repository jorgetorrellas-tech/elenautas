/* ELEnautas · Auxiliares · Clases de una hora: índice y utilidades
   Cada archivo de nivel (clases-a1.js … clases-c2.js) añade sus clases con AXC33.push({...}).
   Esquema de cada clase (la suma de los minutos de pasos es exactamente 60):
   {id:'A1-01',lv:'A1',t,tema (uno de AXC33TEMAS),publico:'primaria|secundaria|adultos|todos',guia (uno de AXC33GUIAS),
    pcic:{fun,gra,noc,cul},saludo,obj:[…],mat:[…],pasos:[{min,fase (clave de AXC33FASES),txt}],
    video:{id,titulo,canal,ini,fin,antes,durante,despues} o {buscar,antes,durante,despues},
    arrastra:{consigna,a,b,items:[[texto,'a'|'b',explicación]] (10-14)},
    cancion:{titulo,autor,ano,licencia:'dominio público'|'original ELEnautas',nota,melodia?,letra:['… {hueco} …',''=estrofa],banco}
     o {enlace:{id|buscar,titulo,artista},actividad:[…]} (canciones con derechos: nunca se copia la letra),
    cultura:{titulo,diapos:[{t,txt,ico}] (5-7),preguntas},conversa:[…],tarea?} */
const AXC33=[];
const AXC33LV=['A1','A2','B1','B2','C1','C2'];
const AXC33PUB={primaria:'Primaria',secundaria:'Secundaria',adultos:'Personas adultas',todos:'Todos los públicos'};
const AXC33GUIAS=['jorge','candela','giusi','patri','marcelo','eduardo','odair','svieta'];
/* ámbitos temáticos (inspirados en las nociones específicas del PCIC); el campo tema de cada clase usa uno de ellos */
const AXC33TEMAS=['Identidad y relaciones personales','Vida cotidiana','Comida y gastronomía','Casa, ciudad y entorno','Educación y trabajo','Salud y cuerpo','Viajes y transporte','Compras y consumo','Ocio, fiestas y tradiciones','Naturaleza y medio ambiente','Ciencia y tecnología','Sociedad y actualidad','Arte, literatura y música','Lengua y comunicación'];
/* fases del plan y apartado de la ficha al que lleva cada una */
const AXC33FASES={'Calentamiento':'','Vídeo':'video','Práctica':'','Arrastrar':'arrastra','Canción':'cancion','Cultura':'cultura','Producción':'conversa','Conversación':'conversa','Cierre':''};
const axc33Get=id=>AXC33.find(c=>c.id===id)||null;
const axc33Min=c=>((c&&c.pasos)||[]).reduce((s,p)=>s+(+p.min||0),0);
const axc33Lista=()=>AXC33.slice().sort((a,b)=>AXC33LV.indexOf(a.lv)-AXC33LV.indexOf(b.lv)||String(a.id).localeCompare(String(b.id),'es',{numeric:true}));
const axc33TemasUsados=()=>AXC33TEMAS.filter(t=>AXC33.some(c=>c.tema===t));
/* huecos de las canciones: «Yo me {llamo} Lucas» → partes de texto y de hueco; {a|b} admite varias respuestas */
const axc33Partes=v=>{const out=[];String(v).split(/(\{[^{}]+\})/).forEach(p=>{if(!p)return;if(/^\{[^{}]+\}$/.test(p))out.push({h:p.slice(1,-1).split('|').map(x=>x.trim())});else out.push({t:p})});return out};
const axc33Huecos=c=>{const L=[];((c&&c.cancion&&c.cancion.letra)||[]).forEach(v=>axc33Partes(v).forEach(p=>{if(p.h)L.push(p.h)}));return L};
