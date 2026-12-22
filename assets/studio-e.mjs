for(const el of document.querySelectorAll('[data-fiber]')) init(el);
function init(el) {
 const t=(j,e)=>document.documentElement.lang.startsWith('ja')?j:e;
 const key=el.dataset.fiber, board=el.querySelector('.fiber-board'), cv=board.querySelector('canvas'), c=cv.getContext('2d');
 const status=board.querySelector('output'), sliders=[...board.querySelectorAll('input')];
 const {sin,cos,PI,exp,round,floor,hypot}=Math, tau=2*PI;
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 const button=id=>board.querySelector('[data-act="'+id+'"]');
 const say=s=>status.textContent=s;
 const area=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 function dot(x,y,w,h,color,r=0){
   c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fillStyle=color;c.fill();
 }
 function line(x,y,u,v,width,color){
   c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=width;c.stroke();
 }
 function yarn(x,y,u,v,w,col){
   line(x,y+1,u,v+1,w+1,'#130f0966');line(x,y,u,v,w,col);
   line(x-w*.17,y-w*.2,u-w*.17,v-w*.2,w*.22,'#fff9df75');
 }
 function ramp(x,y,u,v,...colors){
   const g=c.createLinearGradient(x,y,u,v);
   colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
 }
 const cream='#f3dfb0',navy='#22526b',rust='#b43a2c',leaf='#237260',gold='#d99949';
 function grain(){
   for(let i=0;i<420;i++){
     area(i,0,.4,315,i%3?'#28170818':'#fff9d039');
     area(0,i,420,.5,i%4?'#fff8ea19':'#26130324');
   }
 }
 const under=(a='#44342c',b='#201816')=>area(0,0,420,315,ramp(0,0,420,315,a,b));
 let s, focus, seed;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 const grid=()=>seq(80,()=>null);
 const wind=i=>(floor(i/6)%2?[3,2]:[0,1])[i%2];
 const diamonds=i=>(floor(i/6)%2?[1,0]:[2,3])[i%2];
 const valley=i=>round(9+Math.abs(i-16)*1.6+sin(i*.6)*2);
 const wool=key==="felt" ? seq(6400,()=>[Math.random()*tau,Math.sqrt(Math.random()),Math.random()-.5]) : [];
 function reset(){
   sliders.forEach(a=>a.value=a.defaultValue);
   s={steps:[],rows:[],wet:false,marks:0,pressure:new Float32Array(wool.length),color:navy,tiles:seq(24,diamonds),mount:seq(33,valley),cells:grid()};
   [14,15,23,26,34,35].forEach(i=>s.cells[i]=rust);
   [44,54,55,56,63,64,74].forEach(i=>s.cells[i]=leaf);
   focus=[189,135];
 }
 // Accumulate pressure per fiber so strokes stay responsive on long sessions.
 function punch(u,v){
   for(let i=0;i<wool.length;i++){
     const [a,r]=wool[i];
     const x=210+120*r*cos(a),y=164+119*r*sin(a);
     s.pressure[i]+=.23*exp(-((x-u)**2+(y-v)**2)/1800);
   }
   s.marks++;
 }
 function render(){
   seed=112;
   c.setTransform(2,0,0,2,0,0);c.lineCap='round';
   const k=Object.fromEntries(sliders.map(a=>[a.dataset.knob,+a.value]));
   const {flare,rows,offset,gap,level,count,space,depth,x,size,picot,close}=k;
   c.save();
   switch(key){
   case 'basket':{
     under('#eee4cc','#a08c78');
     const y=250-rows*12,r=120+flare;
     dot(215,260,138,36,'#421b0e55');
     dot(210,y,r,35,ramp(210,y-35,210,y+35,'#91521c','#351807'));
     for(let j=0;j<6;j++){
       c.beginPath();c.ellipse(210,y+8*j,r-1-j*2,35,0,PI,tau);
       c.strokeStyle='#17070155';c.lineWidth=2;c.stroke();
     }
     for(let i=0;i<=34;i++){
       const a=PI*i/34;
       yarn(210+120*cos(a),250+32*sin(a),210+r*cos(a),y+35*sin(a),8,'#b47138');
     }
     for(let j=0;j<rows;j++)for(let i=0;i<34;i++){
       const rj=120+flare*(j+.5)/rows,a=i*PI/34,b=(i+1)*PI/34;
       const X=a=>210+rj*cos(a),Y=a=>244-12*j+(32+3*j/rows)*sin(a);
       const col=j===rows-3?['#321513','#953427','#511911']:['#80401b','#efbf75','#a46326'];
       const yy=(Y(a)+Y(b))/2;
       line(X(a),Y(a),X(b),Y(b),11,ramp(0,yy-6,0,yy+6,...col));
       for(let g=0;g<5;g++){const h=rand()*9-4;line(X(a),Y(a)+h,X(b),Y(b)+h,.45,'#522d1544')}
       if((i+j)%2)yarn(X(a),Y(a)-5,X(a),Y(a)+5,7,'#d89c54');
     }
     c.beginPath();c.ellipse(210,y,r,35,0,0,tau);c.lineWidth=8;c.strokeStyle='#a76530';c.stroke();
     for(let a=0;a<tau;a+=.042)yarn(210+(r-3)*cos(a),y+32*sin(a),210+(r+3)*cos(a+.012),y+38*sin(a),3,'#e7b973');
     say(t(rows+'段 ／ 口幅は底の約'+(r/120).toFixed(2)+'倍',rows+' rows · Rim to base ratio '+(r/120).toFixed(2)));break;
   }
   case 'print':{
     under('#fff4d7','#d9c79f');
     for(let j=0;j<=4;j++)for(let i=-1;i<6;i++){
       c.save();c.translate(34+i*87+(s.stagger&&j%2?43.5:0),16+j*77);
       for(let n=0;n<8;n++){
         c.rotate(PI/4);
         dot(0,21,6.7,14,navy);dot(-.8,22,1,8,'#eddbb1');
         dot(12,28,2,2,leaf);dot(9,18,2.5,4.2,leaf,-.45);
       }
       dot(offset,0,8,8,rust);dot(offset,0,3,3,'#efdaa3');c.restore();
     }
     for(let i=0;i<6200;i++)dot(rand()*420,rand()*315,.3+rand()*.9,.5,'#fff0c579');
     grain();say(t('赤のずれ ','Red offset ')+offset+' · '+(s.stagger?t('半送り','Half-drop'):t('整列','Straight repeat')));break;
   }
   case 'lace':{
     under('#ba7245','#6e3524');grain();
     let colors=[navy,cream,'#f8d579','#faf8e4'];
     const X=i=>114+i*64;
     const moves=s.steps.slice(-7);
     for(const op of s.steps.slice(0,-7))colors=swap(op,colors);
     for(let i=0;i<4;i++){
       dot(X(i),18,6,6,gold);dot(X(i)-1,16,2,2,'white');
       yarn(X(i),22,X(i),42,5,colors[i]);
     }
     let y=42;
     for(const op of moves){
       const next=swap(op,colors);
       for(const i of (op==='cross'?[3,2,1,0]:[0,2,1,3])) yarn(X(i),y,X(next.indexOf(colors[i])),y+23,5,colors[i]);
       y+=23;colors=next;
     }
     for(let i=0;i<4;i++){
       const x=X(i);yarn(x,y,x,240,5,colors[i]);
       const g=ramp(x-11,0,x+11,0,'#4e2514','#d59954','#763913','#31150a');
       dot(x,268,10,37,g);dot(x,239,12,5,g);
       for(let j=0;j<7;j++)yarn(x-8,243+3*j,x+8,244+3*j,3,colors[i]);
     }
     button('undo').disabled=!s.steps.length;
     say(t('青は左から'+(colors.indexOf(navy)+1)+'本目','Blue is number '+(colors.indexOf(navy)+1)+' from the left')+' · '+s.steps.length+t('手',s.steps.length===1?' move':' moves'));break;
   }
   case 'bird':{
     under('#abc4b2','#45594f');dot(217,276,128,25,'#14161066');
     dot(210,151,116,121,'#81491e');
     for(let j=1;j<=15;j++){
       const a=PI*j/16,r=115*sin(a),y=151-119*cos(a);
       for(let i=-11;i<11;i++){
         const x=n=>210+r*sin(PI*n/22);
         const col=j>=12?cream:gold;
         yarn(x(i),y-7,x(i+.5),y+7,9,col);
         yarn(x(i+.5),y+7,x(i+1),y-7,9,col);
       }
     }
     const shade=c.createRadialGradient(163,85,4,210,151,129);shade.addColorStop(0,'#fff6af66');shade.addColorStop(.55,'#ffcb3900');shade.addColorStop(1,'#431204bb');
     dot(210,151,119,126,shade);
     for(let i of [-1,1]){
       const x=210+i*115*sin(PI*level/16)*sin(PI*gap/44),y=151-119*cos(PI*level/16);
       dot(x,y,10,12,'#301e19');dot(x-3,y-4,3,3,'white');
     }
     for(let i=0;i<6;i++)yarn(191+i*3,200+i*3,229-i*3,200+i*3,4,rust);
     say(t(level+'段目 ／ '+gap+'目の間隔','Row '+level+' · '+gap+' stitches apart'));break;
   }
   case 'cross':{
     under('#fff7df','#e0cc9f');grain();
     for(let j=0;j<=8;j++)for(let i=0;i<=10;i++){
       const x=35+i*35,y=18+j*35;dot(x,y,3,3,'#6f5339');
       const col=s.cells[j*10+i];if(!col||i===10)continue;
       for(let d=-2;d<=2;d+=2)yarn(x+d,y,x+35+d,y+35,3,col);
       for(let d=-2;d<=2;d+=2)yarn(x+35+d,y,x+d,y+35,3,col);
     }
     for(const [id,col] of Object.entries({red:rust,blue:navy,green:leaf})){
       button(id).style.background=col;button(id).setAttribute('aria-pressed',s.color===col);
     }
     say(s.cells.filter(Boolean).length+t('針 ／ ',' stitches · ')+({[rust]:t('茜','Madder'),[leaf]:t('葉緑','Leaf'),[navy]:t('紺','Navy')})[s.color]);break;
   }
   case 'cord':{
     under('#8d8471','#544f42');
     yarn(27,24,393,24,14,'#885130');
     c.shadowColor='#24110b85';c.shadowBlur=5;c.shadowOffsetX=6;c.shadowOffsetY=4;
     for(let i=0;i<12;i++){
       let x=45+i*30,y=30;
       for(let j=0;j<count;j++){
         const h=(i+j)%2?-1:1;
         const u=i+h<0||i+h>=12?x:45+i*30+h*13;
         for(let d of [-3,3])yarn(x+d,y,u+d,y+space,4,cream);
         y+=space;x=u;
         if(h===1&&i<11)for(let n=-2;n<=2;n++)yarn(x-6,y+n*3,x+10,y+n*3+(n%2?2:-2),4,cream);
       }
       for(let d=-4;d<5;d+=1.5)yarn(x+d,y,x+2*d,300-count*2+rand()*9,1.7,cream);
     }
     say(t(count+'段 ／ 房の長さの目安 ','Rows '+count+' · Estimated fringe ')+round((270-count*(2+space))/270*100)+'%');break;
   }
   case 'indigo':{
     under('#5a412c','#1c211e');
     for(let i=0;i<263;i++){
       const n=s.rows.filter(d=>i>=263*(1-d/100)).length;
       const wet=s.wet&&i>=263*(1-s.rows.at(-1)/100);
       const f=exp(-n*.57+(rand()-.5)*.12);
       area(62,i+25,296,1,wet?'#819840':`rgb(${14+225*f},${43+189*f},${92+117*f})`);
     }
     grain();
     const y=25+263*(1-depth/100);
     for(let i=42;i<379;i+=11)line(i,y,i+5,y,1.7,'#e98b56');
     button('air').disabled=!s.wet;button('dip').disabled=!!s.wet;
     say(depth+'% · '+s.rows.length+t('回 ／ ',s.rows.length===1?' dip · ':' dips · ')+(s.wet?t('酸化前','Before oxidation'):t('空気中','In air')));break;
   }
   case 'felt':{
     under('#fff1d9','#bead95'); dot(220,280,91,14,'#3a221434');
     yarn(210,100,219,24,7,'#74562e');dot(240,37,28,10,leaf,-.36);
     for(let i=0;i<wool.length;i++){
       const [a,r,n]=wool[i];
       let x=210+120*r*cos(a),y=164+119*r*sin(a),f=s.press||0;
       f+=s.pressure[i];
       const k=.68+.32*exp(-f),len=(7+20*exp(-f))*(1+n);
       x=210+(x-210)*k;y=164+(y-164)*k;
       const light=47-11*r*(cos(a)+sin(a))+n*22;
       line(x,y,x+len*sin(a+n*6),y+len*cos(a+n*6),1.6,`hsla(8,69%,${light}%,.68)`);
     }
     say(t('局所の圧縮 ','Local punches ')+s.marks+' · '+t('全体 ','Full passes ')+round((s.press||0)*5));break;
   }
   case 'quilt':{
     under('#d6af7d','#74493a');
     s.tiles.forEach((angle,i)=>{
       c.save();c.translate(45+66*(i%6),58+66*floor(i/6));c.rotate(angle*PI/2);
       area(-33,-33,66,66,cream);
       for(let j=-30;j<32;j+=8)for(let k=-30;k<32;k+=8)dot(j,k,1.6,1.6,'#b88d56');
       c.beginPath();c.moveTo(-33,-33);c.lineTo(33,-33);c.lineTo(-33,33);c.closePath();
       c.fillStyle=(i+floor(i/6))%2?navy:rust;c.fill();
       c.save();c.clip();
       for(let x=-32;x<33;x+=14){
         area(x,-33,3,66,'#ffefa227');area(-33,x,66,3,'#ffefa227');
       }
       c.restore();c.setLineDash([3,3]);
       line(32,-28,-28,32,1,'#4a3e3899');
       c.strokeStyle='#321d1755';c.strokeRect(-29,-29,58,58);
       c.setLineDash([]);c.strokeRect(-33,-33,66,66);c.restore();
     });
     grain();say(t('回した枚数 ','Pieces turned ')+(s.turns||0)+' · 6 × 4');break;
   }
   case 'resist':{
     under('#87452a','#39251f');
     const w=s.open?72:270;
     const X=s.open?30:75,Y=s.open?13:22,N=s.open?5:1,M=s.open?4:1;
     for(let i=0;i<N;i++)for(let j=0;j<M;j++){
       c.save();c.translate(X+w*(i+i%2),Y+w*(j+j%2));c.scale(i%2?-1:1,j%2?-1:1);
       area(0,0,w,w,s.open?'#143966':cream);
       c.beginPath();c.rect(0,0,w,w);c.clip();
       c.scale(w/100,w/100);c.translate(x,42);
       if(s.open){
         const g=c.createRadialGradient(0,0,0,0,0,size+9);
         g.addColorStop(0,'#fff6d7');g.addColorStop(.55,'#ede4ce');g.addColorStop(.83,'#aac6d8');g.addColorStop(1,'#13396e00');
         dot(0,0,size+9,size+9,g);
         for(let k=0;k<600;k++){
           const a=rand()*tau,r=size+rand()*9-5;
           line(r*cos(a),r*sin(a),(r+rand()*6)*cos(a),(r+rand()*6)*sin(a),.6,rand()<.5?'#fffcec60':'#10336054');
         }
       }else{
         dot(1,2,size,size,'#421d1155');dot(0,0,size,size,ramp(-size,0,size,0,'#7f4b29','#e2b171','#90623c'));
         for(let i=-size;i<size;i+=.7){
           const h=Math.sqrt(size*size-i*i);
           line(i,-h,i,h,.2,'#68361566');
         }
       }
       c.restore();
     }
     grain();say(s.open?t('蛇腹折りを開いた布 ／ 5 × 4','Accordion folds opened · 5 × 4'):t('折った布と丸板','Folded cloth and round board'));break;
   }
   case 'loom':{
     under('#83684f','#462e29');
     yarn(20,18,400,18,14,'#c08349');
     for(let i=0;i<33;i++){
       const x=50+10*i;
       yarn(x,17,x,265,2.8,cream);
       const u=s.fringe?60+30*floor(i/3):x;
       yarn(x,265,u,282,2.8,cream);yarn(u,282,x,309-rand()*5,2.7,cream);
     }
     // Separate wefts turn back at the edge of each color field.
     for(let j=0;j<38;j++){
       const y=262-5.8*j;
       for(let i=0;i<33;i++){
         const h=s.mount[i],x=50+10*i;
         const col=j<h?(j<h*.55?navy:leaf):j<31?'#ecb65c':'#efddac';
         yarn(x-4.8,y,x+4.8,y,5.6,col);
         if((i+j)%2)yarn(x,y-2,x,y+2,1.5,'#b8905d');
       }
     }
     say(t('経糸33本 ／ 最も高い山は','33 warp ends · Highest peak ')+Math.max(...s.mount)+t('段',' rows'));break;
   }
   case 'ring':{
     under('#2b5359','#10272d');grain();
     c.translate(210,157);
     for(let i=0;i<6;i++){
       c.rotate(tau/6);
       const a0=(100-close)*.009;
       // The central thread is visible between the two ends until the ring closes.
       yarn(-37*sin(a0),-69+55*cos(a0),37*sin(a0),-69+55*cos(a0),2,cream);
       for(let n=0;n<28;n++){
         const a=a0+(tau-2*a0)*n/28,b=a0+(tau-2*a0)*(n+1)/28;
         const x=a=>37*sin(a),y=a=>-69+55*cos(a);
         yarn(x(a),y(a),x(b),y(b),5,cream);
         for(let d of [a,(a+b)/2]){
           yarn(x(d)-4*sin(d),y(d)-4*cos(d),x(d)+4*sin(d),y(d)+4*cos(d),3,'#edd6a0');
         }
         if(n>=10&&n<=18&&n%4===2){
           c.save();c.translate(x(a),y(a));c.rotate(-a);
           c.beginPath();c.ellipse(0,picot/2+3,4,picot/2+3,0,0,tau);
           c.lineWidth=2;c.strokeStyle=cream;c.stroke();c.restore();
         }
       }
     }
     say(close+'% · '+t('輪ごとにピコが3つ','Three picots per ring'));break;
   }
   }
   c.restore();
   if(cv.matches(':focus-visible')&&cv.hasAttribute('tabindex')){
     c.beginPath();c.arc(...focus,11,0,tau);c.strokeStyle='#222';c.lineWidth=4;c.stroke();c.strokeStyle='white';c.lineWidth=2;c.stroke();
   }
 }
 function swap(op,[a,b,c,d]){return op==='cross'?[a,c,b,d]:[b,a,d,c]}
 board.addEventListener('click',e=>{
   const id=e.target.dataset.act;
   if(!id)return;
   switch(id){
   case 'reset': reset();break;
   case 'cross':case 'twist':s.steps.push(id);break;
   case 'undo':s.steps.pop();break;
   case 'red':s.color=rust;break;
   case 'green':s.color=leaf;break;
   case 'blue':s.color=navy;break;
   case 'blank':s.cells=grid();break;
   case 'dip':s.rows.push(+sliders[0].value);s.wet=true;break;
   case 'air':s.wet=false;break;
   case 'roll':s.press=(s.press||0)+.2;break;
   case 'crown':for(let i=0;i<4;i++)punch(210,52);break;
   case 'wind':case 'diamond':case 'mix':
     s.tiles=seq(24,id==='wind'?wind:id==='diamond'?diamonds:()=>floor(Math.random()*4));s.turns=0;break;
   case 'slope':s.mount=seq(33,i=>i+3);break;
   case 'valley':s.mount=seq(33,valley);break;
   default:s[id]=!s[id];
   }
   render();
 });
 sliders.forEach(input=>input.addEventListener('input',render));
 if(cv.hasAttribute('tabindex')){
   const [left,top,dx,dy,n,m]=({
     cross:[52.5,35.5,35,35,10,8],quilt:[45,58,66,66,6,4],
     felt:[10,10,12,12,34,25],loom:[50,48,10,5.8,33,37],
   })[key];
   function edit([x,y]){
     const col=clamp(round((x-left)/dx),0,n-1),row=clamp(round((y-top)/dy),0,m-1),i=row*n+col;
     focus=[left+dx*col,top+dy*row];
     switch(key){
       case 'cross':s.cells[i]=s.cells[i]===s.color?null:s.color;break;
       case 'quilt':s.tiles[i]=(s.tiles[i]+1)%4;s.turns=(s.turns||0)+1;break;
       case 'felt':punch(x,y);break;
       case 'loom':s.mount[col]=m-row;break;
     }
     render();
   }
   function point(e){
     const rect=cv.getBoundingClientRect();
     return [(e.clientX-rect.left)*420/rect.width,(e.clientY-rect.top)*315/rect.height];
   }
   cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);edit(point(e))};
   if(key==='felt'||key==='loom')cv.onpointermove=e=>{
     if(cv.hasPointerCapture(e.pointerId))edit(point(e));
   };
   cv.onfocus=cv.onblur=render;
   cv.onkeydown=e=>{
     if(e.key===' '||e.key==='Enter'){e.preventDefault();edit(focus);return}
     if(!e.key.startsWith('Arrow'))return;
     e.preventDefault();
     const [x,y]=focus;
     focus=[clamp(x+(e.key==='ArrowLeft'?-dx:e.key==='ArrowRight'?dx:0),left,left+dx*(n-1)),
       clamp(y+(e.key==='ArrowDown'?dy:e.key==='ArrowUp'?-dy:0),top,top+dy*(m-1))];
     if(key==='loom')edit(focus);else render();
   };
 }
 reset();render();board.hidden=false;
}
