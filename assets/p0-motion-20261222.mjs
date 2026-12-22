// The tracking coordinates below were manually read in the actual source
// frames at the stated timestamps, not simulated from driving inputs.
const track=[
 [.45,333,151,258,136],[.65,291,114,223,105],[.85,252,85,194,80],[1.05,219,59,165,58],[1.25,184,39,134,38],[1.45,150,31,102,30],[1.65,115,20,65,20],[1.85,75,10,29,16]
];
const S='http://www.w3.org/2000/svg';
const el=(name,attrs)=>{const x=document.createElementNS(S,name);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);return x;};
for(const root of document.querySelectorAll('[data-p0-motion]')){
 if(root.dataset.p0Motion==='hand-balancing'){
  const choices=[...root.querySelectorAll('[data-p0-choice]')],views=[...root.querySelectorAll('[data-p0-view]')];
  choices.forEach(b=>b.addEventListener('click',()=>{
   views.forEach(v=>{v.querySelector('video').pause();v.hidden=v.dataset.p0View!==b.dataset.p0Choice;});
   choices.forEach(c=>c.setAttribute('aria-pressed',String(c===b)));
  }));
 }
 if(root.dataset.p0Motion==='indoor-rc-drift'){
  const v=root.querySelector('video'),screen=root.querySelector('.motion-screen'),toggle=root.querySelector('[data-p0-overlay]'),legend=root.querySelector('[data-p0-legend]');
  if(!v||!screen||!toggle)continue;
  // Standard public embed published by the original owner. It is not
  // copied, edited or locally stored. No third-party request until tapped.
  const official=root.querySelector('[data-p0-official-play]'),frame=root.querySelector('[data-p0-official-frame]');
  if(official&&frame)official.addEventListener('click',()=>{
   if(frame.querySelector('iframe'))return;
   v.pause();const el=document.createElement('iframe');el.src='https://www.youtube-nocookie.com/embed/fVI27V3DSf8?rel=0';el.title='DRIFT DANCE — YOKOMO';el.allowFullscreen=true;el.allow='encrypted-media; picture-in-picture; fullscreen';el.referrerPolicy='strict-origin-when-cross-origin';frame.append(el);frame.hidden=false;official.hidden=true;
  });
  const svg=el('svg',{viewBox:'0 0 420 236',class:'p0-track','aria-hidden':'true',preserveAspectRatio:'xMidYMid meet'});svg.hidden=true;
  const defs=el('defs',{}),arrow=el('marker',{id:'p0-nose-arrow',markerWidth:'6',markerHeight:'6',refX:'4.5',refY:'3',orient:'auto'});
  arrow.append(el('path',{d:'M0 0 L6 3 L0 6 Z',fill:'#ffd26a'}));defs.append(arrow);svg.append(defs);
  const outline=el('path',{fill:'none',stroke:'#132c36','stroke-width':'5','stroke-linecap':'round','stroke-linejoin':'round'});
  const path=el('path',{fill:'none',stroke:'#6ee6f5','stroke-width':'2.4','stroke-linecap':'round','stroke-linejoin':'round'});
  const body=el('line',{stroke:'#ffd26a','stroke-width':'3','stroke-linecap':'round','marker-end':'url(#p0-nose-arrow)'});
  const point=el('circle',{r:'4',fill:'#f8f4df',stroke:'#1c3542','stroke-width':'1.8'});
  svg.append(outline,path,body,point);screen.append(svg);
  let on=false,raf=0;
  const update=()=>{
   const t=v.currentTime,valid=t>=track[0][0]&&t<=track.at(-1)[0];
   svg.style.display=on&&valid?'block':'none';if(!on||!valid)return;
   let i=Math.max(0,track.findIndex(p=>p[0]>=t)-1);
   const a=track[i],b=track[Math.min(i+1,track.length-1)],f=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0]||1)));
   const [x,y,nx,ny]=a.slice(1).map((q,k)=>q+(b[k+1]-q)*f);
   const coords=track.slice(0,i+1).map(p=>[p[1],p[2]]).concat([[x,y]]);
   const d='M'+coords.map(p=>p.map(n=>n.toFixed(2)).join(' ')).join(' L');outline.setAttribute('d',d);path.setAttribute('d',d);
   for(const [k,z] of Object.entries({x1:x,y1:y,x2:nx,y2:ny}))body.setAttribute(k,z);
   point.setAttribute('cx',x);point.setAttribute('cy',y);
  };
  const tick=()=>{raf=0;update();if(on&&!v.paused&&!v.ended)raf=requestAnimationFrame(tick);};
  const start=()=>{if(!raf)raf=requestAnimationFrame(tick);};
  toggle.addEventListener('click',()=>{on=!on;toggle.setAttribute('aria-pressed',String(on));svg.hidden=!on;legend.hidden=!on;update();if(on)start();});
  v.addEventListener('play',start);v.addEventListener('seeked',update);v.addEventListener('timeupdate',update);v.addEventListener('pause',update);
 }
}
