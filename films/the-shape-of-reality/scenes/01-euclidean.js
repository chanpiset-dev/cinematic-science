import {triangle,line,dot,label,L,gold,blue,ease,globe} from "../js/core/visuals.js";
export default function(c,t,d,v,q){const p=q.p;
if(q.i===3){c.save();c.translate(-157,0);c.scale(.65,.65);triangle(c,[[-145,112],[115,112],[-145,-148]]);c.restore();c.save();c.translate(157,0);globe(c,104,2.35,.32,true);c.restore();label(c,L(v,"平面","PLANE"),-157,145,19);label(c,L(v,"球面","SPHERE"),157,145,19);return}
const g=c.createLinearGradient(0,-190,0,190);g.addColorStop(0,"#132330");g.addColorStop(1,"#071019");c.fillStyle=g;c.fillRect(-320,-185,640,370);
for(let x=-315;x<=315;x+=35)line(c,[[x,-185],[x,185]],"#6f8ca8",.6,.32);
for(let y=-175;y<=175;y+=35)line(c,[[-320,y],[320,y]],"#6f8ca8",.6,.32);
if(q.i<=1){const a=[[-128,105],[128,105],[-128,-151]];triangle(c,a);if(q.i===1){for(const [x,y,txt] of [[-96,74,"90°"],[79,78,"45°"],[-99,-96,"45°"]])label(c,txt,x,y,18,"#fff0c9");line(c,[[-128,81],[-104,81],[-104,105]],"#fff0c9",1.5)}}else{for(const y of [-75,75]){line(c,[[-280,y],[280,y]],gold,3);dot(c,-250+500*ease(p),y,4,blue)}label(c,L(v,"平行な直線","PARALLEL LINES"),0,0,18)}
}
