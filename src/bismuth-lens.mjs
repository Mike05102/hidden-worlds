export function bismuthLens(lang,has){
 const ja=lang==='ja',t=(a,b)=>ja?a:b, src='/assets/'+(has('lens')?'bismuth-crystals-lens':'bismuth-crystals-large')+'.webp';
 const more=[
  ['geodes','形と色の違う三つのビスマス結晶','Three stepped bismuth crystals with different colours and shapes'],
  ['shelf-extra','飾り棚に置いた虹色のビスマス結晶','An iridescent bismuth crystal in a collector’s cabinet']
 ].filter(x=>has(x[0])).map(([f,j,e])=>`<a href="/assets/bismuth-crystals-${f}.webp"><img src="/assets/bismuth-crystals-${f}.webp" alt="${t(j,e)}" loading="lazy" decoding="async" width="1200" height="800"></a>`).join('');
 return `<section class="section mineral-inspector" id="try-it" data-bismuth><header><span class="eyebrow">THE CRYSTAL CABINET</span><h2>${t('虹色の階段。その奥をのぞく。','Look inside the rainbow stairs.')}</h2><p>${t('虹色を眺めたら、ルーペを四角い縁へ。稜線を一段ずつたどると、中心へ続く小さな階段が見つかります。','Start with the colour, then move the loupe onto a square edge. Follow the rims inward and a small stairwell comes into focus.')}</p></header>
 <div class="mineral-lens" data-bis-field>
 <img class="mineral-original" src="${src}" width="1200" height="800" alt="${t('四角い段が幾重にも重なる虹色のビスマス結晶','An iridescent bismuth specimen with nested square terraces')}" loading="lazy" decoding="async" draggable="false">
 <div class="mineral-zoom" data-bis-zoomview aria-hidden="true" hidden><img src="${src}" width="1200" height="800" alt="" draggable="false" loading="lazy"></div>
 <button class="mineral-handle" data-bis-handle type="button" aria-label="${t('ルーペを移動：矢印キー・Home','Move loupe: arrow keys and Home')}" aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight Home" hidden>+</button></div>
 <div class="mineral-controls" data-bis-controls hidden><p>${t('写真をタップ、または円を指で動かす。','Tap the photo or drag the circle.')}</p><label>${t('倍率','Magnification')} <input type="range" min="1.4" max="3" step=".1" value="2.0" data-bis-zoom> <output data-bis-level>2.0×</output></label></div>
 <div class="mineral-form"><div><h3>${t('色を消すと、何が残る？','What remains without the colour?')}</h3><p>${t('傾けて、四隅の稜線と段を見比べます。色の奥に隠れた、外側が先に伸びた形を読むための模型です。','Tilt a model of a hopper crystal to compare its corners and steps. The outer edges grow ahead of the inner faces.')}</p></div><canvas data-bis-model width="760" height="410" aria-label="${t('段の形を回して見比べる観察模型','A rotatable model of the crystal terraces')}" hidden></canvas><div class="mineral-form-controls" data-bis-model-controls hidden><label>${t('回す','Rotate')}<input data-bis-angle type="range" min="-180" max="180" value="24"></label><label>${t('見下ろす角度','Look down')}<input data-bis-tilt type="range" min="12" max="72" value="45"></label></div></div>
 ${more?`<div class="mineral-plates">${more}</div>`:''}</section>`;
}
