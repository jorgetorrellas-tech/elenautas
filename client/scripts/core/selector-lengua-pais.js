/* ELEnautas · Selector global de lengua y país */
/* Selector global de lengua y país */
const lgCountry=()=>LECT.find(x=>x.id===S.pais)||null;
const lgText=()=>{const L=CLM[S.lang],C=lgCountry();return (L?L.n:'—')+(C?' · '+C.n:'')};
const lgBar=()=>'<div class="wrap lgwrap"><div class="lgbar"><span aria-hidden="true">🌍</span><span>'+t12('Tu lengua')+': <b>'+(CLM[S.lang]?CLM[S.lang].n:'—')+'</b>'+(lgCountry()?' · '+t12('Tu país')+': <b>'+lgCountry().n+'</b>':'')+'</span><button type="button" class="btn ghost" data-act="lgo">'+t12('Cambiar')+'</button><span class="mini">Las explicaciones contrastivas, la pronunciación y los planes se adaptan a tu elección.</span></div></div>';
const LGV=['gramatica','contrastiva','pronunciacion','materiales','ficha','tareas','tarea','autoaprendizaje','niveles','dele','examen','ccse','siele','lectores','auxiliares','alfabetizacion','lenguas','arte','paises','accesible','senas'];
const lgInject=v=>{if(!LGV.includes(v))return;const view=$('.view[data-view="'+v+'"]');if(!view)return;let b=$('.lgwrap',view);const html=lgBar();if(b){b.outerHTML=html;return}const hw=$('.hubwrap',view)||$('.fz',view);const d=document.createElement('div');d.innerHTML=html;if(hw)hw.after(d.firstChild);else view.prepend(d.firstChild)};
const lgDlg=()=>{const z=$('#lgdlg');z.innerHTML='<div class="srbox"><div class="srhead"><h2 class="srt" id="lgt">'+t12('Idioma y país')+'</h2><button type="button" class="tb" data-act="lgx" aria-label="'+t12('Cerrar')+'">✕</button></div>'
 +'<label class="lgf"><span>'+t12('Idioma de la interfaz')+'</span><select id="lgui">'+I18L.map((c,i)=>'<option value="'+c+'"'+((S.ui||'es')===c?' selected':'')+'>'+I18NAME[i]+'</option>').join('')+'</select></label>'
 +'<label class="lgf"><span>'+t12('Tu lengua')+'</span><select id="lgl1">'+CL.map(l=>'<option value="'+l.id+'"'+(S.lang===l.id?' selected':'')+'>'+l.n+' · '+l.nat+'</option>').join('')+'</select></label>'
 +'<label class="lgf"><span>'+t12('Tu país')+'</span><select id="lgpa"><option value="">—</option>'+LECT.map(g=>'<option value="'+g.id+'"'+(S.pais===g.id?' selected':'')+'>'+g.n+'</option>').join('')+'</select></label>'
 +'<label class="lgck"><input type="checkbox" id="lgxp"'+(S.xpl?' checked':'')+'> '+t12('Explicaciones en tu idioma')+'</label><p class="mini">Con esta opción aparece un botón 🌐 en las explicaciones. La traducción es automática: la hace tu navegador (Chrome de escritorio) o, si no puede, se abre en Google Traductor. Los textos y ejercicios de español no se traducen.</p>'
 +'<p class="row"><button type="button" class="btn" data-act="lgok">'+t12('Aplicar')+'</button></p></div>'};
const lgOpen=()=>{const z=$('#lgdlg');lgDlg();z.hidden=false;document.body.classList.add('srop');$('#lgui').focus()};
const lgClose=()=>{const z=$('#lgdlg');if(!z||z.hidden)return;z.hidden=true;document.body.classList.remove('srop');const b=$('.lgb');if(b)b.focus({preventScroll:true})};
