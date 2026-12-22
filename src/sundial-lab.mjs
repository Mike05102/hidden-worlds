export function sundialLab(lang){
 const t=(a,b)=>lang==='ja'?a:b;
 return `<section class="section sundial-lab" id="sundial-lab" aria-labelledby="sundial-lab-title" data-sundial data-lang="${lang}">
 <header><span class="eyebrow">FIELD EXPERIMENT / SUN &amp; SHADOW</span><h2 id="sundial-lab-title">${t('正午に、影が消える場所を探す。','Find where your shadow vanishes at noon.')}</h2><p>${t('広場に高さ1メートルの棒を立てたら、影はどこに伸びる？ 日時と場所を選び、まず東京の夏と冬の正午を比べてみてください。次は、影がほとんど消える組み合わせを探します。','Stand a one-meter pole on a level plaza. Where does its shadow fall? Compare summer and winter at solar noon in Tokyo, then try to make the shadow nearly disappear.')}</p></header>
 <div class="sun-bench">
  <figure><img src="/assets/sundial-observation-close.webp" alt="${t('人が中央に立ち、影で時刻を読む実物の日時計','A real sundial designed for a person to stand in the middle and cast a shadow')}" width="1600" height="1067" loading="lazy"><figcaption>${t('実物：人が立ち、影を落とす日時計','Real sundial: a person casts the shadow')} · <a href="https://commons.wikimedia.org/wiki/File:Mitchell_Park_Horticultural_Conservatory_July_2022_06_%28human_gnomon_analemmatic_sundial%29.jpg">Michael Barera</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · ${t('地面の切り出し・合成にも同ライセンス','Pavement crop and composite use the same license')}</figcaption></figure>
  <div class="sun-instrument" hidden>
   <canvas width="720" height="720" aria-hidden="true"></canvas>
   <p class="sun-readout" aria-live="polite" aria-atomic="true"></p>
   <div class="sun-controls">
    <label>${t('場所','Location')}<select data-place><option value="35.68">${t('東京','Tokyo')} · 35.7°N</option><option value="0">${t('赤道上','Equator')} · 0°</option><option value="-33.87">${t('シドニー','Sydney')} · 33.9°S</option></select></label>
    <label>${t('季節の基準日','Seasonal reference day')}<select data-season><option value="23.44">${t('6月の至','June solstice')}</option><option value="0">${t('春分・秋分','Equinox')}</option><option value="-23.44">${t('12月の至','December solstice')}</option></select></label>
    <label class="sun-time">${t('その場所の太陽時','Local solar time')} <output for="sun-hour">12:00</output><input id="sun-hour" type="range" min="360" max="1080" step="15" value="720"></label>
   </div>
  </div>
 </div>
 <p class="sun-limits">${t('実物写真の舗装面を切り出し、その上に垂直な棒の影を計算して重ねた模型です。時刻は太陽が南北線を通るときを12時とする「太陽時」で、時計の時刻とは別です。季節の代表値を使い、地形や大気の影響は省略しています。','A model of a vertical pole’s shadow drawn over a crop of the photograph’s pavement. Local solar noon is when the Sun crosses the north–south line, not necessarily 12 on a civil clock. Seasonal reference values omit terrain and atmospheric effects.')}</p>
 <noscript><p>${t('操作にはJavaScriptが必要です。東京の正午では、6月の至の影は約22 cm、12月の至は約1.67 mです。','JavaScript enables the experiment. At local solar noon in Tokyo, the shadow is about 22 cm at the June solstice and 1.67 m at the December solstice.')}</p></noscript>
 </section><script type="module" src="/assets/sundial-lab-v1.mjs"></script>`;
}
