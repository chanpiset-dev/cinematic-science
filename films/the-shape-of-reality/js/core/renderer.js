import {locate,shot} from "./timeline.js";import {drawBackground,reset} from "./visuals.js";
export function safeBounds(w,h,chapterBottom,captionTop,footerTop,formulaHeight,kind,width=600){
 const bottom=Math.min(captionTop,footerTop)-10,top=Math.min(bottom-30,chapterBottom+10);
 const formulaTop=kind==="angle"?Math.max(top,bottom-formulaHeight):top;
 const artTop=kind==="paired"?formulaTop+formulaHeight+10:top,artBottom=kind==="angle"?formulaTop-10:bottom;
 return {top:artTop,bottom:artBottom,formulaTop,scale:Math.max(.04,Math.min((w-24)/width,(artBottom-artTop)/390)),center:(artTop+artBottom)/2};
}
export class Renderer{constructor(canvas,scenes,data){this.canvas=canvas;this.c=canvas.getContext("2d");this.scenes=scenes;this.data=data;this.reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;this.resize();new ResizeObserver(()=>this.resize()).observe(canvas)}resize(){const r=this.canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);this.w=r.width;this.h=r.height;this.d=d;this.canvas.width=Math.max(1,Math.round(r.width*d));this.canvas.height=Math.max(1,Math.round(r.height*d))}
 render(time,lang){if(!this.w||!this.h)return;const {i,s,local}=locate(this.data,time),q=shot(s,local),c=this.c;reset(c,this.d);drawBackground(c,this.w,this.h,this.reduce?0:time);
 const film=document.getElementById("film"),y=film.getBoundingClientRect().top,formula=document.getElementById("formula"),caption=document.getElementById("captions"),chapter=document.querySelector(".chapter-label"),footer=document.querySelector("footer");
 const kind=formula.hidden?"":formula.classList.contains("angle")?"angle":formula.classList.contains("paired")?"paired":"";
 const cb=chapter.getBoundingClientRect().bottom-y,ft=footer.getBoundingClientRect().top-y,ct=caption.textContent?caption.getBoundingClientRect().top-y:ft;
 const fh=kind?formula.getBoundingClientRect().height:0,b=safeBounds(this.w,this.h,cb,ct,ft,fh,kind,i>=6?670:600);
 if(kind){formula.style.top=b.formulaTop+"px";formula.style.bottom="auto"}else{formula.style.top="";formula.style.bottom=""}
 const v={w:this.w,h:this.h,scale:b.scale,lang,reduced:this.reduce};this.bounds=b;c.save();c.translate(this.w/2,b.center);c.scale(b.scale,b.scale);this.scenes[i](c,this.reduce?Math.max(s.shotCues[q.i],(s.shotCues[q.i+1]??s.durationSec)-.15):local,s.durationSec,v,this.reduce?{...q,p:.5}:q);c.restore()}}
