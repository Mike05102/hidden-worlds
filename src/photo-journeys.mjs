import {existsSync} from 'node:fs';
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=(file,width,height,author,license,licenseUrl,sourceUrl,alt)=>({file:file+'.webp',width,height,author,license,licenseUrl,sourceUrl,alt});
const W=(file,width,height,author,ver,filename,alt)=>P(file,width,height,author,'CC BY-SA '+ver,'https://creativecommons.org/licenses/by-sa/'+ver+'/','https://commons.wikimedia.org/wiki/File:'+filename,alt);
const scene=(id,label,title,copy,photo)=>({id,label,title,copy,photo});
export const photoJourneys={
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
  return '<article class="journey-frame'+(portrait?' journey-portrait':'')+'" id="'+s.id+'">'+media+'<div class="journey-copy"><span class="eyebrow">0'+(i+1)+' / '+j(s.label)+'</span><h3>'+j(s.title)+'</h3><p id="'+s.id+'-description">'+j(s.copy)+'</p>'+(p.illustration?'<small>'+t('参考イメージ（生成画像）','Illustrative image (AI-generated)')+'</small>':'')+'</div></article>';
 }).join('');
 return {label:all.some(s=>s.video)?t('走る風景を見に行く','See the railway in motion'):t('写真で見に行く','Explore the photo story'),photos:[r.photos[0],...all.map(s=>s.photo)],render:'<section id="try-it" data-atlas-spread data-photo-journey="'+r.slug+'" class="section photo-journey journey-'+d.tone+'" aria-labelledby="journey-title"><header class="journey-heading"><span class="eyebrow">IN FOCUS</span><h2 id="journey-title">'+j(d.title)+'</h2><p>'+j(d.deck)+'</p><nav aria-label="'+t('写真展示の見どころ','Highlights in the photo story')+'">'+labels+'</nav></header>'+frames+'</section>'};
}
