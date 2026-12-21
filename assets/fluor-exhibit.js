(() => {
 const nodes = document.querySelectorAll('[data-fluor-exhibit]');
 for (const root of nodes) {
   const all = (s) => [...root.querySelectorAll(s)];
   const one = (s) => root.querySelector(s);
   const spots = all('[data-fluor-choice]');
   const scenes = all('[data-fluor-scene]');
   const stage = one('[data-fluor-stage]');
   const show = one('[data-fluor-show]');
   const scope = one('[data-fluor-scope]');
   const zoomCard = one('[data-fluor-scope]').closest('.fx-zoom-card');
   const brief = one('[data-fluor-brief]');
   const count = one('[data-fluor-count]');
   const xinput = one('[data-fluor-x]'), yinput = one('[data-fluor-y]');
   if (!spots.length || spots.length !== scenes.length || !stage || !show || !scope || !brief || !count || !xinput || !yinput) continue;
   let active=0, x=28, y=70, unlocked=new Set(), dragId=null, full=false;
   const point = () => ({x:Number(scenes[active].dataset.x), y:Number(scenes[active].dataset.y)});
   const clamp=(v)=>Math.max(0,Math.min(100,v));
   function set(detect = false) {
     stage.style.setProperty('--fx',x+'%');
     stage.style.setProperty('--fy',y+'%');
     const scene=scenes[active], p=point();
     const bounds=stage.getBoundingClientRect();
     const distance=Math.hypot((x-p.x)*bounds.width/100,(y-p.y)*bounds.height/100);
     const near=distance<=Math.max(24,Math.min(39,bounds.width*.06));
     stage.classList.toggle('is-near',near);
     scene.classList.toggle('is-near-focus',near);
     xinput.value=String(Math.round(x)); yinput.value=String(Math.round(y));
     if (detect && near && !unlocked.has(active)) {
       unlocked.add(active);
       scenes[active].querySelector('[data-fluor-hidden]').hidden=false;
       zoomCard.hidden=false;
       spots[active].classList.add('is-discovered');
       brief.textContent=scene.dataset.found;
       count.textContent=String(unlocked.size)+' / '+String(scenes.length);
       if(unlocked.size===scenes.length) root.classList.add('is-complete');
     }
   }
   function select(index) {
     active=index; x=28; y=70; full=false;
     stage.classList.remove('is-full'); show.setAttribute('aria-pressed','false');
     spots.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
     scenes.forEach((s,i)=>s.hidden=i!==index);
     brief.textContent=scenes[active].dataset[unlocked.has(active)?'found':'hint'];
     const day = scenes[active].querySelector('.fx-base');
     if(day.dataset.baseSrc && !day.src.endsWith(day.dataset.baseSrc))day.src=day.dataset.baseSrc;
     scope.src=scenes[active].querySelector('.fx-night').src;
     zoomCard.hidden=!unlocked.has(active);
     scope.alt=scenes[active].querySelector('img').alt;
     scope.style.setProperty('--zx',point().x+'%'); scope.style.setProperty('--zy',point().y+'%');
     set();
   }
   spots.forEach((button,i)=>button.addEventListener('click',()=>select(i)));
   show.addEventListener('click',()=>{
     full=!full; stage.classList.toggle('is-full',full); show.setAttribute('aria-pressed',String(full));
   });
   one('[data-fluor-locate]').addEventListener('click',()=>{
     ({x,y}=point()); set(true); stage.focus({preventScroll:true});
   });
   function follow(e) {
     const b=stage.getBoundingClientRect();
     x=clamp(100*(e.clientX-b.left)/b.width);
     y=clamp(100*(e.clientY-b.top)/b.height);
     set(true);
   }
   stage.addEventListener('pointerdown',(e)=>{
     if (e.button!==0 || !e.isPrimary) return;
     dragId=e.pointerId;
     stage.setPointerCapture(e.pointerId);
     follow(e);
   });
   stage.addEventListener('pointermove',(e)=>{if(e.pointerId===dragId)follow(e);});
   stage.addEventListener('pointerup',(e)=>{if(e.pointerId===dragId){follow(e);dragId=null;}});
   stage.addEventListener('pointercancel',()=>dragId=null);
   stage.addEventListener('lostpointercapture',()=>dragId=null);
   stage.addEventListener('keydown',(e)=>{
      const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
      if (!(e.key in dirs)) return;
      const [dx,dy]=dirs[e.key];const step=e.shiftKey?1:4;
      e.preventDefault();x=clamp(x+step*dx);y=clamp(y+step*dy);set(true);
   });
   xinput.addEventListener('input',()=>{x=Number(xinput.value);set(true);});
   yinput.addEventListener('input',()=>{y=Number(yinput.value);set(true);});
   root.classList.add('is-ready'); select(0);
 }
})();
