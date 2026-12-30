/* ELEnautas · Navegación de los apartados de Música */
/* v15 · navegación de los nuevos apartados de Música */
HUB.mus.v.push(['flamenco','Flamenco'],['ritmos','Ritmos de América']);
HSEQ.splice(0,HSEQ.length,...[].concat(...HORD.filter(k=>HUB[k]).map(k=>HUB[k].v.map(x=>({v:x[0],n:x[1],k})))));
Object.assign(HREL,{flamenco:['ritmos','folcloricas','musica','puentes'],ritmos:['flamenco','musica','paises','puentes']});
HDES.mus='Canciones por niveles, artistas, copla, flamenco y ritmos de América.';
[['Flamenco','Flamenco','Фламенко','الفلامنكو','弗拉门戈','Flamenco','Flamenco','Flamenco','Flamenco','Flamenco','फ्लामेंको','フラメンコ','Flamenco'],
 ['Ritmos de América','Rhythms of the Americas','Ритмы Америки','إيقاعات أمريكا','美洲节奏','Rythmes des Amériques','Rhythmen Amerikas','Rytmy Ameryki','Amerika ritmusai','Rytmy Ameriky','अमेरिका की लय','アメリカのリズム','Ritmi delle Americhe']
].forEach(r=>{if(!I18M.has(r[0])){I18.push(r);I18M.set(r[0],r)}});
const v15act=(a,b)=>v15fl(a,b)||v15rt(a,b);
const v15leave=()=>{try{raStop(true);FLG=null;RTG=null}catch(e){}};
const v15view=v=>{if(v==='flamenco')renderFlamenco();if(v==='ritmos')renderRitmos()};
