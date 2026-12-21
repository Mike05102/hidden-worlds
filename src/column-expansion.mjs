const va=['Victoria and Albert Museum','https://www.vam.ac.uk/articles/cameraless-photography'];
const history=['V&A：Anna Atkinsの青写真 / Anna Atkins’s cyanotypes','https://www.vam.ac.uk/blog/caring-for-our-collections/a-blueprint-for-the-future-cyanotypes-by-anna-atkins'];
const jac=['Jacquard Products：作り方と失敗対策 / Instructions and troubleshooting','https://store.jacquardproducts.com/pages/resources/cyanotype-instructions?product=cyanotype-set'];
const maker=['Rolife：ブックヌックの製品仕様例 / Example book nook specifications','https://www.rolifeonline.com/en-jp/products/rolife-bookstore-book-nook-tgb07'];
const prompt=(ja,en,bodyJa,bodyEn)=>[[ja,en],[bodyJa,bodyEn]];
export const cyanotypeColumns={
 'how-it-works':{
 title:['青写真（サイアノタイプ）の仕組み｜なぜ葉の影は白い？','How Cyanotype Works: Why Leaves Leave a White Silhouette'],
 heading:['紙に残るのは、光が届かなかった場所。','The paper remembers where the light did not reach.'],
 link:['青写真の仕組みとアンナ・アトキンスの歴史','How cyanotype works, from sunlight to Anna Atkins'],
 lead:['サイアノタイプは、紫外線が当たった部分に青い色が生まれる写真技法です。葉やレースが光を遮ったところは水で洗ったあとも淡く残り、カメラなしで輪郭や透け方が写ります。','Cyanotype is a photographic process in which areas exposed to ultraviolet light turn blue. A leaf or piece of lace blocks some of that light. After washing, its silhouette stays pale, with no camera needed.'],
 photo:'cyanotype-variant-1',alt:['青い紙に白い植物の影を写した作例','An editorial example of a pale plant silhouette on blue cyanotype paper'],
 sections:[
  prompt('葉が同じでも、葉脈は同じようには写らない','The silhouette is only half the image','厚い葉は白い形に近づき、透ける葉や薄い花びらには淡い青が残ることがあります。輪郭だけでなく、「どこまで光が通ったか」を見られるのが面白いところ。最初の二枚は同じ葉を置き、一枚だけ葉を紙に密着させて、縁の違いを比べてみてください。','An opaque leaf tends toward a white shape; a translucent leaf or petal can leave pale blue tones. The print records how much light got through. For your first pair, use the same leaf and press it flat against the paper on just one sheet. Compare the edges.'),
  prompt('紙を洗うと、青と白が分かれる','Washing reveals the difference','光が当たった場所では鉄を含む感光剤が反応し、プルシアンブルーが生まれます。洗う工程で未反応の感光剤を落とすと、光を遮った場所との対比がはっきりします。感光済みの紙なら、薬品を混ぜずにこの変化を体験できます。','Light triggers a reaction in the iron-based coating that produces Prussian blue. Rinsing removes unreacted sensitizer, sharpening the contrast. Pre-coated paper lets you see that change without mixing solutions.'),
  prompt('設計図より前に、海藻を記録した人','Before blueprints became familiar, someone printed seaweed','1842年にジョン・ハーシェルが発表した技法を使い、アンナ・アトキンスは海藻を紙に直接置いて記録しました。1843年に刊行を始めた作品では、細い枝分かれまで青い地に浮かびます。写真の古い技法というより、身近なものをよく見るための道具として触れてみると面白くなります。','John Herschel introduced the process in 1842. Anna Atkins placed seaweed directly on coated paper to document its forms, starting publication of her work in 1843. Even fine branching structures stand out against the blue. Try the process as a way to look more closely at ordinary things, not just as a piece of photographic history.')
 ],sources:[va,history,jac],cta:['紙・布・透明ネガの作品を見比べる','Compare paper, fabric and negative prints','#styles']
 },
 'troubleshooting':{
 title:['青写真が薄い・ぼける原因｜露光と水洗いの失敗対策','Cyanotype Troubleshooting: Pale, Blurry or Muddy Prints'],
 heading:['二枚並べると、直す場所が見えてくる。','Two sheets make the problem easier to see.'],
 link:['青写真が薄い・ぼけるときの見直し方','Troubleshoot pale or blurry cyanotypes'],
 lead:['背景が薄いなら露光、輪郭がぼけるなら紙と素材の密着、白いはずの場所が濁るなら遮光とすすぎ。感光済みの紙を使い、同じ日に一つだけ条件を変えると原因を切り分けやすくなります。','Check exposure for a pale background, contact for blurred edges, and both light blocking and rinsing for muddy whites. On pre-coated paper, changing one condition at a time in the same session helps isolate the cause.'],
 photo:'cyanotype-making',alt:['感光紙と植物を机に広げた青写真の作業イメージ','An editorial image of cyanotype materials laid out for printing'],
 sections:[
  prompt('乾いても背景が薄い：まず露光を比べる','Still pale after drying? Compare exposure first.','同じ紙を二枚使い、片方は説明書の目安、もう片方は少し長めに。同じ場所・同じ素材で、水洗いと乾燥もそろえます。空の状態や光源で必要な時間が変わるため、ほかの人の分数をそのまま正解にしません。','On two sheets from the same pack, use the maker’s suggested exposure and a slightly longer one. Keep the location, subject, rinse and drying conditions the same. Light changes with the sky and the source; someone else’s exposure time is not a universal setting.'),
  prompt('輪郭が片側だけぼける：紙から浮いていないか','Only one edge is blurred? Look for a gap.','茎や花びらが浮くと、その隙間へ斜めから光が回り込んだり、風で位置がずれたりします。まず平らな葉に替え、メーカーが推奨する透明板で動かないようにします。逆に縁のにじみを残したいときは、片側だけわざと浮かせて比べるのも手です。','A raised stem or petal lets angled light creep underneath or lets the subject move in a breeze. Try a flat leaf and secure it with a transparent plate recommended for the paper. If you like the softness, try lifting one edge deliberately and compare.'),
  prompt('白い部分が青っぽい：洗う前からの違いを見る','Whites look bluish? Check what happened before the rinse.','葉の一部だけなら、素材が光を通している可能性があります。何も写していない紙の余白までにごるなら、作業中に感光紙を光に当てすぎていないか、説明書どおりにすすいだかを確認します。不透明な紙片も一緒に載せると、光を遮った基準の白が作れます。','If only part of the leaf is bluish, the material may be transmitting light. If a covered margin is also muddy, ask whether the sheet saw extra light during setup and whether it was rinsed as directed. Include an opaque paper strip next time as a reference for a well-shielded white.')
 ],sources:[jac],cta:['一枚目に使う感光紙と道具を見る','Find paper and tools for a first print','#gear']
 },
 'materials':{
 title:['青写真の材料の選び方｜感光紙・布・透明ネガを比較','Cyanotype Materials: Pre-Coated Paper, Fabric and Digital Negatives'],
 heading:['葉を写すか、布を飾るか、写真を青にするか。','Print a leaf, hang fabric or turn a photo blue.'],
 link:['青写真の感光紙・布・透明ネガを比較','Compare cyanotype paper, fabric and negatives'],
 lead:['初めてなら、感光済みの紙と平らな葉だけで始められます。布は飾り方を変えたいとき、透明ネガは手持ちの写真を青で写したいとき。完成後にどう使うかから材料を選びます。','For a first try, all you need to make the image is pre-coated paper and a flat leaf. Choose fabric for a different way to display it, or a transparent negative to print one of your own photographs. Start with what you want to make.'],
 photo:'cyanotype-variant-2',alt:['植物の明るい輪郭が青い布に浮かぶ作例','An editorial example showing pale botanical shapes on blue fabric'],
 sections:[
  prompt('葉のかたちを一枚残す：感光済みの紙','Save one leaf: pre-coated paper','紙のサイズだけでなく枚数を確認。二枚を同じ日に使うと露光の差を比べやすく、残りは説明書の指示に従って遮光して保管します。薬品を溶くセットと、すぐ使える感光紙は別物なので、商品名だけでなく中身の表記を見ましょう。','Check the number of sheets as well as the dimensions. Use two in one session to compare exposure and store the rest away from light as instructed. A kit of sensitizer solutions and a pack of ready-to-use paper are different things, so read what is included.'),
  prompt('形を自由に飾る：感光済みの布','Choose a flexible display: pre-coated fabric','布を使うなら、まず壁にかける小さな一枚から。布のしわは素材と布の間に隙間をつくるため、洗う前の段階で平らに固定できるか確認します。洗濯できるか、どんな洗い方が必要かは、使う布のメーカーの案内を優先します。','A small wall hanging is a good first fabric project. Creases can lift the subject off the cloth, so check that you can hold it flat before rinsing. For laundry and care, follow the specific fabric maker’s instructions.'),
  prompt('自分の写真を写す：透明フィルムのネガ','Print your own photo: a transparency negative','明暗を反転させた画像を、プリンターに合う透明フィルムに印刷します。フィルムと感光紙を密着させて写すため、ネガの大きさが作品の大きさになります。まず白・灰色・黒がしっかり分かれる小さなテスト画像で確認すると、いきなり大判の紙を使わずに済みます。','Reverse the brightness of your image, then print it on transparency film compatible with your printer. In a contact print, the negative determines the image size. Start with a small test with clear white, grey and black areas before using a large sheet.')
 ],sources:[va,jac],cta:['感光紙・布の道具を見る','See paper and fabric tools','#gear']
 }
};

export const bookNookColumns={
 'kit-selection':{
 title:['ブックヌックキットの選び方｜初心者が見るべき5項目','How to Choose a Book Nook Kit: Five Checks for Beginners'],
 heading:['完成写真を閉じて、買う前に五つ見る。','Look past the finished photo. Check five things.'],
 link:['初心者向けブックヌックキットの選び方','Choose a first book nook kit'],
 lead:['初めてのブックヌックは、完成寸法・組み立て方式・小物の数・電源・同梱物の順で比べると選びやすくなります。完成写真が好みでも、自分の本棚と作りたい工程に合うかは別です。','For a first book nook, compare finished dimensions, construction, tiny accessories, power and included supplies. A photo may win you over, but the kit also has to fit your shelf and offer the kind of building you want.'],
 photo:'book-nook-large',alt:['本棚の本の間に小さな通りを差し込んだブックヌック作例','An editorial example of a miniature passage between books'],
 sections:[
  prompt('1｜完成寸法：パッケージではなく組み上がったサイズ','1. Read the finished size, not the box size','幅・高さ・奥行きを本棚の内寸と比較します。奥行きは棚板だけでなく、扉や背板、電池ケースやコードを含めて確認。高さに余裕が薄い棚では、置けても持ち上げて取り出しにくいことがあります。','Compare the finished width, height and depth with the usable shelf space. Check any door, backing panel, battery box or wire. It may fit neatly yet be hard to lift out if there is no room above it.'),
  prompt('2・3｜外枠の組み方と、手で作る小物の数','2–3. Check the shell and the details you make by hand','外枠は差し込み式でも、本・花・看板などを折って貼る工程が残るものがあります。説明書の見本があれば、外枠の作り方に加えて、最後に組む小物を一つ見てください。作る時間を楽しみたいか、灯った景色を早く飾りたいかで選び方は変わります。','A tabbed shell may still require folding and gluing tiny books, plants or signs. If sample instructions are available, look at how the shell goes together and inspect one late-stage accessory. Decide whether you enjoy building the details or would rather get to the finished display sooner.'),
  prompt('4｜照明：点灯より、電池を替えられるか','4. Think about changing batteries, not just turning on the light','LED付きでも電池が別売の場合があります。電池の型、またはUSB給電かを確認し、スイッチや電池ケースが組み上がった後にどこに来るかを先に見ます。本を動かさず点灯したいなら、操作部の位置は完成写真の明るさより大切です。','LEDs do not mean batteries are included. Check the battery type or USB power requirement, and note where the control and battery compartment end up. If you want to switch it on without moving books, the control position matters more than how bright the listing photo looks.'),
  prompt('5｜同梱物：接着剤と防塵カバーは別に見る','5. Check glue and dust covers separately','「材料一式」という表記だけで接着剤・電池・防塵カバーまで入るとは限りません。それぞれ同梱欄と注意書きで確認。前面カバーが要るかは、作例の見え方と、置き場所のほこりのたまりやすさで決めます。','A “complete kit” does not tell you whether glue, batteries or a dust cover is included. Check each against the contents and notes. Decide on a front cover by how you want the scene to look and how dusty the shelf gets.')
 ],sources:[maker],cta:['キットと道具の候補を見る','See kit and tool options','#gear']
 },
 'shelf-fit':{
 title:['ブックヌックの置き方｜棚の寸法と見え方を確認する方法','How to Fit a Book Nook on a Shelf: Depth, Height and Sightlines'],
 heading:['買う前に、本を一冊抜いてみる。','Before buying, take a book off the shelf.'],
 link:['ブックヌックが入る棚の測り方','Measure a shelf for a book nook'],
 lead:['ブックヌックの置き場所は「入るか」「取り出せるか」「奥まで見えるか」の三つで決まります。棚板に収まっても、扉が閉まらなかったり、普段の目線からは入口しか見えなかったりします。','A book nook needs to fit, slide out and show enough of the scene from where you usually look. It can sit on the shelf and still prevent the door from closing or hide the miniature beyond its entrance.'],
 photo:'book-nook-shelf-atlas',alt:['読書椅子のそばの棚で、本の間に灯るミニチュアの路地','A lit miniature alley between books on a shelf beside a reading chair'],
 sections:[
  prompt('幅・高さ・奥行きは、棚の内側を測る','Measure inside, not across the outside','たとえば棚の奥行きが22 cm、候補の完成奥行きが20 cmなら、差は2 cm。背面に出る電池箱や配線の出っ張りが2 cm以上なら、そのままでは収まりません。ガラス扉のある棚は、扉を閉めたときに使える奥行きで比べます。','Suppose the usable shelf depth is 22 cm and the finished piece is 20 cm deep. The remaining 2 cm disappears if a rear battery box or cable needs that space. With a glass door, measure the clear depth with the door closed.'),
  prompt('紙の四角を置いて、取り出す動きを試す','Make a paper footprint and test the way out','候補の幅・奥行きに合わせて紙を切り、本の間へ。前面を背表紙と揃えたあと、指を掛ける余裕があるかを確認します。棚の前に引き出せるだけか、いったん上に持ち上げる必要があるかでも、要る余白は違います。','Cut a piece of paper to the width and depth of the candidate and slide it between your books. Align the front with the spines and see whether you have room to grip it. A straight pull and a lift-and-pull need different amounts of clearance.'),
  prompt('立つ場所から見ると、物語の入口が決まる','Let your normal viewing spot decide the display','上の棚では床のタイルが、下の棚では天井の装飾が見えにくくなります。入口の四角を紙で立て、部屋に入る場所やソファから覗くと、どこが隠れるか想像しやすくなります。気に入った看板や窓が見える棚を選び、光はあとで調整します。','From below a high shelf, you may miss the floor tiles; looking down at a low shelf may hide ceiling details. Stand up a paper frame and look from the doorway or sofa. Pick the shelf where the sign or window you like is easiest to see, then decide on lighting.')
 ],sources:[maker],cta:['路地・古書店・アトリエの見え方を比べる','Compare the alley, bookshop and studio','#styles']
 },
 'lighting':{
 title:['ブックヌックの照明｜LED・電池・USBと昼夜の飾り方','Book Nook Lighting: LEDs, Batteries, USB and Daylight'],
 heading:['部屋を暗くする前に、どこを照らすか。','Start with what you want to light, not with darkness.'],
 link:['LEDと自然光、ブックヌックの照明を選ぶ','Choose lighting for a book nook'],
 lead:['路地の奥の窓を見せたいなら小さな灯り、昼の古書店の質感を見せたいなら部屋の光。LED付きかどうかだけでなく、光の位置と、使うたび点灯しやすいかを確認します。','Light a window at the back to draw the eye down a passage, or use room light to show the texture of a daytime bookshop. Instead of checking only for LEDs, consider where the light lands and how easily you can turn it on.'],
 photo:'book-nook-variant-1',alt:['暖色の灯りがともる本棚の中の小路を表現した作例','An editorial example of a miniature passage with warm lights'],
 sections:[
  prompt('暗い道に窓一つ。光源を見せずに奥を見せる','One lit window can pull the eye into a dark alley','ライトの粒そのものが入口から見えると、奥の棚や看板より光に目がいきます。完成写真は正面だけでなく斜めからも見て、窓や壁が光って見えるのか、LEDの点が見えるのかを比べます。','A visible LED can draw attention away from the back shelf or a sign. Look at angled as well as straight-on kit photos. Do you see light landing on a window and wall, or a bright dot pointing back at you?'),
  prompt('電池かUSBか：棚までの導線で選ぶ','Battery or USB? Start with the shelf location.','電池式はコンセントから離れた棚にも置けますが、交換口に届く配置が必要です。USB式は近くに給電先があり、コードが棚の端まで無理なく通るかを確認。組み立て時はメーカーの指定電源を使い、背板を閉じる前に説明書どおり点灯を確認します。','Battery power works away from an outlet, but you need access to the compartment. For USB, check the nearby power source and cable route. Use the maker-specified power and test the included lights as directed before closing the back.'),
  prompt('昼は自然光のある棚で、暗い場所は点灯前提で','Try room light by day before committing to LEDs','灯りがなくても、斜めから部屋の光が入る棚なら、紙の本や木目の質感が見えます。奥まった棚では、昼でも入口ばかり明るくなることがあります。組む前に棚の隙間に紙の箱を置き、普段の時間帯に奥が見えるか確かめると判断しやすくなります。','A shelf where room light falls at an angle can reveal paper spines and wood grain without LEDs. On a deep shelf, the entrance can look bright while the rest disappears. Put a paper box in the gap and see what you can see at the time of day you usually use the room.')
 ],sources:[maker],cta:['明かりのある作例を見る','See examples with different lighting','#styles']
 }
};
