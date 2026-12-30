/* ELEnautas · Compartir en redes y por correo */
/* ===== v20 · Compartir: WhatsApp, Instagram, TikTok, X, Facebook, Gmail, Telegram, correo y el menú del móvil ===== */
const shUrl=()=>{const c=document.querySelector('link[rel=canonical]');let u=c&&c.href?c.href:'';if(!u&&/^https?:/.test(location.href)&&!/claudeusercontent|localhost|127\.0\.0\.1/.test(location.host))u=location.href;return u};
const shTitle=()=>{const h=document.querySelector('.view:not([hidden]) h1');return (h?h.textContent.trim():document.title).replace(/\s+/g,' ').slice(0,120)};
const shText=(t,u)=>(t||shTitle())+' · ELEnautas, recursos gratuitos para aprender y enseñar español'+(u?' '+u:'');
const SHN=[
 ['wa','WhatsApp','#25d366','💬',(t,u)=>'https://wa.me/?text='+encodeURIComponent(shText(t,u))],
 ['ig','Instagram','#c13584','📸',null],
 ['tt','TikTok','#111111','🎵',null],
 ['x','X (Twitter)','#14171a','𝕏',(t,u)=>'https://twitter.com/intent/tweet?text='+encodeURIComponent((t||shTitle())+' · ELEnautas')+(u?'&url='+encodeURIComponent(u):'')],
 ['fb','Facebook','#1877f2','f',(t,u)=>u?'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u):'https://www.facebook.com/'],
 ['gm','Gmail','#d93025','✉️',(t,u)=>'https://mail.google.com/mail/?view=cm&fs=1&su='+encodeURIComponent((t||shTitle())+' · ELEnautas')+'&body='+encodeURIComponent(shText(t,u))],
 ['tg','Telegram','#229ed9','✈️',(t,u)=>'https://t.me/share/url?url='+encodeURIComponent(u||'')+'&text='+encodeURIComponent((t||shTitle())+' · ELEnautas')],
 ['ml','Correo','#5b3cc4','📧',(t,u)=>'mailto:?subject='+encodeURIComponent((t||shTitle())+' · ELEnautas')+'&body='+encodeURIComponent(shText(t,u))]];
const shCopy=async txt=>{try{await navigator.clipboard.writeText(txt);return true}catch(e){try{const a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();return ok}catch(e2){return false}}};
const shOpen=(t,img)=>{const u=shUrl();let d=document.getElementById('sh20');if(!d){d=document.createElement('div');d.id='sh20';d.className='sh20';document.body.appendChild(d)}
 d.dataset.t=t||'';d.dataset.img=img||'';
 d.innerHTML='<div class="sh20in" role="dialog" aria-modal="true" aria-labelledby="sh20h"><button type="button" class="sh20x" data-act="sh-x" aria-label="Cerrar">✕</button><h2 id="sh20h" class="h3">📤 Compartir</h2><p class="mini">'+esc(t||shTitle())+'</p>'
  +'<div class="sh20g">'+SHN.map(n=>'<button type="button" data-act="sh-go" data-n="'+n[0]+'" style="--c:'+n[2]+'"><span aria-hidden="true">'+n[3]+'</span>'+n[1]+'</button>').join('')+'<button type="button" data-act="sh-copy" style="--c:#34385a"><span aria-hidden="true">🔗</span>Copiar enlace</button>'+(navigator.share?'<button type="button" data-act="sh-native" style="--c:#0f8a4c"><span aria-hidden="true">📱</span>Más opciones</button>':'')+'</div>'
  +'<p class="mini sh20n" aria-live="polite">'+(u?'Enlace: '+esc(u):'Esta copia de ELEnautas no tiene una dirección pública: compartimos el título y el nombre de la web. Cuando la publiques, el enlace se añadirá solo.')+'</p>'
  +'<p class="mini">Instagram y TikTok no permiten publicar enlaces desde otra web: copiamos el texto y el enlace para que los pegues en tu historia, en tu biografía o en la descripción del vídeo, y abrimos la aplicación. En el móvil, «Más opciones» abre el menú de compartir del sistema'+(img?', que también puede enviar la imagen de la infografía':'')+'.</p></div>';
 d.hidden=false;const f=d.querySelector('button[data-act="sh-go"]');if(f)f.focus()};
const shNote=m=>{const n=document.querySelector('#sh20 .sh20n');if(n)n.textContent=m};
const v20sh=(a,b)=>{
 if(a==='sh-open'){shOpen(b.dataset.t||'',b.dataset.img||'');return true}
 if(a==='sh-x'){const d=document.getElementById('sh20');if(d)d.hidden=true;return true}
 const d=document.getElementById('sh20');const t=d?d.dataset.t:'',u=shUrl();
 if(a==='sh-copy'){shCopy(shText(t,u)).then(ok=>shNote(ok?'Copiado: ya puedes pegarlo donde quieras.':'No se ha podido copiar: selecciona el texto a mano.'));return true}
 if(a==='sh-native'){const img=d&&d.dataset.img;(async()=>{try{const data={title:(t||shTitle())+' · ELEnautas',text:shText(t,''),url:u||undefined};
   if(img&&typeof igBlob==='function'){const bl=await igBlob(img);if(bl){const f=new File([bl],'elenautas-infografia.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))data.files=[f]}}
   await navigator.share(data)}catch(e){}})();return true}
 if(a==='sh-go'){const n=SHN.find(x=>x[0]===b.dataset.n);if(!n)return true;
  if(!n[4]){shCopy(shText(t,u)).then(()=>{shNote('Texto y enlace copiados. Pégalos en '+n[1]+'.');window.open(n[0]==='ig'?'https://www.instagram.com/':'https://www.tiktok.com/upload','_blank','noopener')});return true}
  window.open(n[4](t,u),'_blank','noopener');return true}
 return false};
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){const d=document.getElementById('sh20');if(d&&!d.hidden)d.hidden=true}});
document.addEventListener('click',ev=>{const d=document.getElementById('sh20');if(d&&!d.hidden&&ev.target===d)d.hidden=true});
