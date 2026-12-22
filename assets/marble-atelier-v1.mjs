const W=900,H=620,T=Math.PI*2;
const schemes={
 aurora:['#263b80','#159e99','#e95579','#e7b44c','#fff4da'],
 sunset:['#1f235c','#f93e5d','#ff863c','#ffcf68','#fff1ce'],
 ocean:['#071e40','#006b8c','#24bdbb','#8fe5d8','#fff8e7'],
 ink:['#152131','#576174','#b58d3d','#e2bc67','#f7f2da']
};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function copy(shapes){return shapes.map(s=>({color:s.color,points:s.points.map(p=>[...p])}));}
function displace(shapes,x,y,r){
 for(const s of shapes)for(const p of s.points){
  const dx=p[0]-x,dy=p[1]-y,k=Math.sqrt(1+r*r/Math.max(.1,dx*dx+dy*dy));
  p[0]=x+dx*k;p[1]=y+dy*k;
 }
}
function makeDrop(shapes,x,y,r,color){
 displace(shapes,x,y,r);
 shapes.push({color,points:Array.from({length:360},(_,i)=>{const a=i*T/360;return [x+r*Math.cos(a),y+r*Math.sin(a)]})});
}
function sweep(shapes,x,y,dx,dy){
 for(const s of shapes)for(const p of s.points){const r2=(p[0]-x)**2+(p[1]-y)**2,weight=Math.exp(-r2/(2*82**2));p[0]+=dx*weight;p[1]+=dy*weight;}
}
function rake(shapes,phase){
 for(const s of shapes)for(const p of s.points){p[1]+=phase*105*Math.exp(-5.5*(1-Math.cos((p[0]+(phase>0?0:25))*T/100)));}
}
function draw(ctx,shapes,scheme){
 ctx.fillStyle=scheme[4];ctx.fillRect(0,0,W,H);
 for(const s of shapes){
  const pts=s.points;ctx.beginPath();ctx.moveTo(...pts[0]);
  for(let i=1;i<pts.length;i++)ctx.lineTo(...pts[i]);ctx.closePath();ctx.fillStyle=scheme[s.color];ctx.fill();
 }
}
function makeTexture(){
 const a=document.createElement('canvas');a.width=180;a.height=180;
 const c=a.getContext('2d'),im=c.createImageData(180,180);let v=1987;
 for(let i=0;i<im.data.length;i+=4){v=(Math.imul(1664525,v)+1013904223)>>>0;const x=v/4294967296;im.data[i]=im.data[i+1]=im.data[i+2]=x<.5?0:255;im.data[i+3]=Math.floor(Math.abs(x-.5)*20);}
 c.putImageData(im,0,0);return a;
}
function mount(root){
 const get=k=>root.querySelector('[data-ma-'+k+']'),all=k=>[...root.querySelectorAll('[data-ma-'+k+']')], canvas=get('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return;
 const ja=root.lang==='ja',t=(a,b)=>ja?a:b, note=(a,b)=>get('note').textContent=t(a,b);
 let shapes=[],palette='aurora',color=2,mode='drop',printed=false,history=[],frame=0,drag=null,phase=1,edits=0;
 const texture=makeTexture();
 const swatches=get('swatches');
 const labels={aurora:[['群青','Indigo'],['青緑','Turquoise'],['珊瑚','Coral'],['黄金','Gold'],['白','Cream']],sunset:[['夜','Midnight'],['赤','Red'],['橙','Orange'],['金','Gold'],['白','Cream']],ocean:[['紺','Navy'],['青','Blue'],['青緑','Teal'],['水色','Aqua'],['白','Cream']],ink:[['墨','Ink'],['灰','Gray'],['金茶','Bronze'],['金','Gold'],['白','Cream']]};
 const report=()=>{get('undo').disabled=printed||!history.length;for(const k of ['drop','sweep','comb','reset'])get(k).disabled=printed;get('print').disabled=printed||edits===0||!shapes.length;get('finished').hidden=!printed;for(const b of [...all('palette'),...swatches.children])b.disabled=printed;get('state').textContent=printed?'03 / YOUR PRINT':mode==='sweep'?'02 / FORM':'01 / COLOR';canvas.parentElement.classList.toggle('ma-printed',printed);root.classList.toggle('ma-is-printed',printed)};
 function paint(out=ctx,values=shapes){
  draw(out,values,schemes[palette]);out.fillStyle=out.createPattern(texture,'repeat');out.fillRect(0,0,W,H);
  if(!printed){const g=out.createLinearGradient(0,0,W,H);g.addColorStop(0,'#ffffff14');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#15203912');out.fillStyle=g;out.fillRect(0,0,W,H);}
 }
 function remember(){history.push({shapes:copy(shapes),palette,phase,color,edits});if(history.length>12)history.shift();}
 function swatchUI(){swatches.replaceChildren();schemes[palette].forEach((hex,i)=>{const b=document.createElement('button');b.type='button';b.style.setProperty('--swatch',hex);b.setAttribute('aria-label',t(...labels[palette][i]));b.setAttribute('aria-pressed',String(i===color));b.addEventListener('click',()=>{color=i;setMode('drop');swatchUI();});swatches.append(b)});}
 function setMode(k){mode=k;get('drop').setAttribute('aria-pressed',String(k==='drop'));get('sweep').setAttribute('aria-pressed',String(k==='sweep'));report();if(k==='sweep')note('水面を指でなぞると色の境目が流れます。曲線を描いてみましょう。','Sweep a curved path. The pigment boundaries move with your finger.');}
 function seed(){shapes=[];phase=1;edits=0;
  const pts=[[60,65],[280,48],[505,82],[745,60],[880,200],[175,245],[385,280],[680,250],[40,420],[300,490],[555,448],[790,500],[470,610]];
  for(let i=0;i<pts.length;i++){
   const [x,y]=pts[i],r=99+18*Math.sin(i*2.5);
   [r,r*.83,r*.70,r*.55,r*.41,r*.25,r*.10].forEach((v,j)=>makeDrop(shapes,x+j*.8,y-j*.9,v,(i+j+(j===5?1:0))%5));
  }
  // A graceful cross-current opens the nested drops into multicolored veins.
  for(const s of shapes)for(const p of s.points){
   p[0]+=38*Math.sin(p[1]*T/240)+15*Math.sin(p[1]*T/100);
   p[1]+=32*Math.sin(p[0]*T/220+1.2);
  }
  const vortices=[[237,220,1.2],[654,180,-1.25],[560,485,1.35],[100,510,-.95]];
  for(const [x,y,a] of vortices)for(const s of shapes)for(const p of s.points){
   const dx=p[0]-x,dy=p[1]-y,r2=dx*dx+dy*dy,theta=a*Math.exp(-r2/(2*145**2));
   p[0]=x+dx*Math.cos(theta)-dy*Math.sin(theta);p[1]=y+dx*Math.sin(theta)+dy*Math.cos(theta);
  }
 }
 function animateTo(next){cancelAnimationFrame(frame);if(reduced()){shapes=next;paint();return}
  const before=copy(shapes);shapes=next;const start=performance.now();
  const centers=next.map(s=>s.points.reduce((sum,b)=>[sum[0]+b[0]/s.points.length,sum[1]+b[1]/s.points.length],[0,0]));
  function tick(now){const q=clamp((now-start)/320,0,1),p=1-(1-q)**3,inter=next.map((s,i)=>({color:s.color,points:s.points.map((pt,j)=>{const a=before[i]?.points[j];if(a)return [a[0]+(pt[0]-a[0])*p,a[1]+(pt[1]-a[1])*p];const c=centers[i];return [c[0]+(pt[0]-c[0])*p,c[1]+(pt[1]-c[1])*p]})}));
   paint(ctx,inter);if(q<1)frame=requestAnimationFrame(tick);else{frame=0;paint()}}
  frame=requestAnimationFrame(tick);
 }
 function drop(x,y){if(printed)return;if(shapes.length>=125){note('色がいっぱいです。指で流すか、新しい一枚を始めましょう。','The bath is full. Sweep the colors or start a new sheet.');return;}remember();const next=copy(shapes);makeDrop(next,x,y,62,color);edits++;animateTo(next);report();note('新しい色が、隣の模様を押して広がりました。色を重ねても、指で流しても。','The new pigment spreads into the neighboring colors. Add another or sweep it.');}
 function coords(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
 canvas.addEventListener('pointerdown',e=>{if(printed||e.button!==0)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);const [x,y]=coords(e);if(mode==='drop'){drop(x,y);return;}cancelAnimationFrame(frame);remember();drag={id:e.pointerId,x,y};});
 canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const [x,y]=coords(e);sweep(shapes,drag.x,drag.y,clamp(x-drag.x,-80,80),clamp(y-drag.y,-80,80));drag.x=x;drag.y=y;paint();});
 function finish(e){if(drag?.id===e.pointerId){drag=null;edits++;report();}}
 canvas.addEventListener('pointerup',finish);canvas.addEventListener('pointercancel',finish);
 canvas.addEventListener('keydown',e=>{if(printed)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();drop(450+Math.sin(edits)*200,310+Math.cos(edits)*140)}else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();remember();sweep(shapes,450,310,e.key==='ArrowLeft'?-90:e.key==='ArrowRight'?90:0,e.key==='ArrowUp'?-90:e.key==='ArrowDown'?90:0);edits++;paint();report();}});
 all('palette').forEach(b=>b.addEventListener('click',()=>{if(palette===b.dataset.maPalette)return;remember();palette=b.dataset.maPalette;edits++;all('palette').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));swatchUI();paint();report();}));
 get('drop').onclick=()=>setMode('drop');get('sweep').onclick=()=>setMode('sweep');
 get('comb').onclick=()=>{remember();const next=copy(shapes);rake(next,phase);phase*=-1;edits++;animateTo(next);report();note('櫛の軌跡から、羽根のような模様が現れました。','The comb reveals feather-like ribbons of color.');};
 get('undo').onclick=()=>{if(!history.length)return;cancelAnimationFrame(frame);const last=history.pop();({shapes,palette,phase,color,edits}=last);all('palette').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.maPalette===palette)));swatchUI();paint();report();};
 get('reset').onclick=()=>{cancelAnimationFrame(frame);remember();shapes=[];phase=1;edits=0;setMode('drop');paint();report();note('まっさらな水面。好きな場所に最初の色を落としてみよう。','A fresh bath. Drop the first color wherever you like.');};
 get('print').onclick=()=>{cancelAnimationFrame(frame);if(!shapes.length){note('まず水面に色を落としてみよう。','Drop some pigment before lifting a print.');return;}printed=true;paint();report();note('完成！あなたが選んだ色と指の動きが、一枚の作品になりました。','Your print is ready. Keep the one-of-a-kind design.');};
 get('edit').onclick=()=>{printed=false;paint();report();note('もう少し色を重ねたり、櫛で模様を変えたりできます。','Add more pigments or change the pattern with a comb.');};
 get('save').onclick=()=>{const out=document.createElement('canvas');out.width=1800;out.height=1240;const c=out.getContext('2d');c.scale(2,2);paint(c);out.toBlob(blob=>{if(!blob)return;const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='my-marble-print.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),15000);},'image/png');};
 seed();swatchUI();paint();report();
}
document.querySelectorAll('[data-ma-root]').forEach(mount);
