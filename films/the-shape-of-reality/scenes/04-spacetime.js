import {line,dot,label,L,gold,blue,TAU,glow} from "../js/core/visuals.js";
import {plane,wavefront,cone,conePoint,ramp,curvedMesh,massBall} from "../js/core/story.js";
export default function(c,t,d,v,q){
 if(t<5){plane(c);const r=.9+.95*Math.min(1,t/5);wavefront(c,r,0,1.57,0,82);dot(c,0,0,3.5,gold);line(c,[[0,0],[r*82,0]],gold,1.3);label(c,L(v,"光は一定の速さで広がる","LIGHT SPREADS AT CONSTANT SPEED"),0,147,15);return}
 if(t<11){const k=ramp(t,5,8),pitch=1.57-1.05*k,extent=1.85-.35*ramp(t,5,11);plane(c,1-k);for(let j=1;j<=6;j++){const r=j*extent/6;wavefront(c,r,r*k,pitch,.18*k,82,j===6?1:k*.84)}line(c,[conePoint([0,0,0],pitch,.18*k),conePoint([0,-1.9*k,0],pitch,.18*k)],"#a4b7ca",1);label(c,"ct",...conePoint([0,-2.05*k,0],pitch,.18*k),14);dot(c,0,0,3.5,gold);label(c,L(v,"各時刻の波面を重ねる","STACK THE WAVEFRONTS IN TIME"),0,147,15);return}
 if(t<21){const past=1.12*ramp(t,11,14),rays=ramp(t,14,16),world=ramp(t,16,18),outer=ramp(t,18,19);cone(c,{past,rays,world,outer});label(c,L(v,t<14?"光円錐":t<18?"光と物体の世界線":"光円錐の外側には届かない",t<14?"LIGHT CONE":t<18?"LIGHT & MATTER WORLDLINES":"NO CAUSAL SIGNAL OUTSIDE"),0,147,15);if(t>=14){label(c,L(v,"未来","FUTURE"),-160,-98,13,blue);label(c,L(v,"過去","PAST"),-155,92,13,blue)}if(t>=18){const pt=conePoint([1.6,-.65,0]);label(c,L(v,"到達不可","UNREACHABLE"),pt[0]+15,pt[1]-12,12,"#df9c95")}return}
 const k=ramp(t,21,24);c.save();c.globalAlpha*=1-k;cone(c,{past:1.12,rays:1,world:1,outer:1});c.restore();c.save();c.globalAlpha*=k;curvedMesh(c,{strength:k,angle:.38,scale:89});c.restore();label(c,L(v,"重力がある時空へ（模式図）","CURVED SPACETIME · SCHEMATIC"),0,147,14,gold)
}
