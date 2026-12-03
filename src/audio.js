export const unrefTimer = (t) => (t?.unref?.(), t);
let cachedNoiseBuffer=null;
function getNoiseBuffer(ctx){
  if(cachedNoiseBuffer?.sampleRate===ctx.sampleRate)return cachedNoiseBuffer;
  const len=ctx.sampleRate*2,buf=ctx.createBuffer(1,len,ctx.sampleRate),out=buf.getChannelData(0);
  for(let i=0;i<len;i++)out[i]=Math.random()*2-1;
  return cachedNoiseBuffer=buf;
}
const stt=(p,v,t,tc)=>{if(p?.setTargetAtTime)p.setTargetAtTime(v,t,tc);else if(p)p.value=v};
export function createAudioEngine(){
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
