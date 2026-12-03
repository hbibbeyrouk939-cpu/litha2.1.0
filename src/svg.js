let instanceCounter=0;
export const nextUid=(p='litha')=>`${p}-${++instanceCounter}`;

const iconSvg=(c,s,b)=>`<svg${c?` class="${c}"`:''}${s?` width="${s}" height="${s}"`:''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;

export const ECO_ICONS={
  cup:iconSvg('eco-icon',0,'<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9zm11 1h2a2.5 2.5 0 0 1 0 5h-2M8.5 5.5c0-1 .8-1.5.8-2.5M12 5.5c0-1 .8-1.5.8-2.5"/>'),
  wood:iconSvg('eco-icon',0,'<path d="M12 3c3.5 3.6 5.5 6.7 5.5 10a5.5 5.5 0 1 1-11 0C6.5 9.7 8.5 6.6 12 3zm0 9v6m-2.5-2.5L12 13l2.5 2.5"/>'),
  sail:iconSvg('eco-icon',0,'<path d="M12 3v13m0-12 7 10h-7m0-7-6 7h6M4 18c2.2 1.8 4.4 1.8 6.6 0 2.2 1.8 4.4 1.8 6.6 0 1 .8 1.9 1.2 2.8 1.2"/>'),
  leaf:iconSvg('eco-icon',0,'<path d="M6 20c0-8 5-14 14-15-1 9-6 15-14 15zm0 0 7-7"/>'),
  handshake:iconSvg('eco-icon',0,'<circle cx="12" cy="12" r="9"/><path d="M7.5 12.5 10 10l2 1.8 2.5-2.3 2 2m-7 3L12 16l4-3.5"/>'),
};

export const DEFAULT_ECO_TIPS=[
  {icon:'wood',text:'Torréfaction aux granulés de bois en France (−70 % de CO₂, source Litha Espresso).'},
  {icon:'sail',text:'Cafés verts de Colombie importés en voilier-cargo bas-carbone.'},
  {icon:'cup',text:'Recettes co-créées avec Vincent Ballot, Meilleur Ouvrier de France Torréfacteur.'},
  {icon:'leaf',text:'Emballages biosourcés, démarche RSE & éco-conception (Think+).'},
  {icon:'handshake',text:'Rémunération équitable des producteurs · Made with respect.'},
];

export const DEFAULT_FUN_TIPS=[
  {icon:'cup',text:'Injection de 9 bars de pression sur le serveur…'},
  {icon:'cup',text:'0 bug détecté, 100 % arabica compilé dans le DOM.'},
  {icon:'cup',text:'Sans caféine, ce composant risque de passer en mode veille.'},
  {icon:'cup',text:'Extraction plus rapide qu’un npm install… promis !'},
];

const SND='<path d="M11 5 6 9H3v6h3l5 4V5z"/>';
export const SOUND_ICON_OFF=iconSvg('',18,`${SND}<path d="m22 9-6 6m0-6 6 6"/>`);
export const SOUND_ICON_ON=iconSvg('',18,`${SND}<path d="M15.5 8.5a5 5 0 0 1 0 7m3.3-9.7a9 9 0 0 1 0 12.4"/>`);

const OG='M129.5 172h61l-9 59q-1.3 5-8 5h-27q-6.7 0-8-5Z';
const IG='M134.5 176h51l-8 48q-1.2 6-8 6h-19q-6.8 0-8-6Z';
const stp=a=>a.map(([o,c,p])=>`<stop offset="${o}%" stop-color="${c}"${p!==undefined?` stop-opacity="${p}"`:''}/>`).join('');
const lg=(id,d,a)=>`<linearGradient id="${id}" ${d}>${stp(a)}</linearGradient>`;
const rc=a=>a.map(([x,y,w,h,r,f,e])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${r?` rx="${r}"`:''}${f?` fill="${f}"`:''}${e?` ${e}`:''}/>`).join('');

const BEANS=[[138,30,5.2,3.4,-18,'#6B3E22'],[149,32,5.4,3.5,14,'#522D17'],[160,29,5.2,3.4,-10,'#7A482A'],[171,32,5.4,3.5,20,'#5B331B'],[182,30,5,3.3,-15,'#6F4124'],[144,24,4.6,3,12,'#754528'],[156,23,4.8,3,-22,'#5B331B'],[168,24,4.6,3,8,'#6D4024'],[178,24,4.4,2.8,-12,'#4F2B16']].map(([x,y,a,b,r,f])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})" fill="${f}"/>`).join('');
const DOTS=[[149,63,'espresso'],[162,63,'lungo'],[149,74,'cappuccino'],[162,74],[149,85],[162,85]].map(([x,y,d])=>`<rect class="screen-dot"${d?` data-drink="${d}"`:''} x="${x}" y="${y}" width="9" height="8" rx="1.5"/>`).join('');
const BODY_A=rc([[93,42,4,198,0,'#2A302D','fill-opacity=".5"'],[112,39,96,203,3,'#F6F7F4'],[202,39,6,203,2,'#E3E7E2'],[122,130,76,106,4,'#151D19'],[124,132,72,104,3,'#1B2520'],[127,142,2.4,90,1.2,'#A6B0AA','fill-opacity=".65"'],[125.5,146,5.4,8,1.5,'#C6CEC9']]);
const BODY_B=rc([[146,114,28,20,3,'#232826'],[153.2,132,3.6,8,1.4,'#D4DBD7'],[163.2,132,3.6,8,1.4,'#D4DBD7'],[110,236,100,7,3,'#1B211E'],[122,236,76,2.4,1.2,'#8A968F','fill-opacity=".72"']]);

const D1='x1="0" y1="0" x2="1" y2="1"',D2='x1="0" y1="0" x2="0" y2="1"',D3='x1="0" y1="0" x2="1" y2="0"';

export function buildIllustration(u){
  return `<div class="scene" data-state="idle" data-unknown="false" data-beverage="espresso" data-phase="pour" aria-hidden="true"><svg class="litha-svg" viewBox="0 0 320 264" fill="none"><defs>`+
    lg(`${u}-w`,D1,[[0,'#8C5636'],[50,'#7C4A2D'],[100,'#60361F']])+
    lg(`${u}-inox`,D3,[[0,'#1E2220'],[14,'#3A403D'],[22,'#58615C'],[30,'#2D322F'],[86,'#242826'],[94,'#474E4A'],[100,'#171A18']])+
    `<radialGradient id="${u}-led-halo" cx="50%" cy="50%" r="50%">${stp([[0,'#4ADE80','.88'],[45,'#4ADE80','.28'],[78,'#6BBF8E','.1'],[100,'#4ADE80',0]])}</radialGradient>`+
    `<clipPath id="${u}-sc"><rect x="149" y="139" width="22" height="90"/></clipPath><clipPath id="${u}-ig"><path d="${IG}"/></clipPath><clipPath id="${u}-og"><path d="${OG}"/></clipPath>`+
    lg(`${u}-sv`,D2,[[0,'#3B1E0D'],[55,'#7C441D'],[100,'#C88B44']])+
    lg(`${u}-gl`,'x1="0" y1="0" x2="1" y2=".35"',[[0,'#FFFDF5',0],[50,'#FFFDF5','.55'],[100,'#FFFDF5',0]])+
    lg(`${u}-e`,D2,[[0,'#3B1D0E'],[32,'#1E0D06'],[72,'#1A0B05'],[100,'#0E0603']])+
    lg(`${u}-crema`,D2,[[0,'#E6B882'],[58,'#C88A4B'],[100,'#75411D']])+
    lg(`${u}-foam`,D2,[[0,'#FFF9F0'],[65,'#EDD8BE'],[100,'#C88A4B']])+
    lg(`${u}-sf`,'x1="0" y1="1" x2="0" y2="0"',[[0,'#FFFDF8',0],[28,'#FFFDF8','.42'],[68,'#FFFDF8','.18'],[100,'#FFFDF8',0]])+
    lg(`${u}-gb`,D3,[[0,'#fff','.24'],[22,'#fff','.06'],[78,'#fff','.04'],[100,'#fff','.22']])+
    lg(`${u}-gr`,D3,[[0,'#fff','.55'],[16,'#fff','.08'],[84,'#fff','.06'],[100,'#fff','.42']])+
    `</defs><g class="layer-backdrop"><circle cx="160" cy="138" r="108" fill="#93A89A" fill-opacity=".88"/><rect x="88" y="34" width="144" height="208" rx="4" fill="url(#${u}-w)"/><path d="M104 34v208m18-208v208m18-208v208m40-208v208m18-208v208m18-208v208" stroke="#5A321C" stroke-opacity=".28" stroke-width="1.2"/><rect x="52" y="242" width="216" height="10" rx="5" fill="#E6EAE4" fill-opacity=".92"/><ellipse cx="160" cy="242" rx="64" ry="5" fill="#0B1410" fill-opacity=".34"/><ellipse cx="160" cy="236.5" rx="26" ry="2.6" fill="#08100C" fill-opacity=".42"/></g>`+
    `<g class="layer-hopper"><rect x="126" y="16" width="68" height="24" rx="4" fill="#231914" fill-opacity=".82" stroke="#D2DAD5" stroke-opacity=".65" stroke-width="1.2"/><g class="hopper-beans">${BEANS}</g><rect x="124" y="14" width="72" height="4" rx="2" fill="#222625"/><path d="M130 19h60" stroke="#fff" stroke-opacity=".35"/></g>`+
    `<g class="layer-machine-body"><path d="M92 42q0-3 3-3h17v203H95q-3 0-3-3Z" fill="#181C1A"/>${BODY_A}<line x1="95" y1="39.5" x2="205" y2="39.5" stroke="#fff" stroke-opacity=".22"/><g class="led-glow"><ellipse cx="132" cy="87" rx="11" ry="42" fill="url(#${u}-led-halo)"/><ellipse cx="188" cy="87" rx="11" ry="42" fill="url(#${u}-led-halo)"/>${rc([[130.4,54,2.2,66,1.1,'#4ADE80'],[187.4,54,2.2,66,1.1,'#4ADE80']])}</g><rect x="132" y="49" width="56" height="75" rx="4" fill="url(#${u}-inox)" stroke="#C6CEC9" stroke-opacity=".38" stroke-width=".9"/><line x1="135" y1="49.5" x2="185" y2="49.5" stroke="#fff" stroke-opacity=".22"/><g class="litha-led"><circle class="ldh" cx="181" cy="56" r="6" fill="url(#${u}-led-halo)"/><circle cx="181" cy="56" r="2.1" fill="#4ADE80"/><circle cx="180.3" cy="55.3" r=".7" fill="#fff" fill-opacity=".85"/></g><rect x="145" y="58" width="30" height="40" rx="3" fill="#151C18" stroke="#36423C" stroke-width=".9"/><g class="screen-drinks">${DOTS}</g><g class="screen-ready-indicator"><rect x="146.5" y="59.5" width="27" height="37" rx="2.2" fill="#0D261A" stroke="#4ADE80" stroke-width=".9"/><circle cx="160" cy="75" r="7.5" fill="#0B663A" stroke="#4ADE80" stroke-width="1.2"/><path d="M156.4 75.2l2.5 2.5 4.9-5.2" stroke="#EEF4F0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><rect x="152" y="88" width="16" height="2.4" rx="1.2" fill="#4ADE80"/></g>${BODY_B}<path d="M158 119l2-3 2 3Z" fill="#8C9791"/></g>`+
    `<g class="dual-stream-wrap" clip-path="url(#${u}-sc)"><g class="dual-stream-solid"><path class="st st-l" d="M153.6 139.5c0 24 .6 50 .7 90h1.4c.1-40 .7-66 .7-90Z" fill="url(#${u}-sv)"/><path class="st st-r" d="M163.6 139.5c0 24 .6 50 .7 90h1.4c.1-40 .7-66 .7-90Z" fill="url(#${u}-sv)"/><path class="stream-flow-ticks" d="M155 140v90m10-82v90" stroke="#E6B97A" stroke-opacity=".65" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="6 9"/></g><g class="stream-drops" fill="#8C4F24"><ellipse class="drop-a" cx="155" cy="143" rx="1.7" ry="4.2"/><ellipse class="drop-b" cx="165" cy="143" rx="1.7" ry="4.2"/></g></g>`+
    `<g class="litha-cup"><g class="layer-glass-back"><path d="${OG}" fill="url(#${u}-gb)"/><path d="${IG}" fill="#0D1410" fill-opacity=".28" stroke="#fff" stroke-opacity=".24" stroke-width=".9"/></g>`+
    `<g clip-path="url(#${u}-ig)"><g class="liquid-rise"><rect x="126" y="186" width="68" height="106" fill="url(#${u}-e)"/><g class="wave-back"><path d="M114 189q12-3 24 0t24 0 24 0 24 0 24 0v13H114Z" fill="#A86A35" fill-opacity=".55"/></g><g class="crema-layer"><g class="wave-front"><path class="crema-fill" d="M114 183q12 3 24 0t24 0 24 0 24 0 24 0v15H114Z" fill="url(#${u}-crema)"/></g></g><ellipse class="foam-dome" cx="160" cy="183" rx="26" ry="4.5" fill="url(#${u}-foam)"/><ellipse class="mn" cx="160" cy="183.5" rx="25" ry="2.6" fill="#F3D6A4" fill-opacity=".28"/><ellipse class="sr sr-l" cx="155" cy="183.5" rx="4.5" ry="1.2" fill="#E6B97A"/><ellipse class="sr sr-r" cx="165" cy="183.5" rx="4.5" ry="1.2" fill="#E6B97A"/></g></g>`+
    `<rect class="litha-glint" x="120" y="170" width="26" height="70" fill="url(#${u}-gl)" clip-path="url(#${u}-og)"/>`+
    `<g class="layer-glass-front" stroke="#fff" stroke-linecap="round"><path d="${OG}" stroke="url(#${u}-gr)" stroke-width="1.8"/><path d="M143 233.2h34" stroke-opacity=".48" stroke-width="2"/><path d="M135.5 178q2.5 24 6 47" stroke-opacity=".38" stroke-width="1.6"/><path d="M184.5 178q-2.2 23-5.5 46" stroke-opacity=".22" stroke-width="1.2"/><ellipse cx="160" cy="172" rx="30.5" ry="2.2" fill="#fff" fill-opacity=".16" stroke-opacity=".72"/><rect class="cappuccino-mark-bg" x="142.5" y="187.5" width="35" height="31.5" rx="4" fill="#132219" stroke="none"/><g class="glass-brand-mark" fill="#fff"><path d="M149 189.5c-3 7-3.8 13-1.5 15 2.3 1.4 5.1-1.5 6.5-4.2" fill="none" stroke-width="1.85"/><circle cx="155.2" cy="194.7" r=".95" stroke="none"/><path d="M155.2 197.7c-.4 3.2-.4 5.6.3 6.8m3.9-11.8l-1.2 11.8" fill="none" stroke-width="1.55"/><path d="M154.5 197.1q5.3 1.2 10.3-1.8" fill="none" stroke-width="1.35"/><path d="M164.2 192.1l-1.8 14.2m.6-5.6c1.5-2.2 3.6-2 3.4.8l-.3 3" fill="none" stroke-width="1.5"/><path d="M172.4 199.9c-2.2-1.2-4 .6-3.8 3 .2 1.9 2.6 1.6 3.8-.6l1 2" fill="none" stroke-width="1.45"/><path d="M144.5 206.7h2.5m4.5 0h9.3m3.7 0h11v11h-31Z" fill="none" stroke-width="1.05" stroke-linejoin="round"/><text x="160" y="215.1" text-anchor="middle" stroke="none" font-family="system-ui,sans-serif" font-size="6.8" font-weight="800" letter-spacing=".9">ESPRESSO</text></g></g></g>`+
    `<g class="steam-group" fill="url(#${u}-sf)"><path class="wisp wisp-1" d="M148 168c-3.2-5 2.4-9.5-.8-15-1.8-3.4 1.2-6.5 2.2-9-2.4 3.2-4.6 6.4-2.2 10.6 2.8 4.8-3 9.2.8 13.4Z"/><path class="wisp wisp-2" d="M160 167.5c3.5-5-2.5-9.5.8-14.5 1.8-3-1-6-1.8-8.5 2 3.2 4 6.4 1.6 10.2-3 4.6 2.4 8.6-.6 12.8Z"/><path class="wisp wisp-3" d="M172 168c-2.8-4.8 2.2-9-.8-14-1.6-3 1-5.8 1.8-8.2-2 3-3.8 6-1.6 9.8 2.6 4.4-2.2 8.4.6 12.4Z"/></g></svg></div>`;
}

export const buildMiniGlass=u=>`<svg class="mini-glass-svg" viewBox="0 0 28 34" fill="none" aria-hidden="true"><defs><clipPath id="${u}-mc"><path d="M5.5 6h17l-2.3 20q-.5 2.5-3.2 2.5h-6q-2.7 0-3.2-2.5Z"/></clipPath></defs><path d="M3 4h22l-3 25q-.6 2.5-3.5 2.5h-9q-2.9 0-3.5-2.5Z" fill="rgba(147,168,154,.16)" stroke="var(--bb)" stroke-width="1.3"/><g clip-path="url(#${u}-mc)"><g class="mini-liquid"><rect x="4" y="10" width="20" height="24" fill="#1A0B05"/><rect x="4" y="7" width="20" height="4.5" fill="#C88A4B"/></g></g><path d="M6.2 7l2 19" stroke="#fff" stroke-opacity=".45" stroke-width="1.1" stroke-linecap="round"/></svg>`;

const T='__lt__';
function makeCloner(fn){
  let tpl=null;
  return u=>{
    if(typeof document==='undefined')return null;
    if(!tpl){const e=document.createElement('template');e.innerHTML=fn(T);if(e.content?.cloneNode)tpl=e}
    if(!tpl)return null;
    const f=tpl.content.cloneNode(true);
    if(typeof f.querySelectorAll==='function'){
      f.querySelectorAll('[id]').forEach(n=>{if(n.id?.startsWith(T))n.id=u+n.id.slice(T.length)});
      for(const a of['fill','stroke','clip-path'])f.querySelectorAll(`[${a}*="${T}"]`).forEach(n=>{const v=n.getAttribute(a);if(v)n.setAttribute(a,v.replaceAll(T,u))});
    }
    return f;
  };
}
export const cloneIllustration=makeCloner(buildIllustration);
export const cloneMiniGlass=makeCloner(buildMiniGlass);
