const root=document.querySelector('[data-keyboard-lab]');
if(root){
 const tracks=[...root.querySelectorAll('audio')], choices=[...root.querySelectorAll('[data-key-pick]')], result=root.querySelector('[data-key-result]');
 for(const a of tracks)a.addEventListener('play',()=>tracks.forEach(b=>{if(a!==b)b.pause();}));
 for(const b of choices){b.hidden=false;b.addEventListener('click',()=>{
  choices.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  result.textContent=result.dataset[b.dataset.offset];
 });}
}
