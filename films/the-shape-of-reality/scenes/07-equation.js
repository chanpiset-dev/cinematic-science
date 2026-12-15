import {blackHole,label,L,gold,blue,line,series,TAU} from "../js/core/visuals.js";
import {curvedMesh,massBall,bendingRay,ramp,waveRing} from "../js/core/story.js";
export default function(c,t,d,v,q){
 if(t<2){blackHole(c,54-16*ramp(t,0,2),t);return}
 if(t<12){const k=ramp(t,2,4),mass=ramp(t,2,3);c.save();c.translate(-142,25);curvedMesh(c,{strength:k,angle:.38+.18*ramp(t,4,12),scale:60,mass:false});bendingRay(c,k,ramp(t,4,9),[0,0],.55);c.restore();c.save();c.translate(142,25);massBall(c,0,0,42*mass);c.restore();label(c,L(v,"曲率の模式図","CURVATURE SCHEMATIC"),-142,128,13,blue);label(c,L(v,"質量源の例","EXAMPLE: MASS SOURCE"),142,128,13,gold);return}
 if(t<15){const k=ramp(t,12,15),r=65*(1-k)+12,a=t*1.6;for(const s of [-1,1]){c.save();c.translate(s*r*Math.cos(a),s*r*Math.sin(a)*.6);blackHole(c,10,t);c.restore()}return}
 waveRing(c,t-15);label(c,L(v,"重力波・振幅を誇張","GRAVITATIONAL WAVE · EXAGGERATED"),0,133,13);
 if(t>=19){label(c,L(v,"2015年　初の直接検出","2015 · FIRST DIRECT DETECTION"),0,-135,22,gold)}
}
