export function evaluateFit(shelf,kit) {
 const valid=a=>a.length===3&&a.every(x=>Number.isFinite(x)&&x>=.1&&x<=1000);
 if(!valid(shelf)||!valid(kit))return null;
 const margins=shelf.map((x,i)=>Math.round((x-kit[i])*10000)/10000);
 return {margins,state:margins.some(x=>x<0)?'fail':margins.some(x=>x===0)?'tight':'fit'};
}
if(typeof document!=='undefined')for(const form of document.querySelectorAll('[data-fit-form]')){
 const ja=document.documentElement.lang==='ja',out=form.querySelector('[data-fit-output]');
 const read=k=>[0,1,2].map(i=>form.elements.namedItem(k+i).valueAsNumber);
 const show=()=>{
  const result=evaluateFit(read('s'),read('k')); if(!result){out.textContent='';delete out.dataset.state;return;}
  const {margins,state}=result;
  out.dataset.state=state;
  const name=ja?['幅','高さ','奥行き']:['Width','Height','Depth'];
  const amount=new Intl.NumberFormat(ja?'ja':'en',{maximumFractionDigits:4,signDisplay:'exceptZero'});
  const sum=margins.map((v,i)=>name[i]+' '+amount.format(v)+' cm').join(' / ');
  const message=ja?{fit:'寸法上は入ります。',tight:'ぴったりの辺があり、余裕がありません。',fail:'この向きでは入りません。マイナスの辺が不足です。'}:{fit:'The dimensions fit.',tight:'At least one dimension has no clearance.',fail:'It does not fit in this orientation. A negative margin is a shortfall.'};
  out.textContent=message[state]+' '+sum+(state==='fit'?(ja?' 挿入する経路とコードの逃げも現物で確認してください。':' Also check the path into the shelf and cable clearance.'):'');
 };
 form.addEventListener('submit',e=>{e.preventDefault();show();});
 form.addEventListener('input',()=>{out.textContent='';delete out.dataset.state;});
 form.hidden=false;
}
