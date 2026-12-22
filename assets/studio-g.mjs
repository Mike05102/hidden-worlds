if(!document.querySelector('.sg')){}else if(document.querySelector('.sg').dataset.event==='lunar-observing'){
 await import('./moon-phase.mjs');
}else{
const root=document.querySelector('.sg'), canvas=root.querySelector('canvas'), c=canvas.getContext('2d')
const controls=[...root.querySelectorAll('input')], button=root.querySelector('button')
const t=(ja,en)=>document.documentElement.lang==='ja'?ja:en
const report=s=>{const out=root.querySelector('output');if(out.textContent!==s)out.textContent=s}
const {sin,cos,PI,sqrt,abs,round,atan2}=Math, tau=2*PI
const photo=new Image()
function path(points,color,width=0){
 c.beginPath()
 for(const [x,y] of points)c.lineTo(x,y)
 if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 else{c.closePath();c.fillStyle=color;c.fill()}
}
function oval(x,y,w,h,color,stroke=0){
 c.beginPath();c.ellipse(x,y,w,h,0,0,tau)
 if(stroke){c.lineWidth=stroke;c.strokeStyle=color;c.stroke()}
 else{c.fillStyle=color;c.fill()}
}
function gradient(y,h,...colors){
 const g=c.createLinearGradient(0,y,0,y+h)
 colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
 return g
}
function box(x,y,w,h,color,r=0){
 c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function noise(seed){
 return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
function grain(n,strength){
 const rng=noise(9)
 c.fillStyle='rgba(255,255,255,'+strength+')'
 for(let i=0;i<n;i++)c.fillRect(rng()*640,rng()*450,rng()*3,1)
}
function at(x,y,angle,draw){
 c.save();c.translate(x,y);c.rotate(angle);draw();c.restore()
}
let frame,zoom=false
const strokes=[]
let paper
function ink(absorb,nib){
 if(!paper){
 const rng=noise(342)
 box(0,0,640,450,gradient(0,450,'#e9e1cf','#fffef2','#f5ebdc'))
 for(let y=82;y<450;y+=90)box(0,y,640,1.6,'#749cbe99')
 box(64,0,2,450,'#e89589')
 grain(13000,.38)
 paper=document.createElement('canvas')
 paper.width=canvas.width;paper.height=canvas.height
 paper.getContext('2d').drawImage(canvas,0,0)
 }
 c.drawImage(paper,0,0,640,450)
 const rng=noise(940)
 const sample=Array.from({length:500},(_,i)=>[83+i,142+sin(i*.055)*24+sin(i*.021)*8])
 const wet=absorb/100
 for(const points of [sample,...strokes]){
  for(let i=0;i<points.length;i++){
   const [x,y]=points[i], r=nib*(.65+.28*sin(i*.046)) + wet*3
   const prev=points[i-1]||[x+.1,y]
   for(let j=0;j<6;j++){
    const theta=rng()*tau,d=r+wet*wet*rng()*19
    path([[x,y],[x+d*cos(theta),y+d*sin(theta)]],'#1d38aa33',rng()*2)
   }
   path([prev,[x,y]],'#233ca955',r*2+wet*6)
   path([prev,[x,y]],'#132579cb',r*1.85)
  }
 }
 report(t('同じ筆跡で比べよう。上段は見本。','Compare the same strokes. The top line is a sample.'))
}
function moon(age){
 const a=age*tau/29.53
 box(0,0,640,450,'#000')
 c.save()
 c.translate(320,225);c.scale(zoom?2.7:1,zoom?2.7:1)
 if(zoom)c.translate(55,-118)
 c.drawImage(photo,-253,-245,505,480)
 // Project the solar terminator onto a sphere, keeping faint earthshine.
 for(let y=-210;y<=210;y+=.5){
  const edge=sqrt(210**2-y*y),cut=edge*cos(a)*(a<PI?1:-1)
  c.fillStyle='#000000ee'
  c.fillRect(a<PI?-edge-3:cut,y,(a<PI?edge+cut:edge-cut)+3,.5)
 }
 c.restore()
 button.textContent=zoom?t('全体を見る','Show full disc'):t('ティコを拡大','Zoom to Tycho')
 report(t('照らされる割合 ','Illuminated ')+round(50*(1-cos(a)))+'% · '+t('満月写真に重ねた影。地形の陰影は固定。','Shadow on a full Moon photo. Terrain shading stays fixed.'))
}
function bike(pos,mass){
 c.drawImage(photo,0,-200,640,698)
 const front=280*640/520,rear=426*640/520,x=front+(rear-front)*pos/100
 const load=round(mass*(1-pos/100)),back=mass-load
 for(const [x,y,n] of [[front,411,load],[rear,318,back]]){
  oval(x,y,10,5,'#fcdd74')
  box(x-7,y-n*1.8,14,n*1.8,'#ffe482dd',5)
  box(x-40,y-n*1.8-43,80,36,'#142727ee',7)
  c.fillStyle='#fff';c.font='bold 21px sans-serif';c.textAlign='center';c.fillText(n+' kg',x,y-n*1.8-18)
 }
 c.setLineDash([7,6]);path([[x,0],[x,425]],'#fff',2);c.setLineDash([])
 oval(x,62,15,15,'#ffd855');oval(x,62,16,16,'#18302e',3)
 report(t('前輪 ','Front ')+(100-pos)+'% · '+t('後輪 ','Rear ')+pos+'% · '+(pos>=90?t('軽くなった！','Front unloaded!'):t('黄色い点を右へ','Move the gold dot right')))
}
// Illustrative plan-view fade projected onto a photographed fairway.
function disc(angle,wind,p){
 c.drawImage(photo,-20,0,680,453)
 const spot=u=>[320+u*6*angle+wind*13*u*u-105*u**4,420-215*u-50*sin(PI*u)]
 oval(320,205,21,7,'#142416',7);oval(320,205,21,7,'white',3)
 const points=Array.from({length:121},(_,i)=>spot(i*p/120))
 path(points,'#2a191b88',6);path(points,'#ffbc50',3)
 const [x,y]=spot(p),size=39-30*p
 oval(x,420-215*p,size,5,'#10101077')
 at(x,y,.12-p**4*.45,()=>{
  oval(0,0,size,size*.24,'#b53d14');oval(0,-3,size,size*.23,'#ff8c35');oval(0,-4,size*.84,size*.15,'#ffda83',1.5)
 })
 const offset=spot(1)[0]-320
 report(abs(offset)<=21?t('輪の中へ！風を変えてもう一投。','In the ring! Try a different wind.'):offset>0?t('右に外れた。左を狙おう。','Wide right. Aim left.'):t('左に流れた。右を狙おう。','Faded left. Aim right.'))
}
function board(pop,delay,p){
 box(0,0,640,450,gradient(0,450,'#16202b','#576372','#283041'))
 box(0,356,640,94,gradient(356,94,'#c49772','#895338'))
 const rng=noise(4)
 for(let i=0;i<700;i++)box(rng()*640,356+rng()*94,rng()*100,.8,'#451c101b')
 box(360,263,280,93,'#7c493f')
 box(360,268,280,78,gradient(268,78,'#efe2c7','#bea88a'))
 for(let i=0;i<35;i++)box(360,268+rng()*78,280,1,'#71543042')
 box(355,260,285,9,'#dc6a48',3);grain(6700,.09)
 const height=pop*2.45,angle=(delay-145)/240
 const clears=height*.90>96+Math.max(0,-angle*65)
 const level=abs(angle)<.22
 const flight=clears?(1+sqrt(1-96/height))/2:.44
 const u=Math.min(flight,p),x=100+425*u
 const tilt=-Math.min(u*7,1)*Math.max(angle,1-u*500/delay)
 // Stop when the lower wheel makes contact with the top.
 const y=Math.min(334-height*4*u*(1-u),clears&&u>.5?238-50*abs(sin(tilt)):334)
 oval(x,clears&&x>360?259:355,76-27*sin(PI*u),6,'#1e130d55')
 at(x,y,tilt,()=>{
  for(const side of [-1,1]){
   box(50*side-6,0,12,16,'#b0b6b6')
   oval(50*side,13,9,9,'#efe4ca');oval(50*side,13,4,4,'#354041')
  }
  const deck=[[-81,-10],[-62,-1],[62,-1],[81,-10]]
  for(const [dy,color,w] of [[4,'#bc552e',7],[2,'#ebbc79',5],[-1,'#101724',5]]){
   path(deck.map(([x,y])=>[x,y+dy]),color,w)
  }
  for(const n of [-54,-46,46,54])oval(n,-3,1.6,1.6,'silver')
 })
 report(!clears?t('段差に当たった。もっと強く。','Short of the lip. Pop harder.'):level?t('水平に着地！','Level landing!'):angle>0?t('前が高い。早めに送ろう。','Nose high. Slide earlier.'):t('前が低い。少し待とう。','Nose low. Wait a moment.'))
}
function drift(slip,lock,p){
 box(0,0,640,450,'#303f43')
 const course=[[75,360],[267,360]]
 for(let i=0;i<=90;i++)course.push([267+210*sin(i*PI/180),150+210*cos(i*PI/180)])
 course.push([477,36])
 path(course,'#d5d3ca',146);c.setLineDash([26,26]);path(course,'#da603c',146);c.setLineDash([])
 path(course,'#222832',122);grain(17500,.12)
 for(const x of [423,531])box(x-8,62,16,50,'#ffca4b',3)
 // Integrate heading and velocity separately. Excess yaw tightens the arc.
 let x=75,y=360,heading=0,beta=0
 const marks=[[],[]]
 for(let i=0;i<round(598*p);i++){
  const turning=i>=192&&i<522
  beta+=((turning?slip*PI/180:0)-beta)*.05
  heading-=turning?(1+Math.tanh((slip-lock-10)/34)*.38)/210:0
  x+=cos(heading);y+=sin(heading)
  for(let j=0;j<2;j++)marks[j].push([x+(j?15:-15)*sin(heading+PI-beta),y+(j?15:-15)*cos(heading-beta)])
 }
 for(const m of marks)path(m,'#080914',5)
 at(x,y,heading-beta,()=>{
  box(-39,-19,79,42,'#0009',10)
  for(const Y of [-20,20])at(23,Y,lock*PI/180,()=>box(-9,-4,18,8,'#0c1013',2))
  box(-38,-18,76,36,gradient(-18,36,'#165db5','#79edff','#2289cb','#102e7e'),8)
  box(-26,-15,40,30,'#0c223b',6);box(-17,-14,21,28,'#4aa2eb',3)
  box(-38,-21,6,42,'#16141c',2)
  for(const Y of [-13,9]){box(31,Y,6,5,'#fff6bd');box(-34,Y,3,5,'#ff4337')}
 })
 if(p>=1)report(abs(x-477)<37&&y<115?t('ゲート通過！','Through the gate!'):x<477?t('内へ巻いた。逆ハンドルを増やす。','Too tight. Add opposite lock.'):t('外へ膨らんだ。逆ハンドルを減らす。','Ran wide. Reduce opposite lock.'))
 else report(t('走行中…','On track…'))
}
function kite(wind,line){
 // Equilibrium of a light kite under steady lift, drag and weight.
 const lift=.13*wind**2,drag=.055*wind**2
 const theta=Math.max(0,atan2(lift-.62-.004*line,drag))
 const height=line*sin(theta),x=89+line*12*cos(theta),y=373-height*9
 box(0,0,640,450,gradient(0,420,'#13568a','#62bbdf','#fff0d5'))
 const rng=noise(7)
 for(let i=0;i<170;i++){
  const u=rng()*850-70
  oval(u,220+40*sin(u/110)+rng()*36,18+rng()*60,rng()*14,'#ffffff17')
 }
 box(0,399,640,51,gradient(399,51,'#416e81','#dcdccb','#c29362'))
 grain(4000,.15)
 const tail=Array.from({length:90},(_,i)=>[x+i*1.45,y+43+i*.65+12*sin(i*.1)])
 path(tail,'#ac3727',2)
 for(let i=8;i<90;i+=10)at(...tail[i],cos(i*.1),()=>path([[-5,-7],[5,7],[6,-7],[-5,7]],i%20===8?'#ffd259':'#c03d30'))
 path([[28,403],[x,y]],'#fff',2)
 at(x,y,-.24,()=>{
  const corners=[[0,-49],[42,-9],[0,50],[-42,-9],[0,-49]]
  const colors=['#fdc24c','#b83432','#ed6a32','#fff6c8']
  for(let i=0;i<4;i++){
   path([[0,0],corners[i],corners[i+1]],colors[i])
   path([corners[i],[0,0]],'#71341da8',1.4)
  }
  path(corners,'#922a24',2)
 })
 report(theta?t('高さ 約 ','Height ≈ ')+height.toFixed(1)+' m · '+t('糸の角度 ','Line angle ')+round(theta*180/PI)+'°':t('風が足りず地面に。','Grounded in light wind.'))
}
function swing(length,_,p){
 box(0,0,640,450,gradient(0,450,'#0e121e','#354157','#111727'))
 const period=PI*sqrt(length/981),angle=.52*cos(PI*p*4/period)
 for(let i=0;i<9;i++)oval(114+52*i,28,8,8,round(p*8)===i?'#fffdb2':'#526575')
 path([[135,80],[320,104],[505,80]],'#ff9347',4)
 for(const x of [135,505])oval(x,80,14,14,'#ff9347',4)
 const r=length*5
 const arc=Array.from({length:90},(_,i)=>[320+r*sin(i*.012-.54),104+r*cos(i*.012-.54)])
 path(arc,'#e1a47b69',2)
 at(320,104,angle,()=>{
  path([[0,0],[0,r]],'#ffb04f',3)
  at(0,r,-2*angle,()=>{
   oval(0,0,53,53,'#0b0e1c');c.clip()
   c.drawImage(photo,186,171,935,935,-52,-52,104,104)
  })
 })
 const bpm=round(60/period)
 report(bpm+' BPM · '+(abs(bpm-120)<=2?t('拍がそろった！','In sync!'):bpm<120?t('ゆっくり。短くしてみよう。','Slow. Try shorter.'):t('速い。長くしてみよう。','Fast. Try longer.')))
}
const draw={
 'fountain-pen-ink-swatches':ink,'lunar-observing':moon,'bicycle-trials':bike,'disc-golf':disc,
 fingerboarding:board,'indoor-rc-drift':drift,'kite-flying':kite,'yo-yo-tricks':swing
}[root.dataset.event]
function render(p=1){
 const values=controls.map(input=>{
  input.previousElementSibling.textContent=input.value+input.dataset.unit
  return +input.value
 })
 c.setTransform(2,0,0,2,0,0);c.lineCap='round';c.lineJoin='round'
 draw(values[0],values[1],p)
}
if(canvas.dataset.src){
 photo.src=canvas.dataset.src
 await photo.decode()
}
controls.forEach(input=>input.oninput=()=>{cancelAnimationFrame(frame);render()})
if(button)button.onclick=()=>{
 cancelAnimationFrame(frame)
 if(draw===moon){zoom=!zoom;render();return}
 if(draw===ink){strokes.length=0;render();return}
 const duration=draw===swing?4000:draw===board?1400:2100
 const start=performance.now()
 function tick(now){
  const p=Math.max(0,Math.min(1,(now-start)/duration))
  render(p)
  if(p<1)frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
}
if(draw===ink){
 function mark(e){
  const r=canvas.getBoundingClientRect()
  const point=[(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*450/r.height]
  const line=strokes.at(-1),prev=line.at(-1)
  if(prev&&Math.hypot(point[0]-prev[0],point[1]-prev[1])<2)return
  line.push(point)
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>render())
 }
 canvas.onpointerdown=e=>{
  if(!e.isPrimary)return
  canvas.setPointerCapture(e.pointerId);strokes.push([]);mark(e)
 }
 canvas.onpointermove=e=>{if(e.isPrimary&&canvas.hasPointerCapture(e.pointerId))mark(e)}
}
render()

}
