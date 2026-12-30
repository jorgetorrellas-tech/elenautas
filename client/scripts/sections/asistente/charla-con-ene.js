/* ELEnautas · Eñe, chat de ayuda: saluda al entrar, resuelve dudas y lleva a la página que hace falta */
/* Responde con los contenidos de ELEnautas (gramática, buscador, ayuda de la web). Si el servidor tiene un modelo de lenguaje
   (window.LEIA) o la página puede usar Claude, la respuesta la redacta el modelo a partir de esos mismos contenidos. */
const HB26={open:false,L:[],busy:false,t:0};
/* botones: [texto, acción, dato] · acción: ir (página), di (lo dice la persona) o prep (Eñe prepara el material) */
const HBI={
 alumno:[['Quiero practicar','di','Quiero practicar'],['No sé mi nivel','di','¿Qué nivel tengo?'],['Tengo una duda de gramática','di','Tengo una duda de gramática'],['Mis tareas','di','¿Dónde están mis tareas?']],
 profesor:[['Necesito una actividad','di','Necesito una actividad para clase'],['Crear una clase','di','¿Cómo creo una clase?'],['Mandar una tarea','di','¿Cómo mando una tarea?'],['Hacer una ficha','di','Quiero una ficha de gramática']],
 nadie:[['Estudio español','di','Estudio español'],['Doy clase de español','di','Doy clase de español'],['No sé mi nivel','di','¿Qué nivel tengo?'],['Tengo una duda de gramática','di','Tengo una duda de gramática']]};
const hbPerfil=()=>AC.u&&HBI[AC.u.tipo]?AC.u.tipo:'nadie';
const hbNom=()=>AC.u&&AC.u.nombre?', '+String(AC.u.nombre).trim().split(/\s+/)[0].slice(0,24):'';
const hbSal=()=>'¡Hola'+hbNom()+'! Soy Eñe, el asistente de ELEnautas. ¿Necesitas algo?';
/* ayuda de la web: [qué se pregunta (sin tildes), respuesta, botones]. Gana la primera que encaja */
const HBA=[
 [/^(hola|buenas|buenos dias|buenas tardes|buenas noches|hey|que tal)\b[\s!.,¡]*$/,'¡Hola! ¿En qué te ayudo? Puedes preguntarme una duda de español o pedirme que te lleve a una página.',()=>HBI[hbPerfil()]],
 [/^(no|no gracias|nada|nada gracias|ahora no)[\s!.]*$/,'De acuerdo. Si me necesitas, estoy en el botón Ñ.'],
 [/^(muchas )?gracias\b|^(adios|hasta luego|vale|ok|perfecto|genial)[\s!.]*$/,'¡De nada! Si necesitas algo más, aquí estoy.'],
 [/(quien|que) eres|eres (un|una) (robot|persona|ia|humano|bot)/,'Soy Eñe, un programa, no una persona. Busco en las explicaciones, los ejercicios y las páginas de ELEnautas. Puedo equivocarme: ante la duda, pregunta a tu profesor.'],
 [/olvid\w* .*contrase|recuperar .*contrase|no puedo entrar|cambiar .*contrase|contrase\w+ .*(perd|olvid)/,'Si tienes cuenta de clase (sin correo), tu profesor puede darte una contraseña nueva. Si entras con tu correo, cambia la contraseña en «Mi cuenta» cuando estés dentro; si no consigues entrar, escríbenos desde «Contacto».',[['Mi cuenta','ir','cuenta'],['Contacto','ir','contacto']]],
 [/(crear|hacer|abrir|tener) .*cuenta|registr|darme de alta|iniciar sesion/,'En «Mi cuenta» puedes registrarte como profesor o como alumno con tu correo. Las cuentas son solo para personas adultas. Sin cuenta puedes usar toda la web igualmente.',[['Ir a Mi cuenta','ir','cuenta']]],
 [/borrar .*cuenta|mis datos|privacidad/,'En «Mi cuenta» puedes descargar tus datos y borrar la cuenta. En «Privacidad» se explica qué se guarda.',[['Mi cuenta','ir','cuenta'],['Privacidad','ir','privacidad']]],
 [/(crear?|creo|hacer|hago|abrir) (una |mi )?clase\b(?! de| sobre)|codigo de (la )?clase|unir\w* a (una|mi|la) clase/,'El profesor crea la clase en «Mi cuenta» y recibe un código de seis letras y números. Cada alumno escribe ese código en su «Mi cuenta» para unirse.',[['Ir a Mi cuenta','ir','cuenta']]],
 [/(mandar?|mando|enviar?|envio|poner|pongo|entregar?|entrego|donde|ver|mis) .*(tarea|deberes|notas?\b)/,'Las tareas están en «Mi cuenta». El profesor las manda a una clase, a un equipo o a un alumno; el alumno las entrega ahí mismo y ve la nota y los comentarios.',[['Ver las tareas','ir','cuenta']]],
 [/chat|mensaje|videollamada|aula virtual|pizarra|hablar con (mi|el) profesor/,'En el aula virtual están los chats de clase, los equipos, las salas con pizarra y la videollamada. Cuando te escriben, lo ves en el botón 💬 de abajo a la izquierda.',[['Aula virtual','ir','aula-virtual']]],
 [/(que|mi|cual) (es mi )?nivel (tengo|es|soy)?|se mi nivel|prueba de nivel|test de nivel/,'La prueba de nivel mide lo que entiendes, escribes y dices, de A1 a C2. Puedes hacer solo una parte.',[['Hacer la prueba de nivel','ir','prueba'],['Qué se sabe en cada nivel','ir','niveles']]],
 [/nacionalidad|ccse/,'Para la nacionalidad española se suelen pedir dos pruebas del Instituto Cervantes: la CCSE y el DELE A2 o superior. Aquí puedes preparar las dos; confirma los requisitos en la web oficial.',[['Preparar la CCSE','ir','ccse'],['Preparar el DELE','ir','dele']]],
 [/\bdele\b/,'Aquí tienes la preparación del DELE de cada nivel, con modelos y simulacros.',[['Preparar el DELE','ir','dele'],['DELE para escolares','ir','escolares']]],
 [/\bsiele\b/,'Aquí puedes preparar el SIELE.',[['Preparar el SIELE','ir','siele']]],
 [/trabajo|empleo|oferta/,'Las ofertas de trabajo para profesores de español están aquí. Si das o buscas clases particulares, mira el tablón.',[['Ofertas de trabajo','ir','ofertas'],['Tablón','ir','tablon']]],
 [/(busco|encontrar|quiero) (un |una )?(profesor|alumno)|clases particulares/,'En el tablón se anuncian profesores y alumnos que buscan clase.',[['Ir al tablón','ir','tablon']]],
 [/contact|escribiros|(hablar|chatear) con (una persona|alguien|un humano)|error en la (web|pagina)|no funciona|problema con la (web|pagina)/,'Cuéntanoslo desde «Contacto» y lo miramos.',[['Contacto','ir','contacto']]],
 [/^(tengo )?(una )?duda( de gramatica)?[\s.!?]*$/,'Dime cuál es. Por ejemplo: «ser y estar», «por o para» o «cuándo se usa el subjuntivo».',[['Ser y estar','di','ser y estar'],['Por y para','di','por y para'],['Indefinido e imperfecto','di','indefinido e imperfecto'],['Subjuntivo','di','subjuntivo']]],
 [/^(quiero )?(practicar|estudiar|aprender)( espanol)?[\s.!?]*$|^estudio espanol/,'¿Qué te apetece? Si no sabes tu nivel, empieza por la prueba.',[['Autoaprendizaje por niveles','ir','autoaprendizaje'],['Gramática','ir','gramatica'],['Dictados','ir','dictado'],['Juegos','ir','juegos'],['Prueba de nivel','ir','prueba']]],
 [/^doy clase/,'Tienes clases completas, fichas y actividades listas para usar. Con una cuenta de profesor, además, puedes crear clases, mandar tareas y usar el aula virtual.',[['Clases temáticas','ir','temas'],['Fichas de gramática','ir','fichas'],['Actividades','ir','actividades'],['Crear cuenta','ir','cuenta']]],
 [/^(necesito |quiero |dame |hazme )?(una |un )?(ficha|actividad|plan|ejercicios?)( de gramatica)?( para (la |mi )?clase| de clase)?[\s.!?]*$/,'Dime el tema y, si quieres, el nivel y la edad. Por ejemplo: «actividad oral sobre el subjuntivo para B1». También puedes elegir una ya hecha.',[['Actividades por destreza','ir','actividades'],['Fichas de gramática','ir','fichas'],['Clases temáticas','ir','temas']]]
];
const HBSTOP=new Set('quiero quieres necesito busco buscar dame hazme dime puedes puedo hacer hay algo sobre para por con una uno unos unas los las del que como donde cuando cual esta este estos estas tengo tiene pagina web elenautas ver saber ayuda ayudame favor mas muy espanol significa decir'.split(' '));
/* buscador: basta con que coincidan las palabras importantes; puntúa más el título */
const hbBusca=q=>{const W=[...new Set(fold(q).split(/[^a-zñ0-9]+/).filter(w=>w.length>2&&!HBSTOP.has(w)))];if(!W.length)return [];const min=Math.ceil(W.length*.6),V=new Set();
 return sxIndex().map(e=>{let n=0,s=0;W.forEach(w=>{const t=e.kt.includes(w);if(t||e.k.includes(w)){n++;s+=t?3:1}});if(e.kt===W.join(' '))s+=5;return [n>=min?s+(e.sec==='Apartados'?1:0):0,e]}).filter(x=>x[0]>1).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).filter(e=>!V.has(e.h)&&V.add(e.h)).slice(0,5)};
const hbLinks=L=>L.map(e=>[e.t+(e.lv?' ('+e.lv+')':''),'ir',e.h.slice(1)]);
/* respuesta sin modelo: { t: texto, b: botones, e: ejemplos } */
const hbLocal=q=>{const f=fold(q).replace(/[¿?¡]/g,'').replace(/\s+/g,' ').trim();
 for(const [re,t,b] of HBA)if(re.test(f))return {t,b:typeof b==='function'?b():b||[],fijo:1};
 const ty=iaDetTy(q),g=iaTopic(q.replace(/cuándo|cuando\s+(es|empieza|se|hay)/gi,''));
 if(ty&&ty!=='explicacion')return {t:'Te lo preparo con su explicación, sus ejercicios y los materiales de ELEnautas relacionados.',b:[['✨ Preparar: '+q.slice(0,60),'prep',q]].concat(g?[['Ver la explicación','ir','gc-'+g.id]]:[])};
 if(g)return {t:xStrip(g.i)+(g.oj?'\n\nOjo: '+xStrip(g.oj):''),e:(g.e||[]).slice(0,3).map(xStrip),b:[['Explicación completa: '+g.t,'ir','gc-'+g.id],['✨ Ejercicios de este tema','prep','Ejercicios de '+g.t+' '+g.lv]]};
 const L=hbBusca(q);if(L.length)return {t:'Esto es lo que he encontrado:',b:hbLinks(L)};
 return {t:'No he encontrado nada sobre eso en ELEnautas. Prueba con otras palabras o escríbenos.',b:[['Contacto','ir','contacto']]}};
/* respuesta con modelo de lenguaje: solo puede enlazar páginas que ha encontrado ELEnautas */
const hbPrompt=(q,r)=>'Eres Eñe, el asistente de ELEnautas, una web para aprender y enseñar español como lengua extranjera. Responde en español claro y breve (máximo 90 palabras), con amabilidad. Quien pregunta puede ser menor de edad.\n'
 +'Responde SOLO con JSON válido: {"respuesta":"texto sin formato"}.\nSi no sabes algo, dilo. No inventes páginas, precios, fechas ni requisitos. No pidas datos personales.\n'
 +'Contenido de ELEnautas relacionado: '+(r.t+' '+(r.e||[]).join(' ')+' '+r.b.map(b=>b[0]).join('; ')).slice(0,1800)+'\n'
 +'Conversación:\n'+HB26.L.slice(-7,-1).map(m=>(m.yo?'Persona: ':'Eñe: ')+m.t.slice(0,300)).join('\n')+'\nPersona: '+q.slice(0,600);
const hbPiensa=async q=>{const r=hbLocal(q);if(r.fijo)return r;try{const s=await iaSample(),j=s?iaParse((await s(hbPrompt(q,r),{modelTier:'default'})).text):window.LEIA?iaParse(await window.LEIA(hbPrompt(q,r))):null;
  if(j&&typeof j.respuesta==='string'&&j.respuesta.trim())return {t:j.respuesta.trim().slice(0,1200),b:r.b,ia:1}}catch(e){}return r};
const hbDice=async q=>{q=String(q||'').trim().slice(0,600);if(!q||HB26.busy)return;HB26.busy=true;HB26.L.push({yo:1,t:q});hbPinta();
 let r;try{r=await hbPiensa(q)}catch(e){r={t:'Algo ha fallado al buscar la respuesta. Prueba a preguntarlo de otra forma.',b:[]}}
 HB26.busy=false;HB26.L.push(r);if(HB26.L.length>60)HB26.L.splice(0,HB26.L.length-60);hbPinta();
 rgEj('asistente','chat'+(r.ia?' · modelo':''),esc(q),r.t+(r.b&&r.b.length?'\n['+r.b.map(b=>b[0]).join('] [')+']':''),'',null)};
/* ---------- botón, saludo y panel ---------- */
const hbBots=B=>B&&B.length?'<div class="hbb">'+B.map(b=>'<button type="button" class="hbo" data-hb="'+b[1]+'" data-x="'+esc(b[2])+'">'+esc(b[0])+(b[1]==='ir'?' ›':'')+'</button>').join('')+'</div>':'';
const hbPinta=()=>{const o=$('#hbm');if(!o)return;const n=HB26.L.length-1;
 o.innerHTML=HB26.L.map((m,i)=>'<div class="nvg'+(m.yo?' mio':'')+'"><p>'+esc(m.t).replace(/\n/g,'<br>')+'</p>'+(m.e&&m.e.length?'<ul>'+m.e.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+(m.ia?'<p class="nvs">Respuesta generada por IA: puede contener errores.</p>':'')+'</div>'+(m.yo?'':hbBots(m.b))).join('')+(HB26.busy?'<div class="nvg"><p class="nvs">Eñe está buscando…</p></div>':'');
 const u=$$('.nvg',o).pop();if(u)o.scrollTop=n<1?0:Math.max(0,(m=>m.offsetTop-o.offsetTop-60)($$('.nvg',o)[Math.max(0,n-(HB26.busy?0:1))]))};
const hbAbre=foco=>{hbCalla();if(NV22.open)nvCierra();if(!HB26.L.length)HB26.L.push({t:hbSal(),b:HBI[hbPerfil()]});HB26.open=true;const p=$('#hbp');p.hidden=false;$('#hbn').setAttribute('aria-expanded','true');
 p.innerHTML='<header class="nvh"><div class="nvtt"><h2 id="hbt" tabindex="-1">Eñe</h2><p>Asistente de ELEnautas · es un programa</p></div><button type="button" class="nvx" data-hb="cierra" aria-label="Cerrar el asistente">✕</button></header><div class="nvm" id="hbm" role="log" aria-label="Conversación con Eñe" tabindex="0"></div>'
  +'<form class="nvfo"><label class="sr" for="hbq">Pregunta a Eñe</label><textarea id="hbq" rows="2" maxlength="600" placeholder="Escribe tu pregunta…"></textarea><button type="submit" class="btn">Enviar</button></form><footer class="nvf"><label class="mini"><input type="checkbox" id="hbs"'+(S.hbsal===0?'':' checked')+'> Saludarme al entrar</label>'+(AC.u?'<span class="mini">Se guarda en tu cuenta.</span>':'')+'</footer>';
 hbPinta();(foco===false||matchMedia('(pointer:coarse)').matches?$('#hbt'):$('#hbq')).focus()};
const hbCierra=()=>{HB26.open=false;const p=$('#hbp');if(p){p.hidden=true;p.innerHTML='';$('#hbn').setAttribute('aria-expanded','false')}};
const hbCalla=()=>{clearTimeout(HB26.t);const a=$('#hba');if(a)a.innerHTML=''};
const hbVe=x=>{if(innerWidth<900)hbCierra();if(LEP)lpGo(x);else location.hash=x};
const hbAct=(a,b)=>{const x=b.dataset.x;
 if(a==='abre'){if(HB26.open)hbCierra();else hbAbre()}
 else if(a==='cierra'){hbCierra();$('#hbn').focus()}
 else if(a==='calla'){hbCalla();$('#hbn').focus()}
 else if(a==='di'){if(!HB26.open)hbAbre(false);hbDice(x)}
 else if(a==='ir')hbVe(x)
 else if(a==='prep'){hbCierra();if(LEP)lpGo('asistente');else location.hash='asistente';setTimeout(()=>{renderAsistente();const q=$('#iaq');if(!q)return;q.value=x;const m=x.match(/\b(A1|A2|B1|B2|C1|C2)\b/i);$('#ialv').value=m?m[1].toUpperCase():'auto';iaGo()},300)}};
/* saluda una vez por visita, sin quitar el foco ni tapar el aula, el asistente o una proyección */
const hbSaluda=()=>{try{if(S.hbsal===0||HB26.open||sessionStorage.getItem('elenautas-hb'))return;if(NV22.open||/^(asistente|aula-virtual|privacidad|aviso-legal)$/.test(lpCur()))return;sessionStorage.setItem('elenautas-hb','1')}catch(e){return}
 $('#hba').innerHTML='<div class="hbg"><button type="button" class="nvx" data-hb="calla" aria-label="Cerrar el saludo">✕</button><p>'+esc(hbSal())+'</p>'+hbBots(HBI[hbPerfil()].slice(0,3).concat([['Otra cosa…','abre','']]))+'</div>'};
(()=>{const r=document.createElement('div');r.id='hb26';r.className='hb26';
 r.innerHTML='<div id="hba" role="status" aria-live="polite"></div><section class="nvp" id="hbp" role="dialog" aria-label="Eñe, asistente de ELEnautas" hidden></section><button type="button" class="hbn" id="hbn" data-hb="abre" aria-expanded="false" aria-controls="hbp" aria-label="Eñe, asistente: ¿necesitas algo?" title="¿Necesitas algo?"><span aria-hidden="true">Ñ</span></button>';
 document.body.appendChild(r);
 r.addEventListener('click',ev=>{const b=ev.target.closest('[data-hb]');if(b)hbAct(b.dataset.hb,b)});
 const envia=()=>{const t=$('#hbq');if(!t||HB26.busy)return;const v=t.value;t.value='';hbDice(v)};
 r.addEventListener('submit',ev=>{ev.preventDefault();envia()});
 r.addEventListener('change',ev=>{if(ev.target.id==='hbs'){S.hbsal=ev.target.checked?1:0;save()}});
 r.addEventListener('keydown',ev=>{if(ev.key==='Escape'){ev.stopPropagation();if(HB26.open)hbCierra();else hbCalla();$('#hbn').focus()}else if(ev.target.id==='hbq'&&ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){ev.preventDefault();envia()}});
 /* los dos paneles no caben a la vez */
 document.addEventListener('click',ev=>{if(ev.target.closest&&ev.target.closest('#nv22')&&NV22.open){hbCalla();if(HB26.open)hbCierra()}});
 /* al entrar o salir de la cuenta, la conversación anterior no se queda a la vista de otra persona */
 let quien='';setInterval(()=>{const u=AC.u?AC.u.id:'';if(u!==quien){if(quien){HB26.L=[];hbCierra()}quien=u}},1000);
 HB26.t=setTimeout(hbSaluda,2500)})();
