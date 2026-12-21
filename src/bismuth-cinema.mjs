const src='https://commons.wikimedia.org/wiki/File:Bismuth_Crystals.JPG';
const paper='https://arxiv.org/abs/1503.04050';
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SHOTS=[
 ['bi-atlas-atomic-oblique',['斜めから','Oblique'],['原子の間隔に、近い組と遠い組がある。','Some neighbours sit closer than others.'],['ビスマスの格子を斜めから見せた3Dレンダリング','3D rendering of the bismuth lattice from an oblique angle']],
 ['bi-atlas-atomic-layers',['層の横から','Across the layers'],['横から眺めると、原子が集まる層と層の隙間が見える。','The side view reveals the closely spaced sheets and the gaps between them.'],['同じビスマス格子を横から見せた3Dレンダリング','A side view of the same bismuth lattice']],
 ['bi-atlas-atomic-close',['原子の近くへ','Closer to the atoms'],['近い原子間は約0.307 nm、その次は約0.353 nm。','Nearest neighbours are about 0.307 nm apart; the next are about 0.353 nm apart.'],['ビスマス格子の近接原子を拡大した3Dレンダリング','A close 3D rendering of neighbouring bismuth atoms']]
];
const shot=(file,alt,hint,sub,active)=>'<figure class="crystal-angle" data-crystal-angle="'+hint+'"'+(active?'':' hidden')+'><a class="variant-photo" href="/assets/'+file+'.webp"><img src="/assets/'+file+'.webp" alt="'+alt+'" width="1800" height="1200" loading="lazy" decoding="async"></a><figcaption class="atlas-plate-title">'+sub+'</figcaption></figure>';
export function bismuthCinema(lang,has){
 const jp=lang==='ja',t=(a,b)=>jp?a:b,j=p=>E(p[jp?0:1]);
 const photos=SHOTS.filter(([f])=>has(f));
 if(!photos.length)throw Error('Bismuth atlas requires a data-grounded 3D render');
 const macro=has('bismuth-light-atlas')?'bismuth-light-atlas':'bi-scale-edge';
 return `<section class="section crystal-cinema" id="try-it" data-crystal-cinema>
  <div class="crystal-copy"><span class="eyebrow">01 / THE SURFACE</span><h2>${t('虹色は、階段の表面にある。','The rainbow lives on the surface.')}</h2><p>${t('縁を一段ずつ追うと、銀色の面が青緑や金に切り替わる場所があります。薄い酸化膜の表と裏から返る光が重なるためです。虹色の奥に、色の違う原子が詰まっているわけではありません。','Follow a rim until a silver face turns teal or gold. Light reflecting from the two sides of a thin oxide layer interferes. The underlying atoms are not different colours.')}</p></div>
  <figure class="crystal-film-photo"><a class="variant-photo" href="/assets/${macro}.webp"><img src="/assets/${macro}.webp" alt="${t('虹色の膜が際立つ、ビスマス結晶の金属表面の接写','A close view of the iridescent metallic surface of a bismuth crystal')}" width="1536" height="1024" loading="lazy" decoding="async"></a></figure>
  <details class="crystal-original"><summary>${t('実物の標本写真を見る','See the actual specimen photograph')}</summary><div class="crystal-real-plates"><a class="variant-photo" href="/assets/bi-scale-specimen.webp"><img src="/assets/bi-scale-specimen.webp" alt="${t('実物のビスマス標本の全体写真','A photograph of the whole bismuth specimen')}" loading="lazy"></a><a class="variant-photo" href="/assets/bi-scale-edge.webp"><img src="/assets/bi-scale-edge.webp" alt="${t('同じ標本の段の稜線を切り出した写真','Crop of a stepped rim from the same photograph')}" loading="lazy"></a></div><small><a href="${src}">Bismuth Crystals</a> · Maxim Bilovitskiy · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · ${t('圧縮・接写の切り抜き','Compressed and cropped')}</small></details>
  <div class="crystal-copy crystal-atoms-intro" id="atomic"><span class="eyebrow">02 / INTO THE LATTICE</span><h2>${t('100万倍の世界。色は消え、層が現れる。','A millionfold journey: colour gives way to layers.')}</h2><p>${t('金属ビスマスは独立した分子の集合ではなく、ビスマス原子が層をなして並ぶ結晶です。まず斜めから。それから横へ回ると、層の違いが見えてきます。','Solid metallic bismuth is a lattice of atoms, not a collection of separate molecules. Start with the oblique view, then look across the same lattice to see its layers.')}</p></div>
  <div class="crystal-renders" data-crystal-views>${photos.map(([f,a,b,c],i)=>shot(f,j(c),i,j(b),i===0)).join('')}</div>
  <div class="crystal-choices" data-crystal-options hidden>${photos.map(([f,a],i)=>`<button type="button" data-crystal-pick="${i}" aria-pressed="${i===0}">${j(a)}</button>`).join('')}</div>
  <p class="crystal-source">${t('結晶データから作った3D画像。球の大きさと照明は見やすさのために調整。倍率は観察段階の目安で、顕微鏡写真ではありません。','3D images rendered from crystallographic data. Sphere sizes and lighting aid readability. Magnification is a guide to scale; these are not microscope photographs.')} <a href="${paper}">${t('結晶データの出典','Crystal data')}</a></p>
 </section>`;
}
