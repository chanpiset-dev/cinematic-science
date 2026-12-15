import {line,dot,label,L,gold,blue,globe} from "../js/core/visuals.js";
import {plane,buildTriangle,morphTriangle,ramp,progressEdge} from "../js/core/story.js";
export default function(c,t,d,v,q){if(t<8){plane(c);buildTriangle(c,t);return}
if(t<11){plane(c);const k=ramp(t,8,9);for(const y of [-64,64]){progressEdge(c,[-210,y],[210,y],k);if(k>=1)dot(c,-210+420*ramp(t,9,11),y,4,blue)}label(c,L(v,"平行な直線","PARALLEL LINES"),0,0,17);return}
morphTriangle(c,ramp(t,11,14))}
