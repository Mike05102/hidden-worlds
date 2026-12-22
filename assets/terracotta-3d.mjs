// Locally served museum scan: CMA 1926.522, CC0. No inferred geometry.
import * as THREE from './vendor/three-r170.min.mjs';
import {GLTFLoader} from './vendor/GLTFLoader.mjs';
import {DRACOLoader} from './vendor/DRACOLoader.mjs';
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
export async function mountMuseum(section){ 
 const ja=document.documentElement.lang.startsWith('ja'),t=(j,e)=>ja?j:e;
 const bench=section.querySelector('.sf-bench'),slot=bench.querySelector('.sf-model'),poster=slot.querySelector('img'),launch=slot.querySelector('button'),controls=bench.querySelector('.sf-knobs'),out=bench.querySelector('output');
 const say=(s)=>out.textContent=s;
 let busy=false;
 launch.addEventListener('click',async()=>{
  if(busy)return;busy=true;launch.disabled=true;launch.textContent=t('読み込み中…','Loading…');say(t('美術館の3Dデータを読み込んでいます。','Loading the museum’s 3D model.'));
  let renderer,draco;
  try{
   renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
   renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=1;
   const scene=new THREE.Scene();scene.background=new THREE.Color('#ebe3d3');
   const camera=new THREE.PerspectiveCamera(35,1,0.01,100);
   scene.add(new THREE.HemisphereLight('#fff4da','#8d8177',2.2));
   const sun=new THREE.DirectionalLight('#fff5e1',2.1);sun.position.set(3,4,5);scene.add(sun);
   const fill=new THREE.DirectionalLight('#f0f7ff',1);fill.position.set(-2,1,-4);scene.add(fill);
   draco=new DRACOLoader().setDecoderPath('/assets/vendor/draco/').setWorkerLimit(1);
   const gltf=await new GLTFLoader().setDRACOLoader(draco).loadAsync('/assets/terracotta-cma-1926-522.glb'); 
   const object=gltf.scene,box=new THREE.Box3().setFromObject(object),center=box.getCenter(new THREE.Vector3()),height=box.getSize(new THREE.Vector3()).y;
   if(!Number.isFinite(height)||height<=0)throw Error('Invalid scan bounds');
   const turntable=new THREE.Group();object.position.sub(center);turntable.add(object);turntable.scale.setScalar(2.7/height);scene.add(turntable);
   const canvas=renderer.domElement;canvas.className='sf-scan-canvas';canvas.tabIndex=0;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',t('美術館の女性像3Dスキャン。ドラッグまたは矢印キーで観察。','Museum 3D scan. Drag or use arrow keys to inspect.'));
   let az=0,el=.055,zoom=1,targetY=0;
   const draw=()=>{const w=slot.clientWidth||720,h=Math.round(w*.83);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();const r=5.65/zoom;camera.position.set(r*Math.sin(az)*Math.cos(el),targetY+r*Math.sin(el),r*Math.cos(az)*Math.cos(el));camera.lookAt(0,targetY,0);renderer.render(scene,camera);canvas.dataset.azimuth=(az*180/Math.PI).toFixed(2);canvas.dataset.elevation=(el*180/Math.PI).toFixed(2);canvas.dataset.zoom=zoom.toFixed(2)};
   const label=(name,act)=>{const el=document.createElement('button');el.type='button';el.textContent=name;el.onclick=act;controls.append(el);return el};
   const sayReady=()=>say(t('回転して背中のひだも観察できます。拡大して、色が残るところを探そう。','Rotate to inspect the back folds. Zoom in to find traces of surviving colour.'));
   const setView=(a,h=0,z=1,ty=0)=>{az=a;el=h;zoom=z;targetY=ty;range.value=z;draw();sayReady()};
   label(t('正面','Front'),()=>setView(0,.055));
   label(t('横','Side'),()=>setView(Math.PI/2,.055));
   label(t('背面','Back'),()=>setView(Math.PI,.055));
   label(t('背面の孔を探す','Inspect the back opening'),()=>{setView(Math.PI,.055,2.5,.3);say(t('背面の開口部が見える。正面写真だけでは分からない形です。','An opening in the rear becomes visible; the front view does not show this form.'))});
   label(t('髪と顔に近づく','Examine hair and face'),()=>setView(0,.055,3.2,.95));
   const lab=document.createElement('label'),range=document.createElement('input');lab.textContent=t('拡大','Zoom');Object.assign(range,{type:'range',min:1,max:3.2,step:.1,value:1});range.oninput=()=>{zoom=+range.value;draw()};lab.append(range);controls.append(lab);
   let pointer=null;
   canvas.onpointerdown=e=>{if(!e.isPrimary)return;pointer=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
   canvas.onpointermove=e=>{if(!pointer||!canvas.hasPointerCapture(e.pointerId))return;az+=(e.clientX-pointer[0])*.011;el=clamp(el+(e.clientY-pointer[1])*.008,-1.05,1.05);pointer=[e.clientX,e.clientY];draw()};
   canvas.onpointerup=canvas.onpointercancel=()=>{pointer=null};
   canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;e.preventDefault();if(e.key==='Home')return setView(0,.055);if(e.key==='ArrowLeft')az-=.15;if(e.key==='ArrowRight')az+=.15;if(e.key==='ArrowUp')el=clamp(el+.1,-1.05,1.05);if(e.key==='ArrowDown')el=clamp(el-.1,-1.05,1.05);draw()};
   poster.hidden=true;launch.hidden=true;slot.append(canvas);slot.dataset.loaded='true';draw();sayReady();
   const observer=new ResizeObserver(draw);observer.observe(slot);
  }catch(err){
   renderer?.dispose();draco?.dispose();busy=false;launch.disabled=false;launch.textContent=t('もう一度開く','Try again');
   say(t('この端末で3Dを表示できません。写真と美術館公式ページでご覧ください。','3D is unavailable on this device. The photograph and museum collection page remain available.'));
   console.warn('Terracotta museum 3D unavailable',err);
  }
 });
 bench.hidden=false;
}
