export function mosaicLab(l){
const t=(a,b)=>l==='ja'?a:b;
return `<section class="section mosaic-lab" id="mosaic-lab" aria-labelledby="mosaic-title" data-mosaic>
<span class="eyebrow">THE WORKSHOP / MOSAIC</span><h2 id="mosaic-title">${t('一片ずつ、海の光を敷く。','Lay the light of the sea, piece by piece.')}</h2>
<p>${t('同じ青でも、明るい片を波の先に集めると白波に、陰に置くと深みに見えます。色を選び、曲線に沿ってタイルを敷いてみてください。','Gather pale tiles along a curve to make foam; set dark ones below it to give the wave depth. Choose a tile and lay it along the curve.')}</p>
<canvas width="960" height="600" hidden role="img" aria-label="${t('タイルを置いて描く海のモザイク模型','A mosaic sea built by placing tiles')}"></canvas>
<div data-mosaic-controls hidden><div class="mosaic-palette" role="group" aria-label="${t('タイルの色','Tile colors')}">${[['foam','真珠','Pearl'],['blue','青磁','Celadon'],['deep','藍','Indigo'],['gold','琥珀','Amber']].map(([id,j,e],i)=>`<button type="button" data-tile="${id}" aria-pressed="${i===0}">${t(j,e)}</button>`).join('')}</div>
<div class="mosaic-places" role="group" aria-label="${t('置く場所','Placement')}">${[['crest','波の先','Crest'],['body','波の中腹','Face'],['shade','波の陰','Trough']].map(([id,j,e])=>`<button type="button" data-place="${id}">${t(j,e)}</button>`).join('')}</div>
<button type="button" data-mosaic-reset>${t('置き直す','Start over')}</button><p data-mosaic-status role="status"></p></div>
<noscript><p>${t('タイルを置く体験にはJavaScriptが必要です。実物の写真は下でご覧ください。','Placing tiles requires JavaScript. See the real mosaics below.')}</p></noscript>
<p class="mosaic-credit">${t('光沢・色・配置は制作体験用の模型です。質感は実物写真を切り出して加工しています。','Shine, color and arrangement are modeled for this workshop. The surface texture is processed from a real mosaic photograph.')} <a href="https://commons.wikimedia.org/wiki/File:Ravenna_%E2%80%94_The_Good_Shepherd_mosaic.jpg">Gsimonov</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a></p>
</section><script type="module" src="/assets/mosaic-lab-v1.mjs"></script>`;
}
