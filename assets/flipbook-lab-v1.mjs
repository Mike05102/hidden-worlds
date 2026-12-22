const r=document.querySelector('[data-flip-lab]');if(r){
 const f=r.querySelector('.flip-frame'),s=r.querySelector('input'),out=r.querySelector('[data-flip-count]'),status=r.querySelector('[role=status]'),buttons=[...r.querySelectorAll('button')];let timer=0;
 function draw(i){s.value=i;f.style.backgroundPosition=(i%4*100/3)+'% '+(Math.floor(i/4)*50)+'%';out.textContent=(i+1)+' / 11';s.setAttribute('aria-valuetext',(i+1)+' / 11');}
 function stop(){clearInterval(timer);timer=0;buttons.slice(0,2).forEach(b=>b.setAttribute('aria-pressed','false'));}
 s.addEventListener('input',()=>{stop();draw(+s.value);status.textContent='';});for(const b of buttons)b.addEventListener('click',()=>{stop();const rate=+b.dataset.fps;if(rate){b.setAttribute('aria-pressed','true');timer=setInterval(()=>draw((+s.value+1)%11),1000/rate);status.textContent=rate+' '+r.dataset.fpsText;}else status.textContent=r.dataset.paused;});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});draw(0);r.querySelector('[data-flip-controls]').hidden=false;
}
