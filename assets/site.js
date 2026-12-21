(()=>{'use strict';const controls=document.querySelector('[data-controls]'); if(!controls)return;
const input=document.getElementById('find'), easy=document.getElementById('easy'), empty=document.getElementById('empty'), results=document.getElementById('results');
const cards=[...document.querySelectorAll('#grid [data-card]')], buttons=[...controls.querySelectorAll('[data-filter]')], ja=document.documentElement.lang==='ja';
let active='all', simpler=false;
const norm=s=>s.normalize('NFKC').toLocaleLowerCase().replace(/[ぁ-ゖ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)+96));
const run=()=>{let count=0;const words=norm(input.value).trim().split(/\s+/).filter(Boolean); for(const c of cards){const match=(active==='all'||active===c.dataset.category)&&(!simpler||c.dataset.level==='1')&&words.every(w=>norm(c.dataset.search).includes(w)); c.hidden=!match; if(match)count++;}empty.hidden=count>0;results.textContent=ja?count+'件の展示':count+' '+(count===1?'exhibit':'exhibits');};
for(const b of buttons)b.addEventListener('click',()=>{active=b.dataset.filter;for(const x of buttons)x.setAttribute('aria-pressed',String(x===b));run();});
easy.addEventListener('click',()=>{simpler=!simpler;easy.setAttribute('aria-pressed',String(simpler));run();});
input.addEventListener('input',run);controls.hidden=false;run();})();
