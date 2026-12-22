const r=Math.PI/180;
export function poleShadow(latitude, declination, minute){
 const lat=latitude*r, dec=declination*r, H=(minute-720)*.25*r;
 const e=-Math.cos(dec)*Math.sin(H);
 const n=Math.cos(lat)*Math.sin(dec)-Math.sin(lat)*Math.cos(dec)*Math.cos(H);
 const z=Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(H);
 if(z<=1e-8)return null;
 const x=-e/z,y=n/z;
 return {x,y,meters:Math.hypot(x,y),bearing:(Math.atan2(x,-y)/r+360)%360};
}
for(const lab of globalThis.document?.querySelectorAll('[data-sundial]')??[]){
 const q=s=>lab.querySelector(s), c=q('canvas').getContext('2d'),surface=q('figure img');
 if(!c)continue;
 const ja=lab.dataset.lang==='ja', t=(a,b)=>ja?a:b;
 const place=q('[data-place]'), season=q('[data-season]'), time=q('#sun-hour');
 const fmt=new Intl.NumberFormat(ja?'ja':'en',{maximumFractionDigits:2});
 function draw(){
  const min=+time.value;
  q('output').textContent=Math.floor(min/60)+':'+String(min%60).padStart(2,'0');
  const s=poleShadow(+place.value,+season.value,min);
  const sky=c.createRadialGradient(320,265,0,360,360,500);
  sky.addColorStop(0,s?'#e7ca94':'#465551');sky.addColorStop(1,s?'#93724d':'#1f2d2c');
  c.fillStyle=sky;c.fillRect(0,0,720,720);
  if(surface.naturalWidth===1600){c.drawImage(surface,1220,685,360,360,0,0,720,720);c.fillStyle=s?'#c4a57522':'#143b4888';c.fillRect(0,0,720,720);}
  c.save();c.translate(360,360);
  c.fillStyle=s?'#483b2c':'#e9e1ce';c.strokeStyle=s?'#5e4f385c':'#b2c3be50';c.lineWidth=2;
  for(const R of [66,132,198,268]){
   c.beginPath();c.arc(0,0,R,0,2*Math.PI);c.stroke();
  }
  c.beginPath();c.moveTo(-268,0);c.lineTo(268,0);c.moveTo(0,-268);c.lineTo(0,268);c.stroke();
  c.font='600 26px system-ui';c.textAlign='center';c.textBaseline='middle';
  for(const [letter,x,y] of [['N',0,-303],['E',305,0],['S',0,305],['W',-305,0]])c.fillText(letter,x,y);
  if(s&&s.meters>.003){
   const L=Math.min(256,s.meters*132), x=s.x*L/s.meters, y=s.y*L/s.meters;
   c.save();c.rotate(Math.atan2(y,x));const g=c.createLinearGradient(0,0,L,0);
   g.addColorStop(0,'#302a22d9');g.addColorStop(1,'#302a2270');
   c.fillStyle=g;c.beginPath();c.moveTo(0,-11);c.lineTo(L,-6);c.lineTo(L,6);c.lineTo(0,11);c.fill();c.restore();
   c.beginPath();c.arc(x,y,5,0,Math.PI*2);c.fillStyle='#fff1d0';c.fill();
  }
  const metal=c.createRadialGradient(-4,-5,1,0,0,13);metal.addColorStop(0,'#fff1cf');metal.addColorStop(.5,'#b8ac94');metal.addColorStop(1,'#716458');c.beginPath();c.arc(0,0,13,0,Math.PI*2);c.fillStyle=metal;c.fill();c.strokeStyle='#4b3930';c.lineWidth=2;c.stroke();c.restore();
  let line=t('太陽が地平線以下：影は表示されません。','Sun at or below the horizon: no shadow is shown.');
  if(s){
   const dirs=ja?['北','北東','東','南東','南','南西','西','北西']:['N','NE','E','SE','S','SW','W','NW'];
   const dir=dirs[Math.round(s.bearing/45)%8];
   if(s.meters<.005)line=t('影はほぼ0 cm。太陽は真上です。','Shadow ≈ 0 cm. The Sun is overhead.');
   else {const len=s.meters<1?fmt.format(Math.round(s.meters*100))+' cm':fmt.format(s.meters)+' m';
    line=t('影：'+len+'、'+dir+'へ','Shadow: '+len+' toward '+dir);
    if(s.meters*132>256)line+=t('（表示は盤の端まで）',' (display clipped to the rim)');
   }
  }
  q('.sun-readout').textContent=line;
 }
 for(const el of [place,season,time])el.addEventListener('input',draw);
 surface.addEventListener('load',draw,{once:true});q('.sun-instrument').hidden=false;draw();
}
