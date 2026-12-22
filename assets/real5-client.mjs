for(const lab of document.querySelectorAll('[data-real5]')){
 const video=lab.querySelector('video'), panel=lab.querySelector('.real5-panel'), slider=panel.querySelector('input'), output=panel.querySelector('output'), detail=panel.querySelector('.real5-detail'), buttons=[...panel.querySelectorAll('button')];
 let pending=null;
 function seek(time){video.pause(); if(video.readyState<1){pending=time;video.load();return} video.currentTime=Math.min(time,video.duration-.045);}
 function sync(){slider.value=video.currentTime;output.value=video.currentTime.toFixed(1)+' s'}
 video.addEventListener('loadedmetadata',()=>{slider.max=Math.max(0,video.duration-.045);if(pending!==null){const at=pending;pending=null;seek(at)}});
 for(const e of ['seeked','timeupdate'])video.addEventListener(e,sync);
 slider.addEventListener('input',()=>{seek(Number(slider.value));buttons.forEach(b=>b.setAttribute('aria-pressed','false'))});
 buttons.forEach(b=>b.addEventListener('click',()=>{seek(Number(b.dataset.sec));detail.textContent=b.dataset.detail;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}));
 panel.hidden=false;
}
for(const lab of document.querySelectorAll('[data-real5-night]')){
 const img=lab.querySelector('img'), group=lab.querySelector('.real5-chapters'), buttons=[...group.querySelectorAll('button')];
 buttons.forEach(b=>b.addEventListener('click',()=>{img.style.transformOrigin=b.dataset.xy;img.style.transform='scale('+b.dataset.zoom+')';buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}));
 group.hidden=false;
}
