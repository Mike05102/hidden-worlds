const {sin,cos,PI,hypot,abs,min,max,round}=Math,T=PI*2,deg=PI/180;
for(const root of document.querySelectorAll('[data-bench]')) mount(root);
function mount(root){
 const slug=root.dataset.bench, cv=root.querySelector('canvas'), c=cv.getContext('2d'), image=new Image();
 const inputs=[...root.querySelectorAll('input')],buttons=[...root.querySelectorAll('button')],note=root.querySelector('aside span');
 const palette=['#b7503c','#21756b','#ce9233','#312d49','#f7e5b9','#678da3','#864669','#74916a'];
 const t=(a,b)=>document.documentElement.lang.startsWith('en')?b:a;
 let a,b,x,y,traces,counts,pieces,selected,black,frame,start,colours,stops,seed;
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
 function reset(){
  x=400;y=280;traces=[];counts=0;selected=0;black=false;start=null;stops=[];colours=[0,1,4,3,0,1,4,3];
  pieces=[
   [[0,0],[4,0],[2,2]],[[0,0],[2,2],[0,4]],[[4,2],[4,4],[2,4]],
   [[4,0],[4,2],[3,1]],[[3,1],[4,2],[3,3],[2,2]],
   [[2,2],[3,3],[1,3]],[[1,3],[3,3],[2,4],[0,4]]
  ].map(p=>{
   const X=p.reduce((s,v)=>s+v[0],0)/p.length,Y=p.reduce((s,v)=>s+v[1],0)/p.length;
   return {x:400+(X-2)*100,y:280+(Y-2)*100,r:0,flip:1,vertices:p.map(([u,v])=>[(u-X)*100,(v-Y)*100])};
  });
  inputs.forEach(i=>i.value=i.defaultValue); note.textContent='';draw();
 }
 function path(points){
  c.beginPath();for(const [u,v] of points)c.lineTo(u,v);
 }
 function line(p,color,width=1){
  path(p);c.strokeStyle=color;c.lineWidth=width;c.stroke();
 }
 function ellipse(u,v,r,s,color){
  c.beginPath();c.ellipse(u,v,r,s,0,0,T);c.fillStyle=color;c.fill();
 }
 function gradient(g,colors){
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
 }
 function wash(...colors){
  c.fillStyle=gradient(c.createLinearGradient(0,0,800,560),colors);c.fillRect(0,0,800,560);
 }
 function shade(u,v,r,...colors){
  return gradient(c.createRadialGradient(u,v,0,u,v,r),colors);
 }
 function grain(n=9500){
  c.fillStyle='#24110a1b';for(let i=0;i<n;i++)c.fillRect(rnd()*800,rnd()*560,rnd()*3,1.5);
 }
 function strand(p,color,w){
  line(p,'#170c0b88',w+2);line(p,color,w);
  c.save();c.translate(-w*.14,-w*.15);line(p,'#ffffff66',w*.18);c.restore();
 }
 function braid(){
  wash('#ddd1ba','#faf2df');grain();
  // Opposing groups travel on diagonals. Each crossing alternates the top strand.
  c.save();c.beginPath();c.roundRect(-50,120,900,320,100);c.clip();
  for(let i=-4;i<14;i++)for(let j=0;j<8;j++){
   const u=i*80+(j%2)*40,v=140+j*40;
   const L=[[u-24,v-24],[u+24,v+24]],R=[[u+24,v-24],[u-24,v+24]];
   const p=colours[(i-Math.floor(j/2)+16)%4],q=colours[4+(i+Math.ceil(j/2)+16)%4];
   if(j%2){strand(L,palette[p],48);strand(R,palette[q],48)}
   else{strand(R,palette[q],48);strand(L,palette[p],48)}
  }
  c.fillStyle=gradient(c.createLinearGradient(0,120,0,440),['#18050099','#fff6de33','#16050000','#170600b0']);c.fillRect(0,120,800,320);c.restore();
  colours.forEach((k,i)=>{buttons[i].style.background=palette[k];buttons[i].style.color=k===4?'#111':'white'});
 }
 function sphere(){
  wash('#eadfcc','#b79674');
  ellipse(410,505,205,32,shade(410,505,205,'#3d201b88','#331e1000'));
  ellipse(400,272,245,245,'#223645');
  const project=(u,v)=>[400+245*sin(u)*cos(v),272+245*(sin(u)*sin(v)*cos(b*deg)-cos(u)*sin(b*deg)),cos(u)*cos(b*deg)+sin(u)*sin(v)*sin(b*deg)];
  function curve(fn,color,w){
   let points=[];
   for(let i=0;i<=90;i++){
    const p=project(...fn(i/90));if(p[2]>=0)points.push(p);
    else if(points.length){line(points,color,w);points=[]}
   }
   if(points.length)line(points,color,w);
  }
  for(let i=0;i<a;i++)curve(s=>[PI*s,T*i/a],'#9b8964',2);
  for(let i=0;i<a;i++)for(let k=0;k<13;k++){
   const u=T*i/a;
   for(const sign of [-1,1])for(const side of [0,1]){
    curve(s=>[side*PI+(side?-1:1)*(.12+k*.027+s*(1.26-k*.044)),u+sign*sin(PI*s)*PI/a*(1.3-k*.077)],['#d1a252','#f5dcaa','#ab3d30','#fc9e71'][Math.floor(k/4)],4);
   }
  }
  ellipse(400,272,245,245,shade(335,177,374,'#ffffff36','#00000008','#100808dd'));grain();
 }
 function wheel(){
  wash('#5a4734','#271e1c');grain();
  const point=(i,f)=>[400+b*(1-f)+202*f*cos(i*T/12),280+202*f*sin(i*T/12)];
  for(let i=0;i<270;i++)strand([point(i/22.5,.94),point(i/22.5,1.1)],'#b0c5ae',6);
  for(let i=0;i<12;i++)strand([point(i,0),point(i,1)],'#e4d09e',8);
  for(let j=1;j<=a;j++)for(let i=0;i<12;i++){
   const f=j/21,q=point(i,f),s=point(i+1,f);
   strand([q,s],palette[[2,0,4,1][Math.floor(j/5)]],10);
   if((i+j)%2)strand([point(i,f-.024),point(i,f+.024)],'#dcc398',7);
  }
 }
 function carve(){
  wash('#dbc3ab','#f8eddc');
  for(const i of [0,1]){
   c.save();c.translate(i?790:10,53);c.scale(i?-1:1,1);
   const bg=i?'#fffaf0':'#e6b29d';
   c.fillStyle=bg;c.fillRect(0,0,380,454);
   c.fillStyle=i?'#973722':'#a75445';c.fill(new Path2D('M55 381Q-5 80 334 36Q401 354 55 381Z'));
   line([[36,416],[100,326],[175,234],[240,150],[305,75]],bg,13);
   c.beginPath();c.rect(0,0,380,454);c.clip();
   for(const p of traces)line(p.map(([u,v])=>[u-10,v-53]),bg,p.width);
   c.restore();
  }
  grain(18000);
 }
 function press(){
  wash('#3a2d26','#b49c88');
  for(const i of [0,1]){
   c.save();c.translate(i?595:205,270);if(!i)c.scale(-1,1);
   c.fillStyle=i?'#f5ead0':'#706d66';c.fillRect(-186,-173,372,346);
   c.font='bold 195px Georgia,serif';c.textAlign='center';
   for(const [letter,u] of [['R',-70-a/2],['A',70+a/2]]){
    if(!i){c.fillStyle='#40403a';c.fillRect(u-69,-114,138,228);c.fillStyle='#d4cab4';c.fillText(letter,u+4,68)}
    c.fillStyle='rgba(141,38,22,'+(b/10)+')';c.fillText(letter,u,65);c.strokeStyle=c.fillStyle;c.lineWidth=b*b/18;c.strokeText(letter,u,65);
   }
   c.restore();
  }
  grain(25000);
 }
 function pear(){
  wash('#f6eeda','#b19b86');
  ellipse(400-sin(b*deg)*126,465,167,42,'#42210d33');
  line([[400,122],[402,81],[419,54]],'#705237',16);
  const pixels=c.getImageData(200,80,400,400);
  for(let j=0;j<400;j++){
   const v=(j-200)/200,r=Math.sqrt(1-v*v)*(1-a/160*(1-v)*.74);
   const slope=(-v/(1-v*v||1)+a*.74/160/(1-a/160*(1-v)*.74))*r;
   for(let i=0;i<400;i++){
    const u=(i-200)/200;if(abs(u)>=r)continue;
    const X=u/r,Z=Math.sqrt(1-X*X);
    const light=(X*sin(b*deg)+Z*cos(b*deg)+slope*.48)/hypot(1,slope);
    const k=.49+.52*max(0,light)+rnd()*.055-(rnd()<.014?.21:0);
    pixels.data.set([215*k,180*k,89*k,255],4*(j*400+i));
   }
  }
  c.putImageData(pixels,200,80);
 }
 function wire(){
  wash('#ebebdf','#b7b4a8');grain();
  const points=Array.from({length:401},(_,i)=>{
   const s=i*T/400,u=73*(sin(s)+2*sin(2*s)),v=73*(cos(s)-2*cos(2*s)),z=-85*sin(3*s);
   return [380+u*cos(a*deg)-z*sin(a*deg),252+v,z*cos(a*deg)+u*sin(a*deg)];
  });
  line(points.map(([u,v,z])=>[u+(240+z+b)*.31,v+(240+z+b)*.18]),'#30251355',11);
  points.slice(1).map((p,i)=>[points[i],p]).sort((p,q)=>p[0][2]-q[0][2]).forEach(p=>strand(p,'#aa592c',13));
 }
 function feather(){
  wash('#d4c8b2','#fff9eb');c.fillStyle='#f9f1dc';c.fillRect(45,35,710,490);grain();
  c.save();c.translate(400,280);c.rotate(-.55);
  const mark=(p,w)=>{
   for(let i=0;i<9;i++){
    c.save();c.translate(rnd()*3,rnd()*w*2);line(p,'rgba(36,23,20,'+(.14/(1+counts*.6))+')',w);c.restore();
   }
   line(p,'#372925',w*.46);
  };
  mark([[-318,14],[-90,1],[300,0]],6);
  for(let i=0;i<84;i++)for(const d of [-1,1]){
   const u=i/84,h=130*Math.sqrt(1-(2*u-1)**2)*(1-rnd()*.1);
   mark([[-245+535*u,3],[-220+535*u+h*.21,h*.61*d],[-200+497*u+h*.53,h*d]],a*.54);
  }
  c.restore();for(const p of traces)mark(p,p.width);
  note.textContent=t('刷り順 ','Impression ')+(counts+1);
 }
 function pen(){
  wash('#ede3ce','#fffdf7');grain();
  for(let i=0;i<6;i++)line([[0,80*i+80],[800,80*i+80]],'#62899766');
  const sample=Array.from({length:401},(_,i)=>[80+1.6*i-60*sin(i*PI/50),307-114*cos(i*PI/50)]);
  const U=b*cos(a*deg)/2,V=-b*sin(a*deg)/2;
  for(const p of (black?traces:[sample,...traces])){
   for(let i=1;i<p.length;i++){
    const [u,v]=p[i-1],[m,n]=p[i];
    line([[u-U,v-V],[u+U,v+V],[m+U,n+V],[m-U,n-V],[u-U,v-V]],'#173649',1.3);c.fillStyle='#173649';c.fill();
   }
  }
 }
 function stereo(){
  // The two illustrations are a mounted pair. Register the crops in screen pixels.
  wash('#1e1e1c','#070808');
  function eye(right){
   c.save();c.filter='grayscale(100%)';
   c.drawImage(image,right?620:40,104,542,610,150+(right?a:0),right?b:0,498,560);c.restore();
  }
  if(counts){eye(counts===2);return}
  eye(false);const left=c.getImageData(0,0,800,560);
  c.fillStyle='#111';c.fillRect(0,0,800,560);
  eye(true);const pair=c.getImageData(0,0,800,560);
  for(let i=0;i<pair.data.length;i+=4)pair.data[i]=left.data[i];
  c.putImageData(pair,0,0);
 }
 function pinhole(){
  // Fixed 50 mm projection distance, 550 nm light. Blur combines hole and Airy diameters.
  const d=a/100, blur=hypot(d,2.44*.00055*50/d),exposure=(d/.30)**2*b/8;
  wash('#110c09','#251609');c.save();c.translate(400,280);
  if(!black)c.rotate(PI);
  c.filter='blur('+(blur*6)+'px) brightness('+exposure+')';
  c.drawImage(image,-420,-297,840,594);c.restore();
  c.fillStyle=shade(400,280,510,'#0000','#0001','#000a');c.fillRect(0,0,800,560);grain();
  note.textContent='f/'+round(50/d)+' · '+t('基準比 ','Relative exposure ')+exposure.toFixed(2)+'×';
 }
 function vertices(piece){
  return piece.vertices.map(([u,v])=>[piece.x+u*piece.flip*cos(piece.r)-v*sin(piece.r),piece.y+u*piece.flip*sin(piece.r)+v*cos(piece.r)]);
 }
 function puzzle(){
  wash('#ecdfc0','#b69372');grain();
  for(const i of [...pieces.keys()].filter(k=>k!==selected).concat(selected)){
   const p=pieces[i];path(vertices(p));c.closePath();
   c.fillStyle=black?'#172722':palette[i];c.fill();
   if(!black){
    c.strokeStyle=i===selected?'#fff':'#3a2d1e';c.lineWidth=i===selected?6:2;c.stroke();
    c.save();c.clip();c.translate(p.x,p.y);c.rotate(p.r);
    for(let q=-200;q<200;q+=3){
     const w=rnd()*4;line([[-225,q],[0,q+w],[225,q-w]],rnd()<.5?'#120c001f':'#ffffff19',1);
    }
    c.restore();
   }
  }
  note.textContent=black?t('影絵','Silhouette'):t('選択中の片 ','Piece ')+(selected+1)+' / 7';
 }
 function light(){
  c.drawImage(image,0,0,800,560);
  c.fillStyle=shade(x,y,a,'#07071000','#10101b44','#050714d9');c.fillRect(0,0,800,560);
  c.globalCompositeOperation='screen';
  c.fillStyle=shade(x,y,a,'rgba('+(100+1.5*b)+',182,'+(250-b*2)+',.95)','#cd86372a','#0000');
  c.fillRect(0,0,800,560);c.globalCompositeOperation='source-over';
 }
 function crystal(){
  c.drawImage(image,0,0,800,500);
  const u=max(10,min(789,x)),v=max(10,min(489,y));
  const rgb=c.getImageData(u,v,1,1).data;
  const U=u>400?136:664,V=164;
  c.save();c.beginPath();c.arc(U,V,115,0,T);c.clip();
  c.drawImage(image,U-u*a,V-v*a,800*a,500*a);c.restore();
  for(const [X,Y,r] of [[u,v,11],[U,V,115],[U,V,4]]){
   c.beginPath();c.arc(X,Y,r,0,T);c.lineWidth=6;c.strokeStyle='#130a0a';c.stroke();c.lineWidth=3;c.strokeStyle='white';c.stroke();
  }
  const hex='#'+Array.from(rgb.slice(0,3),n=>n.toString(16).padStart(2,'0')).join('');
  if(stops.at(-1)!==hex)stops.push(hex);
  if(stops.length>40)stops.shift();
  c.fillStyle='#151a17';c.fillRect(0,500,800,60);
  stops.forEach((color,i)=>{c.fillStyle=color;c.fillRect(i*20,500,20,60)});
  note.textContent=t('中央の画素 ','Sampled pixel ')+hex;
 }
 function lap(width,bend){
  const points=[],times=[0];let length=0;
  for(let i=0;i<480;i++){
   const s=T*i/480;
   points.push([400+305*sin(s),280+width*2.5*sin(2*s)*(1+bend*cos(2*s)/45)]);
  }
  // Numerical curvature from three samples. Compare line choice at fixed lateral acceleration.
  points.forEach(([u,v],i)=>{
   const [p,q]=points[(i+479)%480],[m,n]=points[(i+1)%480],ds=hypot(m-u,n-v);
   const curvature=2*abs((u-p)*(n-v)-(v-q)*(m-u))/(ds*hypot(p-u,q-v)*hypot(p-m,q-n));
   length+=ds/22;times.push(times[i]+ds/22/min(8,Math.sqrt(3.3/(22*curvature))));
  });
  return {points,times,length,duration:times.at(-1)};
 }
 function race(){
  wash('#45534e','#202827');grain();
  for(let j=20;j<800;j+=80)line([[j,0],[j,560]],'#fff1');
  for(let j=40;j<560;j+=80)line([[0,j],[800,j]],'#fff1');
  for(const u of [194,606]){
   ellipse(u+6,288,18,12,'#0008');ellipse(u,280,16,16,'#e05e29');ellipse(u,280,10,10,'#efead6');ellipse(u,280,6,6,'#e05e29');
  }
  const runs=[lap(60,0),lap(a,b)],elapsed=start===null?0:(performance.now()-start)/1000;
  runs.forEach(({points,times},i)=>{
   const color=i?'#ffd068':'#f4efe7';
   c.setLineDash(i?[]:[13,11]);line([...points,points[0]],color,i?4:3);c.setLineDash([]);
   const k=max(0,times.findIndex(s=>s>elapsed)-1);
   const [u,v]=points[k],[m,n]=points[(k+1)%480];
   c.save();c.translate(u,v);c.rotate(Math.atan2(n-v,m-u));ellipse(0,0,21,10,'#0f1716');ellipse(0,0,15,7,color);ellipse(9,0,4,4,'#fff');c.restore();
  });
  if(!elapsed)note.textContent=runs.map((r,i)=>(i?t('金 ','Gold '):t('白 ','White '))+r.length.toFixed(1)+' m · '+r.duration.toFixed(2)+' s').join(' / ');
  if(start!==null&&elapsed<max(...runs.map(r=>r.duration)))frame=requestAnimationFrame(draw);
 }
 const modes={kumihimo:braid,temari:sphere,'dorset-button':wheel,'stamp-carving':carve,letterpress:press,'paper-clay-miniatures':pear,
  'wire-sculpture':wire,'intaglio-drypoint':feather,stereoscopy:stereo,'dip-pen-lettering':pen,'pinhole-camera':pinhole,
  'tangram-design':puzzle,'book-nook':light,'motorcycle-gymkhana':race,'bismuth-crystals':crystal};
 const render=modes[slug];
 function draw(){
  cancelAnimationFrame(frame);seed=79;
  [a,b]=inputs.map(i=>{i.previousElementSibling.textContent=i.value+i.dataset.unit;return +i.value});
  c.save();c.lineCap='round';c.lineJoin='round';render();c.restore();
 }
 inputs.forEach(i=>i.oninput=()=>{start=null;draw()});
 buttons.forEach((button,i)=>button.onclick=()=>{
  if(button===buttons.at(-1)){reset();return}
  if(render===braid)colours[i]=(colours[i]+1)%8;
  if(render===carve)traces.pop();
  if(render===feather)counts++;
  if(render===stereo)counts=[1,2,0][i];
  if(render===pinhole)black=!black;
  if(render===pen){black=true;traces=[]}
  if(render===race)start=performance.now();
  if(render===crystal)stops=[];
  if(render===puzzle){
   if(!i)selected=(selected+1)%7;
   if(i===1)pieces[selected].r+=PI/4;
   if(i===2)pieces[selected].flip*=-1;
   if(i===3)black=!black;
  }
  draw();
 });
 if([carve,pen,feather,puzzle,light,crystal].includes(render)){
  cv.style.touchAction='none';let dragging=false,dx,dy;
  function pointer(e,begin){
   const rect=cv.getBoundingClientRect();x=(e.clientX-rect.left)*800/rect.width;y=(e.clientY-rect.top)*560/rect.height;
   if(render===puzzle){
    if(begin){
     const hit=[selected,...pieces.map((_,k)=>6-k)].find(k=>{path(vertices(pieces[k]));return c.isPointInPath(x,y)});
     if(hit===undefined){dragging=false;return}
     selected=hit;dx=x-pieces[hit].x;dy=y-pieces[hit].y;
    }
    pieces[selected].x=min(770,max(30,round((x-dx)/5)*5));pieces[selected].y=min(530,max(30,round((y-dy)/5)*5));
   }
   if([carve,pen,feather].includes(render)){
    if(begin){traces.push(Object.assign([[x,y]],{width:a}));if(render===feather)counts=0}
    traces.at(-1).push([x,y]);
   }
   draw();
  }
  cv.onpointerdown=e=>{if(!e.isPrimary)return;cv.setPointerCapture(e.pointerId);dragging=true;pointer(e,true)};
  cv.onpointermove=e=>{if(dragging&&e.isPrimary)pointer(e,false)};
  cv.onlostpointercapture=()=>dragging=false;
 }
 const ready=()=>{reset();root.hidden=false};
 if(root.dataset.source){image.onload=ready;image.src='/assets/'+root.dataset.source+'.webp'}else ready();
}
