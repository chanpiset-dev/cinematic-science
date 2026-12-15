import {galaxy,line,dot,L,label,blue,gold,ease} from "../js/core/visuals.js";
import {plane,P,ramp,blend} from "../js/core/story.js";
export default function(c,t,d,v,q){if(t<7){galaxy(c,-25+25*ramp(t,0,7),0,140+60*ramp(t,0,7),.35,9);if(t>3)label(c,L(v,"幾何学から時空へ","FROM GEOMETRY TO SPACETIME"),0,-150,18,gold);return}
const k=ramp(t,7,11);c.save();c.globalAlpha*=1-k;galaxy(c,0,0,200,.35,9);c.restore();plane(c,k);const p=blend([0,0],P[0],k);dot(c,...p,4,blue)}
