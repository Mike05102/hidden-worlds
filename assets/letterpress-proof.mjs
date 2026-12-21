for(const root of document.querySelectorAll('[data-lp-proof]')){
 const tabs=[...root.querySelectorAll('[data-lp-pick]')], rings=[...root.querySelectorAll('[data-lp-ring]')];
 const note=root.querySelector('[data-lp-read]'), box=root.querySelector('[data-lp-find]');
 if(!tabs.length||rings.length!==2||!note||!box)continue;
 function locate(active){
  const a=active.dataset.lpPoints.split(',').map(Number);
  rings.forEach((x,i)=>{x.style.left=a[i*2]+'%';x.style.top=a[i*2+1]+'%';x.hidden=false;});
  tabs.forEach(x=>x.setAttribute('aria-pressed',String(x===active)));
  note.textContent=active.dataset.lpNote;
 }
 for(const x of tabs)x.addEventListener('click',()=>locate(x));
 box.hidden=false;locate(tabs[0]);
}
