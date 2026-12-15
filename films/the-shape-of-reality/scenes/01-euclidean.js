import {line,dot,label,L,gold,blue,globe} from "../js/core/visuals.js";
import {plane,buildTriangle,morphTriangle,ramp,progressEdge} from "../js/core/story.js";
export default function(c,t,d,v,q){if(t<8){plane(c);buildTriangle(c,t);return}
if(t<11){plane(c);buildTriangle(c,7);const k=ramp(t,8,9)*(1-ramp(t,10,11));for(const y of [-64,64]){c.save();c.globalAlpha*=k;progressEdge(c,[-210,y],[210,y],ramp(t,8,9),blue,1.2);c.restore()}return}
morphTriangle(c,ramp(t,11,14))}
