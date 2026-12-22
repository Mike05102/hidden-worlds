const tau = 2*Math.PI;
const {sin,cos,hypot,exp,round,abs}=Math;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const t=(ja,en)=>document.documentElement.lang.startsWith('ja')?ja:en;
function mount(section){
 const slug=section.dataset.sf;
 if(slug==='terracotta-figurines'){section.querySelector('.sf-bench').hidden=false;import('./terracotta-3d.mjs').then(m=>m.mountMuseum(section)).catch(()=>{section.querySelector('output').textContent=t('写真または美術館公式サイトでご覧ください。','View the photograph or visit the museum website.')});return;}
 const bench=section.querySelector('.sf-bench'), controls=bench.querySelector('.sf-knobs');
 const out=bench.querySelector('output');
 const tell=s=>{if(out.textContent!==s)out.textContent=s};
 const c=bench.querySelector('canvas'),ctx=c?.getContext('2d');
 if(c)c.setAttribute('aria-label',section.querySelector('h2').textContent);
 const button=(name,action)=>{
  const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=action;controls.append(b);return b;
 };
 function options(names,onChange){
  const buttons=names.map((n,i)=>button(n,()=>{
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));onChange(i);
  }));
  buttons[0].setAttribute('aria-pressed',true);
 }
 function knob(name,min,max,value,update){
  const label=document.createElement('label'),input=document.createElement('input');
  label.textContent=name;Object.assign(input,{type:'range',min,max,value});
  input.oninput=()=>update(+input.value);label.append(input);controls.append(label);
 }
 function pad(action){
  c.classList.add('sf-draw');
  const point=(e,start)=>{
   const r=c.getBoundingClientRect();
   action((e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height,start);
  };
  c.onpointerdown=e=>{if(e.isPrimary){c.setPointerCapture(e.pointerId);point(e,true)}};
  c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))point(e,false)};
 }
 function photo(key,init){
  const im=new Image();
  im.onload=()=>{init(im);bench.hidden=false};
  im.onerror=()=>{bench.hidden=false;c.hidden=true;tell(t('下の写真で細部をご覧ください。','See the photograph below for details.'))};
  im.src='/assets/'+slug+'-'+key+'.webp';
 }
 const gradient=(x,y,a,b,colors)=>{
  const g=ctx.createLinearGradient(x,y,a,b);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
 };
 const back=()=>{
  ctx.fillStyle=gradient(0,0,720,480,['#495752','#26322f','#0a1416']);ctx.fillRect(0,0,720,480);
 };
 const oval=(x,y,w,h,color)=>{
  ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,tau);ctx.fill();
 };
 function scratch(w,h){
  const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d');
 }
 // A fixed noise tile leaves the material stable under repeated edits.
 function grain(){
  const tile=scratch(173,149),pixels=tile.createImageData(173,149);
  let seed=11;
  for(let i=0;i<pixels.data.length;i+=4){
   seed=(seed*16807)%2147483647;
   pixels.data.fill(seed%256,i,i+3);pixels.data[i+3]=42;
  }
  tile.putImageData(pixels,0,0);
  const pattern=ctx.createPattern(tile.canvas,'repeat');
  return ()=>{ctx.save();ctx.globalCompositeOperation='overlay';ctx.fillStyle=pattern;ctx.fillRect(0,0,720,480);ctx.restore()};
 }
 const reset=t('最初に戻す','Reset');
 switch(slug){
 case 'ceramics-handbuilding':{
  const texture=grain(),rim=Array.from({length:240},(_,i)=>172+6*sin(i*.156)+4*cos(i*.078));
  const original=rim.slice();
  function draw(){
   back();
   ctx.shadowColor='#030705';ctx.shadowBlur=32;
   oval(380,315,146,111,'#221410');ctx.shadowBlur=0;
   // The foot stays round while the pinched edge pulls the upper wall along.
   for(let depth=90;depth>=0;depth-=2){
    const f=depth/90;
    ctx.fillStyle=gradient(174,160,497,290,['#693826','#bd6b43','#843e28','#502518']);
    ctx.beginPath();
    rim.forEach((radius,i)=>{
     const a=tau*i/rim.length,d=radius*(1-f*f)+126*f*f;
     ctx.lineTo(360+d*cos(a),206+.84*d*sin(a)+depth);
    });
    ctx.closePath();ctx.fill();
   }
   // Layer contour rings. Local warp decays toward the solid foot.
   for(let r=175;r>0;r-=1.2){
    const edge=r>154;
    const light=edge?54+18*sin((175-r)/21*Math.PI):47+8*cos(r/154*Math.PI);
    ctx.fillStyle=gradient(194,95,490,388,[1,-1].map(s=>'hsl(19 51% '+(light+s*(edge?10:-13))+'%)'));
    ctx.beginPath();
    rim.forEach((radius,i)=>{
     const a=tau*i/rim.length,d=r+(radius-172)*(r/175)**3;
     ctx.lineTo(360+d*cos(a),206+.84*d*sin(a)+51*(1-r/175));
    });
    ctx.closePath();ctx.fill();
   }
   texture();
   tell(t('口の長径の目安 ','Approximate widest span ')+round(Math.max(...rim.map((r,i)=>r+rim[(i+120)%240]))/3)+' mm');
  }
  function pinch(x,y){
   y=(y-206)/.84;x-=360;
   const a=Math.atan2(y,x),target=clamp(hypot(y,x),127,238);
   rim.forEach((v,i)=>rim[i]=v+(target-v)*exp(34*(cos(tau*i/rim.length-a)-1)));draw();
  }
  pad(pinch);button(t('片口を作る','Form a lip'),()=>pinch(598,206));
  button(reset,()=>{rim.splice(0,240,...original);draw()});draw();break;
 }
 case 'fountain-pen-collecting':{
  const texture=grain(),strokes=[];
  let nib=0,color='#103a59';
  const sample=()=>Array.from({length:400},(_,i)=>{
   const a=i/399;return [76+a*558+39*sin(9*tau*a),240+125*cos(tau*a*4)*sin(4*Math.PI*a)];
  });
  function mark(a,b){
   const [x,y]=a,[X,Y]=b,angle=Math.atan2(Y-y,X-x);
   ctx.lineWidth=nib===2?2+17*abs(sin(angle+.65)):nib===1?9:4;
   ctx.lineCap='round';ctx.strokeStyle=color+'9f';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke();
  }
  function draw(){
   ctx.fillStyle='#faf4e3';ctx.fillRect(0,0,720,480);
   ctx.fillStyle='#9cb1aa';for(let y=20;y<480;y+=24)for(let x=24;x<720;x+=24)ctx.fillRect(x,y,2,2);
   texture();for(const path of strokes)path.forEach((p,i)=>mark(path[i-1]||p,p));
   tell([t('細字','Fine'),t('太字','Broad'),t('スタブ','Stub')][nib]+' · '+t('筆跡の模型','Simulated writing'));
  }
  let demo=true;strokes.push(sample());
  pad((x,y,start)=>{
   if(demo){strokes.length=0;demo=false;draw()}
   if(start)strokes.push([]);
   const path=strokes.at(-1);if(!path)return;
   mark(path.at(-1)||[x,y],[x,y]);path.push([x,y]);
  });
  options([t('細字','Fine'),t('太字','Broad'),t('スタブ','Stub')],i=>{nib=i;draw()});
  button(t('インクを替える','Swap ink'),()=>{color=color==='#103a59'?'#891e34':'#103a59';draw()});
  button(t('白紙','Clear'),()=>{strokes.length=0;demo=false;draw()});
  button(t('見本','Sample'),()=>{demo=true;strokes.splice(0,strokes.length,sample());draw()});draw();break;
 }
 case 'miniature-dollhouse':photo('large',im=>{
  let scale=12,cm=12,blue=true;
  c.height=405;
  function draw(){
   ctx.drawImage(im,0,0,720,405);
   // Protect picture frames, lamp and headboard against the wallpaper.
   const wall=new Path2D('M154 0H638L619 99L415 103L395 131L206 119L162 99Z M168 0H252V87H168Z M270 7H325V72H270Z M340 3H397V76H340Z M419 0H483V78H419Z M516 0H576V67H516Z');
   const pitch=cm*10/scale*2.8;
   ctx.save();ctx.clip(wall,'evenodd');ctx.fillStyle=gradient(200,0,190,136,blue?['#304966','#1b2543']:['#6e3530','#451b29']);ctx.fillRect(0,0,720,140);
   for(let y=0,j=0;y<165;y+=pitch,j++)for(let x=135+pitch*(j%2)/2;x<680;x+=pitch){
    ctx.save();ctx.translate(x,y);ctx.scale(pitch/40,pitch/40);
    for(let k=0;k<6;k++){ctx.rotate(tau/6);oval(0,6,2,5,'#e6c99c')}
    oval(0,0,2,2,'#edc255');ctx.restore();
   }
   ctx.restore();tell(cm+' cm → 1:'+scale+' → '+(cm*10/scale).toFixed(1)+' mm');
  }
  options(['1:12','1:24','1:6'],i=>{scale=[12,24,6][i];draw()});
  button(t('壁の色','Wall color'),()=>{blue=!blue;draw()});
  knob(t('花の間隔 (cm)','Repeat (cm)'),6,22,cm,v=>{cm=v;draw()});draw();
 });return;
 case 'model-railways':{
  const v=bench.querySelector('video');
  let braking=false,job;
  function stop(){
   cancelAnimationFrame(job);v.pause();braking=false;
   const miss=v.currentTime-4.5;
   tell((abs(miss)<.23?t('印の中！','On target!'):miss<0?t('手前','Short'):t('通過','Past'))+' · '+abs(miss).toFixed(2)+' s');
  }
  v.onended=stop;
  tell(t('白い最後尾を印に合わせよう。','Aim for the ring with the pale car.'));
  button(t('発車','Depart'),()=>{
   cancelAnimationFrame(job);braking=false;v.currentTime=0;v.playbackRate=1;
   v.play().catch(()=>tell(t('下の映像をご覧ください。','Watch the film below.')));
   tell(t('白い最後尾に注目。','Watch the pale tail car.'));
  });
  button(t('制動','Brake'),()=>{
   if(v.paused||braking)return;
   braking=true;const start=performance.now();
   function coast(now){
    const u=(now-start)/1200;
    if(u>=1||v.ended){stop();return}
    v.playbackRate=Math.max(.25,1-u);job=requestAnimationFrame(coast);
   }
   coast(start);
  });break;
 }
 case 'model-sailing-ships':photo('large',im=>{
  // Real source coordinates, not fabricated ropes or a synthetic rigging model.
  c.height=905;
  const W=720,topH=W*im.height/im.width,bottomTop=Math.round(topH)+8,detailH=c.height-bottomTop;
  const tasks=[
   {name:t('船首から突き出た棒','Bowsprit'),clue:t('左端に向けて斜めに伸びる細長い棒の先端を探そう。','Find the tip of the long spar projecting at the left.'),x:63,y:559,rx:108,ry:74,explain:t('船首の外へ伸びるバウスプリット。先端からマストに向かう細い線を拡大して見よう。','This spar extends forward from the bow. Inspect the fine lines running from its tip towards the mast.')},
   {name:t('畳まれた帆','Furled sail'),clue:t('一番左のマストの上半分から、まだ開かれていない白い布を探そう。','Find a white fabric bundle high on the leftmost mast.'),x:606,y:254,rx:90,ry:100,explain:t('マストの近くに白い布が折り畳まれている。風を受けて広がる前の形を観察しよう。','White cloth is folded near the mast. Observe the form before the sail is spread to the wind.')},
   {name:t('甲板上の小舟','Deck boat'),clue:t('中央の甲板に、青みがかった小さな船体が二つ見える。一つを探そう。','Two small bluish boat hulls sit on the central deck. Find either one.'),x:695,y:698,rx:90,ry:60,alternates:[[972,700]],explain:t('航海用の船の上にも小舟が載る。細かな甲板の装備を拡大して模型の精密さを味わえる。','The large ship carries smaller boats. Zoom into deck fittings to appreciate the model’s fine construction.')}
  ];
  let quest=0,cx=800,cy=520,zoom=2.5,found=new Set();
  function clampView(){
   const cropW=im.width/zoom,cropH=cropW*detailH/W;
   cx=clamp(cx,0,im.width);cy=clamp(cy,0,im.height);
   return [cropW,cropH,clamp(cx,cropW/2,im.width-cropW/2),clamp(cy,cropH/2,im.height-cropH/2)];
  }
  function draw(){
   const [cw,ch,px,py]=clampView();
   ctx.fillStyle='#f4efe4';ctx.fillRect(0,0,W,c.height);
   ctx.drawImage(im,0,0,W,topH);
   // Only the actual source crop is marked; no virtual rigging is overlaid.
   ctx.strokeStyle='#234f42';ctx.lineWidth=3;ctx.strokeRect((px-cw/2)*W/im.width,(py-ch/2)*topH/im.height,cw*W/im.width,ch*topH/im.height);
   oval(cx*W/im.width,cy*topH/im.height,6,6,'#b06f27');
   ctx.fillStyle='#283f37';ctx.fillRect(0,topH,W,8);
   ctx.drawImage(im,px-cw/2,py-ch/2,cw,ch,0,bottomTop,W,detailH);
   c.dataset.crop=[cx,cy,zoom].map(x=>x.toFixed(2)).join(',');
  }
  function report(msg=''){tell((quest+1)+'/3 · '+tasks[quest].name+' — '+(msg||tasks[quest].clue)+' · '+found.size+'/3')}
  pad((x,y)=>{
   if(y>topH)return;
   cx=x/W*im.width;cy=y/topH*im.height;draw();
  });
  c.tabIndex=0;
  c.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')cx-=42;if(e.key==='ArrowRight')cx+=42;if(e.key==='ArrowUp')cy-=42;if(e.key==='ArrowDown')cy+=42;draw()};
  c.setAttribute('aria-label',t('上の写真で拡大位置をドラッグ。下に同じ写真の拡大像。矢印キーでも移動可。','Drag on the upper photograph to change the enlarged crop below, or use arrow keys.'));
  const label=document.createElement('label'),slider=document.createElement('input');label.textContent=t('拡大率','Magnification');Object.assign(slider,{type:'range',min:2,max:6,step:.5,value:zoom});slider.oninput=()=>{zoom=+slider.value;draw()};label.append(slider);controls.append(label);
  button(t('ここを確認','Check this detail'),()=>{
   const q=tasks[quest],locations=[[q.x,q.y],...(q.alternates||[])];
   if(locations.some(([x,y])=>Math.abs(cx-x)<=q.rx&&Math.abs(cy-y)<=q.ry)){found.add(quest);report(t('発見！ ','Found! ')+q.explain)}
   else report(t('もう少し探そう。 ','Look again. ')+q.clue)
  });
  button(t('答えの場所を拡大','Reveal the location'),()=>{const q=tasks[quest];zoom=4.5;slider.value=zoom;cx=q.x;cy=q.y;draw();report(q.explain)});
  button(t('次の謎','Next clue'),()=>{quest=(quest+1)%tasks.length;report()});
  button(reset,()=>{quest=0;cx=800;cy=520;zoom=2.5;slider.value=zoom;found.clear();draw();report()});
  draw();report();
 });return;
 case 'stained-glass':photo('close',im=>{
  let angle=50,blur=2;
  function draw(){
   back();
   ctx.fillStyle=gradient(0,207,0,480,['#171510','#50443c']);
   ctx.fillRect(0,207,720,274);
   for(let i=0;i<6;i++)for(let j=0;j<8;j++){
    ctx.strokeStyle='#0005';ctx.strokeRect((i-1)*180+(j%2)*90,207+j*44,180,44);
   }
   ctx.save();ctx.shadowColor='#f3d9a633';ctx.shadowBlur=26;
   ctx.drawImage(im,280,8,132,199);ctx.restore();
   const reach=130/Math.tan(angle*Math.PI/180);
   ctx.save();ctx.globalCompositeOperation='screen';
   ctx.transform(1,0,-.42,-1,280+reach*.42,207+reach);
   if('filter' in ctx){
    ctx.filter='blur('+blur+'px) brightness(180%)';
    ctx.drawImage(im,0,0,132,reach);
   }else{
    // Diffuse with offset samples on older iOS versions without Canvas filters.
    ctx.globalAlpha=.16;
    for(let i=0;i<13;i++){
     const r=blur*Math.sqrt(i/10);
     ctx.drawImage(im,r*cos(i*2.4),r*sin(i*2.4),132,reach);
    }
   }
   ctx.restore();tell(t('太陽の高さ ','Solar elevation ')+angle+'° · '+t('影の長さは窓の高さの','Projection / height × ')+(reach/130).toFixed(2)+t('倍',''));
  }
  knob(t('太陽の高さ','Solar elevation'),27,75,angle,v=>{angle=v;draw()});
  knob(t('光の広がり','Diffusion'),0,16,blur,v=>{blur=v;draw()});draw();
 });return;
 case 'watch-collecting':photo('large',im=>{
  const f=im.width/720;
  ctx.drawImage(im,167*f,560*f,360*f,240*f,0,0,720,480);
  const dial=ctx.getImageData(0,0,720,480);
  let rate=1,timer,start,elapsed=0;
  function draw(){
   const seconds=timer?(performance.now()-start)/1000:elapsed;
   const a=tau*(20+Math.floor(seconds*rate)/rate)/60;
   ctx.putImageData(dial,0,0);ctx.save();ctx.translate(360,240);ctx.rotate(a);
   ctx.fillStyle='#056079';ctx.fillRect(-3,-180,6,214);oval(0,0,10,10,'#124d64');oval(0,0,4,4,'#d9e1d5');ctx.restore();
   tell(rate+t(' 歩／秒',rate===1?' step/s':' steps/s')+' · '+(1000/rate).toFixed(0)+' ms');
  }
  function pause(){if(timer){elapsed=(performance.now()-start)/1000;clearInterval(timer);timer=null}}
  function play(){pause();start=performance.now()-elapsed*1000;timer=setInterval(draw,1000/rate);draw()}
  options(['1 / s','5 / s','8 / s'],i=>{pause();rate=[1,5,8][i];elapsed=0;play()});
  button(t('動かす','Run'),play);button(t('止める','Pause'),pause);
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)pause()}).observe(c);draw();
 });return;
 case 'wheel-pottery':{
  let height=300,mouth=57,shoulder=64;
  const texture=grain();
  function draw(){
   back();oval(368,436,211,29,'#101a18');oval(360,425,211,29,'#928d7a');
   const r=Array.from({length:height},(_,i)=>{
    const y=i/height,s=shoulder/100;
    return y<s?84+55*sin(y/s*tau/4):mouth+(139-mouth)*(1+cos(Math.PI*(y-s)/(1-s)))/2;
   });
   const factor=33600/r.reduce((a,b)=>a+b,0);
   r.forEach((v,i)=>{
    const w=factor*v, y=423-i;
    const gloss=55+4*sin(i*.69)+2*cos(i*.21);
    const tones=[-28,2,10,-3,-21,-29].map(d=>'hsl(23 46% '+(gloss+d)+'%)');
    oval(360,y,w,w*.13,gradient(360-w,0,360+w,0,tones));
   });
   const lip=r.at(-1)*factor;
   oval(360,424-height,lip,lip*.13,'#d9a97c');
   oval(360,424-height,lip-8,(lip-8)*.13,gradient(360-lip,0,360+lip,0,['#351d16','#683620','#a96446']));
   texture();tell(t('高さ ','Height ')+round(height/2)+' mm · '+t('口の内径 ','Opening ')+round(lip-8)+' mm');
  }
  knob(t('引き上げ','Lift'),245,380,height,v=>{height=v;draw()});
  knob(t('口の幅','Mouth'),32,122,mouth,v=>{mouth=v;draw()});
  knob(t('肩の位置','Shoulder'),28,82,shoulder,v=>{shoulder=v;draw()});draw();break;
 }
 case 'wooden-marquetry':photo('large',im=>{
  let shift=56,mirror=true,n=12;
  function draw(){
   ctx.drawImage(im,0,0,720,480);ctx.fillStyle='#2f180ad9';ctx.fillRect(0,0,720,480);
   oval(360,240,233,233,'#ca9656');oval(360,240,230,230,'#241105');
   for(let i=0;i<n;i++){
    ctx.save();ctx.translate(360,240);ctx.rotate(tau*i/n);
    if(mirror&&i%2){ctx.rotate(tau/n);ctx.scale(1,-1)}
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(224,0);ctx.lineTo(224*cos(tau/n),224*sin(tau/n));ctx.closePath();
    ctx.clip();ctx.drawImage(im,180+shift*8,410,465,465,0,0,236,236);
    ctx.lineWidth=2;ctx.strokeStyle='#402615';ctx.stroke();ctx.restore();
   }
   tell(n+t(' 枚',' leaves')+' · '+(mirror?t('左右対称','Bookmatched'):t('同じ向き','Slip matched')));
  }
  button(t('一枚おきに返す','Flip alternate pieces'),()=>{mirror=!mirror;draw()});
  options(['12','8','16'],i=>{n=[12,8,16][i];draw()});
  knob(t('木取り','Grain offset'),0,100,shift,v=>{shift=v;draw()});draw();
 });return;
 case 'woodturning':{
  const radii=new Array(600).fill(127),history=[];
  const texture=grain();
  function draw(){
   back();
   const steel=gradient(0,162,0,318,['#59615e','#bcc4c1','#6a716e','#363d3a','#bfc3bf']);
   ctx.fillStyle=steel;ctx.fillRect(0,162,60,156);ctx.fillRect(660,162,60,156);
   for(let i=0;i<600;i++){
    const r=radii[i],slope=(radii[i-1]??r)-r;
    const colors=[-18,9,12,3,-6,-18,-24].map(d=>'hsl(33 56% '+(52+d-slope*3)+'%)');
    ctx.fillStyle=gradient(0,240-r,0,240+r,colors);ctx.fillRect(60+i,240-r,1,2*r);
    ctx.fillStyle='#5a2a124d';
    for(let j=-23;j<=23;j++){
     const p=sin(j*.063)*r;
     const offset=p+.016*r*sin(i*.026+j*.31)+2*cos(i*.013+j);
     if(abs(offset)<r-2)ctx.fillRect(60+i,240+offset,1,1.6);
    }
   }
   texture();tell(t('最小径 ','Minimum diameter ')+round(Math.min(...radii)*.4)+' mm');
  }
  function cut(x,y,start=true){
   if(start){history.push(radii.slice());if(history.length>20)history.shift()}
   const target=Math.max(36,abs(y-240));
   for(let i=0;i<600;i++)radii[i]=Math.min(radii[i],target+(i+60-x)**2/48);
   draw();
  }
  pad(cut);
  [184,360,536].forEach((x,i)=>button([t('左','Left'),t('中央','Center'),t('右','Right')][i],()=>cut(x,240+radii[x-60]-21)));
  button(t('一手戻す','Undo'),()=>{if(history.length)radii.splice(0,600,...history.pop());draw()});
  button(reset,()=>{history.length=0;radii.fill(127);draw()});draw();break;
 }
 }
 bench.hidden=false;
}
document.querySelectorAll('[data-sf]').forEach(mount);
