import * as T from './vendor/three-r170.min.mjs';

const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const lanes={ledge:-1.55,slope:1.55};
const wheelbase=2.04,track=1.13,radius=.405;
const rand=(seed=27613)=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const heights=(x,z,route)=>{
 if(route==='slope'){
  const bank=.75*(smooth((x+2.55)/3.28)-smooth((x-2.0)/2.5));
  return Math.max(0,bank+Math.sin(x*1.35)*.035*bank+(z-lanes.slope)*.11*bank);
 }
 const off=(z-lanes.ledge)*.30;
 const u=x+off;
 return Math.max(0,.32*smooth((u+2.35)/.55)+.35*smooth((u+.93)/.56)+.19*smooth((u-.52)/.61)-.38*smooth((u-2.01)/.67)-.48*smooth((u-3.13)/.75));
};
const noiseTex=(seed,base,hi,lo,kind)=>{
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;
 const p=canvas.getContext('2d'), rnd=rand(seed);
 p.fillStyle=base;p.fillRect(0,0,256,256);
 for(let i=0;i<5000;i++){
  const x=rnd()*256,y=rnd()*256,s=rnd()*2.8+.2;
  p.globalAlpha=.12+rnd()*.36;p.fillStyle=rnd()>.52?hi:lo;p.fillRect(x,y,s*(kind==='wood'?5:1),s*.84);
 }
 if(kind!=='wood')for(let i=0;i<270;i++){
  const x=rnd()*256,y=rnd()*256,w=rnd()*13+1,h=rnd()*3+.4;
  p.globalAlpha=.21+rnd()*.28;p.fillStyle=i%3?hi:lo;p.beginPath();p.ellipse(x,y,w,h,rnd()*3.14,0,2*Math.PI);p.fill();
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
};
function rockGeometry(seed){
 const rnd=rand(seed),g=new T.IcosahedronGeometry(1,1),p=g.attributes.position;
 const randoms=new Map();
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),key=[x,y,z].map(v=>Math.round(v*1000)).join();
  if(!randoms.has(key))randoms.set(key,.81+rnd()*.30);
  const q=randoms.get(key);p.setXYZ(i,x*q,Math.max(-.46,y*q),z*q);
 }
 g.computeVertexNormals();return g;
}
function terrain(route){
 const v=[],uv=[],ix=[],cols=50,rows=9,z0=lanes[route],x0=-3.05,x1=5.11,half=1.22;
 for(let i=0;i<=cols;i++)for(let j=0;j<=rows;j++){
  const x=lerp(x0,x1,i/cols),z=z0+lerp(-half,half,j/rows),side=Math.min(j,rows-j),edge=side===0?.035:side===1?.68:1;
  v.push(x,.018+heights(x,z,route)*edge,z+(side===0?Math.sin(i*1.36)*.12:0));uv.push(x*.39,z*.53);
  if(i<cols&&j<rows){const a=i*(rows+1)+j,b=a+rows+1;ix.push(a,a+1,b,b,a+1,b+1)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;
}
function makeStudy(host){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.31;
 const scene=new T.Scene();scene.background=new T.Color('#2d362d');scene.fog=new T.Fog('#2d362d',24,41);
 const camera=new T.OrthographicCamera(-8,8,4,-4,.1,70);
 const key=new T.DirectionalLight('#fff1d3',3.4);key.position.set(-4.4,10.5,4.0);key.target.position.set(.5,0,0);
 Object.assign(key.shadow.camera,{left:-8,right:8,top:6,bottom:-6,near:.4,far:25});key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.034;key.shadow.bias=-.00025;
 const fill=new T.HemisphereLight('#e9efde','#585049',2.1),rim=new T.DirectionalLight('#aacecf',1.9);rim.position.set(3,4,-6);
 scene.add(key,key.target,fill,rim);
 const mat=(color,roughness=.81,add={})=>new T.MeshStandardMaterial({color,roughness,...add});
 const woodMap=noiseTex(14,'#544139','#8a6c4b','#2c221e','wood');
 const sandMap=noiseTex(32,'#766952','#9a8c74','#504639');
 const shaleMap=noiseTex(34,'#777869','#a4a195','#565850');
 const sand=mat('#928674',.96,{map:sandMap}),shale=mat('#a4aa99',.89,{map:shaleMap,flatShading:true}),rampMat=mat('#9b9680',.98,{map:sandMap,flatShading:true});
 [sandMap,shaleMap,woodMap].forEach(a=>{a.wrapS=a.wrapT=T.RepeatWrapping});
 const rect=(w,h,d,m,parent,x=0,y=0,z=0)=>{
  const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
 };
 const floor=new T.Mesh(new T.PlaneGeometry(160,160),mat('#555f4f'));floor.rotation.x=-Math.PI/2;floor.position.y=-.53;floor.receiveShadow=true;scene.add(floor);
 const podium=mat('#7f6152',.79,{map:woodMap});
 rect(13.55,.44,6.68,podium,scene,.06,-.29,0);
 rect(13.46,.14,6.60,sand,scene,.06,-.073,0);
 const rimColor=mat('#514235');
 for(const z of [-3.36,3.36])rect(13.67,.08,.073,rimColor,scene,0,-.14,z);
 for(const x of [-6.79,6.79])rect(.074,.079,6.684,rimColor,scene,x,-.14);
 for(const route of Object.keys(lanes)){const slab=new T.Mesh(terrain(route),route==='ledge'?shale:rampMat);slab.receiveShadow=true;slab.castShadow=true;scene.add(slab);}
 const rng=rand();
 const regs=[rockGeometry(47),rockGeometry(57),rockGeometry(88),rockGeometry(92)];
 const rockMats=['#999d8b','#a6a08d','#798577','#747c73','#8d8879','#a6927a'].map(c=>mat(c,.89,{flatShading:true}));
 const mossMats=['#586340','#465237','#6b7751','#77815a'].map(c=>mat(c,.98,{flatShading:true}));
 function rock(x,y,z,sx,sy,sz,m,cast=true){
  const mesh=new T.Mesh(regs[Math.floor(rng()*regs.length)],m);mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);
  mesh.rotation.set((rng()-.5)*.21,rng()*Math.PI*2,(rng()-.5)*.2);mesh.castShadow=cast;mesh.receiveShadow=true;scene.add(mesh);return mesh;
 }
 for(const route of Object.keys(lanes)){
  for(let i=0;i<19;i++){
   const x=-2.78+i*.41+(rng()-.5)*.22,sgn=i%2?1:-1,z=lanes[route]+sgn*(1.10+rng()*.12),height=heights(x,z,route);
   const s=.16+rng()*.21;
   rock(x,.012+height*.72,z,s,s*(route==='ledge'?1.55:1.08),s*.88,rockMats[i%rockMats.length]);
  }
 }
 for(let i=0;i<65;i++){
  const x=lerp(-6.55,6.54,rng()),edge=i%3===0?-1:1,z=edge*lerp(2.87,3.18,rng()),s=.08+rng()*.20;
  rock(x,s*.21,z,s,s*.75,s*.9,rockMats[i%rockMats.length],i%2===0);
  if(i%5===0)for(let j=0;j<5;j++)rock(x+(rng()-.5)*.53,.08,z+(rng()-.5)*.22,.10+rng()*.12,.085+rng()*.1,.09+rng()*.12,mossMats[i%4],false);
 }
 const smallGeo=regs[1],gravel=new T.InstancedMesh(smallGeo,mat('#a7a28c',.96,{flatShading:true}),385),dummy=new T.Object3D(),shade=new T.Color();
 for(let i=0;i<385;i++){
  const x=lerp(-6.51,6.51,rng()),z=lerp(-3.2,3.2,rng()),route=z<0?'ledge':'slope';
  const on=x>-3&&x<5&&Math.abs(z-lanes[route])<1.07, y=on?heights(x,z,route):0;
  const s=.016+rng()*.097;
  dummy.position.set(x,y+.019,z);dummy.rotation.set(rng(),rng()*6,rng());dummy.scale.set(s*(.9+rng()),s*.48,s*.78);dummy.updateMatrix();gravel.setMatrixAt(i,dummy.matrix);
  shade.setRGB(lerp(.47,.9,rng()),lerp(.47,.86,rng()),lerp(.46,.82,rng()));gravel.setColorAt(i,shade);
 }
 gravel.receiveShadow=true;scene.add(gravel);
 const vehicle=new T.Group(),upper=new T.Group();scene.add(vehicle);vehicle.add(upper);
 const pitchGroup=new T.Group();upper.add(pitchGroup);
 const main=mat('#d3924c',.37,{metalness:.18}),tan=mat('#e8ad61',.36,{metalness:.14}),crease=mat('#654227',.61),glaze=mat('#203931',.25,{metalness:.38}),dark=mat('#252a26',.8),rubber=mat('#262728',.92),tread=mat('#424145',.91),copper=mat('#c8b699',.37,{metalness:.6}),light=mat('#fff0cc',.38,{emissive:'#ffca7d',emissiveIntensity:.32}),red=mat('#a94831',.43,{emissive:'#75251c',emissiveIntensity:.22});
 const bx=(w,h,d,m,x,y,z)=>rect(w,h,d,m,pitchGroup,x,y,z);
 bx(2.59,.28,1.27,main,-.04,-.015,0);bx(2.49,.11,1.33,crease,-.04,-.20,0);
 bx(.81,.18,1.18,tan,.84,.165,0);bx(.16,.22,1.15,main,1.20,.11,0);
 bx(.10,.14,1.02,dark,1.30,.14,0);
 bx(.13,.15,1.43,dark,1.39,-.085,0);bx(.13,.13,1.34,dark,-1.38,-.08,0);
 bx(1.12,.55,1.095,main,-.37,.38,0);
 bx(1.21,.08,1.145,tan,-.39,.687,0);
 bx(1.03,.05,1.17,dark,-.39,.755,0);
 for(const side of [-1,1]){
  bx(.37,.31,.018,glaze,-.06,.44,side*.556);bx(.43,.31,.018,glaze,-.56,.44,side*.556);
  bx(.056,.295,.02,tan,-.33,.44,side*.561);
  bx(.18,.05,.035,copper,-.30,.193,side*.653);
  bx(.61,.11,.18,dark,1.02,-.105,side*.655);bx(.62,.11,.18,dark,-1.01,-.105,side*.655);
  bx(.08,.18,.19,light,1.31,.135,side*.47);bx(.075,.13,.13,red,-1.35,.057,side*.51);
  bx(.14,.086,.15,dark,.21,.434,side*.641);
 }
 const wind=bx(.063,.31,.99,glaze,.207,.45,0);wind.rotation.z=.17;
 bx(.023,.285,.95,glaze,-.935,.447,0);
 bx(.027,.275,.033,tan,.243,.435,0).rotation.z=.17;
 for(let i=0;i<4;i++)bx(.028,.100,.055,copper,1.356,.139,-.155+i*.1);
 for(const z of [-.49,.49])bx(.97,.045,.040,copper,-.39,.81,z);
 for(const x of [-.78,-.39,-.025])bx(.047,.040,1.02,dark,x,.788,0);
 const cyl=(r1,r2,h,m,p,count=28)=>{
  const mesh=new T.Mesh(new T.CylinderGeometry(r1,r2,h,count),m);mesh.rotation.x=Math.PI/2;mesh.castShadow=true;mesh.receiveShadow=true;p.add(mesh);return mesh;
 };
 const wheels=[];
 for(const axle of [-1,1])for(const side of [-1,1]){
  const at=new T.Group(),spin=new T.Group();at.add(spin);vehicle.add(at);
  cyl(radius-.021,radius-.021,.255,rubber,spin);
  cyl(.28,.28,.271,rubber,spin);
  cyl(.224,.224,.275,dark,spin);
  cyl(.198,.198,.28,copper,spin);
  cyl(.145,.145,.285,dark,spin);
  cyl(.064,.064,.31,copper,spin);
  for(let i=0;i<14;i++){
   const a=i*2*Math.PI/14;
   for(const zz of [-.065,.065]){
    const o=rect(.101,.054,.123,tread,spin,Math.sin(a+zz*.9)*.373,Math.cos(a+zz*.9)*.373,zz);
    o.rotation.z=-a;
   }
  }
  for(let i=0;i<6;i++){
   const a=i*2*Math.PI/6;
   for(const zz of [-.149,.149]){
    const o=rect(.04,.15,.018,copper,spin,Math.sin(a)*.11,Math.cos(a)*.11,zz);o.rotation.z=-a;
   }
  }
  wheels.push({axle,side,at,spin});
 }
 const placards={};
 for(const route of Object.keys(lanes)){
  const id=route==='ledge'?'A':'B',c=document.createElement('canvas');c.width=128;c.height=128;const p=c.getContext('2d');
  p.fillStyle='#c9bb98';p.fillRect(0,0,128,128);p.strokeStyle='#82745a';p.lineWidth=7;p.strokeRect(7,7,114,114);
  p.fillStyle='#483929';p.font='bold 79px Georgia';p.textAlign='center';p.textBaseline='middle';p.fillText(id,64,67);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  const loc=route==='ledge'?-1.8:1.8;
  rect(.07,.79,.07,podium,scene,-3.27,.35,loc-.81);
  const pla=new T.Mesh(new T.PlaneGeometry(.53,.53),new T.MeshStandardMaterial({map:tex,roughness:.88,side:T.DoubleSide}));pla.position.set(-3.27,.73,loc-.81);pla.rotation.y=.35;scene.add(pla);placards[route]=pla;
 }
 let runRoute='slope',progress=0,started=false;
 function place(route,t,didStart){
  runRoute=route;progress=t;started=didStart;
  const x=lerp(didStart?-4.5:-2.45,4.54,t), z=lanes[route], steerX=(t-.5)*.25;
  const yAt=(dx,dz)=>heights(x+dx,z+dz+steerX,route);
  const fL=yAt(wheelbase*.5,-track*.5),fR=yAt(wheelbase*.5,track*.5),bL=yAt(-wheelbase*.5,-track*.5),bR=yAt(-wheelbase*.5,track*.5);
  vehicle.position.set(x,0,z+steerX);
  upper.position.y=(fL+fR+bL+bR)*.25+.67;
  upper.rotation.x=Math.atan2((fR+bR-fL-bL)*.5,track)*.83;
  pitchGroup.rotation.z=Math.atan2((fL+fR-bL-bR)*.5,wheelbase)*.96;
  for(const {axle,side,at,spin} of wheels){
   const dx=axle*wheelbase*.5,dz=side*track*.5;
   at.position.set(dx,radius+yAt(dx,dz),dz);spin.rotation.z=-(x+4.5)/radius;
  }
  for(const id of Object.keys(placards)){placards[id].material.emissive.set(id===route&&didStart?'#6e5328':'#000000');placards[id].material.emissiveIntensity=.46;}
 }
 function draw(){
  const w=host.clientWidth,h=host.clientHeight;if(w<3||h<3)return;
  if(renderer.domElement.clientWidth!==w||renderer.domElement.clientHeight!==h||!renderer.domElement.width)renderer.setSize(w,h,false);
  const ratio=w/h;
  const visible=started?(ratio<1.55?8.9:10.6):(ratio<1.55?10.7:13.3);
  const target=started?lerp(-4.5,4.54,progress)*.83:-.79;
  camera.left=-visible/2;camera.right=visible/2;camera.top=visible/(2*ratio);camera.bottom=-visible/(2*ratio);
  camera.position.set(target+5.9,5.8,started&&runRoute==='ledge'?8.6:9.0);
  camera.lookAt(target,.30,started?lanes[runRoute]*.62:.20);
  camera.updateProjectionMatrix();renderer.render(scene,camera);
 }
 renderer.domElement.setAttribute('aria-hidden','true');host.append(renderer.domElement);renderer.setSize(Math.max(3,host.clientWidth),Math.max(3,host.clientHeight),false);
 return {place,draw,canvas:renderer.domElement};
}
export function mount(root){
 const get=s=>root.querySelector('[data-rc-'+s+']'),host=get('canvas'),poster=get('poster'),fallback=get('fallback');
 let model;
 try{model=makeStudy(host);}catch{return;}
 const controls=get('controls'),buttons=get('buttons'),caption=get('caption'),replay=get('replay'),scrub=get('scrub'),result=get('result');
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 let route=null,frame=0,progress=0;
 const update=(value)=>{
  progress=clamp(value);scrub.value=String(Math.round(progress*100));model.place(route||'slope',progress,Boolean(route));model.draw();
  root.dataset.rcProgress=scrub.value;
 };
 const stop=()=>{cancelAnimationFrame(frame);frame=0;};
 const finish=()=>{result.textContent=root.querySelector('template[data-rc-copy="'+route+'"]').content.textContent;result.hidden=false;};
 const play=(choice)=>{
  stop();route=choice;root.dataset.rcActive=choice;result.hidden=true;result.textContent='';
  for(const b of buttons.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.rcRoute===choice));
  controls.hidden=false;
  if(media.matches){update(1);finish();return;}
  const since=performance.now();
  update(0);
  const tick=(n)=>{
   const p=clamp((n-since)/4350);
   update(p);
   if(p<1)frame=requestAnimationFrame(tick);
   else{frame=0;finish();}
  };
  frame=requestAnimationFrame(tick);
 };
 const fail=()=>{
  stop();host.hidden=true;poster.hidden=false;fallback.hidden=false;fallback.open=false;
  buttons.hidden=true;controls.hidden=true;caption.hidden=true;result.hidden=true;get('stamp').hidden=true;
 };
 for(const b of buttons.querySelectorAll('button'))b.addEventListener('click',()=>play(b.dataset.rcRoute));
 replay.addEventListener('click',()=>{if(route)play(route);});
 scrub.addEventListener('input',()=>{if(!route)return;stop();update(Number(scrub.value)/100);if(progress===1)finish();else result.hidden=true;});
 model.canvas.addEventListener('webglcontextlost',fail,{once:true});
 try{update(0);}catch{fail();return;}
 poster.hidden=true;buttons.hidden=false;caption.hidden=false;fallback.hidden=true;get('stamp').hidden=false;
 if(typeof ResizeObserver==='function')new ResizeObserver(()=>model.draw()).observe(host);
 else window.addEventListener('resize',()=>model.draw(),{passive:true});
}
