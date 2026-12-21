const kew=['Royal Botanic Gardens, Kew','https://www.kew.org/read-and-watch/the-wardian-case-a-history-of-plant-transportation'];
const penn=['Penn State Extension','https://extension.psu.edu/creating-a-closed-terrarium'];
const msu=['Mississippi State University Extension','https://extension.msstate.edu/publications/how-design-closed-system-terrarium'];
const uf=['University of Florida IFAS Extension','https://ask.ifas.ufl.edu/publication/mg356'];

export const mossColumns={
 'how-it-works':{
 title:['苔テラリウムの仕組み｜なぜ瓶の中で育つ？','How a Moss Terrarium Works: Water, Light and the Lid'],
 heading:['ガラス瓶の中では、小さな雨が降る。','A little rain falls inside the glass.'],
 link:['苔テラリウムの仕組みと歴史','How a moss terrarium works'],
 lead:['ふた付きの瓶で水やりが少なくて済むのは、水が消えずに容器の中を巡るから。土や苔の表面から蒸発した水は、ガラスの内側で水滴になり、また土へ戻ります。','A lidded terrarium needs less watering because water keeps moving around inside. Moisture evaporates from the substrate and moss, condenses on cooler glass, then falls back as droplets.'],
 photo:'moss-terrarium-large',alt:['ガラス瓶の中に苔とシダを配した小さな風景','A small landscape of moss and ferns inside a glass jar'],
 sections:[
  [['朝の曇りは、瓶の中の天気','A misty morning inside the jar'],['置いたばかりの頃は、同じ瓶を朝と午後に眺めてみてください。ガラスの一部にうっすら霧がついて、時間がたつと晴れることがあります。毎日同じ量を吹きかけるより、ガラスと土の両方を見てから手を入れるほうが、瓶ごとの違いをつかめます。','Look at the same jar in the morning and again in the afternoon. Part of the glass may mist up, then clear. Instead of spraying the same amount every day, check the glass and the substrate before deciding what to do.']],
  [['ふたは水を逃がしにくくする。光は別に必要','A lid conserves water. It cannot replace light.'],['置き場所は明るい日陰が出発点。直射日光が当たるとガラス容器の中は熱がこもりやすく、逆に暗い棚の奥では光が足りません。水が巡る仕組みも、温度や光まで自動で整えてはくれません。','Start in bright, indirect light. A glass jar can heat up in direct sun; deep inside a dark shelf it may not get enough light. Recycling water does not regulate temperature or provide the light needed for growth.']],
  [['もとは、海を渡る植物のための箱','From a forgotten bottle to plants at sea'],['1829年、ロンドンの医師ナサニエル・バグショー・ウォードは、蛾の蛹を観察するための瓶の中でシダが育つのを見つけました。この発見から生まれたガラス箱は、のちに船で生きた植物を運ぶために使われます。机に置ける小さな森と、大洋を渡った植物の箱は、外へ逃げる水を減らすという同じ工夫でつながっています。','In 1829, London doctor Nathaniel Bagshaw Ward noticed a fern growing in a bottle meant for observing a moth chrysalis. The glazed case that grew out of the discovery was later used to transport living plants by sea. The principle linking a forest on your desk and those travelling cases is simple: let less water escape.']]
 ], sources:[kew,penn,msu], cta:['自分の部屋に森を置いてみる','Try a forest in your room','#moss-room']
 },
 'care':{
 title:['苔テラリウムの育て方｜結露・水やり・カビの見分け方','Moss Terrarium Care: Condensation, Watering and Mold'],
 heading:['霧吹きの前に、ガラスと土を見る。','Before you mist, look at the glass and the soil.'],
 link:['結露・水やり・カビの見分け方','What condensation, dry soil and mold can tell you'],
 lead:['薄い曇りと、一日中ガラスを伝う大粒の水滴では、対処が違います。ふた付きの苔テラリウムは、日数ではなく「ガラス・土・苔」の三つを見て手入れを決めます。','A little mist calls for a different response from heavy drops running down the glass all day. With a lidded moss terrarium, let the glass, substrate and moss guide you rather than watering to a calendar.'],
 photo:'moss-terrarium-variant-2',alt:['ガラス容器に苔を配した展示作例','An editorial example of moss arranged in a glass container'],
 sections:[
  [['薄く曇って、あとで晴れる → まず観察','Light fog that later clears → watch first'],['苔や土がしっとりして水たまりがなければ、まず何も足しません。結露の出方は気温にも左右されます。ガラスが透明だからという理由だけで水を足さず、土の表面まで確認します。','If the moss and substrate still look moist and there is no standing water, hold off. Temperature also affects condensation. Clear glass is not, on its own, a reason to add water.']],
  [['大粒の水滴が続く → 水を足さずに換気','Heavy droplets persist → let moisture escape'],['水滴が流れ続けたり、底に水がたまったりするなら、霧吹きはお休み。直射日光を避けた場所でふたを一時的に開け、たまり水が見えれば取れる分をスポイトなどで除きます。次はガラスと土がどう変わったかを見てから。','If droplets keep running or water pools at the bottom, stop misting. Open the lid briefly away from direct sun and remove reachable standing water with a dropper. Then recheck both the glass and the substrate.']],
  [['土の表面も乾く → 少し足して、待つ','Dry substrate as well → add a little and wait'],['ガラスに曇りが出ず、土の表面と苔も乾き始めていたら、少量ずつ湿らせて様子を見ます。底が濡れたまま一部だけ色が変わるなら、水不足と決めつけず、まず置き場所の熱や光も確かめましょう。','If the glass stays clear and the surface and moss are beginning to dry, moisten them a little at a time. If part of the moss changes colour while the base stays wet, check the light and heat before assuming it needs more water.']],
  [['白いものが伸びる → 水滴とは別に見る','A spreading white patch → look beyond condensation'],['土や枯れ葉の上で綿毛状の白い部分が広がるなら、カビの可能性があります。落ち葉など目に見える傷んだ素材を取り除き、過湿なら換気します。白さや茶色さだけで原因を断定せず、どこから広がったか、土が濡れているかも見ます。','A fuzzy white patch spreading over soil or dead leaves may be mold. Remove visible decay and ventilate if the jar is too wet. Colour alone is not a diagnosis: look at where the change starts and whether the substrate stays wet.']]
 ], sources:[penn,msu], cta:['苔の景色を見比べる','Compare three moss landscapes','#styles']
 },
 'containers':{
 title:['苔テラリウムの容器の選び方｜ふた付き・オープン・キットを比較','Moss Terrarium Containers: Lidded Jars, Open Bowls and Kits'],
 heading:['最初の一瓶は、見た目より「口の広さ」。','For your first jar, start with the opening.'],
 link:['容器とキットの選び方','How to choose a container or starter kit'],
 lead:['初心者が湿度を好む苔を育てるなら、まず透明で口が広く、取り外せるふたがある容器から。石を置き直すときも、余分な水を抜くときも、手やピンセットが底まで届くかで扱いやすさが変わります。','For a first project with moisture-loving moss, start with a clear, wide-mouthed container with a removable lid. Check whether your hand or tweezers can reach the bottom: it matters when moving a stone as much as when taking out excess water.'],
 photo:'moss-terrarium-making',alt:['ガラス容器の中の苔を道具で整える作業風景','An editorial image of tools arranging moss inside a glass container'],
 sections:[
  [['ふた付きの広口瓶｜一本目に向く','Wide-mouthed lidded jar: a good first choice'],['湿度を保ちやすく、手直しもしやすい形。買う前に、使いたい石が口を通るか、ピンセットを入れて底の隅まで届くか、ふたを外して換気できるかを確認します。透明な空き瓶が条件を満たすなら、新しく買う必要はありません。','This shape keeps moisture in and is easy to adjust. Check that the stone fits through the mouth, tweezers can reach a back corner, and the lid lifts off to allow ventilation. A clean jar you already own works if it passes those checks.']],
  [['ふたなしの浅い器｜手を入れやすいが、乾きやすい','Open shallow bowl: easy access, faster drying'],['上から眺める庭には向きますが、水分は逃げやすくなります。使う苔がその環境に合うかを先に確認し、ふた付き用の手入れをそのまま当てはめないこと。乾燥を好む多肉植物と、湿度を好む苔を同居させる前提では考えません。','A shallow bowl gives you a good overhead view but loses moisture more readily. Choose moss that suits those conditions and do not follow the same care routine as a lidded jar. Avoid assuming moisture-loving moss and dry-loving succulents belong in the same setup.']],
  [['細口ボトル｜二本目の楽しみに','Narrow bottle: try it as a second project'],['シルエットはきれいでも、石を回す、苔を押さえる、枯れた葉を拾うといった手入れが難しくなります。あえて選ぶなら、先に空の瓶で試し、奥へ置いた小石をつまんで戻せるか確かめます。','A narrow neck can look lovely, but turning a stone, pressing moss into place or removing a dead leaf is harder. Try the empty bottle first: can you place a small stone at the back, then pick it up again?']],
  [['キットを買うなら、「生きた苔」と「同梱物」を確認','Buying a kit? Check for live moss and what is included'],['「モス」は保存加工した装飾素材を指すこともあります。育てたいなら生きた苔か、容器・ふた・用土が入っているかを商品説明で確認。広口瓶やピンセットが家にあるなら、生きた苔と適した用土だけそろえる方法もあります。','“Moss” can mean preserved decorative material. If you want to grow it, make sure it is live and check whether the kit includes the jar, lid and substrate. If you already have a jar and tweezers, live moss and a suitable growing medium may be all you need to buy.']]
 ], sources:[uf,msu], cta:['最初の道具を選ぶ','Choose the tools for your first jar','#gear']
 }
};
