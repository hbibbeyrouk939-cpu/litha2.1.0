const RM=`*,*::before,*::after{animation:none!important;transition-duration:.01ms!important}.scene[data-state="running"] .dual-stream-wrap{opacity:0!important}.scene:is([data-state="ready"],[data-state="preview"]) .steam-group{opacity:1!important;transform:none!important}.scene:is([data-state="ready"],[data-state="preview"]) .wisp{opacity:.85!important;transform:none!important}.progress-wrap[data-unknown="true"] .progress-fill{width:45%;transform:translate3d(60%,0,0)!important}`;
const rmHost=RM.split('\n').map(r=>{const i=r.indexOf('{');return r.slice(0,i).split(',').map(s=>`:host([data-reduced-motion="true"]) ${s}`).join(',')+r.slice(i)}).join('');
const styles=`:host{display:block;--s:var(--litha-paper,#FAF8F2);--s2:#F1EDE2;--ink:#132219;--mut:#3B5244;--ac:var(--litha-accent,#0B663A);--aci:#fff;--ach:#084E2C;--tg:#CBD7CF;--tb:#738A7C;--bb:#5B7566;--bh:rgba(11,102,58,.08);--dv:#D6DFD8;--g1:#22382D;--g2:#15251D;--bd:rgba(16,28,22,.78);--sh:rgba(16,28,22,.28);--e:cubic-bezier(.22,1,.36,1);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}`+
`:host([data-theme="dark"]){--s:var(--litha-paper,#101C16);--s2:#172820;--ink:#EEF4F0;--mut:#B5C8BC;--ac:var(--litha-accent,#4ADE80);--aci:#0D1A14;--ach:#6EE7A0;--tg:#24382E;--tb:#557564;--bb:#688A77;--bh:rgba(74,222,128,.12);--dv:#263B30;--g1:#182A21;--g2:#0E1913;--bd:rgba(7,13,10,.84);--sh:rgba(0,0,0,.56)}`+
`:host([data-litha-preview]){container-type:inline-size}*,*::before,*::after{box-sizing:border-box}`+
`.panel{width:min(448px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:hidden auto;padding:0;border:1px solid var(--bb);border-radius:20px;color:var(--ink);background:var(--s);box-shadow:0 24px 64px var(--sh);font:15px/1.5 inherit}`+
`.panel::backdrop{background:var(--bd)}.panel[open]{display:block;animation:lk-in .26s var(--e) both}`+
`@keyframes lk-in{from{opacity:0;transform:translate3d(0,10px,0) scale(.98)}to{opacity:1;transform:none}}`+
`.top,.brand-lockup,.top-actions,.line,.eco-bar,.action-wrap,.dock{display:flex;align-items:center}`+
`.top,.line,.action-wrap{justify-content:space-between}.line{align-items:baseline;gap:12px}`+
`.top{gap:10px;padding:10px 14px 10px 18px;border-bottom:1px solid var(--dv)}`+
`.brand-lockup{gap:9px;min-width:0}.brand-dot{width:10px;height:10px;border-radius:50%;background:var(--ac);flex:none}`+
`.brand-copy{display:flex;flex-direction:column;min-width:0;line-height:1.15}`+
`.top-brand,.top-tagline,.dock-title,.dock .dock-label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`+
`.top-brand{font:700 13px/1.15 inherit;letter-spacing:.08em;text-transform:uppercase;color:var(--ink)}`+
`.top-tagline{font:600 10.5px/1.15 inherit;letter-spacing:.09em;text-transform:uppercase;color:var(--mut)}`+
`.top-actions{gap:8px;flex:none}`+
`button{font:inherit;cursor:pointer;color:var(--ink);background:0 0;border:1px solid var(--bb);border-radius:10px;min-width:44px;min-height:44px;padding:0 12px;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background-color .18s,border-color .18s,transform .14s,color .18s}`+
`button:hover{background:var(--bh);border-color:var(--ac)}button:active{transform:translate3d(0,1px,0) scale(.97)}`+
`button:focus-visible{outline:2px solid var(--ac);outline-offset:3px;scroll-margin-block:12px}`+
`.icon-btn,.dismiss-btn.is-icon{width:44px;padding:0}.icon-btn[aria-pressed="true"]{border-color:var(--ac);color:var(--ac);background:var(--bh)}`+
`.dismiss-btn{font-size:13px;font-weight:600}.dismiss-btn.is-icon{font-size:20px;line-height:1}`+
`.scene{position:relative;display:grid;place-items:center;width:100%;aspect-ratio:320/264;max-height:280px;overflow:hidden;isolation:isolate;background:radial-gradient(ellipse at 50% 42%,var(--g1),var(--g2) 82%);--p:0;--fill-travel:48.5px}`+
`:host([data-litha-preview]) .scene{border-radius:16px;max-height:300px}.litha-svg{width:100%;height:100%;max-width:320px;display:block}`+
`.led-glow,.ldh{opacity:.42;transition:opacity .4s,transform .35s ease-out}.ldh{transform-box:fill-box;transform-origin:50% 50%}`+
`.scene[data-state="running"] :is(.led-glow,.ldh){animation:lk-led 1.4s ease-in-out infinite}`+
`.scene:is([data-state="ready"],[data-state="preview"]) .led-glow{opacity:.92;animation:none}`+
`.scene:is([data-state="ready"],[data-state="preview"]) .ldh{opacity:.95;animation:none;transform:scale(1.15)}`+
`@keyframes lk-led{0%,100%{opacity:.35;transform:scale(.82)}50%{opacity:.95;transform:scale(1.12)}}`+
`.hopper-beans,.dual-stream-wrap,.crema-layer,.wisp,.st,.sr,.litha-cup,.steam-group{transform-box:fill-box}`+
`.hopper-beans{transform-origin:center}.scene[data-state="running"][data-phase="grind"] .hopper-beans{animation:lk-gr .22s ease-in-out infinite}`+
`.scene[data-state="running"][data-phase="grind"] .layer-machine-body{animation:lk-hm 110ms linear infinite}`+
`@keyframes lk-gr{0%,100%{transform:none}35%{transform:translate3d(-.6px,.5px,0)}70%{transform:translate3d(.6px,-.4px,0)}}`+
`@keyframes lk-hm{0%,100%{transform:none}50%{transform:translate3d(.45px,-.35px,0)}}`+
`.screen-dot{fill:#3E4D45;transition:fill .25s}`+
`.scene[data-beverage="espresso"] .screen-dot[data-drink="espresso"],.scene[data-beverage="lungo"] .screen-dot[data-drink="lungo"],.scene[data-beverage="cappuccino"] .screen-dot[data-drink="cappuccino"]{fill:#4ADE80}`+
`.screen-ready-indicator{opacity:0;transition:opacity .35s}.scene[data-state="ready"] .screen-ready-indicator{opacity:1}`+
`.dual-stream-wrap{transform-origin:center bottom;opacity:0;transform:scaleY(0);transition:transform .28s cubic-bezier(.4,0,.2,1),opacity .22s}`+
`.scene[data-state="running"] .dual-stream-wrap{opacity:1;transform:scaleY(1);transform-origin:center top}`+
`.scene[data-state="ready"] .dual-stream-wrap{opacity:0;transform:scaleY(0);transform-origin:center bottom}`+
`.st{transform-origin:50% 0%}.scene[data-state="running"][data-unknown="false"] .st{animation:lk-fl 640ms ease-in-out infinite alternate}.st-r{animation-delay:-320ms}`+
`@keyframes lk-fl{0%{transform:scaleX(.86)}100%{transform:scaleX(1.08) scaleY(1.015)}}`+
`.scene[data-state="running"][data-unknown="false"] .stream-flow-ticks{animation:lk-st .42s linear infinite}`+
`@keyframes lk-st{from{transform:translate3d(0,-16px,0)}to{transform:none}}`+
`.sr{opacity:0;transform-origin:50% 50%}.scene[data-state="running"][data-unknown="false"] .sr{animation:lk-rp 560ms ease-out infinite}.sr-r{animation-delay:-280ms}`+
`@keyframes lk-rp{0%{opacity:.65;transform:scale(.55)}100%{opacity:0;transform:scale(1.65)}}`+
`.scene[data-state="running"][data-unknown="true"] .dual-stream-solid,.stream-drops{opacity:0}.scene[data-state="running"][data-unknown="true"] .stream-drops{opacity:1}`+
`.scene[data-state="running"][data-unknown="true"] .drop-a{animation:lk-dr 1.08s cubic-bezier(.55,.08,.85,.68) infinite}`+
`.scene[data-state="running"][data-unknown="true"] .drop-b{animation:lk-dr 1.08s cubic-bezier(.55,.08,.85,.68) .54s infinite}`+
`@keyframes lk-dr{0%{opacity:0;transform:scaleY(.75)}12%{opacity:1;transform:translate3d(0,5px,0)}92%{opacity:.95;transform:translate3d(0,77px,0) scaleY(1.22)}100%{opacity:0;transform:translate3d(0,82px,0) scaleY(.8)}}`+
`.liquid-rise{transform:translate3d(0,calc((1 - var(--p,0)) * var(--fill-travel)),0);transition:transform .38s var(--e)}`+
`.scene[data-state="running"][data-unknown="true"] .liquid-rise{animation:lk-sw 2.1s ease-in-out infinite}`+
`@keyframes lk-sw{0%,100%{transform:translate3d(0,39px,0)}50%{transform:translate3d(0,35px,0)}}`+
`.wave-front{animation:lk-wa 2.3s linear infinite}.wave-back{animation:lk-wb 3.1s linear infinite}`+
`.scene:is([data-state="ready"],[data-state="preview"]) :is(.wave-front,.wave-back){animation-duration:7.5s}`+
`@keyframes lk-wa{from{transform:none}to{transform:translate3d(-48px,0,0)}}@keyframes lk-wb{from{transform:translate3d(-48px,0,0)}to{transform:none}}`+
`.crema-layer{transform-origin:center top;transition:transform .45s var(--e),opacity .35s}.scene[data-beverage="espresso"] .crema-layer{transform:scaleY(1.15);opacity:.96}.scene[data-beverage="lungo"] .crema-layer{transform:scaleY(.72);opacity:.82}.scene[data-beverage="cappuccino"] .crema-layer{transform:scaleY(1.48);opacity:1}`+
`.foam-dome{opacity:0;transform-origin:center bottom;transform:translate3d(0,3px,0) scaleY(.4);transition:transform .55s var(--e),opacity .4s}.scene[data-beverage="cappuccino"] .foam-dome{opacity:.95;transform:none}`+
`.litha-cup{transform-origin:50% 100%}.scene[data-state="ready"] .litha-cup{animation:lk-set 420ms cubic-bezier(.34,1.38,.64,1) 1 both}`+
`@keyframes lk-set{0%,100%{transform:none}45%{transform:translate3d(0,1.2px,0) scale(1.012,.99)}}`+
`.litha-glint{opacity:0;transform:translate3d(-36px,0,0) skewX(-18deg)}.scene[data-state="ready"] .litha-glint{animation:lk-gl 680ms var(--e) 120ms 1 both}`+
`@keyframes lk-gl{0%{opacity:0;transform:translate3d(-36px,0,0) skewX(-18deg)}25%{opacity:1}100%{opacity:0;transform:translate3d(84px,0,0) skewX(-18deg)}}`+
`.cappuccino-mark-bg{opacity:0;transition:opacity .32s}.scene[data-beverage="cappuccino"] .cappuccino-mark-bg{opacity:clamp(0,calc((var(--p,0) - .35) * 1.5),.8)}`+
`.glass-brand-mark{opacity:clamp(.24,calc(.24 + var(--p,0) * .76),1);transition:opacity .35s}`+
`.steam-group{transform-origin:50% 100%;opacity:clamp(0,calc((var(--p,0) - .42) * 1.75),1);transition:opacity .85s,transform .6s var(--e)}`+
`.scene[data-state="ready"] .steam-group{opacity:1;transform:scale(1.12)}.scene[data-state="preview"] .steam-group{opacity:1}.scene[data-unknown="true"] .steam-group{opacity:0}`+
`.wisp{transform-origin:50% 100%;opacity:0}`+
`.scene:is([data-state="running"],[data-state="ready"],[data-state="preview"]) .wisp-1{animation:lk-sm 3.1s cubic-bezier(.37,0,.63,1) infinite}`+
`.scene:is([data-state="running"],[data-state="ready"],[data-state="preview"]) .wisp-2{animation:lk-sm 3.7s cubic-bezier(.37,0,.63,1) -1.2s infinite}`+
`.scene:is([data-state="running"],[data-state="ready"],[data-state="preview"]) .wisp-3{animation:lk-sm 2.8s cubic-bezier(.37,0,.63,1) -2.1s infinite}`+
`@keyframes lk-sm{0%{opacity:0;transform:translate3d(0,3px,0) scale(.76,.84) skewX(-3deg)}25%{opacity:.82;transform:translate3d(1.5px,-1px,0) scale(.98,1.02) skewX(2deg)}70%{opacity:.46;transform:translate3d(-2px,-4px,0) scale(1.12,1.08) skewX(-2deg)}100%{opacity:0;transform:translate3d(1.5px,-6px,0) scale(1.22,1.12) skewX(3deg)}}`+
`.status{padding:16px 20px 18px}h2{font-size:18px;font-weight:700;line-height:1.3;margin:0;color:var(--ink);min-height:47px;display:flex;align-items:center}`+
`.value{color:var(--ac);font:700 15px/1.3 inherit;font-variant-numeric:tabular-nums;min-width:4.5ch;text-align:right;flex:none}`+
`.progress-wrap{position:relative;height:10px;margin:12px 0 8px;border-radius:999px;background:var(--tg);border:1px solid var(--tb);overflow:hidden}`+
`.progress-native{position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none}`+
`.progress-fill{position:absolute;inset:0;border-radius:999px;background:var(--ac);transform-origin:left center;transform:scaleX(var(--p,0));transition:transform .34s var(--e)}`+
`.progress-wrap[data-unknown="true"] .progress-fill{width:38%;transform:translate3d(-100%,0,0);transition:none;animation:lk-br 1.45s cubic-bezier(.4,0,.2,1) infinite}`+
`@keyframes lk-br{0%{transform:translate3d(-105%,0,0)}100%{transform:translate3d(275%,0,0)}}`+
`.label{margin:0;font-size:13.5px;line-height:1.45;color:var(--mut);min-height:42px;display:flex;align-items:center}`+
`.footer-slot{display:grid;align-items:center;margin-top:10px;min-height:66px}.footer-slot>*{grid-area:1/1}`+
`.eco-bar{gap:10px;padding:8px 12px;min-height:66px;border-radius:12px;background:var(--s2);border:1px solid var(--dv);color:var(--mut);font-size:12px;line-height:1.35;opacity:1;visibility:visible;transition:opacity .28s,visibility .28s}`+
`.eco-bar.is-hidden,.action-wrap{opacity:0;visibility:hidden;pointer-events:none}`+
`.eco-icon-slot{display:inline-flex;align-items:center;justify-content:center;flex:none;transition:opacity .18s}`+
`.eco-icon{width:22px;height:22px;flex:none;color:var(--ac)}.eco-text{margin:0;transition:opacity .18s}`+
`.action-wrap{gap:10px;transition:opacity .28s,visibility .28s}.action-wrap.is-visible{opacity:1;visibility:visible;pointer-events:auto}`+
`.ready-note{font-size:12.5px;font-weight:600;color:var(--ac);margin:0}`+
`.action{background:var(--ac);color:var(--aci);border-color:var(--ac);font-weight:700;padding:0 18px;flex:none}`+
`.action:hover{background:var(--ach);border-color:var(--ach);color:var(--aci)}`+
`.dock{position:fixed;z-index:10000;inset:auto max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) auto;gap:12px;width:max-content;max-width:calc(100vw - 24px);padding:10px 12px;border:1px solid var(--bb);border-radius:16px;background:var(--s);color:var(--ink);box-shadow:0 12px 32px var(--sh);font:14px/1.4 inherit;--p:0;opacity:0;visibility:hidden;pointer-events:none;transform:translate3d(0,12px,0);transition:opacity .24s,transform .26s var(--e),visibility .24s}`+
`.dock[data-open="true"]{opacity:1;visibility:visible;pointer-events:auto;transform:none}.dock button{flex:none}`+
`.dock-copy{min-width:0;overflow:hidden}.dock-title{display:block;font-weight:700;font-size:13.5px;color:var(--ink)}`+
`.dock .dock-label{display:block;font-size:12.5px;color:var(--mut);font-variant-numeric:tabular-nums}`+
`.mini-glass-svg{width:28px;height:34px;flex:none;display:block}`+
`.mini-liquid{transform:translate3d(0,calc((1 - var(--p,0)) * 22px),0);transition:transform .32s var(--e)}`+
`.dock[data-unknown="true"][data-state="running"] .mini-liquid{animation:lk-mn 1.8s ease-in-out infinite}`+
`@keyframes lk-mn{0%,100%{transform:translate3d(0,17px,0)}50%{transform:translate3d(0,13px,0)}}`+
`.announcement{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`+
`@media (max-height:560px){.scene{max-height:186px}.status{padding:12px 16px 14px}.footer-slot{margin-top:8px}}`+
`@media (max-width:400px){.top{padding:8px 12px 8px 14px}.status{padding:14px 16px 16px}h2{font-size:16.5px}}`+
`${rmHost}@media (prefers-reduced-motion:reduce){${RM}}:host([data-paused="true"]) :is(*,*::before,*::after){animation-play-state:paused!important}`;
let sharedSheet=null;
function applyStyles(root,nonce){
if(!nonce&&typeof CSSStyleSheet!=='undefined'&&typeof CSSStyleSheet.prototype?.replaceSync==='function'&&'adoptedStyleSheets' in root){
try{if(!sharedSheet){sharedSheet=new CSSStyleSheet();sharedSheet.replaceSync(styles)}root.adoptedStyleSheets=[...root.adoptedStyleSheets,sharedSheet];return null}catch{}
}
const s=document.createElement('style');if(nonce)s.nonce=nonce;s.textContent=styles;root.append(s);return s;
}
let instanceCounter=0;
const nextUid=(p='litha')=>`${p}-${++instanceCounter}`;
const iconSvg=(c,s,b)=>`<svg${c?` class="${c}"`:''}${s?` width="${s}" height="${s}"`:''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
const ECO_ICONS={
cup:iconSvg('eco-icon',0,'<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9zm11 1h2a2.5 2.5 0 0 1 0 5h-2M8.5 5.5c0-1 .8-1.5.8-2.5M12 5.5c0-1 .8-1.5.8-2.5"/>'),
wood:iconSvg('eco-icon',0,'<path d="M12 3c3.5 3.6 5.5 6.7 5.5 10a5.5 5.5 0 1 1-11 0C6.5 9.7 8.5 6.6 12 3zm0 9v6m-2.5-2.5L12 13l2.5 2.5"/>'),
sail:iconSvg('eco-icon',0,'<path d="M12 3v13m0-12 7 10h-7m0-7-6 7h6M4 18c2.2 1.8 4.4 1.8 6.6 0 2.2 1.8 4.4 1.8 6.6 0 1 .8 1.9 1.2 2.8 1.2"/>'),
leaf:iconSvg('eco-icon',0,'<path d="M6 20c0-8 5-14 14-15-1 9-6 15-14 15zm0 0 7-7"/>'),
handshake:iconSvg('eco-icon',0,'<circle cx="12" cy="12" r="9"/><path d="M7.5 12.5 10 10l2 1.8 2.5-2.3 2 2m-7 3L12 16l4-3.5"/>'),
};
const DEFAULT_ECO_TIPS=[
{icon:'wood',text:'Torréfaction aux granulés de bois en France (−70 % de CO₂, source Litha Espresso).'},
{icon:'sail',text:'Cafés verts de Colombie importés en voilier-cargo bas-carbone.'},
{icon:'cup',text:'Recettes co-créées avec Vincent Ballot, Meilleur Ouvrier de France Torréfacteur.'},
{icon:'leaf',text:'Emballages biosourcés, démarche RSE & éco-conception (Think+).'},
{icon:'handshake',text:'Rémunération équitable des producteurs · Made with respect.'},
];
const DEFAULT_FUN_TIPS=[
{icon:'cup',text:'Injection de 9 bars de pression sur le serveur…'},
{icon:'cup',text:'0 bug détecté, 100 % arabica compilé dans le DOM.'},
{icon:'cup',text:'Sans caféine, ce composant risque de passer en mode veille.'},
{icon:'cup',text:'Extraction plus rapide qu’un npm install… promis !'},
];
const SND='<path d="M11 5 6 9H3v6h3l5 4V5z"/>';
const SOUND_ICON_OFF=iconSvg('',18,`${SND}<path d="m22 9-6 6m0-6 6 6"/>`);
const SOUND_ICON_ON=iconSvg('',18,`${SND}<path d="M15.5 8.5a5 5 0 0 1 0 7m3.3-9.7a9 9 0 0 1 0 12.4"/>`);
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
function buildIllustration(u){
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
const buildMiniGlass=u=>`<svg class="mini-glass-svg" viewBox="0 0 28 34" fill="none" aria-hidden="true"><defs><clipPath id="${u}-mc"><path d="M5.5 6h17l-2.3 20q-.5 2.5-3.2 2.5h-6q-2.7 0-3.2-2.5Z"/></clipPath></defs><path d="M3 4h22l-3 25q-.6 2.5-3.5 2.5h-9q-2.9 0-3.5-2.5Z" fill="rgba(147,168,154,.16)" stroke="var(--bb)" stroke-width="1.3"/><g clip-path="url(#${u}-mc)"><g class="mini-liquid"><rect x="4" y="10" width="20" height="24" fill="#1A0B05"/><rect x="4" y="7" width="20" height="4.5" fill="#C88A4B"/></g></g><path d="M6.2 7l2 19" stroke="#fff" stroke-opacity=".45" stroke-width="1.1" stroke-linecap="round"/></svg>`;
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
const cloneIllustration=makeCloner(buildIllustration);
const cloneMiniGlass=makeCloner(buildMiniGlass);
const unrefTimer = (t) => (t?.unref?.(), t);
let cachedNoiseBuffer=null;
function getNoiseBuffer(ctx){
if(cachedNoiseBuffer?.sampleRate===ctx.sampleRate)return cachedNoiseBuffer;
const len=ctx.sampleRate*2,buf=ctx.createBuffer(1,len,ctx.sampleRate),out=buf.getChannelData(0);
for(let i=0;i<len;i++)out[i]=Math.random()*2-1;
return cachedNoiseBuffer=buf;
}
const stt=(p,v,t,tc)=>{if(p?.setTargetAtTime)p.setTargetAtTime(v,t,tc);else if(p)p.value=v};
function createAudioEngine(){
let ctx=null,gain=null,ns=null,osc=null,bp=null,lp=null,plp=null,stopTimer=null,pend=null,active=false,lastP=20;
const flush=()=>{
if(stopTimer!==null){clearTimeout(stopTimer);stopTimer=null}
if(pend){const[n,o]=pend;pend=null;try{n?.stop();n?.disconnect()}catch{}try{o?.stop();o?.disconnect()}catch{}}
};
function setProgress(p){
const v=Number.isFinite(p)?p:20;
lastP=v;
if(!active||!ctx)return;
const t=ctx.currentTime,g=v<15,f=Math.max(0,Math.min(1,(v-15)/63));
const cav=1050+1000*(f*f*.65+f*.35);
stt(plp?.frequency,g?520:340,t,.08);
stt(bp?.frequency,g?760:cav,t,.06);
stt(bp?.Q,g?.9:1.7+f*1.6,t,.08);
stt(lp?.frequency,g?2400:1950+f*900,t,.08);
}
function start(p=lastP){
if(active){setProgress(p);return}
flush();
const AC=typeof globalThis!=='undefined'&&(globalThis.AudioContext||globalThis.webkitAudioContext);
if(!AC)return;
try{
ctx=ctx||new AC();if(ctx.state==='suspended')ctx.resume();
const t=ctx.currentTime;
const m=ctx.createGain();m.gain.setValueAtTime(1e-4,t);m.gain.exponentialRampToValueAtTime(.032,t+.35);m.connect(ctx.destination);gain=m;
const n=ctx.createBufferSource();n.buffer=getNoiseBuffer(ctx);n.loop=true;
const b=ctx.createBiquadFilter();b.type='bandpass';b.frequency.value=1050;b.Q.value=1.7;bp=b;
const l=ctx.createBiquadFilter();l.type='lowpass';l.frequency.value=1950;lp=l;
n.connect(b);b.connect(l);l.connect(m);n.start();ns=n;
const o=ctx.createOscillator(),pl=ctx.createBiquadFilter(),og=ctx.createGain();
o.type='triangle';o.frequency.value=98;
pl.type='lowpass';pl.frequency.value=340;plp=pl;
og.gain.value=.14;o.connect(pl);pl.connect(og);og.connect(m);o.start();osc=o;
active=true;setProgress(p);
}catch{stop()}
}
function stop(fade=.18){
if(!active)return;active=false;flush();
try{
if(ctx&&gain){const t=ctx.currentTime;gain.gain.cancelScheduledValues(t);gain.gain.setValueAtTime(Math.max(1e-4,gain.gain.value),t);gain.gain.exponentialRampToValueAtTime(1e-4,t+fade)}
pend=[ns,osc];ns=osc=bp=lp=plp=null;
stopTimer=unrefTimer(setTimeout(()=>{stopTimer=null;flush()},Math.round(fade*1000)+30));
}catch{flush()}
}
function playReady(){
stop(.07);
const AC=typeof globalThis!=='undefined'&&(globalThis.AudioContext||globalThis.webkitAudioContext);
if(!AC)return;
try{
ctx=ctx||new AC();if(ctx.state==='suspended')ctx.resume();
const t0=ctx.currentTime+.07;
for(const[f,d,pk,dur]of[[588,0,.045,.24],[784,.085,.052,.32]]){
const o=ctx.createOscillator(),g=ctx.createGain();
o.type='sine';o.frequency.setValueAtTime?o.frequency.setValueAtTime(f,t0+d):(o.frequency.value=f);
g.gain.setValueAtTime(1e-4,t0+d);
g.gain.exponentialRampToValueAtTime(pk,t0+d+.014);
g.gain.exponentialRampToValueAtTime(1e-4,t0+d+dur);
o.connect(g);g.connect(ctx.destination);
o.start(t0+d);o.stop(t0+d+dur+.02);
}
}catch{}
}
function destroy(){stop();flush();if(ctx){try{ctx.close()}catch{}ctx=null}gain=bp=lp=plp=null}
return{start,stop,setProgress,playReady,destroy};
}
const defaultLabels = {
brand: 'Litha Espresso',
tagline: 'Made with respect',
motto: 'Parce que derrière chaque ligne de code se cache parfois une bonne tasse de café !',
title: 'Votre espresso se prépare',
ready: 'Votre café est prêt à être dégusté !',
waiting: 'Mouture et pré-infusion en cours…',
pouring: 'Extraction en cours…',
finalizing: 'Formation de la crema…',
served: 'Chargement terminé.',
readyNote: 'Prêt à déguster',
dismiss: 'Masquer l’animation',
continue: 'Déguster',
progress: 'Progression du chargement',
dockRegion: 'Progression du chargement Litha',
minimize: 'En arrière-plan',
restore: 'Afficher',
dismissReceipt: 'Fermer',
soundOn: 'Désactiver le son d’extraction',
soundOff: 'Activer le son d’extraction',
};
const DRINKS = ['espresso', 'lungo', 'cappuccino'];
const sa = (el, k, v) => el.setAttribute(k, v);
const st = (el, t) => { if (el.textContent !== t) el.textContent = t; };
function abortErr(msg = 'The operation was aborted.') {
if (typeof DOMException === 'function') return new DOMException(msg, 'AbortError');
const e = new Error(msg); e.name = 'AbortError'; return e;
}
function getDeepActiveElement(doc = typeof document !== 'undefined' ? document : null) {
let el = doc?.activeElement ?? null;
while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
return el;
}
async function runAbortable(op, cfg, onUp, h) {
const o = typeof cfg === 'object' && cfg !== null ? cfg : { initialPercent: cfg };
const ext = o.signal;
if (ext?.aborted) throw ext.reason ?? abortErr();
h?.s?.(o.initialPercent ?? null);
const c = new AbortController();
h?.c?.(c);
let onInternalAbort;
const abortPromise = new Promise((_, reject) => {
onInternalAbort = () => reject(c.signal.reason ?? abortErr());
if (c.signal.aborted) {
onInternalAbort();
} else {
c.signal.addEventListener('abort', onInternalAbort, { once: true });
}
});
const onExternalAbort = () => {
const r = ext.reason ?? abortErr();
if (!c.signal.aborted) c.abort(r);
h?.a?.();
};
ext?.addEventListener('abort', onExternalAbort, { once: true });
let opPromise;
try {
try {
opPromise = Promise.resolve(typeof op === 'function' ? op(onUp, c.signal) : op);
} catch (syncErr) {
opPromise = Promise.reject(syncErr);
}
opPromise.catch(() => {});
const res = await Promise.race([opPromise, abortPromise]);
h?.ok?.(c);
return res;
} catch (e) {
h?.err?.(c);
throw e;
} finally {
ext?.removeEventListener('abort', onExternalAbort);
c.signal.removeEventListener('abort', onInternalAbort);
h?.end?.(c);
}
}
function resolveTheme(t) {
if (t === 'dark' || t === 'light') return t;
return typeof globalThis !== 'undefined' && typeof globalThis.matchMedia === 'function' && globalThis.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function createLithaLoader(options = {}) {
if (typeof document === 'undefined') {
const n = () => {};
return {
show: n, setProgress: n, complete: n, hide: n, destroy: n, setTheme: n, setBeverage: n, setReducedMotion: n,
async track(op, cfg = null) { const r = await runAbortable(op, cfg, n); options.onComplete?.(); return r; },
};
}
const uid = nextUid('litha');
const L = { ...defaultLabels, ...options.labels };
const hasCus = Array.isArray(options.ecoTips) && options.ecoTips.length > 0;
const msgMode = options.messageMode === 'fun' || options.messageMode === 'rse' ? options.messageMode : 'mixed';
const buildTips = () => {
if (hasCus) return options.ecoTips;
if (msgMode === 'fun') return DEFAULT_FUN_TIPS;
const base = L.motto ? [{ icon: 'cup', text: L.motto }] : [];
if (msgMode === 'rse') return [...base, ...DEFAULT_ECO_TIPS];
const mixed = [...base];
const maxLen = Math.max(DEFAULT_FUN_TIPS.length, DEFAULT_ECO_TIPS.length);
for (let i = 0; i < maxLen; i++) {
if (DEFAULT_FUN_TIPS[i]) mixed.push(DEFAULT_FUN_TIPS[i]);
if (DEFAULT_ECO_TIPS[i]) mixed.push(DEFAULT_ECO_TIPS[i]);
}
return mixed;
};
const eco = buildTips();
const showEco = options.showEcoTips !== false;
const adaptive = options.presentation === 'adaptive';
const closeDelay = Number.isFinite(options.closeDelay) ? Math.max(0, options.closeDelay) : 1250;
const showDelay = Number.isFinite(options.showDelay) ? Math.max(0, options.showDelay) : 120;
const onComplete = typeof options.onComplete === 'function' ? options.onComplete : null;
const onDismiss = typeof options.onDismiss === 'function' ? options.onDismiss : null;
const onHide = typeof options._onHide === 'function' ? options._onHide : null;
let thm = options.theme ?? 'light';
let bev = DRINKS.includes(options.beverage) ? options.beverage : 'espresso';
let snd = options.sound === true;
let rm = options.reducedMotion === true;
const host = document.createElement('div');
const mount = options.mount ?? document.body;
const root = host.attachShadow({ mode: 'open' });
applyStyles(root, options.nonce);
const sFrag = cloneIllustration(uid);
const dlg = document.createElement('dialog');
dlg.className = 'panel';
sa(dlg, 'aria-labelledby', `${uid}-title`);
sa(dlg, 'aria-describedby', `${uid}-status`);
dlg.innerHTML = `<div class="top"><div class="brand-lockup"><span class="brand-dot" aria-hidden="true"></span><div class="brand-copy"><b class="top-brand"></b><span class="top-tagline"></span></div></div><div class="top-actions"><button class="icon-btn sound-btn" type="button" aria-pressed="false"></button><button class="dismiss-btn" type="button" autofocus></button></div></div>${sFrag ? '<div class="scene-mount"></div>' : buildIllustration(uid)}<div class="status"><div class="line"><h2 id="${uid}-title"></h2><span class="value" aria-hidden="true"></span></div><div class="progress-wrap" data-unknown="false"><progress class="progress-native" max="100"></progress><div class="progress-fill"></div></div><p id="${uid}-status" class="label" role="status" aria-live="polite" aria-atomic="true"></p><div class="footer-slot"><div class="eco-bar" aria-live="off"><span class="eco-icon-slot"></span><p class="eco-text"></p></div><div class="action-wrap"><p class="ready-note"></p><button class="action" type="button"></button></div></div></div>`;
if (sFrag) dlg.querySelector('.scene-mount')?.replaceWith(sFrag);
const mFrag = adaptive ? cloneMiniGlass(uid) : null;
const dock = document.createElement('div');
dock.className = 'dock';
sa(dock, 'role', 'region');
sa(dock, 'aria-label', L.dockRegion);
dock.dataset.open = 'false';
dock.inert = true;
sa(dock, 'inert', '');
dock.innerHTML = `${mFrag ? '<span class="mini-mount"></span>' : buildMiniGlass(uid)}<div class="dock-copy"><span class="dock-title"></span><span class="dock-label"></span></div><button type="button"></button>`;
if (mFrag) dock.querySelector('.mini-mount')?.replaceWith(mFrag);
const ann = document.createElement('span');
ann.className = 'announcement';
sa(ann, 'role', 'status');
sa(ann, 'aria-live', 'polite');
root.append(dlg);
if (adaptive) root.append(dock, ann);
if (options.accent) host.style.setProperty('--litha-accent', options.accent);
if (options.paper) host.style.setProperty('--litha-paper', options.paper);
const q = (s, b = root) => b.querySelector(s);
const sc = q('.scene'), cf = q('.crema-fill'), ttl = q('h2'), pw = q('.progress-wrap'),
pr = q('.progress-native'), vl = q('.value'), sts = q('.label'), sb = q('.sound-btn'),
dm = q('.dismiss-btn'), eb = q('.eco-bar'), eis = q('.eco-icon-slot'), et = q('.eco-text'),
aw = q('.action-wrap'), rn = q('.ready-note'), act = q('.action'),
dt = q('.dock-title', dock), dl = q('.dock-label', dock), db = q('button', dock);
const audio = createAudioEngine();
let state = 'idle', pct = null, opener, dockOpen = false, openT, closeT,
ecoT = null, ecoSwapT = null, ecoI = 0, gen = 0, actCtrl = null, mq, mqFn, paused = false;
q('.top-brand').textContent = L.brand;
q('.top-tagline').textContent = L.tagline;
act.textContent = L.continue;
rn.textContent = L.readyNote;
sa(pr, 'aria-label', L.progress);
if (adaptive) dm.textContent = L.minimize;
else { dm.classList.add('is-icon'); dm.textContent = '×'; sa(dm, 'aria-label', L.dismiss); }
const applyTheme = () => sa(host, 'data-theme', resolveTheme(thm));
function syncThemeListener() {
if (mq && mqFn) { mq.removeEventListener?.('change', mqFn); mq = mqFn = undefined; }
if (thm === 'auto' && typeof globalThis !== 'undefined' && typeof globalThis.matchMedia === 'function') {
mq = globalThis.matchMedia('(prefers-color-scheme: dark)');
mqFn = () => applyTheme();
mq.addEventListener?.('change', mqFn);
}
}
const applyBev = () => { sc.dataset.beverage = bev; cf?.setAttribute('fill', bev === 'cappuccino' ? `url(#${uid}-foam)` : `url(#${uid}-crema)`); };
const applyRm = () => { if (rm) sa(host, 'data-reduced-motion', 'true'); else host.removeAttribute('data-reduced-motion'); };
const renderSnd = () => { sa(sb, 'aria-pressed', String(snd)); sa(sb, 'aria-label', snd ? L.soundOn : L.soundOff); sb.innerHTML = snd ? SOUND_ICON_ON : SOUND_ICON_OFF; };
const setDock = (v) => { dockOpen = Boolean(v); dock.dataset.open = dockOpen ? 'true' : 'false'; dock.inert = !dockOpen; if (dockOpen) dock.removeAttribute('inert'); else sa(dock, 'inert', ''); };
const renderEco = () => { if (!showEco || !eco.length) return; const t = eco[ecoI % eco.length]; eis.innerHTML = ECO_ICONS[t.icon && ECO_ICONS[t.icon] ? t.icon : 'leaf']; et.textContent = t.text; };
const stopEco = () => { clearInterval(ecoT); clearTimeout(ecoSwapT); ecoT = ecoSwapT = null; et.style.opacity = eis.style.opacity = '1'; };
const startEco = () => {
stopEco();
if (!showEco || eco.length <= 1) return;
ecoT = unrefTimer(setInterval(() => {
clearTimeout(ecoSwapT);
et.style.opacity = eis.style.opacity = '0';
ecoSwapT = unrefTimer(setTimeout(() => { ecoSwapT = null; if (state !== 'running') return; ecoI = (ecoI + 1) % eco.length; renderEco(); et.style.opacity = eis.style.opacity = '1'; }, 180));
}, 3400));
};
applyTheme(); syncThemeListener(); applyBev(); applyRm(); renderSnd(); renderEco();
const onVis = () => {
if (typeof document === 'undefined') return;
if (document.hidden) { paused = true; sa(host, 'data-paused', 'true'); audio.stop(); }
else if (paused) { paused = false; host.removeAttribute('data-paused'); if (snd && state === 'running' && (dlg.open || dockOpen)) audio.start(pct ?? 20); }
};
document.addEventListener?.('visibilitychange', onVis);
sb.addEventListener('click', () => { snd = !snd; renderSnd(); if (snd && state === 'running' && !document.hidden) audio.start(pct ?? 20); else audio.stop(); });
dm.addEventListener('click', dismissDlg);
act.addEventListener('click', () => hideInt('action'));
dlg.addEventListener('cancel', (e) => { e.preventDefault(); dismissDlg(); });
db.addEventListener('click', () => { if (state === 'ready') hideInt('action'); else if (state === 'running') { setDock(false); dlg.showModal(); render(); } });
mount.append(host);
function render() {
const rdy = state === 'ready', unk = pct === null, hd = rdy ? L.ready : L.title;
const dp = unk ? '···' : `${Math.round(pct)} %`, ratio = unk ? 0.18 : pct / 100;
if (dockOpen) {
dock.dataset.state = state; dock.dataset.unknown = String(unk); dock.style.setProperty('--p', String(ratio));
st(dt, hd); st(dl, rdy ? L.served : unk ? L.pouring : dp); st(db, rdy ? L.dismissReceipt : L.restore);
return;
}
sc.dataset.state = state; sc.dataset.unknown = String(unk); sc.dataset.phase = !unk && pct <= 15 ? 'grind' : 'pour';
sc.style.setProperty('--p', String(ratio));
pw.dataset.unknown = String(unk); pw.style.setProperty('--p', String(unk ? 0 : pct / 100));
st(ttl, hd); st(vl, dp);
if (unk) pr.removeAttribute('value'); else pr.value = pct;
st(sts, rdy ? L.served : unk || pct < 20 ? L.waiting : pct < 78 ? L.pouring : L.finalizing);
aw.classList.toggle('is-visible', rdy); act.tabIndex = rdy ? 0 : -1; eb.classList.toggle('is-hidden', rdy || !showEco);
if (snd && state === 'running' && !document.hidden) audio.setProgress(pct ?? 20);
}
function show(init = null) {
if (state === 'destroyed') throw new Error('This Litha loader has been destroyed.');
hideInt('reset', true);
state = 'running'; ecoI = 0; renderEco(); setProgress(init); startEco();
const open = () => {
if (state !== 'running') return;
opener = getDeepActiveElement(); dlg.showModal(); render();
if (document.hidden) { paused = true; sa(host, 'data-paused', 'true'); } else if (snd) audio.start(pct ?? 20);
};
if (showDelay === 0) open(); else openT = unrefTimer(setTimeout(open, showDelay));
}
function setProgress(next) {
if (state !== 'running') return;
if (next !== null && !Number.isFinite(next)) throw new TypeError('Progress must be a finite number or null.');
pct = next === null ? null : Math.min(adaptive ? 99 : 100, Math.max(0, next));
render();
}
function complete() {
if (state !== 'running') return;
stopEco(); actCtrl = null;
if (!dlg.open && !dockOpen) { audio.stop(); hideInt('complete-fast', true); onComplete?.(); onHide?.('complete-fast'); return; }
if (snd && !document.hidden) audio.playReady(); else audio.stop();
pct = 100; state = 'ready';
if (adaptive) { closeDlg(); setDock(true); ann.textContent = L.ready; }
render(); onComplete?.();
if (options.autoClose !== false) closeT = unrefTimer(setTimeout(() => hideInt('auto-close'), closeDelay));
}
function hideInt(reason = 'programmatic', silent = false) {
clearTimeout(openT); clearTimeout(closeT); openT = closeT = undefined;
stopEco(); audio.stop();
const was = state === 'running' || state === 'ready', c = actCtrl; actCtrl = null;
if (c && !c.signal.aborted) c.abort(abortErr(`Litha loader closed (${reason}).`));
gen++; if (state !== 'destroyed') state = 'idle';
closeDlg();
if ((root.activeElement === db || getDeepActiveElement() === db) && opener?.isConnected && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
setDock(false); ann.textContent = ''; opener = undefined;
if (!silent && was) { if (reason === 'dismiss' || reason === 'action') onDismiss?.({ reason }); onHide?.(reason); }
}
function closeDlg() {
if (!dlg.open) return;
dlg.close();
if (opener?.isConnected && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
}
function dismissDlg() {
if (!adaptive || state !== 'running') { hideInt('dismiss'); return; }
closeDlg(); setDock(true); render();
}
function track(op, cfg = null) {
let tk;
return runAbortable(op, cfg, (x) => { if (tk === gen) setProgress(x); }, {
s(i) { show(i); tk = gen; },
c(x) { actCtrl = x; },
a() { if (tk === gen) hideInt('abort'); },
ok(x) { if (tk === gen) { if (actCtrl === x) actCtrl = null; complete(); } },
err(x) { if (tk === gen) { if (actCtrl === x) actCtrl = null; hideInt('error'); } },
end(x) { if (actCtrl === x) actCtrl = null; },
});
}
function destroy() {
hideInt('destroy', true); audio.destroy();
document.removeEventListener?.('visibilitychange', onVis);
thm = 'light'; syncThemeListener(); state = 'destroyed'; host.remove();
}
return {
show, setProgress, complete, hide: () => hideInt('programmatic'), track, destroy,
setTheme(t) { thm = t; applyTheme(); syncThemeListener(); },
setBeverage(b) { if (DRINKS.includes(b)) { bev = b; applyBev(); } },
setReducedMotion(f) { rm = Boolean(f); applyRm(); },
};
}
function createCoffeePreview(options={}){
if(typeof document==='undefined')return{update(){}};
const uid=nextUid('litha-prev'),el=document.createElement('div');
el.setAttribute('data-litha-preview','');
el.setAttribute('data-theme',resolveTheme(options.theme??'light'));
if(options.reducedMotion)el.setAttribute('data-reduced-motion','true');
const root=el.attachShadow({mode:'open'});
applyStyles(root,options.nonce);
const frag=cloneIllustration(uid);
if(frag)root.append(frag);
else{const t=document.createElement('template');t.innerHTML=buildIllustration(uid);root.append(t.content??t)}
const sc=root.querySelector('.scene'),cf=root.querySelector('.crema-fill');
function update({level=.78,state='preview',beverage='espresso',unknown=false,theme,reducedMotion}={}){
if(theme)el.setAttribute('data-theme',resolveTheme(theme));
if(typeof reducedMotion==='boolean'){if(reducedMotion)el.setAttribute('data-reduced-motion','true');else el.removeAttribute('data-reduced-motion')}
const c=Math.min(1,Math.max(0,Number.isFinite(level)?level:.78));
sc.dataset.state=state;sc.dataset.unknown=String(Boolean(unknown));
sc.dataset.beverage=['espresso','lungo','cappuccino'].includes(beverage)?beverage:'espresso';
sc.dataset.phase=!unknown&&c<=.15?'grind':'pour';
sc.style.setProperty('--p',String(c));
cf?.setAttribute('fill',sc.dataset.beverage==='cappuccino'?`url(#${uid}-foam)`:`url(#${uid}-crema)`);
}
update(options);el.update=update;return el;
}
const BaseEl=typeof HTMLElement!=='undefined'?HTMLElement:class{};
const REINIT=['presentation','show-eco-tips','message-mode','auto-close','show-delay','close-delay'];
class LithaCoffeeLoaderElement extends BaseEl{
static get observedAttributes(){return['open','progress','theme','beverage',...REINIT,'sound']}
constructor(){super();this._loader=null;this._isOpen=false;this._completed=false;this._syncingClose=false}
get open(){return this.hasAttribute('open')}
set open(v){if(v)this.setAttribute('open','');else this.removeAttribute('open')}
get progress(){const r=this.getAttribute('progress');if(r===null||r==='')return null;const n=Number(r);return Number.isFinite(n)?n:null}
set progress(v){if(v===null||v===undefined||v==='')this.removeAttribute('progress');else this.setAttribute('progress',String(v))}
get theme(){return this.getAttribute('theme')||'light'}
set theme(v){if(v===null||v===undefined)this.removeAttribute('theme');else this.setAttribute('theme',String(v))}
get beverage(){return this.getAttribute('beverage')||'espresso'}
set beverage(v){if(v===null||v===undefined)this.removeAttribute('beverage');else this.setAttribute('beverage',String(v))}
connectedCallback(){this._init();this._sync('open')}
disconnectedCallback(){this._isOpen=this._completed=false;this._loader?.destroy();this._loader=null}
attributeChangedCallback(n,o,v){
if(o===v||!this._loader||(n==='open'&&this._syncingClose))return;
if(REINIT.includes(n)||(n==='sound'&&!this._isOpen)){this._loader.destroy();this._isOpen=this._completed=false;this._init();this._sync('open');return}
this._sync(n);
}
_emit(t,d){this.dispatchEvent(new CustomEvent(t,d!==undefined?{detail:d,bubbles:true}:{bubbles:true}))}
_init(){
const sd=Number(this.getAttribute('show-delay')),cd=Number(this.getAttribute('close-delay'));
this._loader=createLithaLoader({
theme:this.theme,beverage:this.beverage,
presentation:this.getAttribute('presentation')==='adaptive'?'adaptive':'modal',
showEcoTips:this.getAttribute('show-eco-tips')!=='false',messageMode:this.getAttribute('message-mode')||'mixed',
sound:this.hasAttribute('sound')&&this.getAttribute('sound')!=='false',
autoClose:this.getAttribute('auto-close')!=='false',
showDelay:Number.isFinite(sd)&&this.hasAttribute('show-delay')?sd:0,
closeDelay:Number.isFinite(cd)&&this.hasAttribute('close-delay')?cd:1250,
_onHide:()=>{
if(!this._isOpen)return;
this._isOpen=this._completed=false;
if(this.hasAttribute('open')){this._syncingClose=true;try{this.removeAttribute('open')}finally{this._syncingClose=false}}
this._emit('litha-close');
},
});
}
_sync(ch){
if(!this._loader)return;
if(!ch||ch==='theme'||ch==='open')this._loader.setTheme(this.theme);
if(!ch||ch==='beverage'||ch==='open')this._loader.setBeverage(this.beverage);
const want=this.hasAttribute('open'),p=this.progress;
if(!want){if(this._isOpen){this._isOpen=this._completed=false;this._loader.hide();this._emit('litha-close')}return}
if(!this._isOpen){
this._isOpen=true;this._completed=false;this._loader.show(p);this._emit('litha-open');
if(p!==null)this._emit('litha-progress',{progress:p});
}else if(ch==='progress'&&!this._completed){
this._loader.setProgress(p);this._emit('litha-progress',{progress:p});
}
if(p!==null&&p>=100&&!this._completed){this._completed=true;this._loader.complete();this._emit('litha-ready')}
}
track(op,cfg=null){
if(!this._loader)this._init();
const o=typeof cfg==='object'&&cfg!==null?cfg:{initialPercent:cfg};
if(o.signal?.aborted)return this._loader.track(op,cfg);
if(!this._isOpen){
this._isOpen=true;this._completed=false;
if(!this.hasAttribute('open')){this._syncingClose=true;try{this.setAttribute('open','')}finally{this._syncingClose=false}}
this._emit('litha-open');
if(o.initialPercent!==undefined&&o.initialPercent!==null)this._emit('litha-progress',{progress:o.initialPercent});
}
const wrapped=typeof op==='function'?(update,signal)=>op((pct)=>{update(pct);this._emit('litha-progress',{progress:pct})},signal):op;
return this._loader.track(wrapped,cfg).then(
(res)=>{if(!this._completed){this._completed=true;this._emit('litha-ready')}return res},
(err)=>{
if(this._isOpen){
this._isOpen=this._completed=false;
if(this.hasAttribute('open')){this._syncingClose=true;try{this.removeAttribute('open')}finally{this._syncingClose=false}}
this._emit('litha-close');
}
throw err;
}
);
}
}
function defineLithaLoader(tag='litha-coffee-loader'){
if(typeof customElements!=='undefined'&&!customElements.get(tag))customElements.define(tag,LithaCoffeeLoaderElement);
}
export { createLithaLoader, createCoffeePreview, LithaCoffeeLoaderElement, defineLithaLoader };
