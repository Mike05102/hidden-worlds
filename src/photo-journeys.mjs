import {existsSync} from 'node:fs';
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=(file,width,height,author,license,licenseUrl,sourceUrl,alt)=>({file:file+'.webp',width,height,author,license,licenseUrl,sourceUrl,alt});
const W=(file,width,height,author,ver,filename,alt)=>P(file,width,height,author,'CC BY-SA '+ver,'https://creativecommons.org/licenses/by-sa/'+ver+'/','https://commons.wikimedia.org/wiki/File:'+filename,alt);
const scene=(id,label,title,copy,photo)=>({id,label,title,copy,photo});
export const photoJourneys={
 'shibori':{
  tone:'night',title:['染めた色より、染まらなかった場所を見る。','Look for the places the dye couldn’t reach.'],
  deck:['格子、白い点、花のようなにじみ。完成した模様から逆にたどって、布のどこを折り、どこをくくったのか探してみてください。','A grid, pale dots, and flower-like marks. Work backward from the finished cloth to find where the fabric was folded or tied.'],
  scenes:[
   {...scene('indigo-grid',['格子を読む','Read the grid'],['どうして、四角の真ん中が白い？','Why is the middle of each square pale?'],['まずは一マスだけ見ます。濃い青の線の内側は真っ白ではなく、輪郭に向かって淡い色が広がっています。','Start with one square. The inside isn’t uniformly white; pale color spreads toward the edges.'],1),reveal:[['作り方の手掛かりを見る','Reveal the clue'],['撮影者の記録では、木綿を折って縛ってから藍で染めています。線が定規で引いたように揃わないのは、この布ならではの表情です。','The makers folded and tied this cotton before dyeing it with indigo. The edges are softer and less uniform than lines drawn with a ruler.']]},
   {...scene('kanoko-dots',['くくりと点','Ties and dots'],['片方の手でつまんだ跡が、布に残る','A small pinch leaves a mark in the cloth'],['有松の鹿の子絞り。写真の白い布と緑の布を見比べ、小さな模様のかたまりを一つ見つけてください。','Look from the pale cloth to the green cloth in this Arimatsu kanoko display. Find one small group of repeating marks.'],W('exhibit-kanoko',1720,1290,'漱石の猫','4.0','Arimatsu_Shibori%E9%B9%BF%E3%81%AE%E5%AD%90%E7%B5%9E.jpg',['布をくくる手元と、小さな白い点のある緑色の鹿の子絞り','Hands tying cloth alongside a finished green kanoko textile with pale dots'])),reveal:[['白い点の正体を見る','Reveal what makes the dots'],['布を小さくつまんでくくると、糸で締めた部分は染料が届きにくくなります。糸を外したときに残る明るい点を、緑の布の上で探してください。','A tight tie around a pinch of cloth keeps some of the dye out. Look for the little light marks the ties leave in the green cloth.']]},
   {...scene('miura-texture',['ふくらみと模様','Gathered cloth and the print'],['白い布のふくらみから、青い模様を想像する','Imagine blue marks in the gathered cloth'],['上にある白い布の、粒のような起伏を見てください。下に敷かれた布は染め上がりの見本です。鹿の子の小さな点とは、どんな違いがありますか。','Look at the little rises in the white cloth. The piece underneath is a dyed example. What changes compared with the tiny dots in kanoko?'],W('exhibit-miura',1720,1290,'漱石の猫','4.0','Arimatsu_Shibori%E4%B8%89%E6%B5%A6%E7%B5%9E.jpg',['くくって凹凸のある白布と、藍色に染め上がった三浦絞りの見本','Gathered white cloth and a dyed indigo example of Miura shibori'])),reveal:[['にじみの違いを見る','Reveal the difference'],['下の見本では、青が中心から花のように広がっています。ひとつずつを見ると違いがあり、離れて窓に掛けると、そのばらつきが模様全体のリズムに見えます。','In the sample below, blue spreads from the centers like flowers. The marks vary up close; from across the room, those differences give the cloth a rhythm.']]}
  ]
 },
 'tablet-weaving':{
  tone:'paper',title:['腰で張った糸が、手のひらで帯になる。','Taut at the waist, woven in the palm.'],
  deck:['写真の中で、糸の行き先を追ってください。腰から指先へ。最後に、編み目のような色の列が一本の帯になります。','Trace the thread from the weaver’s waist to the fingertips, then into the repeated colors of a finished band.'],
  scenes:[
   scene('backstrap-tension',['腰で張る','Tension at the waist'],['織り機がなくても、体が糸を張れる','The body can hold the warp taut'],['腰につないだ糸束に目を向けてください。後ろへ体を預ければ張り、前へ戻ればゆるみます。手が空くのは、糸を体で支えているからです。','Look at the warp attached around the waist. Leaning back puts it under tension; leaning in releases it. The body holds the warp so the hands are free to weave.'],W('exhibit-belt',1067,1600,'Monica Ferreira Ask','4.0','Veving_p%C3%A5_brikkevev_08.jpg',['腰のベルトから伸ばした糸を両手で織る様子','The weaver working with a warp attached to a belt around the waist'])),
   scene('band-forms',['指先で帯に','Where the band forms'],['ここまでは糸。指先からは布。','Threads on one side, cloth on the other'],['指の間を境に、張った糸が細い帯へ変わります。四角いカードを回すと糸の一部が上がり、横糸を通すすき間ができます。初めは経糸を二色にすると、その変化を追いやすいです。','Compare the loose warp with the narrow band at the fingers. Turning the cards raises some threads and opens a path for the weft. Two warp colors make those changes easier to follow.'],1),
   scene('band-patterns',['巻いた帯を読む','Read the bands'],['赤い帯と黒い帯、どちらを自分の鞄につけたい？','Which band would you put on your bag?'],['ノルウェーに伝わる模様で織った帯です。赤い帯の縁と、黒い帯に繰り返す斜めの線を見比べてください。長いベルトを織る前に、短い持ち手やタグで好きな配色を試せます。','These bands use traditional Norwegian patterns. Compare the edge of the red band with the repeated diagonals in the dark band. Before weaving a long belt, try out your colors in a small handle or tag.'],W('exhibit-bands',1720,1147,'Monica Ferreira Ask','4.0','Brikkeb%C3%A5nd.jpg',['赤や黄、濃色の模様が入ったカード織りの帯を丸めたもの','Coiled tablet-woven bands in red, yellow and dark patterns']))
  ]
 },
 'model-railways':{
  tone:'track',title:['目線を下げると、列車を待つ場所になる。','Lower your eyes and find a place to wait for a train.'],
  deck:['線路を上から眺めるだけでは見つからない景色があります。ホームで目線を止め、模型の脇にしゃがみ、最後はカーブを抜ける貨物列車を待ってみてください。','There are scenes you miss from above. Start at the platform, crouch beside the layout, then wait for a freight train to round the bend.'],
  scenes:[
   scene('platform-edge',['ホームのすぐ横','Beside the platform'],['列車が止まる場所に、街ができる','Build a place worth stopping for'],['国立鉄道博物館（キャンベラ）の模型です。線路そのものより、屋根とフェンスの間を見てください。乗客ならどこに立つか想像すると、最初に作りたいのが線路一周ではなく、ホームひとつに変わるかもしれません。','On this Canberra Railway Museum layout, look between the roof and the fence. Where would you stand as a passenger? You might find you want to build one platform before you build a whole loop.'],1),
   scene('two-levels',['街と高架','Town and viaduct'],['同じ台の上に、二つの距離ができる','One tabletop becomes two distances'],['高雄・哈瑪星台湾鉄道館のHOゲージ。線路を手前の駅から奥の高架まで目で追ってみてください。手前は人が暮らす街、奥は列車が消えていく風景。高さを一段変えると、それぞれに違う時間が流れます。','Follow the tracks from the station to the elevated line in this HO layout at Kaohsiung’s Hamasen Museum of Taiwan Railway. The town occupies the foreground, while the train has somewhere distant to disappear.'],W('rail-kaohsiung',1740,1305,'Tze Chiang Hao','4.0','160706_Hamasen_Museum_of_Taiwan_Railway_P1020371.jpg',['手前の駅舎と街並み、山際の高架を走る白い模型列車','Station and town below a white model train on an elevated track'])),
   scene('camera-height',['しゃがんで見る','Crouch beside it'],['人がしゃがむ高さに、模型の地平線がある','The miniature horizon is at crouching height'],['台北駅で開かれた運転会。撮影する人のカメラは、台を見下ろさず奥へ向いています。自分で作るなら、まずスマホを台すれすれに置いて一枚。建物や木を置く場所を、その写真から逆算できます。','At a model railway meet at Taipei Main Station, the photographer aims into the layout instead of down at it. Try putting a phone close to tabletop height. One photograph can tell you where a building or a tree belongs.'],P('rail-perspective',1125,1500,'玄史生','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/','https://commons.wikimedia.org/wiki/File:Model_Railroader_Photographing_Model_Railway_by_Digital_Camera_20150606a.JPG',['鉄道模型の台の横にしゃがみ、カメラを向ける撮影者','Photographer crouching beside a model railway layout'])),
   {...scene('freight-turn',['列車が通る7秒','Seven seconds of freight'],['先頭が曲がっても、最後尾はまだ向こう','One bend makes room for a whole train'],['ケンタッキー鉄道博物館の実写です。再生したら先頭を追わず、カーブの手前の一点を見てください。貨車が一両ずつ向きを変えていきます。線路の曲線を少し隠すだけで、次の一両を待つ風景になります。','In this footage from the Kentucky Railway Museum, pick a point just before the bend rather than following the engine. The wagons turn one by one. Put part of the curve out of sight and you create a scene worth waiting at.'],{...W('rail-freight',760,600,'Chris Light','4.0','Model_RR_19-10-18_729.ogv',['樹木の間を曲がって工場の脇へ進む模型貨物列車','Model freight rounding a wooded curve alongside factory buildings']),excerpt:true}),video:'rail-freight.mp4'}
  ]
 },
 'lunar-observing':{
  tone:'night',title:['影をたどって、月面に降りる。','Follow the shadows down to the Moon.'],
  deck:['空で見る半月から、軌道上で撮った山の影まで。明暗の境目を追うと、いつもの月に初めて高さが見えてきます。','From the half Moon in your evening sky to the shadow of a mountain captured from orbit. Follow the line between light and dark and familiar ground gains height.'],
  scenes:[
   scene('first-quarter',['地上から','From Earth'],['半月の縁に、ざらつきが現れる','The lit edge stops looking smooth'],['明るい外周ではなく、明るい面と暗い面を分ける内側の線を見てください。そこでは小さな凹凸にも長い影ができ、満月より形が分かります。','Follow the inner boundary between light and dark rather than the outer rim. Even a small ridge casts a long shadow there, revealing relief more clearly than a full Moon.'],W('lunar-quarter',1900,1239,'Lapos71','4.0','MOON_ON_THE_FIRST_QUARTER.jpg',['黒い空に浮かび、明暗境界に凹凸が並ぶ上弦の月','First-quarter Moon with a rugged illuminated boundary'])),
   scene('albategnius',['クレーターの縁','A crater rim'],['影の線は、丸い壁の形をしている','The shadow traces the shape of a wall'],['アポロ10号の写真。アルバテグニウスのふちが光を受け、床の一部は暗いままです。白黒の境界を目でなぞると、クレーターの壁が手前へせり出すように見えます。','In this Apollo 10 view, the rim of Albategnius catches the light while part of the floor stays dark. Trace the boundary and the shape of the wall comes forward.'],1),
   scene('tycho',['山の高さ','A mountain’s shadow'],['平らに見えた月に、朝が来る','Sunrise reveals a mountain'],['月探査機LROが撮ったティコの中央峰です。明るい山の向こうに大きな影が伸びています。地上の双眼鏡でこう見えるわけではありませんが、肉眼に近い半月の写真で見つけた影と同じ理由で生まれています。','NASA’s Lunar Reconnaissance Orbiter photographed Tycho’s central peak near sunrise. You will not see this perspective through binoculars; the long shadow, however, comes from the same low sunlight you noticed in the first-quarter image.'],P('lunar-tycho',1900,873,'NASA / GSFC / Arizona State University','Public domain','https://commons.wikimedia.org/wiki/Template:PD-USGov-NASA','https://commons.wikimedia.org/wiki/File:LRO_Tycho_Central_Peak.jpg',['ティコ・クレーターの中央峰と、低い太陽が落とす長い影','Tycho’s central peak from lunar orbit with long shadows at sunrise']))
  ]
 },
 'pop-up-paper':{
  tone:'paper',title:['表紙の厚みから、紙の建物の裏側へ。','From a closed cover to the back of a paper building.'],
  deck:['開いた姿だけでは、どうやって一冊に収まるのか分かりません。閉じた本、せり上がる床、裏に隠れた紙の継ぎ目を順に見ます。','The open book does not show how it shuts. Start with the closed cover, look underneath a rising platform, then see what is hidden behind a moving page.'],
  scenes:[
   scene('closed-cover',['閉じると一冊','Closed book'],['塔が、表紙の内側に収まる','The towers fit inside this cover'],['冒頭で開いていたポール・ジョンソンの『The Flying Cathedral』を閉じた姿。何本も立っていた塔が、表紙のわずかな厚みに収納されます。','This is Paul Johnson’s The Flying Cathedral from the opening photograph, now closed. The upright towers fold into the narrow space behind the cover.'],W('paper-cathedral-cover',1673,1770,'Paul Johnson / Popbooks','4.0','The_Flying_Cathedral_-cover.jpg',['ポール・ジョンソンの飛び出す本の閉じたカラフルな表紙','Closed colorful cover of Paul Johnson’s The Flying Cathedral'])),
   scene('support-fold',['床を支える折り','A folding platform'],['立ち上がる面の、足元を見る','Look below the rising floor'],['トマス・マルトンの遠近法の本では、紙の面が立ってはじめて奥行きが現れます。窓の形だけでなく、床の端が台紙のどこにつながるかを見ると仕組みが読めます。','In Thomas Malton’s perspective book, depth appears when the sheet rises. Instead of looking only at the drawn scene, follow the edge of the platform back to its connection with the page.'],1),
   scene('pull-tab',['引き手の裏','Behind a pull tab'],['一枚引くと、離れた場所が動く','One pull makes a distant part move'],['メッゲンドルファーの可動絵本の裏側です。細長い紙が別の紙につながるところに注目。折って立ち上げる方法とは別に、引く動きを伝える仕掛けもあります。','This is the reverse of a movable page by Lothar Meggendorfer. Find where the thin strip joins another piece of paper. A pull tab transfers motion differently from a pop-up fold.'],W('paper-tab-mechanism',1327,1770,'Nicolet1327 / Lothar Meggendorfer','4.0','Attention%21_Lothar_Meggendorfer_1906_The_Moor_mechanisms.jpg',['厚紙の帯と留め具が見える可動絵本の裏側','Card strips and fasteners on the reverse of a movable book page']))
  ]
 },
 'indoor-rc-drift':{
  tone:'track',title:['車の高さ、コースの脇、ピットへ。','At car height, trackside, then in the pits.'],
  deck:['完成したボディの写真から一歩外へ。走行中の目線、持ち寄った車、それを次の一周へ送り出す手元までを見ます。','Step outside the finished body photograph: look at course level, see the cars brought to a meet, then see the work that precedes another lap.'],
  scenes:[
   scene('curb',['コースの低い位置','At the curb'],['縁石が、壁くらい高く見える','A little curb becomes a wall'],['前輪と赤白の縁石を交互に見てください。車に近い高さまで下りると、机ほどのコースにも手前と奥ができ、ミニカーではなく一つの景色に見えてきます。','Look from the front wheel to the red-and-white curb. At car height even a compact track has a foreground and a distance. It becomes a place rather than a tabletop.'],1),
   scene('meet',['持ち寄った車','Cars at a meet'],['同じ小さなコースに、違う顔が並ぶ','Different faces on one small track'],['ウクライナのRCドリフト大会の記録。並んだボディには、ライトの輪郭やバンパーなど、作り手が見せたい箇所の違いがあります。観戦するときも、一台を決めて追うと印象に残ります。','This is a photograph from an RC drift event in Ukraine. The body details, from the headlights to the bumpers, offer different things to look at. At a meet, pick one car and follow it for a while.'],W('rc-event-kyiv',1280,960,'Shark21','3.0','Kyiv%2C_Ukraine_3_stage_D10UDC.jpg',['RCドリフト大会で並ぶ赤と白の模型車','Red and white model cars together at an RC drift event'])),
   scene('pit-table',['ピットの手元','In the pits'],['次の一周の前に、ボディを載せる','Before another lap, the body goes back on'],['コース外のピットを再現した作例です。手と車体を一緒に見ると大きさが分かります。初めて行くなら走るだけでなく、どう手入れしているか見られるコースも面白い。','An editorial reconstruction of a pit bench. The hands make the scale clear. On a first visit, a track where you can see how drivers tend their models can be as interesting as the course itself.'],{file:'rc-pit-table.webp',alt:['小さなRCカーに青いボディを載せる手元の作例','Editorial image of hands fitting a blue body onto a small RC car'],illustration:true,width:1536,height:1024})
  ]
 }
};
export function journeyPhotos(r){
 const d=photoJourneys[r.slug];
 return d?[r.photos[0],...d.scenes.map(s=>typeof s.photo==='number'?r.photos[s.photo]:s.photo)]:r.photos;
}
export function journeyContent(l,r){
 const d=photoJourneys[r.slug];if(!d)return null;
 const j=p=>E(p[l==='ja'?0:1]), t=(a,b)=>l==='ja'?a:b;
 const all=d.scenes.map(s=>({...s,photo:typeof s.photo==='number'?r.photos[s.photo]:s.photo}));
 if(all.some(s=>!s.photo?.file||!existsSync(new URL('../assets/'+s.photo.file,import.meta.url))))throw Error('Missing photo journey image '+r.slug);
 const labels=all.map(s=>'<a href="#'+s.id+'">'+j(s.label)+' ↓</a>').join('');
 const frames=all.map((s,i)=>{
  const p=s.photo;
  const portrait=p.height>p.width;
  const still='<a class="variant-photo journey-image" href="/assets/'+p.file+'"><img src="/assets/'+p.file+'" width="'+p.width+'" height="'+p.height+'" loading="lazy" decoding="async" alt="'+j(p.alt)+'"></a>';
  if(s.video&&!existsSync(new URL('../assets/'+s.video,import.meta.url)))throw Error('Missing motion source '+s.video);
  const media=s.video?'<div class="journey-image journey-motion"><video aria-label="'+j(p.alt)+'" aria-describedby="'+s.id+'-description" width="'+p.width+'" height="'+p.height+'" poster="/assets/'+p.file+'" controls playsinline preload="none"><source src="/assets/'+s.video+'" type="video/mp4"></video><a class="text-link motion-still" href="/assets/'+p.file+'">'+t('静止画で見る','Open the still frame')+' ↗</a></div>':still;
  return '<article class="journey-frame'+(portrait?' journey-portrait':'')+'" id="'+s.id+'">'+media+'<div class="journey-copy"><span class="eyebrow">0'+(i+1)+' / '+j(s.label)+'</span><h3>'+j(s.title)+'</h3><p id="'+s.id+'-description">'+j(s.copy)+'</p>'+(s.reveal?'<details class="journey-reveal"><summary>'+j(s.reveal[0])+'</summary><p>'+j(s.reveal[1])+'</p></details>':'')+(p.illustration?'<small>'+t('参考イメージ（生成画像）','Illustrative image (AI-generated)')+'</small>':'')+'</div></article>';
 }).join('');
 return {label:all.some(s=>s.video)?t('走る風景を見に行く','See the railway in motion'):t('写真で見に行く','Explore the photo story'),photos:[r.photos[0],...all.map(s=>s.photo)],render:'<section id="try-it" data-atlas-spread data-photo-journey="'+r.slug+'" class="section photo-journey journey-'+d.tone+'" aria-labelledby="journey-title"><header class="journey-heading"><span class="eyebrow">IN FOCUS</span><h2 id="journey-title">'+j(d.title)+'</h2><p>'+j(d.deck)+'</p><nav aria-label="'+t('写真展示の見どころ','Highlights in the photo story')+'">'+labels+'</nav></header>'+frames+'</section>'};
}
