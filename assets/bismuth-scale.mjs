// Bi-I near 298 K, A7 (R–3m, No. 166), conventional hexagonal axes in Å.
// Aguilera/Friedrich/Blügel document the experimental reference geometry, https://arxiv.org/abs/1503.04050.
export const cell={a:4.546,c:11.862,z:0.23389};
const centering=[[0,0,0],[2/3,1/3,1/3],[1/3,2/3,2/3]];
const mod=v=>(v%1+1)%1;
export const basis=centering.flatMap(([h,k,l])=>[-cell.z,cell.z].map(z=>[h,k,mod(l+z)]));
const spatial=(x,y,z)=>[cell.a*(x-y/2),cell.a*Math.sqrt(3)*y/2,cell.c*z];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
export const periodic=(span)=>{const list=[];for(let x=-span;x<=span;x++)for(let y=-span;y<=span;y++)for(let z=-span;z<=span;z++)for(const b of basis){list.push(spatial(x+b[0],y+b[1],z+b[2]));}return list;};
export const neighbours=(p,all)=>all.map(q=>dist(p,q)).filter(d=>d>.001&&d<4.2).sort((a,b)=>a-b);
export function filmTint(nm,cosine=1){
 const spectral=[630,532,461].map(w=>Math.pow(Math.max(.02,.52+.48*Math.cos(4*Math.PI*1.62*nm*cosine/w+Math.PI*.64)),.66));
 return spectral.map(x=>Math.round(21+x*201));
}
const W=920,H=590, clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const h=arr=>'rgb('+arr.join(',')+')';
const shape=(c,a,fill,stroke,width=1)=>{c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.closePath();c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}};
const path=(c,a,stroke,width=1)=>shape(c,a,null,stroke,width);
function bg(c){const g=c.createRadialGradient(470,260,18,470,260,680);g.addColorStop(0,'#334044');g.addColorStop(.55,'#20282c');g.addColorStop(1,'#0b1315');c.fillStyle=g;c.fillRect(0,0,W,H);}
function film(c,nm){
 bg(c);
 const top=[[112,301],[445,123],[808,289],[472,472]], lower=top.map(([x,y])=>[x,y+35]), top2=top.map(([x,y])=>[x,y-(15+nm*.15)]);
 const col=filmTint(nm,.81), metal=c.createLinearGradient(140,180,760,450);metal.addColorStop(0,'#344346');metal.addColorStop(.6,'#7c8e89');metal.addColorStop(1,'#202a2b');
 shape(c,[top[0],top[3],lower[3],lower[0]],'#232c30','#536e70');shape(c,[top[3],top[2],lower[2],lower[3]],'#3f5356','#516267');shape(c,top,metal,'#748e90',1.4);
 shape(c,[top2[0],top2[3],top[3],top[0]],h(col.map(x=>Math.round(x*.4))),h(col),1.2);
 shape(c,[top2[3],top2[2],top[2],top[3]],h(col.map(x=>Math.round(x*.6))),h(col),1.2);
 const coating=c.createLinearGradient(96,130,755,425);coating.addColorStop(0,h(filmTint(nm,.93)));coating.addColorStop(.53,h(col));coating.addColorStop(1,h(filmTint(nm,.65)));
 c.globalAlpha=.86;shape(c,top2,coating,'#e4e6d4',1.6);c.globalAlpha=1;
 for(const [j,k] of [[0,1],[1,2],[2,3]])for(let i=1;i<8;i++){
  const w=i/8,a=top2[j],b=top2[k],ax=a[0]+(b[0]-a[0])*w,ay=a[1]+(b[1]-a[1])*w;
  path(c,[[ax,ay],[ax+82,ay+27]],'#ebf2dd24',.9);
 }
 const Y=281-(15+nm*.15);c.lineJoin='round';
 // Two illustrative reflected paths from the upper boundary and the boundary beneath.
 path(c,[[283,68],[441,Y],[637,85]],'#f7f1d2',2.5);
 path(c,[[441,Y],[483,Y+51],[673,118]],'#d2e2ef',2.1);
 for(const [x,y,color] of [[441,Y,'#faf1c0'],[483,Y+51,'#d9ecf0']]){c.beginPath();c.arc(x,y,4.1,0,Math.PI*2);c.fillStyle=color;c.fill()}
}
const cloud=periodic(2);
const latticeCenter=spatial(.4,.45,.43);
const broad=cloud.filter(p=>Math.abs(p[0]-latticeCenter[0])<=12&&Math.abs(p[1]-latticeCenter[1])<=12&&Math.abs(p[2]-latticeCenter[2])<=10);
const small=cloud.filter(p=>Math.abs(p[0]-latticeCenter[0])<=7&&Math.abs(p[1]-latticeCenter[1])<=7&&p[2]>=-1.7&&p[2]<=13.5);
const cellEdges=(()=>{
 const corners=[]; for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(let z=0;z<2;z++)corners.push([x,y,z]);
 return corners.flatMap((p,i)=>corners.slice(i+1).filter(q=>p.reduce((n,x,j)=>n+Math.abs(x-q[j]),0)===1).map(q=>[spatial(...p),spatial(...q)]));
})();
const links=[broad,small].map(pts=>pts.flatMap((p,i)=>pts.slice(i+1).map((q,j)=>[i,j+i+1,dist(p,q)]).filter(v=>v[2]>2.95&&v[2]<3.20)));
function atoms(c,close,yaw,pitch,bonded){
 bg(c);
 const P=yaw*Math.PI/180,T=pitch*Math.PI/180,cy=Math.cos(P),sy=Math.sin(P),ct=Math.cos(T),st=Math.sin(T),scale=close?31:20;
 const project=p=>{const x=p[0]-latticeCenter[0],y=p[1]-latticeCenter[1],z=p[2]-latticeCenter[2],u=cy*x-sy*y,v=sy*x+cy*y;return [460+scale*u,295+scale*(v*st-z*ct),v*ct+z*st];};
 const cloud=close?small:broad, projected=cloud.map(project);
 const lines=bonded?links[close?1:0]:[];
 if(close){c.setLineDash([6,5]);for(const [a,b] of cellEdges)path(c,[project(a),project(b)],'#d6dcb3a0',1.35);c.setLineDash([]);}
 const draw=projected.map((p,i)=>({p,i,z:p[2],kind:0})).concat(lines.map(([i,j])=>({p:projected[i],q:projected[j],z:(projected[i][2]+projected[j][2])/2,kind:1}))).sort((a,b)=>a.z-b.z);
 for(const {p,q,z,kind,i} of draw){
  const [x,y,d]=p;if(x<-45||x>W+45||y<-45||y>H+45)continue;
  if(kind){path(c,[p,q],close?'#a7c5bca0':'#76958a8c',close?2.7:2);continue;}
  const parity=Math.round(cloud[i][2]/2.1)%2===0,r=(close?13.5:9.6)+clamp(d*.16,-2.8,2.8);
  const g=c.createRadialGradient(x-r*.32,y-r*.33,.1,x,y,r);
  g.addColorStop(0,parity?'#f1e9c0':'#e7eee9');g.addColorStop(.48,parity?'#aa9870':'#8ea9ad');g.addColorStop(1,parity?'#473f33':'#3e5157');
  c.globalAlpha=clamp(.77+z/83,.52,1);c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=g;c.fill();c.globalAlpha=1;
 }
}
function setup(root){
 const $=s=>root.querySelector(s), $all=s=>[...root.querySelectorAll(s)];
 const v=$('[data-bi-viewport]'), photo=$('[data-bi-photo]'), canvas=$('[data-bi-canvas]'), c=canvas.getContext('2d');if(!c)return;
 const r=$('[data-bi-position]'), prev=$('[data-bi-prev]'), next=$('[data-bi-next]'), films=$('[data-bi-film]'), atomic=$('[data-bi-atomic]'), ruler=$('[data-bi-ruler]'), thick=$('[data-bi-thickness]'), nm=$('[data-bi-nm]');
 const yaw=$('[data-bi-yaw]'),pitch=$('[data-bi-pitch]'), neighbours=$('[data-bi-neighbours]');
 const jumps=$all('[data-bi-jump]'), texts=$all('[data-bi-text]');let step=0,start=null,queued=false;
 const paint=()=>{queued=false;if(step===2){film(c,+thick.value);nm.value=thick.value+' nm';}else if(step>2)atoms(c,step===4,+yaw.value,+pitch.value,neighbours.checked);};
 const queue=()=>{if(!queued){queued=true;requestAnimationFrame(paint);}};
 function go(n){
  step=clamp(n,0,4);root.dataset.scale=String(step);r.value=step;const current=texts[step].dataset;
  r.setAttribute('aria-valuetext',current.stage);$('[data-bi-zoom]').textContent=current.zoom;$('[data-bi-medium]').textContent=current.medium;
  photo.hidden=step>=2;canvas.hidden=step<2;films.hidden=step!==2;atomic.hidden=step<=2;
  if(step<2){const src=step===0?'/assets/bi-scale-specimen.webp':'/assets/bi-scale-edge.webp';if(photo.getAttribute('src')!==src)photo.src=src;}
  $('[data-bi-crop]').hidden=step!==0;prev.disabled=step===0;next.disabled=step===4;
  texts.forEach((x,i)=>x.hidden=i!==step);jumps.forEach((x,i)=>x.setAttribute('aria-current',i===step?'step':'false'));
  ruler.hidden=step<3;
  if(step>=3)ruler.textContent=step===4?'0.5 nm':'1 nm';
  paint();
 }
 prev.addEventListener('click',()=>go(step-1));next.addEventListener('click',()=>go(step+1));r.addEventListener('input',()=>go(+r.value));
 jumps.forEach((n,i)=>n.addEventListener('click',()=>go(i)));
 for(const el of [thick,yaw,pitch,neighbours])el.addEventListener('input',queue);
 canvas.addEventListener('pointerdown',e=>{if(step<3||!e.isPrimary||e.button!==0)return;start=[e.pointerId,e.clientX,e.clientY,+yaw.value,+pitch.value];canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(start?.[0]!==e.pointerId)return;yaw.value=(((start[3]+(e.clientX-start[1])*1.05+540)%360+360)%360)-180;pitch.value=clamp(start[4]-(e.clientY-start[2])*.4,-10,90);queue();});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>{if(start?.[0]===e.pointerId)start=null;});
 photo.addEventListener('click',()=>{if(step<2)go(step+1);});
 for(const el of [$('[data-bi-controls]'),$('[data-bi-jumps]')])el.hidden=false;go(0);
}
if(typeof document!=='undefined')for(const root of document.querySelectorAll('[data-bi-scale]'))setup(root);
