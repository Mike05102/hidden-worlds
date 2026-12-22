// Two original opening films: a rendered fantasy animation and an editorial film made from reusable footage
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
// New editorial movie: actual Pexels footage and two same-source portrait photos.
const PEOPLE=[
 ['Mike Jones — athlete portrait','https://www.pexels.com/video/video-of-a-muscular-man-8861908/','Pexels License'],
 ['Pavel Danilyuk — coastal training','https://www.pexels.com/video/a-shirtless-man-warming-up-8857873/','Pexels License'],
 ['cottonbro studio — ink brush artist','https://www.pexels.com/video/a-woman-doing-calligraphy-9478307/','Pexels License'],
 ['cottonbro studio — brush detail','https://www.pexels.com/video/woman-painting-on-a-white-cloth-9478321/','Pexels License'],
 ['cottonbro studio — artist portrait','https://www.pexels.com/photo/woman-in-her-traditional-clothes-holding-a-brush-for-calligraphy-9478276/','Pexels License'],
 ['Anna Shvets — terrarium portrait','https://www.pexels.com/photo/a-man-in-white-shirt-holding-a-green-plant-in-a-clear-glass-jar-5830818/','Pexels License'],
 ['Anna Shvets — terrarium work','https://www.pexels.com/video/a-man-planting-in-the-glass-jar-5910452/','Pexels License'],
 ['Anna Shvets — terrarium details','https://www.pexels.com/video/man-fixing-his-terrarium-5909480/','Pexels License'],
 ['Anna Shvets — terrarium hands','https://www.pexels.com/video/a-person-planting-in-the-glass-jar-5910442/','Pexels License'],
 ['Anastasia Shuraeva — helmet preparation','https://www.pexels.com/video/side-view-of-a-man-wearing-his-helmet-9606790/','Pexels License'],
 ['KoolShooters — battle ropes','https://www.pexels.com/video/a-shirtless-male-using-battle-ropes-at-a-beach-8544701/','Pexels License'],
 ['Serg Alesenko — kettlebell','https://www.pexels.com/video/a-shirtless-man-doing-swings-with-a-kettlebell-on-a-sandy-beach-15700446/','Pexels License'],
 ['Mikhail Nilov — pottery','https://www.pexels.com/video/women-making-a-pot-while-looking-at-each-other-9363335/','Pexels License'],
 ['Matias Luge — bonsai','https://www.pexels.com/video/artistic-bonsai-trimming-by-hobbyist-32668842/','Pexels License'],
 ['Logan Voss — outdoor strength training','https://www.pexels.com/video/athlete-lifting-dumbbells-at-outdoor-gym-31622707/','Pexels License'],
 ['Pavel Danilyuk — cafe racer','https://www.pexels.com/video/man-on-cafe-racer-motorcycle-5052676/','Pexels License']
];
export function mixHero(l){
 const t=(a,b)=>T(l,a,b);
 return '<section class="mix-hero" aria-labelledby="mix-title"><div class="mix-inner"><div class="mix-copy"><div class="mix-kicker"><span></span> HIDDEN WORLDS <b> / 01</b></div><h1 id="mix-title">'+t('知らない世界が、<br>自分を変える。','An unseen world.<br>A new side of you.')+'</h1><p>'+t('手で創る。身体を磨く。自然に驚く。伝統を知る。<br>日常のその先へ、飛び込もう。','Create with your hands. Move your body. Marvel at nature. Discover a tradition. Go beyond your everyday.')+'</p><div class="mix-actions"><a href="#index" class="mix-explore">'+t('7つの世界へ','Explore seven worlds')+' <span>↗</span></a></div></div><div class="mix-screen" data-mix-player data-mix-kind="anime"><div class="mix-tabs" role="group" aria-label="'+t('オープニング映像を選ぶ','Choose an opening film')+'"><button type="button" data-mix-choice="anime" data-src="/assets/world-anime-characters.mp4" data-poster="/assets/world-anime-characters-poster.webp" aria-pressed="true"><span>01</span> '+t('アニメーション','Animation')+'</button><button type="button" data-mix-choice="real" data-src="/assets/world-people.mp4" data-poster="/assets/world-people-poster.webp" aria-pressed="false"><span>02</span> '+t('実写ミックス','Live-action mix')+'</button></div><div class="mix-film"><video data-mix-video playsinline preload="none" controls poster="/assets/world-anime-characters-poster.webp" src="/assets/world-anime-characters.mp4" aria-label="'+t('17秒のCGアニメーション。3人のキャラクターが折り鶴と結晶、森、空のコース、時計の世界を旅する。','17-second CG animation. Three adventurers travel with a paper crane through crystals, forests, sky tracks and clockwork.')+'"></video><div class="mix-overlays" aria-hidden="true"><span class="mix-corner" data-mix-corner>WORLD JUMP / 00:17</span><span class="mix-chapter" data-mix-chapter>'+t('世界は、もっと面白い。','The world is more fascinating.')+'</span></div><button class="mix-launch" data-mix-play type="button" aria-label="'+t('音ありで映像を再生','Play film with sound')+'"><span class="mix-play-symbol">▶</span><span><b>'+t('音とアニメで、世界へ飛び込む','Jump into the world')+'</b><small>'+t('17秒 · 音が出ます','17 sec · sound on')+'</small></span></button></div><div class="mix-film-footer"><span>CREATE <i></i> MOVE <i></i> DISCOVER</span><button data-mix-sound type="button" hidden>'+t('音を消す','Mute')+'</button></div><div class="mix-progress" aria-hidden="true"><span data-mix-progress></span></div><noscript><p><a href="/assets/world-people.mp4">'+t('実写ミックスを見る','Watch the live-action mix')+'</a></p></noscript></div></div></section>';
}
export function mixCredits(l){
 return '<details class="mix-credits"><summary>'+T(l,'オープニング映像の出典','Opening film credits')+'</summary><p>'+T(l,'アニメーション版は本サイト独自の演出・背景・音楽と、ピクシブ株式会社の商用利用可能なVRoid Studioサンプルモデルを使用。実写版は独自の編集と音楽で構成し、各映像・写真は切り抜き、時間調整、組み合わせを行っています。出演者やモデル提供元の推奨を示すものではありません。','The animation uses original choreography, scenery and music with commercially reusable VRoid Studio sample models by pixiv Inc. The live-action film combines licensed footage and photographs with original editing and music; crops and timing have been adapted. No endorsement is implied.')+'</p><p><a href="https://vroid.pixiv.help/hc/ja/articles/4402394424089">VRoid Studio AvatarSample A–C · '+T(l,'利用条件','model terms')+'</a> · <a href="https://github.com/madjin/vrm-samples/tree/master/vroid/stable">'+T(l,'モデル取得元','model source')+'</a></p><p>'+T(l,'以前の版：','Earlier cuts: ')+' <a href="/assets/world-mix.mp4">'+T(l,'実写16秒','Live action, 16 sec')+'</a> · <a href="/assets/world-anime.mp4">'+T(l,'CG初版','First CG cut')+'</a></p><ul>'+[...PEOPLE,...C].map(([name,url,lic,link])=>'<li><a href="'+url+'">'+name+'</a> · <a href="'+(link||'https://www.pexels.com/license/')+'">'+lic+'</a></li>').join('')+'</ul></details>';
}
