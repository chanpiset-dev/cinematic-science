const eq="G_{\\mu\\nu}+\\Lambda g_{\\mu\\nu}=\\frac{8\\pi G}{c^4}T_{\\mu\\nu}";
const m=s=>'<mi>'+s+'</mi>',n=s=>'<mn>'+s+'</mn>',o=s=>'<mo>'+s+'</mo>',sub=s=>'<msub>'+m(s)+'<mrow>'+m('μ')+m('ν')+'</mrow></msub>';
const wrap=s=>'<math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow>'+s+'</mrow></math>';
const equation=wrap(sub('G')+o('+')+m('Λ')+sub('g')+o('=')+'<mfrac><mrow>'+n('8')+m('π')+m('G')+'</mrow><msup>'+m('c')+n('4')+'</msup></mfrac>'+sub('T'));
const angle=(value,op='=')=>wrap(m('α')+o('+')+m('β')+o('+')+m('γ')+o(op)+n(value)+o('°'));
export const formulas={einstein:{tex:eq,mathml:equation},flat:{tex:"\\alpha+\\beta+\\gamma=180^\\circ",mathml:angle('180')},sphere:{tex:"\\alpha+\\beta+\\gamma=270^\\circ",mathml:angle('270')},hyper:{tex:"\\alpha+\\beta+\\gamma<180^\\circ",mathml:angle('180','&lt;')}};

function annotatedEquation(lang){
const a=lang==='ja'?'時空の幾何学':'Spacetime geometry',b=lang==='ja'?'物質・エネルギー':'Matter and energy';
const lhs=String.raw`G_{\mu\nu}+\Lambda g_{\mu\nu}`,rhs=String.raw`\frac{8\pi G}{c^4}T_{\mu\nu}`;
const brace=(s,t)=>'\\underbrace{'+s+'}_{\\text{'+t+'}}';
const under=(s,t)=>'<munder><munder accentunder="true"><mrow>'+s+'</mrow><mo stretchy="true">⏟</mo></munder><mtext>'+t+'</mtext></munder>';
return {tex:brace(lhs,a)+'='+brace(rhs,b),mathml:wrap(under(sub('G')+o('+')+m('Λ')+sub('g'),a)+o('=')+under('<mfrac><mrow>'+n('8')+m('π')+m('G')+'</mrow><msup>'+m('c')+n('4')+'</msup></mfrac>'+sub('T'),b))};
}

let previous='';
export function showFormula(i,q,lang,local=0){const box=document.getElementById('formula'),out=document.getElementById('math'),labels=document.getElementById('mathlabels');const finale=i===8&&q===5&&local>=12.55;const key=finale?'einstein':i===7&&q===0?'einstein':i===1&&q===1?'flat':i===2&&q===1?'sphere':i===2&&q===3?'hyper':'';const title=document.getElementById('endingTitle');box.classList.toggle('finale',finale);title.hidden=!finale||local<13.3;if(!title.hidden){title.querySelector('h2').textContent=lang==='ja'?'現実のかたち':'THE SHAPE OF REALITY';title.querySelector('p').textContent=lang==='ja'?'幾何学から時空へ':'From Geometry to Spacetime'}box.hidden=!key;if(!key){previous='';return}const next=key+lang+(finale?'finale':'chapter')+(window.katex?'k':'m');if(previous===next)return;previous=next;box.classList.toggle('angle',key!=='einstein');const item=key==='einstein'?annotatedEquation(lang):formulas[key];out.innerHTML=item.mathml;let mode='MathML';if(window.katex){try{window.katex.render(item.tex,out,{displayMode:true,throwOnError:true,output:'htmlAndMathml'});mode='KaTeX'}catch{out.innerHTML=item.mathml}}box.dataset.renderer=mode;labels.replaceChildren();if(key==='einstein'&&!finale){const words=lang==='ja'?['Λ：宇宙定数　G：重力定数　c：光速']:['Λ: cosmological constant · G: gravitational constant · c: speed of light'];for(const w of words){const span=document.createElement('span');span.textContent=w;labels.append(span)}}}
