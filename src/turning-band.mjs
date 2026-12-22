export function turningBand(l){
 const t=(j,e)=>l==='ja'?j:e;
 return `<section id="turning-band" class="section turn-band" aria-labelledby="turn-title" data-turn-band data-jp="${l==='ja'?'1':'0'}">
 <span class="eyebrow">THE LOOM / 01</span><h2 id="turn-title">${t('カードを返すと、帯の矢印が折り返す。','Reverse the cards. Turn the arrow in the cloth.')}</h2>
 <p>${t('一本の帯を右端に向かって織り進めます。同じ方向に何度か回してから、逆へ回してください。色はそのまま、斜めの線だけが折り返します。','Grow a ribbon to the right. Turn the cards several times in one direction, then reverse. The colors stay the same, but the diagonal bends back.')}</p>
 <canvas class="turn-sample" width="1152" height="420" hidden role="img" aria-label="${t('カードを回して伸びる二色の帯','Two-tone band that lengthens as the cards turn')}"></canvas>
 <div class="turn-actions" hidden><button type="button" data-turn="1">${t('順方向へ ¼回転','¼ turn forward')}</button><button type="button" data-turn="-1">${t('逆方向へ ¼回転','¼ turn back')}</button><button type="button" data-turn="undo">${t('一段戻す','Undo one pick')}</button><button type="button" data-turn="reset">${t('やり直す','Start over')}</button></div><p role="status"></p>
 <p class="turn-note">${t('この配色と糸の並びを例に、経糸の見え方を簡略化した織物モデルです。実際は四つ穴のカードを回すたびに経糸の上下が替わり、その間に横糸を一本通して一段織ります。','A simplified model of visible warp with one particular color and thread arrangement. On a real loom, turning four-hole tablets raises and lowers the warp and a pass of the weft makes one pick.')}</p>
 <a href="#band-patterns" class="turn-note">${t('実物の帯と見比べる','Compare with real woven bands')} ↓</a>
 <noscript><p>${t('操作にはJavaScriptが必要です。実物の帯は下の写真で見られます。','JavaScript enables the loom. Photographs below show real woven bands.')}</p></noscript>
 </section><script type="module" src="/assets/turning-band-v1.mjs"></script>`;
}
