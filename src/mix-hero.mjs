// Opening film: edited commercially reusable real footage and licensed rock score.
// Rejected CG prototypes are not offered in the opening player.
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
const ARCHIVE_PEOPLE=[
 ["cottonbro studio — ink brush artist (previous cut)","https://www.pexels.com/video/a-woman-doing-calligraphy-9478307/","Pexels License"],
 ["cottonbro studio — brush detail (previous cut)","https://www.pexels.com/video/woman-painting-on-a-white-cloth-9478321/","Pexels License"],
 ["cottonbro studio — artist portrait (previous cut)","https://www.pexels.com/photo/woman-in-her-traditional-clothes-holding-a-brush-for-calligraphy-9478276/","Pexels License"]
];
const PEOPLE=[
 ['Mike Jones — athlete portrait','https://www.pexels.com/video/video-of-a-muscular-man-8861908/','Pexels License'],
 ['Pavel Danilyuk — coastal training','https://www.pexels.com/video/a-shirtless-man-warming-up-8857873/','Pexels License'],
 ['Yaroslav Shuraev — kimono model viewing calligraphy','https://www.pexels.com/video/a-woman-posing-in-a-kimono-7956617/','Pexels License'],
 ['Yaroslav Shuraev — broad brush detail','https://www.pexels.com/video/person-writing-japanese-characters-on-white-textile-7957921/','Pexels License'],
 ['Yaroslav Shuraev — calligraphy in progress','https://www.pexels.com/video/man-painting-japanese-characters-on-white-textile-7957647/','Pexels License'],
 ['Yaroslav Shuraev — kimono portrait poster','https://www.pexels.com/video/portrait-of-a-woman-wearing-green-kimono-7957831/','Pexels License'],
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
 return '<section class="mix-hero" aria-labelledby="mix-title"><div class="mix-inner"><div class="mix-copy"><div class="mix-kicker"><span></span> HIDDEN WORLDS <b> / 01</b></div><h1 id="mix-title">'+t('まだ知らない自分が、<br>動き出す。','A new side of you<br>comes alive.')+'</h1><p>'+t('休日が冒険になる。手が技になる。世界を語る言葉が増える。<br>夢中になれる、その先の自分へ。','Turn weekends into adventures. Build skills with your own hands. Find new worlds to talk about. Discover what you could become.')+'</p><div class="mix-actions"><a href="#future" class="mix-explore">'+t('未来の自分を見つける','Find your next self')+' <span>↗</span></a></div></div><div class="mix-screen" data-mix-player data-mix-kind="real"><div class="mix-tabs" role="group" aria-label="'+t('オープニング映像を選ぶ','Choose an opening film')+'"><button type="button" data-mix-choice="real" data-src="/assets/world-people-rock.mp4" data-poster="/assets/world-people-rock-poster.webp" aria-pressed="true"><span>01</span> WORLD MIX</button><button type="button" data-mix-choice="cel" data-src="/assets/world-cel-film.mp4" data-poster="/assets/world-cel-film-poster.webp" aria-pressed="false"><span>02</span> WORLD JUMP</button></div><div class="mix-film"><video data-mix-video playsinline preload="none" controls poster="/assets/world-people-rock-poster.webp" src="/assets/world-people-rock.mp4" aria-label="WORLD MIX"></video><div class="mix-overlays" aria-hidden="true"><span class="mix-corner" data-mix-corner>WORLD MIX / 00:23</span><span class="mix-chapter" data-mix-chapter>'+t('世界は、もっと面白い。','The world is more fascinating.')+'</span></div><button class="mix-launch" data-mix-play type="button" aria-label="'+t('音ありで映像を再生','Play film with sound')+'"><span class="mix-play-symbol">▶</span><span><b>'+t('音と映像で世界を開く','Open the world in sound & motion')+'</b><small>'+t('23秒 · ロック音楽が流れます','23 sec · rock music')+'</small></span></button></div><div class="mix-film-footer"><span>CREATE <i></i> MOVE <i></i> DISCOVER</span><button data-mix-sound type="button" aria-pressed="false" hidden>'+t('音を消す','Mute')+'</button></div><div class="mix-progress" aria-hidden="true"><span data-mix-progress></span></div><noscript><p><a href="/assets/world-people-rock.mp4">WORLD MIX</a> · <a href="/assets/world-cel-film.mp4">WORLD JUMP</a></p></noscript></div></div></section>';
}
export function mixCredits(l){
 const t=(a,b)=>T(l,a,b);
 return '<details class="mix-credits"><summary>'+t('オープニング映像の出典','Opening film credits')+'</summary><p>'+t('実写素材を編集したロックミックスです。着物姿の女性は書の展示を鑑賞する人物、筆を運ぶ黒衣の人物は制作する書家です。映像は別々の人物の場面を組み合わせています。出演者・音楽家のサイト推奨を示すものではありません。','A rock mix edited from real footage. The kimono model is shown viewing a calligraphy exhibition; the black-clad artist is shown creating calligraphy. These are distinct people. No endorsement by the subjects or musician is implied.')+'</p><p>'+t('セルアニメ版は本サイトのために生成・制作したオリジナルのセル画風アートと映像編集です。','The cel-animation edition uses original generated cel artwork and editing for HIDDEN WORLDS.')+'</p><p>Music: <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1300028">Exhilarate — Kevin MacLeod (incompetech.com)</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · '+t('構成・テンポ・音量を本サイト向けに再編集','Edited, retimed and mastered for HIDDEN WORLDS')+'</p><p>'+t('以前の実写版：','Earlier live-action cuts: ')+' <a href="/assets/world-people.mp4">23 '+t('秒','sec')+'</a> · <a href="/assets/world-mix.mp4">16 '+t('秒','sec')+'</a></p><ul>'+[...PEOPLE,...ARCHIVE_PEOPLE,...C].map(([name,url,lic,link])=>'<li><a href="'+url+'">'+name+'</a> · <a href="'+(link||'https://www.pexels.com/license/')+'">'+lic+'</a></li>').join('')+'</ul></details>';
}
