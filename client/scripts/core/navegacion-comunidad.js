/* ELEnautas · Navegación de Comunidad */
/* v16 · navegación: Comunidad (asistente, tablón, ofertas) */
HUB.com={n:'Comunidad',v:[['asistente','Asistente Eñe'],['tablon','Tablón de profesores y alumnos'],['ofertas','Ofertas de trabajo']]};
HORD.splice(HORD.indexOf('mi'),0,'com');HICO.com='🤝';HCOL.com='#5b3cc4';HDES.com='Eñe, el asistente que prepara fichas y actividades; el tablón de profesores y las ofertas de trabajo de ELE.';
HSEQ.splice(0,HSEQ.length,...[].concat(...HORD.filter(k=>HUB[k]).map(k=>HUB[k].v.map(x=>({v:x[0],n:x[1],k})))));
Object.assign(HREL,{asistente:['gramatica','materiales','tareas','actividades'],tablon:['ofertas','profes','contacto'],ofertas:['tablon','lectores','auxiliares','profes']});
[['Comunidad','Community','Сообщество','المجتمع','社区','Communauté','Gemeinschaft','Społeczność','Közösség','Komunita','समुदाय','コミュニティ','Comunità'],
 ['Asistente Eñe','Eñe assistant','Ассистент Eñe','المساعد Eñe','Eñe 助手','Assistant Eñe','Assistent Eñe','Asystent Eñe','Eñe asszisztens','Asistent Eñe','Eñe सहायक','アシスタント Eñe','Assistente Eñe'],
 ['Tablón de profesores y alumnos','Teachers’ board','Доска преподавателей','لوحة المعلمين','教师公告板','Tableau des enseignants','Pinnwand für Lehrkräfte','Tablica nauczycieli','Tanári hirdetőtábla','Nástěnka učitelů','शिक्षक सूचना-पट्ट','教師掲示板','Bacheca degli insegnanti'],
 ['Ofertas de trabajo','Job offers','Вакансии','عروض العمل','招聘信息','Offres d’emploi','Stellenangebote','Oferty pracy','Állásajánlatok','Pracovní nabídky','नौकरी के अवसर','求人情報','Offerte di lavoro']
].forEach(r=>{if(!I18M.has(r[0])){I18.push(r);I18M.set(r[0],r)}});
const v16act=(a,b)=>v16x30(a,b)||v16ia(a,b)||v16tb(a,b)||v16of(a,b);
const v16leave=()=>{};
const v16view=v=>{if(v==='asistente')renderAsistente();if(v==='tablon')tbInit().then(tbRender);if(v==='ofertas')ofInit()};
x30Watch();
