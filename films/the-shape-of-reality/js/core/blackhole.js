/* Schwarzschild null geodesic, G=c=M=1. Distant observer; disk 6<=r<=28.
   Midpoint integration; approximate color/emissivity, no spin. */
const N=480,H=280,X=31,Y=18;
export function traceRay(x,y,inc=1.40,step=.022){
const b=Math.hypot(x,y);if(b<.08)return{kind:"capture"};const A=Math.cos(inc),B=y/b*Math.sin(inc);let cross=Math.atan2(-A,B);while(cross<=0)cross+=Math.PI;let u=0,du=1/b,phi=0;
for(let k=0;k<950;k++){const old=u,oldphi=phi,mid=u+du*step*.5,vm=du+(3*u*u-u)*step*.5;u+=vm*step;du+=(3*mid*mid-mid)*step;phi+=step;
if(phi>=cross){const frac=(cross-oldphi)/step,uc=old+(u-old)*frac;if(uc>0){const r=1/uc;if(r>=6&&r<=28){const a=Math.atan2(x/b*Math.sin(cross),Math.sin(inc)*Math.cos(cross)-y/b*Math.cos(inc)*Math.sin(cross));return{kind:"disk",r,a,order:Math.floor(cross/Math.PI)}}}cross+=Math.PI}
if(u>=.5)return{kind:"capture"};if(u<0&&phi>.1)return{kind:"escape"}}return{kind:"capture"}}
export function classifyImpact(b,step=.004){let u=0,du=1/b;for(let k=0;k<12000;k++){const m=u+du*step*.5,vm=du+(3*u*u-u)*step*.5;u+=vm*step;du+=(3*m*m-m)*step;if(u>=.5)return"capture";if(u<0&&k>5)return"escape"}return"uncertain"}
let cached=null;
function texture(){if(cached)return cached;const canvas=document.createElement("canvas");canvas.width=N;canvas.height=H;const c=canvas.getContext("2d"),im=c.createImageData(N,H),d=im.data;
for(let j=0;j<H;j++)for(let i=0;i<N;i++){const x=(2*(i+.5)/N-1)*X,y=(1-2*(j+.5)/H)*Y,k=4*(j*N+i),hit=traceRay(x,y);
if(hit.kind==="disk"){const {r,a,order}=hit;const f=.73+.27*Math.sin(13*Math.log(r)+a*6+1.8*Math.sin(a*3+r*.6));const turb=.94+.06*Math.sin(r*4.1+a*11)*Math.sin(r*2.7-a*5);const edge=Math.min(1,(r-6)*1.6)*Math.min(1,(28-r)/4);const speed=1/Math.sqrt(r-2),doppler=(1-speed*Math.sin(1.4)*Math.cos(a))**-3;const val=Math.max(0,Math.min(1,1-Math.exp(-3.8*edge*f*turb*doppler*(6/r)**1.45*(order?1.05:1))));d[k]=255;d[k+1]=Math.round(139+108*val);d[k+2]=Math.round(77+151*val**1.35);d[k+3]=Math.round(255*val)}
else if(hit.kind==="capture"){d[k]=0;d[k+1]=0;d[k+2]=0;d[k+3]=255}}
c.putImageData(im,0,0);cached=canvas;return canvas}
export function renderHole(c,R,phase){const canvas=texture(),w=R*X/Math.sqrt(27),h=R*Y/Math.sqrt(27);c.save();c.rotate(-.12);c.imageSmoothingEnabled=true;c.shadowColor="rgba(255,139,43,.3)";c.shadowBlur=8;c.drawImage(canvas,-w,-h,2*w,2*h);c.shadowBlur=0;c.restore()}
