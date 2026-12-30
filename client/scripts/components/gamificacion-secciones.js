/* ELEnautas · gm41 · Adaptadores de «Juega con esta actividad» para el resto de secciones:
   lecturas, cine, presentaciones de auxiliares, EFE, gramática visual, DELE (solo práctica), alfabetización, canciones, cómics,
   pódcast, dictados, AICLE, lengua de herencia, lengua por dentro, lenguas en contacto, museos, galería de arte, puentes culturales,
   español académico, flamenco, ritmos de América, errores de Gabriga, conversaciones con los personajes, vídeos y ELE infantil.
   Cada adaptador saca los datos de las estructuras de su sección. Si una página tiene pocas palabras sueltas, se añade el vocabulario
   de la clase temática del mismo tema y nivel (gm41Afin) y se avisa en una nota. Todo lo que declara este archivo lleva el prefijo gm41. */

/* ---------- utilidades ---------- */
const gm41Ch=x=>x&&x.q&&Array.isArray(x.o)&&typeof x.c==='number'&&x.o[x.c]!=null?{q:xStrip(String(x.q)),a:xStrip(String(x.o[x.c])),opciones:x.o.map(o=>xStrip(String(o))),x:x.fb||x.ex||''}:null;
const gm41Qs=L=>(L||[]).map(gm41Ch).filter(Boolean);
const gm41Voc=L=>(L||[]).filter(v=>Array.isArray(v)&&v[0]&&v[1]).map(v=>{const t=v[2]?String(v[2]):'';return {p:String(v[0]),d:String(v[1]),e:t.length>8?t:'',img:t&&t.length<=8?t:''}});
const gm41Q=(q,a,pool,seed,x)=>{a=String(a==null?'':a);let d=[];try{d=x10pick([...new Set((pool||[]).filter(v=>v!=null&&v!=='').map(String).filter(v=>xFold(v)!==xFold(a)))],2,seed)}catch(e){d=[]}return {q,a,opciones:[a].concat(d),x:x||''}};
const gm41Ex=E=>{try{return gm41FromEx((E||[]).filter(e=>e&&Array.isArray(e.items)&&(e.t!=='sort'||Array.isArray(e.cats))))}catch(e){return {items:[],preguntas:[]}}};
const gm41Lv1=s=>(String(s||'').match(/A1|A2|B1|B2|C1|C2/)||['B1'])[0];
const gm41RE=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* tapa la respuesta dentro de su pista */
const gm41Tapa=(d,p)=>{const b=gm41Base(p);d=xStrip(String(d||''));if(!b||b.length<3)return d;return d.replace(new RegExp(gm41RE(b),'gi'),'…')};
/* palabras con glosa en los textos: {palabra|explicación} */
const gm41Glosa=tx=>{const out=[];String(tx||'').replace(/\{([^|{}]+)\|([^{}]+)\}/g,(m,w,g)=>{out.push({p:w.trim(),d:g.trim()});return m});return out};
/* frase de un texto que contiene una palabra, con la palabra tapada */
const gm41Frase=(w,T)=>{const b=xFold(gm41Base(w));if(!b)return '';const s=[].concat(...(T||[]).map(t=>xStrip(String(t||'')).split(/(?<=[.!?;:])\s+/))).find(t=>xFold(t).includes(b)&&t.length<=200);return s?'Completa: «'+gm41Tapa(s,w)+'»':''};
/* programaciones con juegos (PG18): vocabulario, cuestionario, línea del tiempo y juego de rol */
const gm41PG=k=>{try{return (typeof PG18!=='undefined'&&PG18[k])||null}catch(e){return null}};
const gm41Tl=T=>{T=(T||[]).filter(t=>Array.isArray(t)&&t[0]&&t[1]);return T.map((t,i)=>gm41Q('¿Cuándo ocurrió? «'+xStrip(String(t[1]))+'»',String(t[0]),T.map(x=>String(x[0])),hs(String(t[1]))+i))};
const gm41DePG=p=>p?{items:gm41Voc(p.voc),preguntas:gm41Qs(p.q).concat(gm41Tl(p.tl)),rol:p.rol&&p.rol.s?[{sit:p.rol.s,a:p.rol.a,b:p.rol.b}]:[]}:{items:[],preguntas:[],rol:[]};
/* datos de otra ruta ya adaptada (por ejemplo, la lección de gramática relacionada con un vídeo) */
const gm41DeRuta=h=>{const A=GM41AD.find(a=>a.re.test(h));if(!A)return null;try{return A.datos(h)}catch(e){return null}};
/* clase temática más parecida (mismo nivel o contiguo) a un texto */
const GM41STOP=new Set(('para como con por los las del una unos unas que sus esta este estos estas esto cada entre sobre desde hasta cuando donde muy mas pero sin ser estar hacer tiene tienen hay tambien todo todos toda todas otro otra otros otras porque cual quien ella ellos nuestro nuestra puede pueden '
 +'espanol espanola espanoles mundo hispano hispana hispanos hispanico ahora antes frases hechas dicen dijo contar hablar decir eres tiempo hace mucho mucha muchos muchas nada aunque fuera quiero bien aqui vida vivir siglo siglos escribir palabras palabra libre cuatro dias normal alguna alguno algo valorar definir usar usan explicar tener dicho leer clase cosas gusta gustan semana historia historias tradiciones costumbres describir comparar opinar pasado presente futuro').split(' '));
const gm41Tok=s=>[...new Set(xFold(xStrip(String(s||''))).split(/[^a-zñ]+/).filter(w=>w.length>=4&&!GM41STOP.has(w)))];
/* solo se acepta un parecido claro: alguna palabra del título o de la función de la clase y, además, dos coincidencias de título o función, o dos palabras de su vocabulario */
const gm41Afin=(lv,txt,flojo)=>{let T0=[];try{T0=TMS}catch(e){return null}const W=gm41Tok(txt);if(!W.length)return null;const i=GM41LV.indexOf(lv);let best=null,bs=0;
 T0.forEach(t=>{if(!t||!t.voc)return;const j=GM41LV.indexOf(t.lv),dd=i<0||j<0?0:Math.abs(j-i);if(dd>1)return;const Ht=new Set(gm41Tok(t.t)),Hf=new Set(gm41Tok(t.fun||'')),Hv=new Set(gm41Tok(t.voc.map(v=>v[0]).join(' ')));let s=0,nt=0,nf=0,nv=0;
  W.forEach(w=>{if(Ht.has(w)){s+=3;nt++}else if(Hf.has(w)){s+=2;nf++}else if(Hv.has(w)){s+=1;nv++}});s-=dd;
  const ok=flojo?nt>=1:(nt+nf>=1&&(nv>=2||nt+nf>=2)&&s>=4);if(ok&&s>bs){bs=s;best=t}});
 return best};
/* si la página no tiene palabras suficientes para el rosco, se añade el vocabulario de la clase temática del mismo tema y nivel (solo si el parecido es claro) */
const gm41Completa=(d,txt)=>{d.items=d.items||[];d.preguntas=d.preguntas||[];let ok=false;try{ok=gm41RoscoL(gm41Norm(Object.assign({},d)),7).length>=6}catch(e){ok=false}
 const A=txt&&typeof txt==='object'?txt:{t:txt};
 if(!ok&&(A.t||A.alt)){const t=(A.t&&gm41Afin(d.lv,A.t))||(A.alt&&gm41Afin(d.lv,A.alt,1));if(t){const seen=new Set(d.items.map(x=>xFold(String(x.p))));let n=0;t.voc.forEach(v=>{if(v[0]&&v[1]&&!seen.has(xFold(v[0]))){seen.add(xFold(v[0]));n++;d.items.push({p:v[0],d:v[1],img:v[2]&&String(v[2]).length<=8?v[2]:''})}});
  if(n)d.nota=(d.nota?d.nota+' ':'')+'Esta página tiene pocas palabras sueltas: para los juegos de palabras se añade el vocabulario de la clase temática «'+xStrip(t.t)+'» ('+t.lv+'), que trata un tema cercano.'}}
 return d};
/* registro: como gm41Ad, pero completando los datos con gm41Completa */
const gm41Sec=a=>gm41Ad(Object.assign({},a,{datos:h=>{const d=a.datos(h);if(!d)return null;let t='';try{t=a.afin?a.afin(h,d):[d.titulo,d.tema,d.fun].join(' ')}catch(e){t=''}return gm41Completa(d,t)}}));
const gm41Antes=(sel,extra)=>{const c=typeof sel==='string'?document.querySelector(sel):sel;if(!c)return null;const an=[...c.children].find(x=>x.matches('nav.pn,.tmnav,details.x30,details.grp20'+(extra?','+extra:'')));return {dentro:c,antes:an||null}};
const gm41Tras=sel=>{const o=typeof sel==='string'?document.querySelector(sel):sel;return o&&o.parentNode?gm41Desp(o.parentNode,o):null};

/* ---------- Lecturas (unidades literarias) ---------- */
const gm41VocEx=E=>{const out=[];(E||[]).forEach(e=>{if(e&&e.t==='choice'&&/palabra|vocabul|l[eé]xico|significa|expresi/i.test(e.tit||''))(e.items||[]).forEach(x=>{const q=xStrip(String(x.q||''));if(q&&q.length<=32&&!/[¿?«»_:]/.test(q)&&x.o&&x.o[x.c])out.push({p:q,d:xStrip(String(x.o[x.c]))})})});return out};
gm41Sec({re:/^u-/,sec:'Lecturas',sitio:h=>gm41Antes('#unit'),
 datos:h=>{const u=UM[h.slice(2)];if(!u)return null;const X=gm41Ex(u.ej);let F=null;try{F=FM[u.fic]||null}catch(e){}
  return Object.assign({lv:u.lv,titulo:u.obra+' · '+u.autor,tema:u.obra,fun:'comentar «'+u.obra+'», de '+u.autor,exp:[],rol:[]},gm41Cat({items:gm41Glosa(u.tx).concat(gm41VocEx(u.ej))},X,{preguntas:F?gm41Qs(F.test):[]}))},
 afin:(h,d)=>{const u=UM[h.slice(2)]||{};return d.tema+' '+(u.foco||'')+' '+(u.ctx||'')}});

/* ---------- Cine ---------- */
gm41Sec({re:/^f-/,sec:'Cine',sitio:h=>gm41Antes('#film'),
 datos:h=>{const f=FM2[h.slice(2)];if(!f)return null;let L={};try{L=filmLv(f)}catch(e){L={}}const X=gm41Ex([].concat(f.ej||[],...GM41LV.map(l=>(L[l]&&L[l].ex)||[])));
  return Object.assign({lv:f.lv,titulo:f.t+' ('+f.dir+', '+f.y+')',tema:f.t,fun:'contar y comentar la película «'+f.t+'»',exp:[],rol:f.tarea?[f.tarea]:[]},X)},
 afin:(h,d)=>{const f=FM2[h.slice(2)];return f?[(f.claves||[]).join(' '),f.sin].join(' '):''}});

/* ---------- Auxiliares: presentaciones ---------- */
gm41Sec({re:/^pr-/,sec:'Auxiliares: presentaciones',clave:h=>(typeof PV!=='undefined'&&PV&&PV.p)?PV.p[0]:'-',
 sitio:h=>(typeof PV!=='undefined'&&PV&&PV.p)?gm41Tras('#axout'):null,
 datos:h=>{const p=(typeof PV!=='undefined'&&PV&&PV.p)||null;if(!p)return null;
  return {lv:'A2',titulo:p[1],tema:p[1],fun:'presentar «'+p[1]+'» a la clase',items:(p[4]||[]).map(s=>({p:s[0],d:gm41Tapa(s[1],s[0]),par:1})),preguntas:(p[5]||[]).filter(q=>q&&q[1]).map(q=>({q:q[0],a:q[1][q[2]],opciones:q[1],x:q[3]})),exp:[],rol:[],nota:'Las presentaciones no tienen nivel asignado: los juegos se proponen para A2.'}},
 afin:(h,d)=>d.titulo+' '+d.items.map(x=>x.p+' '+x.d).join(' ')});

/* ---------- Español con fines específicos ---------- */
gm41Sec({re:/^efe-/,sec:'Español con fines específicos',sitio:h=>gm41Sitio('#efeout','.earea'),
 datos:h=>{const e=EFE.find(x=>x.id===h.slice(4));if(!e)return null;const X=gm41Ex(e.ej?[e.ej]:[]);
  return Object.assign({lv:gm41Lv1(e.lv),titulo:e.t,tema:e.t,fun:gm41Fun(e.sit&&e.sit[0])||'comunicarse en el trabajo',exp:e.fr||[],rol:(e.sit||[]).slice(0,4)},gm41Cat({items:gm41Voc(e.lex)},X))}});

/* ---------- Gramática visual (g-): prueba de la ficha y palabras de las lecturas que la ilustran ---------- */
gm41Sec({re:/^g-/,sec:'Gramática visual',sitio:h=>{const a=document.getElementById(h);return a?gm41Sitio(a):null},
 datos:h=>{const f=FM[h.slice(2)];if(!f)return null;const U=(f.un||[]).map(k=>UM[k]).filter(Boolean),lv=U.map(u=>u.lv).sort()[0]||'B1';
  const P=gm41Qs(f.test),items=[];if(f.a&&f.b){[f.a,f.b].forEach(x=>{if(x.h&&x.p){P.push({q:'¿Qué forma se usa aquí? «'+xStrip(x.p)+'»',a:x.h,opciones:[f.a.h,f.b.h]});items.push({p:x.h,d:xStrip(x.p),par:1})}})}
  const E=[].concat(...U.map(u=>(u.ej||[]).filter(e=>/form|gram|verb|tiempo|modo|pasad|ser|estar/i.test(e.tit||''))));const X=gm41Ex(E);
  U.forEach(u=>gm41Glosa(u.tx).forEach(x=>items.push(x)));
  return Object.assign({lv,titulo:f.t,tema:f.t,fun:'usar «'+xStrip(f.t).toLowerCase()+'» al hablar de un texto',exp:(f.ej||[]).map(x=>xStrip(String(x)).split(' / ')[0].replace(/^«|».*$/g,'')).filter(x=>x.length<70),rol:[],nota:'Nivel de partida: el de la lectura más sencilla que ilustra esta ficha.'},gm41Cat({items,preguntas:P},X))}});

/* ---------- DELE: solo práctica con los textos de la página (el examen no cambia) ---------- */
gm41Sec({re:/^dele-/,sec:'Exámenes DELE (práctica)',sitio:h=>gm41Tras('#dlout'),
 datos:h=>{const id=h.slice(5),x=DLXM[id];if(!x)return null;let P={};try{P=DLS[id]||{}}catch(e){P={}}const lvs=String(x.lv).split('/'),lv=lvs[0];
  let G=[];try{G=x10pick(GC.filter(g=>lvs.includes(g.lv)&&g.q),8,hs(id)).map(g=>gm41Ch(g.q)).filter(Boolean)}catch(e){G=[]}
  const rol=(P.oral||[]).map(o=>({sit:xStrip(o.t)+': '+xStrip(o.p),a:'Candidata o candidato: '+(o.qs?'respondes a cada pregunta con frases completas.':'hablas sobre el tema durante '+Math.max(1,Math.round((o.hab||120)/60))+' minutos.'),b:'Persona examinadora: '+(o.qs?'haces estas preguntas: '+o.qs.slice(0,3).join(' '):'escuchas, tomas notas y al final haces dos preguntas.')}));
  return {lv,titulo:x.n+' · práctica',tema:x.n,fun:'prepararse para el '+x.n,items:[],preguntas:gm41Qs(P.lect&&P.lect.q).concat(gm41Qs(P.aud&&P.aud.q),G),exp:[],rol,nota:'Práctica con las lecturas, los audios y la gramática de esta página; el modelo de examen no cambia.'}},
 afin:(h,d)=>{let P={};try{P=DLS[h.slice(5)]||{}}catch(e){}return [(P.lect&&P.lect.txt)||'',(P.aud&&P.aud.sc||[]).map(l=>l[1]).join(' ')].join(' ')}});

/* ---------- Alfabetización ---------- */
const gm41AlfDat=a=>{const items=[],preguntas=[],ad=(e,w,dd)=>{if(w)items.push({p:String(w).toLowerCase(),d:dd||e,img:e})};
 (a.it||[]).forEach(it=>{try{switch(a.ty){
  case 'pal':preguntas.push({q:'¿Cuántas palabras hay en «'+it[0]+'»?',a:String(it[1]),opciones:['2','3','4','5']});break;
  case 'cnt':ad(it[0][0],it[0][1]);preguntas.push({q:'¿Cuántas sílabas tiene «'+it[0][1]+'»? '+it[0][0],a:String(it[1]),opciones:['1','2','3','4']});break;
  case 'snd':it[1].forEach(o=>ad(o[0],o[1]));preguntas.push({q:(a.rima||/rima/i.test(a.t)?'¿Qué palabra termina como «':'¿Qué palabra empieza como «')+it[0]+'»?',a:it[1][0][1],opciones:it[1].map(o=>o[1])});break;
  case 'let':preguntas.push({q:'¿Cómo se escribe «'+it[0]+'» en mayúsculas?',a:it[1][0],opciones:it[1]});break;
  case 'ini':ad(it[0][0],it[0][1]);preguntas.push({q:'¿Con qué letra empieza «'+it[0][1]+'»? '+it[0][0],a:it[1][0],opciones:it[1]});break;
  case 'falta':ad(it[0][0],it[0][1]);preguntas.push({q:'¿Qué letra falta en «'+it[1]+'»? '+it[0][0],a:it[2][0],opciones:it[2]});break;
  case 'pic':it[1].forEach(o=>ad(o[0],o[1]));preguntas.push({q:'¿Qué dibujo corresponde a «'+it[0]+'»?',a:it[1][0][0]+' '+it[1][0][1],opciones:it[1].map(o=>o[0]+' '+o[1])});break;
  case 'bld':case 'copy':ad(it[0][0],it[0][1]);break;
  case 'sign':ad(it[2][0][0],it[0],it[2][0][1]);preguntas.push({q:'¿Qué significa el cartel «'+it[0]+'»?',a:it[2][0][1],opciones:it[2].map(o=>o[1])});break;
  case 'num':preguntas.push({q:'¿Cómo se escribe con números «'+it[0]+'»?',a:it[1][0],opciones:it[1]});break;
  case 'hora':{const f=x=>x[0]+':'+String(x[1]).padStart(2,'0');preguntas.push({q:'¿Qué hora es? «'+it[0]+'»',a:f(it[1][0]),opciones:it[1].map(f)});break}
  case 'form':ad(it[0],it[1],it[2]);break}}catch(e){}});return {items,preguntas}};
gm41Sec({re:/^alf-/,sec:'Alfabetización',sitio:h=>gm41Tras('#alc-'+h.slice(4)),
 datos:h=>{const a=ALFM[h.slice(4)];if(!a)return null;const D=gm41AlfDat(a);let nota='';
  if(D.items.length<8){const O=Object.values(ALFM).filter(x=>x!==a&&x.e===a.e).map(gm41AlfDat);O.forEach(o=>{D.items.push(...o.items);if(D.preguntas.length<5)D.preguntas.push(...o.preguntas)});nota='Esta actividad tiene pocas palabras con dibujo: los juegos usan también las de las otras actividades del mismo bloque.'}
  if(D.items.length<8){Object.values(ALFM).filter(x=>x.e!==a.e).map(gm41AlfDat).forEach(o=>D.items.push(...o.items));nota='Esta actividad tiene pocas palabras con dibujo: los juegos usan también las de las otras actividades de alfabetización.'}
  return {lv:'A1',titulo:a.t,tema:a.t,fun:gm41Fun(a.obj),items:D.items,preguntas:D.preguntas,exp:[],rol:[{sit:a.t+': '+xStrip(a.how),a:'Diriges la actividad: dices la palabra o la frase despacio, enseñas el dibujo y animas.',b:'Escuchas, repites en voz alta y respondes. Después cambiáis los papeles.'}],nota}},
 afin:()=>''});

/* ---------- Canciones ---------- */
gm41Sec({re:/^can-(A1|A2|B1|B2|C1|C2)-\d+$/,sec:'Canciones',sitio:h=>gm41Sitio('#cnout'),
 datos:h=>{const [lv,i]=h.slice(4).split('-');let C=null;try{C=canData(lv,+i)}catch(e){C=null}if(!C)return null;const m=C.m,X=gm41Ex(C.ex),G=C.g?gm41Gc(C.g):{items:[],preguntas:[]};
  return Object.assign({lv,titulo:m[0]+' · '+m[1],tema:m[0],fun:gm41Fun(m[4]),exp:[],rol:[]},gm41Cat(X,G))},
 afin:(h,d)=>d.tema+' '+d.fun});

/* ---------- Cómics ---------- */
const gm41Com=w=>{const items=gm41Voc(w.lengua),preguntas=[];(w.ex||[]).forEach(e=>{try{
  if(e.q&&Array.isArray(e.o)&&typeof e.c==='number')preguntas.push({q:e.q,a:e.o[e.c],opciones:e.o,x:e.ex});
  else if(e.ty==='mt')e.L.forEach((l,i)=>{const r=e.R[e.c[i]];if(r)items.push({p:l,d:r})});
  else if(e.ty==='gp'&&e.a)preguntas.push({q:'Completa: «'+e.q+'»',a:[].concat(e.a)[0],x:e.ex});
  else if(e.ty==='cl')e.w.forEach(x=>{const b=e.bx[x[1]-1];if(b)preguntas.push({q:'¿En qué grupo va «'+x[0]+'»?',a:b,opciones:e.bx})})}catch(er){}});return {items,preguntas}};
gm41Sec({re:/^com-/,sec:'Cómics',sitio:h=>gm41Sitio('#cm30out','.cm30p'),
 datos:h=>{const id=h.slice(4);let w=null;try{w=CM30M[id]||CM30TM[id]||null}catch(e){w=null}
  if(id==='taller'){const T=['tema-bocadillos-vinetas','tema-onomatopeyas'].map(k=>CM30TM[k]).filter(Boolean),L=T.length?T:Object.values(CM30TM);
   return Object.assign({lv:'A2',titulo:'Taller de viñetas',tema:'las viñetas, los bocadillos y las onomatopeyas',fun:'contar una historia con viñetas',exp:[],rol:[],nota:'El taller no tiene datos propios: los juegos usan las fichas de bocadillos, viñetas y onomatopeyas de esta sección (nivel A2).'},gm41Cat(...L.map(gm41Com)))}
  if(!w)return null;return Object.assign({lv:w.lv,titulo:w.t,tema:w.t,fun:'hablar de «'+w.t+'»',exp:[],rol:[]},gm41Com(w))},
 afin:(h,d)=>d.tema+' '+((CM30M[h.slice(4)]||CM30TM[h.slice(4)]||{}).resumen||'')});

/* ---------- Pódcast y dictados ---------- */
gm41Sec({re:/^pod-/,sec:'Pódcast',sitio:h=>gm41Sitio('#podout'),
 datos:h=>{const e=PODM[h.slice(4)];if(!e)return null;const G=gm41DePG(gm41PG('pod-'+e.id));
  return Object.assign({lv:e.lv,titulo:e.t,tema:e.te||e.t,fun:gm41Fun(e.tm)||'hablar de «'+e.t+'»',exp:(e.voc||[]).map(v=>v[0]),rol:G.rol.length?G.rol:(e.tu?[e.tu]:[])},gm41Cat({items:gm41Voc(e.voc),preguntas:gm41Qs(e.q)},G))},
 afin:(h,d)=>{const e=PODM[h.slice(4)]||{};return d.titulo+' '+(e.tm||'')+' '+(e.l||[]).map(x=>x[1]).join(' ')}});
gm41Sec({re:/^dic-/,sec:'Dictados',sitio:h=>gm41Sitio('#diout'),
 datos:h=>{const e=DICM[h.slice(4)];if(!e)return null;const G=gm41DePG(gm41PG('dic-'+e.id)),g=(e.g||[]).filter(x=>x&&x[0]&&x[1]);
  const items=g.map(x=>({p:x[0],d:gm41Tapa(x[1],x[0])})),P=g.map((x,i)=>gm41Q('¿Qué regla explica cómo se escribe «'+x[0]+'»?',x[1],g.map(y=>y[1]),hs(x[0])+i));
  return Object.assign({lv:e.lv,titulo:'Dictado: '+e.t,tema:e.t,fun:gm41Fun(e.f)||'escribir sin errores',exp:[],rol:G.rol},gm41Cat({items,preguntas:gm41Qs(e.q).concat(P)},G))},
 afin:(h,d)=>{const e=DICM[h.slice(4)]||{};return (e.t||'')+' '+(e.tx||'')}});

/* ---------- AICLE ---------- */
gm41Sec({re:/^aic-/,sec:'AICLE',sitio:h=>{const d=document.querySelector('#aiout [data-ai="'+h.slice(4)+'"]');if(!d)return null;return gm41Sitio(d.closest('details')||d)},
 datos:h=>{const u=AIU.find(x=>x.id===h.slice(4));if(!u)return null;const G=gm41DePG(gm41PG('ai-'+u.id));
  const items=(u.voc||[]).map((v,i)=>({p:v,d:(u.vd||[])[i]||'',img:''})).filter(x=>x.d);
  return Object.assign({lv:u.lv,titulo:u.t+' ('+u.m+')',tema:u.t,fun:(u.fn||[]).join(' y ')||'explicar «'+u.t+'»',exp:[],rol:u.rol&&u.rol.s?[{sit:u.rol.s,a:u.rol.a,b:u.rol.b}]:G.rol},gm41Cat({items,preguntas:gm41Qs(u.q)},{items:G.items,preguntas:G.preguntas}))},
 afin:(h,d)=>{const u=AIU.find(x=>x.id===h.slice(4))||{};return d.tema+' '+(u.tx||'')}});

/* ---------- Lengua de herencia: tareas abiertas; las palabras vienen de la clase temática del mismo tema y nivel ---------- */
/* si el título no se parece a ninguna clase temática, se busca por la destreza (familia → «Mi familia y yo», «Los abuelos»…) */
const GM41ELHK={oral:'teléfono público debate moderar',lectura:'aficiones noticias',escritura:'formularios correo formal carta reseña columna',orto:'alfabeto sonidos',familia:'familia abuelos familias',cultura:'fiestas cumpleaños navidad carnavales',identidad:'lenguas identidad nacionalidades nombres apellidos',mediacion:'traducir mediar falsos amigos'};
gm41Sec({re:/^elh-/,sec:'Lengua de herencia',sitio:h=>gm41Tras(document.getElementById(h)),
 datos:h=>{let x=null;try{x=ELHM2[h.slice(4)]||null}catch(e){x=null}if(!x)return null;const D=(ELHD[x[3]]||['','']);
  return {lv:x[2],titulo:x[5],tema:x[5],fun:(D[1]||'hablar').toLowerCase(),items:[],preguntas:[],exp:[],rol:x[4]!=='ind'?[x[6]]:[],nota:'Es una tarea abierta de lengua de herencia, sin lista de palabras propia.'}},
 afin:(h,d)=>{let x=[];try{x=ELHM2[h.slice(4)]||[]}catch(e){}return {t:[x[5],x[6]].join(' '),alt:GM41ELHK[x[3]]||''}}});

/* ---------- Lengua por dentro ---------- */
gm41Sec({re:/^lnp-/,sec:'Lengua por dentro',sitio:h=>{const d=document.querySelector('details.lnp[data-p="'+h.slice(4)+'"]');if(!d)return null;return gm41Sitio(d.querySelector('.pg18')||d)},
 datos:h=>{const id=h.slice(4);let x=null;try{Object.keys(LNP).some(k=>(x=LNP[k].find(y=>y.id===id)))}catch(e){x=null}if(!x)return null;const G=gm41DePG(x);
  return Object.assign({lv:x.lv,titulo:x.t,tema:x.t,fun:gm41Fun(x.obj&&x.obj[0])||'explicar «'+x.t+'»',exp:[]},G)},
 afin:(h,d)=>d.tema+' '+d.items.map(x=>x.d).join(' ')});

/* ---------- Lenguas en contacto ---------- */
gm41Sec({re:/^lcx-[a-z]+-(A1|A2|B1|B2)$/,sec:'Lenguas en contacto',sitio:h=>gm41Sitio('#lcxout'),
 datos:h=>{const [,id,lv]=h.split('-');const L=LCXM[id];if(!L)return null;const U=L[4].find(u=>u[0]===lv);if(!U)return null;const nm=L[1].replace(/^(El|La|Los|Las) /,'');
  const V=x=>{try{return lmVoc(x[3]).filter(p=>p[0]&&p[1])}catch(e){return []}};let P=V(U),nota='';
  if(P.length<6){L[4].filter(u=>u!==U).forEach(u=>P.push(...V(u)));nota='Esta unidad tiene pocas palabras: los juegos usan también el vocabulario de las otras unidades de '+L[1].toLowerCase()+'.'}
  const sd=hs(h),items=P.map(p=>p[1].length<=30&&p[1].split(' ').length<=4?{p:p[1],d:'En '+nm+' se dice: «'+p[0]+'»'}:{p:p[0],d:'En '+nm+': '+p[1]});
  const preguntas=[].concat(...P.map((p,j)=>[gm41Q('¿Qué significa «'+p[0]+'» en '+nm+'?',p[1],P.map(x=>x[1]),sd+j),gm41Q('¿Cómo se dice «'+p[1]+'» en '+nm+'?',p[0],P.map(x=>x[0]),sd+50+j)]));
  return {lv,titulo:L[1]+' · '+U[1],tema:L[1]+' ('+L[2]+')',fun:'explicar cómo se habla '+(/^(El|La|Los|Las) /.test(L[1])?'en '+L[1].toLowerCase():'en '+L[1])+' y compararlo con tu forma de hablar',items,preguntas,exp:P.slice(0,4).map(p=>p[0]),rol:[],nota}},
 afin:()=>''});

/* ---------- Museos y galería de arte ---------- */
/* vocabulario de la visita y de la crítica de arte de la propia sección (ARVOC, ARCRI) */
const gm41ArVoc=(N)=>{const items=[],preguntas=[];(N||['ARVOC','ARCRI']).forEach(n=>{let L=[];try{L=n==='ARVOC'?ARVOC:ARCRI}catch(e){L=[]}(L||[]).forEach(x=>{if(!x||!x[1])return;preguntas.push({q:x[0],a:x[1],opciones:x.slice(1,4)});const p=String(x[1]).replace(/^(en|a|de|con|por) /i,'');items.push({p,d:gm41Tapa(x[0],p)})})});return {items,preguntas}};
gm41Sec({re:/^mu-/,sec:'Museos',sitio:h=>gm41Sitio('#armus'),
 datos:h=>{const m=ARMM[h.slice(3)];if(!m)return null;let T=[];try{T=arTasks(m)}catch(e){T=[]}const X=gm41Ex([].concat(...T.map(t=>t.ex||[]))),p=gm41PG('mus-'+m[0]),G=gm41DePG(p);
  const deb=m[11]&&/^¿/.test(m[11])?[{sit:'Debate: '+m[11],a:'Defiendes que sí, con dos argumentos y un ejemplo de este museo.',b:'Defiendes que no, con dos argumentos y un ejemplo de este museo.'}]:[];
  return Object.assign({lv:p&&p.lv&&GM41LV.includes(p.lv)?p.lv:'A2',titulo:m[1]+' ('+m[2]+')',tema:m[1],fun:'hablar de las obras de «'+m[1]+'»',exp:[],rol:deb.concat(G.rol)},gm41Cat(X,{items:G.items,preguntas:G.preguntas},gm41ArVoc()))},
 afin:()=>''});
gm41Sec({re:/^gal-/,sec:'Arte (galería)',sitio:h=>gm41Sitio('#galout','.galv'),
 datos:h=>{const g=GALM[h.slice(4)];if(!g)return null;const A=Object.values(GALM),sd=hs(g.id);
  const T=[].concat((g.hs||[]).map(x=>x[3]),[g.who,g.ant,g.hip,g.an,g.deb,g.c2],(g.ex||[]).map(x=>x.fb)).filter(Boolean);
  const items=(g.hs||[]).filter(x=>x[2]&&x[3]).map(x=>({p:x[2],d:gm41Tapa(x[3],x[2])}));
  (g.voc||[]).forEach(w=>{const f=gm41Frase(w,T);if(f)items.push({p:w,d:f})});
  const P=gm41Qs(g.ex).concat([gm41Q('¿Quién pintó «'+g.t+'»?',g.a,A.map(x=>x.a),sd),gm41Q('¿Dónde se puede ver «'+g.t+'»?',g.m,A.map(x=>x.m),sd+1),gm41Q('¿De qué año es «'+g.t+'»?',g.y,A.map(x=>x.y),sd+2),gm41Q('¿Qué técnica se usó en «'+g.t+'»?',g.tec,A.map(x=>x.tec),sd+3)]);
  const V=gm41ArVoc(['ARCRI']).items;
  return {lv:'B1',titulo:g.t+' · '+g.a,tema:g.t,fun:'describir e interpretar «'+g.t+'»',items:items.concat(V),preguntas:P,exp:[],rol:g.deb?[{sit:'Debate sobre «'+g.t+'»: '+g.deb,a:'Defiendes una respuesta con detalles del cuadro.',b:'Defiendes otra respuesta y contestas con detalles del cuadro.'}]:[],nota:'Las obras de la galería tienen preguntas de A1 a C2: los juegos se proponen para B1.'}},
 afin:()=>''});

/* ---------- Puentes culturales ---------- */
gm41Sec({re:/^pue-/,sec:'Puentes culturales',sitio:h=>{const d=document.getElementById(h);return d?gm41Sitio(d):null},
 datos:h=>{const P=PUEM[h.slice(4)];if(!P)return null;const x=P.x||{},G=gm41DePG(gm41PG(h)||{voc:x.voc,q:P.q,tl:x.tl,rol:x.rol});
  return {lv:P.lv,titulo:P.t,tema:P.t,fun:'contar y comentar «'+P.sub+'»',items:G.items,preguntas:gm41Qs(P.q).concat(G.preguntas,gm41Tl(x.tl)),exp:[],rol:G.rol.length?G.rol:(x.rol&&x.rol.s?[{sit:x.rol.s,a:x.rol.a,b:x.rol.b}]:[])}},
 afin:(h,d)=>d.tema+' '+(PUEM[h.slice(4)]||{}).m});

/* ---------- Español académico ---------- */
gm41Sec({re:/^acg-/,sec:'Español académico',sitio:h=>gm41Sitio('#acgout'),
 datos:h=>{const g=ACGM[h.slice(4)];if(!g)return null;const O=ACG.filter(x=>x!==g),sd=hs(g.id),t=xStrip(g.t).replace(/^./,c=>c.toLowerCase()),P=gm41Qs(g.q),E=g.est||[];
  (g.err||[]).forEach((e,i)=>P.push({q:'¿Cuál de estas opciones es un error típico en '+t+'?',a:e,opciones:[e].concat([E[i],(g.len||[])[i]].filter(Boolean))}));
  (g.fr||[]).forEach((f,i)=>P.push(gm41Q('¿Qué fórmula es propia de '+t+'? (opción '+(i+1)+')',f,[].concat(...O.map(x=>x.fr||[])),sd+i)));
  E.forEach((s,i)=>{if(E.length>=3)P.push({q:'Estructura de '+t+', paso '+(i+1)+': ¿qué va aquí?',a:s,opciones:E})});
  return {lv:'B2',titulo:g.t,tema:g.t,fun:gm41Fun(g.d)||'escribir '+t,items:[],preguntas:P,exp:g.fr||[],rol:[],nota:'El español académico no tiene un único nivel: los juegos se proponen para B2.'}},
 afin:(h,d)=>{const g=ACGM[h.slice(4)]||{};return [g.t,g.d,(g.len||[]).join(' '),(g.est||[]).join(' ')].join(' ')}});

/* ---------- Flamenco (palos) ---------- */
gm41Sec({re:/^palo-/,sec:'Flamenco',sitio:h=>gm41Tras(document.getElementById(h)),
 datos:h=>{const p=FLPM[h.slice(5)];if(!p)return null;const A=Object.values(FLPM),sd=hs(p.id);let F=[];try{F=FLFAM}catch(e){F=[]}const fam=F.find(f=>f[0]===p.fam);
  const items=A.filter(x=>x.t&&x.car).map(x=>({p:x.t,d:gm41Tapa(x.car,x.t)})),P=[];
  if(p.ori)P.push(gm41Q('¿De dónde viene el palo «'+p.t+'»?',p.ori,A.map(x=>x.ori),sd));
  if(p.car)P.push(gm41Q('¿Cómo es el palo «'+p.t+'»?',p.car,A.map(x=>x.car),sd+1));
  if(p.met)P.push(gm41Q('¿Qué métrica tienen las coplas del palo «'+p.t+'»?',p.met,A.map(x=>x.met),sd+2));
  if(fam)P.push(gm41Q('¿A qué familia pertenece el palo «'+p.t+'»?',fam[1],F.map(f=>f[1]),sd+3));
  A.forEach((x,i)=>{if(x.tip)P.push(gm41Q('¿De qué palo se habla? «'+gm41Tapa(x.tip,x.t)+'»',x.t,A.map(y=>y.t),sd+10+i))});
  return {lv:GM41LV.includes(p.lv)?p.lv:'B1',titulo:'Flamenco: '+p.t,tema:p.t,fun:'describir un palo del flamenco',items,preguntas:P,exp:[],rol:[],nota:'Para comparar, los juegos usan también los demás palos de esta página.'}},
 afin:()=>''});

/* ---------- Ritmos de América ---------- */
gm41Sec({re:/^ritmo-/,sec:'Ritmos de América',sitio:h=>gm41Sitio('#rtsel'),
 datos:h=>{const r=RITM[h.slice(6)];if(!r)return null;const A=Object.values(RITM),sd=hs(r.id),T=[].concat(r.h||[],[r.baile||''],(r.inst||[]).map(x=>x[2]||''),(r.ex||[]).map(x=>x.fb||''));
  const items=(r.inst||[]).filter(x=>x[1]&&x[2]).map(x=>({p:x[1],d:gm41Tapa(x[2],x[1])}));(r.voc||[]).forEach(w=>{const f=gm41Frase(w,T);if(f)items.push({p:w,d:f})});
  const de=r.a==='el'?'del':'de '+(r.a||'');
  const P=gm41Qs(r.ex).concat([gm41Q('¿De qué país es '+(r.a?r.a+' ':'')+r.t+'?',r.pais,A.map(x=>x.pais),sd),gm41Q('¿Qué artista o grupo es una figura '+de+' '+r.t+'?',(r.art||[])[0],A.map(x=>(x.art||[])[0]),sd+1)]);
  (r.art||[]).slice(1,4).forEach((a,i)=>P.push(gm41Q('¿Con qué música se asocia a «'+a+'»?',r.T,A.map(x=>x.T),sd+5+i)));
  const lv=Array.isArray(r.tk)&&GM41LV.includes(r.tk[0])?r.tk[0]:'A2';
  return {lv,titulo:r.T+' ('+r.pais+')',tema:r.T,fun:'hablar de '+(r.a?r.a+' ':'')+r.t+' y de su historia',items,preguntas:P,exp:[],rol:[]}},
 afin:(h,d)=>'música baile instrumentos '+d.tema});

/* ---------- Errores de Gabriga (juego de la sección: Gabriga es un personaje ficticio) ---------- */
gm41Sec({re:/^err-(a1|a2|b1|b2|c1|c2)$/,sec:'Errores de Gabriga',sitio:h=>gm41Tras('#pn35err'),
 datos:h=>{const lv=h.slice(4).toUpperCase();let L=[],T={};try{L=PN35ERR[lv]||[];T=PN35ERRT||{}}catch(e){L=[]}if(!L.length)return null;const preguntas=[],items=[];
  L.forEach(x=>{const ok=String(x[3]).split('|')[0];preguntas.push({q:'Gabriga dice: «'+x[1]+'». ¿Cómo se corrige «'+x[2]+'»?',a:ok,opciones:[ok].concat(x[4]||[]),x:x[6]});if(ok.split(' ').length<=3)items.push({p:ok,d:'Corrige a Gabriga: «'+String(x[1]).replace(x[2],'['+x[2]+']')+'»',e:T[x[5]]||''})});
  const R=x10pick(L,3,hs(h)).map(x=>({sit:x[0]+' Gabriga dice: «'+x[1]+'»',a:'Gabriga: dices la frase tal cual y escuchas la corrección.',b:'Vinicius: corriges a Gabriga con amabilidad, das la forma correcta y la explicas con tus palabras.'}));
  return {lv,titulo:'Los errores de Gabriga · '+lv,tema:'los errores frecuentes de nivel '+lv,fun:'corregir errores con amabilidad y explicar por qué',items,preguntas,exp:[],rol:R}},
 afin:()=>''});

/* ---------- Conversa con los personajes ---------- */
gm41Sec({re:/^conv-/,sec:'Conversa con los personajes',sitio:h=>gm41Tras('#cv36out'),
 datos:h=>{const k=h.slice(5);let G=[],P={lv:'B1'},nm=k,D='';try{G=CV36G[k]||[];P=CV36P[k]||P;nm=(CHR[k]&&CHR[k].n)||k;D=CV36LVD[P.lv]||''}catch(e){}if(!G.length)return null;
  const items=[],preguntas=[],exp=[],rol=[];
  G.forEach(g=>{(g.v||[]).forEach(v=>items.push({p:v[0],d:v[1]}));(g.n||[]).forEach(N=>(N[1]||[]).forEach(o=>{if(o[2]&&o[3])preguntas.push({q:'¿Cómo se corrige «'+o[2]+'» en «'+o[0]+'»?',a:String(o[3]),opciones:[String(o[3]),String(o[2])],x:o[4]||''});else if(o[0]&&o[0].length<=70)exp.push(o[0])}));
   if(g.n&&g.n[0])rol.push({sit:'Conversación con '+nm+': '+g.t,a:nm+': empiezas así: «'+g.n[0][0]+'»',b:'Respondes con tus palabras, haces preguntas y te despides.'})});
  return {lv:P.lv,titulo:'Conversa con '+nm,tema:G.map(g=>g.t.toLowerCase()).slice(0,3).join(', '),fun:'conversar con '+nm+(D?' ('+D.toLowerCase()+')':''),items,preguntas,exp:exp.slice(0,6),rol}},
 afin:(h,d)=>d.tema});

/* ---------- Vídeos: pregunta del vídeo y lección de gramática relacionada ---------- */
gm41Sec({re:/^vid-/,sec:'Vídeos',sitio:h=>gm41Sitio('#vd34out','.vd34p'),
 datos:h=>{const v=vd34Get(h.slice(4));if(!v)return null;const R=(v.rel||[]).filter(r=>/^(gi|gc|gf)-/.test(r)).map(gm41DeRuta).filter(Boolean),C=gm41Cat(...R),q=gm41Ch(v.quiz);
  const E=[].concat(((v.corto||{}).escenas||[]),((v.largo||{}).escenas||[])).map(e=>xStrip(String(e.pantalla||''))).filter(s=>s&&!/[*@#]/.test(s)&&s.length<=60&&/\s/.test(s));
  return {lv:v.lv,titulo:v.tema,tema:v.tema,fun:'usar «'+String(v.tema).toLowerCase()+'» al hablar',items:C.items,preguntas:(q?[q]:[]).concat(C.preguntas),exp:[...new Set(E)].slice(0,5),rol:[].concat(...R.map(r=>r.rol||[])).slice(0,2),nota:R.length?'Los juegos usan también la lección de gramática relacionada con este vídeo.':''}},
 afin:(h,d)=>{const v=vd34Get(h.slice(4))||{};return d.tema+' '+(v.gancho||'')}});

/* ---------- ELE escolar e infantil: la unidad elegida ---------- */
gm41Sec({re:/^infantil$/,sec:'ELE escolar e infantil',clave:h=>S.niu||'hola',sitio:h=>gm41Sitio('#niout','.niun'),
 datos:h=>{let u=null;try{u=NIUM[S.niu]||NIU[0]}catch(e){u=null}if(!u)return null;
  return {lv:'A1',titulo:'ELE infantil: '+u[1],tema:u[1].toLowerCase(),fun:'decir y reconocer las palabras de «'+u[1].toLowerCase()+'»',items:(u[4]||[]).map(w=>({p:w[1],d:w[0],img:w[0]})),preguntas:[],exp:(u[4]||[]).map(w=>w[1]).slice(0,5),rol:u[6]?[{sit:u[6],a:'Diriges el juego y das la palabra o la orden.',b:'Respondes con la palabra o con un gesto. Después cambiáis.'}]:[]}},
 afin:()=>''});

/* ---------- Infografías: vocabulario y frases de la infografía y datos de la actividad a la que acompaña ---------- */
gm41Sec({re:/^ig-/,sec:'Infografías',sitio:h=>gm41Sitio('#igone'),
 datos:h=>{let o=null;try{o=IGALL()[h.slice(3)]||null}catch(e){o=null}if(!o)return null;const r=o.href&&/^#[a-z]/.test(o.href)&&!/^#ig-/.test(o.href)?gm41DeRuta(o.href.slice(1)):null;
  const items=(o.voc||[]).filter(v=>v&&v[0]).map(v=>({p:String(v[0]),d:String(v[2]||v[1]||''),img:v[1]&&String(v[1]).length<=8?String(v[1]):''})).filter(x=>x.d);
  const R=r||{items:[],preguntas:[],rol:[]};
  return {lv:gm41Lv1(o.lv),titulo:o.t,tema:o.t,fun:R.fun||'hablar de «'+xStrip(o.t)+'»',items:items.concat(R.items||[]),preguntas:R.preguntas||[],exp:(o.fr||[]).map(xStrip).slice(0,5),rol:R.rol||[],nota:r?'Los juegos usan también la actividad a la que acompaña esta infografía.':''}},
 afin:(h,d)=>d.titulo});