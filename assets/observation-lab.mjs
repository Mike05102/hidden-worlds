const W=864,H=500,cl=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
const pts=(c,arr,fill,stroke,width=1)=>{c.beginPath();arr.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}};
const path=(c,a,color,n=2)=>{c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineCap='round';c.lineJoin='round';c.lineWidth=n;c.strokeStyle=color;c.stroke();};
const disk=(c,x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=f;c.fill();};
const soft=(c,x,y,r,a,b)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g;};
const field=(c,a,b)=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);};
function leaf(c,x,y,s,colors,d=1){
 c.save();c.translate(x,y);c.scale(s,s);
 c.beginPath();c.moveTo(0,143);c.bezierCurveTo(-150,30,-115,-96,0,-158);c.bezierCurveTo(125,-104,150,17,0,143);c.closePath();
 if(colors[0]){c.fillStyle=colors[0];c.fill();}
 if(colors[1]){c.strokeStyle=colors[1];c.lineWidth=2.2;c.stroke();}
 path(c,[[0,159],[1,105],[0,42],[0,-40],[0,-150]],colors[2],3);
 for(let i=0;i<8;i++){const y1=113-i*29,sx=Math.sin(Math.PI*(i+1)/10)*87;for(const z of [-1,1]){path(c,[[0,y1],[z*sx*.57,y1-25],[z*sx,y1-44]],colors[2],d);if(d>1)for(let k=0;k<3;k++)path(c,[[z*sx*(.3+k*.2),y1-15-k*8],[z*sx*(.46+k*.17),y1-34-k*10]],colors[2],.7);}}
 c.restore();
}
function landscape(c,h,shift=0){
 field(c,'#b3c1ad','#455846');
 c.fillStyle=soft(c,640,95,345,'#e7debc','#bbc5ae00');c.fillRect(0,0,W,H);
 for(const [i,color] of ['#99ac9a','#6f8775','#4f725c','#355544'].entries()){
  const y=h+i*27,m=shift*(i+1)*.22;
  pts(c,[[-150,y+20],[95+m,y-62],[214+m,y-22],[344+m,y-102+i*12],[439+m,y-44],[532+m,y-78+i*8],[680+m,y-14],[795+m,y-47],[W+150,y], [W+150,H],[-150,H]],color);
 }
}
function grain(c,n=650){for(let k=0;k<n;k++){const x=(k*1297.97)%W,y=(k*697.43)%H;c.fillStyle=k%2?'#513b2011':'#fff6d527';c.fillRect(x,y,1.25,1.25);}}
const scenes={
 kokedama(c,a,b,s,im){if(im.naturalWidth)c.drawImage(im,0,0,W,H);else field(c,'#687552','#18271b');c.fillStyle='rgba(12,24,17,'+(a*.34)+')';c.fillRect(0,0,W,H);c.fillStyle=soft(c,95+b*690,176,400,'rgba(255,239,185,'+(.17+a*.15)+')','#ffedbb00');c.fillRect(0,0,W,H);
  // A tactile weighing vignette: the same moss ball stays in view, its relative weight marker shifts.
  const y=68+a*96;path(c,[[721,70],[721,220]],'#d9e5cdd9',2);for(let i=0;i<7;i++)path(c,[[712,70+i*25],[730,70+i*25]],'#edf1dcac',1);disk(c,721,y,8,'#f6e0a1');},
 'leaf-printing'(c,a,b,s){field(c,'#ddd0ac','#c2ab87');grain(c);
  c.fillStyle='#fbf1d6';c.fillRect(197,32,470,435);
  c.save();c.globalAlpha=.14;leaf(c,432,241,1.26,[null,'#a7814d','#9d8452']);
  c.restore();c.save();c.beginPath();if(b>.01)c.rect(190,34,490,434*b);for(const k of s.rub)c.arc(k[0],k[1],k[2],0,6.284),c.moveTo(k[0]+k[2],k[1]);c.clip();
  leaf(c,432,241,1.26,['#6a7b37','#4f672b','#e8dc9f'],1.2+a*2.3);grain(c,1100);c.restore();},
 'pressed-flower'(c,a,b){field(c,'#caa67b','#e8d4a7');grain(c);c.fillStyle='#f7e9cb';c.fillRect(138,27,588,438);const x=287+a*265,y=181;
  path(c,[[x+14,393],[x-8,323],[x-45,280],[x,y]],'#5c6d36',4);
  for(const [dx,dy,rot] of [[32,306,-.75],[-57,285,1.1]]){c.save();c.translate(x+dx,dy);c.rotate(rot);c.beginPath();c.ellipse(0,0,14,48,0,0,6.29);c.fillStyle='#63723e';c.fill();c.restore();}
  for(let i=0;i<8;i++){const angle=i*Math.PI/4+.45;c.save();c.translate(x,y);c.rotate(angle);c.beginPath();c.ellipse(0,-36-19*b,15+12*b,41+9*b,.15*Math.sin(i),0,6.29);const g=c.createLinearGradient(0,0,0,-83);g.addColorStop(0,'#7e4648');g.addColorStop(1,i%2?'#d59c78':'#c9826e');c.fillStyle=g;c.fill();c.restore();}
  disk(c,x,y,18,'#7d5435');for(let j=0;j<30;j++)disk(c,x+Math.cos(j*2.4)*((j*7)%16),y+Math.sin(j*2.4)*((j*7)%14),1.5,'#e8b368');},
 'botanical-drawing'(c,a,b){field(c,'#f4edd7','#c9b791');grain(c);c.fillStyle='#faf1db';c.fillRect(173,22,518,455);
  const g=c.createLinearGradient(263+a*240,150,310+(1-a)*270,335);g.addColorStop(0,'#93a66c');g.addColorStop(.58,'#586e43');g.addColorStop(1,'#2f523c');leaf(c,433,244,1.3,[g,'#394c36','#e4e1a6'],b>0.45?2:1);
  c.globalAlpha=b*.75;leaf(c,433,244,1.3,[null,'#151e19','#65854e'],2.4);c.globalAlpha=1;},
 'miniature-landscape'(c,a,b){landscape(c,137+80*b);pts(c,[[420,260],[493,260],[430,320],[495,380],[572,500],[288,500],[316,409],[364,358],[348,326]],'#a6a47b');
  const rock=220+a*410, y=392-43*b, sh=110-45*b; c.fillStyle=soft(c,rock+18,y+20,sh*1.65,'#141f1da0','#15201c00');c.fillRect(rock-300,y-120,600,260);
  pts(c,[[rock-sh,y+30],[rock-sh*.7,y-sh*.46],[rock-sh*.12,y-sh*.73],[rock+sh*.65,y-sh*.42],[rock+sh,y+21],[rock+sh*.6,y+52]],'#575f51');
  pts(c,[[rock-sh*.7,y-sh*.46],[rock-sh*.12,y-sh*.73],[rock+sh*.65,y-sh*.42],[rock+sh*.32,y],[rock-sh*.46,y+9]],'#878a70');grain(c);},
 stereoscopy(c,a,b){const shift=(a-.5)*220;landscape(c,147,shift);
  const pillar=(x,f)=>{c.globalAlpha=f;pts(c,[[x-13,110],[x+13,110],[x+20,451],[x-20,451]],'#352c21');path(c,[[x-9,136],[x-9,425]],'#b19872',3);c.globalAlpha=1;};
  pillar(355+shift,b*.12+.88);if(b>.08)pillar(355-shift,b*.43);
  const far=657+shift*.16;path(c,[[far,176],[far-4,207],[far+13,207]],'#b8bc99',4);if(b>.08)path(c,[[657-shift*.16,176],[653-shift*.16,207],[670-shift*.16,207]],'#d4ad9a90',3);},
 'dip-pen-lettering'(c,a,b,s){field(c,'#f5ead0','#cfb98b');grain(c);for(let i=0;i<4;i++)path(c,[[79,150+i*73],[785,150+i*73]],'#9b896d40',1);
  const draw=arr=>{for(let i=1;i<arr.length;i++){const [x,y]=arr[i],[p,q]=arr[i-1], theta=Math.atan2(y-q,x-p);path(c,[[p,q],[x,y]],'#262b21',1.1+Math.abs(Math.sin(theta-Math.PI*a))*(5+15*b));}};
  const exemplar=[];for(let j=0;j<130;j++){let x=190+j*3.65,y=280+53*Math.cos(j*.137)+24*Math.sin(j*.27);exemplar.push([x,y]);}draw(exemplar);s.strokes.forEach(draw);},
 'pinhole-camera'(c,a,b){field(c,'#2d3337','#131614');const scene=(x,y,w,h,inverted)=>{
  c.save();c.translate(x+w/2,y+h/2);if(inverted){c.rotate(Math.PI);c.filter='blur('+(a*6).toFixed(1)+'px)';c.globalAlpha=.16+a*.83;}
  c.fillStyle='#9bb5a2';c.fillRect(-w/2,-h/2,w,h);pts(c,[[-w/2,h*.26],[0,-h*.29],[w/2,h*.19],[w/2,h/2],[-w/2,h/2]],'#566e4e');
  c.fillStyle='#c3764d';c.fillRect(-w*.23,0,w*.3,h*.31);pts(c,[[-w*.25,0],[-w*.07,-h*.2],[w*.09,0]],'#513e31');disk(c,w*.29,-h*.29,w*.062,'#eddc9b');c.restore();};
  scene(46,103,304,287,false);const w=178+170*b,h=w*.78;
  c.fillStyle=soft(c,433,245,56,'#e5d0a475','#f1f9dd00');c.fillRect(371,183,124,124);disk(c,433,245,2+a*9,'#ffe9ad');
  scene(633-w/2,245-h/2,w,h,true);
  path(c,[[350,103],[433,245],[633+w/2,245+h/2]],'#e2bd7a30',1);path(c,[[350,390],[433,245],[633+w/2,245-h/2]],'#e2bd7a30',1);
 },
 'tangram-design'(c,a,b,s){field(c,'#ece4cb','#c8b998');grain(c);const ox=503,oy=265;
  pts(c,[[298,276],[407,166],[408,279]],'#748572');pts(c,[[407,166],[509,166],[408,279]],'#37584b');pts(c,[[408,279],[511,279],[449,349]],'#526b60');pts(c,[[511,279],[570,218],[605,251],[550,309]],'#918b61');pts(c,[[570,218],[605,188],[605,251]],'#647e63');pts(c,[[449,349],[511,279],[511,350]],'#a9a06f');
  pts(c,[[ox-58,oy-61],[ox+44,oy-61],[ox+7,oy+1]],null,'#3149398c',2);
  let x=104+a*655, y=s.py??(284-a*23), ang=(b-.5)*Math.PI*2;
  if(Math.abs(x-ox)<23&&Math.abs(y-oy)<30&&Math.abs(b-.5)<.12){x=ox;y=oy;ang=0;s.root.dataset.state='aligned';}else delete s.root.dataset.state;
  c.save();c.translate(x,y);c.rotate(ang);c.shadowColor='#38281455';c.shadowBlur=14;c.shadowOffsetY=6;pts(c,[[-58,-61],[44,-61],[7,1]],'#c0884c');c.restore();},
 'motorcycle-gymkhana'(c,a,b){field(c,'#414849','#1c262a');for(let i=0;i<22;i++){const y=i*23;path(c,[[170,y],[700,y]],'#f0f9ed0d');}
  const cones=[[213,135],[349,247],[503,136],[637,247],[490,365],[320,363]];
  const route=(far)=>[[122,175],[241,far?63:94],[287,164],[315,284],[420,far?302:271],[468,198],[501,79],[594,104],[665,192],[700,323],[582,397],[454,412],[326,399],[248,321],[171,245],[122,175]];
  for(const [x,y] of cones){c.fillStyle=soft(c,x+4,y+9,26,'#12201d','#12201d00');c.fillRect(x-25,y-22,70,70);pts(c,[[x,y-14],[x+12,y+10],[x-12,y+10]],'#d0804f');path(c,[[x-7,y+4],[x+7,y+4]],'#ebdbc7',3);}
  for(const [n,line] of [route(false),route(true)].entries()){c.globalAlpha=n?b:1-b*.53;path(c,line,n?'#a7c0ad':'#efc589',3);c.globalAlpha=1;
   if(n&&b<.15)continue;const z=a*(line.length-1),i=Math.min(line.length-2,Math.floor(z)),f=z-i,[x,y]=line[i],[u,v]=line[i+1];disk(c,x+(u-x)*f,y+(v-y)*f,7,n?'#e6f3d6':'#ffeeaa');}
 }
};
for(const root of document.querySelectorAll('[data-obs]')){
 const slug=root.dataset.obs, scene=scenes[slug];if(!scene)continue;
 const can=root.querySelector('canvas'),ctx=can.getContext('2d');if(!ctx)continue;
 const panel=root.querySelector('.obs-controls'),a=root.querySelector('[data-obs-a]'),b=root.querySelector('[data-obs-b]'),im=root.querySelector('img');
 const s={rub:[],strokes:[],root},initial=[a.value,b.value];let active=null,queued=false;
 const paint=()=>{queued=false;scene(ctx,+a.value/100,+b.value/100,s,im);};
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(paint);}};
 const write=(el,n)=>{el.value=Math.round(cl(n)*100);};
 const move=(e,down)=>{const r=can.getBoundingClientRect();if(!r.width||!r.height)return;const x=cl((e.clientX-r.left)/r.width),y=cl((e.clientY-r.top)/r.height);
  if(slug==='leaf-printing'){if(s.rub.length<1500)s.rub.push([x*W,y*H,34+Number(a.value)*.57]);}
  else if(slug==='dip-pen-lettering'){if(down)s.strokes.push([[x*W,y*H]]);else if(s.strokes.at(-1)?.length<950)s.strokes.at(-1).push([x*W,y*H]);}
  else if(slug==='tangram-design'){s.py=y*H;write(a,(x*W-104)/655);}
  else {write(a,x);if(e.shiftKey)write(b,y);}
  schedule();
 };
 can.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;active=e.pointerId;can.setPointerCapture(active);move(e,true);});
 can.addEventListener('pointermove',e=>{if(e.pointerId===active)move(e,false);});
 for(const key of ['pointerup','pointercancel','lostpointercapture'])can.addEventListener(key,e=>{if(e.pointerId===active)active=null;});
 for(const x of [a,b])x.addEventListener('input',schedule);
 root.querySelector('button').addEventListener('click',()=>{[a.value,b.value]=initial;s.rub.length=0;s.strokes.length=0;delete s.py;delete root.dataset.state;schedule();});
 im.addEventListener('load',schedule);can.hidden=false;panel.hidden=false;paint();
}
