const el=document.querySelector('[data-mosaic]');
if(el){
const q=s=>el.querySelector(s),canvas=q('canvas'),c=canvas.getContext('2d'),jp=document.documentElement.lang==='ja';
if(c){
const palettes={foam:['#e9dbb6','#fbefd4','#b4a995'],blue:['#327984','#4e969b','#67a6a1'],deep:['#153149','#214865','#2f5874'],gold:['#c28036','#e4ad58','#aa622a']};
const zones=['crest','body','shade'];let selected='foam',paint={};
const img=new Image();img.src='/assets/mosaic-art-large.webp';
const noise=(x,y)=>{const n=Math.sin(x*131.17+y*73.91)*43758.5453;return n-Math.floor(n)};
const wave=x=>290+65*Math.cos((x-80)/130)+23*Math.sin(x/58);
function draw(){
 c.fillStyle='#171b20';c.fillRect(0,0,960,600);
 for(let r=0;r<24;r++)for(let k=-1;k<40;k++){
  const x=k*25+(r%2)*12.5,y=20+r*24,dy=y-wave(x);if(x<23||x>936||y>580)continue;
  const zone=dy>-9&&dy<32?'crest':dy>=32&&dy<97?'body':dy>=97&&dy<155?'shade':null;
  const n=noise(k,r),p=palettes[(zone&&paint[zone])||(dy<0?(dy<-45?'deep':'blue'):dy<25?'foam':dy<110?'blue':'deep')];
  const w=21+n*2,h=19+n*2,a=(noise(r,k)-.5)*.28+(zone?Math.atan((wave(x+2)-wave(x-2))/4)*.23:0);
  c.save();c.translate(x,y);c.rotate(a);c.beginPath();if(c.roundRect)c.roundRect(-w/2,-h/2,w,h,2.7);else c.rect(-w/2,-h/2,w,h);
  c.shadowColor='#000b';c.shadowBlur=3;c.shadowOffsetY=3;c.fillStyle=p[Math.floor(n*3)];c.fill();c.shadowBlur=0;c.shadowOffsetY=0;c.clip();
  if(img.complete&&img.naturalWidth){c.globalCompositeOperation='overlay';c.globalAlpha=.29;c.drawImage(img,440+Math.floor(n*320),270+(r%4)*35,34,34,-w/2,-h/2,w,h);c.globalCompositeOperation='source-over';c.globalAlpha=1;}
  const g=c.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,'#fff9');g.addColorStop(.3,'#fff0');g.addColorStop(.73,'#0000');g.addColorStop(1,'#0009');c.fillStyle=g;c.fillRect(-w/2,-h/2,w,h);c.restore();
 }
}
const controls=q('[data-mosaic-controls]'), status=q('[data-mosaic-status]');
function place(z){paint[z]=selected; draw();status.textContent=jp?'色を敷きました。別の場所にも置いて見比べられます。':'Tiles laid. Try another band to compare the effect.';}
controls.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.tile){selected=b.dataset.tile;controls.querySelectorAll('[data-tile]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));}
 if(b.dataset.place)place(b.dataset.place);
 if(b.hasAttribute('data-mosaic-reset')){paint={};status.textContent='';draw();}
});
canvas.addEventListener('click',e=>{const b=canvas.getBoundingClientRect(), x=(e.clientX-b.left)*960/b.width,y=(e.clientY-b.top)*600/b.height,d=y-wave(x);place(zones[d<32?0:d<97?1:2]);});
img.addEventListener('load',draw,{once:true});draw();canvas.hidden=false;controls.hidden=false;
}}
