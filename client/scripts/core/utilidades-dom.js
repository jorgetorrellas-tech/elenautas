/* ELEnautas · Atajos para el DOM ($, $$), enlaces de búsqueda y escape de HTML */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const ws=q=>'https://es.wikisource.org/w/index.php?search='+encodeURIComponent(q);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const VF=['Verdadero','Falso'];
const EMBED=/^https?:$/.test(location.protocol)&&!/claude|anthropic/i.test(location.hostname);
