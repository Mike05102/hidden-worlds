// All sources are the local credited photographs used in the adjoining gallery.
const pi = Math.PI, rad = pi/180
const clamp = (x,lo,hi)=>Math.min(hi,Math.max(lo,x))
function layer(w,h) {
  const c = document.createElement('canvas')
  c.width=w; c.height=h
  return c.getContext('2d')
}

async function mount(root) {
  const t=(j,e)=>root.lang==='ja'?j:e
  const canvas=root.querySelector('canvas'), out=root.querySelector('output')
  const ctx=canvas.getContext('2d',{willReadFrequently:['alpine','palette'].includes(root.dataset.nature)})
  const sliders=[...root.querySelectorAll('input')], buttons=root.querySelectorAll('button')
  const key=root.dataset.nature
  const images=await Promise.all(root.dataset.plates.split(' ').map(async file=>{
    const img=new Image()
    img.src='/assets/'+file
    await img.decode()
    return img
  }))
  const [photo]=images
  const W=canvas.width,H=canvas.height
  const drawPhoto=()=>ctx.drawImage(photo,0,0,W,H)
  const note=s=>{if(out.textContent!==s)out.textContent=s}
  const circle=(x,y,r)=>{
    ctx.beginPath()
    ctx.arc(x,y,r,0,2*pi)
  }
  const mark=(x,y)=>{
    ctx.save()
    circle(x,y,22)
    ctx.strokeStyle='#102d23'
    ctx.lineWidth=12;ctx.stroke()
    ctx.strokeStyle='white'
    ctx.lineWidth=6;ctx.stroke()
    ctx.restore()
  }
  const line=(x,y,u,v,dotted=false)=>{
    ctx.save()
    if(dotted)ctx.setLineDash([11,9])
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v)
    ctx.strokeStyle='#12251fac';ctx.lineWidth=8;ctx.stroke()
    ctx.strokeStyle='white';ctx.lineWidth=3;ctx.stroke()
    ctx.restore()
  }
  const toggle=(i=0)=>{
    const b=buttons[i]
    b.setAttribute('aria-pressed','false')
    b.onclick=()=>{
      b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))
      paint()
    }
    return ()=>b.getAttribute('aria-pressed')==='true'
  }

  let paint, tap, sketch
  switch(key) {
    case 'alpine': {
      let x=674,y=326
      const highlight=toggle()
      tap=(u,v)=>{x=u;y=v}
      paint=([width])=>{
        drawPhoto()
        const size=width*10
        const left=clamp(Math.round(x-size/2),0,W-size),top=clamp(Math.round(y-size/2),0,H-size)
        const patch=ctx.getImageData(left,top,size,size)
        const data=patch.data
        let n=0
        for(let i=0;i<data.length;i+=4){
          const r=data[i], g=data[i+1], b=data[i+2]
          if(r>100 && r-g>24 && b-g>12){
            n++
            data[i]=44;data[i+1]=242;data[i+2]=230
          }
        }
        if(highlight())ctx.putImageData(patch,left,top)
        ctx.fillStyle='#0b151c80'
        ctx.beginPath()
        ctx.rect(0,0,W,H);ctx.rect(left,top,size,size)
        ctx.fill('evenodd')
        ctx.lineWidth=5;ctx.strokeStyle='white';ctx.strokeRect(left,top,size,size)
        note(t('枠の中の赤紫','Purple in the quadrat')+'  '+(n*100/size**2).toFixed(1)+'%')
      }
      break
    }
    case 'tree': {
      const base=[616,923]
      let point=[830,595],edges=[]
      tap=(u,v)=>{point=[u,Math.min(v,base[1]-5)]}
      buttons[0].onclick=()=>{
        if(edges.length===2) edges=[]
        else edges.push(point)
        paint()
      }
      paint=()=>{
        drawPhoto()
        const [x,y]=base
        const angle=Math.round(Math.atan2(point[0]-x,y-point[1])/rad)
        line(x,y,x,100,true)
        for(const p of edges) {line(x,y,...p,true);mark(...p)}
        line(x,y,...point);mark(...point);mark(x,y)
        note(t('鉛直から','From vertical')+' '+Math.abs(angle)+'° '+(angle<0?t('左','left'):angle===0?'':t('右','right'))+'  ·  '+t('記録','Pinned')+' '+edges.length+'/2')
        buttons[0].textContent=edges.length===2?t('記録を消す','Clear pins'):t('この枝を記録','Pin this branch')
      }
      break
    }
    case 'sky': {
      tap=(_,y)=>{sliders[0].value=Math.round(y/H*100)}
      paint=([pos,spread])=>{
        drawPhoto()
        const y=pos*H/100
        line(0,y,W,y,true)
        mark(526,y)
        const hint=pos<39?t('さらに下へ','Look lower'):pos>44?t('少し上へ','Look higher'):t('平らな底がそろった','Level with the base')
        note(hint+'  ·  '+t('仮の雲底高度（対地）約','Example cloud base above ground ≈ ')+spread*125+' m  (125 m/°C)')
      }
      break
    }
    case 'stem': {
      // Isolate the left spray from the warm wall and pivot it at the vase mouth.
      const stem=layer(W,H),wall=layer(W,H)
      stem.drawImage(photo,0,0,W,H)
      wall.drawImage(photo,0,0,W,H)
      const pixels=stem.getImageData(0,0,W,H)
      const polygon=new Path2D('M 0 0 L 119 0 L 139 184 L 177 250 L 206 291 L 237 322 L 250 348 L 243 362 L 221 349 L 137 301 L 0 310 Z')
      wall.save()
      wall.scale(W/389,H/500)
      wall.clip(polygon);wall.setTransform(1,0,0,1,0,0)
      // Resample a narrow unoccupied column to restore the warm plaster.
      wall.drawImage(photo,0,0,90,photo.height,0,0,W,H)
      wall.restore()
      const mask=layer(W,H)
      mask.scale(W/389,H/500)
      mask.fill(polygon)
      for(let i=0;i<pixels.data.length;i+=4){
        const p=pixels.data
        p[i+3]=clamp((216-p[i] + p[i+1]-p[i]*.82)*5,0,255)
      }
      stem.putImageData(pixels,0,0)
      stem.globalCompositeOperation='destination-in'
      stem.drawImage(mask.canvas,0,0)
      const original=toggle()
      paint=([degrees])=>{
        if(original())drawPhoto()
        else {
          ctx.drawImage(wall.canvas,0,0)
          ctx.save()
          ctx.translate(644,922);ctx.rotate(degrees*rad);ctx.translate(-644,-922)
          ctx.drawImage(stem.canvas,0,0)
          ctx.restore()
        }
        note(original()?t('原作','Original'):degrees===0?t('基準の向き','Starting angle'):degrees<0?t('葉を外へ広げた構成','An open sweep to the left'):t('花枝に葉を寄せた構成','Foliage turned towards the flowers'))
      }
      break
    }
    case 'focus':
    case 'sketch': {
      const focus=key==='focus'
      const strokes=[],ink=layer(W,H)
      const alternate=toggle(1)
      buttons[0].onclick=()=>{strokes.pop();paint()}
      sketch=(x,y,start)=>{
        if(focus && alternate())buttons[1].setAttribute('aria-pressed','false')
        if(start||!strokes.length) strokes.push({path:new Path2D(),width:focus?10*+sliders[0].value:5,color:alternate()?'#954032':'#24373b'})
        const stroke=strokes[strokes.length-1]
        if(start)stroke.path.moveTo(x+.1,y)
        stroke.path.lineTo(x,y)
      }
      paint=([value])=>{
        if(focus && alternate()){
          ctx.drawImage(images[2],0,0,W,H)
          note(t('実写6枚の深度合成','Real six-frame stack'))
          return
        }
        ctx.fillStyle='#f1e9d8';ctx.fillRect(0,0,W,H)
        ctx.globalAlpha=focus?1:value/100
        drawPhoto()
        ctx.globalAlpha=1
        ink.globalCompositeOperation='source-over'
        ink.clearRect(0,0,W,H)
        ink.lineCap=ink.lineJoin='round'
        for(const stroke of strokes){
          ink.strokeStyle=stroke.color;ink.lineWidth=stroke.width;ink.stroke(stroke.path)
        }
        if(focus){
          ink.globalCompositeOperation='source-in'
          ink.drawImage(images[1],0,0,W,H)
        }
        ctx.drawImage(ink.canvas,0,0)
        note((focus?t('翅の写真を重ねた回数','Wing mask strokes'):alternate()?t('赤芯','Red pencil'):t('鉛筆','Graphite'))+' · '+strokes.length+'  /  '+(focus?t('筆幅 ','Brush '):t('下絵 ','Reference '))+value+'%')
      }
      break
    }
    case 'pot': {
      const bounds=images.map((im,i)=>{const w=480,h=Math.min(460,w*im.height/im.width),ww=h*im.width/im.height;return {x:i*500+(500-ww)/2,y:33+(460-h)/2,w:ww,h}})
      const points=[[.51,.48],[.51,.48]]
      let current=0;
      buttons[0].addEventListener('click',()=>{current=1-current;paint()})
      tap=(x,y)=>{
        if(y>500)return;
        const i=x<500?0:1,b=bounds[i];
        if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){current=i;points[i]=[(x-b.x)/b.w,(y-b.y)/b.h]}
      }
      paint=([zoom])=>{
        ctx.fillStyle='#ede6d8';ctx.fillRect(0,0,W,H)
        const labels=[t('横から','Side view'),t('真上から','Overhead')]
        images.forEach((im,i)=>{
          const b=bounds[i];ctx.drawImage(im,b.x,b.y,b.w,b.h)
          ctx.font='600 25px sans-serif';ctx.textAlign='center';ctx.fillStyle='#214437';ctx.fillText(labels[i],250+500*i,30)
          if(i===current){
            const [x,y]=points[i];
            ctx.lineWidth=5;ctx.strokeStyle='#214437';ctx.strokeRect(b.x,b.y,b.w,b.h);mark(b.x+x*b.w,b.y+y*b.h)
          }
        });
        const im=images[current], [x,y]=points[current],dh=H-530, ratio=W/dh;
        const cw=im.width/zoom,ch=cw/ratio;
        const px=clamp(x*im.width,cw/2,im.width-cw/2),py=clamp(y*im.height,ch/2,im.height-ch/2);
        ctx.fillStyle='#213d32';ctx.fillRect(0,505,W,25);ctx.drawImage(im,px-cw/2,py-ch/2,cw,ch,0,530,W,dh);
        canvas.dataset.crop=[current,points[current][0],points[current][1],zoom].join(',')
        note(labels[current]+' · '+zoom+'× '+t('写真上の拡大 — 葉と鉢縁の高さ、広がりを見比べる。','image crop — compare the height of leaves and the rim with their spread.'))
      }
      break
    }
    case 'bounce': {
      let x=376,y=268
      tap=(u,v)=>{x=u;y=v}
      // Approximate exposure in gamma-encoded RGB, then add a feathered local gain.
      drawPhoto()
      const base=ctx.getImageData(0,0,W,H).data
      const frame=ctx.createImageData(W,H)
      paint=([fill,ev])=>{
        const f=frame.data
        const exposure=2**(ev/2.2)
        for(let j=0,i=0;j<H;j++){
          const dy=((j-y)/175)**2
          for(let k=0;k<W;k++,i+=4){
            const reach=Math.max(0,1-dy-((k-x)/346)**2)
            const gain=exposure*(1+fill*.016*reach**2)
            f[i]=base[i]*gain;f[i+1]=base[i+1]*gain;f[i+2]=base[i+2]*gain;f[i+3]=255
          }
        }
        ctx.putImageData(frame,0,0)
        const i=(Math.floor(y)*W+Math.floor(x))*4
        note(t('反射中心の明るさ（RGB平均）','Mean RGB at fill center')+' '+Math.round((f[i]+f[i+1]+f[i+2])/3)+' / 255')
      }
      break
    }
    case 'palette': {
      let x=185,y=273
      const opposite=toggle()
      tap=(u,v)=>{x=clamp(u,84,915);y=clamp(v,124,775)}
      paint=([brightness])=>{
        ctx.drawImage(photo,80,120,840,660)
        const data=ctx.getImageData(Math.floor(x)-4,Math.floor(y)-4,8,8).data
        const rgb=[0,0,0]
        for(let i=0;i<data.length;i+=4)for(let n=0;n<3;n++)rgb[n]+=data[i+n]/64
        const tone=rgb.map(c=>clamp(Math.round((opposite()?255-c:c)*brightness/100),0,255))
        const hex='#'+tone.map(c=>c.toString(16).padStart(2,'0')).join('')
        ctx.fillStyle=hex;ctx.fillRect(0,0,W,H)
        ctx.fillStyle='#edeadd';ctx.fillRect(75,115,850,670)
        ctx.drawImage(photo,80,120,840,660)
        mark(x,y)
        note(t('台紙','Mat')+' '+hex.toUpperCase()+'   ·   '+t('採取色','Sample')+' RGB '+rgb.map(Math.round).join(' / '))
      }
      break
    }
    case 'wall': {
      const guides=toggle()
      const stone=(x,y,flip)=>{
        ctx.save()
        ctx.translate(x,y);ctx.scale(flip?-1:1,1)
        const cut=new Path2D('M -220 -64 L -212 -89 L -185 -104 L -145 -101 L -123 -110 L 43 -101 L 121 -115 L 175 -109 L 216 -96 L 211 -26 L 216 -8 L 218 80 L 194 109 L 128 100 L 74 108 L 42 97 L -181 111 L -216 88 L -213 0 Z')
        ctx.fillStyle='#23251d';ctx.shadowColor='#000b';ctx.shadowBlur=20;ctx.shadowOffsetY=14;ctx.fill(cut)
        ctx.clip(cut)
        ctx.shadowColor='transparent'
        const crop=flip?[213,251,394,148]:[256,410,394,174]
        ctx.drawImage(photo,...crop,-220,-116,440,233)
        ctx.restore()
      }
      paint=([offset])=>{
        drawPhoto()
        ctx.fillStyle='#101b13a8';ctx.fillRect(0,0,W,H)
        for(const [i,y] of [522,290].entries()){
          const seam=500+i*offset*10
          for(let n=-2;n<=1;n++)stone(seam+225+450*n,y,!!((i+n)%2))
          if(guides())line(seam,y-110,seam,y+110,true)
        }
        const cover=Math.min(Math.abs(offset),45-Math.abs(offset))
        note(t('継ぎ目のずれ','Joint stagger')+' '+Math.round(100*cover/45)+'%  ·  '+(cover<7?t('縦にそろう','Joints nearly aligned'):cover>17?t('中央でまたぐ','Bridged near the middle'):t('少しずれた','Partly staggered')))
      }
      break
    }
    case 'rosette': {
      const reset=()=>[[383,323,160],[619,563,133],[340,663,101]]
      let plants=reset()
      const cutout=layer(480,480)
      cutout.drawImage(photo,288,638,480,480,0,0,480,480)
      cutout.globalCompositeOperation='destination-in'
      // Hand-traced outer leaves of the large rosette.
      const outline=new Path2D('M 250 14 L 277 63 L 366 33 L 360 97 L 416 82 L 391 151 L 465 142 L 426 208 L 466 239 L 403 285 L 453 324 L 374 329 L 382 409 L 328 372 L 332 466 L 264 420 L 242 474 L 200 422 L 136 463 L 133 424 L 58 453 L 94 376 L 18 401 L 71 350 L 14 343 L 45 296 L 2 267 L 61 228 L 17 158 L 96 162 L 57 86 L 116 91 L 105 44 L 193 72 Z')
      cutout.fill(outline)
      const soil=layer(W,H)
      // Deterministic mineral substrate.
      let seed=18
      const random=()=>((seed=seed*16807%2147483647)/2147483647)
      for(let n=0;n<36000;n++){
        const v=Math.floor(random()*68+30)
        soil.fillStyle='rgb('+v+','+Math.round(v*.81)+','+Math.round(v*.61)+')'
        soil.beginPath();soil.arc(random()*W,random()*H,random()*8+1,0,pi*2);soil.fill()
      }
      const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
      tap=(x,y)=>{
        const plant=plants.reduce((a,b)=>distance(a,[x,y])<distance(b,[x,y])?a:b)
        const scale=Math.min(1,(442-plant[2])/Math.hypot(x-500,y-500))
        plant[0]=500+(x-500)*scale;plant[1]=500+(y-500)*scale
      }
      buttons[0].onclick=()=>{plants=reset();paint()}
      paint=([growth])=>{
        ctx.fillStyle='#dfdacf';ctx.fillRect(0,0,W,H)
        circle(500,500,475);ctx.fillStyle='#834c36';ctx.fill()
        circle(500,500,465);ctx.fillStyle='#c39068';ctx.fill()
        circle(500,500,445);ctx.save();ctx.clip();ctx.drawImage(soil.canvas,0,0);ctx.restore()
        let overlap=0,overhang=0
        const m=growth/100
        plants.forEach(([x,y,r],i)=>{
          if(Math.hypot(x-500,y-500)+m*r>445)overhang++
          for(let j=0;j<i;j++) if(distance(plants[i],plants[j])<m*(r+plants[j][2]))overlap++
          ctx.save();ctx.translate(x,y);ctx.rotate(i*2.3)
          ctx.shadowColor='#090902cf';ctx.shadowBlur=26;ctx.shadowOffsetY=15
          ctx.drawImage(cutout.canvas,-r*m,-r*m,2*r*m,2*r*m)
          ctx.restore()
        })
        note(t('触れそうな組','Close pairs')+' '+overlap+'  ·  '+t('鉢を越す株','Beyond rim')+' '+overhang)
      }
      break
    }
    case 'water': {
      drawPhoto()
      const base=ctx.getImageData(0,0,W,H).data
      const underwater=new Uint8ClampedArray(W*H*4)
      const sky=new Float32Array(W*H),waves=new Float32Array(W*H*4)
      const frame=ctx.createImageData(W,H)
      let lastPhase=-1
      for(let y=0,p=0;y<H;y++){
        for(let x=0;x<W;x++,p+=4){
          const a=.043*y+.016*x+Math.sin(.026*x+.01*y)
          const b=.083*y-.022*x+Math.sin(.05*y+.035*x)+.24*Math.sin(.17*y+.04*x)
          waves[p]=Math.sin(a);waves[p+1]=Math.cos(a)
          waves[p+2]=Math.sin(b);waves[p+3]=Math.cos(b)
        }
      }
      paint=([angle,phase])=>{
        const intensity=Math.cos((angle-27)*rad)**2
        if(phase!==lastPhase){
          lastPhase=phase
          const sin=Math.sin(phase*rad),cos=Math.cos(phase*rad)
          // Two oblique swells and a short ripple. Cache the refracted frame
          // and the local sky reflection while the polarizer is turned.
          for(let y=0,p=0;y<H;y++){
            for(let x=0;x<W;x++,p++){
              const a=sin*waves[p*4]+cos*waves[p*4+1]
              const b=cos*waves[p*4+2]-sin*waves[p*4+3]
              const sx=clamp(x+Math.round(4*a-2*b),0,W-1)
              const sy=clamp(y+Math.round(2*a+4*b),0,H-1)
              const src=(sy*W+sx)*4
              for(let c=0;c<3;c++) underwater[p*4+c]=base[src+c]
              const spec=Math.max(0,a*.5+b*.4)
              sky[p]=clamp(.31+.13*a+.19*b+spec**5,0,.94)
            }
          }
        }
        for(let p=0,i=0;p<W*H;p++,i+=4){
          const alpha=.035+sky[p]*intensity
          frame.data[i]=underwater[i]*(1-alpha)+201*alpha
          frame.data[i+1]=underwater[i+1]*(1-alpha)+228*alpha
          frame.data[i+2]=underwater[i+2]*(1-alpha)+250*alpha
          frame.data[i+3]=255
        }
        ctx.putImageData(frame,0,0)
        note(t('偏光した反射の透過率','Polarized glare transmitted')+'  '+Math.round(intensity*100)+'%  ·  '+phase+'°')
      }
      break
    }
  }

  const render=paint
  paint=()=>{
    const values=sliders.map(s=>{
      s.previousElementSibling.textContent=s.value+s.dataset.unit
      return +s.value
    })
    render(values)
  }
  let pending=false
  sliders.forEach(s=>s.addEventListener('input',()=>{
    if(key==='stem')buttons[0].setAttribute('aria-pressed','false')
    if(key==='focus')buttons[1].setAttribute('aria-pressed','false')
    if(pending)return
    pending=true
    requestAnimationFrame(()=>{pending=false;paint()})
  }))
  if(tap || sketch){
    let point=[W*.5,H*.5]
    const place=(x,y,start)=>{
      point=[clamp(x,0,W-1),clamp(y,0,H-1)]
      if(sketch)sketch(...point,start)
      else tap(...point)
      paint()
    }
    const pointer=(e,start)=>{
      const rect=canvas.getBoundingClientRect()
      place((e.clientX-rect.left)*W/rect.width,(e.clientY-rect.top)*H/rect.height,start)
    }
    if(sketch){
      canvas.dataset.draw=''
      canvas.onpointerdown=e=>{
        canvas.setPointerCapture(e.pointerId)
        pointer(e,true)
      }
      canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))pointer(e,false)}
    }else canvas.onclick=e=>pointer(e,true)
    canvas.onkeydown=e=>{
      const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
      if(!delta)return
      e.preventDefault()
      place(point[0]+delta[0]*16,point[1]+delta[1]*16,!e.shiftKey)
    }
  }else canvas.removeAttribute('tabindex')
  paint()
}

for(const root of document.querySelectorAll('[data-nature]')){
  mount(root).catch(error=>{
    root.querySelector('output').textContent=root.lang==='ja'?'写真を読み込めません。再読み込みしてください。':'Photo unavailable. Please reload.'
    console.error(error)
  })
}
