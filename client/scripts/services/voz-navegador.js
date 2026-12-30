/* ELEnautas · Voces del navegador: detección y calidad */
const hasTTS='speechSynthesis' in window;
/* ===== Voz: la más natural disponible ===== */
const FEMV=/elvira|ximena|paloma|dalia|elena|m[oó]nica|marisol|paulina|laura|helena|sabina|luc[ií]a|esperanza|abril|irene|estrella|larissa|triana|vera|camila|candela|carlota|isabel|lola|sof[ií]a|valentina|renata|catalina|beatriz|carmen|marta|nuria|soledad|salom[eé]|female|mujer|^google/i;
const MASV=/[aá]lvaro|jorge|gerardo|pablo|ra[uú]l|diego|arnau|dar[ií]o|el[ií]as|\bnil\b|sa[uú]l|\bteo\b|tom[aá]s|andr[eé]s|juan|carlos|alonso|emilio|federico|luciano|liberto|yago|mateo|enrique|jos[eé]|rodrigo|antonio|alberto|alejandro|manuel|miguel|male\b|hombre/i;
const vgen=v=>FEMV.test(v.name)?'f':(MASV.test(v.name)?'m':'');
const vq=v=>{const n=v.name;let s=0;
 if(/natural|neural|premium|enhanced|mejorad|siri|wavenet|studio|journey|polyglot/i.test(n))s+=60;else if(/online/i.test(n))s+=50;
 if(/google/i.test(n))s+=42;if(v.localService===false)s+=8;
 if(/^es[-_]ES/i.test(v.lang))s+=12;else if(/^es[-_](MX|US|419|AR|CO)/i.test(v.lang))s+=6;
 if(/eloquence|espeak|compact|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley/i.test(n))s-=40;
 if(/^microsoft (helena|laura|pablo|sabina|raul|hilda)\b/i.test(n)&&!/online|natural/i.test(n))s-=15;
 return s};
const curVoice=()=>{if(!VO.length)return null;if(S.vn){const v=VO.find(x=>x.name===S.vn);if(v)return v}const g=S.vg||'f',c=VO.filter(v=>vgen(v)===g);return (c.length&&vq(c[0])>=vq(VO[0])-25)?c[0]:VO[0]};
