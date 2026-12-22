// All coordinates are in the 864 × 576 work surface, independent of CSS width.
const W=864, H=576, tau=2*Math.PI, {sin,cos,round,abs}=Math
const t=(ja,en)=>document.documentElement.lang==='ja'?ja:en
const imageFiles={
 kokedama:'large','leaf-printing':'large','pressed-flower':'variant-1',
 'botanical-drawing':'variant-1','miniature-landscape':'variant-2',cyanotype:'large',
 'visible-mending':'variant-1',nalbinding:'variant-1'
}
function surface(w=W,h=H){
 const a=document.createElement('canvas')
 a.width=w;a.height=h
 return a.getContext('2d')
}
// Some mobile Canvas implementations still omit the filter property.
function defocus(ctx,source,radius){
 if(radius===0){ctx.drawImage(source,0,0,W,H);return}
 if('filter' in ctx){
  ctx.save();ctx.filter='blur('+radius+'px)'
  ctx.drawImage(source,0,0,W,H);ctx.restore()
 }else{
  const small=surface(round(W/(radius*1.75)),round(H/(radius*1.75)))
  small.drawImage(source,0,0,small.canvas.width,small.canvas.height)
  ctx.drawImage(small.canvas,0,0,W,H)
 }
}
function gradient(c,x,y,x2,y2,...colors){
 const g=c.createLinearGradient(x,y,x2,y2)
 colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
 return g
}
function stroke(c,x,y,u,v,color,width){
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='round'
 c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
}
function backdrop(c,...colors){
 c.fillStyle=gradient(c,0,0,W,H,...colors)
 c.fillRect(0,0,W,H)
}
function grain(c,intensity=16){
 const p=c.getImageData(0,0,W,H)
 let seed=41
 for(let i=0;i<p.data.length;i+=4){
  seed=seed*16807%2147483647
  const d=(seed/2147483647-.5)*intensity
  for(let j=0;j<3;j++)p.data[i+j]+=d
 }
 c.putImageData(p,0,0)
}
async function mount(root){
 const slug=root.dataset.sa, canvas=root.querySelector('canvas'), c=canvas.getContext('2d')
 const controls=root.querySelector('.sa-tools'), note=s=>root.querySelector('output').textContent=s
 const pic=new Image()
 if(imageFiles[slug]){
  pic.src='/assets/'+slug+'-'+imageFiles[slug]+'.webp'
  try{await pic.decode()}catch{return}
 }
 if(!c)return
 const photo=()=>c.drawImage(pic,0,0,W,H)
 let draw=()=>{}
 function button(label,action){
  const b=document.createElement('button')
  b.type='button';b.textContent=label
  b.onclick=()=>{action();draw()}
  controls.append(b)
  return b
 }
 function options(items,onChange){
  const buttons=items.map((s,i)=>button(s,()=>{
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   onChange(i)
  }))
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===0)))
 }
 function slider(name,min,max,start,change){
  const label=document.createElement('label'), el=document.createElement('input')
  el.type='range';el.min=min;el.max=max;el.value=start
  el.oninput=()=>{change(el.valueAsNumber);draw()}
  label.append(name,el);controls.append(label)
 }
 function pointer(action,drag=false){
  let prev=null,id
  canvas.classList.add('sa-touch')
  function move(e){
   if(e.pointerId!==id)return
   const b=canvas.getBoundingClientRect(), x=(e.clientX-b.left)*W/b.width, y=(e.clientY-b.top)*H/b.height
   action(x,y,prev||[x,y]);prev=[x,y];draw()
  }
  canvas.onpointerdown=e=>{
   if(!e.isPrimary)return
   id=e.pointerId;prev=null;canvas.setPointerCapture(id);move(e)
  }
  if(drag)canvas.onpointermove=move
  canvas.onlostpointercapture=()=>id=null
 }
 const undo=items=>button(t('一つ戻す','Undo'),()=>items.pop())
 switch(slug){
 case 'kokedama':{
  // Project the front half of each great circle onto the moss.
  let angle=12
  const ties=[-30,35]
  button(t('一周巻く','Wind a turn'),()=>{if(ties.length<32)ties.push(angle)})
  slider(t('巻く角度','Angle'),-75,75,angle,n=>angle=n)
  undo(ties)
  draw=()=>{
   photo()
   for(const [i,a] of [...ties,angle].entries()){
    c.save();c.translate(475,479);c.rotate(a*tau/360)
    const lean=.57*sin(a*.072)
    c.beginPath()
    for(let n=0;n<=100;n++){
     const phi=n*tau/200
     c.lineTo(192*cos(phi),192*sin(phi)*lean)
    }
    c.lineWidth=4
    if(i===ties.length){
     c.strokeStyle='#fff7dbab';c.setLineDash([9,9])
    }else{
     c.strokeStyle=gradient(c,-192,0,192,0,'#60583c','#fff2be','#88724b','#393322')
     c.shadowColor='#0a1108';c.shadowBlur=5;c.shadowOffsetY=4
    }
    c.stroke();c.restore()
   }
   note(t(ties.length+'周 ｜ 破線は次の一周','Turns: '+ties.length+' · Dashed line previews the next turn'))
  }
  break
 }
 case 'leaf-printing':{
  const pigment=surface(),mask=surface()
  pigment.drawImage(pic,0,0,W,H)
  const p=pigment.getImageData(0,0,W,H)
  for(let i=0;i<p.data.length;i+=4)p.data[i+3]=(210-p.data[i+1])*1.65
  pigment.putImageData(p,0,0)
  let color='#94512d'
  function rub(x,y,[px,py]){
   mask.save()
   mask.globalAlpha=.67
   stroke(mask,px,py,x+.1,y,color,83)
   mask.restore()
  }
  rub(535,168,[320,406]);rub(454,365,[312,224])
  button(t('横にこする','Rub across'),()=>{
   const y=56+Math.random()*465
   rub(752,y+25,[80,y])
  })
  options([t('赤土','Sienna'),t('苔','Moss'),t('炭','Charcoal')],i=>color=['#94512d','#3b6145','#353634'][i])
  button(t('新しい紙','Fresh paper'),()=>mask.clearRect(0,0,W,H))
  pointer(rub,true)
  draw=()=>{
   c.clearRect(0,0,W,H);c.drawImage(mask.canvas,0,0)
   c.globalCompositeOperation='destination-in';c.drawImage(pigment.canvas,0,0)
   c.globalCompositeOperation='destination-over';backdrop(c,'#fff9ec','#ebddc2')
   c.globalCompositeOperation='source-over'
  }
  break
 }
 case 'pressed-flower':{
  const specimens=[57,437].map(x=>{
   const tile=surface(345,580)
   tile.drawImage(pic,x,132,328,545,0,0,328,545)
   const p=tile.getImageData(0,0,345,580)
   for(let i=0;i<p.data.length;i+=4){
    const [r,g,b]=[p.data[i],p.data[i+1],p.data[i+2]]
    p.data[i+3]=Math.min(p.data[i+3],Math.max((195-g)*5,(g-b-40)*6,(b-r)*6))
   }
   tile.putImageData(p,0,0)
   return tile.canvas
  })
  let pick=0,angle=12
  const flowers=[[310,299,0,-14]]
  function place(x,y){if(flowers.length<18)flowers.push([x,y,pick,angle])}
  pointer(place)
  button(t('一輪加える','Add bloom'),()=>place(485+sin(flowers.length)*118,300))
  options([t('スミレ','Violet'),t('白い花','Daisy')],i=>pick=i)
  slider(t('次の花の傾き','Next angle'),-80,80,angle,x=>angle=x)
  undo(flowers)
  draw=()=>{
   backdrop(c,'#e7d9bc','#fffdf2','#efe3cd')
   for(const [x,y,i,a] of flowers){
    c.save();c.translate(x,y);c.rotate(a*tau/360)
    c.shadowColor='#3c2d2244';c.shadowOffsetY=5;c.shadowBlur=7
    c.drawImage(specimens[i],-136,-217,272,457);c.restore()
   }
   c.save();c.translate(775,466);c.rotate(angle*tau/360)
   c.drawImage(specimens[pick],-38,-65,76,130);c.restore()
   grain(c)
   note(t('右下は次の一輪の見本。','The lower right shows the next specimen.'))
  }
  break
 }
 case 'botanical-drawing':{
  const pencil=surface()
  let opacity=72
  button(t('下絵を外す／戻す','Hide / show study'),()=>opacity=opacity?0:72)
  button(t('消す','Erase'),()=>pencil.clearRect(0,0,W,H))
  pointer((x,y,[a,b])=>stroke(pencil,x+.1,y,a,b,'#342b22cc',4),true)
  draw=()=>{
   backdrop(c,'#fdfaf1','#ece3d1')
   c.globalAlpha=opacity/100;photo();c.globalAlpha=1
   c.drawImage(pencil.canvas,0,0)
  }
  break
 }
 case 'miniature-landscape':{
  let y=375,band=105
  const blur=surface()
  defocus(blur,pic,10)
  pointer((x,v)=>y=v,true)
  slider(t('鮮明な幅','Sharp band'),12,300,band,v=>band=v)
  button(t('奥の屋根','Far rooftops'),()=>y=124)
  button(t('手前の道','Near road'),()=>y=483)
  draw=()=>{
   const r=band/2
   c.clearRect(0,0,W,H);photo()
   c.globalCompositeOperation='destination-in'
   c.fillStyle=gradient(c,0,y-r-138,0,y+r+138,'transparent','#fff','#fff','transparent')
   c.fillRect(0,0,W,H)
   c.globalCompositeOperation='destination-over';c.drawImage(blur.canvas,0,0)
   c.globalCompositeOperation='source-over'
   note(t('奥行きを横方向の帯で近似しています。','A horizontal band approximates depth in this scene.'))
  }
  break
 }
 case 'cyanotype':{
  const plate=surface(),mask=surface()
  plate.drawImage(pic,0,0,W,H)
  const p=plate.getImageData(0,0,W,H)
  for(let i=0;i<p.data.length;i+=4)p.data[i+3]=(p.data[i+1]-57)*2.1
  plate.putImageData(p,0,0)
  let gap=3,light=65
  slider(t('露光の強さ','Exposure'),5,100,light,v=>light=v)
  slider(t('葉と紙の距離','Leaf gap'),0,20,gap,v=>gap=v)
  button(t('密着と比較','Compare with contact'),()=>{
   const input=controls.querySelectorAll('input')[1]
   input.value=gap=gap?0:12
  })
  draw=()=>{
   const q=(1-light/100)**2
   backdrop(c,'#eee7d3','#faf4e5')
   c.globalAlpha=1-q;backdrop(c,'#002041','#144e77','#071939');c.globalAlpha=1
   mask.clearRect(0,0,W,H);defocus(mask,plate.canvas,gap)
   mask.globalCompositeOperation='source-in';backdrop(mask,'#f9f1dc','#f5f1e1')
   mask.globalCompositeOperation='source-over';c.drawImage(mask.canvas,0,0)
   grain(c,24)
   note(t('明暗の模型です。露光時間は用紙の説明書を確認。','Tonal study only. Follow your paper instructions for timing.'))
  }
  break
 }
 case 'marbling':{
  // Advect boundaries as new drops displace an equal area of the bath.
  const drops=[],colors=['#1e4859','#dec697','#a0492d','#f2e8d4','#598579']
  function drop(x,y,r){
   for(const {points} of drops)for(const p of points){
    const dx=p[0]-x,dy=p[1]-y,k=Math.sqrt(1+r*r/(dx*dx+dy*dy+.001))
    p[0]=x+dx*k;p[1]=y+dy*k
   }
   drops.push({color:colors[drops.length%5],points:Array.from({length:540},(_,i)=>[x+r*cos(i*tau/540),y+r*sin(i*tau/540)])})
  }
  function start(){
   drops.length=0
   for(let i=0;i<28;i++){
    const x=(i*325)%835,y=(i*225)%551
    drop(x,y,57+17*sin(i));drop(x+8,y-4,33);drop(x+10,y,15)
   }
  }
  start()
  function rake(dir){
   for(const {points} of drops)for(const p of points){
    p[0]+=dir*145*Math.exp(-6*(1-cos((p[1]+dir*25)*tau/100)))
   }
  }
  button(t('櫛 →','Comb →'),()=>rake(1))
  button(t('← 返す','← Return'),()=>rake(-1))
  button(t('水面を戻す','Refresh bath'),start)
  pointer((x,y)=>{if(drops.length<150)drop(x,y,64)})
  draw=()=>{
   backdrop(c,'#f6efdd','#d1b891')
   for(const d of drops){
    c.beginPath()
    for(const [x,y] of d.points)c.lineTo(x,y)
    c.fillStyle=d.color;c.fill()
   }
   grain(c,12)
  }
  break
 }
 case 'bookbinding':{
  let sheets=3,index=0,back=false
  button(t('裏返す','Turn over'),()=>back=!back)
  button(t('次の紙','Next sheet'),()=>index=(index+1)%sheets)
  slider(t('重ねる枚数','Sheets'),1,8,sheets,v=>{sheets=v;index=0})
  draw=()=>{
   backdrop(c,'#8d6543','#412919')
   for(let s=sheets-1;s>=index;s--){
    c.fillStyle='#c8bfa7';c.fillRect(67-s*4,42+s*5,730,474)
    c.strokeStyle='#856e50';c.strokeRect(67-s*4,42+s*5,730,474)
   }
   const pages=back?[2+2*index,sheets*4-2*index-1]:[sheets*4-2*index,1+2*index]
   pages.forEach((n,i)=>{
    const x=67+365*i
    c.fillStyle=gradient(c,x,0,x+365,0,...(i?['#cdbfa2','#fff9ee','#f9f4e0']:['#f9f4e0','#fff9ee','#cdbfa2']))
    c.fillRect(x,42,365,474)
    c.fillStyle='#2f473d';c.textAlign='center';c.font='175px Georgia,serif'
    c.fillText(n,x+182,327)
    c.font='24px Georgia,serif';c.fillText('—   '+n+'   —',x+182,465)
   })
   grain(c)
   note(t('外から'+(index+1)+'枚目 ・ '+(back?'裏':'表')+' ・ 全'+sheets*4+'ページ','Sheet '+(index+1)+' from outside · '+(back?'back':'front')+' · '+sheets*4+' pages'))
  }
  break
 }
 case 'paper-cutting':{
  const cuts=[[245,.15,35],[132,.31,22]]
  let size=27
  button(t('切り込みを加える','Snip'),()=>cuts.push([80+Math.random()*175,Math.random()*.55,size]))
  slider(t('切り幅','Cut width'),7,45,size,v=>size=v)
  undo(cuts)
  pointer((x,y)=>{if(Math.hypot(x-432,y-288)<265)cuts.push([Math.hypot(x-432,y-288),Math.atan2(y-288,x-432),size])})
  draw=()=>{
   backdrop(c,'#214a48','#0f232a')
   const paper=surface()
   paper.translate(432,288);paper.beginPath();paper.arc(0,0,265,0,tau)
   paper.fillStyle=gradient(paper,0,-266,0,266,'#fffefa','#e9d8b1')
   paper.fill()
   paper.globalCompositeOperation='destination-out'
   for(const [r,a,s] of cuts)for(const dir of [-1,1])for(let i=0;i<8;i++){
    paper.save();paper.rotate(i*tau/8+a*dir);paper.translate(r,0)
    paper.beginPath();paper.moveTo(-s*1.7,0);paper.quadraticCurveTo(0,-s*1.6,s*1.7,0)
    paper.quadraticCurveTo(0,s*1.6,-s*1.7,0);paper.fill();paper.restore()
   }
   c.save();c.shadowColor='#0009';c.shadowBlur=17;c.shadowOffsetY=11;c.drawImage(paper.canvas,0,0);c.restore()
   grain(c)
   note(t('孤立した紙片も表示します。実物ではつなぎを残して。','Loose pieces stay visible here. Leave bridges in real paper.'))
  }
  break
 }
 case 'quilling':{
  let count=4,radius=70,pinch=58
  button(t('一枚加える','Add petal'),()=>count=count%9+1)
  slider(t('巻きの緩み','Coil release'),36,97,radius,v=>radius=v)
  slider(t('つまむ強さ','Pinch'),0,100,pinch,v=>pinch=v)
  draw=()=>{
   backdrop(c,'#fffafd','#f3e6ce')
   function coil(r,k,warm){
    c.beginPath()
    // Approximate fixed strip length: turns decrease as the outer radius grows.
    const turns=warm?6:407/r
    for(let j=0;j<=860;j++){
     const p=j/860,a=(p-1)*turns*tau,b=r*p
     const x=b*cos(a),y=b*sin(a)
     c.lineTo(x+k*r*Math.max(x/r,0)**4,y*(1-.43*k*x/r))
    }
    c.shadowColor='#52311366';c.shadowBlur=6;c.shadowOffsetY=8
    c.lineWidth=5;c.strokeStyle=warm?'#95552c':'#19454a';c.stroke()
    c.shadowColor='transparent';c.translate(0,-2)
    c.lineWidth=2;c.strokeStyle=warm?'#ffd27c':'#84cac5';c.stroke()
   }
   for(let i=0;i<count;i++){
    c.save();c.translate(W/2,H/2);c.rotate(tau*i/count-tau/4)
    c.translate(39+radius,0);coil(radius,pinch/185,false);c.restore()
   }
   c.save();c.translate(W/2,H/2);coil(36,0,true);c.restore()
   grain(c,11)
   note(t('花びら '+count+' 枚 ・ 9枚の次は1枚に戻ります','Petals: '+count+' · Restarts after nine'))
  }
  break
 }
 case 'origami-tessellation':{
  let rise=43,sun=-28
  slider(t('山の高さ','Ridge height'),3,76,rise,v=>rise=v)
  slider(t('光の角度','Light angle'),-83,83,sun,v=>sun=v)
  button(t('反対側から照らす','Reverse light'),()=>{
   controls.querySelectorAll('input')[1].value=sun=-sun
  })
  draw=()=>{
   backdrop(c,'#594534','#241e1b')
   const dx=Math.sqrt(95**2-rise**2),dy=85,shear=42
   function vertex(i,j){
    const x=(i-4)*dx+((j%2)-.5)*shear,y=(j-4)*dy,z=i%2*rise
    return [432+x*.89-y*.28,304+y*.64+x*.15-z*.58]
   }
   for(let j=0;j<8;j++)for(let i=0;i<8;i++){
    const nx=(i%2?1:-1)*rise/dx,ny=(j%2?1:-1)*shear*nx/dy
    const a=sun*tau/360
    const light=(nx*sin(a)+cos(a)-ny*.44)/Math.hypot(nx,ny,1)/1.093
    const corners=[vertex(i,j),vertex(i+1,j),vertex(i+1,j+1),vertex(i,j+1)]
    const shade=32+light*49
    c.beginPath();corners.forEach(([x,y])=>c.lineTo(x,y));c.closePath()
    c.fillStyle=gradient(c,...corners[0],...corners[2],'hsl(34 64% '+shade+'%)','hsl(45 71% '+(shade+10)+'%)')
    c.fill();c.strokeStyle='#ffe9b556';c.lineWidth=1;c.stroke()
   }
   grain(c,20)
   note(t('面の向きから明るさを計算した照明模型です。','Lighting study calculated from the orientation of each facet.'))
  }
  break
 }
 case 'sashiko':{
  // Build overlapping arcs in rows. Each arc keeps the selected stitch spacing.
  const arcs=[]
  for(let j=0;j<6;j++)for(let i=0;i<5+(j%2);i++){
   arcs.push({x:((1-j%2)+2*i)*86.4,y:155+j*83,n:arcs.length<7?15:0})
  }
  let n=15
  button(t('次の波を刺す','Stitch next wave'),()=>{const arc=arcs.find(a=>!a.n);if(arc)arc.n=n})
  slider(t('一つの弧の針数','Stitches per arc'),6,24,n,v=>n=v)
  button(t('糸を抜く','Unpick all'),()=>arcs.forEach(a=>a.n=0))
  pointer((x,y)=>{
   const distance=a=>abs(Math.hypot(a.x-x,a.y-y)-86.4)+(y>a.y?200:0)
   const arc=arcs.reduce((a,b)=>distance(a)<distance(b)?a:b)
   arc.n=arc.n===n?0:n
  })
  draw=()=>{
   backdrop(c,'#223952','#0b1f32')
   for(let x=0;x<W;x+=5)stroke(c,x,0,x,H,'#fff1',1.3)
   for(let y=0;y<H;y+=5)stroke(c,0,y,W,y,'#0003',1.5)
   for(const a of arcs){
    c.beginPath();c.arc(a.x,a.y,86.4,Math.PI,tau);c.strokeStyle='#dfe4d76b';c.lineWidth=2;c.stroke()
    if(!a.n)continue
    c.save()
    const unit=Math.PI*86.4/a.n
    c.setLineDash([unit*.61,unit*.39])
    c.lineDashOffset=-unit*.18
    c.lineCap='butt';c.strokeStyle='#020c13';c.lineWidth=7;c.stroke()
    c.strokeStyle='#f8ebc9';c.lineWidth=5;c.stroke()
    c.restore()
   }
   grain(c,18)
   note(t('刺した針数 ','Total stitches: ')+arcs.reduce((sum,a)=>sum+a.n,0))
  }
  break
 }
 case 'visible-mending':{
  let cx=265,cy=138,w=215,thread='#febf61'
  pointer((x,y)=>{cx=x;cy=y},true)
  button(t('破れの中心へ','Center on tear'),()=>{cx=488;cy=97})
  slider(t('布幅','Patch width'),105,363,w,v=>w=v)
  options([t('山吹','Gold'),t('生成り','Cream'),t('朱','Vermilion')],i=>thread=['#febf61','#fff8e6','#f06746'][i])
  draw=()=>{
   photo()
   const x=cx-w/2,y=cy-90
   c.save();c.translate(x,y)
   c.shadowColor='#050d1cd9';c.shadowBlur=11;c.shadowOffsetY=5
   c.drawImage(pic,428,336,340,208,0,0,w,180)
   c.shadowColor='transparent'
   for(let k=0;k<3;k++){
    c.strokeStyle=[thread,'#0006','#fff5'][k];c.lineWidth=[5,2,1.5][k]
    c.setLineDash([17,9]);c.strokeRect(15,16+[0,3,-2][k],w-30,148)
   }
   c.restore()
   const safe=x+15<406&&x+w-15>568&&y+16<45&&y+164>147
   note(safe?t('縫い目がほつれを囲みました。','The seam surrounds the worn area.'):t('上のほつれを囲めるように位置と幅を変えてみよう。','Adjust width and placement around the upper fray.'))
  }
  break
 }
 case 'nalbinding':{
  let width=8,loops=24,x=410,y=202,zoom=2
  pointer((u,v)=>{x=u;y=v},true)
  button(t('拡大率を替える','Change magnification'),()=>zoom=zoom===2?3:2)
  slider(t('10目の幅（cm）','Width of 10 loops (cm)'),3,16,width,v=>width=v)
  slider(t('編む目数','Loop count'),10,60,loops,v=>loops=v)
  draw=()=>{
   photo()
   const u=Math.min(Math.max(x,125),739),v=Math.min(Math.max(y,125),451)
   c.save();c.beginPath();c.arc(u,v,118,0,tau);c.clip()
   c.translate(u,v);c.scale(zoom,zoom);c.translate(-x,-y);photo();c.restore()
   c.strokeStyle='#fbf4d9';c.lineWidth=6;c.stroke()
   c.fillStyle='#17271efa';c.fillRect(0,476,864,100)
   c.fillStyle='#faf5e7';c.font='44px Georgia,serif';c.textAlign='center'
   c.fillText(width+' cm   ÷   10   ×   '+loops+'   ≈   '+(width*loops/10).toFixed(1)+' cm',432,543)
   note(t('同じ力加減で編んだ一段の概算。画像の実寸とは異なります。','Estimated row width at constant tension. The illustration is not to scale.'))
  }
  break
 }
 case 'loom-weaving':{
  const colors=['#b34629','#ecc284','#31545b']
  let hue=0,twill=false
  const rows=[]
  function pass(){
   if(rows.length<23)rows.push({color:colors[hue],twill})
  }
  for(let i=0;i<8;i++)pass()
  button(t('杼を一回通す','Pass shuttle'),pass)
  options([t('茜','Madder'),t('麦','Straw'),t('藍','Indigo')],i=>hue=i)
  options([t('平織り','Plain'),t('綾織り','Twill')],i=>twill=!!i)
  undo(rows)
  draw=()=>{
   backdrop(c,'#674830','#261a15')
   function warp(x,y,end){
    stroke(c,x,y,x,end,gradient(c,x-9,0,x+9,0,'#a3825b','#fff2d6','#c2a682','#594334'),18)
   }
   for(let i=0;i<31;i++)warp(72+24*i,0,H)
   rows.forEach(({color,twill},j)=>{
    const y=552-24*j
    stroke(c,67,y,797,y,gradient(c,0,y-11,0,y+11,'#190f09',color,color,'#301810'),22)
    for(let i=0;i<31;i++){
     if(twill?(i+j)%4<2:(i+j)%2)warp(72+24*i,y-5,y+5)
    }
    if(j){
     c.strokeStyle=color;c.lineWidth=16;c.beginPath()
     c.arc(j%2?796:68,y+12,12,-tau/4,tau/4,j%2===0);c.stroke()
    }
   })
   grain(c,24)
   note(t('織った段数 ','Rows: ')+rows.length+' / 23 '+(rows.length===23?t('完成','Complete'):rows.length%2?'←':'→'))
  }
  break
 }
 default:return
 }
 draw()
 root.hidden=false
 root.dataset.saReady='true'
}
for(const root of document.querySelectorAll('.sa-work'))mount(root)
