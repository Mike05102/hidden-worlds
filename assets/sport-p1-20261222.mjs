const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const coord=(t,a)=>{let i=a.findIndex(x=>x[0]>=t);if(i<0)return a.at(-1).slice(1);if(i===0)return a[0].slice(1);const x=a[i-1],y=a[i],f=(t-x[0])/(y[0]-x[0]);return x.slice(1).map((v,j)=>v+(y[j+1]-v)*f);};
// Approximate regions of interest, measured at actual video times, normalized
// to 320×180 contact sheet frames. This is a crop of decoded video, not poses.
const tracks={hand:[[1,135,73],[3,155,23],[5,141,36],[7,150,74],[9,147,55],[11,163,57],[13,166,55],[15,170,30],[17,181,7],[19,194,4],[21,168,20]],foot:[[1,115,125],[3,124,146],[5,160,165],[7,185,148],[9,173,159],[11,171,110],[13,179,130],[15,179,122],[17,170,119],[19,187,122],[21,172,140]]};
const S='http://www.w3.org/2000/svg';
function svgNode(name,attrs){const e=document.createElementNS(S,name);for(const [key,v] of Object.entries(attrs))e.setAttribute(key,v);return e;}
for(const root of document.querySelectorAll('[data-sp-motion]')){
 const jp=root.lang==='ja',t=(a,b)=>jp?a:b;
 const choices=[...root.querySelectorAll('[data-sp-choice]')],views=[...root.querySelectorAll('[data-sp-view]')];
 choices.forEach(btn=>btn.addEventListener('click',()=>{views.forEach(view=>{view.querySelector('video').pause();view.hidden=view.dataset.spView!==btn.dataset.spChoice;});choices.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));}));
 for(const view of views){
  const v=view.querySelector('video'),tool=view.querySelector('[data-sp-tool]');if(!v||!tool)continue;
  const seekAt=n=>{const r=view.querySelector('[data-motion-scrub]');r.value=String(n);r.dispatchEvent(new Event('input',{bubbles:true}));};
  const playAfterSeek=()=>{const start=()=>view.querySelector('[data-motion-play]').click();if(v.seeking)v.addEventListener('seeked',start,{once:true});else start();};
  if(tool.dataset.spTool==='climb'){
   const canvas=tool.querySelector('[data-sp-crop]'),wrap=tool.querySelector('[data-sp-crop-wrap]'),c=canvas.getContext('2d');
   let focus='off',raf=0;
   function draw(){if(focus==='off'||v.readyState<2||!v.videoWidth)return;const [x,y]=coord(v.currentTime,tracks[focus]),w=v.videoWidth*.48,h=w*2/3;const xx=clamp(x/320*v.videoWidth-w/2,0,v.videoWidth-w),yy=clamp(y/180*v.videoHeight-h/2,0,v.videoHeight-h);
    c.drawImage(v,xx,yy,w,h,0,0,canvas.width,canvas.height);
    canvas.dataset.crop=[xx,yy,w,h].map(a=>Math.round(a)).join(',');
   }
   function frame(){raf=0;draw();if(focus!=='off'&&!v.paused&&!view.hidden)raf=requestAnimationFrame(frame);}
   function start(){if(!raf)raf=requestAnimationFrame(frame);}
   tool.querySelectorAll('[data-sp-focus]').forEach(b=>b.addEventListener('click',()=>{focus=b.dataset.spFocus;wrap.hidden=focus==='off';tool.querySelectorAll('[data-sp-focus]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw();start();}));
   v.addEventListener('play',start);v.addEventListener('seeked',draw);v.addEventListener('loadeddata',draw);v.addEventListener('timeupdate',draw);
  }
  if(tool.dataset.spTool==='count'){
   const output=tool.querySelector('output'),result=tool.querySelector('[data-sp-count-result]'),marks=tool.querySelector('[data-sp-count-marks]');let count=0,last=-10,playingChallenge=false;
   const reset=()=>{count=0;last=-10;output.value='0';result.textContent='';marks.hidden=true;marks.replaceChildren();};
   tool.querySelector('[data-sp-count-start]').addEventListener('click',()=>{reset();playingChallenge=true;v.pause();seekAt(0);setTimeout(()=>{if(v.paused)playAfterSeek();},100);});
   tool.querySelector('[data-sp-count-tap]').addEventListener('click',()=>{if(v.currentTime>14.1||v.currentTime<last+.5){result.textContent=t('冒頭14秒の動きを確認してから記録します。','Record a distinct moment within the first 14 seconds.');return;}count++;last=v.currentTime;output.value=String(count);result.textContent=t('記録しました。','Marked.');});
   tool.querySelector('[data-sp-count-reveal]').addEventListener('click',()=>{v.pause();playingChallenge=false;result.textContent=t('記録 '+count+' 回。映像では約4・8・12秒に両方のベルが頭上に揃う3場面が見えます。採点ではありません。','You marked '+count+' moments. Three visible paired overhead positions occur near 4, 8 and 12 seconds, not competition scoring.');marks.replaceChildren();[4,8,12].forEach(n=>{const b=document.createElement('button');b.type='button';b.textContent=n+' s';b.addEventListener('click',()=>seekAt(n));marks.append(b);});marks.hidden=false;});
   v.addEventListener('timeupdate',()=>{if(playingChallenge&&v.currentTime>=14){playingChallenge=false;v.pause();result.textContent=t('冒頭14秒が終わりました。答え合わせへ。','The first 14 seconds are complete. Reveal your observations.');}});
  }
  if(tool.dataset.spTool==='timer'){
   const output=tool.querySelector('[data-sp-timer-output]');let a=null,b=null;
   const display=()=>{output.textContent=(a!==null?t('開始 ','Start ')+a.toFixed(2)+' s':'—')+(b!==null?t(' ／終了 ',' / End ')+b.toFixed(2)+' s':'')+(a!==null&&b!==null?' · '+t('観察間隔 ','Observed interval ')+Math.abs(b-a).toFixed(2)+' s':'');};
   tool.querySelectorAll('[data-sp-timer]').forEach(btn=>btn.addEventListener('click',()=>{v.pause();const k=btn.dataset.spTimer;if(k==='reset'){a=b=null;}else if(k==='a'){a=v.currentTime;b=null;}else{b=v.currentTime;}display();}));
  }
  if(tool.dataset.spTool==='line'){
   const screen=view.querySelector('.motion-screen'),note=tool.querySelector('[data-sp-sag-note]');
   const svg=svgNode('svg',{viewBox:'0 0 320 170',preserveAspectRatio:'xMidYMid meet',class:'sp-sag-marker','aria-hidden':'true'});svg.setAttribute('hidden','');
   const line=svgNode('line',{x1:160,y1:92,x2:160,y2:166,stroke:'#fff7cb','stroke-width':'.8','stroke-dasharray':'4 3'}),marker=svgNode('circle',{cx:160,cy:120,r:4,fill:'#ffd275',stroke:'#172d34','stroke-width':'1.5'});svg.append(line,marker);screen.append(svg);
   const samples={1:119,17:147,23:135};let selected=null;
   tool.querySelectorAll('[data-sp-sag]').forEach(b=>b.addEventListener('click',()=>{selected=+b.dataset.spSag;tool.querySelectorAll('[data-sp-sag]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));seekAt(selected);}));
   const update=()=>{const visible=selected!==null&&Math.abs(v.currentTime-selected)<.17&&v.paused;svg.toggleAttribute('hidden',!visible);if(visible){marker.setAttribute('cy',samples[selected]);note.textContent=t('約'+selected+'秒の映像の帯に目印を置きました。1秒の場面と比べると、画面内で帯の高さが違います。実際の高さ・張力は未測定です。','The marker indicates the visible line near '+selected+' seconds. Compare its image height with the first sample. Actual height and tension are unmeasured.');}};
   v.addEventListener('seeked',update);v.addEventListener('timeupdate',update);v.addEventListener('play',update);v.addEventListener('pause',update);
  }
 }
}
