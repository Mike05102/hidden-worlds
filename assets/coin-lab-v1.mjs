const ja=document.documentElement.lang==='ja';
for(const box of document.querySelectorAll('[data-coin-case]')){
 box.querySelector('[data-coin-options]').hidden=false;
 for(const b of box.querySelectorAll('[data-correct]'))b.onclick=()=>{
  const ok=b.dataset.correct==='true';
  box.querySelector('[data-coin-status]').textContent=ok?(ja?'正解です。':'Correct.'):(ja?'刻印を見て、もう一度。':'Look at the inscription and try again.');
  if(ok)box.querySelector('[data-coin-answer]').open=true;
 };
}
