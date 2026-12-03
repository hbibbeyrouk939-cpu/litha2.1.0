import { createLithaLoader } from './loader.js';
import { createCoffeePreview } from './preview.js';

export { createLithaLoader, createCoffeePreview };

const BaseEl=typeof HTMLElement!=='undefined'?HTMLElement:class{};
const REINIT=['presentation','show-eco-tips','message-mode','auto-close','show-delay','close-delay'];

export class LithaCoffeeLoaderElement extends BaseEl{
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

export function defineLithaLoader(tag='litha-coffee-loader'){
  if(typeof customElements!=='undefined'&&!customElements.get(tag))customElements.define(tag,LithaCoffeeLoaderElement);
}
