import {newExhibits,checkExpansion} from './expansion.mjs';
export const groups={
 nature:["自然を手のひらに","Nature in miniature","苔や葉を、眺めるだけでは終わらせない。","Bring the forest down to tabletop size.","#546747","◉"],
 paper:["紙と光の実験室","Paper & light","光、水、刃。白紙から始まる実験。","Light, water and a blade. Experiments on a blank sheet.","#476184","✳"],
 textile:["糸と布の工房","Thread & cloth","一針、一目。模様が現れるまで。","One stitch at a time, until a pattern appears.","#915b59","✣"],
 object:["小さな造形室","The object room","素材に手を入れ、ひとつのものを形にする。","Turn ordinary materials into singular objects.","#9a7042","◈"],
 optical:["道具と観察","Objects of observation","古い道具や小さな仕掛けで、見方が変わる。","Old instruments and small tricks change what you see.","#70668a","✺"],
  "motion": [
    "走るもの、操る楽しさ",
    "Motion & control",
    "速さだけでは攻略できない、動く趣味。",
    "Moving hobbies that reward more than speed.",
    "#485764",
    "◉"
  ]
};
export const catalog={
 "moss-terrarium":["nature",1,60],"kokedama":["nature",2,60],"leaf-printing":["nature",1,30],"pressed-flower":["nature",1,45],"botanical-drawing":["nature",1,45],"miniature-landscape":["nature",2,90],
 "cyanotype":["paper",1,45],"suminagashi":["paper",1,45],"marbling":["paper",2,60],"bookbinding":["paper",2,60],"paper-cutting":["paper",2,45],"quilling":["paper",1,45],"origami-tessellation":["paper",2,60],
 "sashiko":["textile",1,45],"visible-mending":["textile",1,30],"nalbinding":["textile",2,60],"loom-weaving":["textile",1,60],"kumihimo":["textile",1,45],"temari":["textile",3,90],"dorset-button":["textile",2,60],
 "stamp-carving":["object",2,45],"letterpress":["object",3,90],"kintsugi":["object",3,90],"paper-clay-miniatures":["object",1,60],"wire-sculpture":["object",2,45],"intaglio-drypoint":["object",3,90],
 "stereoscopy":["optical",1,30],"dip-pen-lettering":["optical",1,30],"pinhole-camera":["optical",2,60],"tangram-design":["optical",1,30],
  "book-nook": [
    "object",
    2,
    90
  ],
  "rc-crawling": [
    "motion",
    1,
    30
  ],
  "fluorescent-minerals": [
    "optical",
    1,
    30
  ],
  "motorcycle-gymkhana": [
    "motion",
    3,
    60
  ],
  "bismuth-crystals": [
    "optical",
    1,
    20
  ]
};
export const featured=["moss-terrarium","cyanotype","suminagashi"];
export const custom=[
["moss-terrarium",["苔テラリウム","Moss Terrariums"],["瓶の中に、小さな森をつくる。透明なガラス越しに、葉の隙間まで眺められます。","Build a tiny forest in a jar. The glass makes even the gaps between leaves worth looking at."],["密閉したガラス容器で植物を育てる発想は、植物輸送にも使われたウォードの箱で広まりました。苔テラリウムは、器の中の景色そのものを楽しむ小さな園芸です。","The Wardian case helped popularize growing plants in enclosed glass, including for transport. A moss terrarium treats the miniature landscape as part of the pleasure."],[["密閉ジャー","Closed jar"],["ふたなしの器","Open bowl"],["石を置く風景型","Rock landscape"]],[["広口瓶に湿らせたテラリウム用土を薄く敷く。","Lay moist terrarium substrate in a wide jar."],["苔は買ったものを使い、ピンセットで石のまわりに押さえる。","Use cultivated moss and tuck it around a stone with tweezers."],["直射日光を避け、結露が一日中消えないなら一時的にふたを開ける。","Keep out of direct sun; vent the jar temporarily if heavy condensation lasts all day."]],[["苔テラリウム 初心者 キット","Moss terrarium beginner kit"],["テラリウム ガラス 広口 ふた","Wide-neck lidded terrarium jar"],["テラリウム ロングピンセット","Long terrarium tweezers"]],null,"https://www.kew.org/read-and-watch/how-wardian-case-changed-botanical-world"],
["kokedama",["苔玉","Kokedama"],["鉢を取り去ると、根元が丸い苔の器になります。","Remove the pot and the roots sit inside a soft green globe."],["日本の鉢植え文化を背景に、根鉢を苔で包む形で親しまれています。器の縁がなく、植物の立ち姿をそのまま楽しめます。","This Japanese arrangement wraps a plant’s root ball in moss, leaving the plant’s silhouette free of a pot rim."],[["受け皿置き","Dish display"],["吊り下げ","Hanging ball"]],[["小さな耐陰性の苗を選ぶ。","Pick a small shade-tolerant plant."],["苔玉用土を根鉢の周りに足し、湿らせた苔で包む。","Pack kokedama mix around the roots and wrap with damp moss."],["糸で固定して受け皿へ。植物の性質に合わせて乾き具合を確認する。","Tie with thread and set on a dish. Check moisture according to the plant."]],[["苔玉 作成キット","Kokedama starter kit"],["苔玉 専用土","Kokedama soil"]]],
["leaf-printing",["葉っぱの拓本","Leaf Rubbings"],["色鉛筆を寝かせると、白紙に見えなかった葉脈が浮きます。","Lay a pencil on its side and hidden veins materialize on blank paper."],["表面の凹凸を紙に写す拓本の考え方を植物に応用します。模様の違いを並べると、身近な葉の見分け方が変わります。","Rubbing transfers raised surfaces to paper. Putting leaf rubbings side by side turns an overlooked texture into a way to compare plants."],[["葉脈拓本","Vein rubbing"],["二色重ね","Two-color rubbing"]],[["拾える場所で落ち葉を一枚選び、砂を払う。","Choose a fallen leaf where collecting is allowed and brush off grit."],["葉の裏面を上にして薄紙を重ね、端を固定する。","Lay it vein-side up, cover with thin paper and tape the edges."],["色鉛筆の側面を弱く当て、葉先から葉柄まで写す。","Rub lightly with the side of a pencil from tip to stem."]],[["薄口 トレーシングペーパー","Light tracing paper"],["色鉛筆 やわらかい 24色","Soft colored pencils"]]],
["pressed-flower",["押し花標本","Pressed Flower Specimens"],["春の花を一枚の紙に収め、いつどこで見たかを残します。","Keep a spring flower flat on paper, with a note of where and when you found it."],["植物を押して乾かす方法は植物標本の基本でもあります。趣味では花の色や輪郭を残し、小さな記録をつくります。","Pressing and drying is a standard herbarium method. At home, the attraction is preserving a small record of a flower’s color and silhouette."],[["花の標本カード","Specimen cards"],["葉の組み合わせ","Leaf compositions"]],[["購入花から薄い花びらを一輪選ぶ。","Choose a thin-petaled flower from purchased stems."],["吸水紙と段ボールで挟み、均等に圧をかける。","Sandwich it in absorbent paper and cardboard, then apply even pressure."],["湿れば吸水紙を替え、完全に乾いてから日付入り台紙に貼る。","Change damp paper, and mount on a dated card only when fully dry."]],[["押し花 初心者 プレスキット","Flower press kit"],["押し花 乾燥シート","Flower press blotting paper"]]],
["botanical-drawing",["ボタニカルアート","Botanical Drawing"],["葉の縁のギザギザを描くと、植物の名前を知らなくても見比べられます。","Draw the teeth along a leaf edge and you can compare two plants before you know their names."],["植物図譜は識別に役立つ特徴を伝えてきました。趣味でも、全体と特徴を一つずつ記録すると観察が楽しくなります。","Botanical illustrations communicate the features that distinguish plants. A whole specimen and a single close study make a satisfying first page."],[["鉛筆観察画","Pencil study"],["水彩図譜","Watercolor illustration"]],[["スーパーのハーブを一点選び、横に定規を置く。","Choose one supermarket herb and place a ruler beside it."],["葉の外形を薄く取り、葉脈が分かれる位置を記す。","Draw a faint outline and mark where the veins branch."],["葉の裏や茎など、一箇所だけ拡大して添える。","Add a single enlarged study of the leaf back or stem."]],[["スケッチブック 水彩 細目","Hot-press watercolor sketchbook"],["鉛筆 デッサン セット","Drawing pencil set"]]],
["miniature-landscape",["箱庭ジオラマ","Miniature Landscapes"],["親指ほどの小道をつくると、箱の奥が急に遠く見えます。","A path the width of a thumb can make a shallow box look deep."],["ジオラマは展示や模型で空間を伝えてきました。箱庭では遠近を色と素材で作ります。","Dioramas use small models to communicate spaces. In a miniature landscape, colors and materials stand in for depth."],[["山道","Woodland trail"],["小さな町","Pocket town"]],[["名刺サイズの台紙に小道を描く。","Draw a winding path on a card-sized base."],["コルクを丘に見立て、手前ほど粒の大きい素材を置く。","Make hills from cork and use coarser pieces in the foreground."],["木工用接着剤で留め、斜めから照明を当てる。","Fix with craft glue and light from a low angle."]],[["ジオラマ 初心者 素材 セット","Diorama materials kit"],["ジオラマ コルク 土台","Cork terrain base"]]],
["origami-tessellation",["折り紙テセレーション","Origami Tessellations"],["一枚の紙の折り目を繰り返すだけで、光が通る幾何学になる。","Repeated folds in a single sheet turn it into geometry you can hold to the light."],["テセレーションとは隙間のない模様のこと。折り紙では切らずに折りを繰り返して、紙に立体的な模様を作ります。","Tessellations tile a surface without gaps. In origami, repeated folds build a relief without cutting the sheet."],[["正方格子","Square grid"],["三角格子","Triangle grid"]],[["薄めで折り筋が見える20cmの紙を選ぶ。","Choose a 20 cm sheet thin enough to show creases."],["8等分ずつ縦横に折って正方格子をつける。","Precrease an eight-by-eight square grid."],["中央で一箇所だけひねり折りを練習し、透かして線を確認する。","Practice a single twist in the center and hold it to the light to inspect the folds."]],[["折り紙 20cm 薄口","Thin 20 cm origami paper"],["紙 折り筋 フォールダー","Paper folding tool"]]],
["dorset-button",["ドーセットボタン","Dorset Buttons"],["糸で輪を埋めると、服に付けられる小さな織物ができます。","Weave a little wheel of thread that you can sew onto a jacket."],["英国ドーセットで作られてきた糸のボタン。輪に糸を巻き、中心からスポークを作るタイプがよく知られています。","The English county of Dorset has a tradition of thread buttons. A familiar style uses a wrapped ring and radiating spokes."],[["車輪模様","Cartwheel"],["花形","Flower center"]],[["直径20mm程度の輪と刺繍糸を用意する。","Use a ring around 20 mm across and embroidery thread."],["輪を一周かがり、中心を横切るスポークを8本作る。","Cover the ring with stitches, then wind eight spokes across the middle."],["中心を固定し、スポークを順にすくい外側へ織り進める。","Secure the center, then weave around the spokes toward the rim."]],[["刺繍糸 刺繍針 セット","Embroidery floss and needles"],["クラフト リング 20mm","20 mm craft rings"]]],
["paper-clay-miniatures",["紙粘土ミニチュア","Paper Clay Miniatures"],["テーブルの上で、切手ほどの洋梨をつくる。","Make a pear no bigger than a postage stamp."],["身近な紙粘土は乾燥で固まるので、窯なしで小物を作れます。小ささを活かして、同じ題材を少しずつ変えて並べると違いが際立ちます。","Air-drying paper clay makes small objects without a kiln. Set several slight variations of one subject together and the differences become the point."],[["ミニ果物","Tiny fruit"],["レリーフ","Relief tiles"]],[["少量を丸め、先端をつまんで洋梨の輪郭を作る。","Roll a small ball and pinch one end into a pear."],["つまようじで軸の窪みを作り、製品の指示どおりに乾かす。","Indent the stem with a toothpick and dry as directed."],["ちいさな筆で薄く着色し、完全に乾かす。","Apply thin color with a small brush and let it dry fully."]],[["紙粘土 軽量 ミニチュア","Lightweight paper clay"],["造形 ヘラ ミニ セット","Mini sculpting tools"]]],
["wire-sculpture",["針金の線彫刻","Wire Line Sculpture"],["描いた線を、紙から離して立たせる。","Lift a drawn line off the page and make it stand."],["針金の造形は、輪郭だけで形が伝わる面白さがあります。初めてなら、複雑な立体より一筆書きの輪郭から始められます。","Wire sculpture can describe an object with nothing but its outline. A one-line silhouette is an easier starting point than a complex solid."],[["一筆書きの花","Single-line flower"],["立つ輪郭","Standing silhouette"]],[["紙に手のひらサイズの一筆書きを描く。","Draw a palm-sized outline in one continuous line."],["柔らかいクラフトワイヤーを丸ペンチで少しずつ曲げる。","Use round-nose pliers to bend soft craft wire in stages."],["端を丸めて隠し、尾を輪にして台座を作る。","Curl the cut ends inward and loop the tail into a base."]],[["クラフト アルミワイヤー やわらかい","Soft aluminum craft wire"],["丸ペンチ 手芸","Round-nose pliers"]],["切り口でけがをしないよう、保護メガネを使い端を内側に折る。","Wear eye protection and turn sharp ends inward."]],
["intaglio-drypoint",["ドライポイント版画","Drypoint Printmaking"],["彫った線の脇に残る毛羽が、インクを柔らかくにじませます。","The raised burr beside each scratch holds an appealingly soft edge of ink."],["ドライポイントは針で版に直接線を刻む凹版技法です。腐食液を使うエッチングと違い、線の毛羽立ちが印影に現れます。","Drypoint scratches lines directly into a plate. Unlike etching, it uses no mordant; the burr raised by the point changes the printed line."],[["樹脂板","Plastic plate"],["銅版","Copper plate"]],[["初心者向けの樹脂板で小さな葉の線を試す。","Try a small leaf design on a beginner plastic plate."],["版画用インクを溝に入れ、表面を拭く。","Work printmaking ink into the lines and wipe the surface."],["教室でプレスを使い、試し刷りを一枚取る。","Use a studio press to pull one proof."]],[["ドライポイント 版画 セット","Drypoint starter set"],["ドライポイント 樹脂版","Plastic drypoint plate"]],["針を扱う際は版を固定し、装置は教室の指示に従う。","Secure the plate and follow studio instructions for the press."]],
["stereoscopy",["立体写真・ステレオスコープ","Stereoscopic Photography"],["ほぼ同じ写真が二枚ある。重なった瞬間に奥行きが生まれる。","Two almost identical photos suddenly turn into one image with depth."],["左右の目の見え方の差を利用する立体写真は、観光地や風景を楽しむ家庭向けの見世物にもなりました。","Stereo photographs use the difference between left- and right-eye views. Viewers once brought landscapes and distant places into the home."],[["平行法のペア","Parallel-view pair"],["カード式ビューア","Card viewer"]],[["動かない物を机に置いて水平に一枚撮る。","Take a level photo of a still object on a table."],["スマホを数センチ横にずらし、高さを変えずに撮る。","Shift the phone a few centimeters sideways without changing its height."],["同サイズにそろえて左右に並べ、対応するビューアで見る。","Match the sizes, put the images side by side and use a compatible viewer."]],[["ステレオスコープ ビューア 写真","Stereo photo viewer"],["スマホ 三脚 小型","Mini phone tripod"]]],
["dip-pen-lettering",["つけペンの文字工芸","Dip Pen Lettering"],["筆圧を抜くと髪の毛ほど細く、下ろすとインクの帯が伸びる。","Release pressure and the line turns hair-thin; press gently and it opens into a ribbon."],["つけペンはペン先をインクに浸して書く道具です。尖った柔らかいペン先と平たいペン先では、線の太さの作り方が異なります。","A dip pen replenishes its ink from a bottle. A flexible pointed nib and a broad nib make contrast in different ways."],[["尖筆","Pointed pen"],["平筆ペン先","Broad-edge nib"]],[["練習用ペン先とにじみにくい紙を選ぶ。","Pair a beginner nib with bleed-resistant paper."],["ペン先を浅く浸し、上向きの細線と下向きの太線を試す。","Dip shallowly and practice thin upstrokes and thicker downstrokes."],["同じ文字を5回書き、使い終えた先端を水で洗って乾かす。","Write the same letter five times, then clean and dry the nib."]],[["つけペン カリグラフィー 初心者 セット","Dip pen calligraphy starter kit"],["カリグラフィー 練習紙","Calligraphy practice paper"]]],
["pinhole-camera",["ピンホールカメラ","Pinhole Cameras"],["レンズなし。小さな穴一つで、机の上に外の景色が映る。","No lens: a single tiny hole brings the view outside into a box."],["暗い箱の穴を通った光が逆さの像を作るカメラ・オブスクラの原理を使います。撮影用キットではその像を感光材に記録できます。","A pinhole uses the camera-obscura principle: light passing into a dark box forms an inverted image. A photographic kit can record it."],[["投影を観察する箱","Projection box"],["撮影するピンホール","Photographic pinhole"]],[["遮光した箱の片面に小さな穴を設け、反対側に半透明紙を置く。","Make a small hole on one side of a light-tight box and put translucent material opposite."],["箱を明るい建物の方へ向け、像の上下を確認する。","Point at a bright building and check which way up the image appears."],["次は市販キットを使い、露出時間を一回ずつ記録する。","For photographs, try a kit and record each exposure time."]],[["ピンホールカメラ 工作キット","Pinhole camera kit"],["トレーシングペーパー 工作","Tracing paper for models"]],["太陽へ向けて穴をのぞかない。","Never look at the Sun through the hole."]],
["tangram-design",["タングラム造形","Tangram Design"],["正方形の七つの断片が、鳥にも帆船にもなる。","Seven pieces of a square become a bird, a sailboat, or something nobody has named."],["中国に由来するシルエットパズルです。解くだけでなく、他の人が解ける輪郭を設計するのも遊び方です。","This silhouette puzzle originated in China. Creating a shape that others can reconstruct is a different challenge from solving one."],[["シルエット問題","Silhouette puzzle"],["オリジナル輪郭の作図","Original silhouette design"]],[["七枚のセットを用意し、説明書の正方形を一度組む。","Make the square once with all seven pieces."],["重ねずに鳥の形を作り、外周を紙に写す。","Make a bird without overlaps and trace its outline."],["別の人に輪郭を渡し、難しすぎる箇所だけ手がかりを残す。","Give the outline to someone else and leave one clue for the hardest spot."]],[["木製 タングラム 7ピース","Wooden seven-piece tangram"],["工作 方眼紙","Grid paper"]]]
];

checkExpansion(groups,Object.keys(catalog));
for(const r of newExhibits){catalog[r.slug]=[r.group,r.difficulty,0];custom.push([r.slug,r.name,r.intro,r.story,r.variants,r.steps,r.gear,r.safety||null]);}

import {potential,potentialGroups} from './potential.mjs';
for(const r of potential){
 if(Object.hasOwn(catalog,r.slug))throw Error('Duplicate potential exhibit '+r.slug);
 groups[r.category]=potentialGroups[r.category];
 catalog[r.slug]=[r.category,2,0];
 custom.push([r.slug,r.name,r.intro,r.history,r.types.map(x=>x.name),[],r.gear.map(x=>[x.keyword,x.name[1]]),null]);
}
