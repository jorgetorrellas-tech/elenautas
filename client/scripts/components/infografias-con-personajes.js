/* ELEnautas · Infografías con personajes */
/* Cabecera con personaje */
const ig18Head=(k,W,hh,c,ex)=>{const w=Math.round(hh*200/240),x=W-w-26;let s='';
 [[W-w-70,24,10,'#ffd200'],[W-w-40,hh-30,6,'#ffffff'],[W-22,22,8,'#ff8fa3'],[W-w-96,hh*0.55,5,'#7fd3ff'],[W-w*0.35,hh*0.12,5,'#ffffff'],[W-w-130,hh-58,7,'#ffd200']].forEach(d=>{s+='<circle cx="'+d[0]+'" cy="'+d[1]+'" r="'+d[2]+'" fill="'+d[3]+'" fill-opacity=".75"/>'});
 s+='<path d="M'+(W-w-60)+' '+(hh*0.3)+'l8 -14l8 14z" fill="#fff" fill-opacity=".5"/><rect x="'+(W-48)+'" y="'+(hh*0.62)+'" width="14" height="14" rx="3" transform="rotate(20 '+(W-41)+' '+(hh*0.62+7)+')" fill="#ffd200" fill-opacity=".8"/>';
 s+='<circle cx="'+(x+w/2)+'" cy="'+(hh*0.5)+'" r="'+(w*0.56)+'" fill="#fff" fill-opacity=".2"/>';
 return s+'<svg x="'+x+'" y="0" width="'+w+'" height="'+hh+'" viewBox="0 0 200 240">'+CHR[k].g(ex)+'</svg>'};
const ig18Bub=(o,k,W,hh,c,F)=>{const C=CHR[k],w=Math.round(hh*200/240),tx=W-26-w/2,LW=igWrap(o.say||CHSAY[k],64),L=LW.slice(0,2),bh=30+L.length*26,y=hh+18;
 if(LW.length>2)L[1]=L[1].replace(/[\s,;:.]*\S*$/,'')+'…'; /* v31: si el texto no cabe en dos líneas, se nota que sigue */
 let s='<rect x="44" y="'+y+'" width="'+(W-88)+'" height="'+bh+'" rx="22" fill="#fff" stroke="'+c+'" stroke-width="3"/><path d="M'+(tx-18)+' '+(y+1.5)+'L'+(tx-4)+' '+(y-14)+'L'+(tx+8)+' '+(y+1.5)+'z" fill="#fff" stroke="'+c+'" stroke-width="3" stroke-linejoin="round"/><rect x="'+(tx-20)+'" y="'+(y+1.5)+'" width="30" height="4" fill="#fff"/>';
 L.forEach((l,i)=>{s+='<text x="68" y="'+(y+33+i*26)+'" font-family="'+F+'" font-size="20" fill="#22203a">'+(i===0?'<tspan font-weight="800" fill="'+c+'">'+igX(C.n)+':</tspan> ':'')+igX(i===0?l.replace(new RegExp('^'+C.n+':\\s*'),''):l)+'</text>'});
 return {b:s,h:bh+30}};
/* Cuerpo: paneles numerados con dibujo, tabla de formas y fichas de palabras */
const ig18Body=(o,y,W,c,F)=>{let b='';const Hd=t=>{b+='<text x="44" y="'+y+'" font-family="'+F+'" font-size="24" font-weight="800" fill="'+c+'">'+igX(t)+'</text><rect x="44" y="'+(y+10)+'" width="64" height="4" rx="2" fill="'+c+'"/>';y+=34};
 const TINT=['#fff3c4','#e3f2fd','#fde4ec','#e8f5e9','#f3e5f5','#fff0e0'];
 if(o.pan&&o.pan.length){Hd(o.pant||'La explicación');o.pan.forEach((p,i)=>{const hasD=!!p[2],DW=hasD?(chVB(p[2])[2]<=200?220:360):0,tw=hasD?(DW>300?32:44):66,L=igWrap(xStrip(p[1]),tw).slice(0,10),TL=igWrap(xStrip(p[0]),hasD?(DW>300?24:34):50).slice(0,2),dh=hasD?Math.round(DW*chVB(p[2])[3]/chVB(p[2])[2]):0,th=24+TL.length*28+L.length*26+22,ph=Math.max(th,dh+28);
  b+='<rect x="44" y="'+y+'" width="'+(W-88)+'" height="'+ph+'" rx="20" fill="'+TINT[i%TINT.length]+'"/><circle cx="82" cy="'+(y+34)+'" r="20" fill="'+c+'"/><text x="82" y="'+(y+41)+'" text-anchor="middle" font-family="'+F+'" font-size="20" font-weight="800" fill="#fff">'+(i+1)+'</text>';
  TL.forEach((l,j)=>{b+='<text x="114" y="'+(y+42+j*28)+'" font-family="'+F+'" font-size="23" font-weight="800" fill="#22203a">'+igX(l)+'</text>'});
  L.forEach((l,j)=>{b+='<text x="66" y="'+(y+42+TL.length*28+10+j*26)+'" font-family="'+F+'" font-size="19" fill="#22203a">'+igX(l)+'</text>'});
  if(hasD){b+='<rect x="'+(W-44-14-DW-8)+'" y="'+(y+(ph-dh)/2-6)+'" width="'+(DW+16)+'" height="'+(dh+12)+'" rx="14" fill="#fff"/>'+chNest(p[2],W-44-14-DW,y+(ph-dh)/2,DW,c)}
  y+=ph+14});y+=30}
 if(o.tab&&o.tab.r&&o.tab.r.length){Hd(o.tabt||'Las formas');const h=o.tab.h,r=o.tab.r,nc=h.length,cw=(W-88)/nc,rh=42,fs=nc>3?16:19,TH=rh*(r.length+1);
  b+='<rect x="44" y="'+y+'" width="'+(W-88)+'" height="'+TH+'" rx="16" fill="#fff" stroke="'+c+'" stroke-width="2"/><path d="M44 '+(y+rh)+'V'+(y+16)+'q0-16 16-16H'+(W-60)+'q16 0 16 16V'+(y+rh)+'z" fill="'+c+'"/>';
  h.forEach((t,j)=>{b+='<text x="'+(44+cw*j+cw/2)+'" y="'+(y+28)+'" text-anchor="middle" font-family="'+F+'" font-size="'+fs+'" font-weight="800" fill="#fff">'+igX(xStrip(t))+'</text>'});
  r.forEach((row,i)=>{const yy=y+rh*(i+1);if(i%2)b+='<rect x="45" y="'+yy+'" width="'+(W-90)+'" height="'+rh+'" fill="'+c+'" fill-opacity=".07"/>';row.forEach((t,j)=>{b+='<text x="'+(44+cw*j+cw/2)+'" y="'+(yy+28)+'" text-anchor="middle" font-family="'+F+'" font-size="'+fs+'"'+(j===0?' font-weight="800" fill="'+c+'"':' fill="#22203a"')+'>'+igX(xStrip(t))+'</text>'})});
  y+=TH+44}
 if(o.chips&&o.chips.length){Hd(o.chipt||'Palabras que lo acompañan');let x=44,ln=0;o.chips.forEach(t=>{t=xStrip(t);if(t.length>70)t=t.slice(0,68).replace(/\s*\S*$/,'')+'…';const w=Math.min(W-88,t.length*9.4+36);if(x+w>W-44){x=44;ln++}b+='<rect x="'+x+'" y="'+(y+ln*50)+'" width="'+w+'" height="38" rx="19" fill="'+c+'" fill-opacity=".14" stroke="'+c+'" stroke-width="1.5"/><text x="'+(x+18)+'" y="'+(y+ln*50+25)+'" font-family="'+F+'" font-size="17" font-weight="700" fill="#22203a">'+igX(t)+'</text>';x+=w+10});y+=(ln+1)*50+30}
 return {b,y}};
/* Nuevas infografías: fichas de gramática (Jorge) y literatura (v31: Candela, que hereda el papel de Livia) */
const ig18Add=R=>{
 if(typeof FCH!=='undefined')FCH.forEach(f=>{R['fch-'+f.id]={t:f.t,sub:'Ficha de gramática',lv:f.lv,c:f.c,ic:'🔤',ch:'jorge',say:'¡Hola! Soy Jorge. '+f.sub+': te lo explico en '+f.sl.length+' pasos.',pan:f.sl,tab:f.form,tabt:'Las formas',chips:f.marc,fr:(f.ej||[]).map(e=>xStrip(e[0])).filter(x=>x.length<60).slice(0,6),ft:'Ejemplos',tip:(f.ojo||[]).map(xStrip).join(' · '),tipt:'¡Ojo!',tipn:8,foot:'Fichas de gramática · '+f.lv,grp:'Gramática',href:'#fg-'+f.id}});
 if(typeof F!=='undefined'&&Array.isArray(F))F.forEach(f=>{R['fl-'+f.id]={t:f.t,sub:'Gramática en los textos',lv:'',c:'#2b3a8f',ic:'🔤',ch:'jorge',say:'¡Hola! Soy Jorge. Te explico esta gramática con ejemplos de la literatura.',extra:[['La idea',chCut(f.idea,520)]],exn:8,pan:[[f.a.h,f.a.p,f.a.svg],[f.b.h,f.b.p,f.b.svg]],pant:'Dos miradas',gram:(f.ej||[]).map(xStrip).filter(x=>x.length<180).slice(0,3),gt:'En los textos',tip:chCut(f.clave,300),tipt:'La pregunta clave',foot:'Gramática en los textos literarios',grp:'Gramática',href:'#g-'+f.id}});
 if(typeof U!=='undefined'&&typeof AU!=='undefined'){
  Object.keys(AU).forEach(k=>{const A=AU[k],us=U.filter(u=>u.au===k);if(!us.length)return;const m=(typeof MV!=='undefined'&&MV[A.mc])||{n:'Literatura',c:'#8e44ad'};
   R['au-'+k]={t:k==='anon'?'El Lazarillo y su autor anónimo':A.n,sub:'Autores · '+m.n,lv:us.map(u=>u.lv).filter((v,i,a)=>a.indexOf(v)===i).join(' · '),c:m.c,ic:'✒️',ch:'candela',say:k==='anon'?'¡Hola! Soy Candela. Te cuento el misterio del autor del Lazarillo.':'¡Hola! Soy Candela. Te presento a '+A.n+' y su época.',extra:[['Su vida',chCut(A.bio,520)],['Su época',chCut(A.ep,520)]],exn:8,fr:(A.obras||[]).slice(0,6),ft:'Obras principales',tip:chCut(A.dato,300),foot:'Literatura · '+m.n,grp:'Literatura',href:'#u-'+us[0].id}});
  U.forEach(u=>{const g=[];String(u.tx||'').replace(/\{([^|}]+)\|([^}]+)\}/g,(_,a,b)=>{if(!g.some(x=>x[0]===a))g.push([a,'',b])});
   R['lu-'+u.id]={t:u.obra,sub:'Lectura · '+u.autor,lv:u.lv,c:(typeof LVHEX!=='undefined'&&LVHEX[u.lv])||'#8e44ad',ic:'📖',ch:'candela',say:'¡Hola! Soy Candela. Leemos juntos '+u.obra+' ('+u.anio+').',extra:[['La obra',chCut(u.ctx,520)],['La gramática del texto',chCut(u.gx,520)]],exn:8,voc:g.slice(0,8),vt:'Palabras del texto',tip:chCut((AU[u.au]||{}).dato||'',300),tipt:'¿Sabías que…?',foot:'Literatura · '+u.autor+' · '+u.gen,grp:'Literatura',href:'#u-'+u.id}})}};
