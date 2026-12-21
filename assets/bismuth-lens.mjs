for(const root of document.querySelectorAll('[data-bismuth]')){
 const field=root.querySelector('[data-bis-field]'), handle=root.querySelector('[data-bis-handle]'), loupe=root.querySelector('[data-bis-zoomview]'), z=root.querySelector('[data-bis-zoom]'), level=root.querySelector('[data-bis-level]');
 let x=49,y=51,active=null;
 const clamp=n=>Math.min(97,Math.max(3,n));
 const paint=()=>{field.style.setProperty('--cx',x+'%');field.style.setProperty('--cy',y+'%');field.style.setProperty('--cz',z.value);level.value=Number(z.value).toFixed(1)+'×';};
 const move=e=>{const r=field.getBoundingClientRect();x=clamp((e.clientX-r.left)*100/r.width);y=clamp((e.clientY-r.top)*100/r.height);paint();};
 field.addEventListener('click',e=>{if(!handle.contains(e.target))move(e);});
 handle.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;active=e.pointerId;handle.setPointerCapture(active);move(e);});
 handle.addEventListener('pointermove',e=>{if(e.pointerId===active)move(e);});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(ev,e=>{if(e.pointerId===active)active=null;});
 handle.addEventListener('keydown',e=>{const d=e.shiftKey?10:3;switch(e.key){case'Home':x=y=50;break;case'ArrowLeft':x-=d;break;case'ArrowRight':x+=d;break;case'ArrowUp':y-=d;break;case'ArrowDown':y+=d;break;default:return;}e.preventDefault();x=clamp(x);y=clamp(y);paint();});
 z.addEventListener('input',paint);paint();for(const el of [loupe,handle,root.querySelector('[data-bis-controls]')])el.hidden=false;
 const model=root.querySelector('canvas'),ctx=model.getContext('2d'),angle=root.querySelector('[data-bis-angle]'),tilt=root.querySelector('[data-bis-tilt]');
 if(!ctx)continue;
 const planes=[],ring=(radius,z)=>[[-radius,-radius,z],[radius,-radius,z],[radius,radius,z],[-radius,radius,z]];
 for(let i=0;i<8;i++){
  const r=144-i*14,h=23-i*16,outer=ring(r,h),inner=ring(r-14,h),lower=ring(r-14,h-16);
  for(let j=0;j<4;j++){const k=(j+1)%4;planes.push([i,j,0,[outer[j],outer[k],inner[k],inner[j]]],[i,j,1,[inner[j],inner[k],lower[k],lower[j]]]);}
 }
 planes.push([8,0,0,ring(32,-105)]);
 const rot=()=>{
  const phi=angle.value*Math.PI/180,alpha=tilt.value*Math.PI/180, ca=Math.cos(phi),sa=Math.sin(phi),ct=Math.cos(alpha),st=Math.sin(alpha);
  const to=([x,y,z])=>{const a=x*ca-y*sa,b=x*sa+y*ca;return [380+a*1.32,181+(b*st-z*ct)*1.08,b*ct+z*st];};
  const bg=ctx.createRadialGradient(380,170,10,380,170,500);bg.addColorStop(0,'#444850');bg.addColorStop(1,'#111519');ctx.fillStyle=bg;ctx.fillRect(0,0,760,410);
  const order=planes.map(([i,j,k,p])=>[i,j,k,p.map(to)]).sort((a,b)=>a[3].reduce((n,x)=>n+x[2],0)-b[3].reduce((n,x)=>n+x[2],0));
  for(const [i,j,k,p] of order){
   const direction=Math.max(0,Math.cos(phi+j*1.57-.45)),light=(k?25:51)+direction*(k?21:18)-i*.7;
   ctx.beginPath();p.forEach(([x,y],n)=>n?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=`hsl(204 12% ${light}%)`;ctx.fill();ctx.strokeStyle=k?'#22282e55':'#e6f4ed82';ctx.lineWidth=k?.55:1.1;ctx.stroke();
  }
 };
 for(const e of [angle,tilt])e.addEventListener('input',rot);
 let start=null; model.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;start={id:e.pointerId,x:e.clientX,angle:+angle.value};model.setPointerCapture(e.pointerId);});model.addEventListener('pointermove',e=>{if(start?.id===e.pointerId){angle.value=((start.angle+(e.clientX-start.x)*1.2+540)%360)-180;rot();}});for(const ev of ['pointerup','pointercancel','lostpointercapture'])model.addEventListener(ev,e=>{if(e.pointerId===start?.id)start=null;});
 rot();model.hidden=false;root.querySelector('[data-bis-model-controls]').hidden=false;
}
