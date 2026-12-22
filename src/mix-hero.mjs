// An original 16-second editorial opening, made from commercially reusable footage
// and public-domain artworks. No brand imagery, third-party soundtrack or autoplay audio.
const T=(l,a,b)=>l==='ja'?a:b;
const C=[
 ['ArtHouse Studio','https://www.pexels.com/video/close-up-view-of-a-person-drawing-a-flower-5098232/','Pexels License'],
 ['Kaboompics','https://www.pexels.com/video/a-person-weaving-using-a-hand-loom-6653603/','Pexels License'],
 ['Camille Brodard','https://www.pexels.com/video/a-person-is-holding-a-piece-of-paper-with-dried-flowers-20032387/','Pexels License'],
 ['Chad Ajamian — Rainbow Bismuth','https://commons.wikimedia.org/wiki/File:Rainbow_Bismuth_(198159087).jpeg','CC BY 3.0','https://creativecommons.org/licenses/by/3.0/'],
 ['Gail (gails_pictures) — Andrena dorsata','https://commons.wikimedia.org/wiki/File:Bee_wash_and_brush_up._Andrena_dorsata_video.webm','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/'],
 ['Manish Jain','https://www.pexels.com/video/dynamic-parkour-jump-sequence-in-city-park-32260622/','Pexels License'],
 ['Ketut Subiyanto','https://www.pexels.com/video/a-man-lifting-himself-over-the-pull-up-bar-4804760/','Pexels License'],
 ['ERASMO FEIJOLI','https://www.pexels.com/video/energetic-capoeira-battle-in-urban-gym-35556040/','Pexels License'],
 ['Alexandr','https://www.pexels.com/video/close-up-on-moving-mechanism-10536861/','Pexels License'],
 ['Ogata Kōrin — Irises at Yatsuhashi, The Met','https://www.metmuseum.org/art/collection/search/39664','CC0','https://creativecommons.org/publicdomain/zero/1.0/'],
 ['Mohit Khare','https://www.pexels.com/photo/small-bird-perched-on-branch-in-indian-forest-36906136/','Pexels License'],
 ['Vincent van Gogh — Irises, The Met','https://www.metmuseum.org/art/collection/search/436528','CC0','https://creativecommons.org/publicdomain/zero/1.0/']
];
export function mixHero(l){
 const t=(a,b)=>T(l,a,b);
 return '<section class="mix-hero" aria-labelledby="mix-title"><div class="mix-inner"><div class="mix-copy"><div class="mix-kicker"><span></span> HIDDEN WORLDS <b> / 01</b></div><h1 id="mix-title">'+t('知らない世界が、<br>自分を変える。','An unseen world.<br>A new side of you.')+'</h1><p>'+t('手で創る。身体を磨く。自然に驚く。伝統を知る。<br>日常のその先へ、飛び込もう。','Create with your hands. Move your body. Marvel at nature. Discover a tradition. Go beyond your everyday.')+'</p><div class="mix-actions"><a href="#index" class="mix-explore">'+t('7つの世界へ','Explore seven worlds')+' <span>↗</span></a></div></div><div class="mix-screen" data-mix-player><div class="mix-film"><video data-mix-video playsinline preload="none" controls poster="/assets/world-mix-poster.webp" src="/assets/world-mix.mp4" aria-label="'+t('16秒のオリジナル映像：創作、科学、運動、武術、自然、芸術','16-second original film: craft, science, movement, martial culture, nature and art')+'"></video><div class="mix-overlays" aria-hidden="true"><span class="mix-corner">WORLD MIX / 00:16</span><span class="mix-chapter" data-mix-chapter>'+t('世界は、もっと面白い。','The world is more fascinating.')+'</span></div><button class="mix-launch" data-mix-play type="button" aria-label="'+t('音ありで映像を再生','Play film with sound')+'"><span class="mix-play-symbol">▶</span><span><b>'+t('音と映像で世界を開く','Open the world in sound & motion')+'</b><small>'+t('16秒 · 音が出ます','16 sec · sound on')+'</small></span></button></div><div class="mix-film-footer"><span>CREATE <i></i> MOVE <i></i> DISCOVER</span><button data-mix-sound type="button" hidden>'+t('音を消す','Mute')+'</button></div><div class="mix-progress" aria-hidden="true"><span data-mix-progress></span></div></div></div></section>';
}
export function mixCredits(l){
 return '<details class="mix-credits"><summary>'+T(l,'オープニング映像の出典','Opening film credits')+'</summary><p>'+T(l,'オリジナル編集・音楽。映像・写真は切り抜き、時間調整、組み合わせを行っています。','Original edit and music. Footage and images are cropped, timed and combined.')+'</p><ul>'+C.map(([name,url,lic,link])=>'<li><a href="'+url+'">'+name+'</a> · <a href="'+(link||'https://www.pexels.com/license/')+'">'+lic+'</a></li>').join('')+'</ul></details>';
}
