const asset=f=>'/assets/'+f;
function init(root){
 const get=n=>root.querySelector('[data-wj-'+n+']'),choices=[...root.querySelectorAll('[data-wj-world]')],worlds=JSON.parse(get('config').textContent),video=get('video'),audio=get('audio'),play=get('play'),stage=get('stage'),status=get('status'),ja=root.lang==='ja',t=(a,b)=>ja?a:b;
 let world=null,branch=null,phase='idle',clip=null,sound=true,epoch=0,paused=false,loaded=false,chosenStart=0,request=0;
 // No audio or video is fetched before a user chooses a world.
 video.muted=true;audio.volume=.84;
 const path=c=>(ja?'/':'/en/')+'hobbies/'+c.slug+'/';
 const clear=()=>{cancelAnimationFrame(request);request=0;video.pause();audio.pause();};
 function updateSound(){get('sound').textContent=sound?t('♫ 音あり','♫ Sound on'):t('音なし','Sound off');get('sound').setAttribute('aria-pressed',String(sound));audio.muted=!sound;}
 function syncIntroMusic(){if(!sound||paused||!loaded||video.paused)return;audio.muted=false;const target=chosenStart+Math.max(0,video.currentTime-clip.start);if(Math.abs(audio.currentTime-target)>.3){try{audio.currentTime=target;}catch{}}audio.play().catch(()=>{});}
 function title(s){get('title').textContent=s;}
 function showChoice(){
  ++epoch;clear();phase='choice';get('choice').hidden=false;get('pause').hidden=true;get('skip').hidden=true;get('phase').textContent='02 / 02';status.textContent=t('あなたが選んだ先へ、映像が変わります。','The next film depends on your choice.');
  get('progress').style.width='32%';title(t('次の世界へ。','Choose what comes next.'));
  get('options').replaceChildren();
  for(const c of world.choices){
   const b=document.createElement('button'),im=document.createElement('img'),txt=document.createElement('span'),arrow=document.createElement('b');
   b.type='button';im.src=asset(c.movie.poster);im.alt='';im.width=1280;im.height=720;txt.textContent=c.label;arrow.textContent=' ↗';txt.append(arrow);b.append(im,txt);
   b.addEventListener('click',()=>startBranch(c));get('options').append(b);
  }
 }
 function result(){
  ++epoch;clear();phase='result';get('choice').hidden=true;get('result').hidden=false;get('pause').hidden=true;get('skip').hidden=true;get('progress').style.width='100%';title(branch.moment);status.textContent=t('ここからは、あなた自身の挑戦。','Now make the experience yours.');
  get('result-title').textContent=branch.headline;get('result-story').textContent=branch.story;get('try').textContent=branch.action+' ↗';get('try').href=path(branch)+'#'+branch.anchor;get('gear').href=path(branch)+'#gear';
 }
 function tick(){
  if(phase!=='intro'&&phase!=='branch')return;
  if(!loaded||paused){request=requestAnimationFrame(tick);return;}
  const p=Math.max(0,Math.min(1,(video.currentTime-clip.start)/clip.duration));
  get('progress').style.width=(phase==='intro'?p*32:32+p*68)+'%';
  if(p>=.999||video.ended){phase==='intro'?showChoice():result();return;}
  request=requestAnimationFrame(tick);
 }
 function startClip(c,part){
  const token=++epoch;clear();phase=part;clip=c;loaded=false;paused=false;
  get('choice').hidden=true;get('result').hidden=true;get('pause').hidden=false;get('pause').textContent=t('一時停止','Pause');get('skip').hidden=false;get('phase').textContent=part==='intro'?'01 / 02':'02 / 02';
  get('tag').textContent=world.tag;title(part==='intro'?world.opening:branch.moment);
  status.textContent=t('映像を読み込んでいます…','Loading your film…');
  stage.dataset.reveal='false';video.poster=asset(c.poster);video.src=asset(c.file);
  // Seek only after the metadata is ready. Safari permits muted inline video.
  video.onloadedmetadata=()=>{if(token!==epoch)return;if(c.start>0){try{video.currentTime=Math.min(c.start,Math.max(0,video.duration-.1));}catch{}}else loaded=true;};
  video.onseeked=()=>{if(token!==epoch||loaded)return;loaded=true;status.textContent=part==='intro'?t('映像の先で、自分の進む道を選びます。','Choose your own route after this opening.'):t('あなたが選んだ世界。','This is the world you chose.');stage.dataset.reveal='true';if(!paused)video.play().then(syncIntroMusic).catch(()=>{});};
  video.onplaying=()=>{if(token!==epoch)return;if(!loaded&&Math.abs(video.currentTime-c.start)<.12)loaded=true;if(loaded){stage.dataset.reveal='true';status.textContent=part==='intro'?t('次の場面を選んで進もう。','Choose the next scene.'):t('あなたが選んだ世界。','This is the world you chose.');syncIntroMusic();}};
  video.onwaiting=()=>{if(token===epoch)audio.pause();};
  video.onerror=()=>{if(token!==epoch)return;status.textContent=t('映像を読み込めませんでした。次へ進めます。','Film could not load. You can still continue.');audio.pause();};
  video.onended=()=>{if(token===epoch)part==='intro'?showChoice():result();};
  // Both initial play calls originate from a direct user action.
  audio.muted=true;
  if(part==='intro'){audio.src=asset(world.audio);chosenStart=0;}else chosenStart=3.6;
  try{audio.currentTime=chosenStart;}catch{}
  if(sound)audio.play().then(()=>{if(token!==epoch||!loaded||video.paused)audio.pause();else syncIntroMusic();}).catch(()=>{status.textContent=t('音声は再生できませんでした。映像だけでも進めます。','Sound could not play. You can continue without it.');});
  video.play().catch(()=>{if(token===epoch){status.textContent=t('映像を再生できません。先へ進むか再選択してください。','Playback could not start. Continue or choose again.');audio.pause();}});
  request=requestAnimationFrame(tick);
 }
 function startWorld(id){
  world=worlds.find(x=>x.id===id);if(!world)return;for(const v of document.querySelectorAll('video'))if(v!==video&&!v.paused)v.pause();branch=null;play.hidden=false;play.dataset.world=world.id;choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.wjWorld===id)));
  get('progress').style.width='0%';startClip(world.intro,'intro');
  stage.scrollIntoView({block:'nearest',behavior:'auto'});
 }
 function startBranch(c){
  branch=c;get('progress').style.width='32%';startClip(c.movie,'branch');stage.scrollIntoView({block:'nearest',behavior:'auto'});
 }
 function reset(){
  ++epoch;clear();phase='idle';loaded=false;play.hidden=true;world=null;branch=null;video.removeAttribute('src');video.load();audio.removeAttribute('src');audio.load();choices.forEach(b=>b.setAttribute('aria-pressed','false'));get('choice').hidden=true;get('result').hidden=true;
 }
 choices.forEach(b=>b.addEventListener('click',()=>startWorld(b.dataset.wjWorld)));
 get('sound').addEventListener('click',()=>{sound=!sound;updateSound();if(!sound)audio.pause();else if(phase==='intro'||phase==='branch'){if(!paused){try{audio.currentTime=(phase==='intro'?0:3.6)+Math.max(0,video.currentTime-clip.start);}catch{};audio.play().catch(()=>{});}}});
 get('pause').addEventListener('click',()=>{if(phase!=='intro'&&phase!=='branch')return;paused=!paused;get('pause').textContent=paused?t('再生','Play'):t('一時停止','Pause');if(paused){video.pause();audio.pause();}else{video.play().catch(()=>{});if(sound)syncIntroMusic();}});
 get('skip').addEventListener('click',()=>{if(phase==='intro')showChoice();if(phase==='branch')result();});
 get('stop').addEventListener('click',()=>{reset();root.scrollIntoView({block:'start',behavior:'auto'});});
 get('replay').addEventListener('click',()=>{reset();root.scrollIntoView({block:'start',behavior:'auto'});});
 // Do not run competing sound with the existing opening film, or keep playing
 // while the person has changed tabs.
 document.addEventListener('play',e=>{if(e.target!==video&&e.target!==audio&&e.target instanceof HTMLVideoElement&&phase!=='idle'){reset();}},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&(phase==='intro'||phase==='branch')){paused=true;video.pause();audio.pause();get('pause').textContent=t('再生','Play');}});
 updateSound();
}
document.querySelectorAll('[data-world-jump]').forEach(init);
