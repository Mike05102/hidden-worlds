import records from './moon-2026/data.mjs';
const root=document.querySelector('.sg-moon'),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),range=root.querySelector('input'),label=root.querySelector('.moon-tools b'),out=root.querySelector('output'),play=root.querySelector('[data-play]'),note=root.querySelector('[data-spot-note]');
const ja=document.documentElement.lang==='ja',t=(a,b)=>ja?a:b;
const cache=new Map();
function image(i){const cached=cache.get(i);if(cached){cache.delete(i);cache.set(i,cached);return cached}const img=new Image();img.src='/assets/moon-2026/'+String(i).padStart(2,'0')+'.webp';cache.set(i,img);if(cache.size>6)cache.delete(cache.keys().next().value);return img}
let spot='all',timer=null,token=0;
const spots={tycho:[-43.31,-11.36],copernicus:[9.62,-20.08]};
function point(row){const rad=Math.PI/180,[lat,lon]=spots[spot].map(x=>x*rad),b=row.subearth.lat*rad,L=row.subearth.lon*rad,a=row.posangle*rad,r=row.diameter*.175;
 const x=r*Math.cos(lat)*Math.sin(lon-L),y=-r*(Math.sin(lat)*Math.cos(b)-Math.cos(lat)*Math.cos(lon-L)*Math.sin(b));
 return [365+x*Math.cos(a)+y*Math.sin(a),365-x*Math.sin(a)+y*Math.cos(a)];
}
function explain(){
 note.textContent=spot==='tycho'?t('ティコの白い筋は衝突で飛び散った物質の跡。満月付近と上弦付近を往復させると、光条とクレーターの影の見え方の違いを比べられます。','Tycho’s bright rays trace material thrown out by an impact. Alternate between the first quarter and full Moon to contrast the ray system with crater shadows.'):spot==='copernicus'?t('コペルニクスの縁と中央部に注目。光が低い角度で当たる時ほど、小さな地形の影が見つけやすくなります。','Look at the rim and central region of Copernicus. When sunlight is low, the shadows make relief easier to spot.'):t('月の暗い部分には地球から反射した光も届きます。丸い形が変わっているのではなく、太陽に照らされる面が変わっています。','Earthshine faintly illuminates the night side. The Moon stays round; we see a changing portion of its sunlit surface.');
}
async function render(){
 const i=Number(range.value),r=records[i],stamp=++token;
 label.textContent=ja?r.utc.slice(0,10).replace(/-/g,'/')+' 12:00 UTC':r.time.replace(' UT',' UTC');
 let im=image(i);try{await im.decode()}catch(e){if(stamp===token)out.textContent=t('月面画像を読み込めませんでした。','Moon image could not be loaded.');return}
 if(stamp!==token)return;
 ctx.fillStyle='#000';ctx.fillRect(0,0,730,730);
 if(spot==='all'){ctx.drawImage(im,0,0,730,730)}
 else{
  const [px,py]=point(r),size=310,x=Math.max(0,Math.min(730-size,px-size/2)),y=Math.max(0,Math.min(730-size,py-size/2));
  const scale=im.naturalWidth/730;ctx.drawImage(im,x*scale,y*scale,size*scale,size*scale,0,0,730,730);
  // Mark the tracked crater location, not a fake terrain overlay.
  const cx=(px-x)*730/size,cy=(py-y)*730/size;
  ctx.strokeStyle='#e6c57a';ctx.lineWidth=1.6;ctx.setLineDash([6,7]);ctx.beginPath();ctx.arc(cx,cy,44,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
 }
 out.textContent=t('照らされた割合 ','Illuminated ')+r.phase.toFixed(1)+'% · '+t('月齢 ','Age ')+r.age.toFixed(1)+t('日',' d')+' · '+t('地球中心から ','Geocentric distance ')+r.distance.toLocaleString()+' km';
 root.dataset.frame=String(r.frame);root.dataset.spot=spot;
 for(const j of [i+1,i-1,i+2])if(j>=0&&j<records.length)image(j);
}
function stop(){if(timer!==null){clearInterval(timer);timer=null}play.textContent=t('1か月を再生する','Play the month')}
function setDay(n){range.value=Math.max(0,Math.min(29,n));render()}
range.addEventListener('input',()=>{stop();render()});
root.querySelectorAll('[data-day]').forEach(b=>b.addEventListener('click',()=>{stop();setDay(+b.dataset.day)}));
root.querySelectorAll('[data-spot]').forEach(b=>b.addEventListener('click',()=>{spot=b.dataset.spot;root.querySelectorAll('[data-spot]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));explain();render()}));
play.addEventListener('click',()=>{if(timer!==null){stop();return}if(+range.value===29)setDay(0);play.textContent=t('一時停止','Pause');timer=setInterval(()=>{if(+range.value===29){stop();return}setDay(+range.value+1)},240)});
let drag=null;canvas.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;stop();drag={x:e.clientX,y:e.clientY,day:+range.value,active:false}});
canvas.addEventListener('pointermove',e=>{if(!drag||!e.isPrimary)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.active&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>7){drag=null;return}if(!drag.active&&Math.abs(dx)>8){drag.active=true;canvas.setPointerCapture(e.pointerId)}if(drag.active)setDay(drag.day+Math.round(dx/canvas.clientWidth*29))});
for(const ev of ['pointerup','pointercancel'])canvas.addEventListener(ev,()=>drag=null);
explain();render();
