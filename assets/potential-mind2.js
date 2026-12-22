(()=>{
const fmt=(r,j,e)=>r.lang==='en'?e:j;
for(const r of document.querySelectorAll('[data-hwm2]')){
const mode=r.dataset.hwm2, out=r.querySelector('[data-out]'), say=(j,e)=>out.textContent=fmt(r,j,e);
if(mode==='myth'){
 const rows=[
 ['ナイル流域 → ローマ世界：エジプトの犬頭神は、ローマ時代の小さな彫石にも登場する。時代と用途の違いを見比べよう。','Nile Valley → Roman world: the Egyptian canine-headed god also appears on a tiny Roman gem. Compare the dates and uses.'],
 ['インド南部 → ジャワ・ネパール：象の頭が共通しても、座像と舞踊像では身ぶりが変わる。現在も信仰される神々を扱う展示です。','Southern India → Java and Nepal: the elephant head persists, while posture and movement differ. These figures are still worshipped.'],
 ['古代ギリシャ：馬上の人物や随伴者、壺を回すと続く物語。何が資料から言えて、何が推測かを分けて考える。','Ancient Greece: riders, companions and a narrative unfolding around a vessel. Separate the visible evidence from interpretation.']
 ];
 r.querySelectorAll('[data-myth]').forEach((b)=>b.onclick=()=>{
 const i=+b.dataset.myth;r.querySelectorAll('[data-myth]').forEach(k=>k.setAttribute('aria-pressed',String(k===b)));
 r.querySelectorAll('[data-panel]').forEach(k=>k.hidden=k.dataset.panel!==String(i));
 r.querySelectorAll('[data-pin]').forEach(k=>k.classList.toggle('lit',k.dataset.pin.includes(String(i))));
 say(...rows[i]);
 });r.querySelector('[data-myth]').click();
}
if(mode==='magic'){
 const cv=r.querySelector('canvas'), c=cv.getContext('2d');let active=false,changed=false,start=0,force=false,target='triangle';
 function paint(t=0){
 const elapsed=t-start,w=cv.width,h=cv.height; c.fillStyle='#101824';c.fillRect(0,0,w,h);
 const x=340+125*Math.sin(active?elapsed/330:0), y=110+40*Math.cos(active?elapsed/490:0);
 c.strokeStyle='#e9be7b';c.lineWidth=6;c.beginPath();c.arc(x,y,20,0,Math.PI*2);c.stroke();
 c.fillStyle='#ffe9b8';c.beginPath();c.arc(x,y,7,0,Math.PI*2);c.fill();
 changed=force || (active&&elapsed>900);
 c.fillStyle=changed?'#86d5b4':'#628abe';c.beginPath();
 if(changed){c.moveTo(93,160);c.lineTo(70,200);c.lineTo(116,200);}else{c.rect(74,162,38,38);}
 c.closePath();c.fill();
 c.fillStyle='#eff2f4';c.font='16px sans-serif';c.fillText(fmt(r,'周辺の記号','Peripheral symbol'),44,245);
 if(active&&elapsed<2450)requestAnimationFrame(paint);else if(active){active=false;force=true;paint();say('左下は何に変わった？','What did the lower-left symbol become?');}
 }
 r.querySelector('[data-run]').onclick=()=>{if(active)return;force=false;active=true;start=performance.now();say('金色の輪を目で追って。','Follow the gold ring with your eyes.');requestAnimationFrame(paint);};
 r.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(active)return;if(!force){say('まず輪を追ってみよう。','Follow the ring first.');return;}say(b.dataset.answer===target?'正解。輪を追ったままでも変化に気づく人はいます。次は左下を見て比較。':'正解は三角。今度は左下に注意を向けて、変化する瞬間を見よう。',b.dataset.answer===target?'Right. Some people notice the change even while tracking the ring. Try watching the left next.':'It became a triangle. Try concentrating on the lower-left corner next.')});paint();
}
if(mode==='soroban'){
 let ds=[0,0,0],step=0;const panel=r.querySelector('[data-beads]');
 for(let j=0;j<3;j++){
 const col=document.createElement('div');col.className='hm-rod';
 const text=document.createElement('b');text.textContent=fmt(r,['百','十','一'][j],['100s','10s','1s'][j]);col.append(text);
 for(let n=0;n<5;n++){const b=document.createElement('button');b.type='button';b.className='hm-bead';
 b.setAttribute('aria-label',fmt(r,'位 '+(j+1)+' の珠 '+(n||5),'Column '+(j+1)+', bead '+(n||5)));b.dataset.b=n;
 b.onclick=()=>{step=0;const m=ds[j]%5;ds[j]=n===0?(ds[j]+5)%10:(ds[j]-m)+(n===m?n-1:n);render();};col.append(b);}
 panel.append(col);
 }
 function render(){[...panel.children].forEach((col,j)=>col.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===0?ds[j]>=5:n<=ds[j]%5))));r.querySelector('strong').textContent=Number(ds.join('')); }
 r.querySelector('[data-carry]').onclick=()=>{if(step===0){ds=[0,2,8];step=1;say('28をセット。次は3を足すため、一の位から7を引こう（3 = 10 − 7）。','Start at 28. To add 3, take 7 from units first (3 = 10 − 7).');}else if(step===1){ds=[0,2,1];step=2;say('一の位を8から1へ。残った仕事は十の位に1を足すこと。','The ones move from 8 to 1. Now add one in the tens column.');}else{ds=[0,3,1];step=0;say('31。十の位のひと珠が、一の位の10個ぶん。','31. One bead in the tens column is worth ten in the ones column.');}render();};
 r.querySelector('[data-clear]').onclick=()=>{ds=[0,0,0];step=0;render();say('梁についた珠だけを読む。','Read only the beads moved toward the bar.');};render();
}
if(mode==='cube'){
 const cv=r.querySelector('canvas'),c=cv.getContext('2d'),palette=['#d24d48','#ff913d','#f4f2db','#f1cb43','#47aa78','#4c87dc'];
 const normals=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 let yaw=-.51,pitch=.46,cubies=[],anim=null,token=0,count=0,ptr=null;
 function clear(){cubies=[];for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])cubies.push({p:[x,y,z],s:[x,y,z].map((v,i)=>({n:normals[i*2+(v<0?1:0)].slice(),col:palette[i*2+(v<0?1:0)]}))});count=0;}
 function rotate(p,axis,a){const v=p.slice(),j=(axis+1)%3,k=(axis+2)%3;v[j]=p[j]*Math.cos(a)-p[k]*Math.sin(a);v[k]=p[j]*Math.sin(a)+p[k]*Math.cos(a);return v;}
 function view(p){return rotate(rotate(p,1,yaw),0,pitch);}
 function round(v){return v.map(n=>Math.round(n));}
 function solved(){return cubies.every(u=>u.s.every(s=>s.col===palette[normals.findIndex(n=>n.join()===s.n.join())]));}
 function draw(f=0){
 c.fillStyle='#101824';c.fillRect(0,0,cv.width,cv.height);const faces=[];
 cubies.forEach(({p,s})=>normals.forEach((n)=>{
 const a=n.findIndex(x=>x!==0),u=(a+1)%3,v=(a+2)%3, moving=anim&&p[anim.a]===anim.side;
 const project=q=>view(moving?rotate(q,anim.a,anim.d*f):q);
 const center=p.map((x,i)=>x*.99+n[i]*.92);
 const normal=project(n);
 if(normal[2]<.014)return;
 const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{const q=center.slice();q[u]+=i*.90;q[v]+=j*.90;return project(q);});
 faces.push({pts,z:project(center)[2],color:s.find(x=>x.n.join()===n.join())?.col||'#202633'});
 }));
 faces.sort((a,b)=>a.z-b.z).forEach(g=>{c.beginPath();g.pts.forEach(([x,y,z],i)=>{const scale=45+z*3;c[i===0?'moveTo':'lineTo'](cv.width/2+x*scale,cv.height/2-y*scale);});c.closePath();c.fillStyle=g.color;c.fill();c.strokeStyle='#0a0e16';c.lineWidth=5;c.lineJoin='round';c.stroke();});
 }
 const row={R:[0,1,-1],U:[1,1,-1],F:[2,1,-1]};
 function status(){r.dataset.moves=String(count);say('手数 '+count+(solved()?' ・揃った！':' ・角の色を追ってみよう'),count+' turns'+(solved()?' · Solved!':' · Follow a corner piece'));}
 function move(letter,reverse=false,motion=true){if(anim)return;
 const [a,side,dir]=row[letter],d=dir*(reverse?-1:1)*Math.PI/2;
 const finish=()=>{cubies.filter(u=>u.p[a]===side).forEach(u=>{u.p=round(rotate(u.p,a,d));u.s.forEach(s=>s.n=round(rotate(s.n,a,d)));});count++;anim=null;draw();status();};
 if(!motion||matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return;}
 anim={a,side,d};const curr=++token,start=performance.now();function frame(t){if(curr!==token)return;const f=Math.min(1,(t-start)/235);if(f===1)finish();else{draw(1-(1-f)*(1-f));requestAnimationFrame(frame);}}requestAnimationFrame(frame);
 }
 r.querySelectorAll('[data-face]').forEach(b=>b.onclick=()=>move(b.dataset.face[0],b.dataset.face.length>1));
 r.querySelector('[data-mix]').onclick=()=>{token++;anim=null;clear();for(const [i,m] of ['R','U','F','R','F','U','R'].entries())move(m,i%2===0,false);count=0;status();};
 r.querySelector('[data-home]').onclick=()=>{token++;anim=null;clear();draw();status();};
 cv.addEventListener('pointerdown',e=>{ptr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);});
 cv.addEventListener('pointermove',e=>{if(!ptr)return;yaw+=(e.clientX-ptr[0])*.012;pitch=Math.max(-1.4,Math.min(1.4,pitch+(e.clientY-ptr[1])*.012));ptr=[e.clientX,e.clientY];if(!anim)draw();});
 ['pointerup','pointercancel'].forEach(k=>cv.addEventListener(k,()=>ptr=null));clear();draw();status();
}
}
})();
