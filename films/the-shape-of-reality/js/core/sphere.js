import {orbit,TAU} from "./camera.js";
const sphere=(a,b)=>[Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)];
const sample=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
export function visibleRuns(points,yaw,pitch,R){const a=points.map(p=>orbit(p,yaw,pitch));const runs=[];let run=[];const project=p=>[p[0]*R,p[1]*R];for(let i=0;i<a.length;i++){const p=a[i],prev=a[i-1];if(prev&&(prev[2]<=0)!==(p[2]<=0)){const k=prev[2]/(prev[2]-p[2]);const edge=project(prev.map((x,j)=>x+k*(p[j]-x)));run.push(edge);if(p[2]>0){if(run.length>1)runs.push(run);run=[]}}if(p[2]<=0)run.push(project(p))}if(run.length>1)runs.push(run);return runs}
function stroke(c,pts,col,w,alpha){c.save();c.globalAlpha*=alpha;c.strokeStyle=col;c.lineWidth=w;c.lineCap="round";c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.restore()}
export function drawGlobe(c,R,yaw,pitch,triangle=false){
const visible=(pts,col,w,alpha)=>visibleRuns(pts,yaw,pitch,R).forEach(run=>stroke(c,run,col,w,alpha));
c.save();c.beginPath();c.arc(0,0,R,0,TAU);c.clip();const g=c.createRadialGradient(-R*.36,-R*.45,R*.04,0,0,R*1.04);g.addColorStop(0,"#a4c6d6");g.addColorStop(.34,"#527b90");g.addColorStop(.72,"#183b52");g.addColorStop(1,"#06121e");c.fillStyle=g;c.fillRect(-R,-R,2*R,2*R);
for(let i=0;i<16;i++)visible(sample(96,u=>sphere(i*TAU/16,u*Math.PI-Math.PI/2)),"#a5c6d8",.7,.52);
for(let j=-5;j<=5;j++)visible(sample(120,u=>sphere(u*TAU,j*Math.PI/12)),"#a5c6d8",.7,.45);
if(triangle){const verts=[[1,0,0],[0,0,1],[0,-1,0]];const edges=[sample(80,u=>sphere(0,-u*Math.PI/2)),sample(80,u=>sphere(Math.PI/2,-u*Math.PI/2)),sample(80,u=>sphere(u*Math.PI/2,0))];for(const e of edges)visible(e,"#ffe1a0",3.3,1);for(let i=0;i<3;i++){const p=verts[i],a=verts[(i+1)%3],b=verts[(i+2)%3],k=.14;const arc=sample(20,u=>p.map((x,j)=>Math.cos(k)*x+Math.sin(k)*(Math.cos(u*Math.PI/2)*a[j]+Math.sin(u*Math.PI/2)*b[j])));visible(arc,"#fff3cc",2,1);const z=orbit(p,yaw,pitch);if(z[2]<0){c.fillStyle="#fff2cc";c.beginPath();c.arc(z[0]*R,z[1]*R,3,0,TAU);c.fill()}}}
c.restore();c.strokeStyle="#9cc7df";c.lineWidth=1.2;c.beginPath();c.arc(0,0,R,0,TAU);c.stroke();
}
