import {readFileSync} from 'node:fs';
const data=JSON.parse(readFileSync(new URL('./real5.json',import.meta.url),'utf8'));
const E=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const real5Slugs=[...Object.keys(data),'urban-night-photography'];
export function real5(slug,l){
 if(slug==='urban-night-photography')return night(l);
 const d=data[slug]; if(!d)return '';
 const ja=l==='ja', j=x=>E(x[ja?0:1]), t=(a,b)=>ja?a:b;
 return `<section class="section real5" id="real5-${slug}" data-real5 aria-labelledby="real5-title-${slug}">
 <div class="real5-head"><span class="eyebrow">${t('実写で見極める','STUDY THE FOOTAGE')}</span><h2 id="real5-title-${slug}">${j(d.title)}</h2><p>${j(d.intro)}</p></div>
 <figure class="real5-figure" style="--real5-aspect:${d.width}/${d.height}"><video controls playsinline muted preload="metadata" poster="/assets/${d.poster}" width="${d.width}" height="${d.height}" aria-label="${j(d.title)}"><source src="/assets/${d.video}" type="video/mp4"></video></figure>
 <div class="real5-panel" hidden>
 <div class="real5-scrub"><label for="real5-scrub-${slug}">${t('指でコマを送る','Scrub through the footage')}</label><output>0.0 s</output><input id="real5-scrub-${slug}" type="range" min="0" max="${d.duration}" value="0" step="0.05"></div>
 <div class="real5-chapters">${d.chapters.map((c,i)=>`<button type="button" aria-pressed="false" data-sec="${c.sec}" data-detail="${j(c.detail)}"><span>0${i+1}</span> ${j(c.label)}</button>`).join('')}</div>
 <p class="real5-detail" aria-live="polite">${j(d.chapters[0].detail)}</p></div>
 <details><summary>${t('映像の出典','Footage credit')}</summary><p><a href="${E(d.sourceUrl)}">${E(d.author)}</a> · <a href="${E(d.licenseUrl)}">${E(d.license)}</a> · ${j(d.edits)}</p></details>
 </section><link rel="stylesheet" href="/assets/real5.css"><script type="module" src="/assets/real5-client.mjs"></script>`;
}

function night(l){
 const t=(ja,en)=>l==='ja'?ja:en;
 return `<section class="section real5 real5-night" id="real5-urban-night-photography" aria-labelledby="real5-night-title" data-real5-night>
 <div class="real5-head"><span class="eyebrow">${t('実写作品 · 露光5秒','ACTUAL PHOTOGRAPH · FIVE-SECOND EXPOSURE')}</span><h2 id="real5-night-title">${t('5秒後を撮るのではなく、5秒間を一枚に。','It captures five seconds, not the frame five seconds later')}</h2><p>${t('写真の赤い光は点のままではなく、交差点の上を線になって走ります。下のボタンで写真の細部へ。これは別の場所で実際に5秒間露光した写真で、上の比較明合成とは異なります。','Red lights are not frozen as points; their paths run across the intersection. Use the buttons to explore the photograph. Unlike the illustration above, this real five-second exposure was made at another location.')}</p></div>
 <div class="real5-night-frame"><img width="1280" height="853" src="/assets/real5-night-photo.webp" alt="${t('夜の交差点に赤と白の長い光の軌跡','Long red and white light trails across a night intersection')}" loading="lazy"></div>
 <div class="real5-chapters" hidden><button type="button" data-xy="50% 50%" data-zoom="1" aria-pressed="true"><span>01</span> ${t('全景','Whole scene')}</button><button type="button" data-xy="87% 23%" data-zoom="2.5" aria-pressed="false"><span>02</span> ${t('赤い光の線','Red light trails')}</button><button type="button" data-xy="82% 66%" data-zoom="2.1" aria-pressed="false"><span>03</span> ${t('建物と路面','Buildings and road')}</button></div>
 <details><summary>${t('写真の出典と撮影情報','Photo credit and camera record')}</summary><p><a href="https://commons.wikimedia.org/wiki/File:Night_road_in_long_exposure_(Unsplash).jpg">Osman Rana · Night road in long exposure</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a> · ${t('EXIFの露光時間：5秒。縮小画像をWebP変換。','EXIF exposure: five seconds. Resized copy converted to WebP.')}</p></details>
 </section><link rel="stylesheet" href="/assets/real5.css"><script type="module" src="/assets/real5-client.mjs"></script>`;
}
