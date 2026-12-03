const RM=`*,*::before,*::after{animation:none!important;transition-duration:.01ms!important}
.scene[data-state="running"] .dual-stream-wrap{opacity:0!important}
.scene:is([data-state="ready"],[data-state="preview"]) .steam-group{opacity:1!important;transform:none!important}
.scene:is([data-state="ready"],[data-state="preview"]) .wisp{opacity:.85!important;transform:none!important}
.progress-wrap[data-unknown="true"] .progress-fill{width:45%;transform:translate3d(60%,0,0)!important}`;

const rmHost=RM.split('\n').map(r=>{const i=r.indexOf('{');return r.slice(0,i).split(',').map(s=>`:host([data-reduced-motion="true"]) ${s}`).join(',')+r.slice(i)}).join('');

export const styles=`:host{display:block;--s:var(--litha-paper,#FAF8F2);--s2:#F1EDE2;--ink:#132219;--mut:#3B5244;--ac:var(--litha-accent,#0B663A);--aci:#fff;--ach:#084E2C;--tg:#CBD7CF;--tb:#738A7C;--bb:#5B7566;--bh:rgba(11,102,58,.08);--dv:#D6DFD8;--g1:#22382D;--g2:#15251D;--bd:rgba(16,28,22,.78);--sh:rgba(16,28,22,.28);--e:cubic-bezier(.22,1,.36,1);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}`+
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
export function applyStyles(root,nonce){
  if(!nonce&&typeof CSSStyleSheet!=='undefined'&&typeof CSSStyleSheet.prototype?.replaceSync==='function'&&'adoptedStyleSheets' in root){
    try{if(!sharedSheet){sharedSheet=new CSSStyleSheet();sharedSheet.replaceSync(styles)}root.adoptedStyleSheets=[...root.adoptedStyleSheets,sharedSheet];return null}catch{}
  }
  const s=document.createElement('style');if(nonce)s.nonce=nonce;s.textContent=styles;root.append(s);return s;
}
