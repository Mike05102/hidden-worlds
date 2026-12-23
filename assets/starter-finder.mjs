const root=document.querySelector('[data-starter-finder]');
if(root){
 const ja=document.documentElement.lang==='ja',controls=root.querySelector('[data-starter-controls]'),selects=[...root.querySelectorAll('[data-starter-filter]')],cards=[...root.querySelectorAll('[data-starter-option]')],results=root.querySelector('[data-starter-results]'),empty=root.querySelector('[data-starter-empty]');
 const bySlug=new Map(cards.map(c=>[c.dataset.starterOption,c])), bar=root.querySelector('[data-compare-bar]'), panel=root.querySelector('[data-comparison]'), count=root.querySelector('[data-compare-count]'), open=root.querySelector('[data-compare-open]'), holder=root.querySelector('[data-compare-cards]'), feedback=root.querySelector('[data-compare-feedback]'), share=root.querySelector('[data-compare-share]'), linkWrap=root.querySelector('[data-compare-link-wrap]'), linkInput=root.querySelector('[data-compare-link]');
 const selected=new Set(),lang=(j,e)=>ja?j:e;
 function decode(hash){return hash.startsWith('#compare=')?hash.slice(9).split(',').filter(s=>bySlug.has(s)).slice(0,3):[]}
 for(const slug of decode(location.hash))selected.add(slug);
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
 function draw(){
  count.textContent=lang('比較候補 '+selected.size+'/3','Compare '+selected.size+'/3');
  open.disabled=!selected.size;
  const previousFocus=document.activeElement?.dataset?.removeCompare;
  holder.replaceChildren();
  for(const card of cards){
   const button=card.querySelector('[data-compare-toggle]'),active=selected.has(card.dataset.starterOption);
   button.hidden=false;button.setAttribute('aria-pressed',String(active));
   button.textContent=active?lang('比較から外す ✓','Selected ✓'):lang('比較に追加 ＋','Add to comparison +');
   button.disabled=!active&&selected.size>=3;
  }
  for(const slug of selected){
   const src=bySlug.get(slug), item=document.createElement('article');
   item.className='starter-compare-item';
   for(const name of ['.starter-photo','h3','.starter-attributes','.starter-first','.starter-check','.starter-gear']){
    const cloned=src.querySelector(name).cloneNode(true);
    if(name==='.starter-photo'){const photo=cloned.querySelector('img');photo?.setAttribute('loading','lazy');photo?.setAttribute('sizes','(max-width: 680px) 100px, 300px');}
    item.append(cloned);
   }
   const remove=document.createElement('button');remove.type='button';remove.dataset.removeCompare=slug;
   remove.textContent=lang('候補から外す','Remove');
   remove.setAttribute('aria-label',lang('比較候補から外す：','Remove from comparison: ')+src.querySelector('h3').textContent);
   item.append(remove);holder.append(item);
  }
  if(!selected.size){panel.hidden=true;linkWrap.hidden=true}
  if(previousFocus&&!selected.has(previousFocus)){open.focus()}
 }
 function setSlug(slug){if(selected.has(slug))selected.delete(slug);else if(selected.size<3)selected.add(slug);linkWrap.hidden=true; feedback.textContent='';draw()}
 function showPanel(){if(!selected.size)return;panel.hidden=false;panel.scrollIntoView({block:'start',behavior:'instant'});panel.querySelector('h3').setAttribute('tabindex','-1');panel.querySelector('h3').focus({preventScroll:true})}
 for(const card of cards)card.querySelector('[data-compare-toggle]').addEventListener('click',()=>setSlug(card.dataset.starterOption));
 holder.addEventListener('click',e=>{const b=e.target.closest('[data-remove-compare]');if(b)setSlug(b.dataset.removeCompare)});
 open.addEventListener('click',showPanel);
 // Recommendations are real links and also work when already on the comparison page.
 function selectFromURL(hash){const choices=decode(hash);if(!choices.length)return;selected.clear();for(const slug of choices)selected.add(slug);linkWrap.hidden=true;feedback.textContent='';draw();showPanel()}
 for(const link of document.querySelectorAll('[data-shortlist-compare]'))link.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
  if(!decode(link.hash).length)return;e.preventDefault();if(location.hash!==link.hash)history.pushState(null,'',link.href);selectFromURL(link.hash)
 });
 window.addEventListener('hashchange',()=>selectFromURL(location.hash));
 root.querySelector('[data-compare-clear]').addEventListener('click',()=>{selected.clear();feedback.textContent='';draw();open.focus()});
 share.addEventListener('click',async()=>{
  if(!selected.size)return;
  const link=new URL(location.pathname,location.origin);link.hash='compare='+[...selected].join(',');
  linkInput.value=link.href;
  try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(link.href);feedback.textContent=lang('比較リンクをコピーしました。','Comparison link copied.');linkWrap.hidden=true}
  catch{linkWrap.hidden=false;linkInput.focus();linkInput.select();feedback.textContent=lang('表示したリンクをコピーできます。','Copy the link shown below.')}
 });
 selects.forEach(e=>e.addEventListener('change',update));
 root.querySelector('[data-starter-reset]').addEventListener('click',()=>{selects.forEach(e=>e.value='all');update()});
 controls.hidden=false;bar.hidden=false;update();draw();
 if(selected.size){panel.hidden=false;requestAnimationFrame(()=>panel.scrollIntoView({block:'start',behavior:'instant'}))}
}
