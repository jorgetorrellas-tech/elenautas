/* ELEnautas · Menú superior, contacto y despacho de acciones */
/* ===== v14 · Navegación: menú que se sube y se baja, contacto, nuevos universos y despacho de acciones ===== */
HUB.niv.v.push(['prueba','Prueba de nivel']);
HUB.act={n:'Actividades',v:[['actividades','Actividades por destreza'],['fichas','Fichas de gramática']]};
HUB.fines={n:'Fines específicos',v:[['efe','Español profesional (EFE)'],['academico','Español académico']]};
HUB.pro.v=HUB.pro.v.filter(x=>x[0]!=='efe');
HUB.pai.v.push(['puentes','Puentes culturales']);
HUB.mi.v.push(['contacto','Contacto']);
HORD.splice(0,HORD.length,'niv','act','auto','dele','aula','fines','lit','arte','cine','mus','len','pai','acc','pro','mi');
Object.assign(HICO,{act:'🧩',fines:'💼'});
Object.assign(HCOL,{act:'#00838f',fines:'#5a4fcf'});
Object.assign(HDES,{niv:'Tu nivel del MCER y una prueba de nivel automática de A1 a C2.',act:'Todo por destreza, fichas de gramática y una clase exprés lista en un minuto.',fines:'Español profesional y español académico, con géneros, tareas y juegos propios.',arte:'Galería de obras con zonas interactivas y museos del mundo hispano en un mapa.',pai:'Los países hispanohablantes y los puentes culturales con el resto del mundo.',pro:'Tareas, fichas, alfabetización, auxiliares, lectores y guías.',mi:'Misiones, taller, pasaporte, sugerencias y contacto.'});
HSEQ.splice(0,HSEQ.length,...[].concat(...HORD.filter(k=>HUB[k]).map(k=>HUB[k].v.map(x=>({v:x[0],n:x[1],k})))));
Object.assign(HREL,{actividades:['fichas','tareas','materiales','cuestionarios'],fichas:['gramatica','actividades','materiales'],prueba:['niveles','autoaprendizaje','dele'],academico:['efe','siele','cuestionarios'],efe:['academico','tareas','profes'],puentes:['paises','lenguas','arte','literatura'],contacto:['sugerencias','profesorado']});

/* Menú superior: el usuario lo sube, lo baja o lo fija cuando quiere */
const hdTop=()=>$('header.top');
const hdSync=()=>{const t=hdTop(),mi=$('#hdmini');if(!t||!mi)return;const B=document.body;
 if(B.classList.contains('hddrop')&&scrollY<2)B.classList.remove('hddrop');
 const on=B.classList.contains('hdhide')||(!B.classList.contains('hdpin')&&!B.classList.contains('hddrop')&&t.getBoundingClientRect().bottom<0);
 mi.classList.toggle('on',on)};
const hdApply=()=>{const m=S.hdp||'auto',B=document.body;B.classList.toggle('hdpin',m==='pin');B.classList.toggle('hdhide',m==='hide');if(m!=='auto')B.classList.remove('hddrop');
 const p=$('#hdpin');if(p){p.setAttribute('aria-pressed',String(m==='pin'));p.title=m==='pin'?'Soltar el menú: dejará de seguirte al bajar':'Fijar el menú: te seguirá al bajar por la página'}
 document.documentElement.style.scrollPaddingTop=(m==='pin'?170:70)+'px';hdSync()};
const hdDown=()=>{const B=document.body,t=hdTop(),mi=$('#hdmini');
 if(S.hdp==='hide'){const y=scrollY,mh=mi?mi.offsetHeight:0;S.hdp='auto';save();hdApply();if(y>4){window.scrollTo(0,y+t.offsetHeight-mh);B.classList.add('hddrop')}}
 else B.classList.add('hddrop');
 hdSync();const l=$('.logo',t);if(l)l.focus({preventScroll:true})};
const hdUp=()=>{const B=document.body;if(B.classList.contains('hddrop')){B.classList.remove('hddrop');hdSync();const d=$('#hdmdown');if(d&&$('#hdmini').classList.contains('on'))d.focus({preventScroll:true});return}
 const y=scrollY,th=hdTop().offsetHeight;S.hdp='hide';save();hdApply();const mh=$('#hdmini').offsetHeight;if(y>th)window.scrollTo(0,Math.max(0,y-th+mh));
 const d=$('#hdmdown');if(d)d.focus({preventScroll:true});toast('Menú escondido. Bájalo cuando quieras con «▾ Menú».')};
window.addEventListener('scroll',hdSync,{passive:true});
window.addEventListener('resize',hdSync,{passive:true});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&document.body.classList.contains('hddrop')&&!document.body.classList.contains('srop')){document.body.classList.remove('hddrop');hdSync()}});

/* Contacto */
const CONTACTO=SUGMAIL||'';
const ctText=()=>{const g=id=>{const e=$('#'+id);return e?e.value.trim():''};return 'Mensaje para ELEnautas'+(g('ctmot')?' ('+g('ctmot')+')':'')+'\n\nNombre: '+(g('ctnom')||'—')+'\nCorreo para responder: '+(g('ctcor')||'—')+'\nPerfil: '+g('ctper')+'\n\n'+g('ctmsg')};
const ctOk=()=>{const m=($('#ctmsg')||{}).value||'',o=$('#ctst');if(m.trim().length<10){if(o){o.className='fb bad';o.textContent='Escribe un poco más: al menos 10 caracteres.'}refo('#ctmsg');return false}return true};
const renderContacto=()=>{const b=$('#ctmailb'),n=$('#ctnote');if(b)b.hidden=!CONTACTO;if(n)n.innerHTML=CONTACTO?'Escríbenos a <a href="mailto:'+esc(CONTACTO)+'">'+esc(CONTACTO)+'</a> o usa el formulario: se abrirá tu programa de correo con el mensaje ya escrito.':'Escribe tu mensaje y cópialo con el botón: así lo tendrás listo para enviarlo al equipo de ELEnautas por el canal que prefieras.'};

/* Despacho de acciones y ciclo de vista */
const v14act=(a,b)=>{
 if(a==='hdup'){hdUp();return true}
 if(a==='hddown'){hdDown();return true}
 if(a==='hdpin'){S.hdp=S.hdp==='pin'?'auto':'pin';save();hdApply();toast(S.hdp==='pin'?'Menú fijado: te seguirá al bajar.':'Menú suelto: se queda arriba de la página.');return true}
 if(a==='ctmail'){if(!ctOk()||!CONTACTO)return true;const m=$('#ctmot').value;location.href='mailto:'+CONTACTO+'?subject='+encodeURIComponent('ELEnautas · '+m)+'&body='+encodeURIComponent(ctText());return true}
 if(a==='ctcopy'){if(!ctOk())return true;const t=ctText(),o=$('#ctst');const done=()=>{o.className='fb good';o.textContent='Mensaje copiado. Pégalo en tu correo o en tu mensajería.'};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,()=>{o.className='fb';o.innerHTML='Copia este texto:<br><textarea class="ditx" rows="6" readonly>'+esc(t)+'</textarea>'});else{o.className='fb';o.innerHTML='Copia este texto:<br><textarea class="ditx" rows="6" readonly>'+esc(t)+'</textarea>'}return true}
 return v14gal(a,b)||v14acts(a,b)||v14fg(a,b)||v14acg(a,b)||v14pn(a,b)||v14pue(a,b)};
const v14leave=()=>{document.body.classList.remove('hddrop');try{if(ORA.on){ORA.on=false;if(DICT)DICT.stop().catch(()=>{});else if(PREC2)PREC2.stop()}}catch(e){}};
const v14view=v=>{
 if(v==='arte')renderGal();
 if(v==='actividades')renderActiv();
 if(v==='fichas')renderFg14();
 if(v==='academico')renderAcad();
 if(v==='prueba')renderPrueba();
 if(v==='puentes')renderPuentes();
 if(v==='contacto')renderContacto()};
hdApply();
/* Interfaz traducida para los nuevos rótulos */
[['Actividades','Activities','Задания','الأنشطة','活动','Activités','Aktivitäten','Ćwiczenia','Feladatok','Aktivity','गतिविधियाँ','アクティビティ','Attività'],
 ['Aula','Classroom','Класс','الصف','课堂','Classe','Unterricht','Klasa','Osztályterem','Třída','कक्षा','教室','Aula'],
 ['Secciones','Sections','Разделы','الأقسام','栏目','Rubriques','Bereiche','Działy','Rovatok','Sekce','अनुभाग','セクション','Sezioni'],
 ['Menú','Menu','Меню','القائمة','菜单','Menu','Menü','Menu','Menü','Menu','मेनू','メニュー','Menu'],
 ['Subir el menú','Hide the menu','Скрыть меню','إخفاء القائمة','收起菜单','Masquer le menu','Menü einklappen','Ukryj menu','Menü elrejtése','Skrýt menu','मेनू छिपाएँ','メニューを隠す','Nascondi il menu'],
 ['Fijar','Pin','Закрепить','تثبيت','固定','Épingler','Anheften','Przypnij','Rögzítés','Připnout','पिन करें','固定','Fissa'],
 ['Actividades por destreza','Activities by skill','Задания по навыкам','الأنشطة حسب المهارة','按技能分类的活动','Activités par compétence','Aktivitäten nach Fertigkeit','Ćwiczenia według sprawności','Feladatok készségek szerint','Aktivity podle dovedností','कौशल के अनुसार गतिविधियाँ','技能別アクティビティ','Attività per abilità'],
 ['Fichas de gramática','Grammar worksheets','Грамматические карточки','بطاقات القواعد','语法练习卡','Fiches de grammaire','Grammatikblätter','Karty gramatyczne','Nyelvtani lapok','Gramatické listy','व्याकरण कार्यपत्रक','文法ワークシート','Schede di grammatica'],
 ['Español académico','Academic Spanish','Академический испанский','الإسبانية الأكاديمية','学术西班牙语','Espagnol académique','Akademisches Spanisch','Hiszpański akademicki','Akadémiai spanyol','Akademická španělština','शैक्षणिक स्पेनिश','アカデミック・スペイン語','Spagnolo accademico'],
 ['Español profesional (EFE)','Professional Spanish','Профессиональный испанский','الإسبانية المهنية','职业西班牙语','Espagnol professionnel','Berufsspanisch','Hiszpański zawodowy','Szakmai spanyol','Profesní španělština','व्यावसायिक स्पेनिश','ビジネス・スペイン語','Spagnolo professionale'],
 ['Prueba de nivel','Placement test','Тест на уровень','اختبار تحديد المستوى','分级测试','Test de niveau','Einstufungstest','Test poziomujący','Szintfelmérő','Rozřazovací test','स्तर परीक्षा','レベルテスト','Test di livello'],
 ['Puentes culturales','Cultural bridges','Культурные мосты','جسور ثقافية','文化桥梁','Ponts culturels','Kulturelle Brücken','Mosty kulturowe','Kulturális hidak','Kulturní mosty','सांस्कृतिक सेतु','文化の架け橋','Ponti culturali'],
 ['Contacto','Contact','Контакты','اتصل بنا','联系我们','Contact','Kontakt','Kontakt','Kapcsolat','Kontakt','संपर्क','お問い合わせ','Contatti']
].forEach(r=>{if(!I18M.has(r[0])){I18.push(r);I18M.set(r[0],r)}});
