/* ELEnautas · Vistas de teatro, Guinea Ecuatorial, folclóricas y escritores actuales */
/* Teatro del siglo XX */
const renderT20=()=>{const o=$('#t20');if(!o)return;
 o.innerHTML=T20.map((e,i)=>'<section class="t20e" style="--c:'+e[1]+'"><h3><span class="t20n">'+(i+1)+'</span> '+e[0]+'</h3><div class="t20g">'+e[2].map(a=>'<article class="t20c"><p class="t20a">'+a[0]+'</p><h4>'+a[1]+'</h4><p class="t20gen">'+a[2]+'</p><p>'+a[3]+'</p>'+ytl(a[0]+' '+a[1].replace(/\s*\(.*$/,'')+' teatro','Buscar montajes')+'</article>').join('')+'</div></section>').join('');
 $('#tam').innerHTML=T20AM.map((a,i)=>'<article class="t20c" style="--c:'+['#14b86a','#00a3c4','#ff7a00','#9b3fd1'][i%4]+'"><p class="t20a">'+a[0]+' · '+a[1]+'</p><h4>'+a[2]+'</h4><p>'+a[3]+'</p></article>').join('');
 $('#t20ej').innerHTML=exList('t20',T20EJ);
};
/* Guinea Ecuatorial */
const renderGuinea=()=>{
 $('#gqe').innerHTML=GQE.map((e,i)=>'<li class="gqe" style="--c:'+e[1]+'"><span class="gqn" aria-hidden="true">'+(i+1)+'</span><h3>'+e[0]+'</h3><p>'+e[2]+'</p></li>').join('');
 $('#gqa').innerHTML=GQA.map(a=>'<article class="gqa" style="--c:'+a[4]+'"><h3>'+a[0]+'</h3><p class="gqo"><b>'+a[1]+'</b> · '+a[2]+'</p><p>'+a[3]+'</p></article>').join('');
 $('#gqej').innerHTML=exList('gq',GQEJ);
};
/* Folclóricas */
const renderFolk=()=>{
 $('#fkh').innerHTML=FKH.map(e=>'<li class="fkh" style="--c:'+e[2]+'"><p class="fky">'+e[0]+'</p><h3>'+e[1]+'</h3><p>'+e[3]+'</p></li>').join('');
 $('#fkf').innerHTML=FKF.map(f=>'<article class="fkf" style="--c:'+f[4]+'">'+por({pt:f[5]},'fkp')+'<div><h3>'+f[0]+'</h3><p class="fkd">'+f[1]+' · <i>'+f[2]+'</i></p><p>'+f[3]+'</p>'+ytl(f[0]+' actuación','Verla en YouTube')+'</div></article>').join('');
 $('#fkp').innerHTML=FKP.map(p=>'<li><b>'+p[0]+'</b><span>'+p[1]+'</span></li>').join('');
 $('#fkc').innerHTML=FKC.map((c,i)=>'<article class="tcard" style="--c:'+['#ff3d8b','#ffc400','#00a3c4','#9b3fd1','#e4002b','#14b86a'][i%6]+'"><h3>'+c[0]+'</h3><p>'+c[1]+'</p></article>').join('');
 $('#fkej').innerHTML=exList('fk',FKEJ);
};
/* Escritores actuales */
const ACTG=['Todos','Novela','Poesía','Ensayo','Teatro'];
const renderActuales=()=>{const g=S.aex||'Todos',M=MVLL;
 $('#mvll').innerHTML='<div class="mvllh">'+por(M,'mvp')+'<div><p class="paireg">Premio Nobel de Literatura 2010</p><h2>'+M.n+'</h2><p class="mvv">'+M.v+'</p><p>'+M.bio+'</p></div></div><h3>Seis novelas para empezar</h3><ol class="mvo">'+M.obras.map(o=>'<li><b>'+o[0]+'</b> <span>('+o[1]+')</span><br>'+o[2]+'</li>').join('')+'</ol><h3>Claves de su escritura</h3><ul class="mvk">'+M.claves.map(c=>'<li>'+c+'</li>').join('')+'</ul><div class="row">'+ytl('Mario Vargas Llosa entrevista','Entrevistas en YouTube')+ytl('Mario Vargas Llosa discurso Nobel 2010 Elogio de la lectura y la ficción','Su discurso del Nobel')+'</div>';
 renderActL();
 $('#acej').innerHTML=exList('ac',ACTEJ);
};
const renderActL=()=>{const g=S.aex||'Todos';
 $('#acg').innerHTML=ACTG.map(x=>'<button type="button" data-act="aex" data-g="'+x+'" style="--c:#2b3a8f" aria-pressed="'+(x===g?'true':'false')+'">'+x+'</button>').join('');
 const L=ACT.filter(a=>g==='Todos'||a[2].toLowerCase().includes(g.toLowerCase()));
 $('#acn').textContent=L.length+(L.length===1?' autor o autora':' autores y autoras');
 $('#acl').innerHTML=L.map(a=>'<article class="acc" style="--c:'+a[5]+'"><p class="acy">'+(a[1].includes('–')?a[1]:'n. '+a[1])+' · '+a[2]+'</p><h3>'+a[0]+'</h3><p class="aco">'+a[3]+'</p><p>'+a[4]+'</p>'+ytl(a[0]+' entrevista','Entrevistas')+'</article>').join('');
};
