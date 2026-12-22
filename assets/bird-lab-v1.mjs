const root=document.querySelector('[data-bird-lab]');
if(root){
 const audio=[...root.querySelectorAll('audio')];
 for(const a of audio)a.addEventListener('play',()=>{for(const b of audio)if(b!==a)b.pause();});
 for(const section of root.querySelectorAll('[data-bird-case]')){
  const controls=section.querySelector('[data-bird-controls]'), answer=section.querySelector('details'), state=section.querySelector('[data-bird-result]');
  controls.hidden=false;
  controls.addEventListener('click',e=>{
   const btn=e.target.closest('button[data-bird-guess]');if(!btn)return;
   for(const b of controls.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===btn));
   const correct=btn.dataset.birdGuess===section.dataset.answer;
   state.textContent=correct?state.dataset.yes:state.dataset.no;
   answer.open=true;
  });
 }
}
