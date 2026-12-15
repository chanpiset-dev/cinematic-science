import {line,dot,label,L,gold,blue,series,TAU,project,glow} from "../js/core/visuals.js";
import {ramp,curvedMesh,massBall,bendingRay} from "../js/core/story.js";
// Shared orbital phase. The second coordinate represents independently scaled display time, not ct in spatial units.
export function orbitEvent(u){const a=TAU*1.6*u;return [Math.cos(a),1.35-2.7*u,Math.sin(a)]}
export default function(c,t,d,v,q){
 if(t<8){curvedMesh(c,{strength:1,angle:.38+.22*ramp(t,0,8),scale:89});const k=ramp(t,3,8);if(k>0)bendingRay(c,1,k,[0,-10],.78);return}
 if(t<14){const u=Math.min(1,(t-8)/5.7),a=TAU*1.6*u;const mark="#fff0c7";
 c.save();c.translate(-135,-8);curvedMesh(c,{strength:1,angle:.5,scale:37,mass:false});massBall(c,0,0,21);
 const pr=a=>[76*Math.cos(a),42*Math.sin(a)];line(c,series(120,z=>pr(z*TAU)),blue,1.2,.65);
 line(c,series(100,z=>pr(a-.8*(1-z))),blue,3,.8);const p=pr(a);glow(c,...p,12,"rgba(120,197,246,",.65);dot(c,...p,5,mark);c.restore();
 c.save();c.translate(135,-8);const pp=z=>project(orbitEvent(z),.25,.18,5).slice(0,2).map((x,i)=>x*(i===0?61:75));
 line(c,[[0,117],[0,-119]],blue,.9);line(c,[[-4,-111],[0,-119],[4,-111]],blue,1.1);label(c,"t",12,-124,14,blue);
 const pts=series(160,z=>pp(z*u));line(c,pts,gold,5,.12);line(c,pts,gold,2.3);const end=pts.at(-1);glow(c,...end,13,"rgba(255,205,125,",.65);dot(c,...end,4.5,"#fff0c7");
 for(let k=1;k<=5;k++){const s=k/6;if(s<u){const p=pp(s);dot(c,...p,2.2,gold)}}c.restore();
 label(c,L(v,"空間の軌道","SPATIAL ORBIT"),-135,124,14);label(c,L(v,"時空の世界線","WORLDLINE"),135,124,14);label(c,L(v,"同じ時刻","SAME MOMENT"),0,151,13,mark);return}
 massBall(c,0,0,24);bendingRay(c,1,ramp(t,14,18));}
