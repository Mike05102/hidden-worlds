import {readFileSync} from 'node:fs';
const plates=JSON.parse(readFileSync(new URL('./mushroom-camera-data.json',import.meta.url),'utf8'));
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export function mushroomCamera(l){
 const t=(ja,en)=>l==='ja'?ja:en;
 const j=v=>v[l==='ja'?0:1];
 const safeData=e(JSON.stringify(plates));
 return `<section id="nature-studio" class="section mushroom-camera" data-mushroom-camera data-plates="${safeData}" lang="${l}">
  <link rel="stylesheet" href="/assets/mushroom-camera.css">
  <script type="module" src="/assets/mushroom-camera.mjs"></script>
  <header class="mc-hero">
   <span class="eyebrow">THE FOREST UNDER YOUR FEET</span>
   <h2>${t('森の足元が、黄金の建築になる。','The forest floor becomes golden architecture.')}</h2>
   <p>${t('気づかなかった線、光、苔の小道。4つの作品をのぞき込み、指で構図を決めて自分の小さな写真展を作ろう。','Find hidden lines, light and mossy pathways. Explore four photographs, compose your own frames by touch and build a tiny exhibition.')}</p>
  </header>
  <div class="mc-lab">
   <div class="mc-scenes" role="group" aria-label="${t('観察する写真','Photograph to explore')}">
    ${plates.map((p,i)=>`<button type="button" data-mc-scene="${i}" aria-pressed="${i===0}"><img src="/assets/${e(p.file)}" srcset="/assets/${e(p.file.replace('.webp','-thumb.webp'))} 440w, /assets/${e(p.file)} ${p.width}w" sizes="(max-width: 620px) 42vw, (max-width: 1100px) 21vw, 220px" alt="${e(j(p.name))} — ${e(j(p.caption))}" aria-hidden="true" width="${p.width}" height="${p.height}" loading="lazy" decoding="async"><span>${e(j(p.name))}</span></button>`).join('')}
   </div>
   <div class="mc-scene-head"><strong data-mc-name>${e(j(plates[0].name))}</strong><span data-mc-resolution>4000 × 2667 px</span></div>
   <div class="mc-viewfinder">
    <canvas data-mc-view width="960" height="640" tabindex="0" aria-label="${t('構図プレビュー。ドラッグまたは方向キーで移動','Composition preview; drag or use arrow keys to move')}"></canvas>
    <div class="mc-corner tl"></div><div class="mc-corner tr"></div><div class="mc-corner bl"></div><div class="mc-corner br"></div>
    <span class="mc-mode">VIEWFINDER</span><span class="mc-cross" aria-hidden="true">＋</span>
   </div>
   <p class="mc-caption" data-mc-caption>${e(j(plates[0].caption))}</p>
   <div class="mc-console">
    <div class="mc-navigator">
      <canvas data-mc-map tabindex="0" width="460" height="310" aria-label="${t('全体図。触れて枠を移動、方向キーでも操作可能','Overview. Touch or use arrow keys to move the crop frame')}"></canvas>
      <p>${t('全体図の好きな場所へ枠を動かす','Move the frame anywhere on the full image')}</p>
    </div>
    <div class="mc-controls">
      <label class="mc-range" for="mc-zoom">${t('フレームの寄り方','Frame magnification')} <output data-mc-zoom-value for="mc-zoom">1.5×</output><input id="mc-zoom" data-mc-zoom type="range" min="1" max="5" step=".1" value="1.5"></label>
      <div class="mc-ratios" role="group" aria-label="${t('画面の比率','Frame aspect ratio')}">
       <button type="button" data-mc-ratio="1.5" aria-pressed="true">${t('横長','Landscape')} 3:2</button>
       <button type="button" data-mc-ratio="1" aria-pressed="false">${t('正方形','Square')} 1:1</button>
       <button type="button" data-mc-ratio="0.8" aria-pressed="false">${t('縦長','Portrait')} 4:5</button>
      </div>
      <div class="mc-analysis"><button data-mc-peaking type="button" aria-pressed="false">${t('輪郭を照らす','Highlight fine edges')}</button><button data-mc-reset type="button">${t('構図を戻す','Reset frame')}</button></div>
      <label class="mc-range" data-mc-sensitivity-wrap hidden for="mc-sensitivity">${t('輪郭の感度','Edge sensitivity')}<input id="mc-sensitivity" data-mc-sensitivity type="range" min="1" max="100" value="52"></label>
      <output class="mc-metrics" data-mc-metrics aria-live="polite"></output>
    </div>
   </div>
   <p class="mc-hint"><strong>${t('発見のヒント','A discovery to try')}</strong> <span data-mc-hint>${e(j(plates[0].hint))}</span></p>
   <div class="mc-capture-bar"><button type="button" class="mc-capture" data-mc-capture><span aria-hidden="true">◎</span> ${t('この構図を残す','Keep this composition')}</button><span data-mc-count aria-live="polite">0 / 3</span></div>
   <div class="mc-exhibit">
    <div><h3>${t('私だけの3枚展','Your three-frame gallery')}</h3><p>${t('質感・光・住んでいる場所。それぞれの魅力をあなたの構図で並べてみよう。','Texture, light, habitat. Put three different discoveries side by side.')}</p></div>
    <div class="mc-shots" data-mc-shots aria-live="polite">
     ${['01','02','03'].map(n=>`<div class="mc-shot-empty"><span>${n}</span><small>${t('まだ構図がありません','Nothing framed yet')}</small></div>`).join('')}
    </div>
    <p class="mc-shot-status" data-mc-status aria-live="polite"></p>
   </div>
   <noscript><p>${t('操作するにはJavaScriptを有効にしてください。','Enable JavaScript to use the viewfinder.')}</p><img src="/assets/mushroom-camera-gills.webp" width="960" height="640" loading="lazy" alt="${t('黄金色のキノコのひだ','Golden mushroom gills')}"></noscript>
   <details class="mc-notes"><summary>${t('撮影資料とこの体験について','Photograph sources & method')}</summary>
    <p>${t('4作品は異なる撮影データで、同じ個体の焦点や露出を変えた比較ではありません。拡大は収録画像からのデジタル切り出しで、光学倍率や実物の寸法ではありません。輪郭表示はプレビューの明暗差から強いエッジを検出するため、実際のピント面を復元したり測定したりするものではありません。霜の作品のみ、出典に12枚の焦点合成と明記されています。','The four works are separate photographic records, not an exposure or focus series of the same individual. Magnification is a digital crop, not a measured optical scale or physical dimension. Edge highlighting detects strong luminance differences in the preview; it cannot recover or measure the original focus plane. The frost photograph is explicitly documented as a 12-exposure focus stack.')}</p>
    <ul>${plates.map(p=>`<li><a href="${e(p.source)}">${e(p.author)} / ${e(j(p.name))}</a> · <a href="${e(p.licenseUrl)}">${e(p.license)}</a> · ${t('サイズ調整・WebP変換、操作中の切り出しと輪郭表示','Resized and encoded to WebP; interactive cropping and edge overlay')}${p.camera?' · '+e(p.camera):''}</li>`).join('')}</ul>
    <p>${t('撮影原理の参考：','Photography references: ')} <a href="https://imaging.nikon.com/imaging/support/digitutor/d850/functions/peakinglevel.html">Nikon — Peaking level</a> · <a href="https://imaging.nikon.com/imaging/support/digitutor/d850/techniques/201703_20_01_sl.html">Nikon — Focus stacking</a> · <a href="https://files.canon-europe.com/files/webcontent/rf-lens-world/knowledge/depth-of-field/index.html">Canon — Depth of field</a></p>
   </details>
  </div>
  <p class="mc-next">${t('次は許可された道で、苔と小さな傘を見つけてみよう。地面を荒らさず視点だけを低くして、近くの質感と周辺の光をそれぞれ一枚。触れたり採ったりせず、写真だけから食用を判断しない。','Next, look for small caps and moss from a permitted path. Lower only your viewpoint without disturbing the ground; take one texture study and one wider scene. Do not touch, collect or infer edibility from photographs.')}</p>
 </section>`;
}
