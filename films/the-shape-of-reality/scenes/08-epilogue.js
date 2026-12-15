import {blackHole,label,L,gold,blue,galaxy,line} from "../js/core/visuals.js";
import {ramp,waveRing} from "../js/core/story.js";
export function endingStage(t){return t<2?0:t<6?1:2}
export default function(c,t,d,v,q){if(t<2){waveRing(c,7+t,1-.65*ramp(t,0,2));return}
 const k=ramp(t,2,7);blackHole(c,42-11*k,t);
 if(t>=6){c.save();c.globalAlpha*=ramp(t,6,7.2);c.fillStyle="#03070d88";c.fillRect(-320,-170,640,340);c.restore()}
}
