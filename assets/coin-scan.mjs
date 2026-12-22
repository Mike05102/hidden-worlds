import * as THREE from './vendor/three-r170.min.mjs';
import {GLTFLoader} from './vendor/GLTFLoader.mjs';
import {DRACOLoader} from './vendor/DRACOLoader.mjs';
export async function mountCoinScan(root){
 const $=s=>root.querySelector(s),stage=$('.coin-stage3d'),load=$('[data-scan-load]'),controls=$('[data-scan-controls]'),range=$('[data-scan-zoom]'),status=$('[data-scan-status]'),ja=document.documentElement.lang==='ja',t=(a,b)=>ja?a:b,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NeutralToneMapping;
 const scene=new THREE.Scene();scene.background=new THREE.Color('#182232');scene.add(new THREE.HemisphereLight('#fff6de','#66768e',2.0));
 const key=new THREE.DirectionalLight('#ffffff',1.9);scene.add(key);const sun=new THREE.DirectionalLight('#fff1db',1.8);sun.position.set(-3,5,7);scene.add(sun);const fill=new THREE.DirectionalLight('#dbeaff',1.8);fill.position.set(4,2,-5);scene.add(fill);
 const draco=new DRACOLoader().setDecoderPath('/assets/vendor/draco/').setWorkerLimit(1);
 let object;try{object=(await new GLTFLoader().setDRACOLoader(draco).loadAsync('/assets/coin-atlas/roman-bronze.glb')).scene}catch(e){renderer.dispose();draco.dispose();throw e}
 draco.dispose();const box=new THREE.Box3().setFromObject(object),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());
 const group=new THREE.Group();object.position.sub(center);group.add(object);group.scale.setScalar(2.6/Math.max(size.x,size.y,size.z));scene.add(group);
 const camera=new THREE.PerspectiveCamera(36,1,.01,50),canvas=renderer.domElement;canvas.tabIndex=0;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',t('美術館の実物コイン3Dスキャン。指で回転、矢印キーでも操作できます。','Museum coin 3D scan. Rotate with your finger or arrow keys.'));
 let az=0,el=0,zoom=1,pointer=null;
 function draw(){const w=stage.clientWidth||400;renderer.setSize(w,w,false);camera.aspect=1;camera.updateProjectionMatrix();const r=5.35/zoom;camera.position.set(r*Math.sin(az)*Math.cos(el),r*Math.sin(el),r*Math.cos(az)*Math.cos(el));camera.lookAt(0,0,0);key.position.copy(camera.position);key.position.y+=1.8;renderer.render(scene,camera);canvas.dataset.azimuth=(az*180/Math.PI).toFixed(2);canvas.dataset.elevation=(el*180/Math.PI).toFixed(2);canvas.dataset.zoom=zoom.toFixed(2)}
 function view(a){az=a;el=0;zoom=1;range.value=1;draw()}
 root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>view(b.dataset.view==='front'?0:b.dataset.view==='back'?Math.PI:Math.PI/2));
 range.oninput=()=>{zoom=+range.value;draw()};
 canvas.onpointerdown=e=>{if(!e.isPrimary)return;pointer=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(!pointer||!canvas.hasPointerCapture(e.pointerId))return;az+=(e.clientX-pointer[0])*.013;el=clamp(el+(e.clientY-pointer[1])*.012,-1.25,1.25);pointer=[e.clientX,e.clientY];draw()};
 canvas.onpointerup=canvas.onpointercancel=()=>pointer=null;
 canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;e.preventDefault();if(e.key==='Home')return view(0);az+=(e.key==='ArrowRight'?.17:e.key==='ArrowLeft'?-.17:0);el=clamp(el+(e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0),-1.25,1.25);draw()};
 stage.querySelector('img').hidden=true;stage.append(canvas);controls.hidden=false;load.hidden=true;stage.dataset.loaded='true';status.textContent=t('指で回転。縁の厚みも見てみよう。','Rotate with your finger. Inspect the actual edge.');draw();new ResizeObserver(draw).observe(stage);
}
