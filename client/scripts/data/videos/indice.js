/* ELEnautas · Vídeos: lista de guiones
   Cada archivo data/videos/guiones-<nivel>.js añade sus guiones con VID.push({...}).
   El nombre VID ya existe: data/lecturas/autores.js lo usa para los vídeos de apoyo de las lecturas (un objeto con
   una clave por lectura). Para no tocar ninguno de los dos, ese objeto recibe aquí un método push oculto (no enumerable,
   así que no aparece al recorrer sus claves) que guarda los guiones en VID34, la lista que lee la sección de vídeos.
   Si algún día VID deja de existir, VID pasa a ser directamente esta lista.
   Formato de cada guion: id ('vid-a1-genero'), lv, tema, pcic, rel (rutas de la plataforma), gancho,
   largo y corto ({dur:'4:40', escenas:[{s, quien, dice, pantalla, visual}]}), yt, social, miniatura y quiz. */
const VID34=[];
if(typeof VID==='undefined')window.VID=VID34;
else if(VID&&!Array.isArray(VID)){try{Object.defineProperty(VID,'push',{value:function(){return VID34.push.apply(VID34,arguments)},enumerable:false,configurable:true,writable:true})}catch(e){}}
