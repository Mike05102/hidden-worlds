(() => {
 for (const root of document.querySelectorAll('[data-kt-proof]')) {
  const path=JSON.parse(root.dataset.path), input=root.querySelector('[data-kt-position]'), buttons=[...root.querySelectorAll('[data-kt-stop]')], notes=[...root.querySelectorAll('[data-kt-note]')], overview=root.querySelector('.kt-overview');
  if(!input||!overview||path.length<2||buttons.length!==notes.length)continue;
  function set(n) {
   const p=Math.max(0,Math.min(100,Number(n)));
   const v=p/100*(path.length-1), i=Math.floor(v), d=v-i, a=path[i],b=path[Math.min(path.length-1,i+1)];
   const xy=a.map((pt,j)=>pt+(b[j]-pt)*d);
   root.style.setProperty('--kt-x',xy[0].toFixed(2)+'%');root.style.setProperty('--kt-y',xy[1].toFixed(2)+'%');
   input.value=String(Math.round(p));
   const stage=p<29?0:p<78?1:2;
   for(let k=0;k<notes.length;k++){const yes=k===stage;notes[k].hidden=!yes;buttons[k].setAttribute('aria-pressed',String(yes));}
   input.setAttribute('aria-valuetext',notes[stage].querySelector('h3').textContent);
  }
  input.addEventListener('input',()=>set(input.value));
  buttons.forEach(b=>b.addEventListener('click',()=>set(b.dataset.ktStop)));
  overview.addEventListener('click',e=>{
   const r=overview.getBoundingClientRect();
   let best=Infinity,t=0;
   for(let i=0;i<path.length-1;i++){
     const [a,b]=path.slice(i,i+2).map(([x,y])=>[r.left+x*r.width/100,r.top+y*r.height/100]);
     const vx=b[0]-a[0],vy=b[1]-a[1];
     const k=Math.max(0,Math.min(1,((e.clientX-a[0])*vx+(e.clientY-a[1])*vy)/(vx*vx+vy*vy)));
     const d=Math.hypot(e.clientX-a[0]-k*vx,e.clientY-a[1]-k*vy);
     if(d<best){best=d;t=(i+k)*100/(path.length-1);}
   }
   set(t);
  });
  overview.classList.add('kt-zooming');root.classList.add('is-ready');set(0);
 }
})();
