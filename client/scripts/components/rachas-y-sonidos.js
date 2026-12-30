/* ELEnautas · Rachas de juego, sonidos e insignias nuevas */
/* ---------- Rachas de juego y sonidos de acierto ---------- */
const jgBeep=ok=>{try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=jgBeep.c||(jgBeep.c=new A()),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=ok?880:220;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.18,c.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+(ok?.25:.4));o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.45);if(ok){const o2=c.createOscillator(),g2=c.createGain();o2.frequency.value=1320;g2.gain.setValueAtTime(.0001,c.currentTime+.12);g2.gain.exponentialRampToValueAtTime(.14,c.currentTime+.14);g2.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.4);o2.connect(g2);g2.connect(c.destination);o2.start(c.currentTime+.12);o2.stop(c.currentTime+.45)}}catch(e){}};
const jg21Combo=win=>{if(!win)return;S.jg21w=(S.jg21w||0)+1;const d=today();S.jg21d=S.jg21d||{};S.jg21d[d]=(S.jg21d[d]||0)+1;save();if(S.jg21d[d]===5)setTimeout(()=>{addPts(5,'¡Cinco victorias hoy! +5 puntos de bonificación')},600)};
BAD.push(
 {t:'Crucigramista',d:'Resuelve cinco crucigramas.',ok:()=>Object.keys(S.cw21||{}).length>=5},
 {t:'Contra el reloj',d:'Consigue diez aciertos en una contrarreloj.',ok:()=>Object.values(S.cr21||{}).some(v=>v>=10)},
 {t:'Maestría en juegos',d:'Gana diez partidas en los juegos de ELEnautas.',ok:()=>(S.jg21w||0)>=10},
 {t:'Oído de oro',d:'Completa cinco lecciones del curso en audio.',ok:()=>Object.values(S.ac21||{}).filter(x=>x&&x.done).length>=5},
 {t:'Ahorcado invicto',d:'Gana cinco partidas de ahorcado.',ok:()=>((S.jg21||{}).ahorcado||0)>=5},
 {t:'¿Quién es quién?',d:'Acierta tres personajes en «Adivina quién».',ok:()=>((S.jg21||{}).quien||0)>=3});
