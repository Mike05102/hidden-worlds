export function shutterLab(lang){
 const t=(ja,en)=>lang==='ja'?ja:en;
 return `<section class="section shutter-lab" id="shutter-lab" data-shutter-lab data-open="${t('シャッターを開く','Open the shutter')}" data-close="${t('閉じて撮る','Close and capture')}" data-processing="${t('読み込み中…','Loading…')}" data-ready="${t('光の線が伸びています','The light trails are growing')}" data-done="${t('撮影結果','Captured')}" data-error="${t('再生できない場合も、最初の5秒作例で違いをご覧ください。','If playback is unavailable, the five-second comparison still shows the difference.')}" data-unit="${t('秒','s')}" aria-labelledby="shutter-title">
 <header class="shutter-heading"><span class="eyebrow">AFTER DARK / 01</span><h2 id="shutter-title">${t('車が、光の線に変わる。','Turn moving cars into rivers of light.')}</h2><p>${t('上は普通の映像、下は同じ瞬間までに通った車の光を重ねた結果です。シャッターを開き、白いヘッドライトと赤いテールランプが道を描くまで待ってみてください。','The top view is ordinary footage. The bottom accumulates the lights of cars up to that exact instant. Open the shutter and watch the white headlights and red taillights trace the road.')}</p></header>
 <div class="paired-window">
 <video data-shutter-video data-source="/assets/night-shutter-compare-v2.mp4" poster="/assets/night-shutter-compare-v2.webp" width="750" height="724" muted playsinline preload="none" aria-label="${t('同じ映像の瞬間撮影と、比較明合成で光跡が伸びる結果','The same scene as a single frame and an accumulating light-trail composite')}"></video>
 <span class="paired-label raw">${t('上｜一瞬の映像','TOP · ONE INSTANT')}</span>
 <span class="paired-label accumulated">${t('下｜光跡を残した写真','BOTTOM · LIGHT TRAILS')}</span>
 </div>
 <p class="paired-meter"><output data-shutter-clock>5.0 ${t('秒の作例','s example')}</output></p>
 <div class="shutter-controls" hidden><button type="button" data-shutter-trigger>${t('シャッターを開く','Open the shutter')}</button><button type="button" data-shutter-example>${t('5秒作例を見る','See five-second example')}</button></div>
 <p data-shutter-status aria-live="polite" class="shutter-status"></p>
 <p class="shutter-method">${t('上下は常に同じ時刻。下は実写の明るい部分を時間順に合成したものです。見え方を学ぶための比較明合成で、実際のセンサー露出とは異なります。最大約8秒。','The top and bottom show the same instant. The bottom layers actual highlights over time. This light-blending exercise illustrates the phenomenon but is not a physical camera exposure. Up to about eight seconds.')}</p>
 <p class="shutter-credit"><a href="https://commons.wikimedia.org/wiki/File:Traffic_on_bridge_at_night.webm">Editor · Traffic on bridge at night</a> · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · ${t('映像抜粋・拡大・無音化・比較明合成','Trimmed, cropped, muted and light-blended')}</p>
 <noscript><p class="shutter-method">${t('この画面では静止作例を表示しています。上と下で、光の線が伸びた場所を比べられます。','The static example is shown here. Compare where the light trails form.')}</p></noscript>
 </section><script type="module" src="/assets/shutter-lab-v2.mjs"></script>`;
}
