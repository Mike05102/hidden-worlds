export function shutterLab(lang){
 const t=(ja,en)=>lang==='ja'?ja:en;
 const title=t('橋に、光の川を撮る。','Photograph a river of light.');
 const open=t('シャッターを開く','Open the shutter'), close=t('閉じて撮る','Close and capture');
 const source='https://commons.wikimedia.org/wiki/File:Traffic_on_bridge_at_night.webm';
 return `<section class="section shutter-lab" id="shutter-lab" data-shutter-lab data-open="${open}" data-close="${close}" data-loading="${t('撮影を準備中…','Preparing the camera…')}" data-ready="${t('光を集めています。好きなところで閉じてください。','Light is collecting. Close the shutter whenever you like.')}" data-done="${t('撮れました。', 'Captured.')}" data-error="${t('映像を読み込めませんでした。もう一度試すか、下の実写を見てください。','The footage could not load. Try again or look at the photographs below.')}" data-unit="${t('秒','s')}" aria-labelledby="shutter-title">
  <header class="shutter-heading"><span class="eyebrow">AFTER DARK / 01</span><h2 id="shutter-title">${title}</h2><p>${t('シャッターを開くと車が走り出し、通った場所に光が残ります。一瞬で閉じた一枚と、数秒待った一枚。好きな瞬間に閉じて、橋の上にどんな線が描けるか試してみてください。','Open the shutter. The cars start moving and their lights leave a trace. Try closing it almost immediately, then again after a few seconds. See what you can draw across the bridge.')}</p></header>
  <div class="shutter-window">
   <img data-shutter-poster src="/assets/night-shutter-preview-v1.webp" width="1120" height="630" loading="lazy" alt="${t('夜のゴールデンゲートブリッジを渡る車の灯り','Car lights crossing the Golden Gate Bridge at night')}">
   <canvas data-shutter-output width="1120" height="630" role="img" aria-label="${t('シャッターを開いている間に集めた光で作る夜景','Night photograph built from light collected while the shutter is open')}" hidden></canvas>
   <video data-shutter-video data-source="/assets/night-shutter-bridge-v1.mp4" muted playsinline preload="none" aria-hidden="true"></video>
   <p class="shutter-meter" aria-hidden="true" hidden><span>EXPOSURE</span><output data-shutter-clock>0.0 ${t('秒','s')}</output></p>
  </div>
  <div class="shutter-controls" hidden><button type="button" data-shutter-trigger aria-describedby="shutter-help">${open}</button><button type="button" data-shutter-compare aria-pressed="false" hidden>${t('最初の一瞬と見比べる','Compare with the opening instant')}</button></div>
  <p id="shutter-help" class="shutter-method">${t('最長8秒。実写映像の明るい部分を重ねる体験です。実際のカメラの露出や色を厳密に再現するものではありません。','Up to eight seconds. This experiment layers the highlights of real footage; it does not reproduce a camera sensor’s brightness or color precisely.')}</p>
  <p data-shutter-status aria-live="polite" class="shutter-status"></p>
  <noscript><p class="shutter-method">${t('この体験はJavaScriptを使います。操作できない場合も、下の実写で光跡を見比べられます。','This experiment uses JavaScript. The photographic comparison below still works without it.')}</p></noscript>
  <p class="shutter-credit"><a href="${source}">Editor · Traffic on bridge at night</a> · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · ${t('映像抜粋・無音化・比較明合成','Trimmed, silenced and used for a light-blending composite')}</p>
 </section><script type="module" src="/assets/shutter-lab-v1.mjs"></script>`;
}
