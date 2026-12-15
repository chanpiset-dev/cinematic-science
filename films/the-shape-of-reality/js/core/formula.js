const eq="G_{\\mu\\nu}+\\Lambda g_{\\mu\\nu}=\\frac{8\\pi G}{c^4}T_{\\mu\\nu}";
const m=s=>'<mi>'+s+'</mi>',n=s=>'<mn>'+s+'</mn>',o=s=>'<mo>'+s+'</mo>',sub=s=>'<msub>'+m(s)+'<mrow>'+m('μ')+m('ν')+'</mrow></msub>';
const wrap=s=>'<math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow>'+s+'</mrow></math>';
const equation=wrap(sub('G')+o('+')+m('Λ')+sub('g')+o('=')+'<mfrac><mrow>'+n('8')+m('π')+m('G')+'</mrow><msup>'+m('c')+n('4')+'</msup></mfrac>'+sub('T'));
const angle=(value,op='=')=>wrap(m('α')+o('+')+m('β')+o('+')+m('γ')+o(op)+n(value)+o('°'));
export const formulas={einstein:{tex:eq,mathml:equation},flat:{tex:"90^\\circ+45^\\circ+45^\\circ=180^\\circ",mathml:wrap(n("90")+o("°")+o("+")+n("45")+o("°")+o("+")+n("45")+o("°")+o("=")+n("180")+o("°"))},sphere:{tex:"90^\\circ+90^\\circ+90^\\circ=270^\\circ",mathml:wrap(n("90")+o("°")+o("+")+n("90")+o("°")+o("+")+n("90")+o("°")+o("=")+n("270")+o("°"))},hyper:{tex:"\\alpha+\\beta+\\gamma<180^\\circ",mathml:angle('180','&lt;')}};

function annotatedEquation(lang){
const a=lang==='ja'?'時空の幾何学':'Spacetime geometry',b=lang==='ja'?'物質・エネルギー':'Matter and energy';
const lhs=String.raw`G_{\mu\nu}+\Lambda g_{\mu\nu}`,rhs=String.raw`\frac{8\pi G}{c^4}T_{\mu\nu}`;
const brace=(s,t)=>'\\underbrace{'+s+'}_{\\text{'+t+'}}';
const under=(s,t)=>'<munder><munder accentunder="true"><mrow>'+s+'</mrow><mo stretchy="true">⏟</mo></munder><mtext>'+t+'</mtext></munder>';
return {tex:brace(lhs,a)+'='+brace(rhs,b),mathml:wrap(under(sub('G')+o('+')+m('Λ')+sub('g'),a)+o('=')+under('<mfrac><mrow>'+n('8')+m('π')+m('G')+'</mrow><msup>'+m('c')+n('4')+'</msup></mfrac>'+sub('T'),b))};
}


let previous='';
export function showFormula(i,q,lang,local=0){const box=document.getElementById('formula'),out=document.getElementById('math'),labels=document.getElementById('mathlabels'),title=document.getElementById('endingTitle');const key=i===7&&local>=4&&local<12?'einstein':i===1&&local>=6.7&&local<8?'flat':i===2&&local>=5&&local<9?'sphere':i===2&&local>=12&&local<17?'hyper':'';const finale=i===8&&local>=6;
title.hidden=!finale;if(finale){title.querySelector('h2').textContent=lang==='ja'?'現実のかたち':'THE SHAPE OF REALITY';title.querySelector('p').textContent=lang==='ja'?'幾何学から時空へ':'From Geometry to Spacetime'}
box.hidden=!key&&!finale;box.classList.toggle('finale',finale);box.classList.toggle('angle',!!key&&key!=='einstein');box.classList.toggle('paired',key==='einstein');out.hidden=!key;labels.hidden=true;if(!key){if(previous)out.replaceChildren();previous='';return}
const next=key+lang+(window.katex?'k':'m');if(previous===next)return;previous=next;const item=key==='einstein'?annotatedEquation(lang):key==='hyper'?{tex:'\\text{'+(lang==='ja'?'内角の和':'Angle sum')+'}<180^\\circ',mathml:wrap('<mtext>'+(lang==='ja'?'内角の和':'Angle sum')+'</mtext>'+o('&lt;')+n('180')+o('°'))}:formulas[key];out.innerHTML=item.mathml;let mode='MathML';if(window.katex){try{window.katex.render(item.tex,out,{displayMode:true,throwOnError:true,output:'htmlAndMathml'});mode='KaTeX'}catch{out.innerHTML=item.mathml}}box.dataset.renderer=mode;
}
