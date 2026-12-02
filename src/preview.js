import { applyStyles } from './styles.js';
import { buildIllustration, cloneIllustration, nextUid } from './svg.js';
import { resolveTheme } from './loader.js';

export function createCoffeePreview(options={}){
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
