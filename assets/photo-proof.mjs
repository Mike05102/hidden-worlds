for(const root of document.querySelectorAll('[data-photo-proof]')){
 const frames=[...root.querySelectorAll('[data-pp-image]')], x=root.querySelector('[data-pp-x]'), y=root.querySelector('[data-pp-y]'), z=root.querySelector('[data-pp-z]'), ctr=root.querySelector('[data-pp-controls]');
 if(frames.length!==2||!x||!y||!z||!ctr)continue;
 const clamp=(a,b=0,c=100)=>Math.round(Math.min(c,Math.max(b,a)));
 let target=null;
 const paint=()=>{root.style.setProperty('--pp-x',x.value+'%');root.style.setProperty('--pp-y',y.value+'%');root.style.setProperty('--pp-z',String(+z.value/100));};
 const move=(e,f)=>{const r=f.getBoundingClientRect();if(!r.width||!r.height)return;x.value=clamp((e.clientX-r.left)*100/r.width);y.value=clamp((e.clientY-r.top)*100/r.height);paint();};
 for(const frame of frames){
  frame.querySelector('.pp-cross').hidden=false;
  frame.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary)return;target=e.pointerId;frame.setPointerCapture(e.pointerId);if(+z.value===100)z.value=160;move(e,frame);});
  frame.addEventListener('pointermove',e=>{if(target===e.pointerId)move(e,frame);});
  for(const a of ['pointerup','pointercancel','lostpointercapture'])frame.addEventListener(a,e=>{if(target===e.pointerId)target=null;});
 }
 for(const el of [x,y,z])el.addEventListener('input',paint);
 ctr.hidden=false;root.classList.add('photo-proof-ready');paint();
}
