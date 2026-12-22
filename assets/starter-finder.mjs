const root=document.querySelector('[data-starter-finder]');
if(root){
 const ja=document.documentElement.lang==='ja',controls=root.querySelector('[data-starter-controls]'),selects=[...root.querySelectorAll('[data-starter-filter]')],cards=[...root.querySelectorAll('[data-starter-option]')],results=root.querySelector('[data-starter-results]'),empty=root.querySelector('[data-starter-empty]');
 function update(){
  const values=Object.fromEntries(selects.map(e=>[e.dataset.starterFilter,e.value]));
  let n=0;
  for(const card of cards){
   const show=Object.entries(values).every(([k,v])=>v==='all'||card.dataset[k]===v||(k==='who'&&card.dataset.who==='either'));
   card.hidden=!show;if(show)n++;
  }
  results.textContent=ja?n+'件の候補（'+cards.length+'件中）':n+' of '+cards.length+' first experiences';
  empty.hidden=n!==0;
 }
 selects.forEach(e=>e.addEventListener('change',update));
 root.querySelector('[data-starter-reset]').addEventListener('click',()=>{selects.forEach(e=>e.value='all');update()});
 controls.hidden=false;update();
}
