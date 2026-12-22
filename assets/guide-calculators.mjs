export const calculations={
 binocular:(a,b)=>{const [m1,d1]=a.split(',').map(Number),[m2,d2]=b.split(',').map(Number);return [d1/m1,d2/m2];},
 telescope:(f,a,b,afov)=>[f/a,f/b,afov/(f/a),afov/(f/b)],
 rail:(metres,cars,scale,shelf)=>{const model=metres*100/scale,train=model*cars;return [model,train,shelf-train];},
 film:(film,lab,shots)=>[film+lab,(film+lab)/shots],
 exposure:(seconds,aperture,iso,newAperture,newISO)=>[seconds*(newAperture/aperture)**2*(iso/newISO)]
};
const lang=typeof document==='undefined'?'ja':document.documentElement.lang;
const ja=lang==='ja',fmt=(n,d=2)=>Number(n.toFixed(d)).toLocaleString(ja?'ja-JP':'en-US',{maximumFractionDigits:d});
export function getResults(kind,values,l='ja'){
 const j=l==='ja',n=(key)=>Number(values[key]),t=(a,b)=>j?a:b;let r;
 if(kind==='binocular'){r=calculations.binocular(values.a,values.b);return [fmt(r[0])+' mm',fmt(r[1])+' mm',t('射出瞳径の差：','Exit-pupil difference: ')+fmt(Math.abs(r[0]-r[1]))+' mm'];}
 if(kind==='telescope'){r=calculations.telescope(n('focal'),n('a'),n('b'),n('afov'));return [fmt(r[0],1)+'× · '+fmt(r[2])+'°',fmt(r[1],1)+'× · '+fmt(r[3])+'°',t('月全体を入れる目安は約0.5°より広い視野。','A field wider than about 0.5° can accommodate the Moon’s apparent diameter.')];}
 if(kind==='rail'){r=calculations.rail(n('metres'),n('cars'),n('scale'),n('shelf'));return [fmt(r[0],1)+' cm',fmt(r[1],1)+' cm',r[2]>=0?t('直線上の余裕：','Straight-line spare length: ')+fmt(r[2],1)+' cm':t('直線上の不足：','Straight-line shortfall: ')+fmt(-r[2],1)+' cm'];}
 if(kind==='film'){r=calculations.film(n('film'),n('lab'),n('shots'));return [fmt(r[0],0)+' '+t('円','JPY'),fmt(r[1],1)+' '+t('円/枚','JPY/frame'),t('撮影できた枚数が減ると、一枚の費用は増える。','Fewer usable frames increase the cost per usable frame.')];}
 if(kind==='exposure'){r=calculations.exposure(n('seconds'),n('aperture'),n('iso'),n('newAperture'),n('newISO'));return [fmt(r[0],5)+' '+t('秒','s'),fmt(r[0]/n('seconds'),3)+'×',t('明るさを同じにする理論値。動きの描写やノイズは変わる。','Theoretical equivalent brightness; motion rendering and noise may differ.')];}
 return [];
}
if(typeof document!=='undefined')for(const form of document.querySelectorAll('[data-guide-calc]')){
 const outputs=[...form.querySelectorAll('[data-calc-out]')],msg=form.querySelector('[data-calc-message]'),kind=form.dataset.guideCalc;
 const update=()=>{if(!form.checkValidity()){for(const o of outputs)o.textContent='—';msg.textContent=ja?'有効な範囲の数値を入力してください。':'Enter values within the indicated range.';return;}
  const v=Object.fromEntries(new FormData(form)),r=getResults(kind,v,lang);outputs.forEach((o,i)=>o.textContent=r[i]||'—');msg.textContent=r.at(-1)||'';};
 form.addEventListener('input',update);form.addEventListener('change',update);form.addEventListener('submit',e=>{e.preventDefault();update();});update();
}
