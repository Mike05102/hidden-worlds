// Each instrument uses local media or a procedural material, without a network service.
const instruments = {
 'ceramics-handbuilding': [
  ['指の跡を残して、片口に。','Pinch a pouring lip'],
  ['鉢の縁を一か所、外へ引いてみよう。内へ押すとくぼみます。下のボタンでも右端に注ぎ口を作れます。','Pull one part of the rim outward. Push in to leave a dent. The button below draws out a lip on the right.'],
  ['朝のミルクを注ぐたび、親指を当てた場所が分かる。教室で焼ける土を少しもらい、ヘラを買う前に指で作った二つの口を見比べよう。','Every pour at breakfast brings your thumbprint back into view. Ask a studio for a little clay they can fire. Compare two lips made with just your fingers before buying a rib.']
 ],
 'fountain-pen-collecting': [
  ['同じ署名を、三つのペン先で。','One signature, three nibs'],
  ['指で書いてペン先を替えると、同じ筆跡を描き直します。幅広のスタブで、線が細くなる向きを探して。','Write with a finger and switch nibs to replay the same path. Find the direction that gives the thinnest stroke with a broad stub.'],
  ['友人に渡す短いカードと、手帳の小さな日付。どちらに使う？ 普段の紙を店に持参して、力を抜いたまま「日」の内側がつぶれない一本を試そう。','A card for a friend or tiny dates in a planner? Bring your usual paper to the shop and look for a nib that keeps the loops in a small “e” open under a light touch.']
 ],
 'miniature-dollhouse': [
  ['壁紙の一輪を何ミリにする？','How big is a flower on the wall?'],
  ['奥の壁を張り替えよう。実物での花の間隔を決め、同じ印刷を別の縮尺に移すと、ベッドとの釣り合いはどうなる？','Repaper the back wall. Set the spacing of life-size flowers and change the print scale. How does the pattern sit beside the bed?'],
  ['家族が覚えていた昔の子ども部屋の花柄。1/12の部屋なら、実物の12 cmが紙の上で1 cmになる。家具を買う前に方眼紙で壁一面を試そう。写真は配置の参考で、寸法は仮定です。','Rebuild a bedroom from a family memory. At 1:12, a 12 cm repeat takes just 1 cm on paper. Test it on graph paper before choosing furniture. Room dimensions here are illustrative.']
 ],
 'model-railways': [
  ['最後尾をカーブに止める。','Catch the tail car on the bend'],
  ['発車後、白い最後尾が印に届く少し前に制動。映像の再生速度を徐々に落として止めます。止まるまでの距離を見込める？','Start the film. Brake just before the pale tail car reaches the mark. Playback slows to a stop. Can you allow for the coast?'],
  ['友だちが線路ぎわにカメラを置いた。貨物列車を狙った位置で止めて一枚。最初のセットは低速の調整がしやすいものを、店頭で試してみよう。','A friend has set a camera by the track. Give them a still portrait of the freight train. Try a starter set in the shop and feel how finely its controller handles low speeds.']
 ],
 'model-sailing-ships': [
  ['糸一本に、船の重みを。','The weight of a single stay'],
  ['取り付け位置を選び、糸の余りを減らそう。拡大した船首で、マストから伸びる糸のたるみを放物線で近似します。','Choose an anchor and take up slack. The enlarged bow shows a parabolic approximation of the sag in a line from the mast.'],
  ['棚の船を横からのぞくと、昨日結んだ一本が波打っている。端材と細糸で先に練習しよう。張りすぎると細いマストを曲げてしまう。','At eye level yesterday’s thread bows over the deck. Practise tying fine thread between scraps first. Pulling too hard can bend a delicate spar.']
 ],
 'stained-glass': [
  ['足元に青い光が届くまで。','When blue reaches your feet'],
  ['窓を通る光の角度と広がりを変えて、床に落ちる色を追おう。実物写真から、平らな床への投影を再現した模型です。','Change the angle and softness of light through the window. Follow the colors on the floor in this projection study using a real panel photograph.'],
  ['日曜の午後、廊下に一瞬だけ赤い四角が現れた。まず透明な色フィルムを窓にかざし、家族と時間を決めて光の位置に紙を置こう。ガラス加工は教室で。','A red square appears in the hallway on Sunday afternoon. Hold colored film at the window. Have someone mark the patch with paper and come back an hour later. Learn glass cutting in a class.']
 ],
 'terracotta-figurines': [
  ['衣のひだを光で読む。','Read a fold by its shadow'],
  ['光を横から回し、肩から腕までの粘土の筋をたどろう。写真の明暗差を浅い凹凸とみなす疑似照明で、実測した形状ではありません。','Turn the light and follow the clay folds down the arm. This relief study uses differences in image brightness as texture, so it cannot recover the actual depth.'],
  ['布を一枚肩に掛けて家族にポーズを頼む。最も深いひだを三本だけ、湿った土に丸いヘラで押し、卓上灯を動かして確かめよう。','Ask someone to pose with a cloth over one shoulder. Press just three deep folds into damp clay with a rounded modeling tool and move a desk lamp to inspect them.']
 ],
 'watch-collecting': [
  ['一秒に何歩進む？','How many steps in a second?'],
  ['小秒針を拡大。青い比較針の歩数を変え、黒い針から離れる様子を見よう。青は表示方式の模型で、写真の時計の仕様とは異なります。','Magnify the small seconds dial. Change the beat of the blue hand and watch it leave the black one behind. The added hand illustrates different displays, independent of this antique’s mechanism.'],
  ['朝の待ち合わせで、友人の時計は自分の時計と違う歩き方をしていた。腕を並べて十秒だけ観察しよう。ルーペがあれば目盛の印刷にも寄れる。','At a morning meetup, a friend’s watch steps differently from yours. Put the two wrists together for ten seconds. A loupe also reveals the printing on the scale.']
 ],
 'wheel-pottery': [
  ['土を上げて、首を絞る。','Lift the wall and collar the neck'],
  ['高さを増すと、同じ量の土が細長く伸びます。肩の位置と口の幅を変えて一輪挿しを挽こう。壁厚一定の近似模型です。','Raise the wall to stretch the same clay into a taller, slimmer form. Adjust the shoulder and mouth for a bud vase. The model approximates constant wall thickness.'],
  ['帰り道に買った一輪が、口の広い器では横になる。茎を教室に持って行き、講師にスポンジを借りて、水を取りながら口を少しずつ狭めよう。','A single flower flops sideways in a wide pot. Bring the stem to class. Borrow a sponge to take up excess water as you gently narrow the opening.']
 ],
 'wooden-marquetry': [
  ['一枚の木目から星を切る。','Cut a star from one veneer'],
  ['木目をずらし、隣り合う三角片を裏返そう。実物の家具写真から切り出した模様のどこが、星の中心でつながる？','Slide the grain, then mirror alternate wedges. Which lines meet at the star’s center? The stock here is sampled from a photograph of real furniture.'],
  ['食卓で突板の見本を二枚、鏡のように開く。子どもが蝶を見つけたところで、テープで仮留め。小さなコースターの図案になる。','Open two veneer samples like a book on the kitchen table. A child spots a butterfly in the grain. Tape the pair there and you have a design for a coaster.']
 ],
 'woodturning': [
  ['削った分だけ、細くなる。','Every pass takes wood away'],
  ['横向きの木に上下から指を入れ、軸に沿って動かそう。表裏が一緒に削れます。ボタンでも溝を彫れます。','Approach the horizontal blank from above or below, then move along its axis. Both sides are cut together. Buttons also cut grooves.'],
  ['握りやすい道具の柄を紙になぞり、親指が収まるくぼみを見つける。旋盤を買う前に、保護面を借りられる講習で指導を受けよう。実機の回転部には触れないで。','Trace a comfortable handle on paper and locate the hollow under your thumb. Before buying a lathe, try a supervised class with a face shield. Keep hands clear of moving machinery.']
 ]
};
export function studio(slug,l){
 const rows=instruments[slug];
 if(!rows)return '';
 const t=(j,e)=>l==='ja'?j:e;
 const [title,guide,story]=rows.map(r=>t(...r));
 const rail=slug==='model-railways';
 const photo=['miniature-dollhouse','model-sailing-ships','watch-collecting','stained-glass','terracotta-figurines','wooden-marquetry'].includes(slug);
 return `<section class="section sf-work" data-sf="${slug}" aria-labelledby="sf-caption">
 <div><span class="eyebrow">HANDS ON</span><h2 id="sf-caption">${title}</h2><p>${guide}</p></div>
 <div class="sf-bench" hidden>
 ${rail?'<video muted playsinline aria-labelledby="sf-caption" width="760" height="600" poster="/assets/rail-freight.webp" src="/assets/rail-freight.mp4" preload="none"></video><span class="sf-mark" aria-hidden="true"></span>':'<canvas width="720" height="480" role="img"></canvas>'}
 <div class="sf-knobs"></div><output aria-live="polite"></output>
 ${photo||rail?'<small>'+t('写真・映像を用いた体験用の加工。原作の出典・ライセンスはページ下部に記載。','Interactive adaptation. See original media credits and licenses below.')+(slug==='miniature-dollhouse'||rail?' CC BY-SA 4.0':'')+'</small>':''}
 </div><p>${story}</p></section>`;
}
