(() => {
'use strict';
const W=640,H=330,PI=Math.PI,TAU=2*PI;
const cap=(x,a=0,b=100)=>Math.max(a,Math.min(b,x));
const xy=(cx,cy,r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
const lang=(ja,en)=>[ja,en], descriptions={
 sashiko:{title:lang('布を引かずに刺す','Keep the cloth flat'),hint:lang('針を進め、糸の張りを変えて布の縁を見比べます。','Advance the stitches, then vary tension and watch the cloth edge.'),ranges:[lang('糸の張り','Thread tension')],actions:[lang('針を2目進める','Advance two stitches')],initial:[40],out:s=>s.v[0]>63?lang('糸が強く張られ、縫い線の周囲が寄っています。','The taut thread is gathering the cloth around the stitch line.'):lang('針目をつないでも、布の端は平らに残ります。','The stitch line grows without drawing in the cloth.')},
 'visible-mending':{title:lang('穴の向こうに留める','Anchor beyond the hole'),hint:lang('当て布を直接動かすか、下の位置調整で、弱った縁を覆います。','Drag the patch or move it with the position controls until it covers the weak border.'),ranges:[lang('当て布の左右','Patch horizontal position'),lang('当て布の上下','Patch vertical position')],actions:[lang('角を縫い留める','Tack the corners')],initial:[32,65],out:s=>covered(s)?s.n?lang('傷んだ輪の外側。四隅の目が傷みの外に届きました。','The corners are secured beyond the worn area.'):lang('傷んだ輪を覆えています。四隅を留めて比べましょう。','The patch covers the worn border. Try tacking the corners.'):lang('弱った縁が見えています。当て布を移し、余裕を持たせます。','Some worn edge is still exposed. Move the patch before tacking.')},
 nalbinding:{title:lang('前の目につなぐ','Catch the previous loop'),hint:lang('古い目を拾う場合と拾わない場合で、次の輪とのつながりを比べます。','Compare a new loop with and without catching the previous row.'),ranges:[lang('輪を締める強さ','Loop tension')],actions:[lang('前の目を拾って通す','Catch the old loop'),lang('前の目を拾わずに通す','Skip the old loop')],initial:[40],out:s=>s.n===0?lang('下の列が前の目。新しい輪をそこにつなぐか選びます。','The lower row holds the old loops. Choose whether the next loop catches one.'):s.last===0?lang('新しい輪が前の目を通り、列同士がつながります。','The working yarn passes through the old loop, joining the rows.'):lang('新しい輪は上に浮き、下の列にはつながりません。','The new loop floats above the row instead of joining it.')},
 'loom-weaving':{title:lang('たて糸の上下を組む','Cross the warp and weft'),hint:lang('開口を切り替え、一段ずつ緯糸を通します。平織りになるか観察してください。','Switch the raised warp and insert a pick. See when plain weave appears.'),ranges:[lang('緯糸のゆとり','Weft slack')],actions:[lang('上げるたて糸を切り替え','Switch raised warp'),lang('緯糸を一段通す','Insert one weft pick')],initial:[57],out:s=>s.rows.length>1&&s.rows.at(-1)[0]===s.rows.at(-2)[0]?lang('同じたて糸が連続して上。交差が一段ずれず、縞になっています。','The same warp ends stayed up; the crossings repeat instead of alternating.'):s.v[0]<34?lang('緯糸にゆとりが少なく、布の縁が内側へ引かれます。','The tight weft is drawing in at the edges.'):lang('一段ごとに上下を入れ替えると、上・下の交差が互い違いになります。','Alternate the raised warp each pick to interlace in plain weave.')},
 kumihimo:{title:lang('糸を渡し、組み目を積む','Cross the strands to grow a cord'),hint:lang('上下の糸を渡したら台を回します。張りを変え、中央と組み目を比べてください。','Cross the upper and lower bundles, then turn the stand. Change the tension to compare crossings.'),ranges:[lang('糸の張り','Strand tension')],actions:[lang('上下の糸束を渡す','Cross two bundles'),lang('台を4分の1回す','Turn the stand ¼')],initial:[64],out:s=>s.turn===0&&s.cross>1?lang('同じ向きの糸が重なっています。台を回すと次の色が入ります。','The same orientation repeats. Turn the stand to bring a different bundle into the crossing.'):s.v[0]<40?lang('張りが弱いほど、交差から次の交差までの間が広がります。','Low tension leaves more room between crossings in this model.'):lang('台を回すと、目の前に来る糸束が入れ替わります。','Turning the stand brings a different pair of bundles into reach.')},
 temari:{title:lang('球を回し、地割りを見る','Turn the ball and read its divisions'),hint:lang('球を指で回し、赤道の印をずらします。花びらの間隔がどこで変わるでしょう。','Drag the ball to turn it, then move an equator mark and find which petals shift.'),ranges:[lang('球の回転','Ball rotation'),lang('赤道の印のずれ','Equator mark offset')],actions:[lang('球を少し回す','Turn the ball slightly')],initial:[33,50],out:s=>Math.abs(s.v[1]-50)<9?lang('印の間隔がそろい、左右の花びらが近い幅に見えます。','Evenly spaced marks give neighboring petals similar widths.'):lang('一つの印がずれると、その両側の花びらの幅に差が出ます。','An offset mark narrows one petal and widens its neighbor.')},
 'dorset-button':{title:lang('車輪の中心を整える','Find the cartwheel’s center'),hint:lang('中心を指で動かし、糸を巻きます。片側の輪に先に触れるかを見比べます。','Drag the hub, then add woven rounds. See which side reaches the rim first.'),ranges:[lang('中心の左右','Hub horizontal position'),lang('中心の上下','Hub vertical position')],actions:[lang('糸をもう一周巻く','Add one woven round')],initial:[62,41],out:s=>Math.hypot(s.v[0]-50,s.v[1]-50)<10?lang('中心と輪の間をそろえると、各スポークを均等に織れます。','With the hub centered, the spokes have similar working lengths.'):lang('短いスポーク側から先に縁へ届き、反対に余りができます。','The short spokes reach the rim sooner, leaving more open space on the far side.')}
};
const init=k=>({v:[...descriptions[k].initial], n:0,last:-1,shed:0, rows:[], nals:[],turn:0,cross:0,braid:[]});
function apply(k,s,a){
 if(a.type==='range'){const v=s.v.slice();v[a.i]=cap(a.value);return {...s,v,n:k==='visible-mending'?0:s.n};}
 const i=a.i;
 if(k==='loom-weaving'){
  if(i===0)return {...s,shed:1-s.shed};
  return {...s,rows:s.rows.length>=8?s.rows:[...s.rows,[s.shed,s.v[0]]]};
 }
 if(k==='nalbinding')return {...s,n:s.n+1,last:i,nals:s.nals.length>=7?[...s.nals.slice(0,-1),i]:[...s.nals,i]};
 if(k==='kumihimo'){
  if(i===1)return {...s,turn:(s.turn+1)%4,cross:0};
  return {...s,cross:s.cross+1,braid:[...s.braid,[s.turn,s.v[0]]].slice(-5)};
 }
 if(k==='temari')return {...s,v:[(s.v[0]+12)%101,s.v[1]]};
 return {...s,n:k==='dorset-button'?Math.min(7,s.n+1):k==='sashiko'?Math.min(18,s.n+2):1};
}
const col=['#dead57','#e8c978','#ac5b45','#8ba394','#e3d8b0','#d69780','#a992ad','#9fbed1'];
const rnd=i=>((Math.imul((i+12)*103177|0,1103515245)>>>0)%8192)/8192;
const path=(c,pts)=>{c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);};
function stroke(c,pts,color,width=1){path(c,pts);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function filament(c,pts,color,w=3){
 c.lineCap='round';c.lineJoin='round';
 stroke(c,pts,'#151911aa',w+2.2);stroke(c,pts,color,w);c.save();c.translate(-.5,-.75);stroke(c,pts,'#fff0bf5a',Math.max(.55,w*.22));c.restore();
}
function dot(c,x,y,r,f){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill();}
function rect(c,x,y,w,h,rad=7){
 c.beginPath();
 if(typeof c.roundRect==='function')c.roundRect(x,y,w,h,rad);
 else {const r=Math.min(rad,w/2,h/2);c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
}
function material(c,x,y,w,h,a,b,seed=4,rad=9){
 c.save();rect(c,x,y,w,h,rad);c.clip();
 let g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,a);g.addColorStop(.64,b);g.addColorStop(1,a);c.fillStyle=g;c.fillRect(x,y,w,h);
 for(let i=0;i<w/2.1;i++){const z=x+i*2.1;stroke(c,[[z,y],[z,y+h]],i%2?'#fff8da20':'#060e142b',.55+rnd(i+seed));}
 for(let i=0;i<h/2.6;i++){const z=y+i*2.6;stroke(c,[[x,z],[x+w,z]],i%2?'#fff8da17':'#060e142c',.55+rnd(i+77));}
 c.restore();
}
function table(c){const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#3e493c');g.addColorStop(.5,'#1c2924');g.addColorStop(1,'#111d19');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<80;i++){const y=i*4.2;stroke(c,[[0,y],[W,y+6]],i%2?'#e4dbad06':'#00000016',1+rnd(i)*1.2);}for(let i=0;i<330;i++){const x=rnd(i+893)*W,y=rnd(i+25)*H; dot(c,x,y,.55+rnd(i+14)*.6,i%2?'#fffce61b':'#06110c34');}}
function panel(c,x,y,w,h,a,b,rad=8){c.save();c.shadowColor='#050d0abe';c.shadowBlur=22;c.shadowOffsetY=14;rect(c,x,y,w,h,rad);c.fillStyle=b;c.fill();c.restore();material(c,x,y,w,h,a,b,4,rad);}
function sashiko(c,s){
 const x=62,y=46,w=511,h=230,T=Math.max(0,(s.v[0]-58)/42);
 c.save();c.translate(x,y);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w/2,-17*T,w,0);c.bezierCurveTo(w+8,55,w-36*T,150,w,230);c.quadraticCurveTo(w/2,230+20*T,0,230);c.bezierCurveTo(12,180,12*T,70,0,0);c.closePath();c.fillStyle='#23374b';c.shadowColor='#0009';c.shadowOffsetY=13;c.shadowBlur=24;c.fill();c.shadowBlur=0;c.shadowOffsetY=0;c.clip();material(c,0,0,w+10,h+20,'#40536e','#22364c',26,0);
 for(let r=0;r<7;r++)for(let j=0;j<7;j++){const u=j*76+((r%2)*38)-12,v=r*37-6;const pts=Array.from({length:25},(_,i)=>[u+39*Math.cos(PI*i/24),v+39*Math.sin(PI*i/24)]);for(let i=0;i<24;i+=4){if(r>3&&j>2)continue;filament(c,pts.slice(i,i+3),'#eee4be',1.6);}}
 const target=i=>[40+i*26,142+3.8*Math.sin(i*.6)+Math.sin(i*1.4)*T*15];
 for(let k=0;k<18;k++){const [px,py]=target(k);if(T>.015)stroke(c,[[px-6,py-23],[px+5,py],[px-8,py+24]],'#dce5ed13',1+T*3);if(k<s.n){filament(c,[[px-6,py],[px+8,py+Math.sin(k)*T*6]],'#f7ce7e',3.1);dot(c,px+8,py,.8,'#101c29');}else dot(c,px,py,1.2,'#d8e1db70');}
 const p=target(cap(s.n,0,17));filament(c,[[p[0]-6,p[1]],[p[0]-14,p[1]+33],[p[0]+28,p[1]+57],[p[0]+70,p[1]+26]],'#cf8e62',2.3);filament(c,[[p[0]+70,p[1]+26],[p[0]+115,p[1]+9]],'#bfc9bb',1.7);c.restore();
}
const covered=s=>Math.abs(s.v[0]-50)<10&&Math.abs(s.v[1]-50)<15;
function mending(c,s){
 panel(c,70,43,500,234,'#596b7a','#2b4255',18);
 const [x,y]=[320+(s.v[0]-50)*2.5,160+(s.v[1]-50)*1.55], warp=[];
 for(let i=0;i<120;i++){const Q=rnd(i+101),a=i*2.39996,px=320+Math.cos(a)*(37+Q*31),py=160+Math.sin(a)*(26+Q*23);warp.push([px,py]);}
 for(const [px,py] of warp){stroke(c,[[px-1,py-2],[px+7,py+4]],'#c4bda195',.9);}
 c.save();c.beginPath();c.moveTo(276,157);c.bezierCurveTo(286,123,326,178,368,136);c.bezierCurveTo(363,180,324,210,301,180);c.closePath();c.fillStyle='#151c24';c.fill();c.restore();
 panel(c,x-87,y-60,174,120,'#b19062','#826c50',13); for(let i=0;i<64;i++){const u=x-78+(i*2.42);stroke(c,[[u,y-52],[u+3,y+50]],'#d4b37e46',.85);}
 const corners=[[x-74,y-48],[x+74,y-48],[x+74,y+48],[x-74,y+48]];
 c.save();c.setLineDash([5,7]);stroke(c,[...corners,corners[0]],'#f2d2a696',1.2);c.restore();
 if(s.n&&covered(s))for(const [u,v] of corners){filament(c,[[u-8,v-6],[u+8,v+6]],'#f5d685',2.2);filament(c,[[u-8,v+6],[u+8,v-6]],'#f5d685',2.2);}
 else if(s.n)for(const [u,v] of corners)dot(c,u,v,3,'#e9a081');
}
function wool(c,x,y,rx,ry,color,joined){
 let pts=[];for(let i=0;i<=42;i++){const a=i/42*TAU;pts.push([x+Math.sin(a)*rx,y+Math.cos(a)*ry]);}
 filament(c,pts,color,6.4);
 if(joined)filament(c,[[x-rx*.43,y+ry],[x-rx*.12,y+ry+10],[x+rx*.48,y+ry+8]],color,4.4);
}
function nal(c,s){
 panel(c,64,39,520,244,'#524b3d','#332e28',20);
 const r=20-s.v[0]/11;
 for(let y=0;y<3;y++)for(let i=0;i<7;i++)wool(c,142+i*57+y*7,195+y*22,22,16,y%2?'#9d9276':'#bbae8e',true);
 for(let i=0;i<s.nals.length;i++){const cx=141+i*57,join=s.nals[i]===0,y=join?156:121;wool(c,cx,y,21,r,join?'#e9b863':'#d28970',join);if(join)filament(c,[[cx+7,184],[cx-4,199],[cx-11,191]],'#e9b863',3.1);}
 const next=136+(s.nals.length%7)*57;filament(c,[[next-48,96],[next+29,107],[next+71,118]],'#c1a171',10);dot(c,next+53,115,2.8,'#282019');
 filament(c,[[next+54,115],[next+75,71],[next+41,62],[next+10,63]],'#edc075',3.7);
}
function loom(c,s){
 panel(c,61,27,518,278,'#9a7549','#59452f',20);
 material(c,93,62,455,207,'#323328','#252a21',3,11);
 const left=132,stride=20,count=20,last=left+(count-1)*stride;
 for(let k=0;k<count;k++){const x=left+k*stride;filament(c,[[x,62],[x,270]],k%2===s.shed?'#f1e0b6':'#a49780',4.5);}
 for(let j=0;j<s.rows.length;j++){
  const [p,slack]=s.rows[j],y=246-j*18,inset=Math.max(0,(39-slack)*.5);
  const a=left-8+inset,b=last+8-inset;filament(c,[[a,y],[b,y]],j%2?'#d69b68':'#c47857',9);
  for(let k=0;k<count;k++)if(k%2===p){const x=left+k*stride;if(x>=a&&x<=b)filament(c,[[x,y-7],[x,y+7]],'#f3dfb3',5);}
 }
 c.save();c.translate(367,72);c.rotate(-.14);rect(c,0,0,128,21,9);c.fillStyle='#b58751';c.fill();filament(c,[[24,11],[104,11]],'#d49160',5);c.restore();
}
function braid(c,s){
 const cx=308,cy=152,R=117;
 c.save();c.shadowColor='#000d';c.shadowBlur=22;c.shadowOffsetY=9;dot(c,cx,cy,R,'#8b6c4c');c.restore();
 const g=c.createRadialGradient(cx-32,cy-34,8,cx,cy,R);g.addColorStop(0,'#dfb780');g.addColorStop(.8,'#a48159');g.addColorStop(1,'#6e513b');dot(c,cx,cy,R,g);
 for(let k=0;k<72;k++){const a=k*TAU/72;stroke(c,[xy(cx,cy,R-4,a),xy(cx,cy,R-12,a)],k%2?'#4b362c54':'#f9dfaa4a',.8);}
 dot(c,cx,cy,25,'#251d1a');dot(c,cx,cy,20,'#151f1b');
 const offset=s.turn*PI/2;
 for(let i=0;i<8;i++){const a=i*TAU/8+offset;const p=xy(cx,cy,R-7,a),q=xy(cx,cy,6,(i%4===s.cross%4?-1:1)*a);const bend=(1-s.v[0]/100)*31;filament(c,[p,[(p[0]+cx)/2+bend*Math.cos(a+.5),(p[1]+cy)/2+bend*Math.sin(a+.5)],q],col[i],4);dot(c,...p,6,col[i]);}
 const group=s.braid;
 for(let j=0;j<group.length;j++){const [t,tension]=group[j],y=cy+32+j*24,cxD=440+j*8,width=16+(100-tension)*.16;for(let i=0;i<4;i++){const d=i%2===0?1:-1;filament(c,[[cxD-width*d,y-8+i*2],[cxD+width*d,y+4+i*2]],col[(i+t*2)%8],3.4);}}
}
function ball(c,s){
 const x=320,y=160,R=125,ang=(s.v[0]-50)/100*TAU,tilt=.35;
 c.save();c.shadowColor='#010503d8';c.shadowOffsetY=15;c.shadowBlur=26; dot(c,x,y,R,'#23394d');c.restore();
 c.save();c.beginPath();c.arc(x,y,R,0,TAU);c.clip();const g=c.createRadialGradient(x-39,y-46,8,x,y,R);g.addColorStop(0,'#526c7c');g.addColorStop(.6,'#294252');g.addColorStop(1,'#101d2d');dot(c,x,y,R,g);
 const proj=(th,ph)=>{const a=th+ang, m=Math.cos(ph), u=m*Math.sin(a), w=m*Math.cos(a), h=Math.sin(ph);return [x+R*u,y+R*(-h*Math.cos(tilt)+w*Math.sin(tilt))*.98,w*Math.cos(tilt)+h*Math.sin(tilt)];};
 const curve=(fn,color,width)=>{let last;for(let n=0;n<65;n++){const a=fn(n/64);if(last&&last[2]>0&&a[2]>0)stroke(c,[last.slice(0,2),a.slice(0,2)],color,width);last=a;}};
 for(let i=-32;i<33;i++)curve(t=>proj(TAU*t,i*PI/69),i%2?'#a9c1b32b':'#0616246a',.95);
 for(let i=0;i<10;i++){const dl=i===0?(s.v[1]-50)/50*.42:0,a=TAU*i/10+dl,b=TAU*(i+1)/10+(i===9?(s.v[1]-50)/50*.42:0);
  curve(t=>proj(a,(t-.5)*PI),'#f3d089',1.3);
  for(let j=0;j<5;j++){
   const amp=.95-j*.09;curve(t=>proj(a+(b-a)*t, Math.sin(t*PI)*amp),'#e7b983',1.55);
   curve(t=>proj(a+(b-a)*t,-Math.sin(t*PI)*amp),j%2?'#d38b7c':'#edc1a0',1.5);
  }
  const pin=proj(a,0);if(pin[2]>0)dot(c,pin[0],pin[1],3.4,'#e2b969');
 }
 curve(t=>proj(TAU*t,0),'#d9e3ad',2.35);c.restore();
}
function button(c,s){
 const x=320,y=163,R=114,N=14;
 panel(c,89,49,462,232,'#716853','#504634',25);
 let h=[x+(s.v[0]-50)*1.65,y+(s.v[1]-50)*1.65];
 const rim=Array.from({length:151},(_,i)=>xy(x,y,R,TAU*i/150));
 filament(c,rim,'#aeb58d',12);for(let k=0;k<125;k++){const a=k*TAU/125;filament(c,[xy(x,y,R+5,a),xy(x,y,R-5,a+.012)],k%2?'#d4d2a7':'#9caa82',1.8);}
 const points=Array.from({length:N},(_,i)=>xy(x,y,R-5,TAU*i/N));
 for(let i=0;i<N;i++)filament(c,[h,points[i]],'#e3c381',3);
 for(let j=1;j<=s.n;j++){
   const r=j*9+9;const line=points.map(([u,v],i)=>{const a=Math.atan2(v-h[1],u-h[0]),real=Math.min(r+(i%2===j%2?2.8:0),Math.hypot(u-h[0],v-h[1]));return xy(h[0],h[1],real,a);});
   filament(c,[...line,line[0]],j%2?'#e8c58c':'#ba8959',5);
 }
 dot(c,...h,8,'#e8c58c');dot(c,h[0]-2,h[1]-2,2.7,'#f2ddb1');
}
const painters={sashiko,'visible-mending':mending,nalbinding:nal,'loom-weaving':loom,kumihimo:braid,temari:ball,'dorset-button':button};
function paint(k,s,c){c.save();table(c);painters[k](c,s);c.restore();}
function start(el){
 const k=el.dataset.textileWorkbench, conf=descriptions[k];if(!conf||el.dataset.textileReady)return;
 const en=(el.getAttribute('lang')||document.documentElement.lang).startsWith('en'), ix=en?1:0, tr=l=>l[ix];
 const node=(tag,cl,msg)=>{const e=document.createElement(tag);if(cl)e.className=cl;if(msg)e.textContent=msg;return e;};
 const canvas=node('canvas','tw-canvas'), caption=node('h3','tw-title',tr(conf.title)), hint=node('p','tw-hint',tr(conf.hint)), outro=node('p','tw-out'), buttons=node('div','tw-buttons'), ram=node('div','tw-ranges'), header=node('div','tw-head'), layout=node('div','tw-ui');
 let dpr=cap(window.devicePixelRatio||1,1,2),state=init(k), activePointer=null, drag=false;
 canvas.width=W*dpr;canvas.height=H*dpr;canvas.setAttribute('aria-hidden','true');
 const c=canvas.getContext('2d');if(!c)return; c.scale(dpr,dpr);
 el.dataset.textileReady='1';el.classList.add('tw-shell');canvas.dataset.drag=String(['visible-mending','temari','dorset-button'].includes(k));
 outro.setAttribute('role','status');
 const vals=[];
 conf.ranges.forEach((b,i)=>{const row=node('label','tw-range'), title=node('span','tw-label',tr(b)), control=node('input',''), number=node('span','tw-number');
 control.type='range';control.min='0';control.max='100';control.value=state.v[i];number.setAttribute('aria-hidden','true'); row.append(title,number,control);ram.append(row);vals.push([control,number]);
 control.addEventListener('input',()=>update({type:'range',i,value:+control.value},true));});
 conf.actions.forEach((b,i)=>{ const a=node('button','tw-primary',tr(b));a.type='button';buttons.append(a);a.addEventListener('click',()=>update({type:'action',i}));});
 const reset=node('button','tw-reset',en?'Reset':'最初に戻す');reset.type='button';buttons.append(reset);reset.addEventListener('click',()=>{state=init(k);render(true);});
 header.append(node('span','tw-kicker',en?'TEXTILE WORKBENCH':'手仕事の標本室'),caption,hint);layout.append(ram,buttons,outro);
 el.append(header,canvas,layout,node('p','tw-foot',en?'An interactive explanation of structure, not a measurement or a substitute for a practical tutorial.':'構造を比べるための体験です。実物の計測や作業手順の再現ではありません。'));
 function render(announce=true){paint(k,state,c);vals.forEach(([input,value],i)=>{input.value=state.v[i];value.textContent=Math.round(state.v[i])+'%';});const msg=tr(conf.out(state));if(announce&&outro.textContent!==msg)outro.textContent=msg;canvas.dataset.effect=encodeURIComponent(JSON.stringify(state));}
 function update(a,announce=true){state=apply(k,state,a);render(announce);}
 function pointer(e){
  if(e.pointerId!==activePointer)return;
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;
  const pair=k==='temari'?[cap(x/W*100),state.v[1]]:k==='visible-mending'?[(x-320)/2.5+50,(y-160)/1.55+50]:[(x-320)/1.65+50,(y-163)/1.65+50];
  state=apply(k,state,{type:'range',i:0,value:pair[0]});
  if(k!=='temari')state=apply(k,state,{type:'range',i:1,value:pair[1]}); render(false);
 }
 if(canvas.dataset.drag==='true'){
  canvas.addEventListener('pointerdown',e=>{if(activePointer!==null||e.button!==0)return;activePointer=e.pointerId;canvas.setPointerCapture(e.pointerId);drag=true;pointer(e);});
  canvas.addEventListener('pointermove',e=>{if(drag)pointer(e);});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(e.pointerId!==activePointer)return;drag=false;activePointer=null;render(true);});
 }
 render(true);
}
if(typeof document!=='undefined')document.querySelectorAll('[data-textile-workbench]').forEach(start);
if(typeof module!=='undefined')module.exports={apply,init,descriptions,painters,paint};
})();
