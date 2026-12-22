const lab=document.querySelector('[data-shutter-lab]');
if(lab){
 const q=s=>lab.querySelector(s),d=lab.dataset,video=q('video'),clock=q('[data-shutter-clock]'),trigger=q('[data-shutter-trigger]'),example=q('[data-shutter-example]'),status=q('[data-shutter-status]');
 let phase='preview',frame=0,timeout=0;
 const format=n=>n.toFixed(1)+' '+d.unit;
 function stop(){cancelAnimationFrame(frame);clearTimeout(timeout);video.pause();}
 function update(){if(phase!=='open')return;clock.textContent=format(video.currentTime);frame=requestAnimationFrame(update);}
 function preview(){stop();phase='preview';video.removeAttribute('src');video.load();trigger.disabled=false;trigger.textContent=d.open;clock.textContent='5.0 '+(document.documentElement.lang==='ja'?'秒の作例':'s example');}
 function failed(){preview();status.textContent=d.error;}
 function close(){if(phase!=='open')return;stop();phase='closed';trigger.textContent=d.open;clock.textContent=format(video.currentTime);status.textContent=d.done+' · '+format(video.currentTime);}
 function start(){
  phase='loading';trigger.disabled=true;status.textContent=d.processing;video.muted=true;
  if(!video.hasAttribute('src'))video.src=video.dataset.source;
  else video.currentTime=0;
  // In a user click, request playback synchronously; do not await data or use a hidden decoder.
  let playing;try{playing=video.play();}catch{failed();return;}
  timeout=setTimeout(()=>{if(phase==='loading')failed();},10000);
  Promise.resolve(playing).then(()=>{
   if(phase!=='loading')return;clearTimeout(timeout);phase='open';trigger.disabled=false;trigger.textContent=d.close;status.textContent=d.ready;update();
  }).catch(()=>{if(phase==='loading')failed();});
 }
 trigger.addEventListener('click',()=>{if(phase==='open')close();else if(phase!=='loading')start();});
 example.addEventListener('click',()=>{preview();status.textContent='';});
 video.addEventListener('ended',close);
 video.addEventListener('error',()=>{if(phase==='loading'||phase==='open')failed();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='open')close();});
 q('.shutter-controls').hidden=false;
}
