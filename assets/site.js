// Run costly below-fold media setup shortly before it can be seen; keep
// fallback image, captions, native video controls and direct links usable.
function whenMediaNear(element,init){
 if(typeof IntersectionObserver==='undefined'){init();return;}
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();init();}
 },{rootMargin:'450px 0px'});
 observer.observe(element);
}
for(const video of document.querySelectorAll('video[data-video-near]')){
 whenMediaNear(video,()=>{
  if(video.readyState===0&&video.preload==='none')video.preload='metadata';
 });
}

(()=>{'use strict';const controls=document.querySelector('[data-controls]');if(!controls)return;
const input=document.getElementById('find'),easy=document.getElementById('easy'),empty=document.getElementById('empty'),results=document.getElementById('results'),finder=document.querySelector('[data-goal-finder]'),feedback=document.querySelector('[data-goal-feedback]');
const cards=[...document.querySelectorAll('#grid [data-card]')],buttons=[...controls.querySelectorAll('[data-filter]')],goalButtons=[...document.querySelectorAll('[data-goal-finder] [data-goal]')],ja=document.documentElement.lang==='ja';
let active='all',simpler=false,goal='all';
const norm=s=>s.normalize('NFKC').toLocaleLowerCase().replace(/[ぁ-ゖ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)+96));
const categoryMatch=(c,category)=>category==='all'||(category==='new'?c.hasAttribute('data-fresh'):category==='craft'?['paper','textile','object'].includes(c.dataset.category):category===c.dataset.category);
const goalMatch=c=>goal==='all'||(c.dataset.goals||'').split(' ').includes(goal);
const setGoal=value=>{goal=value;for(const x of goalButtons)x.setAttribute('aria-pressed',String(x.dataset.goal===goal));};
const run=()=>{let count=0;const words=norm(input.value).trim().split(/\s+/).filter(Boolean);for(const c of cards){
 const match=goalMatch(c)&&categoryMatch(c,active)&&(!simpler||c.dataset.level==='1')&&words.every(w=>norm(c.dataset.search).includes(w));c.hidden=!match;if(match)count++;
 const why=c.querySelector('[data-path-reason]');if(why)why.hidden=goal==='all'||!match;
 }empty.hidden=count>0;results.textContent=ja?count+'件の展示':count+' '+(count===1?'exhibit':'exhibits');
 for(const b of buttons.filter(b=>b.hasAttribute('data-world-groups'))){const n=cards.filter(c=>categoryMatch(c,b.dataset.filter)&&goalMatch(c)&&(!simpler||c.dataset.level==='1')&&words.every(w=>norm(c.dataset.search).includes(w))).length;const box=b.querySelector('[data-world-count]');if(box)box.firstChild.textContent=n+' ';}
 if(feedback){const selected=goalButtons.find(b=>b.dataset.goal===goal);feedback.textContent=goal==='all'?(ja?'目的指定なし。カテゴリーを選んで探せます。':'No purpose selected. Choose a category to explore.'):(selected.dataset.goalDesc+' '+(ja?count+'件の世界が見つかりました。':count+' matching worlds found.'));}
};
for(const b of buttons)b.addEventListener('click',()=>{active=b.dataset.filter;if(!cards.some(c=>categoryMatch(c,active)&&goalMatch(c)))setGoal('all');for(const x of buttons)x.setAttribute('aria-pressed',String(x===b));run();});
for(const b of goalButtons)b.addEventListener('click',()=>{setGoal(b.dataset.goal);run();});
if(easy)easy.addEventListener('click',()=>{simpler=!simpler;easy.setAttribute('aria-pressed',String(simpler));run();});
input.addEventListener('input',run);controls.hidden=false;if(finder)finder.hidden=false;run();})();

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
 const loopButton=root.querySelector('[data-motion-loop]'); let loop=null,selectedMoment=moments[0];
 function endLoop(){loop=null;if(loopButton)loopButton.setAttribute('aria-pressed','false');}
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
 video.addEventListener('loadedmetadata',update);video.addEventListener('timeupdate',()=>{update();if(loop&&!video.paused&&video.currentTime>=loop.end)video.currentTime=loop.start;});video.addEventListener('seeked',update);
 const sync=()=>{play.textContent=video.paused?(en?'Play ▶':'再生 ▶'):(en?'Pause Ⅱ':'一時停止 Ⅱ');};
 ['play','pause','ended'].forEach(x=>video.addEventListener(x,sync));
 play.addEventListener('click',async()=>{if(video.paused){try{if(preparing)await preparing;if(video.ended)video.currentTime=0;video.playbackRate=rate;await video.play();}catch(e){result.textContent=en?'Use the native video controls to play.':'映像の再生ボタンから操作してください。';}}else video.pause();});
 slow.addEventListener('click',()=>{rate=rate===1?.5:1;video.playbackRate=rate;slow.setAttribute('aria-pressed',String(rate===.5));});
 slider.addEventListener('input',()=>{endLoop();moments.forEach(b=>b.setAttribute('aria-pressed','false'));seek(slider.value);});
 moments.forEach(b=>b.addEventListener('click',()=>{endLoop();selectedMoment=b;moments.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));result.textContent=b.dataset.motionDetail;seek(b.dataset.motionAt);}));
 if(loopButton)loopButton.addEventListener('click',async()=>{
  if(loop){endLoop();video.pause();return;}
  const begin=Number(selectedMoment.dataset.motionStart),end=Number(selectedMoment.dataset.motionEnd);
  if(!Number.isFinite(begin)||!Number.isFinite(end)||end<=begin)return;
  try{await ensureSeekable(begin);video.currentTime=begin;loop={start:begin,end};loopButton.setAttribute('aria-pressed','true');video.playbackRate=rate;await video.play();}
  catch(e){endLoop();result.textContent=en?'The selected loop could not play; try the native controls.':'繰り返し再生を開始できませんでした。通常再生をお試しください。';}
 });
 video.addEventListener('ended',()=>{if(loop){video.currentTime=loop.start;video.play().catch(endLoop);}});
  const watchPage=root.closest('[data-watch-page]');
 if(watchPage){
  const goTo=(t)=>{endLoop();selectedMoment=moments.reduce((closest,m)=>Math.abs(Number(m.dataset.motionStart)-t)<Math.abs(Number(closest.dataset.motionStart)-t)?m:closest,moments[0]);moments.forEach(m=>m.setAttribute('aria-pressed',String(m===selectedMoment)));result.textContent=selectedMoment.dataset.motionDetail;seek(t);};
  for(const b of watchPage.querySelectorAll('[data-watch-time]'))b.addEventListener('click',()=>{goTo(Number(b.dataset.watchTime));root.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
  const q=new URLSearchParams(location.search).get('t'),start=q===null?NaN:Number(q);
  if(Number.isFinite(start)&&start>=0&&start<Number(slider.max)){
   const initial=()=>goTo(start);if(video.readyState>=1)initial();else video.addEventListener('loadedmetadata',initial,{once:true});
  }
 }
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
   pick.forEach((b,n)=>{b.setAttribute('aria-pressed',String(!comparing&&n===current));const thumbnail=b.querySelector('img');if(thumbnail)thumbnail.hidden=comparing||n===current;});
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

// Four instruments built from source photographs and recorded pixels, not drawn proxies.
for(const root of document.querySelectorAll('[data-depth-exhibit]')){
 whenMediaNear(root,()=>{
 const mode=root.dataset.depthExhibit,en=root.lang==='en',t=(a,b)=>en?b:a;
 const canvas=root.querySelector('[data-depth-canvas]'),ctx=canvas?.getContext('2d',{willReadFrequently:mode==='stereo'||mode==='clouds'}),fallback=root.querySelector('[data-depth-fallback]'),controls=root.querySelector('[data-depth-controls]'),result=root.querySelector('[data-depth-result]'),slider=root.querySelector('[data-depth-range]'),score=root.querySelector('[data-depth-score]');
 if((!canvas||!ctx)&&mode!=='watch'||!controls)return;
 const w=canvas?.width||0,h=canvas?.height||0;
 const buttons=[...root.querySelectorAll('[data-depth-action]')];
 const say=(a,b)=>result.textContent=t(a,b);
 const setActive=name=>buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.depthAction===name)));
 const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src;});
 const activate=()=>{canvas.hidden=false;if(fallback)fallback.hidden=true;controls.hidden=false;};
 const surface=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true});};
 const point=(event)=>{const box=canvas.getBoundingClientRect();return [Math.max(0,Math.min(w,(event.clientX-box.left)*w/box.width)),Math.max(0,Math.min(h,(event.clientY-box.top)*h/box.height))];};
 const listen=(name,fn)=>buttons.find(b=>b.dataset.depthAction===name)?.addEventListener('click',fn);
 if(mode==='birds'){
  const scenes=[
    {x:.524,y:.433,ja:'細い枝が交差する場所。白っぽい腹と濃い背の境目に注目。',en:'Look at crossing branches; notice the pale belly against the darker back.',found:['見つけた！ 枝の細さと鳥の体の小ささが比較できます。','You found it! Compare the narrow branch with the bird’s small body.']},
    {x:.59,y:.43,ja:'斜めの幹の近く。葉の色とは違う橙色の部分が見えます。',en:'Look near the diagonal trunk for an orange patch distinct from the leaves.',found:['見つけた！ 橙色と白い羽の境目を、周囲の植物と見比べてください。','You found it! Compare the orange and white plumage with the surrounding plants.']},
    {x:.365,y:.455,ja:'緑の枝が何本も交差する場所。茶色い翼と細長い尾を探して。',en:'Find the brown wing and long tail among crossing green branches.',found:['見つけた！ 尾と翼の向きが枝とは異なることも識別の手がかりです。','You found it! The direction of the tail and wing differs from the branches, another visual clue.']}
  ];
  let index=0,img=null,x=w*.18,y=h*.2,zoom=2.5,found=false,solved=new Set(),drag=null,request=0;
  const radius=Math.min(w,h)*.235;
  function draw(){
    if(!img)return;
    ctx.drawImage(img,0,0,w,h);
    ctx.fillStyle='rgba(5,15,11,.22)';ctx.fillRect(0,0,w,h);
    ctx.save();ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.clip();
    ctx.drawImage(img,x*(1-zoom),y*(1-zoom),w*zoom,h*zoom);
    ctx.restore();ctx.lineWidth=5;ctx.strokeStyle=found?'#e6c477':'#f8f3dd';ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle='rgba(252,243,209,.65)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-16,y);ctx.lineTo(x+16,y);ctx.moveTo(x,y-16);ctx.lineTo(x,y+16);ctx.stroke();
  }
  async function scene(i){
    const id=++request;index=(i+3)%3;root.setAttribute('aria-busy','true');
    try{const next=await load('/assets/depth-bird-'+(index+1)+'.webp');if(id!==request)return;img=next;x=w*.18;y=h*.2;found=false;score.textContent=(index+1)+'/3 · '+solved.size+'/3';say('枝の間を拡大して鳥を探そう。','Magnify between the branches to find the bird.');activate();draw();}catch{}finally{if(id===request)root.removeAttribute('aria-busy');}
  }
  const foundCheck=()=>{
    if(!img)return;
    const s=scenes[index],distance=Math.hypot(x-s.x*w,y-s.y*h);
    if(distance<radius/zoom+22){found=true;solved.add(index);x=s.x*w;y=s.y*h;draw();score.textContent=(index+1)+'/3 · '+solved.size+'/3';result.textContent=s.found[en?1:0]+(solved.size===3?t(' 3つの景色すべてを発見しました。',' You found all three birds.'):'');}
    else say('まだ見つかっていません。鳥が拡大窓の中心に入ったところで押してみてください。','Not quite. Move the magnified circle over the bird and try again.');
  };
  const move=event=>{[x,y]=point(event);found=false;draw();};
  canvas.addEventListener('pointerdown',event=>{drag=event.pointerId;canvas.setPointerCapture?.(drag);move(event);});
  canvas.addEventListener('pointermove',event=>{if(event.pointerId===drag)move(event);});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>{drag=null;});
  canvas.addEventListener('keydown',event=>{const d={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[event.key];if(!d)return;event.preventDefault();x=Math.max(0,Math.min(w,x+d[0]));y=Math.max(0,Math.min(h,y+d[1]));found=false;draw();});
  slider.addEventListener('input',()=>{zoom=Number(slider.value);draw();});
  listen('check',foundCheck);listen('hint',()=>{let s=scenes[index];result.textContent=en?s.en:s.ja;});listen('next',()=>scene(index+1));scene(0);
 }else if(mode==='stereo'){
  let left,right,view='natural',shift=0,vertical=-12;
  const lc=surface(),rc=surface();let scheduled=false;
  const render=()=>{
   if(!left||!right)return;
   if(view==='natural'){ctx.drawImage(left,0,0,w,h);return;}
   if(view==='pair'){ctx.fillStyle='#151c16';ctx.fillRect(0,0,w,h);ctx.drawImage(left,0,h/4,w/2,h/2);ctx.drawImage(right,w/2,h/4,w/2,h/2);return;}
   lc.clearRect(0,0,w,h);rc.clearRect(0,0,w,h);lc.drawImage(left,0,0,w,h);rc.drawImage(right,shift,vertical,w,h);
   const l=lc.getImageData(0,0,w,h),r=rc.getImageData(0,0,w,h),out=ctx.createImageData(w,h);
   for(let k=0;k<out.data.length;k+=4){const a=.299*l.data[k]+.587*l.data[k+1]+.114*l.data[k+2],b=r.data[k+3]?( .299*r.data[k]+.587*r.data[k+1]+.114*r.data[k+2]):a;out.data[k]=a;out.data[k+1]=b;out.data[k+2]=b;out.data[k+3]=255;}
   ctx.putImageData(out,0,0);
  };
  const queue=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;render();});}};
  const pick=(value)=>{view=value;setActive(value);queue();};
  listen('natural',()=>{pick('natural');say('実際の左側の写真。次は左右の写真の位置の差を比べてみましょう。','The actual left photograph. Next, compare the positions in both views.');});
  listen('pair',()=>{pick('pair');say('左眼と右眼の位置から記録された、わずかに異なる二枚です。','Two slightly different views recorded from the left and right positions.');});
  listen('anaglyph',()=>{pick('anaglyph');say('赤とシアンのずれは、同じ物が左右の画像で異なる位置に見える証拠です。','The red and cyan fringes show that the same object occupies different positions in the two images.');});
  function focus(x,y,key){shift=x;vertical=y;slider.value=x;pick('anaglyph');setActive(key);if(key==='far')say('遠くの滝が重なるようにします。手前の馬や木の色ずれが残ることを比べてみてください。','The alignment favours the far waterfall. Compare the remaining colour fringes at the horses and trees.');else say('手前の馬が重なる位置に動かしました。滝の位置との差が現れます。','The alignment favours the nearer horses; observe how it differs at the waterfall.');}
  listen('far',()=>focus(-6,-12,'far'));listen('near',()=>focus(0,-15,'near'));
  slider.addEventListener('input',()=>{shift=Number(slider.value);pick('anaglyph');});
  Promise.all([load('/assets/depth-yosemite-left.webp'),load('/assets/depth-yosemite-right.webp')]).then(([a,b])=>{left=a;right=b;activate();pick('natural');}).catch(()=>{});
 }else if(mode==='clouds'){
  const frames=new Map(),left=surface(),right=surface();let selected=0,baseline=0,compare=false,seq=0;
  async function fetchFrame(n){if(!frames.has(n))frames.set(n,load('/assets/depth-cloud-'+String(n+1).padStart(2,'0')+'.webp'));return frames.get(n);}
  async function render(){
   const mine=++seq,selectedFrame=selected,reference=baseline,changing=compare;
   root.setAttribute('aria-busy','true');try{
    const [now,then]=await Promise.all([fetchFrame(selectedFrame),changing?fetchFrame(reference):Promise.resolve(null)]);
    if(mine!==seq)return;
    ctx.drawImage(now,0,0,w,h);
    if(then){left.drawImage(then,0,0,w,h);right.drawImage(now,0,0,w,h);const a=left.getImageData(0,0,w,h),b=right.getImageData(0,0,w,h);let changed=0;
     for(let k=0;k<b.data.length;k+=4){const d=Math.abs(a.data[k]-b.data[k])+Math.abs(a.data[k+1]-b.data[k+1])+Math.abs(a.data[k+2]-b.data[k+2]);if(d>150){changed++;b.data[k]=Math.round(b.data[k]*.62+255*.38);b.data[k+1]=Math.round(b.data[k+1]*.62+197*.38);b.data[k+2]=Math.round(b.data[k+2]*.62+69*.38);}}
     ctx.putImageData(b,0,0);const pct=Math.round(100*changed/(w*h));result.textContent=t('記録した '+(reference+1)+' コマと現在の写真を比較。明暗・色の差が大きい画素：'+pct+'%（雲量ではありません）。','Compared with saved frame '+(reference+1)+': '+pct+'% of image pixels show a substantial colour/brightness change (not a measurement of cloud cover).');
    }activate();score.textContent=String(selectedFrame+1).padStart(2,'0')+' / 12'+(changing?' · '+t('比較','COMPARE'):'');
   }catch{}finally{if(mine===seq)root.removeAttribute('aria-busy');}
  }
  slider.addEventListener('input',()=>{selected=Number(slider.value);render();});
  listen('save',()=>{baseline=selected;compare=false;setActive('save');say('第'+(baseline+1)+'コマを記録しました。スライダーを動かして別の空へ。','Saved frame '+(baseline+1)+'. Move the slider to another moment.');render();});
  listen('change',()=>{compare=true;setActive('change');render();});listen('reset',()=>{compare=false;setActive('reset');say('現在の空の写真をそのまま表示しています。','Showing the recorded photograph without an overlay.');render();});
  render();
 }else if(mode==='watch'){
  const v=root.querySelector('[data-depth-video]'),map=root.querySelector('[data-watch-map]'),marker=root.querySelector('[data-watch-target]'),playButton=buttons.find(b=>b.dataset.depthAction==='play');let x=.5,y=.5,zoom=1;
  const draw=()=>{let tx=Math.max(100-zoom*100,Math.min(0,50-x*zoom*100)),ty=Math.max(100-zoom*100,Math.min(0,50-y*zoom*100));v.style.transformOrigin='0 0';v.style.transform='translate('+tx+'%, '+ty+'%) scale('+zoom+')';v.controls=zoom===1;marker.style.left=(x*100)+'%';marker.style.top=(y*100)+'%';marker.hidden=zoom===1;slider.value=zoom;};
  const select=(a,b,k,jp,ep)=>{x=a;y=b;zoom=Math.max(2.5,zoom);setActive(k);say(jp,ep);draw();};
  const sync=()=>{playButton.textContent=v.paused?t('映像を再生','Play the footage'):t('一時停止','Pause the footage');};
  ['play','pause','ended'].forEach(ev=>v.addEventListener(ev,sync));
  listen('play',()=>{if(v.paused)v.play().catch(()=>say('全体に戻ると動画の標準再生ボタンも使えます。','Return to the overview to use native video controls.'));else v.pause();});
  listen('overview',()=>{x=y=.5;zoom=1;draw();setActive('overview');say('機構全体の映像です。気になる部品を選びましょう。','See the whole movement and choose a feature.');});
  listen('wheel',()=>select(.23,.68,'wheel','金色の輪の往復運動に注目。拡大した映像でも動きが続きます。','Watch the golden wheel oscillate. The magnified footage continues to move.'));
  listen('teeth',()=>select(.58,.68,'teeth','歯の一つひとつと隣り合う部品の位置を見比べます。','Compare individual gear teeth and the position of neighbouring parts.'));
  listen('jewel',()=>select(.26,.57,'jewel','赤い石と金属の境目を拡大して、質感を観察します。','Magnify the boundary between the red jewel and metal.'));
  slider.addEventListener('input',()=>{zoom=Number(slider.value);draw();});
  map.addEventListener('click',event=>{const box=map.getBoundingClientRect();x=Math.max(0,Math.min(1,(event.clientX-box.left)/box.width));y=Math.max(0,Math.min(1,(event.clientY-box.top)/box.height));zoom=Math.max(2.5,zoom);setActive('');draw();});
  controls.hidden=false;draw();

 }
 });
}

// An actual editable artboard: original public-domain artwork fragments are layered,
// transformed by the user, and exported as a local PNG (no upload or account).
for(const root of document.querySelectorAll('[data-depth-exhibit="collage"]')){
 whenMediaNear(root,()=>{
 const en=root.lang==='en',t=(a,b)=>en?b:a,canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,controls=root.querySelector('[data-depth-controls]'),range=root.querySelector('[data-depth-range]'),title=root.querySelector('[data-collage-title]'),message=root.querySelector('[data-depth-result]');
 const ids=['56943','436528','39664','37305'],images=new Map(),items=[];
 let selected=null,drag=null,saveUrl=null;
 const load=id=>new Promise((ok,no)=>{const img=new Image();img.onload=()=>{images.set(id,img);ok();};img.onerror=no;img.src='/assets/depth-collage-'+id+'.webp';});
 const font=()=>en?'bold 42px Georgia, serif':'bold 40px serif';
 const bounds=o=>{const img=images.get(o.id),iw=w*o.size/100,ih=iw*img.height/img.width;return [iw,ih];};
 function draw(edit=true){
  ctx.fillStyle='#efe5ce';ctx.fillRect(0,0,w,h);
  // A muted, fine paper grain drawn procedurally; the actual art fragments retain source colours.
  ctx.fillStyle='rgba(87,72,42,.08)';for(let i=0;i<4200;i++){const x=(i*719)%w,y=(i*461)%h;ctx.fillRect(x,y,1+(i%2),1);}
  ctx.fillStyle='#263c30';ctx.fillRect(42,42,w-84,16);ctx.fillStyle='#9c7b43';ctx.fillRect(42,h-132,w-84,2);
  for(const o of items){
   const [iw,ih]=bounds(o);ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.angle*Math.PI/180);ctx.shadowColor='rgba(31,25,15,.32)';ctx.shadowBlur=13;ctx.shadowOffsetX=4;ctx.shadowOffsetY=8;ctx.fillStyle='#fbf4e4';ctx.fillRect(-iw/2-8,-ih/2-8,iw+16,ih+16);ctx.shadowColor='transparent';ctx.drawImage(images.get(o.id),-iw/2,-ih/2,iw,ih);if(edit&&o===selected){ctx.lineWidth=3;ctx.strokeStyle='#c59843';ctx.strokeRect(-iw/2-10,-ih/2-10,iw+20,ih+20);}ctx.restore();
  }
  ctx.fillStyle='#eae0c7';ctx.fillRect(35,h-130,w-70,106);ctx.fillStyle='#273a2d';ctx.textAlign='center';ctx.font=font();
  const text=title.value.trim()||t('無題','Untitled');ctx.fillText(text,w/2,h-78,w-106);ctx.font='20px Georgia';ctx.fillStyle='#746447';ctx.fillText('HIDDEN WORLDS  ·  ART FROM THE MET · CC0',w/2,h-43,w-100);
 }
 const select=o=>{selected=o;if(o)range.value=o.size;draw();};
 function add(id){if(!images.has(id))return;if(items.length>=12){message.textContent=t('素材は12枚まで。いらないものを選んで外してから追加してください。','Up to 12 fragments. Remove a selected fragment before adding more.');return;}
 const offset=items.length;let o={id,x:w*(.46+(offset%3-1)*.12),y:h*(.40+((offset%4)-1)*.07),size:42,angle:(offset%3-1)*6};items.push(o);select(o);}
 function reset(){items.splice(0);items.push({id:'39664',x:w*.50,y:h*.26,size:77,angle:-5},{id:'436528',x:w*.53,y:h*.57,size:64,angle:5},{id:'56943',x:w*.24,y:h*.46,size:22,angle:-10});title.value=t('花のある世界','A world of flowers');select(items[2]);message.textContent=t('素材を選んで指で動かすと、構図が変わります。','Choose a fragment and drag it to change the composition.');}
 const pt=event=>{const r=canvas.getBoundingClientRect();return [(event.clientX-r.left)*w/r.width,(event.clientY-r.top)*h/r.height];};
 const hit=(x,y)=>[...items].reverse().find(o=>{const [iw,ih]=bounds(o),dx=x-o.x,dy=y-o.y,a=-o.angle*Math.PI/180,rx=dx*Math.cos(a)-dy*Math.sin(a),ry=dx*Math.sin(a)+dy*Math.cos(a);return Math.abs(rx)<iw/2+8&&Math.abs(ry)<ih/2+8;});
 canvas.addEventListener('pointerdown',ev=>{const [x,y]=pt(ev),o=hit(x,y);if(!o)return;select(o);drag={id:ev.pointerId,dx:o.x-x,dy:o.y-y};canvas.setPointerCapture?.(ev.pointerId);});
 canvas.addEventListener('pointermove',ev=>{if(!drag||ev.pointerId!==drag.id||!selected)return;const [x,y]=pt(ev);selected.x=Math.max(0,Math.min(w,x+drag.dx));selected.y=Math.max(40,Math.min(h-135,y+drag.dy));draw();});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>drag=null);
 canvas.addEventListener('keydown',ev=>{const v={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,-15],ArrowDown:[0,15]}[ev.key];if(!v||!selected)return;ev.preventDefault();selected.x+=v[0];selected.y+=v[1];draw();});
 for(const b of root.querySelectorAll('[data-collage-add]'))b.addEventListener('click',()=>add(b.dataset.collageAdd));
 const bind=(key,fn)=>root.querySelector('[data-depth-action="'+key+'"]').addEventListener('click',fn);
 bind('rotate-left',()=>{if(selected){selected.angle-=10;draw();}});bind('rotate-right',()=>{if(selected){selected.angle+=10;draw();}});bind('front',()=>{if(selected){items.splice(items.indexOf(selected),1);items.push(selected);draw();}});
 bind('delete',()=>{if(selected){items.splice(items.indexOf(selected),1);select(items.at(-1)||null);}});bind('reset',reset);range.addEventListener('input',()=>{if(selected){selected.size=Number(range.value);draw();}});title.addEventListener('input',()=>draw());
 bind('save',()=>{draw(false);canvas.toBlob(blob=>{draw(true);if(!blob){message.textContent=t('画像を保存できませんでした。','The artwork could not be saved.');return;}if(saveUrl)URL.revokeObjectURL(saveUrl);saveUrl=URL.createObjectURL(blob);const a=document.createElement('a');a.href=saveUrl;a.download='hidden-worlds-collage.png';a.click();message.textContent=t('作品のPNGを作成しました。','Your PNG artwork is ready.');},'image/png');});
 Promise.all(ids.map(load)).then(()=>{controls.hidden=false;reset();}).catch(()=>{message.textContent=t('作品素材の読み込みに失敗しました。','The art fragments could not be loaded.');});
 window.addEventListener('pagehide',()=>{if(saveUrl)URL.revokeObjectURL(saveUrl);});
 });
}


// One player, two distinct films. Switching source explicitly pauses and resets
// the old film, so they cannot overlap. Audio only begins on a deliberate tap.
for(const player of document.querySelectorAll('[data-mix-player]')){
 const v=player.querySelector('[data-mix-video]'),launch=player.querySelector('[data-mix-play]'), sound=player.querySelector('[data-mix-sound]'),chapter=player.querySelector('[data-mix-chapter]'),corner=player.querySelector('[data-mix-corner]'),progress=player.querySelector('[data-mix-progress]'),choices=[...player.querySelectorAll('[data-mix-choice]')],ja=document.documentElement.lang==='ja';
 let kind=player.dataset.mixKind||'real',ticket=0,hasPlayed=false;
 const chapters=[[0,'集中する。','FOCUS.'],[1.67,'伝統を、知る。','TRADITION.'],[3.33,'小さな森を育てる。','NURTURE.'],[6.67,'日常の、その先へ。','EXPLORE.'],[10,'自分を超える。','MOVE.'],[13.33,'仲間と、世界を広げる。','CONNECT.'],[16.67,'技を磨く。','GROW.'],[21.67,'知らない自分へ。','A NEW SIDE OF YOU.']];
 const titles={cel:[ja?'飛び込め、まだ知らない世界へ。':'Jump into the unknown.',ja?'30秒 · ロック音楽が流れます':'30 sec · rock music','WORLD JUMP / 00:30','WORLD JUMP'],real:[ja?'音と映像で世界を開く':'Open the world in sound & motion',ja?'23秒 · ロック音楽が流れます':'23 sec · rock music','WORLD MIX / 00:23','WORLD MIX']};
 const update=()=>{if(kind==='real'){const f=chapters.filter(c=>v.currentTime>=c[0]).at(-1);chapter.textContent=f[ja?1:2];}progress.style.width=(Math.min(1,(v.currentTime||0)/(Number.isFinite(v.duration)?v.duration:kind==='cel'?30:23.33))*100)+'%';};
 const soundState=()=>{sound.textContent=v.muted?(ja?'音を出す':'Unmute'):(ja?'音を消す':'Mute');sound.setAttribute('aria-pressed',String(v.muted));};
 function resetBanner(){const a=titles[kind];launch.querySelector('b').textContent=a[0];launch.querySelector('small').textContent=a[1];corner.textContent=a[2];v.setAttribute('aria-label',a[3]);}
 v.controls=false;
 for(const b of choices)b.addEventListener('click',()=>{if(b.dataset.mixChoice===kind)return;ticket++;v.pause();kind=b.dataset.mixChoice;player.dataset.mixKind=kind;player.dataset.playing='false';for(const x of choices)x.setAttribute('aria-pressed',String(x===b));v.controls=false;v.poster=b.dataset.poster;v.src=b.dataset.src;v.load();chapter.textContent=ja?'世界は、もっと面白い。':'The world is more fascinating.';launch.hidden=false;sound.hidden=true;progress.style.width='0%';resetBanner();});
 launch.addEventListener('click',async()=>{const id=++ticket;if(v.ended)v.currentTime=0;if(!hasPlayed)v.muted=false;try{await v.play();}catch{if(id===ticket){v.controls=true;launch.hidden=true;}}});
 v.addEventListener('play',()=>{hasPlayed=true;v.controls=true;launch.hidden=true;player.dataset.playing='true';sound.hidden=false;update();soundState();});
 v.addEventListener('timeupdate',update);
 v.addEventListener('volumechange',soundState);sound.addEventListener('click',()=>{v.muted=!v.muted;});
 v.addEventListener('pause',()=>{player.dataset.playing='false';});
 v.addEventListener('ended',()=>{player.dataset.playing='false';launch.hidden=false;launch.querySelector('b').textContent=ja?'もう一度見る':'Watch again';});
}

// An explicit touch-friendly play control supplements native media controls.
for(const root of document.querySelectorAll('[data-people-world]')){
 const v=root.querySelector('video'),button=root.querySelector('[data-people-play]'),ja=document.documentElement.lang==='ja';
 if(!v||!button)continue;button.hidden=false;
 const state=()=>{button.textContent=v.paused?(v.ended?(ja?'▶ もう一度見る':'▶ Replay'):(ja?'▶ 映像を再生':'▶ Play footage')):(ja?'Ⅱ 一時停止':'Ⅱ Pause');};
 button.addEventListener('click',()=>{if(v.paused){if(v.ended)v.currentTime=0;v.play().catch(()=>{});}else v.pause();});
 for(const e of ['play','pause','ended'])v.addEventListener(e,state);
}

// The variation's photo lives in the actual photograph-based exhibit above.
// Open the matching observation rather than printing a second copy.
for(const a of document.querySelectorAll('[data-lab-photo]'))a.addEventListener('click',e=>{
 const root=document.getElementById('hands-on');if(!root)return;
 const f='/assets/'+a.dataset.labPhoto;const imgs=[...root.querySelectorAll('img')].filter(x=>x.getAttribute('src')===f);
 if(!imgs.length)return;
 const target=imgs.find(x=>x.closest('[data-hwl-panel],[data-panel]'))||imgs[0];
 const hwl=target.closest('[data-hwl-panel]');if(hwl){const btn=root.querySelector('[data-hwl-pick="'+hwl.dataset.hwlPanel+'"]');btn?.click();}
 const myth=target.closest('[data-panel]');if(myth){root.querySelector('[data-myth="'+myth.dataset.panel+'"]')?.click();}
 e.preventDefault();requestAnimationFrame(()=>{target.scrollIntoView({block:'center',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});target.classList.add('photo-focus-pulse');setTimeout(()=>target.classList.remove('photo-focus-pulse'),1400);});
});

// Discover a future-self story and a starting route. Both choices change
// meaningful content. No tracking, inference about identity or network request.
for(const root of document.querySelectorAll('[data-future]')){
 const choices=[...root.querySelectorAll('[data-future-choice]')],modes=[...root.querySelectorAll('[data-future-mode]')],scenes=[...root.querySelectorAll('[data-future-scene]')];
 let future=choices[0].dataset.futureChoice,mode=modes[0].dataset.futureMode;
 const params=new URLSearchParams(location.search),from=params.get('self'),fromMode=params.get('start');
 if(choices.some(b=>b.dataset.futureChoice===from))future=from;
 if(modes.some(b=>b.dataset.futureMode===fromMode))mode=fromMode;
 const share=root.querySelector('[data-future-share]'),status=root.querySelector('[data-future-share-status]'),shareLink=root.querySelector('[data-future-share-link]'),ja=document.documentElement.lang==='ja';

 function render(){
  for(const b of choices)b.setAttribute('aria-pressed',String(b.dataset.futureChoice===future));
  for(const b of modes)b.setAttribute('aria-pressed',String(b.dataset.futureMode===mode));
  for(const scene of scenes){
   scene.hidden=scene.dataset.futureScene!==future;
   for(const r of scene.querySelectorAll('[data-future-route]'))r.hidden=r.dataset.futureRoute!==mode&&r.dataset.futureRoute!=='surprise';
  }
 }
 for(const b of choices)b.addEventListener('click',()=>{future=b.dataset.futureChoice;render();});
 for(const b of modes)b.addEventListener('click',()=>{mode=b.dataset.futureMode;render();});
 share?.addEventListener('click',async()=>{
  const u=new URL(location.pathname,location.origin);u.searchParams.set('self',future);u.searchParams.set('start',mode);u.hash='future';
  const scene=scenes.find(s=>s.dataset.futureScene===future),label=scene.querySelector('h3').textContent;
  try{
   if(navigator.share){await navigator.share({title:'HIDDEN WORLDS',text:label,url:u.href});return;}
   if(navigator.clipboard){await navigator.clipboard.writeText(u.href);status.textContent=ja?'共有リンクをコピーしました。':'Link copied.';return;}
  }catch(e){if(e.name==='AbortError')return;}
  shareLink.value=u.href;shareLink.hidden=false;shareLink.select();status.textContent=ja?'リンクをコピーして共有できます。':'Copy this link to share.';
 });
 render();

}

// A human-readable, crawlable learning index doubles as a quick guide finder.
for(const root of document.querySelectorAll('[data-learning-index]')){
 const input=root.querySelector('[data-learning-find]'),result=root.querySelector('[data-learning-result]'),groups=[...root.querySelectorAll('.learning-group')],ja=document.documentElement.lang==='ja';
 const normalize=s=>s.normalize('NFKC').toLocaleLowerCase();
 input.addEventListener('input',()=>{
  const q=normalize(input.value.trim()),terms=q.split(/\s+/).filter(Boolean);let count=0;
  for(const g of groups){let any=false;for(const item of g.querySelectorAll('[data-learning-item]')){
    const show=terms.every(term=>normalize(item.textContent).includes(term));item.hidden=!show;any||=show;if(show)count++;
  }g.hidden=!any;}
  result.textContent=(ja?count+'の趣味が見つかりました。':count+' hobbies found.');
 });
}
// Export a shareable result card entirely on device. No upload or personal data.
// The actual recommendation is derived from the existing future/mode choices.
for(const root of document.querySelectorAll('[data-future]')){
 const scenes=[...root.querySelectorAll('[data-future-scene]')],ja=document.documentElement.lang==='ja';
 const trigger=root.querySelector('[data-future-card]'),panel=root.querySelector('[data-future-card-panel]'),preview=root.querySelector('[data-future-card-preview]'),save=root.querySelector('[data-future-card-save]'),share=root.querySelector('[data-future-card-send]'),close=root.querySelector('[data-future-card-close]'),notice=root.querySelector('[data-future-card-status]');
 if(!trigger||!panel||!preview||!save||!share)continue;
 let rendered=null,objectUrl='',serial=0;
 const value=sel=>root.querySelector(sel+'[aria-pressed="true"]');
 const waitImage=im=>{if(im.complete&&im.naturalWidth)return Promise.resolve();return new Promise((resolve,reject)=>{im.addEventListener('load',resolve,{once:true});im.addEventListener('error',reject,{once:true});im.loading='eager';if(im.complete&&im.naturalWidth)resolve();});};
 const font=(ctx,size,weight=800)=>{ctx.font=weight+' '+size+'px system-ui, "Noto Sans CJK JP", sans-serif';};
 const line=(ctx,text,x,y,max,px,min=30)=>{let z=px;font(ctx,z);while(ctx.measureText(text).width>max&&z>min)font(ctx,--z);ctx.fillText(text,x,y);};
 const wrap=(ctx,text,x,y,max,px,space,maxLines=3)=>{font(ctx,px);let parts=ja?Array.from(text):text.split(/\s+/),lines=[],cur='';for(const p of parts){let cand=cur+(ja||!cur?'':' ')+p;if(cur&&ctx.measureText(cand).width>max){lines.push(cur);cur=p}else cur=cand;}if(cur)lines.push(cur);lines.slice(0,maxLines).forEach((str,i)=>ctx.fillText(str,x,y+i*space));return Math.min(lines.length,maxLines);};
 const accents={body:'#fb7c52',adventure:'#ffe04d',create:'#8ce1e8',home:'#a3e071',culture:'#f6a3ca',science:'#93b9ff'};
 const reset=()=>{serial++;panel.hidden=true;rendered=null;if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl='';}notice.textContent='';};
 for(const b of root.querySelectorAll('[data-future-choice],[data-future-mode]'))b.addEventListener('click',reset);
 close.addEventListener('click',reset);
 trigger.addEventListener('click',async()=>{
  const turn=++serial,chosen=value('[data-future-choice]'),m=value('[data-future-mode]');
  if(!chosen||!m)return;
  trigger.disabled=true;notice.textContent=ja?'カードを作成しています。':'Creating your card…';
  try{
   const scene=scenes.find(s=>s.dataset.futureScene===chosen.dataset.futureChoice),route=scene.querySelector('[data-future-route="'+m.dataset.futureMode+'"]'),surprise=scene.querySelector('[data-future-route="surprise"]');
   const im=new Image(),secondImage=new Image();im.src=route.dataset.futureCardPhoto;secondImage.src=surprise.dataset.futureCardPhoto;
   await Promise.all([waitImage(im),waitImage(secondImage)]);if(turn!==serial)return;
   const c=document.createElement('canvas');c.width=1080;c.height=1350;const ctx=c.getContext('2d');
   const accent=accents[chosen.dataset.futureChoice]||'#ffe04d',ink='#101d31',white='#fffdf4';
   ctx.fillStyle=ink;ctx.fillRect(0,0,1080,1350);
   // Full-scale editorial photograph; no fake rendering or photographic character overlay.
   const pictureH=850,scale=Math.max(1080/im.naturalWidth,pictureH/im.naturalHeight),iw=im.naturalWidth*scale,ih=im.naturalHeight*scale;
   ctx.save();ctx.beginPath();ctx.rect(0,0,1080,pictureH);ctx.clip();ctx.drawImage(im,(1080-iw)/2,(pictureH-ih)/2,iw,ih);ctx.restore();
   const g=ctx.createLinearGradient(0,0,0,pictureH);g.addColorStop(0,'rgba(9,18,34,.70)');g.addColorStop(.27,'rgba(9,18,34,0)');g.addColorStop(.55,'rgba(9,18,34,.08)');g.addColorStop(1,ink);
   ctx.fillStyle=g;ctx.fillRect(0,0,1080,pictureH);
   ctx.fillStyle=accent;ctx.fillRect(55,60,62,10);ctx.fillStyle=white;font(ctx,30,850);ctx.fillText('HIDDEN WORLDS',55,117);
   ctx.fillStyle=accent;font(ctx,24,850);ctx.fillText('MY NEXT WORLD  /  '+chosen.querySelector('span').textContent,55,190);
   const label=chosen.textContent.replace(/^\s*\d+\s*/,'').trim();ctx.fillStyle=white;
   wrap(ctx,label,55,706,970,77,90,2);
   ctx.fillStyle=accent;ctx.fillRect(0,870,1080,8);
   const primary=route.querySelector('h4').textContent,second=surprise.querySelector('h4').textContent;
   ctx.fillStyle=white;font(ctx,25,650);ctx.fillText(ja?'次に飛び込む世界':'MY NEXT CHALLENGE',55,930);
   ctx.fillStyle=accent;line(ctx,primary,55,1015,970,62,35);
   ctx.fillStyle=white;font(ctx,25,650);ctx.fillText(ja?'意外なもうひとつの世界':'AN UNEXPECTED CONNECTION',55,1075);
   ctx.fillStyle=white;line(ctx,second,55,1139,650,45,27);
   const rx=735,ry=1040,rw=290,rh=150,rs=Math.max(rw/secondImage.naturalWidth,rh/secondImage.naturalHeight);
   ctx.save();ctx.beginPath();ctx.rect(rx,ry,rw,rh);ctx.clip();ctx.drawImage(secondImage,rx+(rw-secondImage.naturalWidth*rs)/2,ry+(rh-secondImage.naturalHeight*rs)/2,secondImage.naturalWidth*rs,secondImage.naturalHeight*rs);ctx.restore();
   ctx.strokeStyle=accent;ctx.lineWidth=5;ctx.strokeRect(rx,ry,rw,rh);
   const credits=[route,surprise].filter(e=>e.dataset.futureCardCredit).map(e=>({label:e.dataset.futureCardCredit,source:e.dataset.futureCardSource,license:e.dataset.futureCardLicense}));
   ctx.fillStyle=white;credits.forEach((c,i)=>{font(ctx,17,550);ctx.fillText(c.label,55,1180+i*22);});
   ctx.fillStyle=accent;ctx.beginPath();ctx.moveTo(0,1220);ctx.lineTo(1080,1190);ctx.lineTo(1080,1350);ctx.lineTo(0,1350);ctx.closePath();ctx.fill();
   ctx.fillStyle=ink;line(ctx,ja?'あなたの次の世界は？':'WHAT IS YOUR NEXT WORLD?',55,1281,970,42,25);font(ctx,26,700);ctx.fillText('hidden-worlds-91b.pages.dev',55,1322);
   const blob=await new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(new Error('No image')),'image/png'));if(turn!==serial)return;
   if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=URL.createObjectURL(blob);
   const u=new URL(location.pathname,location.origin);u.searchParams.set('self',chosen.dataset.futureChoice);u.searchParams.set('start',m.dataset.futureMode);u.hash='future';
   const name='hidden-worlds-'+chosen.dataset.futureChoice+'-'+m.dataset.futureMode+'.png';
   rendered={blob,href:u.href,title:label,primary,name,credits};
   preview.src=objectUrl;preview.alt=ja?label+'：'+primary+'の結果カード':label+': '+primary+' result card';save.href=objectUrl;save.download=name;panel.hidden=false;
   notice.textContent=ja?'カードができました。保存または共有できます。':'Your result card is ready to save or share.';
  }catch(e){if(turn===serial)notice.textContent=ja?'画像を読み込めませんでした。時間をおいて、もう一度お試しください。':'The image could not be prepared. Please try again.';}
  finally{trigger.disabled=false;}
 });
 share.addEventListener('click',async()=>{
  if(!rendered)return;const r=rendered;
  const text=(ja?'次の趣味は '+r.primary+'。あなたならどんな世界へ？':'My next hobby is '+r.primary+'. What world would you explore?')+(r.credits.length?'\n'+r.credits.map(c=>c.label+' '+c.source+' '+c.license).join('\n'):'');
  try{const file=new File([r.blob],r.name,{type:'image/png'});if(navigator.share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'HIDDEN WORLDS',text,url:r.href});return;}
   if(navigator.share){await navigator.share({title:'HIDDEN WORLDS',text,url:r.href});return;}
   if(navigator.clipboard){await navigator.clipboard.writeText(text+' '+r.href);notice.textContent=ja?'投稿文とリンクをコピーしました。画像は保存ボタンから。':'Caption and link copied. Save the image separately.';return;}
  }catch(e){if(e.name==='AbortError')return;}
  const link=root.querySelector('[data-future-share-link]');link.hidden=false;link.value=r.href;link.select();notice.textContent=ja?'このリンクをコピーして共有できます。':'Copy this link to share.';
 });
}

// Share the entire free checklist without a personal selection or account.
for(const b of document.querySelectorAll('[data-lc-reference-copy]')){
 const box=b.closest('.lc-reference'),note=box.querySelector('[data-lc-reference-status]'),input=box.querySelector('[data-lc-reference-input]'),ja=document.documentElement.lang==='ja';
 b.addEventListener('click',async()=>{const u=b.dataset.referenceUrl;try{if(navigator.clipboard){await navigator.clipboard.writeText(u);note.textContent=ja?'紹介リンクをコピーしました。':'Reference link copied.';return;}}catch(e){}
 input.value=u;input.hidden=false;input.select();note.textContent=ja?'表示されたURLをコピーできます。':'Copy the displayed URL.';});
}

// One background per visit: preserve the immersive composition, no noisy slides or fake links.
// The first visit uses the approved ocean scene. Later returns show another approved world.
for(const stage of document.querySelectorAll('[data-pop-background]')){
 const ids=stage.dataset.popBackground.split(',').filter(x=>/^[a-z][a-z0-9-]*$/.test(x));if(ids.length<2)continue;
 let index=0;
 try{const n=Number(sessionStorage.getItem('hw-background-visit')||0);index=Number.isSafeInteger(n)&&n>=0?n%ids.length:0;sessionStorage.setItem('hw-background-visit',String(index+1));}catch(e){}
 if(!index)continue;
 const i=stage.querySelector('img'),id=ids[index];if(!i)continue;
 const source=stage.querySelector('source[media]'),mobile=source&&matchMedia(source.media).matches;
 const fullSet=[960,1600,2200].map(w=>'/assets/pop-backdrop-'+id+'-'+w+'.webp '+w+'w').join(', '),fullSrc='/assets/pop-backdrop-'+id+'-1600.webp',mobileSrc='/assets/pop-backdrop-'+id+'-mobile.webp';
 const pre=new Image();if(mobile){pre.src=mobileSrc;}else{pre.srcset=fullSet;pre.sizes=i.sizes;pre.src=fullSrc;}
 pre.decode().then(()=>{if(!i.isConnected)return;if(source)source.srcset=mobileSrc;i.srcset=fullSet;i.src=fullSrc;}).catch(()=>{});
}
