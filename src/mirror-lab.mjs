export function mirrorLab(l){
 const t=(j,e)=>l==='ja'?j:e;
 return `<section id="mirror-lab" class="section mirror-lab" aria-labelledby="mirror-title" data-mirror-lab>
 <header><span class="eyebrow">THE MIRROR / 01</span><h2 id="mirror-title">${t('小さなガラスを、無限の模様に。','Turn a handful of glass into endless patterns.')}</h2><p>${t('下の模様は、色ガラスの実写を鏡に見立てて反射させています。筒を回すつもりでつまみを動かすと、花のような模様がその場で生まれます。鏡の角度も変えてみてください。','The pattern is built from a real photograph of colorful glass, reflected as if between mirrors. Turn the dial as if rotating a scope and new flower-like patterns emerge. Then try a different mirror angle.')}</p></header>
 <div class="mirror-stage">
  <img src="/assets/kaleido-glass-v1.webp" data-mirror-source width="1500" height="1500" decoding="async" loading="lazy" alt="${t('色とりどりのヴェネチアンガラス片','Colorful pieces of millefiori glass')}">
  <canvas width="900" height="900" data-mirror-canvas hidden role="img" aria-label="${t('二枚の鏡の反射を模した、動かせる色ガラスの万華鏡','Interactive kaleidoscope modeled on reflections between two mirrors')}"></canvas>
 </div>
 <div class="mirror-controls" hidden>
  <label>${t('筒を回す','Turn the scope')} <output data-mirror-reading>0°</output><input type="range" min="0" max="360" value="25" aria-label="${t('筒の回転角度','Scope rotation angle')}" data-mirror-rotation></label>
  <fieldset><legend>${t('二枚の鏡がつくる角度','Angle between two mirrors')}</legend>
  ${[60,45,30].map(a=>`<button type="button" data-mirror-angle="${a}" aria-pressed="${a===45}">${a}° <small>×${360/a}</small></button>`).join('')}</fieldset>
  <p data-mirror-pattern aria-live="polite"></p>
 </div>
 <p class="mirror-method">${t('二枚の鏡の間の反射を平面で再現した模型です。色ガラスはミルフィオリの実写で、実際の万華鏡の内部を撮影したものではありません。下には本物の万華鏡の映像もあります。','A planar model of reflections between two mirrors. The source is a real photograph of millefiori glass, not footage inside an actual scope. An actual kaleidoscope film is below.')}</p>
 <p class="mirror-credit"><a href="https://commons.wikimedia.org/wiki/File:Murrine_millefiori.jpg">Albarubescens · Murrine millefiori</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · ${t('切り抜き・反射合成。合成画像も同ライセンス。','Cropped and reflected; the composite uses the same license.')}</p>
 <noscript><p>${t('操作にはJavaScriptが必要です。写真と実写映像は下でも見られます。','The interactive scope requires JavaScript. The photographs and actual footage are also below.')}</p></noscript>
 </section><script type="module" src="/assets/mirror-lab-v1.mjs"></script>`;
}
