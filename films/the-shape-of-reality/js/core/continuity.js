import {clamp,locate,shot} from "./timeline.js";

// Editorial animation landmarks in the original scene time, tied to measured speech cues.
// Each landmark: [visual time, cue index, seconds relative to spoken cue start].
export const EDITS=[
 {anchors:[[7,1,0]],cuts:[],join:.55},
 {anchors:[[6.7,1,0],[8,2,0],[11,3,0]],cuts:[],join:.45},
 {anchors:[[5,1,0],[9,2,0],[17,3,0]],cuts:[[17,.55]],join:.4},
 {anchors:[[4,1,0],[7,2,0],[10,3,0],[13,4,0]],cuts:[[7,.65]],join:.7},
 {anchors:[[5,1,0],[11,2,0],[14,3,0],[16,4,0],[18,5,0],[21,6,0]],cuts:[[11,.4]],join:.5},
 {anchors:[[8,1,0],[11,2,0],[14,3,0]],cuts:[[8,.65],[14,.6]],join:.4},
 {anchors:[[3,1,0],[8,2,0],[11,3,0],[17.5,4,0],[20.5,5,0],[24,6,0]],cuts:[],join:.45},
 {anchors:[[2,0,0],[7,1,0],[12,2,0],[19,3,0]],cuts:[[2,.7],[12,.6],[15,.65]],join:.45},
 {anchors:[[2,0,0]],cuts:[],join:.4}
];
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
export function visualClock(scene,index,lang,local){
 const cues=scene.narration[lang].cues, d=scene.durationSec;
 const points=[[0,0],...EDITS[index].anchors.map(([v,k,offset])=>[cues[k].start+offset,v]),[d,d]];
 const t=clamp(local,0,d);
 for(let j=1;j<points.length;j++){const [b,v]=points[j],[a,u]=points[j-1];if(t<=b)return u+(v-u)*(t-a)/(b-a)}
 return d;
}
export function visualFrame(data,time,lang,reduced=false){
 const {i,s,local}=locate(data,time),t=visualClock(s,i,lang,local);
 const frame={i,t,q:shot(s,t),blend:null};
 if(reduced)return frame;
 const join=EDITS[i].join;
 if(i>0&&local<join){const prev=data.scenes[i-1];frame.blend={i:i-1,t:prev.durationSec-.001,amount:smooth(local/join)};return frame}
 for(const [cut,width] of EDITS[i].cuts)if(t>=cut&&t<cut+width){frame.blend={i,t:cut-.001,amount:smooth((t-cut)/width)};break}
 return frame;
}
const powers=[.55,.50,.57,.49,.66,.83,1,.76,.42];
export function scorePower(data,time){
 const {i,s,local}=locate(data,time),w=1.5;
 if(i>0&&local<w)return powers[i-1]+(powers[i]-powers[i-1])*smooth(local/w);
 return powers[i];
}

// Narration-synchronized graphic titles fade without changing their layout footprint.
export function formulaOpacity(i,t){
 const ranges={1:[[6.7,8]],2:[[5,9],[11,17]],7:[[2,12]],8:[[6,9.4]]};
 const r=(ranges[i]??[]).find(([a,b])=>t>=a&&t<b);
 if(!r)return 0;const [a,b]=r;
 return smooth((t-a)/.3)*smooth((b-t)/.25);
}
export function chapterOpacity(data,i,local){
 const d=data.scenes[i].durationSec;
 return (i===0?1:smooth(local/.48))*(i===data.scenes.length-1?1:smooth((d-local)/.42));
}
