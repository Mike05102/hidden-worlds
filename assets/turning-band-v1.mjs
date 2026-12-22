const root=document.querySelector('[data-turn-band]');
if(root){
 const jp=root.dataset.jp==='1', cv=root.querySelector('canvas'), ctx=cv.getContext('2d'), status=root.querySelector('[role=status]'), actions=root.querySelector('.turn-actions');
 const seed=[0,1,2,3,0,1,2,3], mod=n=>(n%4+4)%4,cols=32;
 let picks=[...seed];
 const swatches=[['#6c3915','#a46632','#c68e4e','#efd194'],['#112926','#214a40','#427c61','#acbda0'],['#391b21','#662b36','#9b4649','#db8176']];
 const variation=(x,y,z)=>((x*137+y*83+z*29)%43)/43;
 function filament(x,y,w,c,alpha=1){
  ctx.globalAlpha=alpha;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x[0],y[0]);ctx.bezierCurveTo(x[1],y[1],x[2],y[2],x[3],y[3]);ctx.stroke();ctx.globalAlpha=1;
 }
 function draw(){
  const n=picks.length,start=18,step=16.2,end=start+n*step;
  const k=Math.min(3.1,(cv.width-35)/(end+27));
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#251d18';ctx.fillRect(0,0,cv.width,cv.height);
  ctx.setTransform(k,0,0,k,0,(cv.height-137*k)/2);ctx.lineCap='round';
  const table=ctx.createLinearGradient(0,0,576,137);table.addColorStop(0,'#211b16');table.addColorStop(.55,'#38291e');table.addColorStop(1,'#211c16');ctx.fillStyle=table;ctx.fillRect(0,0,576,137);
  for(let i=0;i<22;i++){const y=4+6*i+variation(i,2,1)*3;filament([0,144,365,576],[y,y+5,y-8,y-3],.34,i%2?'#b18c5c':'#060403',.18);}
  ctx.fillStyle='rgba(0,0,0,.40)';ctx.shadowColor='#000';ctx.shadowBlur=15;ctx.shadowOffsetY=8;ctx.fillRect(start-1,21,n*step+2,96);ctx.shadowBlur=0;ctx.shadowOffsetY=0;
  for(let row=0;row<12;row++){
   const y=24+row*8, phase=Math.min(row,11-row),grain=row===0||row===11?swatches[2]:swatches[1];
   for(let strand=0;strand<4;strand++){
    const sy=y+strand*1.7,bend=variation(row,strand,6)*5-2.5,xs=[end-3,end+6,end+12,end+(4-strand)*2+9];
    filament(xs,[sy,sy+bend,sy+bend,sy+bend/2],1.35,grain[1]);filament(xs,[sy-.26,sy+bend-.26,sy+bend-.26,sy+bend/2-.26],.37,grain[3],.64);
   }
   for(let col=0;col<n;col++){
    const x=start+col*step,palette=row===0||row===11?swatches[2]:mod(phase+picks[col])<2?swatches[0]:swatches[1];
    for(let strand=0;strand<4;strand++){
     const yy=y+strand*1.68,wave=(variation(col,row,strand)-.5)*1.4,xx=[x+.20,x+4,x+11,x+step-.25],ys=[yy+.2,yy+wave-.52,yy+wave+.35,yy+.36];
     filament(xx,ys,1.96,palette[0]);filament(xx,ys.map(k=>k-.12),1.52,palette[1]);filament(xx,ys.map(k=>k-.35),.65,palette[2]);
     filament([x+2,x+4,x+11,x+13],ys.map(k=>k-.47),.27,palette[3],.59);
     for(let micro=0;micro<8;micro++){const mx=x+1+micro*1.82+variation(col,row,micro)*.26,my=yy+wave*.5;ctx.strokeStyle=micro%3===0?palette[0]:palette[3];ctx.globalAlpha=.20+variation(col,strand,micro)*.32;ctx.lineWidth=.31;ctx.beginPath();ctx.moveTo(mx-.55,my-.56);ctx.lineTo(mx+.20,my+.38);ctx.stroke();ctx.globalAlpha=1;}
    }
    if((col+row)%2===0){ctx.strokeStyle='rgba(15,9,9,.25)';ctx.lineWidth=.64;ctx.beginPath();ctx.moveTo(x+.32,y-.5);ctx.quadraticCurveTo(x+1.30,y+3,x+.24,y+6.3);ctx.stroke();}
   }
  }
  actions.querySelector('[data-turn=undo]').disabled=n===seed.length;
  actions.querySelector('[data-turn="1"]').disabled=n===cols;actions.querySelector('[data-turn="-1"]').disabled=n===cols;
  const count=n-seed.length;
  status.textContent=n===cols?(jp?'見本がいっぱいです。一段戻すか、やり直せます。':'The sample is full. Undo a pick or start over.'):(jp?'追加した段：'+count:'Picks you added: '+count);
 }
 if(ctx){
  actions.addEventListener('click',evt=>{
   const b=evt.target.closest('button[data-turn]');if(!b||b.disabled)return;
   const k=b.dataset.turn;
   if(k==='reset')picks=[...seed];else if(k==='undo'&&picks.length>seed.length)picks.pop();else if((k==='1'||k==='-1')&&picks.length<cols)picks.push(mod(picks.at(-1)+Number(k)));
   draw();if(b.disabled&&document.activeElement===b)actions.querySelector('button:not(:disabled)')?.focus();
  });draw();cv.hidden=false;actions.hidden=false;
 }
}
