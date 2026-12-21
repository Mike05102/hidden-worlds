const text=(ja,en)=>[ja,en];
const plate=(asset,jt,et,ja,en)=>({asset,title:text(jt,et),alt:text(ja,en)});
export const textilePlates={
 sashiko:{
  intro:text('長く着た藍の上着に、白い針目を重ねる。','A line of white stitches on a jacket worth keeping.'),
  deck:text('擦れた袖口に白い線がそろうと、傷んだ場所がいちばん目を引く。まず上着でその変化を見て、次に曲線と格子を見比べてみてください。どちらも、ごく短い一針です。','On worn indigo, neat rows of white stitches turn the cuff into the part you notice first. Look at the jacket, then compare the curves and the grid. Both are built from the same small stitch.'),
  plates:[
   plate('sashiko-variant-3','擦れた袖口が、また着たい場所になる','A worn cuff worth wearing again','折り返した藍色の上着の袖に、細かい白い刺し目が並んでいる','Closely spaced white stitches across the turned-back sleeve of an indigo jacket'),
   plate('sashiko-variant-1','短い針目で、波をつなぐ','Short stitches make the waves','木の上に置いた四角い藍布に、白い点線の半円が重なっている','Square indigo cloth on wood with overlapping semicircles made from white running stitches'),
   plate('sashiko-variant-2','縦と横だけで、十字が現れる','Vertical and horizontal stitches reveal crosses','藍布に短い白い縦横の縫い目が並び、十字の輪郭が繰り返される','Short vertical and horizontal white stitches form repeating cross outlines on indigo cloth')
  ]
 },
 'visible-mending':{
  intro:text('繕い跡まで気に入る、一着に。','A favorite garment, down to the repair.'),
  deck:text('デニムには色の近い四角を、袖口には赤い小さな格子を。穴を隠すだけなら同じ作業でも、糸と布の選び方で、元から知っている服に違う表情が出ます。','A quiet square on denim; a rust-colored grid on a knitted sleeve. Choosing how much color to show makes a familiar garment feel like yours in a new way.'),
  plates:[
   plate('visible-mending-variant-3','ポケットのそばに、小さな花束','A tiny bouquet beside the pocket','濃紺のデニムの胸ポケット上に、白と橙色の小花の手刺繍がある','Small white and orange embroidered flowers above a pocket on dark denim'),
   plate('visible-mending-variant-1','当て布を四角い縫い目で留める','Hold a patch in place with a stitched border','色落ちした青いデニムの上に青い四角い布があり、縁を白い点線が囲む','A blue square patch on faded denim with a light running-stitch border'),
   plate('visible-mending-variant-2','縦横の糸で、袖に小さな格子','A little woven grid on a sleeve','ベージュのニットの袖に赤茶色の細かい四角い補修跡が見える','A small rust-colored grid of woven repair threads on a beige knitted sleeve')
  ]
 },
 nalbinding:{
  intro:text('丸い針一本で、冬の毛糸をつなぐ。','Join winter wool with one blunt needle.'),
  deck:text('茶色い毛糸で、手を入れたくなる、厚い縁をつくる。その布に見える斜めの粒は、針でつないだ糸の輪。白い小片と灰色の布では、輪がどこで重なるかがよく見えます。','Start with the thick edge of a brown wool piece, the kind you want to tuck a hand into. The little diagonal ridges are joined loops. The cream and gray samples bring those crossings close enough to follow.'),
  plates:[
   plate('nalbinding-large','指先で確かめたくなる、厚い毛糸の縁','A thick wool edge you want to feel','濃い茶色の厚い毛糸の輪の手前に、穴の開いた木の針が置いてある','A blunt wooden needle with an eye lies in front of the thick circular edge of a brown wool piece'),
   plate('nalbinding-variant-1','白い試し編みで、斜めの輪を追う','Follow the slanting loops in cream wool','クリーム色の長方形の毛糸の小片の下に、木の針と糸端が置かれている','A cream rectangular wool sample with slanting stitches, a wooden needle and a loose yarn end'),
   plate('nalbinding-variant-2','灰色の毛糸を寄って見る','Look close at the gray loops','灰色の毛糸の輪が密に重なる表面と、木の針を写した接写','Close-up of densely overlapping gray wool loops beside part of a wooden needle')
  ]
 },
 'loom-weaving':{
  intro:text('木枠に張った糸から、飾りたくなる一枚。','From taut threads to a piece worth hanging.'),
  deck:text('窓辺の小さな織機に、黄土色の空と白い山が見えてくる。そこから糸の交わりを見れば、紺と白がつくる市松と斜めの筋にも、違う織り方があると分かります。','A little loom by the window holds an ochre sky and a white mountain. Then look closer: navy and white can form an alternating grid or a diagonal rib, depending on how they cross.'),
  plates:[
   plate('loom-weaving-variant-2','窓辺の木枠に、小さな山を織る','Weave a small mountain by the window','窓辺の卓上織機に、黄土色の空、白い山、深緑の山裾を描いた布が張られている','A tabletop loom by a window holds woven ochre sky, a white peak and dark green foothills'),
   plate('loom-weaving-variant-1','一本ごとに上下を替える、平織り','Plain weave alternates at every thread','木枠に白いたて糸が並び、手前では紺と白の緯糸が市松状に交わる','White warp threads on a wood frame above a navy-and-white alternating interlacement'),
   plate('loom-weaving-variant-3','交点をずらすと、斜めに筋が走る','Stagger the crossings and a diagonal appears','紺と白の斜めの筋が並ぶ四角い織物と、縁から出る白い糸の房','Square of woven cloth with navy-and-white diagonal ridges and a white fringe')
  ]
 },
 kumihimo:{
  intro:text('買った鞄に、手で組んだ色を一本。','Put a color you braided yourself on a favorite bag.'),
  deck:text('紺と金の丸い紐は、机に置くとゆるく曲がる。幅のある平組は、赤と白の矢じりを面で見せます。色を決める前に、紐が丸いか、平たいか、角を持つかを手元で想像してみてください。','A round navy-and-gold cord lies in a gentle curve. On a flat braid, red-and-white chevrons read across the entire face. Before choosing colors, picture which shape you want to feel in your hand.'),
  plates:[
   plate('kumihimo-variant-1','紺と金を巻き込んだ、丸い一本','A round cord with gold spiraling around navy','白い布に置いた細い丸紐に、紺と金の斜めの縞が続く','A slim round cord on pale fabric with navy and gold spiraling bands'),
   plate('kumihimo-variant-2','平たい面いっぱいに、赤い矢じり','Red chevrons fill a flat ribbon','濃い木の上で湾曲する幅広の平紐に赤と生成りの矢じり模様が並ぶ','A broad flat braid curves across dark wood with red and cream chevrons'),
   plate('kumihimo-variant-3','端を横から見ると、角がある','A square braid shows its corners at the end','木の上に置かれた紫と緑の紐の端が、角のある断面を見せている','A purple-and-green braid on wood, its near end showing a square cross-section')
  ]
 },
 temari:{
  intro:text('窓辺に一輪、糸で咲く菊。','A chrysanthemum in thread for the windowsill.'),
  deck:text('遠くからは花に見え、近くでは白から桃色へ渡る糸が一本ずつ見える。球を横に向けて飾れば、星の並びや赤道を一周する帯も、次の模様を考える種になります。','From across the room it looks like a flower. Up close, the strands change from ivory to pink. A star pattern or a simple band around the middle gives the sphere a completely different presence.'),
  plates:[
   plate('temari-variant-1','桃色の花びらが重なる菊模様','Overlapping pink petals form a chrysanthemum','窓辺の木の上に、白から桃色の花びらを重ねた赤い手まりが置かれている','A red temari on a wooden windowsill with overlapping ivory-to-pink chrysanthemum petals'),
   plate('temari-variant-2','球面をたどる緑の星','Green stars lead the eye around the ball','丸い木の台に載る紺色の手まりに緑色の星が繰り返される','A navy temari on a round wood base decorated with repeating green stars'),
   plate('temari-variant-3','花も星もなく、帯だけで見せる','Bands alone can carry the design','生成りの球の中央に濃紺と黄土色の帯が水平に数本巻かれている','Several horizontal navy-and-ochre bands wrap the middle of a cream thread ball')
  ]
 },
 'dorset-button':{
  intro:text('古い上着に、指先で作った小さな車輪。','A little thread wheel for an old coat.'),
  deck:text('無地の上着に車輪一つ、生成りの布に赤い花一輪。輪の中に糸を渡す同じ始まりから、服につけたときの印象まで変えられます。中心より先に、外周の形にも目を向けてください。','One cartwheel against a plain coat; one red flower against linen. Both start with thread on a ring, but they bring quite different details to a garment. Read the rim before looking at the center.'),
  plates:[
   plate('dorset-button-variant-1','上着のボタン穴に、生成りの車輪','An ivory cartwheel beside the coat buttonhole','チャコール色の布のボタン穴のそばに、生成りの糸でスポークを張った丸いボタンがある','Round ivory thread button with open spokes next to a buttonhole on charcoal cloth'),
   plate('dorset-button-variant-2','同じ輪の中を、白い花で満たす','A white flower fills the same kind of ring','麻布の上の赤い輪形のボタンに、白い花びらと赤い花芯が糸で作られている','A red ring button on linen with a white thread flower and small red center')
  ]
 }
};
