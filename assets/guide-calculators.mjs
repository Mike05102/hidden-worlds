export const calculations={
 starterBudget:(priceA,extraA,priceB,extraB,budget)=>{const a=priceA+extraA,b=priceB+extraB;return [a,b,budget-a,budget-b];},
 binocular:(a,b)=>{const [m1,d1]=a.split(',').map(Number),[m2,d2]=b.split(',').map(Number);return [d1/m1,d2/m2];},
 telescope:(f,a,b,afov)=>[f/a,f/b,afov/(f/a),afov/(f/b)],
 rail:(metres,cars,scale,shelf)=>{const model=metres*100/scale,train=model*cars;return [model,train,shelf-train];},
 film:(film,lab,shots)=>[film+lab,(film+lab)/shots],
 exposure:(seconds,aperture,iso,newAperture,newISO)=>[seconds*(newAperture/aperture)**2*(iso/newISO)],
 cross:(w,h,count,margin)=>{const x=w/count*2.54,y=h/count*2.54;return [x,y,x+2*margin,y+2*margin];},
 quilt:(side,cols,rows,seam)=>[side*cols,side*rows,side+2*seam],
 paperScale:(source,target,w,max)=>{const pct=source/target*100,printed=w*pct/100;return [pct,printed,max-printed];},
 ship:(length,scale,extra,shelf)=>{const model=length*100/scale;return [model,model+extra,shelf-model-extra];},
 mosaic:(w,h,pitch,reserve)=>{const n=Math.ceil(w*10/pitch)*Math.ceil(h*10/pitch);return [n,Math.ceil(n*(1+reserve/100))];},
 flipbook:(seconds,rate,extras)=>{const n=Math.ceil(seconds*rate);return [n,n+extras];},
 zine:(pages,copies)=>{const rounded=Math.ceil(pages/4)*4;return [rounded/4,rounded/4*copies,rounded-pages];}
};
const lang=typeof document==='undefined'?'ja':document.documentElement.lang;
const ja=lang==='ja',fmt=(n,d=2)=>Number(n.toFixed(d)).toLocaleString(ja?'ja-JP':'en-US',{maximumFractionDigits:d});
export function getResults(kind,values,l='ja'){
 const j=l==='ja',n=(key)=>Number(values[key]),t=(a,b)=>j?a:b;let r;
 if(kind==='starterBudget'){r=calculations.starterBudget(n('priceA'),n('extraA'),n('priceB'),n('extraB'),n('budget'));const yen=v=>fmt(v,0)+' '+t('円','JPY'),verdict=(v)=>v>=0?t('予算内：残り','within budget: ')+yen(v):t('予算超過：','over budget: ')+yen(-v);return [yen(r[0]),yen(r[1]),'A · '+verdict(r[2])+' / B · '+verdict(r[3])];}
 if(kind==='binocular'){r=calculations.binocular(values.a,values.b);return [fmt(r[0])+' mm',fmt(r[1])+' mm',t('射出瞳径の差：','Exit-pupil difference: ')+fmt(Math.abs(r[0]-r[1]))+' mm'];}
 if(kind==='telescope'){r=calculations.telescope(n('focal'),n('a'),n('b'),n('afov'));return [fmt(r[0],1)+'× · '+fmt(r[2])+'°',fmt(r[1],1)+'× · '+fmt(r[3])+'°',t('月全体を入れる目安は約0.5°より広い視野。','A field wider than about 0.5° can accommodate the Moon’s apparent diameter.')];}
 if(kind==='rail'){r=calculations.rail(n('metres'),n('cars'),n('scale'),n('shelf'));return [fmt(r[0],1)+' cm',fmt(r[1],1)+' cm',r[2]>=0?t('直線上の余裕：','Straight-line spare length: ')+fmt(r[2],1)+' cm':t('直線上の不足：','Straight-line shortfall: ')+fmt(-r[2],1)+' cm'];}
 if(kind==='film'){r=calculations.film(n('film'),n('lab'),n('shots'));return [fmt(r[0],0)+' '+t('円','JPY'),fmt(r[1],1)+' '+t('円/枚','JPY/frame'),t('撮影できた枚数が減ると、一枚の費用は増える。','Fewer usable frames increase the cost per usable frame.')];}
 if(kind==='exposure'){r=calculations.exposure(n('seconds'),n('aperture'),n('iso'),n('newAperture'),n('newISO'));return [fmt(r[0],5)+' '+t('秒','s'),fmt(r[0]/n('seconds'),3)+'×',t('明るさを同じにする理論値。動きの描写やノイズは変わる。','Theoretical equivalent brightness; motion rendering and noise may differ.')];}
 if(kind==='cross'){r=calculations.cross(n('w'),n('h'),n('count'),n('margin'));return [fmt(r[0],1)+' × '+fmt(r[1],1)+' cm',fmt(r[2],1)+' × '+fmt(r[3],1)+' cm',t('四辺に指定した余白を足した裁断寸法です。','Cut dimensions include your chosen margin on all four sides.')];}
 if(kind==='quilt'){r=calculations.quilt(n('side'),n('cols'),n('rows'),n('seam'));return [fmt(r[0],1)+' × '+fmt(r[1],1)+' cm',fmt(r[2],1)+' cm',t('柄部分のみ。ボーダー、裏布、仕上げの縁取りは別に必要です。','Pattern field only; borders, backing and binding are separate.')];}
 if(kind==='paperScale'){r=calculations.paperScale(n('source'),n('target'),n('w'),n('max'));return [fmt(r[0],2)+'%',fmt(r[1],2)+' cm',r[2]>=0?t('印刷幅の余裕：','Printable width remaining: ')+fmt(r[2],2)+' cm':t('印刷幅が不足：','Printable width shortfall: ')+fmt(-r[2],2)+' cm'];}
 if(kind==='ship'){r=calculations.ship(n('length'),n('scale'),n('extra'),n('shelf'));return [fmt(r[0],1)+' cm',fmt(r[1],1)+' cm',r[2]>=0?t('棚の残り幅：','Shelf length remaining: ')+fmt(r[2],1)+' cm':t('棚の不足幅：','Shelf length shortfall: ')+fmt(-r[2],1)+' cm'];}
 if(kind==='mosaic'){r=calculations.mosaic(n('w'),n('h'),n('pitch'),n('reserve'));return [fmt(r[0],0)+' '+t('枚','tiles'),fmt(r[1],0)+' '+t('枚','tiles'),t('正方形の規則格子を想定。複雑な模様や切り欠きでは変わります。','Assumes a regular square grid; complex patterns and cutouts change needs.')];}
 if(kind==='flipbook'){r=calculations.flipbook(n('seconds'),n('rate'),n('extras'));return [fmt(r[0],0)+' '+t('枚','drawings'),fmt(r[1],0)+' '+t('枚','sheets'),t('実際の手でめくる速さは一定ではありません。','Actual hand-flipping speed is not constant.')];}
 if(kind==='zine'){r=calculations.zine(n('pages'),n('copies'));return [fmt(r[0],0)+' '+t('枚/冊','sheets/copy'),fmt(r[1],0)+' '+t('枚','sheets'),t('追加の空白ページ：','Additional blank pages: ')+fmt(r[2],0)];}
 return [];
}
if(typeof document!=='undefined')for(const form of document.querySelectorAll('[data-guide-calc]')){
 const outputs=[...form.querySelectorAll('[data-calc-out]')],msg=form.querySelector('[data-calc-message]'),kind=form.dataset.guideCalc;
 const update=()=>{if(!form.checkValidity()){for(const o of outputs)o.textContent='—';msg.textContent=ja?'有効な範囲の数値を入力してください。':'Enter values within the indicated range.';return;}
  const v=Object.fromEntries(new FormData(form)),r=getResults(kind,v,lang);outputs.forEach((o,i)=>o.textContent=r[i]||'—');msg.textContent=r.at(-1)||'';};
 form.addEventListener('input',update);form.addEventListener('change',update);form.addEventListener('submit',e=>{e.preventDefault();update();});update();
}
