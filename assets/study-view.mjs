export function mount(root){
 const get=x=>root.querySelector('[data-try-'+x+']'),all=x=>[...root.querySelectorAll('[data-try-'+x+']')];
 const mode=root.dataset.tryMode,p=get('photo'),controls=get('controls'),choices=all('choice'),panels=all('panel'),slider=get('scrub'),range=slider.querySelector('input'),holder=get('panels');
 let active=null;const side=get('side');
 if(!p||choices.length!==panels.length||panels.length<2)return;
 const imgs=panels.map(panel=>panel.querySelector('[data-try-src]'));
 const cover=p.firstElementChild;
 for(const img of imgs)if(img)p.append(img);
 const set=(i)=>{
  const n=Number(i);if(!Number.isInteger(n)||!panels[n])return;
  active=n;root.dataset.tryActive=String(n);range.value=String(n);
  for(const [idx,b] of choices.entries())b.setAttribute('aria-pressed',String(idx===n));
  for(const [idx,panel] of panels.entries())panel.hidden=idx!==n;
  side?.setAttribute('aria-expanded','false');holder.classList.remove('try-side-by-side');
  const pic=imgs[n];
  cover.hidden=false;
  for(const img of imgs)if(img)img.hidden=true;
  if(pic){
   const show=()=>{if(active===n&&pic.naturalWidth){cover.hidden=true;pic.hidden=false;}};
   if(pic.complete&&pic.naturalWidth)show();
   else{
    pic.addEventListener('load',show,{once:true});
    if(!pic.getAttribute('src')){pic.loading='eager';pic.src=pic.dataset.trySrc;}
   }
  }
  holder.classList.remove('try-enter');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){void holder.offsetWidth;holder.classList.add('try-enter');}
 };
 for(const [i,b] of choices.entries()){
  b.addEventListener('click',()=>set(i));
  b.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
   e.preventDefault();
   const n=e.key==='Home'?0:e.key==='End'?choices.length-1:(i+(e.key==='ArrowRight'?1:-1)+choices.length)%choices.length;
   set(n);choices[n].focus();
  });
 }
 if(side){
  side.hidden=false;side.addEventListener('click',()=>{
   if(side.getAttribute('aria-expanded')==='true'){set(active);return;}
   side.setAttribute('aria-expanded','true');holder.classList.add('try-side-by-side');
   for(const panel of panels)panel.hidden=false;
  });
 }
 range.addEventListener('input',()=>set(range.value));
 controls.hidden=false;slider.hidden=mode!=='sequence';set(0);
 const ink=root.querySelector('[data-ink-study]');
 if(ink)import(ink.dataset.inkSrc).then(m=>m.mount(ink)).catch(()=>{});
}
