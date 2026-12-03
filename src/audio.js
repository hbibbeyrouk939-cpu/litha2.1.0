export const unrefTimer = (t) => (t?.unref?.(), t);
let cachedNoiseBuffer=null;
function getNoiseBuffer(ctx){
  if(cachedNoiseBuffer?.sampleRate===ctx.sampleRate)return cachedNoiseBuffer;
  const len=ctx.sampleRate*2,buf=ctx.createBuffer(1,len,ctx.sampleRate),out=buf.getChannelData(0);
  for(let i=0;i<len;i++)out[i]=Math.random()*2-1;
  return cachedNoiseBuffer=buf;
}
export function createAudioEngine(){
  let ctx=null,gain=null,ns=null,osc=null,stopTimer=null,pend=null,active=false;
  const flush=()=>{
    if(stopTimer!==null){clearTimeout(stopTimer);stopTimer=null}
    if(pend){const[n,o]=pend;pend=null;try{n?.stop();n?.disconnect()}catch{}try{o?.stop();o?.disconnect()}catch{}}
  };
  function start(){
    if(active)return;flush();
    const AC=typeof globalThis!=='undefined'&&(globalThis.AudioContext||globalThis.webkitAudioContext);
    if(!AC)return;
    try{
      ctx=ctx||new AC();if(ctx.state==='suspended')ctx.resume();
      const m=ctx.createGain();m.gain.setValueAtTime(1e-4,ctx.currentTime);m.gain.exponentialRampToValueAtTime(.032,ctx.currentTime+.35);m.connect(ctx.destination);gain=m;
      const n=ctx.createBufferSource();n.buffer=getNoiseBuffer(ctx);n.loop=true;
      const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1150;bp.Q.value=.85;
      const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;
      n.connect(bp);bp.connect(lp);lp.connect(m);n.start();ns=n;
      const o=ctx.createOscillator(),og=ctx.createGain();o.type='sine';o.frequency.value=98;og.gain.value=.14;o.connect(og);og.connect(m);o.start();osc=o;
      active=true;
    }catch{stop()}
  }
  function stop(){
    if(!active)return;active=false;flush();
    try{
      if(ctx&&gain){const t=ctx.currentTime;gain.gain.cancelScheduledValues(t);gain.gain.setValueAtTime(Math.max(1e-4,gain.gain.value),t);gain.gain.exponentialRampToValueAtTime(1e-4,t+.18)}
      pend=[ns,osc];ns=osc=null;
      stopTimer=unrefTimer(setTimeout(()=>{stopTimer=null;flush()},210));
    }catch{flush()}
  }
  function destroy(){stop();flush();if(ctx){try{ctx.close()}catch{}ctx=null}gain=null}
  return{start,stop,destroy};
}
