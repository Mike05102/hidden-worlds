for(const root of document.querySelectorAll('[data-crystal-set]')){
 const buttons=[...root.querySelectorAll('[data-crystal-pick]')],views=[...root.querySelectorAll('[data-crystal-angle]')],panel=root.querySelector('[data-crystal-options]');
 if(buttons.length<2||buttons.length!==views.length||!panel)continue;
 function choose(n){
  views.forEach((v,i)=>v.hidden=i!==n);
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 }
 for(const [i,b] of buttons.entries())b.addEventListener('click',()=>choose(i));
 panel.hidden=false;choose(0);
}

// A single on-demand, true 3D exhibit. Geometry is generated locally.
// No model downloads, autoplay, old image renders or third-party services.
import * as T from './vendor/three-r170.min.mjs';
import {periodic} from './bismuth-scale.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const V=(x,y,z)=>new T.Vector3(x,y,z);
const palette=['#e69e31','#a6c75a','#00b7a3','#1877cc','#583ac7','#ab318c','#d74768','#34b9a4'];
const color=x=>new T.Color(x);
const studio=(renderer)=>{
 const scene=new T.Scene();scene.background=new T.Color('#101926');
 const panels=[
  [V(0,5,0),12,10,'#fff2d7',4.5],
  [V(4,3,5),5,9,'#f3f9ff',5.7],
  [V(-5,2,2),4,9,'#c2eaff',4.2],
  [V(0,1,-6),7,4,'#ffd6d7',3.5],
  [V(2,-3,0),8,8,'#7591cc',1.3],
  [V(-1,2,-4),1,8,'#e2ffff',7]
 ];
 for(const [p,w,h,c,intensity] of panels){
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:color(c).multiplyScalar(intensity),side:T.DoubleSide}));m.position.copy(p);m.lookAt(0,0,0);scene.add(m);
 }
 const pmrem=new T.PMREMGenerator(renderer);const tex=pmrem.fromScene(scene,.035).texture;pmrem.dispose();
 scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
 return tex;
};
// Chamfered square rims. A sequence of inward horizontal terraces and
// vertical walls produces a true hollow hopper, with an independently
// tapered outward base. Facets use distinct oxide-film colour regions.
function ring(r,y,bevel=.10,ox=0,oz=0){
 const b=Math.min(r*.18,bevel);return [[-r+b,-r], [r-b,-r],[r,-r+b],[r,r-b],[r-b,r],[-r+b,r],[-r,r-b],[-r,-r+b]].map(([x,z])=>[x+ox,y,z+oz]);
}
function hopper(size,depth,levels,phase){
 const pos=[],cols=[];
 const shade=(i,k,kind)=>{
  const c=color(palette[(phase+i*2+Math.floor(k/2)+((kind===0)?0:1))%palette.length]);
  if(kind===1)c.multiplyScalar(.72);
  if(kind===2)c.lerp(color('#fff0d5'),.11);
  return c;
 };
 const tri=(a,b,c,col)=>{pos.push(...a,...b,...c);for(let k=0;k<3;k++)cols.push(col.r,col.g,col.b);};
 const strip=(a,b,i,kind,reverse=false)=>{
  for(let k=0;k<8;k++){const l=(k+1)%8,col=shade(i,k,kind);const x=a[k],y=a[l],z=b[l],w=b[k];
   if(reverse){tri(x,z,y,col);tri(x,w,z,col);}else{tri(x,y,z,col);tri(x,z,w,col);}
  }
 };
 const r=size*.5,delta=r*.82/levels,step=depth/levels;
 // Upper rims descend into the open centre; finely beveled upper edges.
 let rad=r,y=depth*.5,ox=0,oz=0;
 // Outside wall flares to the highest rim.
 // Exterior risers cascade down from the broad upper edge. Multiple narrow
 // strata mimic intermittent growth at the crystal rim instead of smooth boxes.
 let rr=r*.57,yy=-depth*.56;
 for(let i=0;i<levels;i++){
  const nextR=r*(.59+.41*(i+1)/levels),nextY=-depth*.56+depth*1.06*(i+1)/levels;
  strip(ring(rr,yy),ring(rr,nextY-.022),i+2,1,true);
  strip(ring(rr,nextY-.022),ring(nextR-.012,nextY),i+2,0,true);
  strip(ring(nextR-.012,nextY),ring(nextR,nextY+.008),i+2,2,true);
  rr=nextR;yy=nextY+.008;
 }
 for(let i=0;i<levels;i++){
  const b=Math.min(.023,delta*.13),next=rad-delta;
  const dx=ox+delta*.17*Math.sin(i*1.25+phase),dz=oz+delta*.20*Math.cos(i*.93+phase);
  strip(ring(rad,y-b,.1,ox,oz),ring(rad-b,y,.1,ox,oz),i,2);
  strip(ring(rad-b,y,.1,ox,oz),ring(next+b,y,.1,dx,dz),i,0);
  strip(ring(next+b,y,.1,dx,dz),ring(next,y-b,.1,dx,dz),i,2);
  strip(ring(next,y-b,.1,dx,dz),ring(next,y-step,.1,dx,dz),i,1);
  rad=next;y-=step;ox=dx;oz=dz;
 }
 let a=ring(rad,y,.1,ox,oz);for(let k=0;k<8;k++)tri(a[k],a[(k+1)%8],[ox,y,oz],shade(levels,k,0));
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();
 // DoubleSide accommodates both inner/outer terrace viewing from any angle.
 const mat=new T.MeshPhysicalMaterial({vertexColors:true,metalness:.88,roughness:.285,clearcoat:.24,clearcoatRoughness:.23,iridescence:.47,iridescenceIOR:1.62,iridescenceThicknessRange:[120+phase*15,365+phase*22],side:T.DoubleSide,envMapIntensity:1.12});
 // Fine-film streaks & microfaceting in local coordinates; colours remain
 // illustrative. No baked view or texture projection glued to the camera.
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 vMineral;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMineral=position;');
  shader.fragmentShader='varying vec3 vMineral;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=vMineral;
   float ridge=sin((abs(p.x)+abs(p.z))*67.0+p.y*39.0+sin(p.x*12.0-p.z*8.0)*1.1);
   float detail=sin(p.x*116.0+p.z*98.0+p.y*143.0);
   float band=sin((p.y*8.8+p.x*2.0+p.z*3.7)+sin(p.x*5.7-p.z*5.6)*.28);
   float oxideHue=.5+.5*sin(p.y*16.1+p.x*4.0+p.z*6.2);
   vec3 tint=mix(vec3(.58,.80,1.06),vec3(1.27,.84,.47),oxideHue);
   float glint=pow(max(0.0,ridge),18.0)*.19;
   diffuseColor.rgb*=tint*(.78+.21*band+.06*detail)+glint;
  `);
 };
 return new T.Mesh(g,mat);
}
function crystalModel(){
 const group=new T.Group();
 const specs=[
  [4.2,2.6,9,0,[0,.5,0],[.08,.3,.04]],
  [2.5,1.85,7,3,[-2.35,-.3,.65],[.04,-.66,.30]],
  [2.45,1.8,7,5,[2.25,-.1,.5],[-.2,.86,-.22]],
  [2.6,1.45,6,2,[.6,-.7,2.5],[.34,.5,-.10]],
  [1.8,1.3,6,6,[-1.0,-.5,-2.3],[-.3,-.25,.14]],
  [1.6,1.4,6,1,[2.0,.2,-1.7],[-.34,.95,.06]],
  [1.1,.9,5,4,[-2.9,-.8,-.8],[-.22,.7,.1]],
  [1.1,.8,5,6,[-.8,-1.25,3.0],[.18,-.2,.3]],
  [.72,.58,5,2,[3.04,-.46,-.5],[.34,-.7,.22]],
  [.8,.65,5,1,[-2.85,-.55,1.42],[.23,.54,-.25]]
 ];
 for(const [s,d,n,p,xyz,rot] of specs){const m=hopper(s,d,n,p);m.position.set(...xyz);m.rotation.set(...rot);group.add(m);}
 // A low irregular polycrystalline metallic support binds the individual hoppers.
 const base=new T.Mesh(new T.IcosahedronGeometry(1,1),new T.MeshPhysicalMaterial({color:'#304f64',metalness:.88,roughness:.35,iridescence:.35,side:T.DoubleSide}));
 base.scale.set(2.65,.56,2.2);base.material.flatShading=true;base.position.y=-1.52;base.rotation.y=.4;group.add(base);
 return group;
}
function atomModel(){
 const group=new T.Group(),short=new T.Group(),far=new T.Group();
 // Coordinates are in angstrom; original basis/periodic data, no visual distortion.
 const cloud=periodic(2);
 const pts=cloud.filter(p=> Math.abs(p[0])<6.1&&Math.abs(p[1])<6.1&&Math.abs(p[2])<6.0);
 const factor=.44,toV=p=>V(p[0]*factor,p[2]*factor,p[1]*factor);
 const d=(p,q)=>Math.hypot(...p.map((x,k)=>x-q[k]));
 const focus=pts.reduce((best,p,i)=>d(p,[0,0,0])<d(pts[best],[0,0,0])?i:best,0);
 // Faceted position markers, equal size. Layer and focus colours illustrative.
 const geometry=new T.IcosahedronGeometry(.20,0);
 const mats=['#04a6c7','#8669e8','#d68431','#c13e86','#199f8d','#b86e48'].map(c=>new T.MeshPhysicalMaterial({color:c,metalness:.58,roughness:.24,clearcoat:.55,emissive:c,emissiveIntensity:.035}));
 const selected=new T.MeshPhysicalMaterial({color:'#ffd879',metalness:.48,roughness:.22,clearcoat:.6,emissive:'#deb03c',emissiveIntensity:.24});
 const matShort=new T.MeshStandardMaterial({color:'#ffc46b',metalness:.46,roughness:.3,emissive:'#b67725',emissiveIntensity:.45});
 const matFar=new T.MeshStandardMaterial({color:'#65dbe5',metalness:.35,roughness:.35,emissive:'#1eb4c6',emissiveIntensity:.30});
 const link=(a,b,mat,g,r)=>{
  const delta=b.clone().sub(a),len=delta.length();const o=new T.Mesh(new T.CylinderGeometry(r,r,len,8),mat);
  o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1,0),delta.normalize());g.add(o);
 };
 const faint=[];
 for(let i=0;i<pts.length;i++){
  const p=pts[i],layer=Math.round((p[2]+12)/1.8),m=new T.Mesh(geometry,i===focus?selected:mats[layer%mats.length]);m.position.copy(toV(p));group.add(m);
  for(let j=i+1;j<pts.length;j++){
   const q=pts[j],dist=d(p,q),highlight=i===focus||j===focus;
   if(Math.abs(dist-3.0712)<.02){if(highlight)link(toV(p),toV(q),matShort,short,.047);else faint.push(toV(p),toV(q));}
   if(highlight&&Math.abs(dist-3.5291)<.02){ // only the six neighbours of the focus atom
    const a=toV(p),b=toV(q);for(let n=0;n<4;n++)link(a.clone().lerp(b,n/4+.035),a.clone().lerp(b,n/4+.19),matFar,far,.036);
   }
  }
 }
 group.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(faint),new T.LineBasicMaterial({color:'#56ada8',opacity:.37,transparent:true})));
 group.add(short,far);return {group,short,far,count:pts.length,nearLinks:short.children.length,nextLinks:far.children.length/4};
}
function init(root){
 const canvas=root.querySelector('[data-three-canvas]'),stage=root.querySelector('[data-three-stage]'),controls=[...root.querySelectorAll('[data-three-controls]')];
 let renderer;
 try{renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});}catch{root.dataset.threeState='fallback';return;}
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.1,100);
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.90;
 scene.environment=studio(renderer);scene.add(new T.HemisphereLight('#d8ecff','#263347',1.6));
 const key=new T.DirectionalLight('#fff7e5',1.35);key.position.set(5,9,7);scene.add(key);
 const fill=new T.DirectionalLight('#71cfff',.7);fill.position.set(-5,1,-3);scene.add(fill);
 const crystal=crystalModel(),atoms=atomModel();scene.add(crystal,atoms.group);
 const initial={crystal:[.73,.86,1],atoms:[.57,1.02,1]},views={};
 let mode='crystal',yaw,pitch,zoom,queued=false,ready=false,lastWidth=0,lastHeight=0;
 const $=x=>root.querySelector(x),btns=[...root.querySelectorAll('[data-three-mode]')],distance=$('[data-three-links]');
 const draw=()=>{queued=false;if(!ready)return;let w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
  if(w!==lastWidth||h!==lastHeight){lastWidth=w;lastHeight=h;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  const radius=(mode==='crystal'?13.5:14.2)*Math.max(1,1.28/camera.aspect)/zoom;
  camera.position.set(radius*Math.sin(pitch)*Math.sin(yaw),radius*Math.cos(pitch),radius*Math.sin(pitch)*Math.cos(yaw));camera.lookAt(0,mode==='crystal'?0:0,0);
  renderer.render(scene,camera);
  root.dataset.view=[yaw,pitch,zoom].map(x=>x.toFixed(4)).join(',');};
 const queue=()=>{if(!queued){queued=true;requestAnimationFrame(draw);}};
 const change=()=>{pitch=clamp(pitch,.09,Math.PI-.09);zoom=clamp(zoom,.68,3.35);queue();};
 function select(m){if(mode!==m&&yaw!==undefined)views[mode]=[yaw,pitch,zoom];mode=m;[yaw,pitch,zoom]=views[m]||initial[m];root.dataset.threeMode=m;
  crystal.visible=m==='crystal';atoms.group.visible=m==='atoms';btns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.threeMode===m)));
  $('[data-three-mode-label]').textContent=m==='crystal'?'CRYSTAL / 3D':'ATOMIC LATTICE / 3D';distance.hidden=m!=='atoms';$('[data-three-crystal-note]').hidden=m!=='crystal';$('[data-three-atom-note]').hidden=m!=='atoms';queue();}
 btns.forEach(b=>b.addEventListener('click',()=>select(b.dataset.threeMode)));
 root.querySelectorAll('[data-three-zoom]').forEach(b=>b.addEventListener('click',()=>{zoom*=+b.dataset.threeZoom>0?1.22:1/1.22;change();}));
 $('[data-three-reset]').addEventListener('click',()=>{[yaw,pitch,zoom]=initial[mode];change();});
 distance.addEventListener('click',()=>{const on=distance.getAttribute('aria-pressed')!=='true';distance.setAttribute('aria-pressed',String(on));atoms.short.visible=atoms.far.visible=on;queue();});
 const pointers=new Map();
 canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});});
 canvas.addEventListener('pointermove',e=>{const prev=pointers.get(e.pointerId);if(!prev)return;e.preventDefault();
  const old=[...pointers.values()];const next={x:e.clientX,y:e.clientY};pointers.set(e.pointerId,next);
  if(pointers.size===1){yaw-=(next.x-prev.x)*.010;pitch-=(next.y-prev.y)*.010;}
  else if(pointers.size===2){const a=[...pointers.values()],d0=Math.hypot(old[0].x-old[1].x,old[0].y-old[1].y),d1=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(d0>5)zoom*=d1/d0;}
  change();});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>pointers.delete(e.pointerId));
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom*=Math.exp(-e.deltaY*.002);change();},{passive:false});
 canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','0'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')yaw-=.18;if(e.key==='ArrowRight')yaw+=.18;if(e.key==='ArrowUp')pitch-=.18;if(e.key==='ArrowDown')pitch+=.18;if(e.key==='+'||e.key==='=')zoom*=1.16;if(e.key==='-')zoom/=1.16;if(e.key==='0')[yaw,pitch,zoom]=initial[mode];change();});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;canvas.hidden=true;controls.forEach(el=>el.hidden=true);$('[data-three-fallback]').hidden=false;$('[data-three-crystal-note]').hidden=false;$('[data-three-atom-note]').hidden=true;root.dataset.threeState='fallback';});
 // Expose non-sensitive render counts to deterministic browser QA.
 root.dataset.atomCount=String(atoms.count);root.dataset.nearLinks=String(atoms.nearLinks);root.dataset.nextLinks=String(atoms.nextLinks);
 ready=true;canvas.hidden=false;controls.forEach(el=>el.hidden=false);$('[data-three-fallback]').hidden=true;root.dataset.threeState='ready';select('crystal');new ResizeObserver(queue).observe(stage);
}
for(const root of document.querySelectorAll('[data-bi-three]')){
 const observer=new IntersectionObserver(items=>{if(items.some(i=>i.isIntersecting)){observer.disconnect();try{init(root);}catch(e){root.dataset.threeState='fallback';root.querySelector('[data-three-canvas]').hidden=true;root.querySelectorAll('[data-three-controls]').forEach(el=>el.hidden=true);root.querySelector('[data-three-fallback]').hidden=false;console.warn('Crystal 3D unavailable',e);}}},{rootMargin:'300px'});
 observer.observe(root);
}
