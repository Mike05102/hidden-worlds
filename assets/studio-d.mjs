const W=900, H=600, tau=Math.PI*2
const t=(ja,en)=>document.documentElement.lang.startsWith('ja') ? ja : en
const layer=()=>{
  const c=document.createElement('canvas')
  c.width=W
  c.height=H
  return c.getContext('2d')
}
function random(seed) {
  return ()=> (seed=seed*16807%2147483647)/2147483647
}
function sheet(ctx,color) {
  ctx.fillStyle=color
  ctx.fillRect(0,0,W,H)
  const rand=random(233)
  ctx.fillStyle='#512d1322'
  for(let i=0;i<9000;i++)ctx.fillRect(rand()*W,rand()*H,rand()*4,.8)
}
function stroke(ctx,points,width,color) {
  ctx.beginPath()
  for(const p of points)ctx.lineTo(...p)
  ctx.strokeStyle=color
  ctx.lineCap=ctx.lineJoin='round'
  ctx.lineWidth=width
  ctx.stroke()
}
function bench(section) {
  const canvas=section.querySelector('canvas'), c=canvas.getContext('2d')
  const tray=section.querySelector('.press-tray')
  function button(label,act) {
    const b=document.createElement('button')
    b.type='button'
    b.textContent=label
    b.onclick=act
    tray.append(b)
    return b
  }
  function choice(labels,act,start=0) {
    const buttons=labels.map((label,i)=>button(label,()=>{ set(i); act(i) }))
    function set(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
    set(start)
    return set
  }
  function input(title,min,max,value,act) {
    const label=document.createElement('label'), el=document.createElement('input')
    label.textContent=title
    if(min===null){
      el.type='text'
      el.maxLength=max
    }else{
      el.type='range'
      el.min=min
      el.max=max
    }
    el.value=value
    el.oninput=()=>act(el.type==='text'?el.value:+el.value)
    label.append(el)
    tray.append(label)
    return el
  }
  function drag(start,move) {
    canvas.classList.add('press-ink')
    function point(e) {
      const r=canvas.getBoundingClientRect()
      return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]
    }
    let last
    canvas.onpointerdown=e=>{
      if(!e.isPrimary)return
      canvas.setPointerCapture(e.pointerId)
      last=point(e)
      start(...last)
    }
    canvas.onpointermove=e=>{
      if(!move||!canvas.hasPointerCapture(e.pointerId))return
      const p=point(e)
      move(...p,...last)
      last=p
    }
  }
  return {c,button,choice,input,drag}
}

function script({c,input,drag,button}) {
  let shape=Array.from({length:100},(_,i)=>[290+3*i+50*Math.sin(i*.16),495+60*Math.cos(i*.16)])
  let slant=25,gap=18
  const field=layer()
  sheet(field,'#16222b')
  function print(){
    c.drawImage(field.canvas,0,0)
    const rand=random(123)
    for(let y=90;y<370;y+=90){
      for(let x=68;x<840;x+=gap+100+rand()*30){
        c.save()
        c.translate(x,y+rand()*10)
        c.transform(.13+rand()*.04,0,-slant/260,.39,0,0)
        c.translate(-450,-500)
        stroke(c,shape,9+rand()*8,'#dfb974')
        c.restore()
      }
    }
    stroke(c,[[45,398],[855,398]],2,'#bb9758')
    stroke(c,[[45,505],[855,505]],1,'#b8aa7f')
    stroke(c,shape,6,'#ffe5a9')
  }
  // Keep the writing strip separate from the generated lines above it.
  const onStrip=(x,y)=>[Math.min(875,Math.max(25,x)),Math.min(585,Math.max(415,y))]
  let writing=false
  drag((x,y)=>{
    writing=y>=398
    if(!writing)return
    shape=[onStrip(x,y),onStrip(x+.1,y)]
    print()
  },(x,y)=>{
    if(!writing)return
    shape.push(onStrip(x,y))
    print()
  })
  input(t('傾き','Slant'),-70,70,slant,v=>{slant=v;print()})
  input(t('字間','Spacing'),-30,130,gap,v=>{gap=v;print()})
  button(t('次の線','Try a different mark'),()=>{
    const a=Math.random()*5+3
    shape=Array.from({length:120},(_,i)=>[220+4*i+Math.cos(i/10)*70,490+Math.cos(i/a)*65])
    print()
  })
  print()
}

function collage({c,button,drag},image) {
  const desk=layer()
  sheet(desk,'#b76144')
  const pieces=Array.from({length:6},(_,i)=>{
    const r=random(i+5)
    const cut=new Path2D()
    for(let j=0;j<90;j++){
      const angle=j*tau/90
      const width=150+8*r(),height=123+7*r()
      const power=i%2 ? .24 : 1
      const edge=a=>Math.sign(a)*Math.abs(a)**power
      cut.lineTo(width*edge(Math.cos(angle)),height*edge(Math.sin(angle)))
    }
    cut.closePath()
    return {i,cut,x:160+280*(i%3),y:i===4?233:155+290*(i%2),angle:r()-.5}
  })
  const transform=p=>new DOMMatrix().translate(p.x,p.y).rotate(p.angle*180/Math.PI)
  function print(){
    c.drawImage(desk.canvas,0,0)
    for(const p of pieces){
      c.save()
      c.setTransform(transform(p))
      c.shadowBlur=16
      c.shadowOffsetY=7
      c.shadowColor='#26161097'
      c.lineWidth=7
      c.strokeStyle=c.fillStyle='#fff7dd'
      c.fill(p.cut)
      c.stroke(p.cut)
      c.clip(p.cut)
      c.shadowColor='transparent'
      c.drawImage(image,-158-p.i%3*280,-175-Math.floor(p.i/3)*325,876,690)
      c.restore()
    }
  }
  let selected
  drag((x,y)=>{
    selected=pieces.slice().reverse().find(p=>{
      const q=new DOMPoint(x,y).matrixTransform(transform(p).inverse())
      return c.isPointInPath(p.cut,q.x,q.y)
    })
    if(selected){
      pieces.push(...pieces.splice(pieces.indexOf(selected),1))
      print()
    }
  },(x,y,X,Y)=>{
    if(!selected)return
    selected.x=Math.max(16,Math.min(884,selected.x+x-X))
    selected.y=Math.max(16,Math.min(584,selected.y+y-Y))
    print()
  })
  button(t('手前の紙を回す','Rotate front piece'),()=>{pieces.at(-1).angle+=Math.PI/8;print()})
  button(t('並べ直す','Shuffle'),()=>{
    pieces.forEach(p=>{p.x=110+Math.random()*680;p.y=110+Math.random()*380;p.angle=Math.random()*2-1})
    print()
  })
  print()
}

function paper({c,input,choice}) {
  let tilt=-18,pulp=13000,light=false
  function print(){
    sheet(c,light?'#fce9b3':'#304443')
    const rand=random(145)
    c.fillStyle=light?'#fff9dd':'#e8d1b0'
    c.fillRect(50,52,800,496)
    c.beginPath()
    for(let i=0;i<pulp;i++){
      const u=rand()
      const x=50+800*(u+tilt/25*u*(1-u)),y=52+496*rand()
      const a=rand()*tau,dx=26*Math.cos(a),dy=20*Math.sin(a)
      c.moveTo(x,y)
      c.quadraticCurveTo(x+dx*.5+rand()*6,y+dy*.6-5,x+dx,y+dy)
      if(i%180===179){
        c.lineWidth=rand()*1.8+.9
        c.strokeStyle=light?'#782e14aa':rand()>.45?'#99583868':'#fff4dbe0'
        c.stroke()
        c.beginPath()
      }
    }
  }
  let pending=false
  function queue(){
    if(!pending)requestAnimationFrame(()=>{pending=false;print()})
    pending=true
  }
  input(t('左へ ↔ 右へ','Left ↔ right'),-24,24,tilt,v=>{tilt=v;queue()})
  input(t('繊維の量','Pulp'),3500,23500,pulp,v=>{pulp=v;queue()})
  choice([t('反射光','Surface'),t('透過光','Backlight')],i=>{light=!!i;print()})
  print()
}

// Project paper panels in a shared 3-D space. Each moving panel is a
// parallelogram, so local artwork follows its hinges via an affine transform.
function folding({c,input},city) {
  let fold=city?90:68,turn=city?26:31,depth=58
  const desk=layer()
  sheet(desk,city?'#472c39':'#203d48')
  function render(){
    c.drawImage(desk.canvas,0,0)
    const f=(city?180-fold:fold)*Math.PI/180,a=turn*Math.PI/180
    const panels=[]
    const add=(p,v)=>p.map((n,i)=>n+v[i])
    function project([x,y,z]){
      const lateral=x*Math.cos(a)-z*Math.sin(a),away=z*Math.cos(a)+x*Math.sin(a)
      return [lateral,-.67*away-.74*y,.74*away-.67*y]
    }
    function panel(p,u,v,color,art=''){
      const corners=[p,add(p,u),add(add(p,u),v),add(p,v)].map(project)
      panels.push({corners,color,art})
    }
    const rise=Math.sin(f),run=Math.cos(f)
    if(city){
      panel([-210,0,-160],[420,0,0],[0,0,160],'#ffebcf')
      panel([-210,0,0],[420,0,0],[0,160*rise,160*run],'#d3947e')
      for(let i=0;i<5;i++){
        const height=[59,96,130,76,98][i],d=depth*(i%2 ? .62 : 1)
        const start=[i*72-174,0,-d],up=[0,height*rise,height*run]
        panel(start,[60,0,0],up,['#385052','#cc6744','#24414f','#9d4947','#33616c'][i],'tower')
        panel(add(start,up),[60,0,0],[0,0,d],'#e6b676')
      }
    }else{
      panel([-50,0,-50],[100,0,0],[0,0,100],'#f6e4b9')
      for(const sign of [-1,1]){
        panel([50*sign,0,-50],[0,0,100],[100*sign*run,100*rise,0],'#c2d5cc','window')
        panel([-50,0,50*sign],[100,0,0],[0,100*rise,100*sign*run],'#e7bb7c',sign===-1?'door':'window')
      }
      panel([-50,100*rise,50+100*run],[100,0,0],[0,100*Math.sin(2*f),100*Math.cos(2*f)],'#af5135','roof')
    }
    const points=panels.flatMap(p=>p.corners)
    const bounds=i=>{
      const values=points.map(p=>p[i])
      return [Math.min(...values),Math.max(...values)]
    }
    const [left,right]=bounds(0),[top,bottom]=bounds(1)
    const size=Math.min(810/(right-left),516/(bottom-top))
    const back=p=>p.corners.reduce((sum,v)=>sum+v[2],0)
    if(city){
      const stage=panels.splice(0,2)
      panels.sort((p,q)=>back(q)-back(p))
      panels.unshift(...stage)
    }else panels.sort((p,q)=>back(q)-back(p))
    for(const {corners,color,art} of panels){
      const [[x,y],[X,Y],,[h,k]]=corners
      c.save()
      c.translate(450,300)
      c.scale(size,size)
      c.translate(-(left+right)/2,-(top+bottom)/2)
      c.transform((X-x)/100,(Y-y)/100,(h-x)/100,(k-y)/100,x,y)
      c.fillStyle=color
      c.fillRect(0,0,100,100)
      c.strokeStyle='#633828'
      c.strokeRect(0,0,100,100)
      if(art==='roof'){
        c.fillStyle='#733328'
        for(let j=3;j<99;j+=8)c.fillRect(0,j,100,2)
      }
      if(art==='tower'){
        for(let i=0;i<3;i++)for(let j=0;j<6;j++){
          c.fillStyle=(i+j)%4?'#ffd78a':'#221923'
          c.fillRect(13+27*i,7+j*15,12,8)
        }
      }
      if(art==='door'||art==='window'){
        c.fillStyle='#1e4644'
        if(art==='door')c.fillRect(39,0,22,56)
        for(const i of [10,68])for(const j of [31,46]){
          c.fillRect(i,j,10,13)
          c.fillRect(i+12,j,10,13)
        }
        c.fillRect(0,80,100,5)
      }
      c.restore()
    }
  }
  input(city?t('開き角','Opening'):t('折り角','Fold'),city?68:0,city?179:90,fold,v=>{fold=v;render()})
  if(city)input(t('段の奥行き','Step depth'),20,103,depth,v=>{depth=v;render()})
  input(t('視点','Viewpoint'),-60,60,turn,v=>{turn=v;render()})
  render()
}

function pastel({c,drag,choice,button}) {
  const pigments=['#fff4d7','#659de5','#f58a57']
  let tool=0
  const smear=layer()
  function dab(x,y,X=x,Y=y) {
    const d=Math.hypot(x-X,y-Y)
    const spread=tool===3?9:4
    const n=Math.max(1,Math.ceil(d/spread))
    for(let i=1;i<=n;i++){
      const u=X+(x-X)*i/n,v=Y+(y-Y)*i/n
      if(tool===3){
        smear.clearRect(0,0,100,100)
        smear.drawImage(c.canvas,u-50-(x-X)/n,v-50-(y-Y)/n,100,100,0,0,100,100)
        const mask=smear.createRadialGradient(50,50,8,50,50,46)
        mask.addColorStop(0,'#000b')
        mask.addColorStop(1,'#0000')
        smear.globalCompositeOperation='destination-in'
        smear.fillStyle=mask
        smear.fillRect(0,0,100,100)
        smear.globalCompositeOperation='source-over'
        c.drawImage(smear.canvas,0,0,100,100,u-50,v-50,100,100)
      }else{
        c.fillStyle=pigments[tool]+'98'
        for(let j=0;j<210;j++){
          const a=Math.random()*tau,r=Math.random()*30
          c.fillRect(u+r*Math.cos(a),v+r*Math.sin(a),1+Math.random()*5,1+Math.random()*2)
        }
      }
    }
  }
  function reset(){sheet(c,'#243442')}
  reset()
  for(let i=0;i<12;i++){
    tool=i<9?1:0
    dab(660-i*9,264+i*6,180+i*7,360-i*5)
  }
  drag((x,y)=>dab(x,y),dab)
  choice([t('白','Ivory'),t('青','Blue'),t('橙','Orange'),t('ぼかし','Blend')],i=>tool=i)
  button(t('新しい紙','Fresh paper'),reset)
}

function linocut({c,drag,button,choice}) {
  const ground=layer(),cuts=layer()
  let width=11,proof=false
  sheet(ground,'#ecdfc5')
  function carve(x,y,X=x,Y=y){
    stroke(cuts,[[X,Y],[x+.01,y]],width,'#fff')
  }
  function render(){
    c.drawImage(ground.canvas,0,0)
    c.save()
    if(proof){c.translate(W,0);c.scale(-1,1)}
    c.fillStyle=proof?'#12272a':'#7f4737'
    c.fillRect(26,26,W-52,H-52)
    c.beginPath()
    c.rect(26,26,W-52,H-52)
    c.clip()
    c.globalAlpha=proof ? .09 : .18
    c.drawImage(ground.canvas,0,0)
    c.globalAlpha=.94
    if(!proof){
      c.shadowColor='#3f2017'
      c.shadowOffsetY=-4
      c.shadowBlur=3
    }
    c.drawImage(cuts.canvas,0,0)
    c.restore()
  }
  cuts.beginPath()
  cuts.moveTo(120,454)
  cuts.bezierCurveTo(480,40,430,303,728,124)
  cuts.bezierCurveTo(600,452,350,510,195,386)
  cuts.moveTo(100,500)
  cuts.quadraticCurveTo(244,310,633,234)
  cuts.lineWidth=width
  cuts.strokeStyle='#fff'
  cuts.stroke()
  render()
  choice([t('細刃','Fine'),t('丸刃','Gouge')],i=>width=i?36:11)
  const change=choice([t('彫る','Carve'),t('試し刷り','Print')],i=>{proof=!!i;render()})
  drag((x,y)=>{
    proof=false
    change(0)
    carve(x,y)
    render()
  },(...points)=>{carve(...points);render()})
  button(t('新しい版','Fresh block'),()=>{
    proof=false
    change(0)
    cuts.clearRect(0,0,W,H)
    render()
  })
}

function street({c,drag,button,input},image){
  const lines=layer(),scene=layer()
  scene.drawImage(image,0,0,W,H)
  let opacity=.52
  function render(){
    c.fillStyle='#fbf9ee'
    c.fillRect(0,0,W,H)
    c.globalAlpha=opacity
    c.drawImage(scene.canvas,0,0)
    c.globalAlpha=1
    c.drawImage(lines.canvas,0,0)
  }
  const fade=input(t('写真の濃さ','Photo opacity'),0,100,52,v=>{opacity=v/100;render()})
  function mark(x,y,X=x,Y=y){
    stroke(lines,[[X,Y],[x+.1,y]],5,'#152935')
    render()
  }
  drag((x,y)=>mark(x,y),mark)
  button(t('ペン画だけを見る','Ink only'),()=>{fade.value=opacity=0;render()})
  button(t('描き直す','Begin again'),()=>{
    lines.clearRect(0,0,W,H)
    opacity=.52
    fade.value=52
    render()
  })
  render()
}

function watercolor({c,drag,choice,button,input},image){
  const palette=['#568ccd','#dd9042','#c96277']
  let pigment=0,wet=70
  function reset(){
    c.drawImage(image,0,0,W,H)
    c.fillStyle='#fcf6dd66'
    c.fillRect(0,0,W,H)
  }
  function drop(x,y){
    const color=palette[pigment]
    const w=wet/100,r=44+140*w
    c.save()
    c.globalCompositeOperation='multiply'
    const stops=[[0,'a3'],[.75-.48*w,'69'],[.94-.28*w,w>.4?'28':'95'],[1,'00']]
    for(let i=0;i<12;i++){
      const a=Math.random()*tau,d=Math.random()*w*52
      const u=x+d*Math.cos(a),v=y+d*Math.sin(a)
      const size=r*(1-.24*Math.random()*w)
      const wash=c.createRadialGradient(u,v,0,u,v,size)
      for(const [place,alpha] of stops)wash.addColorStop(place,color+alpha)
      c.fillStyle=wash
      c.globalAlpha=.13-.068*w
      c.fillRect(u-size,v-size,size*2,size*2)
    }
    c.restore()
  }
  reset()
  drag(drop)
  input(t('紙の湿り気','Dampness'),0,100,wet,v=>wet=v)
  choice([t('群青','Blue'),t('黄土','Ochre'),t('紅','Rose')],i=>pigment=i)
  button(t('洗い直す','Reset wash'),reset)
}

function registration({c,input,button,drag},image) {
  const base=layer(),red=layer()
  // Separate warm pigments from paper. Keep an unmodified proof so correct
  // registration also restores faint edge tones lost during color separation.
  const proof=layer()
  const w=image.width/image.height*H
  const left=(W-w)/2
  sheet(base,'#423127')
  base.drawImage(image,left,0,w,H)
  proof.drawImage(base.canvas,0,0)
  const paper=base.getImageData(0,0,W,H), ink=red.createImageData(W,H)
  const data=paper.data
  for(let i=0;i<data.length;i+=4){
    const x=i/4%W
    if(x<left+1||x>=left+w-1)continue
    const alpha=Math.min(1,(data[i]-Math.max(data[i+1],data[i+2])-24)/27)
    if(alpha<=0)continue
    for(let j=0;j<3;j++){
      const original=data[i+j]
      data[i+j]=data[i]*[1,.94,.85][j]
      ink.data[i+j]=data[i+j]+(original-data[i+j])/alpha
    }
    ink.data[i+3]=alpha*255
  }
  base.putImageData(paper,0,0)
  red.putImageData(ink,0,0)
  const dx=input(t('左右','Across'),-125,125,66,render)
  const dy=input(t('上下','Vertical'),-96,96,-52,render)
  const result=document.createElement('output')
  result.setAttribute('aria-live','polite')
  dx.parentNode.parentNode.append(result)
  function render(){
    const x=+dx.value,y=+dy.value
    c.drawImage(x||y ? base.canvas : proof.canvas,0,0)
    if(x||y)c.drawImage(red.canvas,x,y)
    result.textContent=x||y?t('ずれ ','Offset ')+Math.round(Math.hypot(x,y))+' px':t('見当が合いました','In register')
  }
  button(t('もう一度','Try again'),()=>{
    dx.value=Math.round(Math.random()*160)-80
    dy.value=Math.round(Math.random()*160)-80
    render()
  })
  drag(()=>{},(x,y,X,Y)=>{
    dx.value=+dx.value+x-X
    dy.value=+dy.value+y-Y
    if(Math.hypot(+dx.value,+dy.value)<5)dx.value=dy.value=0
    render()
  })
  render()
}

function zine({c,drag,input,choice,button}){
  // Bottom row runs 8,1,2,3. The opposite side of each fold pairs
  // the remaining pages back along the top row, upside down.
  const imposed=[7,6,5,4,8,1,2,3]
  const words=t('朝の道|ベル|水たまり|ひゅう|足音|鍵|ドア|ただいま','Morning|Bell|Puddle|Whoosh|Steps|Keys|Door|Home').split('|')
  const cards=['#1e4238','#e8926b','#f4d886','#44364b','#388282','#7d3736','#e8bd80','#283142']
  let page=1,flat=false
  const entry=input(t('一行','Text'),null,18,words[0],v=>{words[page-1]=v;render()})
  const order=i=>flat?imposed[i]:i+1
  function render(){
    sheet(c,'#fff7df')
    for(let i=0;i<8;i++){
      const n=order(i),label=words[n-1],ink=[2,3,7].includes(n)?'#232536':'#fff9e9'
      c.save()
      c.translate(112.5+(i%4)*225,150+300*Math.floor(i/4))
      if(flat&&i<4)c.rotate(Math.PI)
      c.fillStyle=cards[n-1]
      c.fillRect(-108,-144,216,288)
      if(n===page){
        c.strokeStyle=ink
        c.lineWidth=5
        c.strokeRect(-100,-136,200,272)
      }
      c.fillStyle=ink
      c.textAlign='center'
      c.font='bold 32px Georgia,serif'
      c.fillText('0'+n,0,-81)
      c.font='bold 38px serif'
      c.fillText(label,0,0,184)
      const rand=random(n*31+Array.from(label).reduce((v,ch)=>v+ch.codePointAt(0),0))
      for(let x=-81;x<86;x+=8){
        const h=rand()*40+4
        c.fillRect(x,62-h/2,4,h)
      }
      c.restore()
    }
    if(flat){
      c.setLineDash([12,6])
      stroke(c,[[225,300],[675,300]],6,'#241c11')
      c.setLineDash([])
    }
  }
  function select(n){page=n;entry.value=words[n-1];render()}
  drag((x,y)=>select(order(Math.max(0,Math.min(3,Math.floor(x/225)))+(y<300?0:4))))
  button(t('次のページ','Next page'),()=>select(page%8+1))
  choice([t('読む順','Reading order'),t('面付け','Printer’s layout')],i=>{flat=!!i;render()})
  render()
}

const studios={
  'asemic-writing':[script],
  'collage-art':[collage,'collage-art-large'],
  'paper-making':[paper],
  'paper-model-making':[b=>folding(b,false)],
  'pop-up-paper':[b=>folding(b,true)],
  'pastel-drawing':[pastel],
  'relief-linocut':[linocut],
  'urban-sketching':[street,'urban-night-photography-close'],
  'watercolor-sketchbook':[watercolor,'watercolor-sketchbook-large'],
  'woodblock-printing':[registration,'woodblock-printing-large'],
  'zine-making':[zine]
}
for(const section of document.querySelectorAll('[data-paperpress]')){
  const [open,file]=studios[section.dataset.paperpress]
  function show(image){
    open(bench(section),image)
    section.hidden=false
  }
  if(file){
    const image=new Image()
    image.onload=()=>show(image)
    image.src='/assets/'+file+'.webp'
  }else show()
}
