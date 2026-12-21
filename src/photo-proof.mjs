import {observations} from './proof-observations.mjs';
export {observations};
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const C=(l,a,b)=>l==='ja'?a:b;
const J=(l,a)=>E(a[l==='ja'?0:1]);
const list=(l,o)=>o.tests.map(x=>'<div><dt>'+J(l,x.name)+'</dt><dd>'+J(l,x.evidence)+'</dd></div>').join('');
export function photoProof(l,slug,photos){
 const o=observations[slug];if(!o||photos.length<2)return '';
 return `<section class="section photo-proof" id="try-it" data-photo-proof="${slug}" aria-labelledby="photo-proof-title"><header><span class="eyebrow">THE LOOKING TABLE</span><h2 id="photo-proof-title">${J(l,o.title)}</h2><p>${C(l,'写真で形や質感の違いを見て、手に取ったら何を比べるか考えてみましょう。','Look at differences in shape and texture, then decide what you would compare in your own example.')}</p></header>
 <div class="photo-proof-plates">${photos.slice(0,2).map((p,i)=>`<figure><div class="photo-proof-image" data-pp-image><img src="/assets/${p.file}.webp" alt="${E(p.alt)}" width="960" height="640" loading="lazy" decoding="async" draggable="false"><span class="pp-cross" aria-hidden="true" hidden></span></div><div class="photo-proof-tag"><span aria-hidden="true">0${i+1}</span><a href="/assets/${p.file}.webp">${E(p.label)} ↗</a></div></figure>`).join('')}</div>
 <div class="photo-proof-controls" data-pp-controls hidden><p>${C(l,'写真をタップ、または指で動かして、二枚の拡大位置をそろえます。','Tap or drag on a photo to move both inspection points together.')}</p><label>${C(l,'拡大','Zoom')}<input type="range" min="100" max="230" step="10" value="100" data-pp-z></label><details><summary>${C(l,'位置をスライダーで調整','Position sliders')}</summary><label>${C(l,'横','Horizontal')}<input type="range" min="0" max="100" value="50" data-pp-x></label><label>${C(l,'縦','Vertical')}<input type="range" min="0" max="100" value="50" data-pp-y></label></details></div>
 <div class="photo-proof-checks"><h3>${C(l,'自分で見比べるなら','What to check on your own example')}</h3><dl>${list(l,o)}</dl><p>${J(l,o.result)}</p></div></section>`;
}
export function compareNotes(l,slug){
 const o=observations[slug];if(!o)return '';
 return `<details class="photo-proof-guide"><summary>${C(l,'体験で、ここを見比べる','What to compare in the experience')}</summary><dl>${list(l,o)}</dl><p>${J(l,o.result)}</p></details>`;
}
