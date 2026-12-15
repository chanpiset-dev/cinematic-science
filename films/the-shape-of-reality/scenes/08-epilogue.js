/* Recapitulation: graphical match cuts between previously explained models.
   The transitions do NOT imply that these geometries physically transform into one another. */
import {line,dot,label,L,gold,blue,series,TAU,ease,mix,globe,glow,blackHole,ring,flatGrid,project} from "../js/core/visuals.js";
import {orbit} from "../js/core/camera.js";
import detector from "./07-equation.js";
const R=144,yaw=2.35,pitch=.32;
const plane=[[-128,105],[128,105],[-128,-151]];
const verts=[[1,0,0],[0,0,1],[0,-1,0]];
const blend=(a,b,p)=>a.map((x,i)=>mix(x,b[i],p));
const sph=(p)=>orbit(p,yaw,pitch).slice(0,2).map(x=>x*R);
const edge=(i,u)=>verts[i].map((x,k)=>Math.cos(u*Math.PI/2)*x+Math.sin(u*Math.PI/2)*verts[(i+1)%3][k]);
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=(x,a,b)=>ease(clamp((x-a)/(b-a)));
const alpha=(c,a,fn)=>{if(a<=0)return;c.save();c.globalAlpha*=a;fn();c.restore()};
const pr=p=>project(p,.26,.32).slice(0,2).map(x=>x*106);
const ringSphere=series(80,u=>sph([Math.cos(u*TAU),0,Math.sin(u*TAU)]));
const coneRing=series(80,u=>pr([1.45*Math.cos(u*TAU),-1.45,1.45*Math.sin(u*TAU)]));
const rayStart=series(80,u=>pr([1.4*u,-1.4*u,0]));
// Light bending is a schematic match cut; actual ray-traced image follows.
const rayEnd=series(80,u=>[-300+600*u,-64-55*Math.exp(-(((-300+600*u)/128)**2))]);
const shotText=(c,v,ja,en)=>label(c,L(v,ja,en),0,186,17,"#d7e4ef");
export function endingStage(t){return t<2.8?0:t<5.3?1:t<7.6?2:t<9.8?3:t<12?4:5}
export function renderEnding(c,t,d,v,q){
const stage=endingStage(t),p=q.p;
if(stage===0){
 const k=smooth(t,.25,1.45),close=smooth(t,.95,2.05);
 // The two detector arms become the two legs of the already established right triangle.
 if(t<.25){detector(c,21.99,22,v,{i:3,p:1});return}
 alpha(c,1-k,()=>{label(c,L(v,"干渉計（模式図）","INTERFEROMETER SCHEMATIC"),20,20,17);label(c,"2015",20,65,42,gold);label(c,L(v,"重力波の初直接検出","FIRST DIRECT DETECTION"),20,111,17,blue)});
 alpha(c,k*.65,()=>flatGrid(c,0,.79));
 const a=blend([-170,-115],plane[0],k),b=blend([-170,120],plane[1],k),z=blend([170,-115],plane[2],k);
 alpha(c,1-k,()=>line(c,[b,a,z],"#8ea6bf",9));line(c,[b,a,z],gold,mix(2,3,k));if(close>0)line(c,[z,blend(z,b,close)],gold,3);
 for(const pt of [a,b,z])dot(c,...pt,4,blue);
 alpha(c,smooth(t,1.7,2.2),()=>{label(c,"180°",35,-12,28,gold);shotText(c,v,"平面の幾何学","EUCLIDEAN GEOMETRY")});return
}
if(stage===1){
 const k=smooth(t,2.8,4.3),tag=smooth(t,4.05,4.65);
 alpha(c,(1-k)*.65,()=>flatGrid(c,0,.79));alpha(c,k,()=>globe(c,R,yaw,pitch,false));
 for(let i=0;i<3;i++){const pts=series(80,u=>blend(blend(plane[i],plane[(i+1)%3],u),sph(edge(i,u)),k));line(c,pts,gold,3.3);dot(c,...pts[0],4,blue)}
 alpha(c,1-k,()=>label(c,"180°",35,-12,28,gold));
 alpha(c,tag,()=>{label(c,"270°",0,-168,28,gold);shotText(c,v,"曲がった空間の幾何学","CURVED SPACE")});return
}
if(stage===2){
 const k=smooth(t,5.3,6.25),reveal=smooth(t,5.75,7.0);
 alpha(c,1-k,()=>{globe(c,R,yaw,pitch,true);label(c,"270°",0,-168,28,gold);shotText(c,v,"曲がった空間の幾何学","CURVED SPACE")});
 // Match the equatorial circle to the future light-cone rim (an editorial transition).
 line(c,ringSphere.map((a,i)=>blend(a,coneRing[i],k)),blue,1.8,.7*k);
 alpha(c,reveal,()=>{for(const sign of [-1,1]){for(let j=1;j<=4;j++){const r=j*1.45/4;line(c,series(64,u=>pr([r*Math.cos(u*TAU),sign*r,r*Math.sin(u*TAU)])),blue,.85,.55)}for(let j=0;j<12;j++){const a=j*TAU/12;line(c,[pr([0,0,0]),pr([1.45*Math.cos(a),sign*1.45,1.45*Math.sin(a)])],blue,1,.5)}}line(c,[pr([0,1.8,0]),pr([0,-1.8,0])],"#d7e4ef",1);label(c,"ct",...pr([0,-1.85,0]),14);dot(c,0,0,4,gold);line(c,rayStart,gold,2.8);shotText(c,v,"時空と光の経路","SPACETIME AND LIGHT")});return
}
if(stage===3){
 const k=smooth(t,7.6,8.9),mass=smooth(t,7.85,8.6);
 alpha(c,1-k,()=>{for(const sign of [-1,1]){for(let j=1;j<=4;j++){const r=j*1.45/4;line(c,series(64,u=>pr([r*Math.cos(u*TAU),sign*r,r*Math.sin(u*TAU)])),blue,.85,.55)}for(let j=0;j<12;j++){const a=j*TAU/12;line(c,[pr([0,0,0]),pr([1.45*Math.cos(a),sign*1.45,1.45*Math.sin(a)])],blue,1,.5)}}line(c,[pr([0,1.8,0]),pr([0,-1.8,0])],"#d7e4ef",1);label(c,"ct",...pr([0,-1.85,0]),14);dot(c,0,0,4,gold);shotText(c,v,"時空と光の経路","SPACETIME AND LIGHT")});
 alpha(c,mass,()=>{glow(c,0,0,105,"rgba(242,170,82,",.85);dot(c,0,0,24,gold)});
 line(c,rayStart.map((a,i)=>blend(a,rayEnd[i],k)),gold,2.8);
 alpha(c,k,()=>{line(c,series(80,u=>[rayEnd[Math.round(u*80)][0],-rayEnd[Math.round(u*80)][1]]),blue,1.5,.7);shotText(c,v,"重力による光の曲がり（模式図）","GRAVITATIONAL LIGHT BENDING · SCHEMATIC")});return
}
if(stage===4){
 const k=smooth(t,9.8,10.7),zoom=smooth(t,10.2,12);
 alpha(c,1-k,()=>{glow(c,0,0,105,"rgba(242,170,82,",.85);dot(c,0,0,24,gold);line(c,rayEnd,gold,2.8);line(c,rayEnd.map(([x,y])=>[x,-y]),blue,1.5,.7);shotText(c,v,"重力による光の曲がり（模式図）","GRAVITATIONAL LIGHT BENDING · SCHEMATIC")});
 alpha(c,k,()=>{blackHole(c,mix(32,54,zoom),t);shotText(c,v,"ブラックホール（光線計算による描画）","BLACK HOLE · RAY-TRACED MODEL")});return
}
// Keep the same numerical black hole behind the equation. Recede into space, rather
// than replacing the image with an unrelated title card.
 const k=smooth(t,12,13.15);
 alpha(c,mix(1,.20,k),()=>{c.save();c.translate(0,mix(0,-35,k));blackHole(c,mix(54,47,k),t);c.restore()});
 alpha(c,1-k,()=>shotText(c,v,"ブラックホール（光線計算による描画）","BLACK HOLE · RAY-TRACED MODEL"));
}
export default renderEnding;
