/* Dimensionless point-mass thin lens, finite extended source. */
export const lensRoots=(b,e=1)=>[(b+Math.sqrt(b*b+4*e*e))/2,(b-Math.sqrt(b*b+4*e*e))/2];
export function sourcePosition(x,y){const r2=x*x+y*y;return r2<1e-9?[Infinity,Infinity]:[x*(1-1/r2),y*(1-1/r2)]}
export function brightness(x,y,beta){const [u,v]=sourcePosition(x,y);return Math.exp(-.5*(((u-beta)/.19)**2+(v/.13)**2))}
let cache=null,last=null;
export function lensImage(c,beta,R){const b=Math.round(beta*80)/80;if(!cache){cache=document.createElement("canvas");cache.width=cache.height=192}if(b!==last){const cc=cache.getContext("2d"),im=cc.createImageData(192,192);for(let j=0;j<192;j++)for(let i=0;i<192;i++){const x=(i-95.5)/48,y=(j-95.5)/48,I=brightness(x,y,b),k=(j*192+i)*4;im.data[k]=Math.round(110+145*I);im.data[k+1]=Math.round(174+65*I);im.data[k+2]=Math.round(235+20*I);im.data[k+3]=Math.round(255*Math.pow(I,.65))}cc.putImageData(im,0,0);last=b}c.drawImage(cache,-2*R,-2*R,4*R,4*R)}
