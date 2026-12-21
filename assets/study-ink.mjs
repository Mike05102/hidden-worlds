export function mount(root){
 const get=x=>root.querySelector('[data-ink-'+x+']');
 const canvas=get('canvas'),ctx=canvas.getContext('2d');if(!ctx)return;
 const w=canvas.width,h=canvas.height,jp=document.documentElement.lang==='ja',media=matchMedia('(prefers-reduced-motion: reduce)');
 const note=(a,b)=>{get('message').textContent=jp?a:b};
 const tag=(a,b)=>{get('tag').textContent=jp?a:b};
 const ink=[],texture=document.createElement('canvas');texture.width=128;texture.height=128;
 const tx=texture.getContext('2d');if(!tx)return;
 const data=tx.createImageData(128,128);let seed=1907;
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<data.data.length;i+=4){const n=rnd();data.data[i]=data.data[i+1]=data.data[i+2]=n>.55?255:15;data.data[i+3]=Math.floor(Math.abs(n-.5)*35);}
 tx.putImageData(data,0,0);
 const fibres=ctx.createPattern(texture,'repeat');
 let breath=.10,printed=false,aFrame=0,angle=.32;
 const surface=ctx.createLinearGradient(0,0,w,h);surface.addColorStop(0,'#f3f1e2');surface.addColorStop(.48,'#d4ded9');surface.addColorStop(1,'#aebdb8');
 const stock=ctx.createLinearGradient(0,h,w,0);stock.addColorStop(0,'#e9dfc8');stock.addColorStop(1,'#fff7e5');
 function paint(){
  ctx.clearRect(0,0,w,h);ctx.fillStyle=printed?stock:surface;ctx.fillRect(0,0,w,h);
  if(fibres){ctx.fillStyle=fibres;ctx.fillRect(0,0,w,h);}
  const shade=ctx.createRadialGradient(w*.48,h*.43,20,w*.48,h*.43,w*.62);shade.addColorStop(0,'#ffffff00');shade.addColorStop(1,'#424d4526');ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
  for(let i=0;i<ink.length;i++){
   const {x,y,phase}=ink[i],growth=ink[i].growth;
   for(let k=0;k<21;k++){
    const radius=(9+k*(6.25+.36*Math.cos(phase+k)))*growth;
    ctx.beginPath();
    for(let q=0;q<=144;q++){
     const t=q*Math.PI/72,d=t-angle;
     const s=radius*(1+Math.sin(t*3+phase)*.045+breath*.19*Math.cos(d*2+.3)+breath*.145*Math.sin(t*4+radius*.033+phase));
     const sx=x+Math.cos(t)*s+breath*(radius*.16)*Math.sin(t*3+phase),
           sy=y+Math.sin(t)*s*.80+breath*(radius*.12)*Math.cos(t*2+phase);
     if(q===0)ctx.moveTo(sx,sy);else ctx.lineTo(sx,sy);
    }
    ctx.closePath();ctx.lineWidth=(k%4===0?1.92:1.22)+(1-growth)*.22;
    ctx.strokeStyle=(i%3===1?'rgba(65,75,69,':'rgba(33,46,43,')+((printed?.76:.62)*(1-k*.019))+')';ctx.stroke();
   }
  }
  if(!printed){ctx.strokeStyle='#5d6d615e';ctx.lineWidth=2;ctx.strokeRect(1,1,w-2,h-2);}
 }
 function animate(){
  cancelAnimationFrame(aFrame);
  if(media.matches){for(const a of ink)a.growth=1;paint();return;}
  const start=performance.now(),from=ink.map(a=>a.growth);
  const tick=(n)=>{
   const p=Math.min(1,(n-start)/550);
   for(const [i,a] of ink.entries())a.growth=from[i]+(1-from[i])*(1-Math.pow(1-p,3));
   paint();if(p<1)aFrame=requestAnimationFrame(tick);
  };aFrame=requestAnimationFrame(tick);
 }
 function refresh(){
  get('air').disabled=printed||ink.length===0;get('lift').disabled=printed||ink.length===0;get('add').disabled=printed||ink.length>=5;
 }
 function drop(x,y){
  if(printed||ink.length>=5)return;
  const spots=[[.36,.45],[.66,.52],[.49,.25],[.54,.72],[.23,.67]],spot=spots[ink.length];
  ink.push({x:x??w*spot[0],y:y??h*spot[1],phase:rnd()*Math.PI*2,growth:.1});refresh();animate();
  note('輪が重なりました。「風を送る」で、輪の間隔を変えられます。','The rings grow together. Send a breath to change their spacing.');
 }
 get('add').addEventListener('click',()=>drop());
 canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect();drop((e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height);});
 get('air').addEventListener('click',()=>{
  breath=breath>=1.24?.27:breath+.32;angle+=.60;paint();
  note('片側は細かく、反対側は幅広く。水面が少し動くだけで、同じ輪が別の模様になります。','The lines compress on one side and spread on the other. A little movement makes a new pattern.');
 });
 get('lift').addEventListener('click',()=>{
  cancelAnimationFrame(aFrame);for(const d of ink)d.growth=1;printed=true;paint();refresh();tag('紙に写した模様','LIFTED ON PAPER');
  note('紙の上に、自分でつくった模様が残りました。次は墨を落とす位置を変えて、二枚を比べてみてください。','Your design is on paper. Start again and drop the ink somewhere else to make a second print.');
 });
 get('reset').addEventListener('click',()=>{
  cancelAnimationFrame(aFrame);ink.length=0;breath=.10;printed=false;angle=.32;tag('水面','WATER SURFACE');paint();refresh();
  note('もう一枚。水面をタップすると、好きな場所から輪を広げられます。','Try another sheet. Tap anywhere on the water to choose where the rings begin.');
 });
 root.hidden=false;refresh();paint();
}
