const lab=document.querySelector('[data-shutter-lab]');
if(lab){
 const q=s=>lab.querySelector(s), d=lab.dataset;
 const video=q('video'), canvas=q('canvas'), poster=q('[data-shutter-poster]');
 const button=q('[data-shutter-trigger]'), compare=q('[data-shutter-compare]');
 const clock=q('[data-shutter-clock]'), status=q('[data-shutter-status]');
 const copy=()=>Object.assign(document.createElement('canvas'),{width:canvas.width,height:canvas.height});
 const initial=copy(), exposure=copy();
 const ctx=canvas.getContext('2d'), initialCtx=initial.getContext('2d'), exposureCtx=exposure.getContext('2d');
 if(ctx&&initialCtx&&exposureCtx){
  let phase='idle', frame=0, time=0, last=-1, hasImage=false, deadline=0;
  const nativeFrame=typeof video.requestVideoFrameCallback==='function';
  const queue=()=>{frame=nativeFrame?video.requestVideoFrameCallback((_,info)=>paint(info.mediaTime)):requestAnimationFrame(()=>paint(video.currentTime));};
  const label=(n)=>n.toFixed(1)+' '+d.unit;
  const render=source=>ctx.drawImage(source,0,0);
  function paint(at){
   if(phase!=='open')return;
   if(!video.seeking && video.readyState>=2 && at!==last){
    if(!hasImage){
     exposureCtx.globalCompositeOperation='source-over';
     initialCtx.drawImage(video,0,0,canvas.width,canvas.height);
     exposureCtx.drawImage(initial,0,0);
     exposureCtx.globalCompositeOperation='lighten';
     canvas.hidden=false;
     poster.hidden=true;
     hasImage=true;
    }else{
     exposureCtx.drawImage(video,0,0,canvas.width,canvas.height);
    }
    time=Math.min(8,at);
    last=at;
    clock.textContent=label(time);
    render(exposure);
    if(at>=8){finish();return;}
   }
   queue();
  }
  function stop(){
   clearTimeout(deadline);
   if(frame){ if(nativeFrame)video.cancelVideoFrameCallback(frame);else cancelAnimationFrame(frame); }
   frame=0;
   video.pause();
  }
  function fail(){
   stop(); phase='idle'; canvas.hidden=true; poster.hidden=false;
   button.disabled=false; button.textContent=d.open; status.textContent=d.error;
   compare.hidden=true; q('.shutter-meter').hidden=true;
   video.removeAttribute('src'); video.load();
  }
  function finish(){
   if(phase!=='open')return;
   stop();
   if(!hasImage){fail();return;}
   phase='done';button.disabled=false;button.textContent=d.open;
   compare.hidden=false;compare.setAttribute('aria-pressed','false');
   status.textContent=d.done+' '+label(time);
  }
  async function open(){
   phase='loading'; button.disabled=true; status.textContent=d.loading; compare.hidden=true;
   compare.setAttribute('aria-pressed','false');
   time=0;last=-1;hasImage=false;clock.textContent=label(time);
   poster.hidden=false;canvas.hidden=true;
   video.muted=true;
   if(!video.hasAttribute('src'))video.src=video.dataset.source;
   else video.currentTime=0;
   try{
    deadline=setTimeout(()=>{if(phase==='loading')fail();},9500);
    await video.play();
    if(phase!=='loading')return;
    clearTimeout(deadline);
    phase='open';button.disabled=false;button.textContent=d.close;status.textContent=d.ready;
    q('.shutter-meter').hidden=false;
    deadline=setTimeout(()=>{if(phase==='open')finish();},10500);
    queue();
   }catch{
    if(phase==='loading')fail();
   }
  }
  button.addEventListener('click',()=>{if(phase==='open')finish();else if(phase!=='loading')open();});
  compare.addEventListener('click',()=>{
   if(phase!=='done')return;
   const first=compare.getAttribute('aria-pressed')!=='true';
   compare.setAttribute('aria-pressed',String(first));
   clock.textContent=label(first?0:time);
   render(first?initial:exposure);
  });
  video.addEventListener('ended',finish);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='open')finish();});
  q('.shutter-controls').hidden=false;
 }
}
