const root=document.querySelector('[data-brush-lab]');
if(root){
 const q=s=>root.querySelector(s),cv=q('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),width=q('[data-brush-width]'),undo=q('[data-brush-undo]'),status=q('[role=status]'),jp=root.dataset.jp==='1',history=[],W=cv.width,H=cv.height;
 let active=null,last=null,smooth=0,seed=19;
 const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 function paper(){let grain=g.createImageData(W,H);seed=927;for(let i=0;i<grain.data.length;i+=4){let f=Math.floor(rand()*16-8);grain.data[i]=244+f;grain.data[i+1]=236+f;grain.data[i+2]=216+f;grain.data[i+3]=255;}g.putImageData(grain,0,0);}
 function snapshot(){history.push(g.getImageData(0,0,W,H));if(history.length>5)history.shift();undo.disabled=false;}
 function dab(x,y,r,angle,opacity=1){
  g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha=.85*opacity;
  const grad=g.createRadialGradient(-r*.1,-r*.06,r*.08,0,0,r);grad.addColorStop(0,'#171913');grad.addColorStop(.74,'#25271f');grad.addColorStop(.94,'#292b218c');grad.addColorStop(1,'#292b2100');
  g.fillStyle=grad;g.beginPath();g.ellipse(0,0,r,r*.56,0,0,Math.PI*2);g.fill();
  g.globalAlpha=.17*opacity;g.fillStyle='#23251d';for(let z=0;z<4;z++){const a=rand()*2-1,b=rand()*2-1;if(a*a+b*b<1){g.beginPath();g.ellipse(a*r,b*r*.55,.6+rand(),.38,0,0,Math.PI*2);g.fill()}}g.restore();
 }
 function from(ev){const b=cv.getBoundingClientRect();return {x:(ev.clientX-b.left)*W/b.width,y:(ev.clientY-b.top)*H/b.height,t:ev.timeStamp,p:ev.pointerType==='pen'?ev.pressure:0};}
 function begin(pt){last=pt;smooth=Number(width.value)*.27;dab(pt.x,pt.y,smooth,-.45);}
 function move(pt){if(!last)return;const dx=pt.x-last.x,dy=pt.y-last.y,dist=Math.hypot(dx,dy);if(dist<.35)return;
  const speed=dist/Math.max(10,pt.t-last.t),base=Number(width.value)*.5,r=pt.p>0?base*(.25+.75*pt.p):base*(.25+.75/(1+speed*.58)),steps=Math.max(1,Math.ceil(dist/2.1)),a=Math.atan2(dy,dx)+.6,old=smooth;
  for(let i=1;i<=steps;i++){const f=i/steps;dab(last.x+dx*f,last.y+dy*f,Math.max(2,old+(r-old)*f),a,Math.max(.58,1-speed*.025));}smooth=r;last=pt;
 }
 function demo(){snapshot();paper();seed=163;const pts=[[127,286,0],[146,266,125],[173,276,215],[225,278,365],[291,275,495],[370,267,650],[455,261,795],[545,254,910],[622,246,990],[700,229,1040],[761,216,1070]];
  begin({x:pts[0][0],y:pts[0][1],t:0,p:.69});for(let i=1;i<pts.length;i++){const a=pts[i];move({x:a[0],y:a[1],t:a[2],p:i>=9?.17:Math.min(.96,.57+i*.05)});}last=null;status.textContent=jp?'見本です。白紙に戻して、あなたの一画を書いてください。':'A sample stroke. Clear the sheet to write your own.';
 }
 if(g){paper();demo();history.length=0;undo.disabled=true;cv.hidden=false;q('.brush-paper img').hidden=true;q('.brush-controls').hidden=false;
  cv.addEventListener('pointerdown',ev=>{if(active!==null)return;ev.preventDefault();active=ev.pointerId;cv.setPointerCapture(ev.pointerId);snapshot();begin(from(ev));status.textContent='';});
  cv.addEventListener('pointermove',ev=>{if(ev.pointerId!==active)return;for(const e of ev.getCoalescedEvents?.().length?ev.getCoalescedEvents():[ev])move(from(e));});
  const end=ev=>{if(ev.pointerId!==active)return;active=null;last=null;status.textContent=jp?'一画が残りました。':'One stroke captured.';};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  function activate(button,action){
   let touchTime=-Infinity;
   button.addEventListener('pointerup',ev=>{
    if(ev.pointerType!=='touch'&&ev.pointerType!=='pen')return;
    if(button.disabled)return;touchTime=performance.now();ev.preventDefault();action();
   });
   button.addEventListener('click',ev=>{
    if(performance.now()-touchTime<500&&ev.detail!==0)return;
    if(!button.disabled)action();
   });
  }
  activate(q('[data-brush-clear]'),()=>{snapshot();paper();status.textContent='';});
  activate(undo,()=>{if(history.length)g.putImageData(history.pop(),0,0);undo.disabled=!history.length;status.textContent='';});
  activate(q('[data-brush-demo]'),demo);
 }
}
