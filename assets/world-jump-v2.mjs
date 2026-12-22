// Ordinary inline video. The complete soundtrack and sequence live in one file;
// only intentional controls, another playing film or tab visibility can pause it.
for(const video of document.querySelectorAll('[data-world-jump] [data-wj-video]')){
 document.addEventListener('play',e=>{
  const other=e.target;
  if(other===video){for(const v of document.querySelectorAll('video'))if(v!==video&&!v.paused)v.pause();}
  else if(other instanceof HTMLVideoElement&&!video.paused)video.pause();
 },true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!video.paused)video.pause();});
}
