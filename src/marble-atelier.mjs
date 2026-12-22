export function marbleAtelier(l){
 const ja=l==='ja', t=(a,b)=>ja?a:b;
 const btn=(id,a,b,extra='')=>`<button type="button" data-ma-${id} ${extra}>${t(a,b)}</button>`;
 return `<section class="ma-at-work section" id="marble-atelier" data-ma-root lang="${l}">
 <link rel="stylesheet" href="/assets/marble-atelier-v1.css">
 <header class="ma-head"><span class="ma-kicker">THE COLOR ATELIER</span><h2>${t('指先で、世界に一枚。','One of a kind. Set color free.')}</h2><p>${t('青、珊瑚色、黄金。好きな色を落として、指で水面をかき混ぜる。できあがる模様は、あなたの手だけが知っている。','Indigo, coral, gold. Drop the colors you love and sweep a finger across the bath. The pattern is yours alone.')}</p></header>
 <div class="ma-console"><div class="ma-panel"><div class="ma-stage"><canvas width="900" height="620" tabindex="0" data-ma-canvas aria-label="${t('水面に色を落としたり指で模様を動かす制作画面','Interactive marbling bath: add ink or move the pattern with your finger')}"></canvas><span class="ma-stamp" data-ma-state>01 / COLOR</span></div>
 <p data-ma-note role="status">${t('色を選んで水面をタップ。隣の色を押しのけながら広がります。','Select a color and tap the bath. Watch it push the other colors outward.')}</p></div>
 <div class="ma-controls">
 <div class="ma-group"><span class="ma-index">01</span><h3>${t('色を選ぶ','Choose your colors')}</h3><div class="ma-palettes" role="group" aria-label="${t('配色','Color palette')}">${[['aurora','オーロラ','Aurora'],['sunset','夕焼け','Sunset'],['ocean','深い海','Ocean'],['ink','墨と金','Ink & gold']].map(([k,a,b],i)=>`<button type="button" data-ma-palette="${k}" aria-pressed="${i===0}">${t(a,b)}</button>`).join('')}</div><div class="ma-swatches" data-ma-swatches role="group" aria-label="${t('一滴の色','Ink color')}"></div></div>
 <div class="ma-group"><span class="ma-index">02</span><h3>${t('指先で模様をつくる','Shape the pattern')}</h3><div class="ma-actions">${btn('drop','色を落とす','Drop ink','aria-pressed="true"')}${btn('sweep','指で流す','Sweep','aria-pressed="false"')}${btn('comb','櫛を通す','Comb')}${btn('undo','一手戻す','Undo')}${btn('reset','新しい一枚','New sheet')}</div></div>
 <div class="ma-group ma-final"><span class="ma-index">03</span><h3>${t('自分の作品にする','Make it yours')}</h3>${btn('print','この模様を紙に写す','Lift my print','class="ma-cta" disabled')}<div data-ma-finished hidden>${btn('save','作品を画像で保存','Save my artwork')}${btn('edit','水面に戻る','Back to the bath')}<p>${t('そのまま壁紙やカードに。次は、本物の紙と色で試してみよう。','Keep your design as wallpaper or a card. Then try it with real paper and pigment.')}</p><a class="ma-gear" href="#gear">${t('本物の一枚をつくる道具を見る','Find tools to make a real print')} ↗</a></div></div>
 </div></div><p class="ma-caption">${t('水面で色が押し合う仕組みと櫛の動きを、ブラウザー上で表現した制作体験です。実際の色の広がり方は液や顔料によって変わります。','A digital studio inspired by the displacement and combing of floating pigments. Real pigments and baths behave differently.')}</p>
 <script type="module" src="/assets/marble-atelier-v1.mjs"></script></section>`;
}
