import {makeInstrument,scoreEvents} from "./score.js";
export const DUCK={level:.40,attack:.15,release:.55,bridge:.45,pre:.18};
export function dialogueAt(cues,t){let end=-Infinity;for(const q of cues){if(t>=q.start-DUCK.pre&&t<q.end)return true;if(t>=q.end)end=q.end;else if(q.start-end<=DUCK.bridge&&t>=end&&t<q.start)return true}return false}
export function testBuffer(ctx,scene,lang){
 const rate=ctx.sampleRate,b=ctx.createBuffer(1,Math.ceil(scene.durationSec*rate),rate),d=b.getChannelData(0),hz=lang==="ja"?330:440;
 for(const q of scene.narration[lang].cues){const start=Math.ceil(q.start*rate),end=Math.min(d.length,Math.floor(q.end*rate));for(let i=start;i<end;i++){const t=(i-start)/rate,env=Math.min(1,t/.025,(end-i)/rate/.035);d[i]=.085*env*Math.sin(2*Math.PI*hz*t)*(.6+.4*Math.cos(2*Math.PI*3*t))}}
 return b;
}
export class AudioEngine{
 constructor({test=false,contextFactory=null,fetcher=null}={}){this.ctx=null;this.music=true;this.voice=false;this.test=test;this.contextFactory=contextFactory;this.fetcher=fetcher??((...a)=>fetch(...a));this.token=0;this.lastBeat=-1;this.nodes=new Set();this.activeKey="";this.pending=null;this.current=null;this.abort=null;this.failedKey="";this.scoreError="";this.volume=.8;this.musicVolume=.75;this.voiceVolume=1;this.samples=new Map();this.buffers=new Map();this.preloads=new Map();this.duckTarget=1}
 async unlock(){try{if(!this.ctx){const A=globalThis.AudioContext||globalThis.webkitAudioContext;this.ctx=this.contextFactory?this.contextFactory():new A();const c=this.ctx;this.master=c.createGain();this.master.gain.value=this.volume;this.musicGain=c.createGain();this.musicGain.gain.value=this.music?this.musicVolume:0;this.voiceGain=c.createGain();this.voiceGain.gain.value=this.voiceVolume;this.duckGain=c.createGain();this.duckGain.gain.value=1;this.compressor=c.createDynamicsCompressor();this.compressor.threshold.value=-12;this.compressor.knee.value=12;this.compressor.ratio.value=4;this.musicGain.connect(this.duckGain);this.duckGain.connect(this.master);this.voiceGain.connect(this.master);this.master.connect(this.compressor);this.compressor.connect(c.destination)}if(this.ctx.state!=="running")await this.ctx.resume();if(this.ctx.state!=="running")throw Error("Audio context not running");this.scoreError="";return true}catch(e){this.scoreError=String(e);return false}}
 ramp(param,value,seconds){if(!this.ctx)return;const now=this.ctx.currentTime;if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(now);else{const v=param.value;param.cancelScheduledValues(now);param.setValueAtTime(v,now)}param.linearRampToValueAtTime(value,now+seconds)}
 setVolumes(music,voice){this.musicVolume=Math.max(0,Math.min(1,Number(music)));this.voiceVolume=Math.max(0,Math.min(1,Number(voice)));if(this.ctx){this.ramp(this.musicGain.gain,this.music?this.musicVolume:0,.05);this.ramp(this.voiceGain.gain,this.voiceVolume,.05)}}
 duck(active){const target=active?DUCK.level:1;if(target===this.duckTarget||!this.ctx)return;this.duckTarget=target;this.ramp(this.duckGain.gain,target,active?DUCK.attack:DUCK.release)}
 stopVoice(preserveDuck=false){this.token++;this.abort?.abort();this.abort=null;this.pending=null;this.activeKey="";this.failedKey="";if(this.current){const item=this.current;this.current=null;item.node.onended=null;try{item.node.stop()}catch{}item.node.disconnect()}if(!preserveDuck)this.duck(false)}
 stopScore(){for(const n of this.nodes){try{n.stop()}catch{}}this.nodes.clear();this.lastBeat=-1}
 stop(){this.stopVoice();this.stopScore()}
 setVoice(v){this.voice=!!v;if(!this.voice)this.stopVoice()}
 setScore(v){this.music=!!v;if(!v)this.stopScore();else this.lastBeat=-1;if(this.ctx)this.ramp(this.musicGain.gain,v?this.musicVolume:0,.05)}
 sample(e,fade){const ctx=this.ctx,key=e.type+e.n;let b=this.samples.get(key);if(!b){b=makeInstrument(ctx,e.type,e.n);this.samples.set(key,b)}const n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=b;g.gain.value=e.gain*fade;n.connect(g);g.connect(this.musicGain);this.nodes.add(n);n.onended=()=>{this.nodes.delete(n);n.disconnect();g.disconnect()};n.start()}
 tick(t,index,power){if(!this.music||!this.ctx||this.ctx.state!=="running")return;const beat=Math.floor(t/.72);if(beat===this.lastBeat)return;const fresh=this.lastBeat===-1;this.lastBeat=beat;for(const e of scoreEvents(t,index,fresh,power))this.sample(e,Math.min(1,Math.max(0,(165-t)/2)))}
 keyFor(scene,lang){return this.test?"test:"+scene.id+lang:scene.narration[lang].src}
 async decode(scene,lang,signal){
  const n=scene.narration[lang],key=this.keyFor(scene,lang);
  if(this.buffers.has(key))return this.buffers.get(key);
  let b;if(this.test)b=testBuffer(this.ctx,scene,lang);else{const r=await this.fetcher(new URL(n.src,document.baseURI),{signal});if(!r.ok)throw Error("audio HTTP "+r.status);b=await this.ctx.decodeAudioData(await r.arrayBuffer())}
  if(signal.aborted)throw Error("cancelled");
  this.buffers.set(key,b);while(this.buffers.size>8)this.buffers.delete(this.buffers.keys().next().value);return b;
 }
 // Prefetch/decode independently of active narration cancellation. A bounded wait
 // never stalls the film indefinitely; sync retries failed speculative requests.
 preload(scene,lang){
  const key=this.keyFor(scene,lang);if(!this.ctx||!key)return Promise.resolve(null);
  if(this.buffers.has(key))return Promise.resolve(this.buffers.get(key));
  if(this.preloads.has(key))return this.preloads.get(key);
  const controller=new AbortController();let timer;
  const pending=Promise.race([this.decode(scene,lang,controller.signal),new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(Error("preload timeout"))},5500)})]).catch(()=>null).finally(()=>{clearTimeout(timer);this.preloads.delete(key)});
  this.preloads.set(key,pending);return pending;
 }
 async load(scene,lang,signal){const key=this.keyFor(scene,lang),pending=this.preloads.get(key);if(pending){const b=await pending;if(signal.aborted)throw Error("cancelled");if(b)return b}return this.decode(scene,lang,signal)}
 startBuffer(b,local,key,offset){const pos=local-offset;if(pos>=b.duration)return;const node=this.ctx.createBufferSource();node.buffer=b;node.connect(this.voiceGain);const when=this.ctx.currentTime+Math.max(0,-pos),start=Math.max(0,pos);const item={node,key,when,start,offset,duration:b.duration};this.current=item;node.onended=()=>{if(this.current===item){this.current=null}node.disconnect()};node.start(when,start)}
 sync(scene,lang,local,playing,onerror,getLocal=()=>local){const n=scene.narration[lang],key=scene.id+":"+lang,offset=this.test?0:(n.offsetSec??0);
 if(!this.voice||!playing||(!this.test&&!n.src)||!this.ctx||this.ctx.state!=="running"){if(this.activeKey||this.pending||this.current)this.stopVoice();return Promise.resolve(false)}
 if(this.activeKey===key){const c=this.current;if(c){const expected=c.start+Math.max(0,this.ctx.currentTime-c.when),actual=Math.max(0,local-offset);if(this.ctx.currentTime>=c.when&&Math.abs(expected-actual)>.15){this.stopVoice();return this.sync(scene,lang,local,playing,onerror,getLocal)}this.duck(this.voiceVolume>0&&dialogueAt(n.cues,local)&&local-offset<c.duration)}else this.duck(false);return this.pending??Promise.resolve(!!c)}
 if(this.failedKey===key)return Promise.resolve(false);
 this.stopVoice(true);this.activeKey=key;const ticket=this.token,controller=new AbortController();this.abort=controller;
 const task=(async()=>{let timeout;try{const b=await Promise.race([this.load(scene,lang,controller.signal),new Promise((_,reject)=>{timeout=setTimeout(()=>{controller.abort();reject(Error("audio timeout"))},7000)})]);if(ticket!==this.token||controller.signal.aborted)return false;const now=getLocal();if(!Number.isFinite(now)||now<0||now>=scene.durationSec)return false;this.startBuffer(b,now,key,offset);this.duck(!!this.current&&this.voiceVolume>0&&dialogueAt(n.cues,now));return !!this.current}catch(e){if(ticket===this.token){this.failedKey=key;this.activeKey="";this.duck(false);onerror?.(e)}return false}finally{clearTimeout(timeout);if(ticket===this.token){this.pending=null;this.abort=null}}})();
 this.pending=task;return task}
}
