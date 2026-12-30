/* ELEnautas · Cómics en español: índice con filtros, página de cada obra y de cada tema, Taller de viñetas e impresión */
/* ===== v30 · Cómics en español =====
   Derechos: no se reproduce ninguna viñeta, imagen ni texto de las obras. Todas las ilustraciones son SVG originales
   dibujados aquí con formas sencillas y protagonizados por el elenco de ELEnautas (CHR), sin imitar el estilo
   ni los personajes de los cómics reales. Los datos están en data/comics/comics.js (COM y COMT). */
const CM30M=Object.fromEntries(COM.map(w=>[w.id,w]));
const CM30TM=Object.fromEntries(COMT.map(t=>[t.id,t]));
const CM30LV=['A1','A2','B1','B2','C1','C2'];
const CM30ED={infantil:['Infantil','🧸'],juvenil:['Juvenil','🎒'],adulto:['Adultos','📚']};
const CM30BL=[['clasicos_espana','Clásicos del tebeo español','📰'],['novela_grafica_espana','Novela gráfica española','📖'],['latinoamerica','Historieta latinoamericana','🌎']];
const CM30K='#151a33';
const CM30PAL={clasicos_espana:['#ffd200','#e4002b','#1f3fae','#ff7a00'],novela_grafica_espana:['#7b5fd1','#00a3a3','#ff7a00','#c2185b'],latinoamerica:['#14b86a','#ff3d8b','#0083b0','#e8a317']};
const CM30HOST={'España':'jorge','España y Reino Unido':'candela','Argentina':'giusi','Chile':'eduardo','México':'candela','Perú':'svieta','Cuba':'odair','Colombia y Ecuador':'patri'};
const CM30TH={'tema-tebeo':'jorge','tema-escuela-bruguera':'jorge','tema-onomatopeyas':'svieta','tema-bocadillos-vinetas':'patri','tema-festivales':'candela'};
const cm30Host=w=>w.bloque==='novela_grafica_espana'?'candela':(CM30HOST[w.pais]||'jorge');
const cm30Lv=lv=>(typeof GL!=='undefined'&&GL[lv])?GL[lv]:{n:lv,c:'#34385a'};
const cm30Paises=w=>String(w.pais).split(/ y | \/ /).map(s=>s.trim()).filter(p=>p&&p!=='Reino Unido');
const cm30Done=id=>{const L=(CM30M[id]||CM30TM[id]||{ex:[]}).ex,d=(typeof x30Done==='function'?x30Done('cm-'+id):[]).filter(i=>i<L.length).length;return [d,L.length]};
const cm30Has=id=>id==='taller'||!!CM30M[id]||!!CM30TM[id];

/* ---------- dibujo: utilidades ---------- */
const cm30Wrap=(s,n)=>{const W=String(s).split(/\s+/),L=[];let cur='';W.forEach(w=>{if((cur+' '+w).trim().length>n&&cur){L.push(cur);cur=w}else cur=(cur+' '+w).trim()});if(cur)L.push(cur);return L};
const cm30Burst=(cx,cy,r1,r2,n,fill,rot)=>{const p=[];for(let i=0;i<n*2;i++){const a=(Math.PI*i/n)+(rot||0),r=i%2?r2:r1;p.push((cx+Math.cos(a)*r).toFixed(1)+','+(cy+Math.sin(a)*r).toFixed(1))}return '<polygon points="'+p.join(' ')+'" fill="'+fill+'" stroke="'+CM30K+'" stroke-width="3" stroke-linejoin="round"/>'};
const cm30Dots=(id,col,op)=>'<pattern id="'+id+'" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2" fill="'+(col||'#fff')+'" opacity="'+(op||.35)+'"/></pattern>';
/* personaje del elenco (CHR, dibujos originales de ELEnautas) colocado y escalado dentro de un SVG */
const cm30Ch=(k,e,x,y,s)=>{let g='';try{g=CHR[k]?CHR[k].g(e||'feliz'):''}catch(er){g=''}
 if(!g){const c=(typeof CHR!=='undefined'&&CHR[k]&&CHR[k].c)||'#7b5fd1';g='<path d="M30 240q6-60 70-64q64 4 70 64z" fill="'+c+'" stroke="'+CM30K+'" stroke-width="3.5"/><circle cx="100" cy="112" r="56" fill="#f1c7a3" stroke="'+CM30K+'" stroke-width="3.5"/><circle cx="82" cy="110" r="6" fill="'+CM30K+'"/><circle cx="118" cy="110" r="6" fill="'+CM30K+'"/><path d="M84 138q16 12 32 0" fill="none" stroke="'+CM30K+'" stroke-width="3.5" stroke-linecap="round"/>'}
 return '<g transform="translate('+x+' '+y+') scale('+s+')">'+g+'</g>'};
/* motivos de portada: formas sencillas, centradas en 0,0 */
const CM30MO={
 revista:c=>'<rect x="-30" y="-38" width="60" height="76" rx="3" fill="#fff" stroke="'+CM30K+'" stroke-width="4"/><rect x="-24" y="-32" width="48" height="16" fill="'+c+'" stroke="'+CM30K+'" stroke-width="2.5"/><rect x="-24" y="-10" width="22" height="20" fill="#ffd200" stroke="'+CM30K+'" stroke-width="2"/><rect x="2" y="-10" width="22" height="20" fill="#7fd3ff" stroke="'+CM30K+'" stroke-width="2"/><rect x="-24" y="14" width="48" height="18" fill="#ffb3c7" stroke="'+CM30K+'" stroke-width="2"/>',
 comida:c=>'<ellipse cx="-8" cy="-6" rx="26" ry="21" fill="#c8742a" stroke="'+CM30K+'" stroke-width="4"/><path d="M-22 -14q8-8 18-6" fill="none" stroke="#f3c27a" stroke-width="4" stroke-linecap="round"/><path d="M10 10l20 20" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M10 10l20 20" stroke="'+CM30K+'" stroke-width="13" stroke-linecap="round" opacity=".18"/><circle cx="33" cy="26" r="7" fill="#fff" stroke="'+CM30K+'" stroke-width="3"/><circle cx="27" cy="33" r="7" fill="#fff" stroke="'+CM30K+'" stroke-width="3"/>',
 colegio:c=>'<rect x="-40" y="-30" width="80" height="54" rx="4" fill="#1f6b4a" stroke="#8a5a2b" stroke-width="6"/><text x="0" y="2" text-anchor="middle" font-family="Comic Sans MS,Comic Neue,cursive" font-size="20" fill="#fff">a + b</text><path d="M-30 14h22" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="14" y="22" width="16" height="5" fill="#fff" stroke="'+CM30K+'" stroke-width="1.5"/>',
 paraguas:c=>'<path d="M-40 0A40 40 0 0 1 40 0q-10-8-20 0q-10-8-20 0q-10-8-20 0q-10-8-20 0z" fill="'+CM30K+'" stroke="'+CM30K+'" stroke-width="3" stroke-linejoin="round"/><path d="M0 -40v-6" stroke="'+CM30K+'" stroke-width="4"/><path d="M0 0v30a8 8 0 0 1-16 0" fill="none" stroke="'+CM30K+'" stroke-width="5" stroke-linecap="round"/>',
 corazon:c=>'<path d="M0 32C-46 2-36-34-12-34C-4-34 0-28 0-22C0-28 4-34 12-34C36-34 46 2 0 32Z" fill="#e4002b" stroke="'+CM30K+'" stroke-width="4" stroke-linejoin="round"/><path d="M-20 -18q-8 6-6 16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>',
 lupa:c=>'<path d="M14 14l22 22" stroke="#8a5a2b" stroke-width="11" stroke-linecap="round"/><circle cx="-6" cy="-6" r="26" fill="#dff4ff" stroke="'+CM30K+'" stroke-width="6"/><path d="M-20 -14q6-12 18-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
 edificio:c=>{let s='<rect x="-32" y="-42" width="64" height="84" fill="#f4e1c1" stroke="'+CM30K+'" stroke-width="4"/><path d="M-36 -42h72" stroke="'+CM30K+'" stroke-width="5"/>';[-24,-4,16].forEach((y,i)=>{s+='<path d="M-32 '+(y+16)+'h64" stroke="'+CM30K+'" stroke-width="2"/>';[-24,-2,16].forEach((x,j)=>{s+='<rect x="'+x+'" y="'+(y-12)+'" width="10" height="12" fill="'+((i+j)%2?'#ffd200':'#7fd3ff')+'" stroke="'+CM30K+'" stroke-width="1.8"/>'})});return s+'<rect x="-6" y="26" width="12" height="16" fill="#8a5a2b" stroke="'+CM30K+'" stroke-width="2"/>'},
 periodico:c=>'<g transform="rotate(-8)"><rect x="-38" y="-28" width="76" height="56" fill="#fff" stroke="'+CM30K+'" stroke-width="4"/><rect x="-32" y="-22" width="64" height="12" fill="'+c+'"/><path d="M-32 -2h30M-32 6h30M-32 14h30M-32 22h22" stroke="#8a86a0" stroke-width="3"/><rect x="4" y="-4" width="28" height="26" fill="#ffd200" stroke="'+CM30K+'" stroke-width="2"/></g>',
 gafas:c=>'<circle cx="-20" cy="0" r="16" fill="#dff4ff" stroke="'+CM30K+'" stroke-width="5"/><circle cx="20" cy="0" r="16" fill="#dff4ff" stroke="'+CM30K+'" stroke-width="5"/><path d="M-4 -2q4-5 8 0M-36 -2l-10-6M36 -2l10-6" fill="none" stroke="'+CM30K+'" stroke-width="5" stroke-linecap="round"/><text x="0" y="40" text-anchor="middle" font-family="Arial" font-weight="900" font-size="18" fill="'+CM30K+'">?</text>',
 herramienta:c=>'<g transform="rotate(-35)"><rect x="-5" y="-6" width="10" height="50" rx="4" fill="#8a5a2b" stroke="'+CM30K+'" stroke-width="3"/><rect x="-24" y="-24" width="48" height="18" rx="3" fill="#b8c2d6" stroke="'+CM30K+'" stroke-width="3.5"/></g><path d="M18 26q10 6 20 0" fill="none" stroke="#7fd3ff" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="38" r="3" fill="#7fd3ff"/>',
 capa:c=>'<path d="M-16 -34h32l26 70h-84z" fill="#e4002b" stroke="'+CM30K+'" stroke-width="4" stroke-linejoin="round"/><path d="M-16 -34q16 10 32 0" fill="#ffd200" stroke="'+CM30K+'" stroke-width="3"/><circle cx="0" cy="-2" r="10" fill="#ffd200" stroke="'+CM30K+'" stroke-width="3"/><text x="0" y="3" text-anchor="middle" font-family="Arial" font-weight="900" font-size="12" fill="#e4002b">S</text>',
 espada:c=>'<g transform="rotate(35)"><path d="M-5 -44h10v62h-10z" fill="#e8eef8" stroke="'+CM30K+'" stroke-width="3"/><path d="M-5 -44l5-8l5 8" fill="#e8eef8" stroke="'+CM30K+'" stroke-width="3"/><rect x="-18" y="18" width="36" height="7" rx="3" fill="#ffd200" stroke="'+CM30K+'" stroke-width="3"/><rect x="-4" y="25" width="8" height="16" fill="#8a5a2b" stroke="'+CM30K+'" stroke-width="2.5"/></g>',
 casco:c=>'<path d="M-34 16a34 34 0 0 1 68 0z" fill="#b8c2d6" stroke="'+CM30K+'" stroke-width="4"/><path d="M-6 -18q6-26 30-24q-16 8-18 24" fill="#e4002b" stroke="'+CM30K+'" stroke-width="3"/><rect x="-38" y="14" width="76" height="9" rx="4" fill="#8a96ad" stroke="'+CM30K+'" stroke-width="3"/>',
 avion:c=>'<ellipse cx="0" cy="0" rx="40" ry="10" fill="#e8eef8" stroke="'+CM30K+'" stroke-width="3.5"/><path d="M-6 -2l-14-30h10l22 30zM-6 4l-12 22h9l18-22zM-34 -2l-8-16h7l10 14" fill="'+c+'" stroke="'+CM30K+'" stroke-width="3" stroke-linejoin="round"/><circle cx="22" cy="-2" r="3" fill="#7fd3ff" stroke="'+CM30K+'" stroke-width="1.5"/><circle cx="12" cy="-2" r="3" fill="#7fd3ff" stroke="'+CM30K+'" stroke-width="1.5"/>',
 ventana:c=>'<rect x="-34" y="-38" width="68" height="76" fill="#bfe3ff" stroke="'+CM30K+'" stroke-width="4"/><path d="M0 -38v76M-34 0h68" stroke="'+CM30K+'" stroke-width="4"/><path d="M-34 -38q14 34 0 76M34 -38q-14 34 0 76" fill="#e8a317" stroke="'+CM30K+'" stroke-width="2.5" opacity=".9"/>',
 reloj:c=>'<circle r="36" fill="#fff" stroke="'+CM30K+'" stroke-width="5"/><path d="M0 -26v4M26 0h-4M0 26v-4M-26 0h4" stroke="'+CM30K+'" stroke-width="3"/><path d="M0 0v-20M0 0l14 8" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/><circle r="4" fill="'+CM30K+'"/>',
 casa:c=>'<path d="M-38 -4L0 -38L38 -4" fill="#e4002b" stroke="'+CM30K+'" stroke-width="4" stroke-linejoin="round"/><rect x="-30" y="-6" width="60" height="42" fill="#fff3c4" stroke="'+CM30K+'" stroke-width="4"/><rect x="-8" y="12" width="16" height="24" fill="#8a5a2b" stroke="'+CM30K+'" stroke-width="2.5"/><rect x="-24" y="2" width="12" height="12" fill="#7fd3ff" stroke="'+CM30K+'" stroke-width="2"/><rect x="12" y="2" width="12" height="12" fill="#7fd3ff" stroke="'+CM30K+'" stroke-width="2"/>',
 pajaro:c=>'<path d="M-30 6q20-26 50-8l14-6l-6 12q-20 22-58 2z" fill="'+c+'" stroke="'+CM30K+'" stroke-width="3.5" stroke-linejoin="round"/><path d="M-6 0q-8-30 20-38q-2 22-20 38z" fill="#fff" stroke="'+CM30K+'" stroke-width="3" stroke-linejoin="round"/><circle cx="22" cy="-4" r="2.5" fill="'+CM30K+'"/>',
 sol:c=>{let s='';for(let i=0;i<12;i++){const a=i*Math.PI/6;s+='<path d="M'+(Math.cos(a)*28).toFixed(1)+' '+(Math.sin(a)*28).toFixed(1)+'L'+(Math.cos(a)*42).toFixed(1)+' '+(Math.sin(a)*42).toFixed(1)+'" stroke="#ff7a00" stroke-width="5" stroke-linecap="round"/>'}return s+'<circle r="24" fill="#ffd200" stroke="'+CM30K+'" stroke-width="4"/><path d="M-9 4q9 8 18 0" fill="none" stroke="'+CM30K+'" stroke-width="3" stroke-linecap="round"/><circle cx="-8" cy="-6" r="3" fill="'+CM30K+'"/><circle cx="8" cy="-6" r="3" fill="'+CM30K+'"/>'},
 ojo:c=>'<path d="M-42 0q42-40 84 0q-42 40-84 0z" fill="#fff" stroke="'+CM30K+'" stroke-width="4"/><circle r="16" fill="'+c+'" stroke="'+CM30K+'" stroke-width="3"/><circle r="7" fill="'+CM30K+'"/><circle cx="-5" cy="-5" r="3" fill="#fff"/><path d="M-30 30q10-4 14 6M20 34q6-8 14-4" fill="none" stroke="'+CM30K+'" stroke-width="3" stroke-linecap="round"/>',
 marco:c=>'<rect x="-38" y="-30" width="76" height="60" fill="#e8a317" stroke="'+CM30K+'" stroke-width="4"/><rect x="-28" y="-20" width="56" height="40" fill="#5b3a1e" stroke="'+CM30K+'" stroke-width="2.5"/><circle cx="-8" cy="-2" r="7" fill="#f1c7a3"/><path d="M-16 20q8-14 16 0z" fill="#ffd9e6"/><circle cx="12" cy="-6" r="5" fill="#f1c7a3"/><path d="M6 20q6-12 12 0z" fill="#2a2a2a"/>',
 taza:c=>'<path d="M-30 -14h50v24a20 20 0 0 1-20 20h-10a20 20 0 0 1-20-20z" fill="#fff" stroke="'+CM30K+'" stroke-width="4"/><path d="M20 -6q16 0 16 12t-16 12" fill="none" stroke="'+CM30K+'" stroke-width="4"/><path d="M-30 -2h50" stroke="'+c+'" stroke-width="5"/><path d="M-16 -22q-6-8 0-16M-4 -22q-6-8 0-16M8 -22q-6-8 0-16" fill="none" stroke="#8a86a0" stroke-width="3" stroke-linecap="round"/>',
 cruz:c=>'<circle r="38" fill="#fff" stroke="'+CM30K+'" stroke-width="4"/><path d="M-10 -26h20v16h16v20h-16v16h-20v-16h-16v-20h16z" fill="#e4002b" stroke="'+CM30K+'" stroke-width="3" stroke-linejoin="round"/>',
 estrella:c=>{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?17:40;p.push((Math.cos(a)*r).toFixed(1)+','+(Math.sin(a)*r).toFixed(1))}return '<polygon points="'+p.join(' ')+'" fill="#fff" stroke="'+CM30K+'" stroke-width="4" stroke-linejoin="round"/>'},
 hilo:c=>'<path d="M-30 30L26 -30" stroke="#b8c2d6" stroke-width="5" stroke-linecap="round"/><ellipse cx="22" cy="-26" rx="2" ry="5" transform="rotate(43 22 -26)" fill="#fff" stroke="'+CM30K+'" stroke-width="1.5"/><path d="M22 -26q30 20-6 40t-40-4q-20-16 8-26" fill="none" stroke="'+c+'" stroke-width="4" stroke-linecap="round"/><path d="M-30 30l-4 4" stroke="'+CM30K+'" stroke-width="3"/>',
 bocadillo:c=>'<path d="M-40 -28h80a10 10 0 0 1 10 10v30a10 10 0 0 1-10 10h-50l-20 18l4-18h-14a10 10 0 0 1-10-10v-30a10 10 0 0 1 10-10z" fill="#fff" stroke="'+CM30K+'" stroke-width="4" stroke-linejoin="round"/><circle cx="-16" cy="-3" r="5" fill="'+c+'"/><circle cx="0" cy="-3" r="5" fill="'+c+'"/><circle cx="16" cy="-3" r="5" fill="'+c+'"/>',
 montana:c=>'<path d="M-46 32L-14 -26L6 6L20 -14L46 32z" fill="#8a96ad" stroke="'+CM30K+'" stroke-width="4" stroke-linejoin="round"/><path d="M-24 -8L-14 -26L-4 -8l-5 -4l-5 6l-5-6z" fill="#fff" stroke="'+CM30K+'" stroke-width="2" stroke-linejoin="round"/><path d="M14 -6L20 -14L26 -6l-3 2l-3-3l-3 3z" fill="#fff" stroke="'+CM30K+'" stroke-width="2"/>',
 nieve:c=>{let s='';[[-22,-18,16],[18,-24,12],[0,10,20],[-30,22,10],[28,18,12]].forEach(f=>{const [x,y,r]=f;for(let i=0;i<3;i++){const a=i*Math.PI/3;s+='<path d="M'+(x-Math.cos(a)*r).toFixed(1)+' '+(y-Math.sin(a)*r).toFixed(1)+'L'+(x+Math.cos(a)*r).toFixed(1)+' '+(y+Math.sin(a)*r).toFixed(1)+'" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'}s+='<circle cx="'+x+'" cy="'+y+'" r="3" fill="#7fd3ff"/>'});return '<circle r="44" fill="#1b2a5c" stroke="'+CM30K+'" stroke-width="4"/>'+s},
 mundo:c=>'<circle r="38" fill="#7fd3ff" stroke="'+CM30K+'" stroke-width="4"/><path d="M-20 -24q14 4 10 16q-10 6-4 16q8 6 0 18M10 -30q-4 14 12 16q12 4 10 20q-6 10 0 16" fill="#14b86a" stroke="'+CM30K+'" stroke-width="2.5"/><ellipse rx="38" ry="12" fill="none" stroke="'+CM30K+'" stroke-width="1.5" opacity=".5"/><ellipse rx="14" ry="38" fill="none" stroke="'+CM30K+'" stroke-width="1.5" opacity=".5"/>',
 mate:c=>'<path d="M-22 -8q-6 44 22 44q28 0 22-44z" fill="#8a5a2b" stroke="'+CM30K+'" stroke-width="4"/><ellipse cx="0" cy="-8" rx="22" ry="7" fill="#5f8f2f" stroke="'+CM30K+'" stroke-width="3"/><path d="M6 -10L22 -44" stroke="#b8c2d6" stroke-width="5" stroke-linecap="round"/><path d="M-20 10q20 8 40 0" stroke="#ffd200" stroke-width="3" fill="none"/>',
 luna:c=>'<path d="M14 -36a38 38 0 1 0 0 72a30 30 0 1 1 0-72z" fill="#ffe680" stroke="'+CM30K+'" stroke-width="4"/><circle cx="30" cy="-20" r="3" fill="#fff"/><circle cx="36" cy="10" r="2" fill="#fff"/><circle cx="24" cy="30" r="2.5" fill="#fff"/>',
 tijeras:c=>'<circle cx="-14" cy="24" r="10" fill="none" stroke="'+c+'" stroke-width="6"/><circle cx="14" cy="24" r="10" fill="none" stroke="'+c+'" stroke-width="6"/><path d="M-8 16L18 -38M8 16L-18 -38" stroke="#b8c2d6" stroke-width="7" stroke-linecap="round"/><path d="M-8 16L18 -38M8 16L-18 -38" stroke="'+CM30K+'" stroke-width="2" stroke-linecap="round" opacity=".5"/><circle cx="0" cy="-2" r="3" fill="'+CM30K+'"/>',
 radio:c=>'<rect x="-38" y="-18" width="76" height="46" rx="8" fill="'+c+'" stroke="'+CM30K+'" stroke-width="4"/><circle cx="-16" cy="5" r="13" fill="#fff" stroke="'+CM30K+'" stroke-width="3"/><path d="M-24 5h16M-16 -3v16" stroke="'+CM30K+'" stroke-width="1.5"/><rect x="6" y="-8" width="24" height="10" rx="2" fill="#ffe680" stroke="'+CM30K+'" stroke-width="2"/><circle cx="12" cy="16" r="4" fill="#fff" stroke="'+CM30K+'" stroke-width="2"/><circle cx="24" cy="16" r="4" fill="#fff" stroke="'+CM30K+'" stroke-width="2"/><path d="M20 -18L34 -44" stroke="'+CM30K+'" stroke-width="3" stroke-linecap="round"/>',
 palmera:c=>'<path d="M-2 40q-6-34 6-62" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M4 -22q-26-16-42 4q22-8 42-4zM4 -22q26-16 42 4q-22-8-42-4zM4 -22q-10-26 10-30q-10 14-10 30zM4 -22q-30 0-30 24q12-20 30-24zM4 -22q30 0 30 24q-12-20-30-24z" fill="#14b86a" stroke="'+CM30K+'" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="-18" r="5" fill="#8a5a2b" stroke="'+CM30K+'" stroke-width="2"/>',
 raton:c=>'<ellipse cx="0" cy="10" rx="36" ry="24" fill="#c8742a" stroke="'+CM30K+'" stroke-width="4"/><path d="M-30 2q-6 18 8 26" fill="#fff" stroke="none" opacity=".75"/><circle cx="-24" cy="-10" r="9" fill="#e8a37a" stroke="'+CM30K+'" stroke-width="3"/><circle cx="-6" cy="-14" r="9" fill="#e8a37a" stroke="'+CM30K+'" stroke-width="3"/><circle cx="-26" cy="6" r="3" fill="'+CM30K+'"/><circle cx="-36" cy="12" r="3" fill="#e4002b"/>'};
const cm30Mo=(k,c)=>(CM30MO[k]||CM30MO.bocadillo)(c);
const CM30ONO=['¡ZAS!','¡PLAF!','¡ÑAM!','¡GLUPS!','¡PUM!','¡CRAC!','¡BUM!','¡TOC, TOC!'];

/* ---------- portada original (sin imitar ninguna obra) ---------- */
const cm30Cover=(w,big)=>{const P=CM30PAL[w.bloque]||CM30PAL.latinoamerica,h=hs(w.id),c1=P[h%P.length],c2=P[(h>>2)%P.length]===c1?P[(h%P.length+1)%P.length]:P[(h>>2)%P.length],id='cm30d'+(big?'b':'s')+(h%99991);
 const T=cm30Wrap(w.t,big?20:18).slice(0,2),fs=T.length>1||w.t.length>14?(big?21:19):(big?26:24),host=cm30Host(w);
 const others=['jorge','candela','giusi','patri','marcelo','eduardo','odair','svieta'].filter(k=>k!==host),mate=others[h%others.length];
 const nov=w.bloque==='novela_grafica_espana',sticker=nov?'':CM30ONO[h%CM30ONO.length];
 let s='<svg class="cm30cov" viewBox="0 0 360 240" role="img" aria-label="Ilustración original de ELEnautas para «'+esc(w.t)+'»'+(big?', con '+CHR[host].n+' y '+CHR[mate].n:'')+'. No reproduce la obra." preserveAspectRatio="xMidYMid meet"><defs>'+cm30Dots(id)+'</defs>';
 s+='<rect x="3" y="3" width="354" height="234" rx="10" fill="'+c1+'"/><rect x="3" y="3" width="354" height="234" rx="10" fill="url(#'+id+')"/>';
 s+=cm30Burst(big?262:250,big?92:88,big?84:78,big?60:56,14,c2,h%7/10);
 s+='<g transform="translate('+(big?262:250)+' '+(big?92:88)+') scale('+(big?1.15:1.05)+')">'+cm30Mo(w.mo,c1===P[0]?P[1]:P[0])+'</g>';
 if(big){s+=cm30Ch(mate,'feliz',96,30,.58)+cm30Ch(host,'habla',8,42,.6)}
 else{s+='<g transform="translate(24 22) rotate(-6)"><rect width="'+Math.min(200,(w.pais+' · '+w.anio).length*8.4+22)+'" height="24" rx="4" fill="#fff" stroke="'+CM30K+'" stroke-width="2.5"/><text x="10" y="17" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="800" fill="'+CM30K+'">'+esc(w.pais)+' · '+w.anio+'</text></g>'}
 if(sticker){const sx=big?308:74,sy=big?46:122;s+=cm30Burst(sx,sy,big?38:46,big?26:32,10,'#ffd200',0.2)+'<text x="'+sx+'" y="'+(sy+6)+'" text-anchor="middle" font-family="Impact,Arial Black,Arial,sans-serif" font-size="'+(big?(sticker.length>6?11:15):(sticker.length>6?14:19))+'" font-weight="900" fill="#e4002b" stroke="'+CM30K+'" stroke-width=".6" transform="rotate(-10 '+sx+' '+sy+')">'+esc(sticker)+'</text>'}
 else if(!big){s+='<g transform="translate(22 92) rotate(-4)"><rect width="128" height="26" rx="4" fill="'+CM30K+'"/><text x="64" y="18" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="800" letter-spacing="1" fill="#fff">NOVELA GRÁFICA</text></g>'}
 s+='<rect x="3" y="172" width="354" height="65" fill="#fff" stroke="'+CM30K+'" stroke-width="4"/>';
 const y0=T.length>1?199:212;T.forEach((l,i)=>{s+='<text x="180" y="'+(y0+i*(fs+3))+'" text-anchor="middle" font-family="Arial Black,Impact,Arial,sans-serif" font-size="'+fs+'" font-weight="900" fill="'+CM30K+'">'+esc(l)+'</text>'});
 if(big)s+='<text x="350" y="233" text-anchor="end" font-family="Arial,sans-serif" font-size="8" fill="#4b5172">Ilustración original de ELEnautas</text>';
 return s+'<rect x="3" y="3" width="354" height="234" rx="10" fill="none" stroke="'+CM30K+'" stroke-width="6"/></svg>'};

/* ---------- filtros e índice ---------- */
const cm30F=()=>{S.cm30f=S.cm30f||{};const f=S.cm30f;return {l:f.l||'Todos',e:f.e||'todas',p:f.p||'todos',a:!!f.a}};
const cm30Match=(w,f,skip)=>(skip==='l'||f.l==='Todos'||w.lv===f.l)&&(skip==='e'||f.e==='todas'||w.edad===f.e)&&(skip==='p'||f.p==='todos'||cm30Paises(w).includes(f.p))&&(skip==='a'||!f.a||w.autora);
const cm30Chips=(k,lab,items,cur,f)=>'<div class="cm30frow"><p class="mini"><b>'+lab+'</b></p><div class="lvchips cm30chips" role="group" aria-label="'+esc(lab)+'">'+items.map(([v,t,c])=>{const n=COM.filter(w=>cm30Match(w,Object.assign({},f,{[k]:v}),'')).length;return '<button type="button" data-act="cm30f" data-k="'+k+'" data-v="'+esc(v)+'" aria-pressed="'+(String(cur)===String(v))+'" style="--c:'+(c||'#34385a')+'"'+(n?'':' disabled')+'>'+t+' <span class="cm30n">'+n+'</span></button>'}).join('')+'</div></div>';
const cm30Card=w=>{const [d,n]=cm30Done(w.id),E=CM30ED[w.edad]||['',''];
 return '<a class="cm30c" href="#com-'+w.id+'" style="--c:'+cm30Lv(w.lv).c+'">'+cm30Cover(w,false)+'<span class="cm30cb"><span class="cm30tags"><span class="lvb">'+w.lv+'</span><span class="cm30tag">'+E[1]+' '+E[0]+'</span>'+(w.autora?'<span class="cm30tag cm30au">Autora</span>':'')+'</span><b>'+esc(w.t)+'</b><small>'+esc(w.autor)+'</small><span class="gi28pg cm30pg"><i style="width:'+Math.round(d/n*100)+'%"></i></span><span class="mini">'+(d?d+' de '+n+' ejercicios':n+' ejercicios')+(d>=n?' · ✓':'')+'</span></span></a>'};
const cm30Feat=()=>'<div class="cm30feats"><a class="cm30feat cm30ft" href="#com-taller"><span class="cm30fi" aria-hidden="true">✏️</span><b>Taller de viñetas</b><small>Seis tiras originales con los bocadillos vacíos. Escríbelos tú, compara con una propuesta e imprime la ficha.</small></a>'
 +COMT.map(t=>'<a class="cm30feat" href="#com-'+t.id+'" style="--c:'+cm30Lv(t.lv).c+'"><span class="cm30fi" aria-hidden="true">'+t.ic+'</span><b>'+esc(t.t)+'</b><small>Tema cultural · '+t.lv+' · '+t.ex.length+' ejercicios</small></a>').join('')+'</div>';
const cm30Index=()=>{const f=cm30F(),L=COM.filter(w=>cm30Match(w,f,'')),tot=COM.reduce((s,w)=>s+w.ex.length,0)+COMT.reduce((s,t)=>s+t.ex.length,0);
 const P=[...new Set([].concat(...COM.map(cm30Paises)))].sort((a,b)=>a==='España'?-1:b==='España'?1:a.localeCompare(b,'es'));
 let h='<article class="cm30">'+'<h1 tabindex="-1">Cómics en español</h1>'
  +'<p class="lead20">Del tebeo clásico de Bruguera a la novela gráfica actual y a la gran historieta latinoamericana. '+COM.length+' obras para todas las edades, con un resumen propio, las expresiones que conviene aprender, actividades para la clase y diez ejercicios cada una. Además, cinco temas culturales y un taller para escribir tus propios bocadillos, en total '+tot+' ejercicios interactivos con explicación.</p>'
  +ch20Say('candela','Me paso la vida leyendo, y los cómics también son literatura. Elige una obra por tu nivel o por tu edad, aprende sus expresiones y luego escribe tus bocadillos en el Taller de viñetas.')
  +'<p class="mini cm30cr">🖍️ Las ilustraciones de esta sección son originales de ELEnautas y las protagonizan nuestros personajes. No reproducimos viñetas ni textos de las obras. Para leerlas, búscalas en tu biblioteca, en tu librería o en la web de su editorial.</p>'
  +cm30Feat()
  +'<section class="card cm30fil" aria-label="Filtros">'
  +cm30Chips('l','Nivel recomendado',[['Todos','Todos']].concat(CM30LV.map(l=>[l,l,cm30Lv(l).c])),f.l,f)
  +cm30Chips('e','Público',[['todas','Todas las edades']].concat(Object.keys(CM30ED).map(k=>[k,CM30ED[k][1]+' '+CM30ED[k][0]])),f.e,f)
  +cm30Chips('p','País',[['todos','Todos']].concat(P.map(p=>[p,esc(p)])),f.p,f)
  +'<p class="row cm30aut"><button type="button" class="btn ghost" data-act="cm30f" data-k="a" data-v="1" aria-pressed="'+f.a+'">👩‍🎨 Solo obras de autoras ('+COM.filter(w=>w.autora&&cm30Match(w,f,'a')).length+')</button><span class="mini" aria-live="polite">'+L.length+(L.length===1?' obra':' obras')+' con estos filtros</span></p></section>';
 if(!L.length)h+='<p class="empty">No hay obras con estos filtros. Prueba con otro nivel, otro público o todos los países.</p>';
 CM30BL.forEach(([b,t,ic])=>{const G=L.filter(w=>w.bloque===b).sort((x,y)=>x.anio-y.anio);if(G.length)h+='<h2 class="h3 cm30bh">'+ic+' '+t+' <span class="cm30n">'+G.length+'</span></h2><div class="cm30grid">'+G.map(cm30Card).join('')+'</div>'});
 h+='<aside class="card cm30note"><h2 class="h4">Para el profesorado</h2><p>Cada ficha indica un nivel orientativo para trabajar con el resumen y las actividades, no el nivel necesario para leer la obra original. Algunas historietas antiguas contienen estereotipos racistas o machistas propios de su época; las hemos dejado fuera o las presentamos con su contexto para leerlas con espíritu crítico.</p></aside>';
 return h+'</article>'};

/* ---------- página de una obra ---------- */
const cm30Line=w=>{if(w.say)return esc(w.say);const k=cm30Host(w),t='«'+esc(w.t)+'»';
 if(w.bloque==='novela_grafica_espana')return 'Leo muchas novelas gráficas y '+t+' me parece imprescindible. Te cuento de qué trata y cómo trabajarla en clase.';
 return ({jorge:t+' es un clásico del tebeo español. Lee el resumen, aprende las expresiones y después escribe tus propios bocadillos.',
  giusi:'Che, ¿conocés '+t+'? En Argentina es un clásico. Vamos a leer el resumen y a practicar juntos. («Che» sirve para llamar la atención de alguien, y «conocés» es la forma de «vos».)',
  eduardo:'En Santiago he visto a abuelos y nietos leer historietas juntos. Te propongo leer con calma el resumen de '+t+' y después hacer los ejercicios.',
  candela:'Ahorita te presento '+t+(w.pais==='México'?', un clásico de México':'')+'. («Ahorita», en México, significa «ahora mismo».)',
  svieta:'Te presento '+t+'. Escucha el resumen y repite las expresiones en voz alta, porque así se aprenden mejor.',
  odair:'¡Ajá! '+t+' es un clásico del Caribe. Te cuento su historia y practicamos con ella.',
  patri:'¡Qué chévere! '+t+' es una de mis lecturas favoritas. Vamos a leerla juntos. («Chévere» significa «estupendo».)'})[k]||t};
const cm30Say=(t)=>'<button type="button" class="btn ghost cm30sp" data-act="tsay" data-t="'+esc(t)+'" aria-label="Escuchar">🔊</button>';
const cm30Lang=L=>'<ul class="cm30lang">'+L.map(l=>'<li><span class="cm30lw">'+cm30Say(l[0].replace(/^(el|la|los|las) /,''))+'<b>'+esc(l[0])+'</b></span><span><i>'+esc(l[1])+'.</i> '+esc(l[2]||'')+'</span></li>').join('')+'</ul>';
const cm30Acts=a=>'<ol class="cm30acts"><li><b>Antes de leer</b><span>'+esc(a.antes)+'</span></li><li><b>Durante la lectura</b><span>'+esc(a.durante)+'</span></li><li><b>Después de leer</b><span>'+esc(a.despues)+'</span></li></ol>';
const cm30Grid=(id,L)=>{const k='cm-'+id,o=CM30M[id]||CM30TM[id];X30C[k]=X30C[k]&&X30C[k].L===L?X30C[k]:{S:{t:o.t,lv:o.lv},L};const done=x30Done(k);
 return '<div class="x30 cm30x" data-k="'+k+'"><div class="x30g">'+L.map((e,j)=>x30Card(k,j,e,done.includes(j))).join('')+'</div></div>'};
const cm30Prog=(id)=>{const [d,n]=cm30Done(id);return '<p class="gi28prog cm30prog"><span class="gi28pg"><i style="width:'+Math.round(d/n*100)+'%"></i></span> <b class="cm30dn">'+d+'</b> de '+n+' ejercicios hechos</p>'};
const cm30Sec=(ic,t,body,cls)=>'<section class="card cm30s'+(cls?' '+cls:'')+'"><h2 class="h3">'+ic+' '+t+'</h2>'+body+'</section>';
const cm30Src=u=>{let d='';try{d=new URL(u).hostname.replace(/^www\./,'')}catch(e){d=u}return '<p class="cm30src">🔗 Fuente: <a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(d)+'<span class="sr"> (se abre en una pestaña nueva)</span></a></p>'};
const cm30Page=id=>{const w=CM30M[id];if(!w)return '';const i=COM.indexOf(w),pv=COM[i-1],nx=COM[i+1],E=CM30ED[w.edad]||['',''],lv=cm30Lv(w.lv),host=cm30Host(w);
 const facts=[['Autoría',w.autor],['País',w.pais],['Primera publicación',w.anio+' · '+w.revista],['Personajes',w.personajes.join(', ')],['Nivel recomendado',w.lv+' · '+lv.n],['Público',E[1]+' '+E[0]]];
 return '<article class="cm30p" style="--c:'+lv.c+'"><p class="crumbs"><a href="#comics">← Cómics en español</a> · '+esc((CM30BL.find(b=>b[0]===w.bloque)||['',''])[1])+'</p>'
  +'<header class="cm30hero"><div class="cm30hv">'+cm30Cover(w,true)+'</div><div class="cm30ht"><p class="kicker2">Cómics en español · '+esc(w.pais)+' · '+w.anio+'</p><h1 tabindex="-1">'+esc(w.t)+'</h1><p class="cm30by">'+esc(w.autor)+'</p><p class="cm30tags"><span class="lvb">'+w.lv+'</span><span class="cm30tag">'+E[1]+' '+E[0]+'</span>'+(w.autora?'<span class="cm30tag cm30au">Obra de autora</span>':'')+'</p>'+cm30Prog(id)+'<p class="row"><button type="button" class="btn ghost" data-act="cm30pr" data-w="'+w.id+'">🖨️ Ficha para imprimir</button><a class="btn ghost" href="#com-taller">✏️ Taller de viñetas</a></p></div></header>'
  +ch20Say(host,cm30Line(w))
  +(w.sens?'<aside class="cm30sens" role="note"><b>⚠️ Para el profesorado.</b> '+esc(w.sens)+'</aside>':'')
  +'<div class="cm30two">'+cm30Sec('🗂️','Ficha','<dl class="cm30facts">'+facts.map(f=>'<dt>'+f[0]+'</dt><dd>'+esc(f[1])+'</dd>').join('')+'</dl>'+cm30Src(w.fuente))
  +cm30Sec('📖','De qué trata','<p class="cm30sum">'+esc(w.resumen)+'</p><p class="row"><button type="button" class="btn ghost" data-act="tsay" data-t="'+esc(w.resumen)+'">🔊 Escuchar el resumen</button></p>')+'</div>'
  +'<div class="cm30two">'+cm30Sec('⭐','Por qué es importante','<p>'+esc(w.importancia)+'</p>')+cm30Sec('💡','¿Sabías que…?','<p>'+esc(w.curiosidad)+'</p>','cm30cur')+'</div>'
  +cm30Sec('🗣️','La lengua de la obra',cm30Lang(w.lengua),'cm30lb')
  +cm30Sec('🧑‍🏫','En clase',cm30Acts(w.actividades))
  +cm30Sec('🏋️','Diez ejercicios','<p class="mini">Comprensión, vocabulario, cultura, ordenar, completar, onomatopeyas, clasificar arrastrando, escribir los bocadillos y vídeo. Cada ejercicio lleva su explicación.</p>'+cm30Grid(w.id,w.ex))
  +'<p class="mini cm30cr">Ilustración original de ELEnautas. No reproduce la obra ni imita su estilo. Para leerla, búscala en tu biblioteca o librería.</p>'
  +'<div class="tmnav">'+(pv?'<a class="btn ghost" href="#com-'+pv.id+'">← '+esc(pv.t)+'</a>':'<span></span>')+'<a class="btn ghost" href="#comics">Todas las obras</a>'+(nx?'<a class="btn ghost" href="#com-'+nx.id+'">'+esc(nx.t)+' →</a>':'<span></span>')+'</div></article>'};

/* ---------- página de un tema cultural ---------- */
const CM30ONOT=[['guau','woof','perro'],['miau','meow','gato'],['quiquiriquí','cock-a-doodle-doo','gallo'],['pío, pío','tweet, tweet','pájaro'],['achís','atchoo','estornudo'],['ñam, ñam','yum, yum','comer con ganas'],['toc, toc','knock, knock','llamar a la puerta'],['¡ay!','ouch!','dolor'],['muac','mwah','beso']];
const CM30STK=[['¡Zas!','golpe rápido'],['¡Plaf!','caída'],['¡Ñam, ñam!','comer'],['¡Glups!','tragar saliva'],['¡Achís!','estornudo'],['¡Toc, toc!','llamar a la puerta'],['¡Riiing!','teléfono'],['¡Crac!','algo se rompe'],['¡Muac!','beso'],['¡Puaj!','asco'],['¡Brrr!','frío'],['¡Plop!','final absurdo']];
const cm30Partes=()=>{const K=CM30K,lab=(x,y,t,ax,ay)=>'<path d="M'+x+' '+y+'L'+ax+' '+ay+'" stroke="#e4002b" stroke-width="2.5"/><circle cx="'+ax+'" cy="'+ay+'" r="4" fill="#e4002b"/><g><rect x="'+(x-6-t.length*4.1)+'" y="'+(y-12)+'" width="'+(t.length*8.2+12)+'" height="20" rx="10" fill="#e4002b"/><text x="'+x+'" y="'+(y+3)+'" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="800" fill="#fff">'+t+'</text></g>';
 let s='<svg class="cm30diag" viewBox="0 0 640 330" role="img" aria-label="Esquema original de ELEnautas con las partes de un cómic: viñeta, calle, cartela, bocadillo, rabillo, globo de pensamiento y onomatopeya, con Jorge y Patri.">';
 s+='<rect width="640" height="330" fill="#fff"/>';
 s+='<rect x="20" y="40" width="290" height="260" fill="#fff3e0" stroke="'+K+'" stroke-width="4"/><rect x="330" y="40" width="290" height="260" fill="#e8f4ff" stroke="'+K+'" stroke-width="4"/>';
 s+='<rect x="28" y="48" width="200" height="24" fill="#ffe680" stroke="'+K+'" stroke-width="2"/><text x="36" y="65" font-family="Arial,sans-serif" font-size="12" fill="'+K+'">Al día siguiente, en clase…</text>';
 s+=cm30Ch('jorge','habla',70,130,.7);
 s+='<path d="M40 84h170a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14h-86l-6 20l-14-20h-64a14 14 0 0 1-14-14v-26a14 14 0 0 1 14-14z" fill="#fff" stroke="'+K+'" stroke-width="3" stroke-linejoin="round"/><text x="125" y="115" text-anchor="middle" font-family="Comic Sans MS,Comic Neue,cursive" font-size="14" fill="'+K+'">¡Buenos días a todos!</text>';
 s+=cm30Ch('patri','piensa',420,140,.7);
 s+='<ellipse cx="500" cy="96" rx="96" ry="36" fill="#fff" stroke="'+K+'" stroke-width="3"/><circle cx="480" cy="144" r="7" fill="#fff" stroke="'+K+'" stroke-width="2.5"/><circle cx="488" cy="160" r="4.5" fill="#fff" stroke="'+K+'" stroke-width="2"/><text x="500" y="101" text-anchor="middle" font-family="Comic Sans MS,Comic Neue,cursive" font-size="14" fill="'+K+'">¿Hoy hay examen?</text>';
 s+=cm30Burst(380,250,34,22,10,'#ffd200',.2)+'<text x="380" y="256" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="15" fill="#e4002b" transform="rotate(-10 380 250)">¡GLUPS!</text>';
 s+=lab(108,22,'Cartela',100,48)+lab(258,190,'Bocadillo',214,120)+lab(62,184,'Rabillo',122,158)+lab(320,16,'Calle',320,60)+lab(520,22,'Globo de pensamiento',586,78)+lab(430,318,'Onomatopeya',398,266)+lab(250,318,'Viñeta',250,298);
 return s+'</svg>'};
const cm30Tema=t=>{const lv=cm30Lv(t.lv),host=CM30TH[t.id]||'candela',i=COMT.indexOf(t),pv=COMT[i-1],nx=COMT[i+1];let extra='';
 if(t.id==='tema-bocadillos-vinetas')extra=cm30Sec('🔍','Las partes, en un dibujo','<figure class="cm30fig">'+cm30Partes()+'<figcaption class="mini">Esquema original de ELEnautas. Pruébalo tú en el <a href="#com-taller">Taller de viñetas</a>.</figcaption></figure>');
 if(t.id==='tema-onomatopeyas')extra=cm30Sec('💥','Pared de onomatopeyas','<p class="mini">Toca una pegatina para escucharla.</p><div class="cm30stks">'+CM30STK.map((o,j)=>'<button type="button" class="cm30stk" data-act="tsay" data-t="'+esc(o[0])+'" style="--rt:'+((j%5)-2)*3+'deg"><b>'+esc(o[0])+'</b><small>'+esc(o[1])+'</small></button>').join('')+'</div>')
  +cm30Sec('🌍','En español y en inglés','<div class="cm30tw"><table class="cm30tab"><thead><tr><th scope="col">Sonido</th><th scope="col">Español</th><th scope="col">Inglés</th></tr></thead><tbody>'+CM30ONOT.map(r=>'<tr><td>'+esc(r[2])+'</td><td><b>'+esc(r[0])+'</b></td><td lang="en">'+esc(r[1])+'</td></tr>').join('')+'</tbody></table></div><p class="mini">Añade una columna con tu lengua y compara.</p>');
 if(t.id==='tema-festivales'&&t.premios)extra=cm30Sec('🏆','Premio Nacional del Cómic (selección)','<div class="cm30tw"><table class="cm30tab"><thead><tr><th scope="col">Año</th><th scope="col">Autoría</th><th scope="col">Obra</th></tr></thead><tbody>'+t.premios.map(p=>{const w=COM.find(x=>x.t===p[2]);return '<tr><td>'+p[0]+'</td><td>'+esc(p[1])+'</td><td>'+(w?'<a href="#com-'+w.id+'">'+esc(p[2])+'</a>':'«'+esc(p[2])+'»')+'</td></tr>'}).join('')+'</tbody></table></div><p class="mini">Selección de años con datos contrastados. Fuente: Ministerio de Cultura y BOE.</p>');
 if(t.id==='tema-escuela-bruguera'){const B=COM.filter(w=>/Bruguera|Pulgarcito|Tío Vivo|DDT/.test(w.revista));extra=cm30Sec('📚','Obras de esta sección publicadas por Bruguera','<div class="cm30grid cm30mini">'+B.map(cm30Card).join('')+'</div>')}
 if(t.id==='tema-tebeo'){const w=CM30M.tbo;extra=cm30Sec('📰','La revista que dio nombre a todo','<p>Lee también la ficha de <a href="#com-tbo">TBO</a>, con su resumen, sus expresiones y diez ejercicios.</p>'+(w?'<div class="cm30grid cm30mini">'+cm30Card(w)+'</div>':''))}
 return '<article class="cm30p cm30t" style="--c:'+lv.c+'"><p class="crumbs"><a href="#comics">← Cómics en español</a> · Tema cultural</p>'
  +'<header class="tmhd"><span class="tmbig" aria-hidden="true">'+t.ic+'</span><div><p class="kicker2">Cómics en español · Tema cultural · '+t.lv+'</p><h1 tabindex="-1">'+esc(t.t)+'</h1>'+cm30Prog(t.id)+'</div></header>'
  +ch20Say(host,host==='svieta'?'Soy profesora de pronunciación y las onomatopeyas me encantan. Escúchalas, repítelas y compáralas con tu lengua.':host==='patri'?'Con los peques empiezo siempre por aquí. Si sabes cómo se llama cada parte, crear tu propio cómic es facilísimo.':host==='candela'?'Como periodista cultural, he cubierto muchos festivales. Te cuento cuáles son los más importantes y quién ha ganado los grandes premios.':'Os cuento una historia que empieza en un quiosco de Barcelona y llega hasta hoy.')
  +cm30Sec('📖','El tema','<p class="cm30sum">'+esc(t.resumen)+'</p><p>'+esc(t.importancia)+'</p><p class="row"><button type="button" class="btn ghost" data-act="tsay" data-t="'+esc(t.resumen)+'">🔊 Escuchar el texto</button></p>'+cm30Src(t.fuente))
  +extra
  +cm30Sec('🗣️','Vocabulario',cm30Lang(t.lengua),'cm30lb')
  +cm30Sec('🧑‍🏫','En clase',cm30Acts(t.actividades))
  +cm30Sec('🏋️','Diez ejercicios','<p class="mini">Cada ejercicio lleva su explicación.</p>'+cm30Grid(t.id,t.ex))
  +'<div class="tmnav">'+(pv?'<a class="btn ghost" href="#com-'+pv.id+'">← '+esc(pv.t)+'</a>':'<span></span>')+'<a class="btn ghost" href="#comics">Cómics en español</a>'+(nx?'<a class="btn ghost" href="#com-'+nx.id+'">'+esc(nx.t)+' →</a>':'<a class="btn ghost" href="#com-taller">Taller de viñetas →</a>')+'</div></article>'};

/* ---------- Taller de viñetas: seis tiras originales con los bocadillos vacíos ---------- */
/* c: [personaje, expresión, posición 0 izquierda · 1 derecha · 2 centro]; b: bocadillos en orden de lectura [personaje, n normal · p pensamiento]; m: propuesta de texto para cada bocadillo */
const CM30TW=[
 {id:'videollamada',t:'La videollamada',lv:'A1',ic:'💻',fn:'Saludar, preguntar cómo está alguien y despedirse',cast:['jorge','svieta'],
  intro:'Jorge, en Salamanca, llama a Svieta, que vive en Lima. Pero la conexión no ayuda… Escribe lo que dicen y lo que piensan.',
  p:[{bg:'video',car:'Domingo por la tarde. Jorge llama a Svieta.',c:[['jorge','habla',0],['svieta','feliz',1]],b:[['jorge','n'],['svieta','n']],m:['¡Hola, Svieta! ¿Qué tal estás?','¡Hola, Jorge! Muy bien, ¿y tú?']},
   {bg:'video',c:[['jorge','piensa',0],['svieta','habla',1]],b:[['jorge','p'],['svieta','n']],m:['¿Se ha congelado la imagen?','Te oigo fatal. ¿Me oyes tú a mí?']},
   {bg:'noche',dark:1,car:'De repente, se va la luz y Jorge tropieza.',c:[['jorge','habla',2]],b:[['jorge','n']],o:['¡PLAF!',62,200],m:['¡Ay! ¡Se ha ido la luz! ¿Dónde está la linterna?']},
   {bg:'video',c:[['jorge','feliz',0],['svieta','habla',1]],b:[['jorge','n'],['svieta','n']],m:['¡Ya ha vuelto la luz! ¿Me ves ahora?','¡Sí! Pero tengo que irme. ¡Hasta mañana!']}]},
 {id:'tarta',t:'La tarta de Giusi',lv:'A2',ic:'🍰',fn:'Valorar una comida y dar una opinión con tacto',cast:['giusi','marcelo'],
  intro:'Giusi ha cocinado para Marcelo. Giusi vive en Buenos Aires y usa el voseo («mirá», «querés») y «che». Escribe los bocadillos.',
  p:[{bg:'cocina',car:'Buenos Aires. Giusi ha preparado una tarta para Marcelo.',c:[['giusi','habla',0],['marcelo','feliz',1]],b:[['giusi','n'],['marcelo','n']],pr:[['tarta',150,206]],m:['¡Mirá! Es tarta de manzana. ¿Querés probarla?','¡Qué buena pinta! Sí, claro.']},
   {bg:'cocina',c:[['giusi','feliz',0],['marcelo','habla',1]],b:[['marcelo','n']],o:['¡ÑAM!',150,200],m:['Mmm… Está muy rica, pero un poco salada, ¿no?']},
   {bg:'cocina',c:[['giusi','piensa',0],['marcelo','feliz',1]],b:[['giusi','p']],o:['¡GLUPS!',150,200],m:['¡Ay, no! ¡Puse sal en vez de azúcar!']},
   {bg:'cocina',c:[['giusi','habla',0],['marcelo','habla',1]],b:[['giusi','n'],['marcelo','n']],m:['Perdón, che. ¿Pedimos una pizza?','¡Buena idea! Y la próxima vez cocino yo.']}]},
 {id:'astronauta',t:'El astronauta de la catedral',lv:'A2',ic:'🚀',fn:'Describir un lugar y expresar sorpresa',cast:['jorge','patri','odair'],
  intro:'Así empezó todo, en Salamanca, buscando al astronauta de piedra de la Catedral Nueva. Patri dice «chévere» (estupendo) y Odair, «ajá».',
  p:[{bg:'catedral',car:'Salamanca. Jorge enseña la Catedral Nueva a Patri y a Odair.',c:[['jorge','habla',0],['patri','feliz',1]],b:[['jorge','n']],m:['En esta fachada hay un astronauta de piedra. ¿Lo encontráis?']},
   {bg:'catedral',c:[['odair','habla',0],['patri','piensa',1]],b:[['odair','n'],['patri','p']],m:['¿Un astronauta en una catedral? ¡Imposible!','¿Dónde estará?']},
   {bg:'catedral',astro:1,c:[['patri','habla',2]],b:[['patri','n']],o:['¡OH!',58,196],m:['¡Ahí está, junto a la puerta! ¡Qué chévere!']},
   {bg:'catedral',car:'Jorge les cuenta la historia.',c:[['jorge','habla',0],['odair','feliz',1]],b:[['jorge','n'],['odair','n']],m:['Lo añadieron en 1992, durante una restauración.','¡Ajá! Entonces es un astronauta moderno.']}]},
 {id:'balon',t:'Balón perdido',lv:'A2',ic:'⚽',fn:'Pedir perdón y aceptar una disculpa',cast:['marcelo','eduardo'],
  intro:'Marcelo entrena a un equipo juvenil en Montevideo. Eduardo ha venido de visita desde Santiago y lee tranquilamente… hasta que llega el balón.',
  p:[{bg:'parque',car:'Montevideo. Marcelo entrena y Eduardo lee en un banco.',c:[['marcelo','habla',0],['eduardo','feliz',1]],b:[['marcelo','n']],pr:[['libro',224,214]],m:['¡Vamos, chicos! ¡Más rápido ese pase!']},
   {bg:'parque',c:[['marcelo','feliz',0],['eduardo','habla',1]],b:[['eduardo','n']],o:['¡ZAS!',150,196],pr:[['balon',212,150]],m:['¡Ay! ¡Mi libro!']},
   {bg:'parque',c:[['marcelo','habla',0],['eduardo','piensa',1]],b:[['marcelo','n'],['eduardo','p']],pr:[['balon',150,226]],m:['¡Perdón, Eduardo! ¿Estás bien? Fue sin querer.','Menos mal que no eran mis gafas…']},
   {bg:'parque',c:[['eduardo','habla',0],['marcelo','habla',1]],b:[['eduardo','n'],['marcelo','n']],m:['Tranquilo, no pasa nada. ¿Puedo jugar yo también?','¡Claro! Pero tú, de portero.']}]},
 {id:'chiste',t:'Un chiste intraducible',lv:'B1',ic:'😂',fn:'Explicar un malentendido y un juego de palabras',cast:['candela','svieta'],
  intro:'Candela visita a Svieta en Lima y le cuenta un chiste. Pero los juegos de palabras no siempre se entienden a la primera…',
  p:[{bg:'casa',car:'Lima. Candela ha venido a ver a Svieta.',c:[['candela','habla',0],['svieta','feliz',1]],b:[['candela','n']],m:['¿Por qué está triste el libro de matemáticas? ¡Porque tiene muchos problemas!']},
   {bg:'casa',c:[['candela','feliz',0],['svieta','piensa',1]],b:[['svieta','p']],m:['¿Problemas? ¿Qué problemas puede tener un libro?']},
   {bg:'casa',c:[['candela','habla',0],['svieta','feliz',1]],b:[['candela','n']],m:['«Problema» es un ejercicio de matemáticas y también una dificultad.']},
   {bg:'casa',c:[['svieta','habla',0],['candela','habla',1]],b:[['svieta','n'],['candela','n']],o:['¡JAJAJA!',150,212],m:['¡Ahora lo entiendo! En ruso no funciona.','Por eso los chistes son tan difíciles de traducir.']}]},
 {id:'museo',t:'Silencio en el museo',lv:'B1',ic:'🖼️',fn:'Expresar normas y pedir algo con cortesía',cast:['eduardo','odair','patri'],
  intro:'Eduardo, guía de museos en Santiago de Chile, enseña un museo a sus amigos. Usa «ustedes» y «celular», como en toda América.',
  p:[{bg:'museo',car:'Santiago de Chile. Eduardo guía a Patri y a Odair por un museo.',c:[['eduardo','habla',0],['patri','feliz',1]],b:[['eduardo','n']],m:['Este cuadro es del siglo XIX. Fíjense en la luz del fondo.']},
   {bg:'museo',c:[['odair','habla',0],['patri','piensa',1]],b:[['odair','n'],['patri','p']],o:['¡RIIING!',150,204],pr:[['movil',96,190]],m:['¡Uy! Perdón, es mi celular.','¡Qué vergüenza!']},
   {bg:'museo',c:[['eduardo','habla',0],['odair','feliz',1]],b:[['eduardo','n']],m:['Odair, por favor, en los museos hay que silenciar el celular.']},
   {bg:'museo',c:[['odair','habla',0],['patri','habla',1]],b:[['odair','n'],['patri','n']],m:['Tienes razón. Ya está en silencio.','Eduardo, ¿se pueden hacer fotos aquí?']}]}];
const CM30TWM=Object.fromEntries(CM30TW.map(s=>[s.id,s]));
const CM30PW=300,CM30PH=250,CM30CX=[14,162,88],CM30CS=.62,CM30CY=CM30PH-149;
const cm30Bg=(k,p)=>{const K=CM30K,W=CM30PW,H=CM30PH;
 if(k==='video')return '<rect width="'+W+'" height="'+H+'" fill="#eef1ff"/><rect x="6" y="94" width="140" height="150" rx="10" fill="#dfe7ff" stroke="'+K+'" stroke-width="3"/><rect x="154" y="94" width="140" height="150" rx="10" fill="#ffe9f2" stroke="'+K+'" stroke-width="3"/><circle cx="76" cy="100" r="2.5" fill="'+K+'"/><circle cx="224" cy="100" r="2.5" fill="'+K+'"/>';
 if(k==='noche')return '<rect width="'+W+'" height="'+H+'" fill="#1b2240"/><circle cx="252" cy="44" r="16" fill="#ffe680"/><circle cx="244" cy="40" r="14" fill="#1b2240"/>'+[[40,30],[90,60],[150,24],[200,70],[280,90],[24,90]].map(s=>'<circle cx="'+s[0]+'" cy="'+s[1]+'" r="1.8" fill="#fff"/>').join('');
 if(k==='cocina'){let s='<rect width="'+W+'" height="'+H+'" fill="#e8f7f2"/>';for(let x=0;x<W;x+=25)s+='<path d="M'+x+' 0v200" stroke="#c7e7db" stroke-width="1.5"/>';for(let y=0;y<200;y+=25)s+='<path d="M0 '+y+'h'+W+'" stroke="#c7e7db" stroke-width="1.5"/>';return s+'<rect y="200" width="'+W+'" height="50" fill="#c8a27a"/><path d="M0 200h'+W+'" stroke="'+K+'" stroke-width="3"/><rect x="236" y="30" width="50" height="36" rx="4" fill="#fff" stroke="'+K+'" stroke-width="2.5"/><path d="M244 40h34M244 50h24" stroke="#8a86a0" stroke-width="2"/>'}
 if(k==='catedral'){let s='<rect width="'+W+'" height="'+H+'" fill="#f3e3bd"/>';[[20,'#e8d3a2'],[110,'#ecd8a8'],[200,'#e8d3a2']].forEach(([x,c])=>{s+='<path d="M'+x+' '+H+'V70a40 40 0 0 1 80 0V'+H+'" fill="'+c+'" stroke="#b79a5c" stroke-width="3"/>'});for(let y=20;y<H;y+=30)s+='<path d="M0 '+y+'h'+W+'" stroke="#e2cd98" stroke-width="1.5"/>';
  s+='<g transform="translate(262 38)"><circle r="9" fill="#efe2c4" stroke="#8a7240" stroke-width="2"/><rect x="-7" y="8" width="14" height="16" rx="4" fill="#efe2c4" stroke="#8a7240" stroke-width="2"/><path d="M-5 -2h10" stroke="#8a7240" stroke-width="2"/></g>';
  if(p&&p.astro)s+='<circle cx="262" cy="50" r="24" fill="none" stroke="#e4002b" stroke-width="3.5" stroke-dasharray="6 4"/>';return s}
 if(k==='parque')return '<rect width="'+W+'" height="'+H+'" fill="#dff1ff"/><circle cx="262" cy="34" r="18" fill="#ffd200"/><rect y="186" width="'+W+'" height="64" fill="#8fd46b"/><path d="M0 186h'+W+'" stroke="'+K+'" stroke-width="2.5"/><rect x="18" y="110" width="12" height="80" fill="#8a5a2b"/><circle cx="24" cy="100" r="30" fill="#3aa35b" stroke="'+K+'" stroke-width="2"/><rect x="200" y="196" width="80" height="8" fill="#8a5a2b" stroke="'+K+'" stroke-width="2"/>';
 if(k==='museo')return '<rect width="'+W+'" height="'+H+'" fill="#f3efe6"/><rect y="214" width="'+W+'" height="36" fill="#cbb89a"/><path d="M0 214h'+W+'" stroke="'+K+'" stroke-width="2.5"/>'+[[24,'#7fd3ff','#14b86a'],[116,'#ffb3c7','#7b5fd1'],[208,'#ffe680','#e4002b']].map(([x,a,b])=>'<rect x="'+x+'" y="26" width="68" height="52" fill="#e8a317" stroke="'+K+'" stroke-width="2.5"/><rect x="'+(x+7)+'" y="33" width="54" height="38" fill="'+a+'"/><circle cx="'+(x+34)+'" cy="52" r="10" fill="'+b+'"/>').join('');
 return '<rect width="'+W+'" height="'+H+'" fill="#fff3e0"/><rect x="214" y="30" width="64" height="54" fill="#bfe3ff" stroke="'+CM30K+'" stroke-width="3"/><path d="M246 30v54M214 57h64" stroke="'+CM30K+'" stroke-width="2.5"/><rect x="24" y="36" width="50" height="38" fill="#fff" stroke="'+CM30K+'" stroke-width="2.5"/><path d="M30 66l12-14l10 8l8-6l10 12z" fill="#14b86a"/><rect y="214" width="'+W+'" height="36" fill="#e0c9a6"/><path d="M0 214h'+W+'" stroke="'+CM30K+'" stroke-width="2.5"/>'};
const CM30PR={balon:(x,y)=>'<g transform="translate('+x+' '+y+')"><circle r="13" fill="#fff" stroke="'+CM30K+'" stroke-width="2.5"/><path d="M0 -5l5 3.5l-2 6h-6l-2-6z" fill="'+CM30K+'"/><path d="M-16 -2h-8M-15 6h-10M-14 -10h-6" stroke="'+CM30K+'" stroke-width="2" stroke-linecap="round"/></g>',
 libro:(x,y)=>'<g transform="translate('+x+' '+y+')"><path d="M-22 -10q11-5 22 0q11-5 22 0v24q-11-5-22 0q-11-5-22 0z" fill="#fff" stroke="'+CM30K+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 -10v24" stroke="'+CM30K+'" stroke-width="2"/></g>',
 tarta:(x,y)=>'<g transform="translate('+x+' '+y+')"><ellipse cx="0" cy="12" rx="34" ry="6" fill="#fff" stroke="'+CM30K+'" stroke-width="2.5"/><rect x="-26" y="-12" width="52" height="24" rx="4" fill="#f3c27a" stroke="'+CM30K+'" stroke-width="2.5"/><path d="M-26 -4q13 8 26 0t26 0" fill="none" stroke="#e4002b" stroke-width="4"/><circle cx="0" cy="-16" r="4" fill="#e4002b" stroke="'+CM30K+'" stroke-width="1.5"/></g>',
 movil:(x,y)=>'<g transform="translate('+x+' '+y+') rotate(-12)"><rect x="-8" y="-14" width="16" height="28" rx="3" fill="#34385a" stroke="'+CM30K+'" stroke-width="2"/><rect x="-6" y="-10" width="12" height="18" fill="#7fd3ff"/><path d="M12 -12q6 6 0 12M16 -16q10 10 0 20" fill="none" stroke="#e4002b" stroke-width="2.2" stroke-linecap="round"/></g>'};
/* posición de cada bocadillo: un hueco ancho o dos huecos, izquierda y derecha */
const cm30Geo=p=>{const top=p.car?(cm30Wrap(p.car,46).length>1?42:28):8,h=p.car?58:70,n=p.b.length;
 return p.b.map((b,i)=>{const ch=p.c.find(c=>c[0]===b[0])||p.c[0],cx=CM30CX[ch[2]]+62,ty=CM30CY+22;const r=n===1?{x:18,w:264}:{x:i?154:8,w:138};
  return {k:b[0],t:b[1],x:r.x,y:top,w:r.w,h,tx:cx,ty}})};
const cm30Balloon=(g,txt)=>{const K=CM30K,bx=Math.max(g.x+24,Math.min(g.x+g.w-24,g.tx)),by=g.y+g.h;let s='';
 if(g.t==='p'){s+='<ellipse cx="'+(g.x+g.w/2)+'" cy="'+(g.y+g.h/2)+'" rx="'+(g.w/2)+'" ry="'+(g.h/2)+'" fill="#fff" stroke="'+K+'" stroke-width="2.5" stroke-dasharray="7 3"/>';const dx=(g.tx-bx),dy=(g.ty-by);[.35,.65].forEach((f,i)=>{s+='<circle cx="'+(bx+dx*f).toFixed(1)+'" cy="'+(by+dy*f).toFixed(1)+'" r="'+(5-i*1.8)+'" fill="#fff" stroke="'+K+'" stroke-width="2"/>'})}
 else s+='<path d="M'+(bx-10)+' '+(by-2)+'L'+g.tx+' '+(g.ty-4)+'L'+(bx+10)+' '+(by-2)+'" fill="#fff" stroke="'+K+'" stroke-width="2.5" stroke-linejoin="round"/><rect x="'+g.x+'" y="'+g.y+'" width="'+g.w+'" height="'+g.h+'" rx="20" fill="#fff" stroke="'+K+'" stroke-width="2.5"/><path d="M'+(bx-8)+' '+(by-1.5)+'h16" stroke="#fff" stroke-width="4"/>';
 if(txt){const L=cm30Wrap(txt,Math.max(12,Math.floor(g.w/7.4))).slice(0,4),fs=L.length>3?10.5:12;L.forEach((l,i)=>{s+='<text x="'+(g.x+g.w/2)+'" y="'+(g.y+g.h/2-(L.length-1)*(fs+2)/2+fs/2.6+i*(fs+2)).toFixed(1)+'" text-anchor="middle" font-family="Comic Sans MS,Comic Neue,Chalkboard SE,cursive" font-size="'+fs+'" fill="'+K+'">'+esc(l)+'</text>'})}
 return s};
const cm30PanelSVG=(st,pi,texts)=>{const p=st.p[pi],K=CM30K;let s='<svg viewBox="0 0 '+CM30PW+' '+CM30PH+'" class="cm30psvg" role="img" aria-label="Viñeta '+(pi+1)+' de «'+esc(st.t)+'»: '+esc(p.c.map(c=>CHR[c[0]]?CHR[c[0]].n:c[0]).join(' y '))+(p.car?'. '+esc(p.car):'')+'">';
 s+=cm30Bg(p.bg,p);p.c.forEach(c=>{s+=cm30Ch(c[0],c[1],CM30CX[c[2]],CM30CY,CM30CS)});
 if(p.dark)s+='<rect width="'+CM30PW+'" height="'+CM30PH+'" fill="#0b1130" opacity=".42"/>';
 (p.pr||[]).forEach(q=>{if(CM30PR[q[0]])s+=CM30PR[q[0]](q[1],q[2])});
 if(p.o){const [t,x,y]=p.o;s+=cm30Burst(x,y,t.length>6?44:34,t.length>6?30:23,11,'#ffd200',.15)+'<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-family="Impact,Arial Black,Arial,sans-serif" font-size="'+(t.length>6?13:16)+'" font-weight="900" fill="#e4002b" transform="rotate(-8 '+x+' '+y+')">'+esc(t)+'</text>'}
 if(p.car){const L=cm30Wrap(p.car,46),hh=L.length>1?32:20;s+='<rect x="6" y="5" width="'+(CM30PW-12)+'" height="'+hh+'" fill="#ffe680" stroke="'+K+'" stroke-width="2"/>'+L.map((l,i)=>'<text x="12" y="'+(19+i*13)+'" font-family="Arial,Helvetica,sans-serif" font-size="11" font-style="italic" fill="'+K+'">'+esc(l)+'</text>').join('')}
 cm30Geo(p).forEach((g,bi)=>{s+=cm30Balloon(g,texts?texts[bi]:'')});
 return s+'<rect x="1.5" y="1.5" width="'+(CM30PW-3)+'" height="'+(CM30PH-3)+'" fill="none" stroke="'+K+'" stroke-width="3"/></svg>'};
const cm30Key=(st,pi,bi)=>st.id+'-'+pi+'-'+bi;
const cm30Mine=(st,pi)=>st.p[pi].b.map((b,bi)=>((S.cm30w||{})[cm30Key(st,pi,bi)]||'').trim());
const cm30Panel=(st,pi)=>{const p=st.p[pi];return '<figure class="cm30pn">'+cm30PanelSVG(st,pi,null)+cm30Geo(p).map((g,bi)=>{const k=cm30Key(st,pi,bi),who=CHR[g.k]?CHR[g.k].n:g.k,pad=8;
  return '<textarea class="cm30in'+(g.t==='p'?' cm30th':'')+'" data-k="'+k+'" maxlength="110" rows="3" spellcheck="true" placeholder="'+(g.t==='p'?'¿Qué piensa?':'¿Qué dice?')+'" aria-label="'+(g.t==='p'?'Pensamiento':'Bocadillo')+' de '+esc(who)+', viñeta '+(pi+1)+'" style="left:'+((g.x+pad)/CM30PW*100).toFixed(2)+'%;top:'+((g.y+5)/CM30PH*100).toFixed(2)+'%;width:'+((g.w-pad*2)/CM30PW*100).toFixed(2)+'%;height:'+((g.h-10)/CM30PH*100).toFixed(2)+'%">'+esc((S.cm30w||{})[k]||'')+'</textarea>'}).join('')+'<figcaption class="sr">Viñeta '+(pi+1)+'</figcaption></figure>'};
const cm30Taller=()=>{S.cm30s=CM30TWM[S.cm30s]?S.cm30s:CM30TW[0].id;const st=CM30TWM[S.cm30s],lv=cm30Lv(st.lv);
 return '<article class="cm30p cm30tl" style="--c:'+lv.c+'"><p class="crumbs"><a href="#comics">← Cómics en español</a> · Taller de viñetas</p>'
  +'<header class="tmhd"><span class="tmbig" aria-hidden="true">✏️</span><div><p class="kicker2">Cómics en español · Taller</p><h1 tabindex="-1">Taller de viñetas</h1><p class="mini">Seis tiras originales con los personajes de ELEnautas y los bocadillos vacíos.</p></div></header>'
  +ch20Say('patri','Los dibujos ya están hechos. Tú pones las palabras. Lee la situación, escribe en cada bocadillo y, al final, compara con nuestra propuesta. ¡No hay una sola respuesta correcta!')
  +'<div class="subtabs cm30tabs" role="group" aria-label="Elige una tira">'+CM30TW.map(s=>'<button type="button" data-act="cm30s" data-s="'+s.id+'" aria-pressed="'+(s.id===st.id)+'">'+s.ic+' '+esc(s.t)+' <span class="lvb" style="--c:'+cm30Lv(s.lv).c+'">'+s.lv+'</span></button>').join('')+'</div>'
  +'<section class="card cm30s"><h2 class="h3">'+st.ic+' '+esc(st.t)+' <span class="lvb">'+st.lv+'</span></h2><p><b>Objetivo:</b> '+esc(st.fn)+'.</p><p>'+esc(st.intro)+'</p>'
  +'<div class="cm30strip">'+st.p.map((p,pi)=>cm30Panel(st,pi)).join('')+'</div>'
  +'<p class="mini">Tus textos se guardan en este navegador. Los pensamientos van en los globos con borde de puntos.</p>'
  +'<details class="cm30mod"><summary>💡 Ver una propuesta</summary><ol>'+st.p.map((p,pi)=>'<li>'+p.b.map((b,bi)=>'<b>'+(CHR[b[0]]?CHR[b[0]].n:b[0])+(b[1]==='p'?' (piensa)':'')+':</b> '+esc(p.m[bi])).join('<br>')+'</li>').join('')+'</ol></details>'
  +'<p class="row cm30btns"><button type="button" class="btn" data-act="cm30tp" data-s="'+st.id+'" data-m="b">🖨️ Ficha en blanco</button><button type="button" class="btn ghost" data-act="cm30tp" data-s="'+st.id+'" data-m="m">🖨️ Con mis textos</button><button type="button" class="btn ghost" data-act="cm30tp" data-s="'+st.id+'" data-m="p">🖨️ Con la propuesta</button><button type="button" class="btn ghost" data-act="cm30clr" data-s="'+st.id+'">🧽 Borrar mis textos</button></p></section>'
  +cm30Sec('📝','Cómo escribir buenos bocadillos','<ul><li>Pocas palabras por bocadillo, porque el espacio es pequeño.</li><li>Abre y cierra las preguntas y las exclamaciones (¿…? ¡…!).</li><li>Lo que se piensa va en el globo de pensamiento y no se dice en voz alta.</li><li>La cartela amarilla es la voz del narrador y sitúa la escena.</li><li>Una onomatopeya bien elegida vale más que una frase larga.</li></ul><p class="mini">¿Dudas con las partes del cómic? Repásalas en <a href="#com-tema-bocadillos-vinetas">Partes de un cómic</a>.</p>')
  +'<div class="tmnav"><a class="btn ghost" href="#comics">← Todas las obras</a><a class="btn ghost" href="#com-tema-onomatopeyas">Onomatopeyas →</a></div></article>'};

/* ---------- impresión ---------- */
const cm30PHead=(sub,lv,t)=>pHead(sub,esc(lv),esc(t),1);
const cm30StripPaper=(st,m)=>{const T=pi=>m==='p'?st.p[pi].m:m==='m'?cm30Mine(st,pi):null;
 return '<article class="paper cm30paper">'+cm30PHead('Taller de viñetas',st.lv,st.t)+'<p class="pobj"><b>Objetivo:</b> '+esc(st.fn)+'.</p><p class="pins">'+esc(st.intro)+(m==='b'?' Escribe un texto en cada bocadillo.':'')+'</p>'
  +'<div class="cm30pgrid">'+st.p.map((p,pi)=>cm30PanelSVG(st,pi,T(pi))).join('')+'</div>'
  +(m==='b'?'<p class="pins">Después, escribe la historia en cinco líneas en pasado.</p>'+'<p class="cm30lines">'+'<span></span>'.repeat(5)+'</p>':'')
  +(m==='p'?'<p class="mini">Propuesta de ELEnautas. Hay muchas respuestas posibles.</p>':'')
  +'<footer class="pf">ELEnautas · Cómics en español · Ilustraciones originales</footer></article>'};
const cm30WorkPaper=w=>{const E=CM30ED[w.edad]||['',''];
 return '<article class="paper cm30paper">'+cm30PHead('Cómics en español',w.lv,w.t)
  +'<p class="pobj"><b>'+esc(w.autor)+'</b> · '+esc(w.pais)+' · '+w.anio+' · '+esc(w.revista)+' · Público: '+esc(E[0].toLowerCase())+'</p>'
  +'<h3>De qué trata</h3><p>'+esc(w.resumen)+'</p><h3>¿Sabías que…?</h3><p>'+esc(w.curiosidad)+'</p>'
  +'<h3>La lengua de la obra</h3><ul>'+w.lengua.map(l=>'<li><b>'+esc(l[0])+'</b>: '+esc(l[1])+'. '+esc(l[2]||'')+'</li>').join('')+'</ul>'
  +'<h3>Actividades</h3><ol class="pitems">'+w.ex.filter(e=>e.lab==='Comprensión').map(e=>'<li>'+e.q+' <span class="pl"></span></li>').join('')+'<li>'+w.ex.find(e=>e.ty==='gp').q.replace(/_{5}/,'<span class="blank"></span>')+'</li><li>Explica con tus palabras: '+esc(w.lengua.slice(0,2).map(l=>'«'+l[0]+'»').join(' y '))+'. <span class="pl"></span></li></ol>'
  +'<h3>Escribe los bocadillos</h3><p class="pins">'+w.ex.find(e=>e.ty==='pr').q+'</p><div class="cm30pbal"><span></span><span></span><span></span></div>'
  +'<p class="mini">Fuente: '+esc(w.fuente)+'</p><footer class="pf">ELEnautas · Cómics en español · Material para fotocopiar</footer></article>'};

/* ---------- acciones ---------- */
const cm30Upd=()=>{const p=$('.cm30p'),h=lpCur(),id=h.startsWith('com-')?h.slice(4):'';if(!p||!(CM30M[id]||CM30TM[id]))return;const [d,n]=cm30Done(id),b=$('.cm30dn',p),i=$('.cm30prog .gi28pg i',p);if(b)b.textContent=d;if(i)i.style.width=Math.round(d/n*100)+'%'};
document.addEventListener('click',ev=>{if(ev.target.closest&&ev.target.closest('.cm30p .x30c'))setTimeout(cm30Upd,0)});
let CM30T=0;
document.addEventListener('input',ev=>{const t=ev.target;if(!t.classList||!t.classList.contains('cm30in'))return;S.cm30w=S.cm30w||{};const v=t.value.slice(0,110);if(v.trim())S.cm30w[t.dataset.k]=v;else delete S.cm30w[t.dataset.k];clearTimeout(CM30T);CM30T=setTimeout(()=>{try{save()}catch(e){}},500)});
const cm30act=(a,b)=>{if(!a||!a.startsWith('cm30'))return false;
 if(a==='cm30f'){const f=cm30F(),k=b.dataset.k,v=b.dataset.v;if(k==='a')S.cm30f.a=!f.a;else S.cm30f[k]=v;save();renderCM30();refo('[data-act="cm30f"][data-k="'+k+'"][data-v="'+v+'"]');return true}
 if(a==='cm30s'){S.cm30s=b.dataset.s;save();renderCM30();refo('[data-act="cm30s"][data-s="'+b.dataset.s+'"]');return true}
 if(a==='cm30tp'){const st=CM30TWM[b.dataset.s];if(st){PZ={html:cm30StripPaper(st,b.dataset.m||'b')};drawPZ()}return true}
 if(a==='cm30pr'){const w=CM30M[b.dataset.w];if(w){PZ={html:cm30WorkPaper(w)};drawPZ()}return true}
 if(a==='cm30clr'){const st=CM30TWM[b.dataset.s];if(st&&S.cm30w){Object.keys(S.cm30w).filter(k=>k.startsWith(st.id+'-')).forEach(k=>delete S.cm30w[k]);save()}$$('.cm30in').forEach(x=>{x.value=''});toast('Textos borrados. ¡A escribir de nuevo!');return true}
 return true};

/* ---------- vista ---------- */
const renderCM30=()=>{const o=$('#cm30out');if(!o)return;let h='';try{h=lpCur()}catch(e){h=''}const id=h.startsWith('com-')?h.slice(4):'';
 if(id==='taller'){o.innerHTML=cm30Taller();TIT.comics='Taller de viñetas · Cómics en español';return}
 if(CM30TM[id]){o.innerHTML=cm30Tema(CM30TM[id]);TIT.comics=CM30TM[id].t+' · Cómics en español';return}
 if(CM30M[id]){o.innerHTML=cm30Page(id);TIT.comics=CM30M[id].t+' · Cómics en español';return}
 TIT.comics='Cómics en español';o.innerHTML=cm30Index()};

/* ---------- para el cableado: títulos y descripciones, rutas y buscador ---------- */
const cm30Meta=h=>{const id=String(h||'').replace(/^com-/,'');
 if(id==='taller')return {t:'Taller de viñetas · Cómics en español',d:'Seis tiras de cómic originales con los personajes de ELEnautas y los bocadillos vacíos para escribir en español, de A1 a B1, con propuesta de solución y ficha para imprimir.'};
 const t=CM30TM[id];if(t)return {t:t.t+' · Cómics en español',d:t.resumen};
 const w=CM30M[id];if(w)return {t:w.t+' ('+w.anio+') · Cómics en español '+w.lv,d:'«'+w.t+'», de '+w.autor+' ('+w.pais+', '+w.anio+'). '+w.resumen};
 return null};
const cm30Routes=()=>['com-taller'].concat(COMT.map(t=>'com-'+t.id),COM.map(w=>'com-'+w.id));
const cm30Search=add=>{add('Cómics en español','Tebeos, novela gráfica e historieta latinoamericana: '+COM.length+' obras con resumen, expresiones, actividades y ejercicios','Cultura','#comics',{x:'cómic cómics tebeo tebeos historieta historietas novela gráfica viñetas bocadillos onomatopeyas Bruguera Mafalda Mortadelo Zipi Zape Condorito'});
 add('Taller de viñetas','Escribe los bocadillos de seis tiras originales con los personajes de ELEnautas','Cultura','#com-taller',{x:'taller viñetas bocadillos escribir cómic tira imprimir'});
 COMT.forEach(t=>add(t.t,'Cómics en español · tema cultural · '+t.lv,'Cómics','#com-'+t.id,{lv:t.lv,x:t.lengua.map(l=>l[0]).join(' ')+' '+t.resumen}));
 COM.forEach(w=>add(w.t,w.autor+' · '+w.pais+' · '+w.anio,'Cómics','#com-'+w.id,{lv:w.lv,x:[w.personajes.join(' '),w.lengua.map(l=>l[0]).join(' '),w.resumen,w.autora?'autora mujer':''].join(' ')}))};
