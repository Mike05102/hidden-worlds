export const searchTitles={
 'moss-terrarium':['苔テラリウムの作り方｜初心者のキットと結露・カビ対策','How to Make a Moss Terrarium: Beginner Setup and Care'],
 'cyanotype':['青写真（サイアノタイプ）の作り方｜感光紙と葉で始める','How to Make Cyanotypes with Leaves and Sun Print Paper'],
 'suminagashi':['墨流しのやり方｜水と墨でつくる初心者の一枚','Suminagashi for Beginners: Floating Ink and a First Print'],
 'rc-crawling':['RCクローラーの始め方｜初心者の車体選びと岩越え','RC Crawling for Beginners: Choosing a Truck and Reading Rocks'],
 'book-nook':['ブックヌックとは？｜本棚ジオラマのキットと選び方','What Is a Book Nook? Choose a Bookshelf Diorama Kit'],
 'fluorescent-minerals':['蛍光鉱物とは？｜普通の光と暗い展示での見方','What Are Fluorescent Minerals? How to Read an Exhibit'],
 'motorcycle-gymkhana':['バイクジムカーナとは？｜初心者の観戦・講習の選び方','What Is Motorcycle Gymkhana? Watching and Getting Started'],
 'sashiko':['刺し子の始め方｜布・針・糸と最初の模様','How to Start Sashiko: Fabric, Needles and Your First Pattern']
};
const pair=(ja,en)=>[ja,en];
export const queryNotes={
 'moss-terrarium':{
  title:pair('苔テラリウムの作り方','How to make a moss terrarium'),
  lead:pair('初めてなら、底まで手入れしやすい広口の容器と、容器の湿度に合う栽培苔を。石は一つで十分です。','Start with a wide-mouth container you can reach into, cultivated moss suited to its humidity, and one stone.'),
  extra:pair('密閉型で長く結露が残って中が見えない場合は、ふたを外して余分な湿気を逃し、日なたから移します。白いふわふわが増えたら枯れた部分を取り除き、風通しと水分を見直します。','If condensation keeps obscuring a closed jar, air it out to release excess moisture and move it away from direct sun. If white fuzz spreads, remove decaying material and reassess moisture and airflow.')
 },
 cyanotype:{
  title:pair('感光済みの紙で青写真を作る','Make a cyanotype with pre-coated paper'),
  lead:pair('最初は感光済みの紙と乾いた葉で。薬品を自分で混ぜずに、葉の輪郭を写せます。','Use pre-coated paper and a dry leaf to print a silhouette without mixing a coating yourself.'),
  extra:pair('葉の縁がぼやけたら、次の一枚は紙との隙間を減らします。日差しで露光が変わるため、時間は用紙の説明を基準に、同じ葉で二枚試すと違いを見分けやすくなります。','If the edge is blurred, reduce the gap at your next attempt. Sunlight changes exposure, so start with the product instructions and compare two prints of the same leaf.')
 },
 suminagashi:{
  title:pair('水と墨で墨流しをやってみる','Try your first suminagashi print'),
  lead:pair('浅いトレーに水を張り、広がる性質のある墨を筆先で水面に触れさせます。最初は一色で、輪の間隔に集中します。','Fill a shallow tray, touch floating ink to the surface with a brush and watch the spacing of the rings in one color first.'),
  extra:pair('最初の墨がすぐ沈むなら、水面をかき回さず、筆先が表面に触れるだけにして試します。紙を置いた後にこすらず持ち上げ、最初の一枚と二枚目で輪の間隔を見比べます。','If the first mark sinks, try only touching the surface with the brush without stirring the water. Lift the sheet without rubbing and compare ring spacing in your first two prints.')
 },
 'rc-crawling':{
  title:pair('最初のRCクローラーで岩越えを試す','Try a rock crawl with your first RC truck'),
  lead:pair('室内なら小型で低速が扱いやすい完成車から。丈夫な岩や滑りにくい段差を選び、まず転落しない低さで動かします。','For indoors, choose a small ready-to-run truck that can move slowly. Start on low, stable obstacles with no significant drop.'),
  extra:pair('走れなかったら速度よりもラインを変え、一つずつ前輪を置く場所を試します。室内で遊ぶなら、カタログの最高速より車体幅・小回り・充電器の同梱が先です。','If you get stuck, change the line before adding speed. For indoor use, width, turning space and the included charging gear matter more than top speed.')
 },
 'book-nook':{
  title:pair('本棚に合うブックヌックを選ぶ','Choose a book nook that fits the shelf'),
  lead:pair('本棚の幅だけでなく、高さ・奥行き・棚板の前縁を実測。照明付きなら電池ボックスの交換場所も確認します。','Measure height, depth, width and the front lip. With a lit kit, check that you can reach the battery box.'),
  extra:pair('最初のキットは、見せたい窓や扉が一つ決まっていると選びやすくなります。接着剤や電池など、別に必要なものは販売ページで確かめます。','Choose a kit with one window or doorway you actually want to see. Check whether glue, batteries or other tools are sold separately.')
 }
};
export const guideData={
 nature:{title:pair('植物と小さな風景を楽しむ趣味','Hobbies with Plants and Miniature Landscapes'),desc:pair('苔テラリウム、苔玉、押し花。育てるもの、乾かして残すもの、景色を組み立てるものから、自分の部屋に合う入り口を選びます。','Compare terrariums, moss balls, pressed flowers and miniature scenery. Choose a hobby that fits your room and the kind of attention you enjoy.'),lead:pair('緑を育てたいなら苔玉や苔テラリウム。手入れより、季節の形を残したいなら押し花や葉拓。小さな風景が欲しいだけなら、生きた植物を使わないミニチュアでも始められます。','Grow a moss ball or terrarium if you want to care for something living. Press flowers or take a leaf impression to keep a season’s shapes. A non-living miniature is another way to arrange a little landscape.'),order:['moss-terrarium','pressed-flower','miniature-landscape']},
 paper:{title:pair('紙・光・水で始める手作り趣味','Craft Hobbies with Paper, Light and Water'),desc:pair('感光紙でつくる青写真、水面の模様を取る墨流し、本を縫う製本。紙を使う三つの入口と、その先の紙の趣味。','Try cyanotype with pre-coated paper, floating ink with suminagashi, or sewing your own book. Three ways into paper crafts and what to try next.'),lead:pair('出来上がりを待つ実験なら青写真。その場の模様を偶然ごと持ち帰るなら墨流し。毎日のノートにしたいなら製本。まずは一枚、一冊単位で試し、気に入った工程にだけ道具を足します。','Try cyanotype for an exposure experiment, suminagashi for a pattern you can never make twice, or bookbinding for a notebook to use daily. Make one sheet or book first, then buy only for the process you enjoy.'),order:['cyanotype','suminagashi','bookbinding']},
 textile:{title:pair('刺し子・織り・組紐の始め方','Getting Started with Sashiko, Weaving and Braiding'),desc:pair('刺し子、繕い、手織り、組紐。布を直す、糸から布を作る、両手で紐を編む。それぞれに向く道具と最初の一歩。','Explore sashiko, visible mending, hand weaving and braiding. Decide whether to repair cloth, make cloth, or work with strands, then find a first project.'),lead:pair('手持ちの布を直したいなら繕い、同じリズムで針を進めたいなら刺し子。糸の張りで布が変わるのを見たいなら手織り、少ない色で柄を組みたいなら組紐が入り口です。','Choose visible mending to repair a fabric you own, sashiko for the rhythm of stitching, weaving to feel how tension changes cloth, or braiding to build a pattern with a few colors.'),order:['sashiko','visible-mending','loom-weaving']},
 object:{title:pair('ブックヌックと小さな造形の趣味','Book Nooks and Small-Scale Making'),desc:pair('本棚に小さな街をつくるブックヌック、紙粘土のミニチュア、陶器を残す金継ぎ。飾って毎日見たくなる小さな立体を探します。','Build a book nook, shape paper-clay miniatures, or preserve ceramics through kintsugi. Find a project you would actually enjoy seeing on a shelf every day.'),lead:pair('本棚の隙間を使うならブックヌック、小さな食べ物を作りたいなら紙粘土。ものを増やすより手元の器を残したいなら、金継ぎの装飾用途と食器としての用途の違いから考えてみます。','Use a book nook to fill a shelf gap or paper clay to shape tiny food. If you would rather keep an existing bowl than make a new object, start by distinguishing decorative and food-use repairs.'),order:['book-nook','paper-clay-miniatures','kintsugi']},
 optical:{title:pair('蛍光鉱物・結晶・光で遊ぶ趣味','Fluorescent Minerals, Crystals and Optical Hobbies'),desc:pair('蛍光鉱物の暗所展示、ビスマス結晶の段差、ピンホールカメラの上下が逆の像。肉眼では見過ごす違いを観察する趣味。','Explore glowing mineral displays, stair-step bismuth crystals and the inverted view of a pinhole camera. Find a hobby that changes what you notice.'),lead:pair('色が光で変わって見える標本なら蛍光鉱物、角度で表情が変わる標本ならビスマス結晶。自分で光の道筋を確かめたいなら、明るい窓辺を映すピンホール箱から。','Visit a fluorescent mineral display to see colors under different illumination, look at bismuth from an angle for its steps, or make a simple pinhole projection box to follow the path of light.'),order:['fluorescent-minerals','bismuth-crystals','pinhole-camera']},
 motion:{title:pair('操る趣味｜RCクローラーとバイクジムカーナ','Hobbies in Motion: RC Crawling and Motorcycle Gymkhana'),desc:pair('RCクローラーの岩越えとバイクジムカーナの小回り。速さより進む線を読む楽しさを、体験と観戦の入り口から紹介。','Compare RC rock crawling with precision motorcycle riding. Both reward reading a line, but you can start with a tabletop obstacle or a supervised event.'),lead:pair('机ほどの広さでルートを作りたいならRCクローラー。パイロンを回る選手のラインを見比べたいならバイクジムカーナの観戦から。後者の実技は閉鎖コースでの講習を選びます。','Choose RC crawling to build a small course you can control on a tabletop. To watch what a rider does between cones, try a gymkhana spectator session; any riding belongs in a supervised closed-course setting.'),order:['rc-crawling','motorcycle-gymkhana']}
};

import {potential,potentialGroupData} from './potential.mjs';
for(const [group,d] of Object.entries(potentialGroupData)){
 const entries=potential.filter(x=>x.category===group);
 if(entries.length)guideData[group]={...d,order:entries.slice(0,3).map(x=>x.slug)};
}
