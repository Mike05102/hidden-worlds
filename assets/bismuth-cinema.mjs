for(const root of document.querySelectorAll('[data-crystal-cinema]')){
 const buttons=[...root.querySelectorAll('[data-crystal-pick]')],views=[...root.querySelectorAll('[data-crystal-angle]')],panel=root.querySelector('[data-crystal-options]');
 if(buttons.length<2||buttons.length!==views.length||!panel)continue;
 function choose(n){
  views.forEach((v,i)=>v.hidden=i!==n);
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 }
 for(const [i,b] of buttons.entries())b.addEventListener('click',()=>choose(i));
 panel.hidden=false;choose(0);
}
