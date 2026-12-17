(function(){
/* MailAmericas Operaciones — íconos e ilustraciones
   Íconos de interfaz e ilustraciones de MailAmericas Operaciones.
   En este sistema: window.MAOps = { I, TEAM_ICONS, illustrations }
   Todos los íconos usan stroke="currentColor": se colorean con la propiedad CSS color. */

/* Íconos entregados por el equipo (viewBox 36×36; mostrarlos a 30px en botones de acción) */
const ICON_ASSIGN = `<svg width="16" height="16" viewBox="0 0 36 36" fill="none"><path d="M21.3333 23.8333H26.3333M23.8333 21.3333V26.3333M13 25.5V23.8333C13 22.9493 13.3512 22.1014 13.9763 21.4763C14.6014 20.8512 15.4493 20.5 16.3333 20.5H19.6667M14.6667 13.8333C14.6667 14.7174 15.0179 15.5652 15.643 16.1904C16.2681 16.8155 17.1159 17.1667 18 17.1667C18.8841 17.1667 19.7319 16.8155 20.357 16.1904C20.9821 15.5652 21.3333 14.7174 21.3333 13.8333C21.3333 12.9493 20.9821 12.1014 20.357 11.4763C19.7319 10.8512 18.8841 10.5 18 10.5C17.1159 10.5 16.2681 10.8512 15.643 11.4763C15.0179 12.1014 14.6667 12.9493 14.6667 13.8333Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICON_LOCK = `<svg width="16" height="16" viewBox="0 0 36 36" fill="none"><path d="M14.6665 17.1667V13.8333C14.6665 12.9493 15.0177 12.1014 15.6428 11.4763C16.2679 10.8512 17.1158 10.5 17.9998 10.5C18.8839 10.5 19.7317 10.8512 20.3569 11.4763C20.982 12.1014 21.3332 12.9493 21.3332 13.8333V17.1667M12.1665 18.8333C12.1665 18.3913 12.3421 17.9674 12.6547 17.6548C12.9672 17.3423 13.3911 17.1667 13.8332 17.1667H22.1665C22.6085 17.1667 23.0325 17.3423 23.345 17.6548C23.6576 17.9674 23.8332 18.3913 23.8332 18.8333V23.8333C23.8332 24.2754 23.6576 24.6993 23.345 25.0118C23.0325 25.3244 22.6085 25.5 22.1665 25.5H13.8332C13.3911 25.5 12.9672 25.3244 12.6547 25.0118C12.3421 24.6993 12.1665 24.2754 12.1665 23.8333V18.8333ZM17.1665 21.3333C17.1665 21.5543 17.2543 21.7663 17.4106 21.9226C17.5669 22.0789 17.7788 22.1667 17.9998 22.1667C18.2209 22.1667 18.4328 22.0789 18.5891 21.9226C18.7454 21.7663 18.8332 21.5543 18.8332 21.3333C18.8332 21.1123 18.7454 20.9004 18.5891 20.7441C18.4328 20.5878 18.2209 20.5 17.9998 20.5C17.7788 20.5 17.5669 20.5878 17.4106 20.7441C17.2543 20.9004 17.1665 21.1123 17.1665 21.3333Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICON_LIST = `<svg width="16" height="16" viewBox="0 0 36 36" fill="none"><path d="M13.8333 14.6663H22.1667M13.8333 17.9997H22.1667M13.8333 21.333H22.1667M10.5 12.9997C10.5 12.5576 10.6756 12.1337 10.9882 11.8212C11.3007 11.5086 11.7246 11.333 12.1667 11.333H23.8333C24.2754 11.333 24.6993 11.5086 25.0118 11.8212C25.3244 12.1337 25.5 12.5576 25.5 12.9997V22.9997C25.5 23.4417 25.3244 23.8656 25.0118 24.1782C24.6993 24.4907 24.2754 24.6663 23.8333 24.6663H12.1667C11.7246 24.6663 11.3007 24.4907 10.9882 24.1782C10.6756 23.8656 10.5 23.4417 10.5 22.9997V12.9997Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICON_PRINT = `<svg width="16" height="16" viewBox="0 0 36 36" fill="none"><path d="M22.1667 22.1667H23.8333C24.2754 22.1667 24.6993 21.9911 25.0118 21.6785C25.3244 21.366 25.5 20.942 25.5 20.5V17.1667C25.5 16.7246 25.3244 16.3007 25.0118 15.9882C24.6993 15.6756 24.2754 15.5 23.8333 15.5H12.1667C11.7246 15.5 11.3007 15.6756 10.9882 15.9882C10.6756 16.3007 10.5 16.7246 10.5 17.1667V20.5C10.5 20.942 10.6756 21.366 10.9882 21.6785C11.3007 21.9911 11.7246 22.1667 12.1667 22.1667H13.8333M22.1667 15.5V12.1667C22.1667 11.7246 21.9911 11.3007 21.6785 10.9882C21.366 10.6756 20.942 10.5 20.5 10.5H15.5C15.058 10.5 14.634 10.6756 14.3215 10.9882C14.0089 11.3007 13.8333 11.7246 13.8333 12.1667V15.5M13.8333 20.5C13.8333 20.058 14.0089 19.634 14.3215 19.3215C14.634 19.0089 15.058 18.8333 15.5 18.8333H20.5C20.942 18.8333 21.366 19.0089 21.6785 19.3215C21.9911 19.634 22.1667 20.058 22.1667 20.5V23.8333C22.1667 24.2754 21.9911 24.6993 21.6785 25.0118C21.366 25.3244 20.942 25.5 20.5 25.5H15.5C15.058 25.5 14.634 25.3244 14.3215 25.0118C14.0089 24.6993 13.8333 24.2754 13.8333 23.8333V20.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* ================= ICONOS DE INTERFAZ ================= */
const svg = (d, s=20, sw=1.75) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  back:  s=>svg('<path d="m15 18-6-6 6-6"/>', s||24, 2.2),
  chl:   s=>svg('<path d="m15 18-6-6 6-6"/>', s||16, 2),
  chr:   s=>svg('<path d="m9 18 6-6-6-6"/>', s||16, 2),
  menu:  s=>svg('<path d="M4 6h16M4 12h16M4 18h16"/>', s||22, 2.2),
  bell:  s=>`<svg width="${s||24}" height="${s||24}" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2.5a6 6 0 0 0-6 6v4.2L4.3 16a1 1 0 0 0 .9 1.5h13.6a1 1 0 0 0 .9-1.5L18 12.7V8.5a6 6 0 0 0-6-6Zm-2.6 16.2a2.7 2.7 0 0 0 5.2 0Z"/></svg>`,
  gear:  s=>`<svg width="${s||24}" height="${s||24}" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path fill-rule="evenodd" d="M10.3 2h3.4l.5 2.6c.6.2 1.2.5 1.7.9l2.5-.9 1.7 2.9-2 1.7a7 7 0 0 1 0 1.9l2 1.7-1.7 2.9-2.5-.9c-.5.4-1.1.7-1.7.9l-.5 2.6h-3.4l-.5-2.6a7 7 0 0 1-1.7-.9l-2.5.9-1.7-2.9 2-1.7a7 7 0 0 1 0-1.9l-2-1.7 1.7-2.9 2.5.9c.5-.4 1.1-.7 1.7-.9ZM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z" transform="translate(0 1.5)"/></svg>`,
  plus:  s=>svg('<path d="M12 5v14M5 12h14"/>', s||18, 1.8),
  cube:  s=>svg('<path d="M12 3 4 7.5v9L12 21l8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.3l8 4.4"/>', s||18, 1.6),
  cal:   s=>svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M16 3v4M8 3v4M4 10h16"/>', s||16, 1.6),
  scan:  s=>svg('<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="11.5" cy="11.5" r="3"/><path d="m16 16-2.3-2.3"/>', s||18, 1.6),
  search:s=>svg('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4"/>', s||18, 2),
  x:     s=>svg('<path d="M18 6 6 18M6 6l12 12"/>', s||20, 2),
  eye:   s=>svg('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.6"/>', s||16, 1.7),
  lock:  s=>svg('<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.7" r=".9" fill="currentColor"/>', s||16, 1.8),
  archive:s=>svg('<rect x="3.5" y="4.5" width="17" height="4" rx="1"/><path d="M5 8.5v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9M10 12h4"/>', s||14, 1.8),
  box:   s=>svg('<path d="M12 3 4 7.5v9L12 21l8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>', s||14, 1.8),
  box3d: s=>svg('<path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9Z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9M7.8 5.2l8.5 4.6v3.8"/>', s||22, 1.7),
  warn:  s=>`<svg width="${s||30}" height="${s||30}" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 3.9 2.4 17.6A2 2 0 0 0 4.1 20.6h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" fill="currentColor"/><path d="M12 9v4.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="16.8" r="1.2" fill="#fff"/></svg>`,
  user:  s=>svg('<circle cx="12" cy="8" r="3.5"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>', s||20, 1.7),
  weight:s=>svg('<circle cx="12" cy="6.5" r="2.3"/><path d="M7.5 9.5h9l2.3 10H5.2Z"/>', s||20, 1.7),
  up:    s=>svg('<path d="M12 19V5M6 11l6-6 6 6"/>', s||13, 2.4),
};

const BRAND_MARK = `<svg width="18" height="19" viewBox="0 0 18 19" aria-hidden="true"><path d="M3 4h10.5v13" fill="none" stroke="#8cc63f" stroke-width="2.2"/><path d="M7 1h9.5v13" fill="none" stroke="#8cc63f" stroke-width="2.2"/></svg>`;

function barcodeSVG(){
  const bars = [3,1,2,1,3,1,1,2,1,3,2,1,1,3,1,2,1,1,3,1];
  let x=14, out="";
  bars.forEach((w,i)=>{ if(i%2===0){ out+=`<rect x="${x}" y="16" width="${w*1.6}" height="68" fill="#94a3b8"/>`; } x+=w*1.6+1.4; });
  return `<svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#64748b" stroke-width="1.6"><path d="M4 18V8a4 4 0 0 1 4-4h10M82 4h10a4 4 0 0 1 4 4v10M96 82v10a4 4 0 0 1-4 4H82M18 96H8a4 4 0 0 1-4-4V82"/></g>${out}</svg>`;
}

/* Cajas isométricas (ilustración genérica) */
function isoBox(x,y,s,h){
  const top=`${x},${y} ${x+s},${y+s/2} ${x},${y+s} ${x-s},${y+s/2}`;
  const left=`${x-s},${y+s/2} ${x},${y+s} ${x},${y+s+h} ${x-s},${y+s/2+h}`;
  const right=`${x},${y+s} ${x+s},${y+s/2} ${x+s},${y+s/2+h} ${x},${y+s+h}`;
  const tape=`<path d="M${x-s/2},${y+s/4} L${x+s/2},${y+3*s/4} L${x+s/2},${y+3*s/4+h}" fill="none" stroke="#3b4454" stroke-width="${Math.max(2,s/7)}" stroke-linejoin="round"/>`;
  const label=`<polygon points="${x-s*0.78},${y+s*0.75} ${x-s*0.42},${y+s*0.93} ${x-s*0.42},${y+s*0.93+h*0.28} ${x-s*0.78},${y+s*0.75+h*0.28}" fill="#fff" opacity=".9"/>`;
  return `<polygon points="${top}" fill="#f6c690"/><polygon points="${left}" fill="#e9a55e"/><polygon points="${right}" fill="#cf8a45"/>${tape}${label}`;
}
function boxesSVG(w=130){
  return `<svg width="${w}" height="${w*1.05}" viewBox="0 0 130 136" aria-hidden="true">
    <polygon points="20,122 70,98 130,126 80,150" fill="#4b5563" opacity=".85"/>
    ${isoBox(52,60,30,34)}${isoBox(96,70,28,36)}${isoBox(75,90,24,26)}${isoBox(88,10,32,34)}${isoBox(58,30,22,22)}
  </svg>`;
}
function trolleySVG(){
  return `<svg width="104" height="100" viewBox="0 0 104 100" aria-hidden="true">
    <path d="M86 12v62" stroke="#3b4454" stroke-width="4" stroke-linecap="round"/>
    <polygon points="8,72 52,52 96,72 52,92" fill="#475569"/>
    <circle cx="18" cy="84" r="5" fill="#1f2937"/><circle cx="52" cy="96" r="5" fill="#1f2937"/><circle cx="88" cy="82" r="5" fill="#1f2937"/>
    ${isoBox(34,38,18,20)}${isoBox(66,38,20,22)}${isoBox(50,16,20,20)}${isoBox(56,0,16,14)}
  </svg>`;
}

/* Caja de madera (warning de serie) */
function crateSVG(){
  const slats = (x0,y0,dx,dy,n,step,len,ang)=>{ let o=""; for(let i=0;i<n;i++){ o+=`<path d="M${x0+i*step*ang[0]},${y0+i*step*ang[1]} l${dx*len},${dy*len}" stroke="#a8662f" stroke-width="1.6"/>`; } return o; };
  return `<svg width="128" height="142" viewBox="0 0 128 142" aria-hidden="true">
    <polygon points="64,6 122,36 64,66 6,36" fill="#e8b27a"/>
    <polygon points="6,36 64,66 64,136 6,106" fill="#d8935a"/>
    <polygon points="64,66 122,36 122,106 64,136" fill="#c47d42"/>
    <g opacity=".75">${slats(20,29,1,.52,6,8,44,[1,.5])}</g>
    <g fill="none" stroke="#b36a2c" stroke-width="5" stroke-linejoin="round">
      <polygon points="64,6 122,36 64,66 6,36"/><polygon points="6,36 64,66 64,136 6,106"/><polygon points="64,66 122,36 122,106 64,136"/>
      <path d="M10,42 L60,130"/><path d="M118,42 L68,130"/>
    </g>
    <g stroke="#9c5a24" stroke-width="1.4" opacity=".7">
      ${[0,1,2,3,4,5].map(i=>`<path d="M${16+i*8},${47+i*4} v52"/>`).join("")}
      ${[0,1,2,3,4,5].map(i=>`<path d="M${112-i*8},${47+i*4} v52"/>`).join("")}
    </g>
  </svg>`;
}
/* Paquete con etiqueta (panel de escaneo de Expedición) */
function parcelSVG(){
  const bars=[2,1,1,2,1,3,1,1,2,1,1,2,3,1,1,2].map((w,i)=>`<rect x="${i*3.2}" y="0" width="${w*.9}" height="11" fill="#1f2937"/>`).join("");
  return `<svg width="126" height="118" viewBox="0 0 126 118" aria-hidden="true">
    <polygon points="0,26 76,0 126,24 126,118 0,118" fill="#c9884a"/>
    <polygon points="0,26 76,0 126,24 52,54" fill="#e3a867"/>
    <polygon points="52,54 126,24 126,118 52,118" fill="#b8753a"/>
    <path d="M26,16 L100,48 L100,76" stroke="#374151" stroke-width="10" fill="none"/>
    <g transform="translate(46,6) rotate(24)"><rect width="58" height="22" rx="2" fill="#fff"/><g transform="translate(5,5)">${bars}</g></g>
  </svg>`;
}


const TEAM_ICONS = { assign: ICON_ASSIGN, lock: ICON_LOCK, list: ICON_LIST, print: ICON_PRINT };
const illustrations = { boxes: boxesSVG, trolley: trolleySVG, crate: crateSVG, parcel: parcelSVG, barcode: barcodeSVG, brandMark: BRAND_MARK };
if (typeof window !== 'undefined') window.MAIcons = { I, TEAM_ICONS, illustrations };
window.MAOps = { I: I, TEAM_ICONS: TEAM_ICONS, illustrations: illustrations };
})();
