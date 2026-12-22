const root=document.querySelector('[data-mirror-lab]');
if(root){
 const source=root.querySelector('[data-mirror-source]'),canvas=root.querySelector('canvas');
 const ctx=canvas.getContext('2d'), controls=root.querySelector('.mirror-controls');
 const slider=root.querySelector('[data-mirror-rotation]'), buttons=[...root.querySelectorAll('[data-mirror-angle]')];
 const angleOut=root.querySelector('[data-mirror-reading]'), result=root.querySelector('[data-mirror-pattern]');
 const japanese=document.documentElement.lang==='ja';
 let angle=45,frame=0;
 function render(){
  frame=0;if(!ctx||!source.naturalWidth)return;
  const R=canvas.width/2, slice=angle*Math.PI/180, count=360/angle, turn=Number(slider.value)*Math.PI/180;
  ctx.clearRect(0,0,2*R,2*R);ctx.save();ctx.translate(R,R);
  for(let n=0;n<count;n++){
   ctx.save();ctx.rotate(n*slice);
   if(n%2){ctx.rotate(slice);ctx.scale(1,-1);}
   ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R+.5,-.001,slice+.001);ctx.closePath();ctx.clip();
   ctx.rotate(turn);
   // A slight eccentric center causes the glass pieces to cross the mirrors when turned.
   const D=2*R*1.63, offset=.145*R;
   ctx.drawImage(source,-D/2+offset,-D/2-offset,D,D);
   ctx.restore();
  }
  ctx.restore();
  angleOut.textContent=slider.value+'°';
  result.textContent=japanese?'一周に '+count+' 面の反射。':' '+count+' reflected sectors in a full turn.';
 }
 function queue(){if(!frame)frame=requestAnimationFrame(render);}
 function ready(){if(!ctx||!source.naturalWidth)return;render();canvas.hidden=false;controls.hidden=false;source.classList.add('mirror-source-ready');}
 if(source.complete)ready();else source.addEventListener('load',ready,{once:true});
 slider.addEventListener('input',queue);
 buttons.forEach(b=>b.addEventListener('click',()=>{angle=Number(b.dataset.mirrorAngle);for(const a of buttons)a.setAttribute('aria-pressed',String(a===b));queue();}));
}
