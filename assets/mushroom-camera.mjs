// A source-pixel composition studio. No synthetic depth, lighting or optical magnification.
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const by=(root,sel)=>root.querySelector(sel);
function fitBox(w,h,ratio){
 if(w/h>ratio)return {w:h*ratio,h};
 return {w,h:w/ratio};
}
export function cropRect(width,height,ratio,zoom,cx,cy){
 const base=fitBox(width,height,ratio);
 const w=base.w/zoom,h=base.h/zoom;
 const x=clamp(cx*width-w/2,0,width-w),y=clamp(cy*height-h/2,0,height-h);
 return {x,y,w,h,cx:(x+w/2)/width,cy:(y+h/2)/height};
}
function drawCrop(ctx,image,r,w,h){
 ctx.clearRect(0,0,w,h);
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 ctx.drawImage(image,r.x,r.y,r.w,r.h,0,0,w,h);
}
function makeCanvas(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c;
}
function setSize(c,w,h){if(c.width!==w)c.width=w;if(c.height!==h)c.height=h}
// Touch clicks can be suppressed by mobile browsers immediately after a pinch/pan.
// A stationary touch-up activates exactly once; keyboard and mouse still use click.
const recentTouch=new WeakMap();
function activate(button,fn){
 const owner=()=>button.closest('[data-mushroom-camera]');let down=null,lastTouch=-1e9;
 button.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')down=[e.pointerId,e.clientX,e.clientY]});
 button.addEventListener('pointercancel',()=>{down=null});
 button.addEventListener('pointerup',e=>{
  if(e.pointerType!=='touch'||!down||down[0]!==e.pointerId)return;
  const stable=Math.hypot(e.clientX-down[1],e.clientY-down[2])<12;down=null;
  if(stable&&!button.disabled){lastTouch=performance.now();const root=owner();if(root)recentTouch.set(root,{time:lastTouch,x:e.clientX,y:e.clientY});fn(e);}
 });
 button.addEventListener('click',e=>{
  const root=owner(),last=root&&recentTouch.get(root);
  const touchLike=e.detail!==0&&(e.pointerType==='touch'||!e.pointerType||e.sourceCapabilities?.firesTouchEvents);
  if(touchLike&&(performance.now()-lastTouch<650||(last&&performance.now()-last.time<650&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<18)))return;
  if(!button.disabled)fn(e);
 });
}
function edgeMask(scratch,source,sensitivity){
 // Luminance Sobel operator on actual crop pixels. Strong edges often coincide with fine focus,
 // but contrast/textural differences mean this is not an optical focus measurement.
 const w=scratch.width,h=scratch.height,sc=scratch.getContext('2d',{willReadFrequently:true});
 sc.drawImage(source,0,0,w,h);
 const data=sc.getImageData(0,0,w,h),rgba=data.data,g=new Float32Array(w*h);
 for(let i=0;i<g.length;i++)g[i]=.2126*rgba[4*i]+.7152*rgba[4*i+1]+.0722*rgba[4*i+2];
 const out=sc.createImageData(w,h),p=out.data,threshold=180-1.4*sensitivity;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
  const k=y*w+x;
  const gx=-g[k-w-1]+g[k-w+1]-2*g[k-1]+2*g[k+1]-g[k+w-1]+g[k+w+1];
  const gy=-g[k-w-1]-2*g[k-w]-g[k-w+1]+g[k+w-1]+2*g[k+w]+g[k+w+1];
  const mag=Math.hypot(gx,gy);
  if(mag>threshold){
   const a=clamp((mag-threshold)*2+60,60,190);
   p[4*k]=255;p[4*k+1]=120;p[4*k+2]=26;p[4*k+3]=a;
  }
 }
 sc.putImageData(out,0,0);
}
async function mount(root){
 const ja=root.lang==='ja',t=(j,e)=>ja?j:e,j=v=>v[ja?0:1],plates=JSON.parse(root.dataset.plates);
 const canvas=by(root,'[data-mc-view]'),view=canvas.getContext('2d');
 const frame=by(root,'[data-mc-map]'),map=frame.getContext('2d');
 const scr=makeCanvas(480,320),scenes=[...root.querySelectorAll('[data-mc-scene]')],ratios=[...root.querySelectorAll('[data-mc-ratio]')];
 const zoomControl=by(root,'[data-mc-zoom]'),peaking=by(root,'[data-mc-peaking]'),sense=by(root,'[data-mc-sensitivity]');
 const capture=by(root,'[data-mc-capture]'),metrics=by(root,'[data-mc-metrics]'),shotsEl=by(root,'[data-mc-shots]'),status=by(root,'[data-mc-status]');
 let index=0,ratio=1.5,zoom=1.5,cx=.5,cy=.5,image=null,showEdges=false,serial=0,pending=0,shots=[],current=null,loading=false;
 const loaded=new Map(),loadingPromises=new Map();
 async function load(i){
  if(loaded.has(i))return loaded.get(i);
  if(loadingPromises.has(i))return loadingPromises.get(i);
  const im=new Image();im.decoding='async';im.src='/assets/'+plates[i].file;
  const p=im.decode().then(()=>{loaded.set(i,im);loadingPromises.delete(i);return im;},err=>{loadingPromises.delete(i);throw err});
  loadingPromises.set(i,p);return p;
 }
 function updateUI(){
  scenes.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
  ratios.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.mcRatio===ratio)));
  zoomControl.value=zoom.toFixed(1);by(root,'[data-mc-zoom-value]').textContent=zoom.toFixed(1)+'×';
  peaking.setAttribute('aria-pressed',String(showEdges));
  by(root,'[data-mc-sensitivity-wrap]').hidden=!showEdges;
  capture.disabled=!image||loading||shots.length>=3;
  root.dataset.mcScene=String(index);
 }
 function schedule(){if(!pending)pending=requestAnimationFrame(()=>{pending=0;paint()})}
 function paint(){
  if(!image||loading)return;
  const W=image.naturalWidth,H=image.naturalHeight,r=cropRect(W,H,ratio,zoom,cx,cy);cx=r.cx;cy=r.cy;current=r;
  // source coordinates remain fixed when the enlarged preview is resized.
  const holder=canvas.parentElement;holder.style.aspectRatio=String(ratio);holder.style.maxWidth=ratio===1?'760px':ratio<1?'560px':'';
  setSize(canvas,960,Math.round(960/ratio));drawCrop(view,image,r,canvas.width,canvas.height);
  if(showEdges){
   setSize(scr,480,Math.round(480/ratio));edgeMask(scr,canvas,+sense.value);
   view.imageSmoothingEnabled=false;view.drawImage(scr,0,0,canvas.width,canvas.height);view.imageSmoothingEnabled=true;
  }
  setSize(frame,460,Math.round(460*H/W));const f=460/W;
  map.drawImage(image,0,0,frame.width,frame.height);
  const X=r.x*f,Y=r.y*f,CW=r.w*f,CH=r.h*f;
  map.save();map.fillStyle='#020907a0';map.beginPath();map.rect(0,0,frame.width,frame.height);map.rect(X,Y,CW,CH);map.fill('evenodd');
  map.strokeStyle='#f9d389';map.lineWidth=2;map.strokeRect(X,Y,CW,CH);map.strokeStyle='#fff8';map.lineWidth=1;map.beginPath();
  for(let n=1;n<3;n++){map.moveTo(X+CW*n/3,Y);map.lineTo(X+CW*n/3,Y+CH);map.moveTo(X,Y+CH*n/3);map.lineTo(X+CW,Y+CH*n/3);}
  map.stroke();map.restore();
  metrics.textContent=t('切り出した画像','Crop')+' '+Math.round(r.w)+' × '+Math.round(r.h)+' px  ·  '+t('収録画像内のデジタル構図','Digital framing of the source')+(showEdges?'  ·  '+t('輪郭表示中','Edges highlighted'):'');
  root.dataset.crop=[Math.round(r.x),Math.round(r.y),Math.round(r.w),Math.round(r.h)].join(',');
  root.dataset.mcReady='true';updateUI();
 }
 async function choose(i,restored){
  const ticket=++serial;loading=true;root.dataset.mcReady='false';index=i;
  by(root,'[data-mc-name]').textContent=j(plates[i].name);by(root,'[data-mc-resolution]').textContent=plates[i].width+' × '+plates[i].height+' px';
  by(root,'[data-mc-caption]').textContent=j(plates[i].caption);by(root,'[data-mc-hint]').textContent=j(plates[i].hint);
  metrics.textContent=t('写真を読み込んでいます…','Loading the photograph…');updateUI();
  try{
   const next=await load(i);
   if(ticket!==serial)return;
   image=next;loading=false;
   [cx,cy]=restored?[restored.cx,restored.cy]:plates[i].anchor;
   ratio=restored?.ratio||1.5;zoom=restored?.zoom||1.5;
   showEdges=false;paint();
  }catch(err){
   if(ticket!==serial)return;
   loading=false;image=null;metrics.textContent=t('写真を読み込めませんでした。写真をもう一度選んでください。','Photograph unavailable. Choose it again to retry.');updateUI();console.error(err);
  }
 }
 scenes.forEach(b=>activate(b,()=>choose(+b.dataset.mcScene)));
 ratios.forEach(b=>activate(b,()=>{ratio=+b.dataset.mcRatio;schedule()}));
 zoomControl.addEventListener('input',()=>{zoom=+zoomControl.value;schedule()});
 activate(peaking,()=>{showEdges=!showEdges;updateUI();schedule()});
 sense.addEventListener('input',schedule);
 activate(by(root,'[data-mc-reset]'),()=>{[cx,cy]=plates[index].anchor;zoom=1.5;ratio=1.5;showEdges=false;paint()});
 function mapPoint(e){
  const b=frame.getBoundingClientRect();cx=clamp((e.clientX-b.left)/b.width,0,1);cy=clamp((e.clientY-b.top)/b.height,0,1);schedule();
 }
 frame.addEventListener('pointerdown',e=>{if(!image||loading)return;frame.setPointerCapture(e.pointerId);mapPoint(e)});
 frame.addEventListener('pointermove',e=>{if(frame.hasPointerCapture(e.pointerId)&&!loading)mapPoint(e)});
 const fingers=new Map();let pinching=null;
 function onDown(e){
  if(!image||loading)return;
  canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY]);
  if(fingers.size===2){
   const points=[...fingers.values()];pinching={dist:Math.max(1,Math.hypot(points[0][0]-points[1][0],points[0][1]-points[1][1])),start:zoom};
  }
 }
 function onMove(e){
  if(!fingers.has(e.pointerId)||!image||loading||!current)return;
  const prev=fingers.get(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY]);
  if(fingers.size===2&&pinching){
   const p=[...fingers.values()];zoom=clamp(pinching.start*Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])/pinching.dist,1,5);
  }else if(fingers.size===1){
   const b=canvas.getBoundingClientRect(),fit=fitBox(b.width,b.height,ratio);
   // Drag the displayed photograph like a physical viewfinder, not a slider result.
   cx-=((e.clientX-prev[0])/fit.w)*current.w/image.naturalWidth;
   cy-=((e.clientY-prev[1])/fit.h)*current.h/image.naturalHeight;
   cx=clamp(cx,0,1);cy=clamp(cy,0,1);
  }
  schedule();
 }
 function onEnd(e){fingers.delete(e.pointerId);if(fingers.size<2)pinching=null;}
 canvas.addEventListener('pointerdown',onDown);canvas.addEventListener('pointermove',onMove);
 canvas.addEventListener('pointerup',onEnd);canvas.addEventListener('pointercancel',onEnd);canvas.addEventListener('lostpointercapture',onEnd);
 for(const c of [canvas,frame])c.addEventListener('keydown',e=>{
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(!d||!current)return;e.preventDefault();cx=clamp(cx+d[0]*current.w/image.naturalWidth*.07,0,1);cy=clamp(cy+d[1]*current.h/image.naturalHeight*.07,0,1);schedule();
 });
 function renderShots(){
  shotsEl.replaceChildren();
  for(let k=0;k<3;k++){
   const s=shots[k];
   if(!s){const item=document.createElement('div');item.className='mc-shot-empty';const n=document.createElement('span');n.textContent='0'+(k+1);const tip=document.createElement('small');tip.textContent=t('まだ構図がありません','Nothing framed yet');item.append(n,tip);shotsEl.append(item);continue;}
   const item=document.createElement('article');item.className='mc-shot';const shot=document.createElement('img');shot.src=s.preview;shot.alt=t('保存した構図：','Saved composition: ')+j(plates[s.index].name);
   const cap=document.createElement('div');cap.className='mc-shot-caption';cap.textContent='0'+(k+1)+' · '+j(plates[s.index].name)+' · '+Math.round(s.rect.w)+'×'+Math.round(s.rect.h)+' px';
   const tools=document.createElement('div');tools.className='mc-shot-buttons';
   const restore=document.createElement('button');restore.type='button';restore.className='mc-shot-restore';restore.textContent=t('構図を開く','Open');activate(restore,()=>choose(s.index,s));
   const remove=document.createElement('button');remove.type='button';remove.className='mc-remove';remove.textContent=t('外す','Remove');activate(remove,()=>{shots.splice(k,1);renderShots();status.textContent=t('展示から一枚外しました。','One frame removed.');});
   tools.append(restore,remove);item.append(shot,cap,tools);shotsEl.append(item);
  }
  by(root,'[data-mc-count]').textContent=shots.length+' / 3';capture.disabled=!image||loading||shots.length>=3;
  root.dataset.mcCaptured=String(shots.length);
 }
 activate(capture,()=>{
  if(!image||loading||shots.length>=3||!current)return;
  // A visitor's actual selected crop; no colored focus overlay is added to the clean composition.
  const r=cropRect(image.naturalWidth,image.naturalHeight,ratio,zoom,cx,cy),thumb=makeCanvas(540,Math.round(540/ratio));
  drawCrop(thumb.getContext('2d'),image,r,thumb.width,thumb.height);
  shots.push({index,ratio,zoom,cx:r.cx,cy:r.cy,rect:r,preview:thumb.toDataURL('image/jpeg',.92)});
  renderShots();status.textContent=shots.length===3?t('3枚展が完成。光・細部・余白を見比べてみよう。','Your three-frame gallery is ready. Compare the light, detail and space.'):t('一枚保存しました。次は別の場所や余白を探そう。','One frame kept. Try another detail or some open space.');
 });
 await choose(0);renderShots();
}
for(const root of document.querySelectorAll('[data-mushroom-camera]'))mount(root).catch(err=>{
 const m=root.querySelector('[data-mc-metrics]');if(m)m.textContent=root.lang==='ja'?'写真の読み込みに失敗しました。':'Photograph unavailable.';console.error(err);
});
