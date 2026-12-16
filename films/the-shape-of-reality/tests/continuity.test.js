import assert from "node:assert/strict";
import fs from "node:fs";
import {EDITS,visualClock,visualFrame,scorePower} from "../js/core/continuity.js";
import {AudioEngine} from "../js/core/audio.js";
const data=JSON.parse(fs.readFileSync(new URL("../data/timeline.json",import.meta.url)));
for(const [i,s] of data.scenes.entries())for(const lang of ["ja","en"]){
 assert.equal(visualClock(s,i,lang,0),0);
 assert.equal(visualClock(s,i,lang,s.durationSec),s.durationSec);
 let prev=-1;for(let t=0;t<s.durationSec;t+=.025){const v=visualClock(s,i,lang,t);assert.ok(v>=prev&&v<=s.durationSec);prev=v}
 for(const [v,k,o] of EDITS[i].anchors)assert.ok(Math.abs(visualClock(s,i,lang,s.narration[lang].cues[k].start+o)-v)<1e-6);
 if(i>0){const j=visualFrame(data,s.startSec,lang);assert.equal(j.blend.i,i-1);assert.equal(j.blend.amount,0);assert.ok(visualFrame(data,s.startSec+EDITS[i].join/2,lang).blend.amount>.49);assert.equal(visualFrame(data,s.startSec,lang,true).blend,null);assert.ok(Math.abs(scorePower(data,s.startSec)-scorePower(data,s.startSec-.00001))<1e-4)}
 for(const [cut,width] of EDITS[i].cuts){let t=0;while(visualClock(s,i,lang,t)<cut+width/2)t+=.005;const f=visualFrame(data,s.startSec+t,lang);assert.equal(f.blend.i,i);assert.ok(f.blend.amount>.45&&f.blend.amount<.6)}
}
globalThis.document={baseURI:"https://example.invalid/"};
let requests=0;const ctx={decodeAudioData:async()=>({duration:12})};
const a=new AudioEngine({fetcher:async()=>{requests++;return {ok:true,arrayBuffer:async()=>new ArrayBuffer(8)}}});a.ctx=ctx;
const scene=data.scenes[0];const p1=a.preload(scene,"ja"),p2=a.preload(scene,"ja");assert.equal(p1,p2);const loaded=await p1;assert.equal(await a.load(scene,"ja",new AbortController().signal),loaded);assert.equal(requests,1);
for(const s of data.scenes)await a.preload(s,"en");assert.ok(a.buffers.size<=8);
a.fetcher=async()=>({ok:false,status:404});assert.equal(await a.preload(scene,"ja"),null);
console.log("continuity passed: 18 language clocks, 8 chapter joins, internal cuts, reduced motion, score continuity, deduplicated bounded prefetch");
