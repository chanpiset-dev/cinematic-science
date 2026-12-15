import {globe,poincare,label,L,gold,blue,triangle,series,line,TAU,ease,mix} from "../js/core/visuals.js";
import {plane,morphTriangle,ramp} from "../js/core/story.js";
export default function(c,t,d,v,q){if(t<9){globe(c,135,2.35+.12*Math.sin(t*.38),.32,true);if(t>=5)label(c,L(v,"3つの直角","THREE RIGHT ANGLES"),0,-153,15,blue);return}
if(t<12){const k=ramp(t,9,12);c.save();c.scale(1-.18*k,1-.18*k);globe(c,135,2.35,.32,true);c.restore();c.save();c.translate(290*(1-k),0);c.globalAlpha*=k;poincare(c,132,.2);c.restore();return}
if(t<17){poincare(c,132,.2+.22*ramp(t,12,17));label(c,L(v,"ポアンカレ円板","POINCARÉ DISK"),0,-150,14,blue);return}
const k=ramp(t,17,21);for(let i=0;i<3;i++){c.save();c.translate((i-1)*175*(1-k),0);c.scale(.58+.42*k,.58+.42*k);c.globalAlpha*=i===0?1:1-k;if(i===0){plane(c);triangle(c,[[-100,75],[100,75],[-100,-125]])}else if(i===1)globe(c,135,2.35,.32,true);else poincare(c,132,.2);if(k<.75)label(c,["180°","270°","<180°"][i],0,158,24,gold);c.restore()}}
