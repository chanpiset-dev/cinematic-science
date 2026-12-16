import {galaxy,blackHole,glow,dot,line,series,label,L,gold,blue,mix} from "../js/core/visuals.js";
import {massBall,bendingRay,ramp} from "../js/core/story.js";
import {lensRoots,lensImage} from "../js/core/lens.js";export {lensRoots};
const sourceX=-220,observerX=220,S=56;
export function rayVertices(beta){return lensRoots(beta).map(theta=>[[sourceX,2*S*beta],[0,S*theta],[observerX,0]])}
function side(c,v,beta,k,opacity=1){c.save();c.globalAlpha*=opacity;
 galaxy(c,sourceX,2*S*beta,38,.2,13);massBall(c,0,0,25);dot(c,observerX,0,5,blue);
 for(const [j,path] of rayVertices(beta).entries()){const progress=Math.min(1,Math.max(0,k-j*.12));if(progress<=0)continue;
 const [a,b,z]=path;const pts=series(100,u=>{const s=u*progress;return s<.5?[mix(a[0],b[0],s*2),mix(a[1],b[1],s*2)]:[mix(b[0],z[0],2*s-1),mix(b[1],z[1],2*s-1)]});line(c,pts,gold,5,.12);line(c,pts,gold,1.9);const p=pts.at(-1);dot(c,...p,3,"#fff0c7");
 if(progress>=.999){c.save();c.setLineDash([4,5]);line(c,[z,[sourceX,2*b[1]]],blue,.8,.4);c.restore()}}
 label(c,L(v,"遠くの銀河","DISTANT GALAXY"),sourceX,-83,13);label(c,L(v,"レンズ天体","LENS"),0,85,13);label(c,L(v,"観測者","OBSERVER"),observerX,30,13);c.restore()}
function view(c,v,beta,R){glow(c,0,0,R*1.7,"rgba(95,153,211,",.2);lensImage(c,beta,R);galaxy(c,0,0,R*.26,.3,21)}
export default function(c,t,d,v,q){
 if(t<2){const k=ramp(t,0,2);c.save();c.globalAlpha*=1-k;massBall(c,0,0,24);bendingRay(c,1,1);c.restore();side(c,v,.55,.16*k,k);return}
 if(t<8){side(c,v,.55,Math.min(1.12,.16+(t-2)/5));return}
 if(t<11){const k=ramp(t,8,11);c.save();c.translate(-135*k,0);c.scale(1-.48*k,1-.48*k);side(c,v,.55,1.12);c.restore();if(k>.001){c.save();c.translate(156,0);c.scale(k,k);view(c,v,.55,60);c.restore()}if(k>.7)label(c,L(v,"観測される像","OBSERVED IMAGE"),156,105,13);return}
 if(t<16){const k=ramp(t,11,15),beta=.55*(1-k),zoom=ramp(t,14.7,16);c.save();c.globalAlpha*=1-zoom;c.translate(-135,0);c.scale(.52,.52);side(c,v,beta,1.12);c.restore();c.save();c.translate(156*(1-zoom),0);view(c,v,beta,mix(60,102,zoom));c.restore();if(t>=15)label(c,L(v,"アインシュタインリング","EINSTEIN RING"),156*(1-zoom),128,15,gold);return}
 if(t<17.5){view(c,v,0,102);label(c,L(v,"アインシュタインリング","EINSTEIN RING"),0,128,15,gold);return}if(t<18.5){const k=ramp(t,17.5,18.5);c.save();c.scale(1+.20*k,1+.20*k);c.globalAlpha*=1-ramp(t,17.5,18);view(c,v,0,102);c.restore();c.save();c.globalAlpha*=ramp(t,18,18.5);blackHole(c,40,t);c.restore();return}
 blackHole(c,40+14*ramp(t,18.5,24),t);
 if(t>=24)label(c,L(v,"ブラックホールのシャドウ","BLACK HOLE SHADOW"),0,123,15,gold)
}
