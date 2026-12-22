const rainbow='https://commons.wikimedia.org/wiki/File:Rainbow_Bismuth_(198159087).jpeg';
const rim='https://commons.wikimedia.org/wiki/File:Bismuth_crystal_macro1.jpg';
const MACROS=[
 ['bi-rainbow-facets',1320,880,['虹色の段','Rainbow terraces'],['紫、青緑、金が隣り合う。光の筋が、段の奥まで続いていく。','Violet, teal and gold meet as bands of light run into the terraces.'],['実物のビスマス結晶を拡大した写真。紫・青緑・金色の四角い段が重なる','A crop of a real bismuth crystal showing violet, teal and gold square terraces']],
 ['bi-rainbow-specimen',2048,1356,['標本全体','Whole specimen'],['同じ標本を引いて見ると、小さな四角が集まって山の稜線をつくっている。','Pull back from the same specimen and the small squares form a mountain ridge.'],['黒地に置かれた虹色のビスマス標本全体','The entire iridescent bismuth specimen against a black background']],
 ['bi-rainbow-rim',1920,1280,['一段の縁','A single rim'],['別の標本の接写。金属の縁に桃色と金の反射が流れる。','An extreme close-up of a different specimen, with pink and gold reflected along the metal rim.'],['別の実物標本で、金と桃色が光る段の縁を捉えたマクロ写真','Macro photograph of gold and pink light on the step of a different specimen']]
];
const paper='https://arxiv.org/abs/1503.04050';
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shot=(file,w,h,alt,hint,sub,active)=>'<figure class="crystal-angle" data-crystal-angle="'+hint+'"'+(active?'':' hidden')+'><a class="variant-photo" href="/assets/'+file+'.webp"><img src="/assets/'+file+'.webp" alt="'+alt+'" width="'+w+'" height="'+h+'" loading="lazy" decoding="async"></a><figcaption class="atlas-plate-title">'+sub+'</figcaption></figure>';
export function bismuthCinema(lang,has){
 const jp=lang==='ja',t=(a,b)=>jp?a:b,j=p=>E(p[jp?0:1]);
 if(!MACROS.every(([f])=>has(f)))throw Error('Bismuth exhibit is missing a specimen photograph');
 const buttons=items=>'<div class="crystal-choices" data-crystal-options hidden>'+items.map((name,i)=>`<button type="button" data-crystal-pick="${i}" aria-pressed="${i===0}">${j(name)}</button>`).join('')+'</div>';
 return `<section class="section crystal-cinema" id="try-it" data-crystal-cinema>
  <div class="crystal-copy" id="atomic"><span class="eyebrow">01 / UNDER THE LOUPE</span><h2>${t('虹色の階段を、のぞき込む。','Look into the rainbow staircase.')}</h2></div>
  <div class="crystal-macro" data-crystal-set>
   <div class="crystal-renders">${MACROS.map(([f,w,h,a,b,c],i)=>shot(f,w,h,j(c),i,j(b),i===0)).join('')}</div>
   ${buttons(MACROS.map(x=>x[3]))}
  </div>
  <p class="crystal-note">${t('四角い段を目で追うと、紫だった面が金や青緑に変わる。虹色の正体は、金属を覆う薄い酸化膜の表と裏で反射した光の干渉です。','Follow the square steps and watch violet faces give way to gold and teal. The rainbow comes from light interfering after reflecting off both sides of a thin oxide coating.')}</p>
  <p class="crystal-source"><a href="${rainbow}">Chad Ajamian</a> · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · ${t('WebP変換・一部トリミング','WebP conversion and crop')}<br><a href="${rim}">Daniel George, Eucled Design</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · ${t('縮小・WebP変換','Resized and converted to WebP')}</p>
  <div class="bi-three" id="lattice" data-bi-three data-lang="${lang}">
   <div class="bi-three-copy"><span class="eyebrow">02 / CRYSTAL WORLDS</span><h2>${t('虹色の迷宮、その奥へ。','Inside the iridescent labyrinth.')}</h2><p>${t('結晶を指で回して、階段の奥から原子の並びまで探検する。','Rotate the crystal and explore from the terraces to the atomic lattice.')}</p></div>
   <div class="bi-three-tabs" data-three-controls hidden role="group" aria-label="${t('観察するスケール','Choose your scale')}">
    <button type="button" data-three-mode="crystal" aria-pressed="true"><b>01</b> ${t('虹色の結晶','Iridescent crystal')}</button>
    <button type="button" data-three-mode="atoms" aria-pressed="false"><b>02</b> ${t('原子の配列','Atomic lattice')}</button>
   </div>
   <div class="bi-three-stage" data-three-stage>
    <canvas data-three-canvas hidden tabindex="0" aria-label="${t('指で回転、2本指で拡大。キーボードは矢印とプラス・マイナス。','Drag to rotate, pinch to zoom. Keyboard: arrows and plus/minus.')}"></canvas>
    <div data-three-fallback class="bi-three-fallback"><img width="1320" height="880" src="/assets/bi-rainbow-facets.webp" alt="${t('紫、青緑、金の色をもつ階段状ビスマス結晶','Stepped bismuth crystal with purple, teal and gold faces')}" loading="lazy"><p>${t('結晶の色は表面の酸化膜による干渉です。原子の近接距離は約0.307 nmと0.353 nm。','Surface colour comes from interference in the oxide film. Neighbour distances are about 0.307 nm and 0.353 nm.')}</p></div>
    <div class="bi-three-badge" data-three-controls hidden aria-hidden="true"><i></i> <span data-three-mode-label>CRYSTAL / 3D</span></div>
    <div class="bi-three-hint" data-three-controls hidden>${t('指で回転　·　2本指で拡大','Drag to rotate · Pinch to zoom')}</div>
   </div>
   <div class="bi-three-tools" data-three-controls hidden>
    <button type="button" data-three-zoom="1" aria-label="${t('拡大','Zoom in')}">＋</button><button type="button" data-three-zoom="-1" aria-label="${t('縮小','Zoom out')}">−</button>
    <button type="button" data-three-reset>${t('元の角度に戻す','Reset view')}</button>
    <button type="button" data-three-links aria-pressed="true" hidden>${t('原子間の距離','Neighbour distances')}</button>
   </div>
   <div class="bi-three-note" data-three-crystal-note><p>${t('段の中心にくぼみができるホッパー結晶を立体で再現。面を覆う薄い酸化膜の光の干渉で、角度によって反射の色が変わります。立体の形と色は標本の写真を参考にした観察モデルです。','This 3D study recreates hopper crystals with stepped, recessed centres. Interference within their thin oxide film changes reflected colour with angle. Shape and colour are interpretive models informed by specimen photography.')}</p></div>
   <div class="bi-three-note" data-three-atom-note hidden><div class="bi-three-distances"><span><i class="near"></i> <b>0.307 nm</b> ${t('近い原子','Nearest')}</span><span><i class="far"></i> <b>0.353 nm</b> ${t('次に近い原子','Next nearest')}</span></div><p>${t('常温のビスマス（A7型）を実際の格子定数から構成。原子位置と距離の違いを忠実に表示。金色の原子から伸びる線は近い3個、青い破線は次に近い3個を示します。原子の目印にはファセットと色を与えています。原子の虹色は模型の表現で、表面の酸化膜の色とは別です。','Room-temperature Bi-I (A7) uses measured lattice parameters. Positions and distances follow those data. The gold atom has three nearest and three next-nearest neighbours, shown by solid gold and dashed cyan lines. Faceted markers and colour aid visibility. Atomic colours are illustrative, distinct from the surface oxide film.')}</p></div>
   <p class="crystal-source"><a href="${paper}">${t('結晶データの出典','Crystal data')}</a></p>
  </div>
 </section>`;
}
