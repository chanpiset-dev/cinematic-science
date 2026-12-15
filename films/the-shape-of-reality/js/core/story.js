import {line,dot,label,L,gold,blue,series,TAU,ease,mix,globe,glow,project,ring,blackHole} from "./visuals.js";
import {orbit} from "./camera.js";
export const ramp=(t,a,b)=>ease(Math.max(0,Math.min(1,(t-a)/(b-a))));
export const blend=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k));
export const P=[[-105,85],[105,85],[-105,-125]];
export const sphereVerts=[[1,0,0],[0,0,1],[0,-1,0]];
const yaw=2.35,pitch=.32,R=135;
const sp=p=>orbit(p,yaw,pitch).slice(0,2).map(x=>x*R);
export function progressEdge(c,a,b,k,col=gold,w=2.6){if(k<=0)return;const p=blend(a,b,k);line(c,[a,p],col,w);if(k<1)dot(c,...p,3.8,"#fff2cf")}
export function plane(c,alpha=1){c.save();c.globalAlpha*=alpha;const g=c.createLinearGradient(0,-155,0,140);g.addColorStop(0,"#172a38");g.addColorStop(1,"#09141e");c.fillStyle=g;c.fillRect(-264,-150,528,280);for(let x=-252;x<=252;x+=28)line(c,[[x,-150],[x,130]],blue,.65,.19);for(let y=-140;y<=130;y+=28)line(c,[[-264,y],[264,y]],blue,.65,.19);c.restore()}
export function buildTriangle(c,t){const a=P[0],b=P[1],z=P[2];for(const [p,start] of [[a,-.32],[b,.7],[z,2.3]]){const k=ramp(t,start,start+.32);if(k>0){dot(c,...p,4*k,blue);if(k<1)glow(c,...p,17*k,"rgba(130,201,250,",.5)}}progressEdge(c,a,b,ramp(t,.8,2.2));progressEdge(c,b,z,ramp(t,2.4,3.85));progressEdge(c,z,a,ramp(t,3.9,5.0));if(t>=5){const k=ramp(t,5,5.5);line(c,[[-105,85-20*k],[-105+20*k,85-20*k],[-105+20*k,85]],"#fff0cf",1.5);for(const [start,x,y,txt] of [[5.25,-73,55,"90°"],[5.8,61,61,"45°"],[6.35,-77,-83,"45°"]]){c.save();c.globalAlpha*=ramp(t,start,start+.3);label(c,txt,x,y,17,gold);c.restore()}}}
export function morphTriangle(c,k){if(k>=.999){globe(c,R,yaw,pitch,true);return}plane(c,1-k);c.save();c.globalAlpha*=k;globe(c,R,yaw,pitch,false);c.restore();for(let i=0;i<3;i++){const pts=series(60,u=>{const a=sphereVerts[i],b=sphereVerts[(i+1)%3],p=a.map((x,j)=>Math.cos(u*Math.PI/2)*x+Math.sin(u*Math.PI/2)*b[j]);return blend(blend(P[i],P[(i+1)%3],u),sp(p),k)});line(c,pts,gold,2.8);dot(c,...pts[0],3,blue)}}
// Software 3D perspective projection of a shaded schematic grid, not a GR embedding.
export function curvedMesh(c,{strength=1,angle=.38,scale=72,center=[0,0],mass=true}={}){
 const pts=(x,z)=>[x, strength*.9*Math.exp(-(x*x+z*z)/.9),z];
 const pr=p=>project(p,angle,.57,5).map((x,i)=>i<2?x*scale:x);
 const cells=[];for(let i=0;i<16;i++)for(let j=0;j<16;j++){const x=-2+i*.25,z=-2+j*.25,poly=[[x,z],[x+.25,z],[x+.25,z+.25],[x,z+.25]].map(([a,b])=>pr(pts(a,b)));cells.push({poly,depth:poly.reduce((s,p)=>s+p[2],0)/4,i,j})}
 cells.sort((a,b)=>b.depth-a.depth);c.save();c.translate(...center);
 for(const {poly,i,j} of cells){c.beginPath();poly.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=(i+j)%2?"#142b3d":"#19364a";c.fill();c.strokeStyle="#557e99";c.lineWidth=.45;c.stroke()}
 if(mass)massBall(c,0,-8,scale*.25);c.restore()
}
export function massBall(c,x,y,r){if(r<=0)return;glow(c,x,y,r*2.3,"rgba(241,168,75,",.38);const g=c.createRadialGradient(x-r*.32,y-r*.4,r*.05,x,y,r);g.addColorStop(0,"#fff2c5");g.addColorStop(.4,"#e5a753");g.addColorStop(1,"#68311b");c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
// Continuous light cone built from circular wave fronts; ct is in length units.
export function conePoint(p,pitch=.52,yaw=.18,R=82){return project(p,yaw,pitch,6).slice(0,2).map(x=>x*R)}
export function wavefront(c,r,ct,pitch,yaw,R=82,alpha=1){if(r<=0)return;const pts=series(96,u=>conePoint([r*Math.cos(u*TAU),-ct,r*Math.sin(u*TAU)],pitch,yaw,R));line(c,pts,blue,1.5,alpha)}
export function cone(c,{extent=1.5,pitch=.52,yaw=.18,R=82,past=0,rays=0,world=0,outer=0}={}){
 const pr=p=>conePoint(p,pitch,yaw,R);
 for(const [sg,h] of [[1,extent],[-1,past]]){if(h<=0)continue;const facets=[];for(let j=0;j<40;j++){const a=j*TAU/40,b=(j+1)*TAU/40;const A=pr([h*Math.cos(a),-sg*h,h*Math.sin(a)]),B=pr([h*Math.cos(b),-sg*h,h*Math.sin(b)]);facets.push([A,B,Math.sin((a+b)/2+yaw)])}facets.sort((a,b)=>b[2]-a[2]);for(const [a,b,z] of facets){c.beginPath();c.moveTo(0,0);c.lineTo(...a);c.lineTo(...b);c.closePath();c.fillStyle="rgba(91,166,216,"+(.023+.045*(1-z)/2)+")";c.fill()}for(let j=1;j<=5;j++)wavefront(c,h*j/5,sg*h*j/5,pitch,yaw,R,.56);for(let j=0;j<12;j++){const a=j*TAU/12;line(c,[[0,0],pr([h*Math.cos(a),-sg*h,h*Math.sin(a)])],blue,.7,.35)}}
 line(c,[pr([0,1.8,0]),pr([0,-1.9,0])],"#a4b7ca",.8);label(c,"ct",...pr([0,-2.05,0]),14);
 line(c,[pr([-1.8,0,0]),pr([1.8,0,0])],"#a4b7ca",.7,.55);label(c,"x",...pr([1.95,0,0]),13);
 line(c,[pr([0,0,-1.8]),pr([0,0,1.8])],"#a4b7ca",.7,.55);label(c,"y",...pr([0,0,1.95]),13);
 dot(c,0,0,3.5,gold);
 if(rays>0){const h=extent*rays,p=pr([h,-h,0]);line(c,[[0,0],p],"#fff3db",2.5);dot(c,...p,3.5,"#fff3db")}
 if(world>0){const h=extent*world,pts=series(50,u=>pr([.22*h*u,-h*u,.14*h*u]));line(c,pts,gold,2.8);dot(c,...pts.at(-1),4,gold)}
 if(outer>0){const pt=pr([1.6,-.65,0]);dot(c,...pt,4,"#df9c95");line(c,[[0,0],pt],"#df9c95",.8,.25)}
}
export function bendingRay(c,k=1,progress=1,center=[0,0],scale=1){c.save();c.translate(...center);c.scale(scale,scale);const pts=series(100,u=>{const x=-210+420*u;return[x,-42-56*k*Math.exp(-(x*x)/8500)+k*.22*x]});const n=Math.max(2,Math.ceil(pts.length*progress));line(c,pts.slice(0,n),"#fff2cd",2.4);dot(c,...pts[n-1],3,"#fff2cd");c.restore()}
export function waveRing(c,t,scale=1){c.save();c.scale(scale,scale);const h=.12*Math.sin(t*3.1);ring(c,0,0,110,"#526779",1);for(let i=0;i<24;i++){const a=i*TAU/24;dot(c,110*(1+h)*Math.cos(a),110*(1-h)*Math.sin(a),3,blue)}line(c,series(100,u=>[110*(1+h)*Math.cos(u*TAU),110*(1-h)*Math.sin(u*TAU)]),gold,1.8);c.restore()}
