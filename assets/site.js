(()=>{'use strict';const controls=document.querySelector('[data-controls]'); if(!controls)return;
const input=document.getElementById('find'), easy=document.getElementById('easy'), empty=document.getElementById('empty'), results=document.getElementById('results');
const cards=[...document.querySelectorAll('#grid [data-card]')], buttons=[...controls.querySelectorAll('[data-filter]')], ja=document.documentElement.lang==='ja';
let active='all', simpler=false;
const norm=s=>s.normalize('NFKC').toLocaleLowerCase().replace(/[ぁ-ゖ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)+96));
const run=()=>{let count=0;const words=norm(input.value).trim().split(/\s+/).filter(Boolean); for(const c of cards){const match=(active==='all'||(active==='new'?c.hasAttribute('data-fresh'):active==='craft'?['paper','textile','object'].includes(c.dataset.category):active===c.dataset.category))&&(!simpler||c.dataset.level==='1')&&words.every(w=>norm(c.dataset.search).includes(w)); c.hidden=!match; if(match)count++;}empty.hidden=count>0;results.textContent=ja?count+'件の展示':count+' '+(count===1?'exhibit':'exhibits');};
for(const b of buttons)b.addEventListener('click',()=>{active=b.dataset.filter;for(const x of buttons)x.setAttribute('aria-pressed',String(x===b));run();});
easy.addEventListener('click',()=>{simpler=!simpler;easy.setAttribute('aria-pressed',String(simpler));run();});
input.addEventListener('input',run);controls.hidden=false;run();})();

// Compare two versions of one interior with a swipe, a mouse, or native controls.
for(const room of document.querySelectorAll('[data-moss-room]')){
 const choices=room.querySelector('[data-room-choices]'), frame=room.querySelector('[data-room-frame]'), bar=room.querySelector('.moss-range'), slider=room.querySelector('[data-room-range]');
 const before=frame.querySelector('[data-room-before]'),after=frame.querySelector('[data-room-after]');
 let switchSeq=0, active=choices.querySelector('[aria-pressed="true"]')?.dataset.roomChoice, drag=null, touch=null;
 const update=(v)=>{const n=Math.max(0,Math.min(100,Math.round(Number(v)||0)));slider.value=n;frame.style.setProperty('--split',n+'%');frame.toggleAttribute('data-room-edge',n===0||n===100);const ja=document.documentElement.lang==='ja';slider.setAttribute('aria-valuetext',ja?(n===100?'置く前のみ':n===0?'置いた後のみ':'置いた後を '+(100-n)+'% 表示'):(n===100?'Before only':n===0?'After only':'After shown: '+(100-n)+'%'));};
 const reveal=()=>{frame.classList.add('is-ready');bar.hidden=false;choices.hidden=false;update(slider.value);};
 const waitImage=(img)=>img.complete
  ? (img.naturalWidth ? Promise.resolve(img) : Promise.reject(new Error('Image unavailable')))
  : new Promise((resolve,reject)=>{
   img.addEventListener('load',()=>resolve(img),{once:true});
   img.addEventListener('error',reject,{once:true});
  });
 Promise.all([waitImage(before),waitImage(after)]).then(reveal).catch(()=>{});
 slider.addEventListener('input',()=>update(slider.value));
 for(const b of bar.querySelectorAll('[data-room-end]'))b.addEventListener('click',()=>update(b.dataset.roomEnd));
 const seek=(x)=>{const r=frame.getBoundingClientRect();if(r.width)update((x-r.left)/r.width*100);};
 const ready=()=>frame.classList.contains('is-ready');
 frame.addEventListener('pointerdown',e=>{
  if(!ready()||e.pointerType==='touch'||e.button!==0)return;
  drag=e.pointerId;frame.setPointerCapture?.(e.pointerId);seek(e.clientX);
 });
 frame.addEventListener('pointermove',e=>{if(drag===e.pointerId)seek(e.clientX);});
 const end=e=>{if(drag===e.pointerId)drag=null;};
 for(const event of ['pointerup','pointercancel','lostpointercapture'])frame.addEventListener(event,end);
 // Direct touch handling also works when an embedded iOS browser cancels a pointer stream.
 frame.addEventListener('touchstart',e=>{
  if(!ready()||e.touches.length!==1){touch=null;return;}
  const p=e.touches[0];touch={id:p.identifier,x:p.clientX,y:p.clientY,axis:null};
 },{passive:true});
 frame.addEventListener('touchmove',e=>{
  if(!touch||e.touches.length!==1)return;
  const p=e.touches[0];if(touch.id!==p.identifier)return;
  const dx=Math.abs(p.clientX-touch.x),dy=Math.abs(p.clientY-touch.y);
  if(!touch.axis&&Math.max(dx,dy)>=6)touch.axis=dx>dy?'x':'y';
  if(touch.axis==='x'){if(e.cancelable)e.preventDefault();seek(p.clientX);}
 },{passive:false});
 frame.addEventListener('touchend',e=>{
  if(!touch)return;
  for(const p of e.changedTouches)if(touch.id===p.identifier){
   if(touch.axis!=='y')seek(p.clientX);
   touch=null;break;
  }
 });
 frame.addEventListener('touchcancel',()=>{touch=null;});
 const pick=async(btn)=>{const id=btn.dataset.roomChoice;if(id===active){switchSeq++;choices.removeAttribute('aria-busy');return;}const ticket=++switchSeq, data=room.querySelector('template[data-room-source="'+id+'"]');if(!data)return;choices.setAttribute('aria-busy','true');
  try{const fetchImage=async state=>{const a=new Image();a.src='/assets/moss-room-'+id+'-'+state+'.webp';await waitImage(a);return a.src;};const urls=await Promise.all([fetchImage('before'),fetchImage('after')]);if(ticket!==switchSeq)return;
  before.src=urls[0];after.src=urls[1];after.alt=data.content.querySelector('[data-photo]').textContent;
  room.querySelector('[data-room-title]').textContent=data.content.querySelector('[data-name]').textContent;
  for(const key of ['copy','plan'])room.querySelector('[data-room-'+key+']').textContent=data.content.querySelector('[data-'+key+']').textContent;
  for(const x of choices.querySelectorAll('button'))x.setAttribute('aria-pressed',x===btn?'true':'false');active=id;update(45);
  }catch{}finally{if(ticket===switchSeq)choices.removeAttribute('aria-busy');}
 };
 for(const b of choices.querySelectorAll('[data-room-choice]'))b.addEventListener('click',()=>pick(b));
}

for(const rc of document.querySelectorAll('[data-rc-study]')){
 const load=()=>import(rc.dataset.rcSrc).then(m=>m.mount(rc)).catch(()=>{});
 if(typeof IntersectionObserver==='undefined')load();
 else{
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){observer.disconnect();load();}
  },{rootMargin:'160px'});
  observer.observe(rc);
 }
}

for(const study of document.querySelectorAll('[data-try-study]')){
 const load=()=>import(study.dataset.trySrc).then(m=>m.mount(study)).catch(()=>{});
 if(typeof IntersectionObserver==='undefined')load();
 else{
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){observer.disconnect();load();}
  },{rootMargin:'240px'});
  observer.observe(study);
 }
}

(function galleryViewer(){
 const photos=[...document.querySelectorAll('.variant-photo, .exhibit-photo-extra a, .mineral-plates a')].filter(a=>a.querySelector('img')&&a.getAttribute('href')?.startsWith('/assets/'));
 if(!photos.length||typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal)return;
 const ja=document.documentElement.lang!=='en',t=(a,b)=>ja?a:b, dialog=document.createElement('dialog');
 dialog.className='hw-gallery-viewer';dialog.setAttribute('aria-label',t('展示写真','Exhibit photographs'));
 dialog.innerHTML='<div class="hw-gallery-toolbar"><span data-g-count></span><button type="button" data-g-close>'+t('閉じる','Close')+' ×</button></div><div class="hw-gallery-image"><img alt="" draggable="false"></div><div class="hw-gallery-toolbar"><button type="button" data-g-prev aria-label="'+t('前の写真','Previous photograph')+'">←</button><span data-g-desc></span><button type="button" data-g-next aria-label="'+t('次の写真','Next photograph')+'">→</button></div>';
 document.body.append(dialog);
 const frame=dialog.querySelector('.hw-gallery-image'),pic=frame.querySelector('img'), counter=dialog.querySelector('[data-g-count]'),desc=dialog.querySelector('[data-g-desc]');
 let at=0, opener=null, touch=null;
 const show=n=>{at=(n+photos.length)%photos.length;const source=photos[at].querySelector('img');pic.src=photos[at].href;pic.alt=source.alt;desc.textContent=source.alt;counter.textContent=(at+1)+' / '+photos.length;};
 const close=()=>dialog.close(), prev=()=>show(at-1), next=()=>show(at+1);
 photos.forEach((a,i)=>{a.setAttribute('aria-haspopup','dialog');a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();opener=a;show(i);dialog.showModal();dialog.querySelector('[data-g-close]').focus({preventScroll:true});});});
 for(const [key,fn] of [['close',close],['prev',prev],['next',next]]){const b=dialog.querySelector('[data-g-'+key+']');b.addEventListener('click',fn);if(key!=='close'&&photos.length===1)b.disabled=true;}
 dialog.addEventListener('click',e=>{if(e.target===dialog)close();});dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();prev();}if(e.key==='ArrowRight'){e.preventDefault();next();}});
 frame.addEventListener('touchstart',e=>{const p=e.touches[0];touch=e.touches.length===1?[p.clientX,p.clientY]:null;},{passive:true});
 frame.addEventListener('touchend',e=>{if(!touch)return;const p=e.changedTouches[0];const dx=p.clientX-touch[0],dy=p.clientY-touch[1];if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.7)(dx>0?prev:next)();touch=null;},{passive:true});
})();

// Let visitors stop real footage at specific points; native controls work without JS.
for(const nav of document.querySelectorAll('[data-journey-video-steps]')){
 const clip=nav.parentElement.querySelector('video');
 const buttons=[...nav.querySelectorAll('[data-video-cue]')];
 if(!clip||!clip.canPlayType('video/mp4; codecs="avc1.42001E"'))continue;
 let pending=null;
 const apply=()=>{if(!pending||clip.readyState===0)return;clip.pause();clip.currentTime=Number(pending.dataset.videoCue);buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===pending)));pending=null;};
 clip.addEventListener('loadedmetadata',apply);
 clip.addEventListener('play',()=>buttons.forEach(b=>b.setAttribute('aria-pressed','false')));
 clip.addEventListener('error',()=>{nav.hidden=true;});
 for(const b of buttons)b.addEventListener('click',()=>{pending=b;if(clip.readyState===0){if(clip.preload==='none'){clip.preload='metadata';clip.load();}}else apply();});
 nav.hidden=false;
}

// Load a local Blob only when a user needs seeking and the CDN offers no usable
// byte range. A Blob is random-access even when the original response was 200.
document.querySelectorAll('[data-real-motion]').forEach(root=>{
 const video=root.querySelector('video'),slider=root.querySelector('[data-motion-scrub]'),clock=root.querySelector('[data-motion-clock]'),play=root.querySelector('[data-motion-play]'),slow=root.querySelector('[data-motion-slow]'),moments=[...root.querySelectorAll('[data-motion-at]')],result=root.querySelector('[data-motion-result]'),en=root.lang==='en';
 if(!video||!slider||!play)return;
 let pending=null,preparing=null,blobUrl=null,rate=1;
 const original=video.getAttribute('src');
 const update=()=>{if(Number.isFinite(video.duration)&&video.duration>0)slider.max=video.duration;const t=pending??video.currentTime;slider.value=t;clock.value=Number(t).toFixed(1)+' s';};
 const canSeek=t=>video.readyState>0&&Array.from({length:video.seekable.length},(_,i)=>t>=video.seekable.start(i)-.03&&t<=video.seekable.end(i)+.03).some(Boolean);
 const ready=()=>new Promise((ok,no)=>{const done=()=>{cleanup();ok();},fail=()=>{cleanup();no(Error('video metadata unavailable'));},cleanup=()=>{clearTimeout(timer);video.removeEventListener('loadedmetadata',done);video.removeEventListener('error',fail);};const timer=setTimeout(fail,18000);video.addEventListener('loadedmetadata',done,{once:true});video.addEventListener('error',fail,{once:true});});
 const ensureSeekable=async t=>{
  if(canSeek(t)||blobUrl)return;
  if(!preparing)preparing=(async()=>{
   root.setAttribute('aria-busy','true');
   const response=await fetch(original,{cache:'force-cache'});if(!response.ok)throw Error('Video unavailable');
   const bytes=await response.blob();blobUrl=URL.createObjectURL(bytes);
   const metadata=ready();video.src=blobUrl;video.load();await metadata;video.playbackRate=rate;
  })().finally(()=>{preparing=null;root.removeAttribute('aria-busy');});
  await preparing;
 };
 const seek=async time=>{
  pending=Math.max(0,Math.min(Number(slider.max),Number(time)));video.pause();update();
  try{await ensureSeekable(pending);if(pending===null)return;const target=pending;pending=null;video.currentTime=target;update();}
  catch(e){pending=null;root.removeAttribute('aria-busy');result.textContent=en?'The clip is still loading. Use Play or select the moment again.':'映像を読み込めませんでした。再生するか、もう一度場面を選んでください。';update();}
 };
 video.addEventListener('loadedmetadata',update);video.addEventListener('timeupdate',update);video.addEventListener('seeked',update);
 const sync=()=>{play.textContent=video.paused?(en?'Play ▶':'再生 ▶'):(en?'Pause Ⅱ':'一時停止 Ⅱ');};
 ['play','pause','ended'].forEach(x=>video.addEventListener(x,sync));
 play.addEventListener('click',async()=>{if(video.paused){try{if(preparing)await preparing;if(video.ended)video.currentTime=0;video.playbackRate=rate;await video.play();}catch(e){result.textContent=en?'Use the native video controls to play.':'映像の再生ボタンから操作してください。';}}else video.pause();});
 slow.addEventListener('click',()=>{rate=rate===1?.5:1;video.playbackRate=rate;slow.setAttribute('aria-pressed',String(rate===.5));});
 slider.addEventListener('input',()=>{moments.forEach(b=>b.setAttribute('aria-pressed','false'));seek(slider.value);});
 moments.forEach(b=>b.addEventListener('click',()=>{moments.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));result.textContent=b.dataset.motionDetail;seek(b.dataset.motionAt);}));
 window.addEventListener('pagehide',event=>{if(!event.persisted&&blobUrl)URL.revokeObjectURL(blobUrl);});
});
(()=>{
 for(const r of document.querySelectorAll('[data-hwl]')){
  if(r.dataset.hwlBound)continue;
  r.dataset.hwlBound='yes';
  const pick=[...r.querySelectorAll('[data-hwl-pick]')], panels=[...r.querySelectorAll('[data-hwl-panel]')], lens=r.querySelector('[data-hwl-lens]'), action=r.querySelector('[data-hwl-action]'), comp=r.querySelector('[data-hwl-compare]'), tog=r.querySelector('[data-hwl-compare-toggle]');
  let current=0,zoom=false,comparing=false;
  const draw=()=>{
   panels.forEach((panel,n)=>{panel.hidden=comparing||n!==current;panel.classList.toggle('hwl-magnified',n===current&&zoom&&!comparing);});
   pick.forEach((b,n)=>b.setAttribute('aria-pressed',String(!comparing&&n===current)));
   lens.setAttribute('aria-pressed',String(zoom&&!comparing));
   lens.textContent=zoom&&!comparing?lens.dataset.labelOn:lens.dataset.labelOff;
   lens.disabled=comparing;
   if(comp){comp.hidden=!comparing;tog.setAttribute('aria-pressed',String(comparing));}
  };
  pick.forEach((b,n)=>b.addEventListener('click',()=>{current=n;zoom=false;comparing=false;draw();}));
  lens.addEventListener('click',()=>{zoom=!zoom;draw();});
  if(tog){
   tog.addEventListener('click',()=>{comparing=!comparing;zoom=false;draw();});
   const range=r.querySelector('[data-hwl-range]'),stage=comp.querySelector('.hwl-compare-window');
   range.addEventListener('input',()=>stage.style.setProperty('--hwl-divider',range.value+'%'));
  }
  action.hidden=false;draw();
 }
})();
document.querySelectorAll('[data-obscura]').forEach(r=>{const turn=r.querySelector('[data-obscura-rotate]'),zoom=r.querySelector('[data-obscura-zoom]'),note=r.querySelector('[data-obscura-note]'),en=r.lang==='en';const draw=()=>{let a=r.classList.contains('is-rotated'),b=r.classList.contains('is-zoomed');turn.setAttribute('aria-pressed',String(a));zoom.setAttribute('aria-pressed',String(b));note.textContent=a?(en?'Now the street is upright, but the real bed and air conditioner are upside down: the projected image was inverted!':'街並みは正しい向きになった。でも本物のベッドとエアコンが逆さまに。投影された景色は反転していたのです。'):b?(en?'Inspect the windows and the dark tree canopy projected across the wall.':'壁に映った窓や、木の葉の影に注目。'):(en?'The air conditioner belongs to the room. The house and trees are projected from outside.':'エアコンは本物の部屋。白い家と木は外から映った景色。');};turn.addEventListener('click',()=>{r.classList.toggle('is-rotated');draw();});zoom.addEventListener('click',()=>{r.classList.toggle('is-zoomed');draw();});});
