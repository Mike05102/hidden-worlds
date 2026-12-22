const r=document.querySelector('#negative-lab');
if(r){
const q=s=>r.querySelector(s),cv=q('canvas'),c=cv.getContext('2d',{willReadFrequently:true}),[mask,light]=r.querySelectorAll('input'),[mOut,lOut]=r.querySelectorAll('output'),ref=q('[data-neg-ref]'),label=q('[data-neg-label]'),compare=q('[data-neg-compare]');
async function pixels(im){im.loading='eager';await im.decode();c.drawImage(im,0,0,cv.width,cv.height);return c.getImageData(0,0,cv.width,cv.height).data;}
async function init(){
if(!c)return;
const image=new Image();image.src='/assets/negative-lab-corrected.webp';
const raw=await pixels(q('[data-neg-raw]')),clean=await pixels(image),out=c.createImageData(cv.width,cv.height);let showing=false,frame=0;
function mode(b){showing=b;compare.setAttribute('aria-pressed',b);ref.hidden=!b;cv.hidden=b;label.textContent=b?label.dataset.ref:label.dataset.edit;}
function draw(){frame=0;const m=+mask.value/100,e=+light.value/10,g=Math.pow(2,e/2.2);for(let i=0;i<raw.length;i+=4){for(let k=0;k<3;k++){const j=i+k;out.data[j]=(255-raw[j]*(1-m)-clean[j]*m)*g;}out.data[i+3]=255;}c.putImageData(out,0,0);mOut.textContent=mask.value+'%';lOut.textContent=e.toFixed(1);}
function edit(){mode(false);if(!frame)frame=requestAnimationFrame(draw);}
[mask,light].forEach(el=>el.addEventListener('input',edit));q('[data-neg-basic]').onclick=()=>{mask.value=0;light.value=0;edit();};compare.onclick=()=>mode(!showing);draw();mode(false);q('.negative-controls').hidden=false;
}
if('IntersectionObserver' in window){const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){observer.disconnect();init().catch(()=>{});}});observer.observe(r);}else init().catch(()=>{});
}
