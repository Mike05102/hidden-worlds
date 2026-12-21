import assert from 'node:assert/strict';
import {observation} from '../src/observation-lab.mjs';

const gradient={addColorStop(){}}, roots=[];
let queue;
function fixture(slug){
 const handlers={}, calls=[];
 const node=()=>({hidden:true,value:'48',dataset:{},style:{setProperty(k,v){calls.push([k,v]);}},addEventListener(e,f){(this.events??={})[e]=f;},getBoundingClientRect:()=>({left:0,top:0,width:864,height:500}),setPointerCapture(){}});
 const ctx=new Proxy({},{get(_,p){if(p==='createLinearGradient'||p==='createRadialGradient')return ()=>gradient;return (...a)=>{assert.ok(a.every(v=>typeof v!=='number'||Number.isFinite(v)),slug+': invalid '+p);calls.push([p,...a]);};},set(o,p,v){calls.push([p,typeof v==='object'?'gradient':v]);return true;}});
 const canvas=Object.assign(node(),{getContext:()=>ctx});
 const a=node(), b=node(), button=node(), panel=node(), img=Object.assign(node(),{naturalWidth:100});
 Object.assign(handlers,{'canvas':canvas,'.obs-controls':panel,'[data-obs-a]':a,'[data-obs-b]':b,'img':img,'button':button});
 const root={dataset:{obs:slug},querySelector:s=>handlers[s]};
 return {root,calls,canvas,a,b,button,panel};
}
for(const slug of Object.keys(observation))roots.push(fixture(slug));
globalThis.requestAnimationFrame=f=>(queue=f);
globalThis.document={querySelectorAll:()=>roots.map(x=>x.root)};
await import('../assets/observation-lab.mjs');
for(const {root,calls,canvas,a,b,button,panel} of roots){
 const slug=root.dataset.obs;
 assert.equal(canvas.hidden,false);assert.equal(panel.hidden,false);assert.ok(calls.length>20,slug);
 const raster=JSON.stringify(calls);
 calls.length=0;a.value='87';b.value='88';b.events.input();queue();
 assert.notEqual(JSON.stringify(calls),raster,slug+' sliders must materially move the drawing');
 calls.length=0;
 canvas.events.pointerdown({isPrimary:true,button:0,pointerId:1,clientX:430,clientY:240});
 canvas.events.pointermove({pointerId:1,clientX:450,clientY:248});
 canvas.events.pointerup({pointerId:1,clientX:450,clientY:248});
 queue();assert.ok(calls.length,slug+' pointer did not redraw');
 calls.length=0;button.events.click();queue();assert.ok(calls.length,slug+' reset did not redraw');
}
console.log('PASS: ten observation workbenches render and respond to slider, pointer and reset.');
