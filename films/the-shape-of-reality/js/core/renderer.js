import {shot} from "./timeline.js";
import {visualFrame} from "./continuity.js";import {drawBackground,reset} from "./visuals.js";
export function safeBounds(w,h,chapterBottom,captionTop,footerTop,formulaHeight,kind,width=600){
 const bottom=Math.min(captionTop,footerTop)-10,top=Math.min(bottom-30,chapterBottom+10);
 const formulaTop=kind==="angle"?Math.max(top,bottom-formulaHeight):top;
 const artTop=kind==="paired"?formulaTop+formulaHeight+10:top,artBottom=kind==="angle"?formulaTop-10:bottom;
 return {top:artTop,bottom:artBottom,formulaTop,scale:Math.max(.04,Math.min((w-24)/width,(artBottom-artTop)/390)),center:(artTop+artBottom)/2};
}
export class Renderer{
 constructor(canvas,scenes,data){
  this.canvas=canvas;this.c=canvas.getContext("2d");this.scenes=scenes;this.data=data;
  this.reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  this.layers=[document.createElement("canvas"),document.createElement("canvas")];
  this.resize();new ResizeObserver(()=>this.resize()).observe(canvas);
 }
 resize(){const r=this.canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);this.w=r.width;this.h=r.height;this.d=d;
  const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));
  if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h}
  for(const layer of this.layers){if(layer.width!==w||layer.height!==h){layer.width=w;layer.height=h}}this.layoutCache=null;
 }
 // Reserve the maximum subtitle/title footprint per language for a stable camera.
 measure(lang){
  if(this.layoutCache?.lang===lang)return this.layoutCache;
  const film=document.getElementById("film"),caption=document.getElementById("captions"),chapter=document.querySelector(".chapter-label");
  const cap=caption.cloneNode(false);cap.removeAttribute("id");cap.style.visibility="hidden";film.append(cap);
  let captionTop=Infinity;const y=film.getBoundingClientRect().top;
  for(const s of this.data.scenes)for(const q of s.narration[lang].cues){cap.textContent=q.text;captionTop=Math.min(captionTop,cap.getBoundingClientRect().top-y)}cap.remove();
  const title=chapter.cloneNode(true);for(const el of title.querySelectorAll("[id]"))el.removeAttribute("id");title.style.visibility="hidden";film.append(title);
  const labels=[...document.querySelectorAll("#chapterMenu button")].map(b=>b.textContent.replace(/^\d+:\d+\s+/,""));
  let chapterBottom=chapter.getBoundingClientRect().bottom-y;
  for(const label of labels){title.querySelector("h2").textContent=label;chapterBottom=Math.max(chapterBottom,title.getBoundingClientRect().bottom-y)}title.remove();
  const footerTop=document.querySelector("footer").getBoundingClientRect().top-y;
  return this.layoutCache={lang,captionTop,chapterBottom,footerTop};
 }
 boundsFor(i,lang){
  const {chapterBottom,captionTop,footerTop}=this.measure(lang),f=document.getElementById("formula");
  const kind=i===1||i===2?"angle":i===7?"paired":"";
  // Whole-scene formula strips prevent a zoom jump when equations appear/disappear.
  const active=kind&&(kind==="angle"?f.classList.contains("angle"):f.classList.contains("paired"))&&!f.hidden;
  const reserve=kind==="angle"?42:kind==="paired"?(this.w<=480?62:92):0;
  return safeBounds(this.w,this.h,chapterBottom,captionTop,footerTop,Math.max(reserve,active?f.getBoundingClientRect().height:0),kind,i>=6?670:600);
 }
 art(layer,i,t,lang){
  const c=layer.getContext("2d"),s=this.data.scenes[i],q=shot(s,t),b=this.boundsFor(i,lang);
  reset(c,this.d);c.clearRect(0,0,this.w,this.h);const v={w:this.w,h:this.h,scale:b.scale,lang,reduced:this.reduce};
  c.save();c.translate(this.w/2,b.center);c.scale(b.scale,b.scale);
  // Reduced motion still follows narration landmarks without dissolves.
  this.scenes[i](c,this.reduce?Math.max(s.shotCues[q.i],(s.shotCues[q.i+1]??s.durationSec)-.15):t,s.durationSec,v,this.reduce?{...q,p:.5}:q);c.restore();return b;
 }
 render(time,lang){
  if(!this.w||!this.h)return;
  const frame=visualFrame(this.data,time,lang,this.reduce),{i,t,blend}=frame,c=this.c;
  reset(c,this.d);drawBackground(c,this.w,this.h,this.reduce?0:time);
  const b=this.art(this.layers[0],i,t,lang);this.bounds=b;
  const formula=document.getElementById("formula");
  if(!formula.hidden&&(formula.classList.contains("angle")||formula.classList.contains("paired"))){formula.style.top=b.formulaTop+"px";formula.style.bottom="auto"}else{formula.style.top="";formula.style.bottom=""}
  // Composite independently rendered art (not canvas primitives) for correct opacity.
  if(blend){this.art(this.layers[1],blend.i,blend.t,lang);c.globalAlpha=1-blend.amount;c.drawImage(this.layers[1],0,0,this.w,this.h);c.globalAlpha=blend.amount}
  c.drawImage(this.layers[0],0,0,this.w,this.h);c.globalAlpha=1;
 }
}
