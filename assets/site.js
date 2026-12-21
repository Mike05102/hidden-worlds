(()=>{'use strict';const controls=document.querySelector('[data-controls]'); if(!controls)return;
const input=document.getElementById('find'), easy=document.getElementById('easy'), empty=document.getElementById('empty'), results=document.getElementById('results');
const cards=[...document.querySelectorAll('#grid [data-card]')], buttons=[...controls.querySelectorAll('[data-filter]')], ja=document.documentElement.lang==='ja';
let active='all', simpler=false;
const norm=s=>s.normalize('NFKC').toLocaleLowerCase().replace(/[ぁ-ゖ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)+96));
const run=()=>{let count=0;const words=norm(input.value).trim().split(/\s+/).filter(Boolean); for(const c of cards){const match=(active==='all'||active===c.dataset.category)&&(!simpler||c.dataset.level==='1')&&words.every(w=>norm(c.dataset.search).includes(w)); c.hidden=!match; if(match)count++;}empty.hidden=count>0;results.textContent=ja?count+'件の展示':count+' '+(count===1?'exhibit':'exhibits');};
for(const b of buttons)b.addEventListener('click',()=>{active=b.dataset.filter;for(const x of buttons)x.setAttribute('aria-pressed',String(x===b));run();});
easy.addEventListener('click',()=>{simpler=!simpler;easy.setAttribute('aria-pressed',String(simpler));run();});
input.addEventListener('input',run);controls.hidden=false;run();})();

// Compare two versions of one interior. Native range works with touch and keyboard.
for(const room of document.querySelectorAll('[data-moss-room]')){
 const choices=room.querySelector('[data-room-choices]'), frame=room.querySelector('[data-room-frame]'), bar=room.querySelector('.moss-range'), slider=room.querySelector('[data-room-range]');
 const before=frame.querySelector('[data-room-before]'),after=frame.querySelector('[data-room-after]');
 let switchSeq=0, active=choices.querySelector('[aria-pressed="true"]')?.dataset.roomChoice, drag=null;
 const update=(v)=>{const n=Math.max(0,Math.min(100,Math.round(Number(v)||0)));slider.value=n;frame.style.setProperty('--split',n+'%');frame.toggleAttribute('data-room-edge',n===0||n===100);const ja=document.documentElement.lang==='ja';slider.setAttribute('aria-valuetext',ja?(n===100?'置く前のみ':n===0?'置いた後のみ':'置いた後を '+(100-n)+'% 表示'):(n===100?'Before only':n===0?'After only':'After shown: '+(100-n)+'%'));};
 const reveal=()=>{frame.classList.add('is-ready');bar.hidden=false;choices.hidden=false;update(slider.value);};
 Promise.all([before.decode(),after.decode()]).then(reveal).catch(()=>{});
 slider.addEventListener('input',()=>update(slider.value));
 for(const b of bar.querySelectorAll('[data-room-end]'))b.addEventListener('click',()=>update(b.dataset.roomEnd));
 frame.addEventListener('pointerdown',e=>{if(!frame.classList.contains('is-ready')||e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,go:false};});
 frame.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;if(!drag.go&&Math.abs(e.clientX-drag.x)>Math.max(8,Math.abs(e.clientY-drag.y)+4)){drag.go=true;frame.setPointerCapture(e.pointerId);}if(drag.go){const rect=frame.getBoundingClientRect();update((e.clientX-rect.left)/rect.width*100);}});
 const end=e=>{if(drag?.id===e.pointerId)drag=null;};frame.addEventListener('pointerup',end);frame.addEventListener('pointercancel',end);
 const pick=async(btn)=>{const id=btn.dataset.roomChoice;if(id===active){switchSeq++;choices.removeAttribute('aria-busy');return;}const ticket=++switchSeq, data=room.querySelector('template[data-room-source="'+id+'"]');if(!data)return;choices.setAttribute('aria-busy','true');
  try{const fetchImage=async state=>{const a=new Image();a.src='/assets/moss-room-'+id+'-'+state+'.webp';await a.decode();return a.src;};const urls=await Promise.all([fetchImage('before'),fetchImage('after')]);if(ticket!==switchSeq)return;
  before.src=urls[0];after.src=urls[1];after.alt=data.content.querySelector('[data-photo]').textContent;
  room.querySelector('[data-room-title]').textContent=data.content.querySelector('[data-name]').textContent;
  for(const key of ['copy','plan'])room.querySelector('[data-room-'+key+']').textContent=data.content.querySelector('[data-'+key+']').textContent;
  for(const x of choices.querySelectorAll('button'))x.setAttribute('aria-pressed',x===btn?'true':'false');active=id;update(45);
  }catch{}finally{if(ticket===switchSeq)choices.removeAttribute('aria-busy');}
 };
 for(const b of choices.querySelectorAll('[data-room-choice]'))b.addEventListener('click',()=>pick(b));
}
