/* ELEnautas · Marca: nombre, redes sociales, aviso de copyright y marca de agua de los materiales */
/* Las redes llevan el mismo nombre que la web (@elenautas). La marca de agua se construye con LOGOMONO
   (components/logo.js), así cambia sola si cambia el logotipo. */
const MARCA={nombre:'ELEnautas',web:'elenautas.com',correo:'info@elenautas.com',usuario:'@elenautas',
 ig:'https://www.instagram.com/elenautas/',tt:'https://www.tiktok.com/@elenautas',desde:2026};
const maAnio=()=>{const y=new Date().getFullYear();return y>MARCA.desde?MARCA.desde+'–'+y:String(MARCA.desde)};
const maCopy=()=>'© '+maAnio()+' ELEnautas';
const MA29IG='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.3" fill="currentColor"/></svg>';
const MA29TT='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 3h3a4 4 0 0 0 4 4v3a7 7 0 0 1-4-1.3V15a6 6 0 1 1-6-6v3.2A2.8 2.8 0 1 0 14 15Z" fill="currentColor"/></svg>';
/* enlaces a las redes: con texto visible, porque los iconos solos se entienden peor */
const maRedes=()=>'<a class="maig" href="'+MARCA.ig+'" target="_blank" rel="noopener me" aria-label="ELEnautas en Instagram, '+MARCA.usuario+'">'+MA29IG+'<span>Instagram</span></a><a class="matt" href="'+MARCA.tt+'" target="_blank" rel="noopener me" aria-label="ELEnautas en TikTok, '+MARCA.usuario+'">'+MA29TT+'<span>TikTok</span></a>';
/* pie de cada ficha impresa */
const maPie=()=>'<footer class="pcopy"><span>'+maCopy()+' · '+MARCA.web+'</span><span>Instagram y TikTok: '+MARCA.usuario+'</span></footer>';
/* mosaico de la marca de agua (SVG en data URI): logotipo en una tinta y «© ELEnautas», muy tenues y girados */
const maWMSVG=(col)=>{col=col||'#151a33';const m=(typeof LOGOMONO==='string'?LOGOMONO:'').replace(/currentColor/g,col);
 return '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="220" viewBox="0 0 300 220"><g opacity=".07" transform="rotate(-18 150 110)"><g transform="translate(34 70) scale(1.15)">'+m+'</g><text x="118" y="118" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="700" fill="'+col+'">© ELEnautas</text></g></svg>'};
const maWMURI=col=>'data:image/svg+xml,'+encodeURIComponent(maWMSVG(col));
/* marca de agua para incrustar dentro de un SVG (infografías): un patrón por encima del contenido */
const maWMDefs=id=>{const m=(typeof LOGOMONO==='string'?LOGOMONO:'').replace(/currentColor/g,'#151a33');return '<defs><pattern id="'+id+'" width="300" height="220" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><g opacity=".055"><g transform="translate(34 70) scale(1.15)">'+m+'</g><text x="118" y="118" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="700" fill="#151a33">© ELEnautas</text></g></pattern></defs>'};
/* añade el pie con © a cada ficha de la zona de impresión */
const maPapers=z=>{if(!z)return;z.querySelectorAll('.paper').forEach(p=>{if(!p.querySelector(':scope>.pcopy'))p.insertAdjacentHTML('beforeend',maPie())})};
const maInit=()=>{try{document.documentElement.style.setProperty('--wm','url("'+maWMURI()+'")')}catch(e){}
 document.querySelectorAll('.ma-anio').forEach(e=>{e.textContent=maAnio()})};
maInit();
