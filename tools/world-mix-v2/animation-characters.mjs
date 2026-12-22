import * as T from 'three';
import {GLTFLoader} from './package/examples/jsm/loaders/GLTFLoader.js';
import {VRMLoaderPlugin,VRMUtils} from './vrm/package/lib/three-vrm.module.js';
import { RoundedBoxGeometry } from './package/examples/jsm/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from './package/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from './package/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './package/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './package/examples/jsm/postprocessing/OutputPass.js';
const W=1280,H=720,FPS=24,SEG=10/3,D=SEG*5,PI=Math.PI;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:false});r.setSize(W,H,false);r.setPixelRatio(1);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.03;document.body.append(r.domElement);
const overlay=document.createElement('canvas');overlay.width=W;overlay.height=H;document.body.append(overlay);const ctx=overlay.getContext('2d');
const rng=(seed)=>()=>{seed|=0;seed=seed+0x6d2b79f5|0;let n=Math.imul(seed^seed>>>15,1|seed);n=n+Math.imul(n^n>>>7,61|n)^n;return((n^n>>>14)>>>0)/4294967296};
const v=(x,y,z)=>new T.Vector3(x,y,z);const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));const lerp=(a,b,t)=>a+(b-a)*t;const smooth=t=>t*t*(3-2*t);const pulse=t=>Math.sin(PI*clamp(t));
function material(c,rough=.36,metal=.0,em=0){return new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,emissive:c,emissiveIntensity:em,flatShading:true})}
function mesh(g,m,parent,x=0,y=0,z=0){let a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);return a}
const B=new T.BoxGeometry(1,1,1),RB=new RoundedBoxGeometry(1,1,1,3,.13),SP=new T.SphereGeometry(1,18,12),I=new T.IcosahedronGeometry(1,0);
function box(parent,m,x,y,z,sx,sy,sz){let a=mesh(B,m,parent,x,y,z);a.scale.set(sx,sy,sz);return a}
function rounded(parent,m,x,y,z,sx,sy,sz){let a=mesh(RB,m,parent,x,y,z);a.scale.set(sx,sy,sz);return a}
function ball(parent,m,x,y,z,sx,sy=sx,sz=sx,faceted=false){let a=mesh(faceted?I:SP,m,parent,x,y,z);a.scale.set(sx,sy,sz);return a}
function torus(parent,m,x,y,z,rad,tube=.08){return mesh(new T.TorusGeometry(rad,tube,10,72),m,parent,x,y,z)}
function cone(parent,m,x,y,z,r1,r2,h,n=7){return mesh(new T.CylinderGeometry(r1,r2,h,n),m,parent,x,y,z)}
function group(parent,x=0,y=0,z=0){let a=new T.Group();a.position.set(x,y,z);parent.add(a);return a}
function poly(parent,m,points){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));g.computeVertexNormals();return mesh(g,m,parent)}
const pal={teal:0x16e0c6,navy:0x08172d,cream:0xffebc3,red:0xff534f,gold:0xffbb3c,blue:0x427cff,pink:0xff4abb,purple:0x8a45ea,green:0x55d48a};
const mat={};for(const [k,c] of Object.entries(pal))mat[k]=material(c,.46,0,.02);const dark=material(0x172747,.38),gold=material(0xffb03b,.3,.45,.14),white=material(0xfff5d9,.34,0,.12);
const emissive=c=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(1.44)});
function sky(s,top,bottom,far=200){const g=new T.SphereGeometry(far,24,16),m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:new T.Color(top)},bottom:{value:new T.Color(bottom)}},vertexShader:'varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 q;uniform vec3 top;uniform vec3 bottom;void main(){float h=normalize(q).y;gl_FragColor=vec4(mix(bottom,top,smoothstep(-.25,.75,h)),1.);}' });s.add(new T.Mesh(g,m))}
function setup(top,bottom,fog){let s=new T.Scene();sky(s,top,bottom);s.fog=new T.FogExp2(fog,.012);s.add(new T.HemisphereLight(0xfff2db,0x282e62,1.50));let a=new T.DirectionalLight(0xffe6a5,2.5);a.position.set(5,9,2);s.add(a);let b=new T.DirectionalLight(0x7eeaff,2.7);b.position.set(-7,5,-8);s.add(b);let c=new T.PerspectiveCamera(61,W/H,.09,250);return {s,c}}
function ringFrame(parent,m,size,wall=.13,th=.11){const g=group(parent);box(g,m,0,th*.5,size/2-wall/2,size,th,wall);box(g,m,0,th*.5,-size/2+wall/2,size,th,wall);box(g,m,size/2-wall/2,th*.5,0,wall,th,size-wall*2);box(g,m,-size/2+wall/2,th*.5,0,wall,th,size-wall*2);return g}
// A hand-built paper-crane character. Body and beak are sculpted folded planes,
// two separate articulated wings flap, and the tail pitches with the flight.
const paperA=new T.MeshStandardMaterial({color:0xffd48b,roughness:.74,metalness:0,side:T.DoubleSide,flatShading:true,emissive:0xeec477,emissiveIntensity:.015});
const paperB=new T.MeshStandardMaterial({color:0xe34d65,roughness:.65,side:T.DoubleSide,flatShading:true,emissive:0xe34d65,emissiveIntensity:.02});
const paperC=new T.MeshStandardMaterial({color:0x18d7c8,roughness:.67,side:T.DoubleSide,flatShading:true,emissive:0x18d7c8,emissiveIntensity:.02});
function crane(parent,scale=1){
 const root=group(parent);root.scale.setScalar(scale); // forward -z
 poly(root,paperA,[[0,.38,-.85],[-.29,0,.43],[.29,0,.43],[0,.38,-.85],[0,-.26,-.2],[-.29,0,.43],[0,.38,-.85],[.29,0,.43],[0,-.26,-.2]]);
 poly(root,paperB,[[0,.38,-.85],[0,.86,-1.18],[0,.32,-1.65],[0,.38,-.85],[.12,.47,-1.03],[0,.32,-1.65],[0,.38,-.85],[-.12,.47,-1.03],[0,.32,-1.65]]);
 const tail=group(root,0,0,.35);poly(tail,paperC,[[0,0,0],[-.26,.12,.7],[0,.35,1.12],[0,0,0],[0,.35,1.12],[.26,.12,.7]]);
 const wings=[];
 for(const sign of [-1,1]){const q=group(root,sign*.19,.05,.02);poly(q,paperA,[[0,0,-.35],[sign*1.85,.09,.3],[sign*.59,-.33,.68],[0,0,-.35],[sign*.59,-.33,.68],[0,0,.48]]);poly(q,paperC,[[sign*1.85,.09,.3],[sign*.59,-.33,.68],[sign*1.15,-.12,.65]]);poly(q,paperB,[[0,0,-.35],[sign*1.05,.06,-.16],[sign*.59,-.33,.68]]);wings.push([sign,q]);}
 for(const part of [root,tail,...wings.map(w=>w[1])])for(const ob of part.children.slice()){if(ob.isMesh){const lines=new T.LineSegments(new T.EdgesGeometry(ob.geometry,10),new T.LineBasicMaterial({color:0x243349,transparent:true,opacity:.58}));ob.add(lines);}}
 root.userData.fly=(t,phase=0)=>{for(const [sign,q]of wings)q.rotation.z=sign*(.16+.43*Math.sin(t*13+phase));tail.rotation.x=.18*Math.sin(t*8);};
 return root
}
function glowTrail(root,path,color=0x78ecff){
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(path),44,.04,7,false);return mesh(g,new T.MeshBasicMaterial({color,transparent:true,opacity:.8}),root);
}
function ribbon(parent,colors){const q=group(parent);const stripes=colors.map((c,i)=>{const g=new T.BufferGeometry();const p=new Float32Array(60*6*3);g.setAttribute('position',new T.BufferAttribute(p,3));return mesh(g,new T.MeshBasicMaterial({color:c,side:T.DoubleSide,transparent:true,opacity:.82-i*.12,depthWrite:false}),q);});q.userData.update=(bird,t,u)=>{for(let [j,k] of stripes.entries()){let a=k.geometry.attributes.position,ss=0;for(let i=0;i<60;i++){const f=i/60,h=(i+1)/60;const p=(f)=>{let z=f*6;return [bird.position.x+Math.sin(t*9-f*8+j)*f*.54+(j-1)*.45, bird.position.y-.17+Math.cos(t*4-f*8+j)*f*.24, bird.position.z+z]};const b=p(f),c=p(h),w=.1*(1-f)+.015,ww=.1*(1-h)+.015;for(let A of [[b[0]-w,b[1],b[2]],[b[0]+w,b[1],b[2]],[c[0]-ww,c[1],c[2]],[b[0]+w,b[1],b[2]],[c[0]+ww,c[1],c[2]],[c[0]-ww,c[1],c[2]]]){a.setXYZ(ss++,...A)}}a.needsUpdate=true;k.geometry.computeBoundingSphere();}};return q}
function sparkleSet(s,n,rr,colors,minZ=-35,maxZ=12){const pts=[];const mats=colors.map(c=>emissive(c));for(let i=0;i<n;i++){let x=(rr()-.5)*38,y=rr()*14-2,z=lerp(minZ,maxZ,rr());let a=ball(s,mats[i%mats.length],x,y,z,.045+rr()*.085,.045+rr()*.085,.045+rr()*.085,true);pts.push({a,x,y,z,w:rr()*5});}return pts}
function starCloud(parent,rand,n,zmin,zmax,col=0xbadfff){const m=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.75});let g=new T.BufferGeometry(),pos=[];for(let i=0;i<n;i++)pos.push((rand()-.5)*90,(rand()-.25)*35,lerp(zmin,zmax,rand()));g.setAttribute('position',new T.Float32BufferAttribute(pos,3));const ps=new T.Points(g,new T.PointsMaterial({size:.085,color:col,transparent:true,opacity:.76}));parent.add(ps);}
function floatSparkles(a,t){for(const p of a){p.a.position.y=p.y+.65*Math.sin(t*2.5+p.w);p.a.rotation.set(t+p.w,t*1.2,0)}}
const scenes=[];
// 01: rainbow crystal metropolis. Nested hollow stair rings, not flat pictures.
{
 const {s,c}=setup(0x081b49,0x381d81,0x263568),rr=rng(10),towers=[];
 for(let ix=-4;ix<=4;ix++)for(let iz=0;iz<8;iz++){
  if(Math.abs(ix)<1)continue;
  let x=ix*3.4+(rr()-.5)*1.5,z=3-iz*5.2+(rr()-.5)*1.4;
  const root=group(s,x,-2.2,z);root.rotation.y=rr()*PI;let layers=5+Math.floor(rr()*6);let base=lerp(1.5,3.9,rr());let height=lerp(.35,.64,rr());
  for(let k=0;k<layers;k++){let color=new T.Color().setHSL((.64+ix*.04+iz*.03+k*.065+rr()*.05+1)%1,.9,.48+rr()*.14);let m=material(color,.23,.28,.10);let sz=base*(1-k/(layers+3)*.64);let step=ringFrame(root,m,sz,sz*.15,height*.75);step.position.y=k*height;step.rotation.y=k*.075;let stripe=ringFrame(root,material(color.clone().lerp(new T.Color(0xfff5db),.28),.22,.32,.22),sz*.96,sz*.075,.045);stripe.position.y=step.position.y+height*.75;}
  let grow=rr();towers.push({root,grow});
 }
 let grid=mesh(new T.PlaneGeometry(110,120),material(0x181e57,.28,.35,.02),s,0,-2.28,-25);grid.rotation.x=-PI/2;
 for(let k=0;k<14;k++){let ring=torus(s,emissive(k%2?0x6befff:0xfcd06b),0,2,-k*3.8,3.0,.045);ring.rotation.z=k*.16;}
 const spark=sparkleSet(s,62,rr,[0xfdd975,0x79faff,0xf991ea],-42,8);
 starCloud(s,rr,480,-65,12,0x9cbfff);
 // Faceted prismatic shards rise around the stair crystals, producing sparkling deep perspective.
 for(let i=0;i<75;i++){let side=i%2?1:-1,x=side*(3+rr()*12),y=-1+rr()*6,z=-rr()*48;
 let a=cone(s,material(new T.Color().setHSL((.5+rr()*.45)%1,.95,.52),.19,.43,.13),x,y,z,0,.08+rr()*.35,.7+rr()*2.3,5);a.rotation.set(rr()*.6,rr()*6.28,(rr()-.5)*1.4);}
 const bird=crane(s,1.02),trail=ribbon(s,[0x63dbe5,0xffa93b,0xee6d9a]);
 scenes.push({s,c,animate:(u,t)=>{const a=smooth(u);for(let {root,grow}of towers){root.scale.y=.74+.26*clamp(u*4-grow+.3);root.rotation.y+=0;}bird.position.set(Math.sin(u*PI*2)*.55,1.65+.25*Math.sin(u*PI*2),lerp(1,-25,u));bird.rotation.set(-.12,.3*Math.cos(u*PI*2),-.20*Math.cos(u*PI*2));bird.userData.fly(t);trail.userData.update(bird,t,u);c.position.set(lerp(2.4,-2.1,u),lerp(3.4,2.5,u),bird.position.z+5.7);c.lookAt(bird.position.x*.53,1.95,bird.position.z-2);floatSparkles(spark,t);}})
}
// 02: floating terrarium planets and woodland. A living world inside the impossible.
{
 const {s,c}=setup(0x027bbf,0xffb46c,0x7ddcc7),rr=rng(22),isles=[];
 const moss=[0x239e4b,0x51c63c,0x39cb94,0xd5cc37].map(x=>material(x,.87,0,.02));
 const soil=material(0x544a70,.94),bark=material(0x8d553f,.85),stem=material(0x2b8961,.8);const leafm=[material(0x168c58,.75),material(0x42c969,.75),material(0x8bd640,.75)];
 function tree(p,x,y,z,h){let a=group(p,x,y,z);cone(a,bark,0,h*.35,0,.085*h,.13*h,h*.7,6);for(let i=0;i<3;i++){let b=cone(a,leafm[i],0,h*(.47+i*.22),0,0,h*(.36-i*.058),h*.55,7);b.rotation.y=i*.63;}return a}
 for(let i=0;i<14;i++){let side=i%2?1:-1,x=side*(2.5+rr()*5),z=2-i*3.15,y=-.5+(rr()-.5)*2,sz=1.35+rr()*2.4;let a=group(s,x,y,z);cone(a,soil,0,-sz*.59,0,sz*.86,.05,sz*1.18,8);cone(a,moss[i%4],0,-.08,0,sz*.8,sz*.89,.24,10);
  for(let j=0;j<22;j++){let angle=rr()*PI*2,rad=rr()*sz*.7;ball(a,moss[j%4],Math.cos(angle)*rad,.1,Math.sin(angle)*rad,.2+rr()*.35,.10+rr()*.13,.2+rr()*.3,true);}
  for(let j=0;j<8;j++){let angle=rr()*PI*2,rad=rr()*sz*.7;tree(a,Math.cos(angle)*rad,.07,Math.sin(angle)*rad,.65+rr()*1.5)}
  // mushrooms in miniature form
  for(let j=0;j<3;j++){let x2=(rr()-.5)*sz,z2=(rr()-.5)*sz,h=.16+rr()*.18;cone(a,white,x2,h*.5,z2,.04,.06,h,7);ball(a,j%2?mat.red:mat.gold,x2,h,z2,.13,.07,.13);}
  for(let j=0;j<12;j++){let ang=rr()*PI*2,rad=rr()*sz*.8,xx=Math.cos(ang)*rad,zz=Math.sin(ang)*rad,h=.12+rr()*.16;cone(a,stem,xx,h*.5,zz,.018,.023,h,5);for(let k=0;k<5;k++){let q=k*PI*2/5;ball(a,j%2?mat.red:mat.gold,xx+.07*Math.cos(q),h,zz+.07*Math.sin(q),.059,.035,.059);}ball(a,white,xx,h+.03,zz,.042,.035,.042);}
  isles.push([a,y,rr()*7]);
 }
 const waterM=new T.MeshPhysicalMaterial({color:0x8ffaff,metalness:.15,roughness:.05,transparent:true,opacity:.55,clearcoat:1,side:T.DoubleSide});
 for(let i=0;i<17;i++){let angle=rr()*6.28;let b=ball(s,waterM,Math.cos(angle)*(3+rr()*6),2+rr()*7,-i*2.3,rr()*.5+.11);let dot=ball(b,emissive(0xe7ffff),-.35,.43,.55,.15,.15,.15);}
 // giant glass dome outline forward, a distant sun
 let dome=torus(s,new T.MeshBasicMaterial({color:0xe7faf3,transparent:true,opacity:.65}),0,3,-18,6.6,.045);dome.scale.y=1.06;
 const sun=ball(s,emissive(0xffdfa0),-15,12,-45,4.4);
 // Dense curling leaf silhouettes and luminous drifting clouds above the miniature gardens.
 const cloudM=new T.MeshStandardMaterial({color:0xfff7d4,roughness:.95,transparent:true,opacity:.8,flatShading:false,emissive:0xffffff,emissiveIntensity:.20});
 for(let i=0;i<24;i++){let cloud=group(s,(rr()-.5)*38,4+rr()*9,-1-i*2.8);let rad=.65+rr()*1.2;for(let j=0;j<5;j++)ball(cloud,cloudM,(j-2)*rad*.57,(rr()-.5)*rad*.3,rr()*.35,rad,rad*.38,rad*.7);}
 for(let [isle] of isles)for(let j=0;j<7;j++){let x=(rr()-.5)*2,z=(rr()-.5)*2,h=.3+rr()*.6;let stalk=cone(isle,stem,x,h*.5,z,.015,.025,h,5);stalk.rotation.z=(rr()-.5)*.8;for(let k=0;k<5;k++){let a=ball(isle,leafm[k%3],x+(.08+k*.052)*(k%2?1:-1),h*(.48+k*.084),z,.18,.055,.05);a.rotation.z=(k%2?1:-1)*.4;}}
 const bird=crane(s,1.05),trail=ribbon(s,[0x51ecaf,0xffb940,0xef7b9f]),spark=sparkleSet(s,44,rr,[0xfff0aa,0xe5ffff,0x7dffb5],-44,7);
 scenes.push({s,c,animate:(u,t)=>{bird.position.set(.72*Math.sin(u*PI*2),2.25+.5*Math.sin(u*PI),lerp(2,-29,u));bird.rotation.set(-.09,-.24*Math.cos(u*PI*2),.18*Math.sin(u*PI*2));bird.userData.fly(t);trail.userData.update(bird,t,u);c.position.set(lerp(-2.5,1.0,u),lerp(4.35,2.7,u),bird.position.z+5.1);c.lookAt(bird.position.x*.65,2.1,bird.position.z-2.8);for(const [a,y,p]of isles){a.position.y=y+Math.sin(t*1.7+p)*.12;a.rotation.y=Math.sin(t*.44+p)*.16}floatSparkles(spark,t);}});
}
// 03: a miniature RC buggy rides a suspended impossible ribbon track.
{
 const {s,c}=setup(0x1453ae,0xffa96e,0xe9b07a),rr=rng(31);
 const curve=new T.CatmullRomCurve3([v(-6,1,7),v(-3,1,1),v(2,2,-4),v(5,3,-9),v(1,5,-15),v(-5,3,-22),v(-1,4,-30),v(5,7,-38),v(0,8,-46)]);
 const track=group(s);
 const left=[],right=[],mid=[],sideVec=[];
 for(let i=0;i<=120;i++){let p=curve.getPointAt(i/120),d=curve.getTangentAt(i/120),side=v(-d.z,0,d.x).normalize();let bank=.35*Math.sin(i/14);side.y=bank;side.normalize();left.push(p.clone().addScaledVector(side,1.55));right.push(p.clone().addScaledVector(side,-1.55));mid.push(p);sideVec.push(side);}
 const geom=new T.BufferGeometry(),arr=[],col=[];const colors=[new T.Color(0x243861),new T.Color(0x344b80)];
 for(let i=0;i<120;i++){for(let a of [left[i],right[i],left[i+1],right[i],right[i+1],left[i+1]]){arr.push(a.x,a.y,a.z);let q=colors[Math.floor(i/3)%2];col.push(q.r,q.g,q.b)}}geom.setAttribute('position',new T.Float32BufferAttribute(arr,3));geom.setAttribute('color',new T.Float32BufferAttribute(col,3));geom.computeVertexNormals();mesh(geom,new T.MeshStandardMaterial({vertexColors:true,roughness:.55,side:T.DoubleSide,emissive:0x162b49,emissiveIntensity:.08}),track);
 for(const points of [left,right]){mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),140,.075,6,false),emissive(0xffda64),track);}
 for(let i=5;i<116;i+=5){const p=mid[i],d=curve.getTangentAt(i/120);let dash=box(track,white,p.x,p.y+.023,p.z,.075,.025,.55);dash.rotation.y=Math.atan2(d.x,d.z);}
 // Sky islands give a strong sense of height and flight.
 for(let i=0;i<22;i++){let p=mid[Math.floor(rr()*112)+4],side=i%2?1:-1,x=p.x+side*(5+rr()*11),y=p.y-3-rr()*5,z=p.z;let root=group(s,x,y,z);let rad=1+rr()*2;cone(root,material(i%2?0x6d739e:0xcb828e,.75),0,-rad*.6,0,rad,.1,rad*1.4,6);cone(root,mat.cream,0,0,0,rad*.87,rad,.25,6);for(let k=0;k<3;k++){let height=rr()*2+.3;box(root,k%2?mat.teal:mat.red,(rr()-.5)*rad,height*.5,(rr()-.5)*rad,.55,height,.55)}}
 // A proper multi-part RC buggy with rotating wheels and tread details.
 const car=group(s);rounded(car,dark,0,.37,.0,1.2,.31,1.84);rounded(car,material(0xff454f,.23,.25,.05),0,.63,.03,1.04,.4,1.42);rounded(car,mat.gold,0,.79,-.44,.72,.19,.52);const cabin=rounded(car,material(0x173f68,.16,.15,.07),0,.92,.11,.73,.38,.74);cabin.rotation.x=.10;rounded(car,material(0xff5e54,.26,.2,.1),0,1.11,.19,.82,.12,.74);
 rounded(car,mat.cream,0,.56,-.89,.95,.115,.16);for(let x of [-.33,.33])box(car,emissive(0x9fffff),x,.63,-.96,.19,.14,.06);
 box(car,dark,0,.70,.95,1.14,.11,.30);rounded(car,mat.red,0,.97,.83,1.2,.10,.38);for(let x of [-.4,.4])box(car,dark,x,.83,.83,.09,.35,.1);
 for(let x of [-.54,.54]){rounded(car,mat.blue,x,.52,.03,.09,.16,1.08);for(let j=0;j<6;j++)rounded(car,dark,x,.75,-.26+j*.09,.08,.075,.05);for(let z of [-.32,.40])rounded(car,mat.gold,x,.39,z,.09,.08,.26);}for(let x of [-.28,.28])rounded(car,emissive(0xff3833),x,.70,.94,.19,.11,.045);
 const wheels=[];
 for(let x of [-.69,.69])for(let z of [-.66,.66]){
  const w=group(car,x,.33,z);let tyre=mesh(new T.CylinderGeometry(.34,.34,.24,32),material(0x101b2e,.85),w);tyre.rotation.z=PI/2;let rim=mesh(new T.CylinderGeometry(.19,.19,.253,12),gold,w);rim.rotation.z=PI/2;
  for(let j=0;j<16;j++){let a=j*PI/8,b=rounded(w,material(0x334259,.65),0,.343*Math.cos(a),.343*Math.sin(a),.245,.055,.14);b.rotation.x=a;}
  for(let j=0;j<6;j++){let a=j*PI/3;let spoke=rounded(w,dark,x<0?-.135:.135,.10*Math.cos(a),.10*Math.sin(a),.02,.12,.035);spoke.rotation.x=a;}
  wheels.push(w);
 }
 // Decorative floating bridges, tiny luminous window arrays and traffic lights.
 for(let i=0;i<18;i++){let pp=mid[6+Math.floor(rr()*108)],sign=i%2?1:-1,xx=pp.x+sign*(4.3+rr()*7),yy=pp.y-2.4-rr()*3,zz=pp.z;let h=1.4+rr()*4,building=rounded(s,material(i%2?0x296a8c:0x803978,.44,.2,.05),xx,yy+h*.5,zz,1.25,h,1.25);for(let j=0;j<Math.floor(h/.38);j++)for(let k=0;k<3;k++){let x=xx-.39+k*.39;box(s,emissive(j%2?0xffb96a:0xa8f5f5),x,yy+.23+j*.38,zz+.633,.13,.12,.02);}box(s,mat.gold,xx,yy+h+.16,zz,1.4,.27,1.4);}
 starCloud(s,rr,185,-60,10,0xffdbbc);
 const arch=torus(s,emissive(0xe9ffe0),1,6,-15,2.8,.085);arch.rotation.y=.3;const spark=sparkleSet(s,45,rr,[0xffe18c,0xb0fafa,0xffc9a5],-46,5);
 scenes.push({s,c,animate:(u,t)=>{const progress=.06+.86*u,p=curve.getPointAt(progress),d=curve.getTangentAt(progress);car.position.copy(p);car.position.y+=.13+1.5*pulse((u-.44)*4);car.lookAt(p.clone().sub(d));car.rotateX(-.08*Math.sin(u*PI*3));car.rotateZ(.12*Math.sin(u*PI*4));for(let w of wheels)w.rotation.x=t*35;let side=v(-d.z,0,d.x).normalize();let angle=-2.8+5.3*smooth(u);c.position.copy(p.clone().addScaledVector(d,angle).addScaledVector(side,4.2-1.0*u));c.position.y+=2.5; c.lookAt(p.clone().addScaledVector(d,1.45).add(v(0,.8,0)));floatSparkles(spark,t);}});
}
// 04: watchmaking meets origami & books in a celestial mechanism.
function gear(parent,rad,teeth,color,th=.26){
 const a=group(parent),m=material(color,.3,.35,.08);const out=torus(a,m,0,0,0,rad*.80,rad*.15);const inner=torus(a,m,0,0,0,rad*.30,rad*.11);
 for(let i=0;i<teeth;i++){let angle=i*PI*2/teeth;let k=box(a,m,Math.cos(angle)*rad,Math.sin(angle)*rad,0,rad*.24,rad*.18,th);k.rotation.z=angle;}
 for(let k=0;k<5;k++){let angle=2*PI*k/5,b=box(a,m,Math.cos(angle)*rad*.52,Math.sin(angle)*rad*.52,0,rad*.46,rad*.12,th*.8);b.rotation.z=angle;}
 return a
}
function book(parent,x,y,z){const a=group(parent,x,y,z),cover=[mat.red,mat.blue,mat.teal];for(let side of [-1,1]){let wing=group(a);wing.rotation.z=side*.33;box(wing,cover[side+1],side*.67,-.06,0,1.4,.14,1.78);box(wing,mat.cream,side*.65,.065,0,1.3,.16,1.67);for(let i=0;i<5;i++)box(wing,material(0xd8bc91,.8),side*.65,.11,-.61+i*.28,1.03,.018,.025);}return a}
{
 const {s,c}=setup(0x18123e,0x53316f,0x38336f),rr=rng(78),wheels=[],books=[],birds=[];
 for(let i=0;i<16;i++){let side=i%2?1:-1,x=side*(2.4+rr()*4.8),y=rr()*7-1,z=3-i*3.1,rad=.8+rr()*1.7;let a=gear(s,rad,14+Math.floor(rr()*8),[0xfcc65a,0x36d8dc,0xf58f5a,0xaf82ff][i%4]);a.position.set(x,y,z);a.rotation.y=(rr()-.5)*.55;wheels.push([a,side,rr()]);}
 for(let i=0;i<9;i++){let a=book(s,(i%2?1:-1)*(2.3+rr()*3.6),1.8+rr()*2.8,-3-i*3.5);books.push([a,rr()*6.28]);}
 for(let i=0;i<9;i++){let x=(rr()-.5)*7,y=1.2+rr()*5,z=-4-i*2.7,b=crane(s,.25+rr()*.25);birds.push({b,x,y,z,p:rr()*6.28});}
 const spark=sparkleSet(s,86,rr,[0xffd97e,0xc9baff,0x8dfbf5],-58,10);
 let r1=torus(s,emissive(0xf9b735),0,3,-27,3.4,.055);let r2=torus(s,emissive(0x66efd7),0,3,-28,2.75,.07);
 starCloud(s,rr,375,-60,7,0xcac2ff);const bird=crane(s,1.02);
 scenes.push({s,c,animate:(u,t)=>{bird.position.set(Math.sin(u*PI*2)*.7,2.6+.45*Math.sin(u*PI),lerp(2,-25,u));bird.rotation.set(-.20,.18*Math.cos(u*2*PI),.31*Math.sin(u*2*PI));bird.userData.fly(t);c.position.set(lerp(1.9,-1.5,u),lerp(4.0,3.75,u),bird.position.z+5.9);c.lookAt(0,2.8,bird.position.z-2.8);for(let [a,sign,p]of wheels)a.rotation.z=sign*(t*.8+p);for(let [a,p]of books)a.rotation.set(.5*Math.sin(t+p),t*.35+p,.75*Math.cos(t+p));for(let {b,x,y,z,p} of birds){b.position.set(x+.45*Math.sin(t*2+p),y+.7*Math.sin(t*2.4+p),z+Math.sin(t+p));b.rotation.y=.3*Math.sin(t+p);b.userData.fly(t,p)}r1.rotation.z=t;r2.rotation.y=.22*Math.sin(t*3);floatSparkles(spark,t);}});
}
// 05: all the worlds whirl around a spectacular bright portal.
{
 const {s,c}=setup(0x102a56,0x6c3095,0x1b2c64),rr=rng(93),orbits=[],rings=[];
 for(let i=0;i<7;i++){let r0=2.5+i*.55,a=torus(s,emissive([0x80fff6,0xffd17a,0xc78cff,0xff94be][i%4]),0,2,-6-i*.45,r0,.045);rings.push(a)}
 const core=ball(s,emissive(0xffc680),0,2,-13,1.24);
 for(let i=0;i<18;i++){let a=group(s),scale=.38+rr()*.30;switch(i%4){case 0:let g=ringFrame(a,mat.purple,2.2,.22,.22);g.rotation.x=.5;ringFrame(a,mat.teal,1.6,.35,.6);ringFrame(a,mat.gold,.9,.14,1.0);break;case 1:book(a,0,0,0);break;case 2:gear(a,1.2,13,0xffb143,.18);break;default:crane(a,1);break;}a.scale.setScalar(scale);orbits.push([a,rr()*6.28,2.8+rr()*4.8,-5-rr()*10]);}
 let sparks=sparkleSet(s,78,rr,[0xffd47d,0x86ffee,0xf4afff],-25,12);
 starCloud(s,rr,480,-45,7,0xa3d3ff);const bird=crane(s,1.07);
 scenes.push({s,c,animate:(u,t)=>{const fly=smooth(clamp(u*1.25));bird.position.set(.3*Math.sin(u*PI*2),2.25+.4*Math.sin(u*PI),lerp(3,-10,fly));bird.rotation.set(-.12,.0,.17*Math.sin(u*PI*2));bird.userData.fly(t);c.position.set(lerp(3.5,.0,u),lerp(4.3,2.25,u),lerp(10,1.2,fly));c.lookAt(0,2.45,-9);for(let [i,a]of rings.entries()){a.rotation.set(.3*Math.sin(t*1.4+i),.25*Math.sin(t+i*.7),t*.3);a.scale.setScalar(1+.04*Math.sin(t*10+i));}for(let [a,q,rad,z]of orbits){let ang=q+t*(.7+rad*.06);a.position.set(rad*Math.cos(ang),2.3+rad*.55*Math.sin(ang),z+Math.sin(ang)*2);a.rotation.set(ang*.66,t,q);}core.scale.setScalar(1.24*(.8+.2*Math.sin(t*6)));floatSparkles(sparks,t);}});
}
const words=[['SEE','THE INVISIBLE'],['GROW','A WORLD'],['DEFY','GRAVITY'],['MAKE','THE IMPOSSIBLE'],['HIDDEN','WORLDS']];
function fx(i,u,t,clear=true){if(clear)ctx.clearRect(0,0,W,H);
 // Cinematic vignette, beat-sensitive rainbow edge highlights, drawn motion lines.
 let vg=ctx.createRadialGradient(W*.5,H*.5,H*.16,W*.5,H*.5,H*.81);vg.addColorStop(0,'rgba(9,19,47,0)');vg.addColorStop(1,'rgba(6,10,35,.42)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
 const k=rng(500+i),beat=t*144/60,ph=beat-Math.floor(beat);let flash=.35*Math.pow(1-ph,3);
 ctx.save();ctx.translate(W*.5,H*.49);for(let n=0;n<42;n++){const a=k()*PI*2,dist=lerp(330,800,k()),len=lerp(15,125,k()),d=dist-((u*260+k()*150)%150);ctx.strokeStyle='rgba(255,243,208,'+(flash*(.4+k()*.7))+')';ctx.lineWidth=1.4+k()*2.2;ctx.beginPath();ctx.moveTo(Math.cos(a)*d,Math.sin(a)*d);ctx.lineTo(Math.cos(a)*(d+len),Math.sin(a)*(d+len));ctx.stroke();}ctx.restore();
 // Hand-authored kinetic typography, only early in each scene and a final logo lockup.
 if(i<4){
  // Graphic diagonal color flares reinforce the rhythmic cuts without full-screen flashing.
  if((i===0&&u<.23)||(i===1&&u>.21&&u<.44)||(i===3&&u>.20&&u<.46)){const a=.20*Math.sin(clamp(u)*PI);ctx.save();ctx.globalAlpha=a;ctx.fillStyle=i===1?'#7df0af':'#f5c365';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W*.15,0);ctx.lineTo(0,H*.61);ctx.fill();ctx.fillStyle='#ed70af';ctx.beginPath();ctx.moveTo(W,H);ctx.lineTo(W*.86,H);ctx.lineTo(W,H*.45);ctx.fill();ctx.restore();}
  const on=clamp(u*9)*clamp((.45-u)*8),skew=(1-smooth(clamp(u*6)))*-28;
  ctx.save();ctx.translate(52+skew,106);ctx.globalAlpha=on;ctx.font='italic 900 78px Arial,sans-serif';ctx.fillStyle='#fff3cf';ctx.shadowColor='#08152f';ctx.shadowBlur=12;ctx.fillText(words[i][0],0,0);ctx.font='900 27px Arial,sans-serif';ctx.fillStyle='#c5ffdf';ctx.fillText(words[i][1],8,38);ctx.restore();
 }else{let on=smooth(clamp((u-.34)*3.3));ctx.save();ctx.globalAlpha=on;let grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,'rgba(5,12,37,.03)');grad.addColorStop(1,'rgba(5,12,37,.67)');ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);ctx.textAlign='center';ctx.shadowColor='#09142a';ctx.shadowBlur=26;ctx.fillStyle='#ffefcf';ctx.font='italic 900 94px Arial,sans-serif';ctx.fillText('HIDDEN WORLDS',W/2,H*.85);ctx.font='bold 24px Arial,sans-serif';ctx.fillStyle='#d7ffe8';ctx.fillText('THE WORLD IS WIDER THAN YOU THINK.',W/2,H*.91);ctx.restore();}
 // Traveling colour wipe at scene boundaries (not a bright full-screen flash).

 ctx.fillStyle='#f6dfad';ctx.font='bold 15px Arial,sans-serif';ctx.fillText('HIDDEN WORLDS  /  ORIGINAL ANIMATION',32,H-27);
}
const composer=new EffectComposer(r);
const renderPass=new RenderPass(scenes[0].s,scenes[0].c);composer.addPass(renderPass);
const bloom=new UnrealBloomPass(new T.Vector2(W,H),.24,.24,1.45);composer.addPass(bloom);composer.addPass(new OutputPass());
// Character animation: VRoid Studio sample meshes (pixiv), used under the
// official commercial-use conditions. Rig movement, expressions, environment,
// choreography, edit and score are original. No VRM file is shipped on the site.
const loader=new GLTFLoader();loader.register(p=>new VRMLoaderPlugin(p));
const modelNames=['AvatarSample_A.vrm','AvatarSample_B.vrm','AvatarSample_C.vrm'];
const people=await Promise.all(modelNames.map(async name=>{
 const data=await loader.loadAsync(name);const person=data.userData.vrm;
 VRMUtils.rotateVRM0(person);VRMUtils.removeUnnecessaryVertices(person.scene);VRMUtils.combineSkeletons(person.scene);
 person.scene.traverse(o=>{o.frustumCulled=false;if(o.isMesh){for(const m of (Array.isArray(o.material)?o.material:[o.material])){if(m?.color)m.color.multiplyScalar(.99);}}});
 const size=new T.Box3().setFromObject(person.scene).getSize(new T.Vector3());person.userData={height:size.y};return person;
}));
const transmitter=new T.Group();rounded(transmitter,material(0x1b2436,.34),0,0,0,.40,.23,.12);rounded(transmitter,mat.gold,0,.105,.04,.32,.038,.027);for(let x of [-.105,.105]){ball(transmitter,mat.red,x,.01,.065,.041,.041,.035);box(transmitter,mat.cream,x,-.04,.075,.075,.02,.012);}const globes=new T.Group();let shell=ball(globes,new T.MeshPhysicalMaterial({color:0xafffe2,transparent:true,opacity:.28,roughness:.10,metalness:.2,side:T.DoubleSide}),0,0,0,.31);let base=cone(globes,mat.green,0,-.17,0,.22,.23,.14,12);for(let j=0;j<7;j++){let ang=j*PI*2/7;let x=.14*Math.cos(ang),z=.14*Math.sin(ang);cone(globes,j%2?mat.green:mat.teal,x,-.062,z,0,.065,.16,7);}torus(globes,white,0,-.274,0,.21,.018).rotation.x=PI/2;
const actorStage=new T.Scene();actorStage.add(new T.AmbientLight(0xffffff,1.25));actorStage.add(new T.HemisphereLight(0xfff3dd,0xc7c7ee,1.55));const actorKey=new T.DirectionalLight(0xfff4ed,2.4),actorRim=new T.DirectionalLight(0xafffff,1.25);actorStage.add(actorKey,actorRim,actorKey.target,actorRim.target);
const attach=(person,scene)=>{if(person.scene.parent!==scene)scene.add(person.scene);person.scene.visible=true};
const place=(person,cam,x,y,z,scale,yaw,roll=0)=>{
 cam.updateMatrixWorld();person.scene.position.copy(cam.localToWorld(v(x,y,z)));person.scene.quaternion.copy(cam.quaternion);person.scene.rotateY(yaw+PI);person.scene.rotateZ(roll);person.scene.scale.setScalar(scale);};
function gesture(person,kind,t,u,phase=0){
 const h=person.humanoid;const set=(k,x=0,y=0,z=0)=>{const q=h.getNormalizedBoneNode(k);if(q)q.rotation.set(x,y,z)};
 const f=t*PI*2*2.25+phase,beat=Math.sin(f),other=Math.cos(f),wave=Math.sin(t*4+phase);
 for(const key of ['hips','spine','chest','upperChest','neck','head','leftShoulder','rightShoulder','leftUpperArm','rightUpperArm','leftLowerArm','rightLowerArm','leftHand','rightHand','leftUpperLeg','rightUpperLeg','leftLowerLeg','rightLowerLeg','leftFoot','rightFoot'])set(key);
 // Arms down from T pose; asymmetric poses and actual rig movement.
 if(kind==='run'){
  set('hips',.04,.09*other,0);set('spine',.17,-.12*other,.05*beat);set('chest',.08,.10*other,0);set('head',-.10,-.12,.04);
  set('leftUpperArm',.68*beat,0,1.18);set('rightUpperArm',-.68*beat,0,-1.18);
  set('leftLowerArm',-1.04,.10,.13);set('rightLowerArm',-1.04,-.10,-.13);
  set('leftUpperLeg',-.70*beat-.10,0,.08);set('rightUpperLeg',.7*beat-.10,0,-.08);
  set('leftLowerLeg',Math.max(0,-beat)*1.25+.13);set('rightLowerLeg',Math.max(0,beat)*1.25+.13);
  set('leftFoot',-.16*other);set('rightFoot',.16*other);
 }else if(kind==='reach'){
  set('hips',0,.08,.03);set('spine',-.05,.08,-.05);set('head',-.08,-.18+.15*wave,-.05);
  set('leftUpperArm',-.16,-.30,.75);set('leftLowerArm',-.94,.25,.08);set('leftHand',.07,.20,.14);
  set('rightUpperArm',-.48,.13,-.82);set('rightLowerArm',-.59,-.18,-.05);set('rightHand',-.14,-.20,-.08);
  set('leftUpperLeg',-.12,0,.08);set('rightUpperLeg',.15,0,-.08);set('leftLowerLeg',.18);set('rightLowerLeg',.13);
 }else if(kind==='controller'){
  set('spine',.12,.08*wave,.05);set('head',-.07,.18*wave,-.04);
  set('leftUpperArm',-.44,0,1.15);set('rightUpperArm',-.44,0,-1.15);
  set('leftLowerArm',-.91,.28,.05);set('rightLowerArm',-.91,-.28,-.05);
  set('leftUpperLeg',-.06,0,.11);set('rightUpperLeg',.10,0,-.11);
 }else if(kind==='dance'){
  set('hips',-.04,.15*wave,.11*wave);set('spine',.07,-.20*wave,-.06*wave);set('head',-.10,.25*wave,.10*wave);
  set('leftUpperArm',-.45-.40*wave,.1,.70+.37*wave);set('rightUpperArm',-.38+.25*wave,0,-.75+.40*wave);
  set('leftLowerArm',-1.1+.33*wave,0,-.12);set('rightLowerArm',-.67-.28*wave,0,.14);
  set('leftUpperLeg',-.42-.2*wave,0,.15);set('rightUpperLeg',.20+.24*wave,0,-.14);set('leftLowerLeg',.58+.4*wave);set('rightLowerLeg',.23);
 }else{
  const hit=smooth(clamp(u*3.5));set('hips',.02,.12*wave,.025*wave);set('head',-.03,.07*wave,.04*wave);
  set('leftUpperArm',-.48,0,lerp(1.1,-.82,hit));set('leftLowerArm',-.65,0,.12);
  set('rightUpperArm',-.4,0,-1.27);set('rightLowerArm',-.85,0,.10);
  set('leftUpperLeg',-.06,0,.08);set('rightUpperLeg',.1,0,-.1);
 }
 const m=person.expressionManager;m?.setValue('happy',kind==='run'?.27:kind==='controller'?.16:.27);m?.setValue('aa',kind==='dance'?.06:0);m?.setValue('blink',Math.max(0,1-Math.abs(((t+.4*phase+2.1)%4.4)-4.1)/.075));
 person.springBoneManager?.reset(); person.update(1/24);
}
function perform(i,u,t,world){
 const cam=world.c,scene=actorStage, [a,b,c]=people;cam.updateMatrixWorld();actorKey.position.copy(cam.localToWorld(v(2.5,2.5,1.3)));actorKey.target.position.copy(cam.localToWorld(v(0,0,-3)));actorRim.position.copy(cam.localToWorld(v(-3,2,-5)));actorRim.target.position.copy(cam.localToWorld(v(0,0,-3)));const q=smooth(clamp(u));const wob=Math.sin(t*PI*2*2.25)*.045;
 for(const p of people)p.scene.visible=false;transmitter.visible=false;globes.visible=false;
 function act(person,kind,x,y,z,sc,yaw,phase=0,roll=0){attach(person,scene);place(person,cam,x,y,z,sc,yaw,roll);gesture(person,kind,t,u,phase)}
 if(i===0){
  if(u<.23){let f=smooth(u/.23);act(b,'hero',.37,-1.29,-1.12-.23*f,1.1,-.31+.26*f,1,.05);return;}
  // Two adventurers rush into the crystal canyon; the camera begins close
  // and reveals their running silhouettes on the first downbeat.
  act(c,'run',lerp(-.86,-1.25,q),lerp(-1.62,-1.47,q)+Math.abs(wob),lerp(-2.22,-3.15,q),1.12,.26,0,-.06);
  act(b,'run',lerp(.93,1.26,q),lerp(-1.72,-1.45,q)+Math.abs(wob),lerp(-2.42,-3.18,q),1.12,-.24,PI,.07);
 }else if(i===1){
  if(u>.21&&u<.44){act(a,'reach',-.60,-1.40,-1.54,1.08,-.26,1);scene.add(globes);globes.visible=true;globes.position.copy(cam.localToWorld(v(-.12,-.34,-1.45)));globes.rotation.y=t;return;}
  act(a,'reach',lerp(-.84,-1.12,q),lerp(-1.55,-1.5,q),lerp(-2.1,-2.7,q),1.14,-.38,1);
  scene.add(globes);globes.visible=true;globes.position.copy(cam.localToWorld(v(-.66,-.47,-2.05)));globes.rotation.y=t;
  if(u>.42)act(b,'reach',lerp(2.7,1.18,smooth(clamp((u-.42)*2))),-1.45,-2.88,1.13,.30,2);
 }else if(i===2){
  // Keep the moving car visible, cut to the cool driver beside it.
  act(c,'controller',lerp(-2.3,-1.20,smooth(clamp(u*2))),-1.52,-2.68,1.12,.42,2);scene.add(transmitter);transmitter.visible=true;transmitter.position.copy(cam.localToWorld(v(lerp(-2.12,-1.02,smooth(clamp(u*2))),-.50,-2.37)));transmitter.quaternion.copy(cam.quaternion);transmitter.rotateX(-.22);
 }else if(i===3){
  if(u>.20&&u<.46){act(b,'dance',.52,-1.43,-1.45,1.08,-.28,1,.05);return;}
  act(b,'dance',lerp(.96,1.20,q),-1.54+.12*Math.sin(t*5),-2.68,1.13,-.32,1,.045);
  act(a,'dance',lerp(-.97,-1.20,q),-1.54+.09*Math.cos(t*5),-2.82,1.13,.26,3,-.04);
 }else{
  let rise=smooth(clamp(u*2));act(c,'hero',lerp(-2.3,-1.32,rise),-1.70,-2.82,1.14,.2,0);
  act(a,'hero',0,-1.63,-2.66,1.14,0,1);
  act(b,'hero',lerp(2.3,1.32,rise),-1.67,-2.82,1.14,-.22,2);
 }
}
const snap=document.createElement('canvas');snap.width=W;snap.height=H;const sc=snap.getContext('2d');
function renderWorld(i,u,t){const a=scenes[i];a.animate(clamp(u),t);renderPass.scene=a.s;renderPass.camera=a.c;composer.render();perform(i,clamp(u),t,a);r.autoClear=false;r.clearDepth();r.render(actorStage,a.c);r.autoClear=true;}
window.frame=(t)=>{
 let i=Math.min(4,Math.floor((t+1e-7)/SEG));let u=(t-i*SEG)/SEG;
 if(i>0 && u<.14){
  // A single portal grows from the previous environment and reveals the next.
  // Both actual 3D worlds keep moving; no dissolve between still pictures.
  const q=smooth(clamp(u/.14));renderWorld(i,u,t);sc.clearRect(0,0,W,H);sc.drawImage(r.domElement,0,0);
  renderWorld(i-1,1,t-.018);ctx.clearRect(0,0,W,H);
  const cx=W*.54,cy=H*.48,rad=lerp(0,1010,q);
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,rad,0,PI*2);ctx.clip();ctx.drawImage(snap,0,0);ctx.restore();
  if(rad>1){ctx.save();ctx.shadowColor='#6efce0';ctx.shadowBlur=22;ctx.lineWidth=8;ctx.strokeStyle='#a6ffd5';ctx.beginPath();ctx.arc(cx,cy,rad,0,PI*2);ctx.stroke();ctx.shadowBlur=7;ctx.lineWidth=3;ctx.strokeStyle='#fff0ba';ctx.beginPath();ctx.arc(cx,cy,Math.max(0,rad-8),0,PI*2);ctx.stroke();ctx.restore();}
  fx(i,u,t,false);
 }else{renderWorld(i,u,t);fx(i,u,t);}
};
window.frame(.2);window.ready=1;
