/* ELEnautas · Materiales para el aula: vista e impresión */
/* Materiales */
const MATL=['A1','A2','B1','B2','C1','C2'];
const matNote=(a,i,lv,L)=>{const t=a[4],ln=L.n.toLowerCase();
 if(t==='pr'){const p=L.pr[i%L.pr.length];return '<b>'+iso(p.t)+'.</b> '+iso(p.d)+wordsHTML(p.w)}
 if(t==='lx')return 'Pide al grupo los equivalentes en '+ln+' y marca las palabras transparentes y los falsos amigos. A favor del grupo: '+iso(L.ayuda);
 if(t==='cu')return 'Compara con los países donde se habla '+ln+': ¿qué se parece y qué cambia? Para situar la lengua: '+iso(L.fam);
 const c=(CLT[L.id]||{})[t];if(c)return iso(c[0])+'<span class="mex">'+iso(c[1])+'</span>';
 const P=(L.lv||{})[lv];if(P&&P.length){const p=P[i%P.length];return '<b>'+iso(p[0])+'.</b> '+iso(p[1])+'<span class="mex">'+iso(p[2])+'</span>'}
 const own=Object.keys(CLT[L.id]||{}),same=own.filter(k=>CTM[k]&&CTM[t]&&CTM[k].d===CTM[t].d),pool=same.length?same:own;
 if(pool.length){const k=pool[i%pool.length],c2=CLT[L.id][k];return '<b>Puente desde «'+CTM[k].t+'»:</b> '+iso(c2[0])+'<span class="mex">'+iso(c2[1])+'</span><span class="mnote">Pide al grupo que traduzca al '+ln+' dos ejemplos de la actividad y que compare: ¿qué cambia?</span>'}
 return 'Antes de empezar, pide al grupo que traduzca al '+ln+' dos ejemplos de la actividad y que marque lo que cambia: el orden, el género, el tiempo o el artículo. Suele costar: '+iso(L.cuesta)};
const matTopic=t=>t==='pr'?'Pronunciación':t==='lx'?'Léxico':t==='cu'?'Cultura':(CTM[t]?CTM[t].t:'');
const matList=()=>{const lv=S.mlv||'A1',L=CLM[S.mlg||S.lang]||CL[0],tp=S.mtp||'Todos';return {lv,L,tp,list:MAT[lv].map((a,i)=>[a,i]).filter(([a])=>tp==='Todos'||a[0]===tp)}};
const renderMat=()=>{const {lv,L,tp,list}=matList();
 $('#mlv').innerHTML=MATL.map(x=>'<button type="button" data-act="mlv" data-l="'+x+'" style="--c:'+GL[x].c+'" aria-pressed="'+(x===lv?'true':'false')+'">'+x+'</button>').join('');
 $('#mlg').innerHTML=CL.map(l=>'<option value="'+l.id+'"'+(l===L?' selected':'')+'>'+l.n+' · '+l.nat+'</option>').join('');
 $('#mtp').innerHTML=['Todos'].concat(Object.keys(MATT)).map(x=>'<button type="button" data-act="mtp" data-t="'+x+'" style="--c:'+(MATT[x]||'#2a2340')+'" aria-pressed="'+(x===tp?'true':'false')+'">'+x+'</button>').join('');
 $('#minfo').innerHTML='<b>'+list.length+' actividades de nivel '+lv+'</b> para hablantes de '+L.n.toLowerCase()+' (<span lang="'+L.lang+'"'+(RTL.includes(L.id)?' dir="rtl"':'')+'>'+L.nat+'</span>). Cada una lleva una nota contrastiva para esa lengua y su ficha con explicación, dibujo y ejercicios: ábrela dentro del recuadro.';
 $('#mout').innerHTML=list.map(([a,i])=>'<article class="mcard" style="--c:'+MATT[a[0]]+'"><p class="gtags"><span class="mnum">'+(i+1)+'</span><span class="dtag">'+a[0]+'</span><span class="lvb">'+lv+'</span></p><h3>'+a[1]+'</h3><p class="mmeta"><span>'+a[2]+'</span><span>'+a[3]+' minutos</span><span>'+matTopic(a[4])+'</span></p><p>'+a[5]+'</p><div class="mlang"><p class="mini" style="margin:0 0 4px"><b>Para hablantes de '+L.n.toLowerCase()+'</b></p><p>'+matNote(a,i,lv,L)+'</p></div>'+fiDet(lv,i)+'</article>').join('');
 loadV();
};
const matPaper=()=>{const {lv,L,list}=matList();return '<article class="paper"><header class="ph"><span class="plogo">'+LOGOSVG+'<b>ELEnautas</b> · Materiales para el aula</span><span class="plv">'+lv+' · '+L.n+'</span></header><h2>Actividades de nivel '+lv+' para hablantes de '+L.n.toLowerCase()+'</h2><ol class="pmat">'+list.map(([a,i])=>'<li><b>'+a[1]+'</b> <span class="pmeta">('+a[0]+' · '+a[2]+' · '+a[3]+' min · '+matTopic(a[4])+')</span><br>'+a[5]+'<br><i>Contraste: '+matNote(a,i,lv,L).replace(/<div class="words"[\s\S]*?<\/div>/,'').replace(/<button[\s\S]*?<\/button>/g,'')+'</i></li>').join('')+'</ol><footer class="pf">ELEnautas · Materiales para el aula</footer></article>'};
