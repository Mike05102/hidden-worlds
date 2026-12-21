const r={
 stamp:['Tombow：消しゴムはんこの実演','https://blog.tombowusa.com/2020/02/13/diy-birthday-stamp-tutorial/'],
 press:['Museums Victoria：Letterpress Printing','https://collections.museumsvictoria.com.au/articles/1323'],
 kin:['Japan House London：Kintsugi','https://www.japanhouselondon.uk/read-and-watch/kintsugi/'],
 clay:['Creative Paperclay：素材と使い方','https://www.paperclay.com/creative-paperclay.html'],
 wire:['Calder Foundation：Wire Sculpture','https://calder.org/works/wire-sculpture/wire-sculpture-by-calder-1928/'],
 dry:['武蔵野美術大学：Drypoint','https://art-design-glossary.musabi.ac.jp/drypoint/'],
 stereo:['Library of Congress：Stereograph Cards','https://www.loc.gov/collections/stereograph-cards/about-this-collection/'],
 nib:['Speedball：Calligraphy Pen Set','https://www.speedballart.com/calligraphy-pen-set/'],
 pin:['Exploratorium：Personal Pinhole Theater','https://www.exploratorium.edu/snacks/personal-pinhole-theater']
};
const O=(slug,name,ref,rows)=>Object.fromEntries(rows.map((x,i)=>{
 const [key,ja,en,lj,le,a,b,c,d,e,f,g,h]=x;
 return [key,{title:[ja,en],heading:[ja,en],link:[ja.split('｜')[0],en],lead:[lj,le],photo:slug+'-large',alt:[name[0]+'の展示作例','An editorial example of '+name[1]],sections:[[[a,b],[c,d]],[[e,f],[g,h]]],sources:[ref],cta:i===0?['展示で作例を見る','See examples in the exhibit','#styles']:['展示で道具を見る','See the exhibit toolkit','#gear']}];
}));
export const objectColumns={
'stamp-carving':O('stamp-carving',['消しゴムはんこ','hand-carved stamps'],r.stamp,[
['mirror-image','消しゴムはんこはなぜ左右逆？｜文字と余白の仕組み','Why eraser stamps print in reverse','版に描いた文字は、押すと左右が反転します。色を付ける面と、白く残す面は別々に決めます。','Letters reverse when stamped. Decide separately what should take ink and what should stay white.',
'まず「F」で確認','Try an F first','非対称の文字を紙に逆向きで描き、鏡で正しく読めたら版に移します。上下左右が似た文字では逆かどうかが分かりにくいからです。','Draw an asymmetric letter backwards on paper. If it reads correctly in a mirror, the orientation is right. Symmetric letters hide the mistake.',
'葉を黒くするか、白く抜くか','A dark leaf or a white leaf?','黒く刷るなら葉を残して周りを下げ、白く抜くなら葉を彫ります。紙の図案に残す面を塗ると、刃を入れる場所を迷いにくくなります。','Leave the leaf raised to print it dark; carve it out to leave white. Shade the raised areas on paper before transferring the design.'],
['first-tools','消しゴムはんこの道具｜版・刃・インクの選び方','Eraser stamp carving tools for beginners','最初は一色、一つの輪郭。工作用の版、版に合う彫刻刀、使う紙に合ったインクから始めます。','Start with one colour and one outline, using a carving block, suitable cutter and ink meant for the paper.',
'細かな文字は二作目に','Try fine lettering later','葉一枚や大きめの花なら、線の細かさより余白を意識できます。版を安定させ、刃が向かう先に反対の手を置かないようにします。','One leaf or a large flower leaves room to think about negative space. Stabilize the block and keep your other hand clear of the cutter’s path.',
'本番と同じ紙を一枚多く','Keep a spare of the same paper','紙の質感でインクの見え方が変わります。本番と同じ紙の端切れを用意して、押す前に色と輪郭を確かめます。','Stock changes how ink looks. Proof on a scrap of the actual paper before stamping the final piece.'],
['patchy-prints','消しゴムはんこがにじむ・かすれるときの直し方','Troubleshoot blurred or patchy stamp prints','版を削り直す前に同じ紙に二回押し、毎回同じ場所に問題が出るかを確認します。','Proof twice on the same stock before recarving. First see whether the flaw occurs at the same spot.',
'余計な点が毎回同じ','The same unwanted dot returns','刷りと版を照らし合わせ、余白に出っ張りが残っていないかを確認します。広い面を彫る前に対応する一点を見つけます。','Match the proof to the block. Find a raised speck that lines up with the dot before cutting away a larger area.',
'輪郭が二重か、色が薄いか','Double edges or pale ink?','二重なら押す途中のずれ、色が薄いならインクのつき方を先に見ます。次の試し刷りで変える条件は一つです。','For doubled outlines, check whether the block slipped. For pale patches, check ink coverage. Change just one condition in the next proof.']
]),
'letterpress':O('letterpress',['活版印刷','letterpress printing'],r.press,[
['raised-type','活版印刷の仕組み｜活字から紙にどう写る？','How letterpress transfers type to paper','活版印刷では盛り上がった面にインクを付けて紙に写します。紙のへこみの深さだけで決まる方式ではありません。','Letterpress prints from raised, inked surfaces. The depth of an indentation is not what defines it.',
'文字と文字の隙間を見る','See the space between letters','同じ文字の見本を二枚並べ、字間と行間だけを比べます。文字の種類が同じでも、版の組み方で読みやすさが変わります。','Compare two proofs of the same letters and look only at spacing. The same type can read quite differently depending on how it is arranged.',
'薄い印象にも細部がある','A light impression can be precise','深く押した部分だけでなく、小さな数字の中の白い部分を見ます。輪郭が読み取れるかが、印刷を見るもう一つのポイントです。','Look past strong impressions to the white counters inside tiny numerals. Their clarity is another way to judge the print.'],
['paper-choice','活版印刷の紙の選び方｜厚い紙と平滑な紙','Choosing letterpress paper: thick or smooth?','手渡すカードか、小さな文字を読ませる紙かで選びます。紙の感触と刷りの読みやすさは別々に確認します。','Choose based on whether the piece is a card to hold or a sheet with small type. Judge feel and readability separately.',
'小さい字の空白を確認','Look at the counters in small type','小さな数字の穴や細線を同じ図案で比較します。好きな手触りでも、つぶれて読めないなら別の見本を見ます。','Compare enclosed spaces and fine lines on the same design. A pleasant feel is no help if the lettering fills in.',
'横から当たる光で見本を見る','Try a sample in side light','カードを傾け、影の出方と裏の見え方を確認します。紙をまとめて買う前に工房の見本を一枚ずつ比べる方が確実です。','Tilt the card to check shadows and the reverse. Compare individual studio samples before ordering stock in bulk.'],
['type-and-plates','金属活字・木活字・樹脂版の違い｜活版印刷入門','Metal type, wood type and polymer printing plates','既存の文字を一つずつ組むか、自分の図案を一枚の版にするかで、工房に尋ねることが変わります。','Ask the studio different questions depending on whether you want to set existing type or print your own artwork from one plate.',
'活字箱を先に見る','Look in the type case first','木活字や金属活字を借りるなら、欲しい文字の種類と数を聞きます。大きな文字は使いたい紙面の幅にも収まるか確認します。','Ask which letters and quantities are available. Make sure large type fits the usable page width.',
'図案なら細線と余白を相談','Discuss thin lines and gaps for artwork','樹脂版を扱う工房なら、ロゴの細線と小さな抜きが残るかを入稿前に相談します。初めの一枚は工房体験でも十分に違いが見えます。','For a polymer plate, check whether fine outlines and tiny gaps will survive. A supervised workshop is enough to compare the approaches.']
]),
'kintsugi':O('kintsugi',['金継ぎ','kintsugi'],r.kin,[
['lacquer-and-gold','金継ぎとは？｜漆の接着と金の線','What is kintsugi? Lacquer and the visible gold seam','伝統的な金継ぎでは漆を使って器を直し、修理線を金粉などで仕上げます。金色は修理の材料や用途を示す印ではありません。','Traditional kintsugi uses urushi in repair and may finish the seam with gold powder. Gold colour does not tell you how the piece can be used.',
'光るところと曲がるところ','See what shines and where the line turns','修理の線が器の縁に沿うか、模様を横切るかを見ます。同じ金色でも器の地色と光の向きで表情が変わります。','Notice whether the seam follows the rim or cuts across the pattern. Glaze colour and light change how the seam reads.',
'思い入れのある器は工房へ','Ask a studio about a cherished piece','接着してからでは状態を判断しにくくなる場合があります。器全体と破片の写真を撮り、何に使いたいかも先に伝えます。','An added adhesive can complicate assessment. Photograph the vessel and fragments and explain how you hope to use it.'],
['studio-or-kit','金継ぎ初心者は教室かキットか｜本漆と装飾の違い','Kintsugi for beginners: a studio or decorative kit?','初めに使うのは大切な器ではなく練習材。漆そのものを学びたいなら、未硬化の漆の安全な扱いを教える工房で始めます。','Practice on a spare piece, not a cherished vessel. A suitable studio can teach safe handling of uncured lacquer.',
'飾る器か、使う器か','Display or functional use?','飾るなら線の太さや輝き方を作例で見ます。食器に戻したい場合は、状態と材料が用途に合うか、先に専門家へ相談します。','For display, compare the width and shine of sample seams. For food use, ask a specialist whether the condition and materials suit that use.',
'本漆と樹脂は光だけで見ない','Do not judge the material by its shine','材料と使用上の注意が明記されたものを選びます。未硬化の漆は皮膚に影響することがあるため、家庭で試す前に取り扱いを学びます。','Look for clearly identified materials and restrictions. Uncured lacquer can affect skin; learn appropriate handling before home use.'],
['food-use','金継ぎした器は食器に戻せる？｜工房に確認すること','Can kintsugi-repaired tableware be used for food?','材料が分からない補修や装飾専用の器は、食べ物を入れない飾り用として扱います。確認は材料名だけで終わりません。','Keep unknown or decorative-only repairs out of food service. A material name alone does not establish suitability.',
'使い方を具体的に伝える','Describe how you actually use it','熱い汁物を入れるか、洗い方は何かも工房に伝えます。実際の使い方に適することを判断できなければ、食器に戻しません。','Tell the studio whether the vessel will hold hot soup and how it will be washed. If suitability for that use is unknown, keep it for display.',
'古い補修の履歴がなければ','If you cannot trace an old repair','見える金色だけでは接着に使った材料も補修の状態も分かりません。器を棚に置いて線を眺めることも、残し方の一つです。','Gold colour cannot identify the adhesive or repair condition. Showing the vessel on a shelf is still a way to keep it in use as an object.']
]),
'paper-clay-miniatures':O('paper-clay-miniatures',['紙粘土ミニチュア','paper-clay miniatures'],r.clay,[
['air-dry','紙粘土とは？｜自然乾燥する工作用粘土の特徴','What makes air-dry paper clay different?','ここで扱うのは自然乾燥と表示された工作用紙粘土です。窯で焼く陶芸用粘土と同じものとして扱いません。','This covers craft paper clay labelled air-dry, not ceramic clay intended for a kiln.',
'平らな作品か、立体か','Choose relief or freestanding form','薄いレリーフは台紙に並べやすく、小さな果物なら色や形を変えて一組にできます。最初は一つの用途を決めます。','A shallow relief fits on a backing card, while miniature fruit can become a set. Choose one kind of result first.',
'乾いたあとの用途を読む','Read instructions for the dry piece','乾く時間、塗装、耐水性は製品によって異なります。湿る場所に置くなら、素材名だけで判断しません。','Drying, painting and water resistance depend on the product. Do not infer suitability for a damp location from a material name.'],
['small-pear','紙粘土で洋梨のミニチュア｜最初の道具と形','Make a tiny paper-clay pear','洋梨一個なら丸い道具と細い筆から。色を塗る前に、下のふくらみと軸の近くの細さを決めます。','For one pear, start with a rounded tool and a fine brush. Establish the broad base and narrow top before painting.',
'写真から比率だけ借りる','Borrow proportions from a photograph','下の幅と全体の高さを先に見ます。粘土を回し、どの方角から見ても丸い玉に見えていないか確認します。','Compare the base width and height first. Rotate the clay to check that it does not look like a ball from another angle.',
'色は乾いた端材から','Test colour on dried scrap','製品の指示で乾かし、端材にまず色を置きます。地色と数個の斑点だけでも、洋梨の形が伝わるかを見られます。','Follow drying directions and test paint on a cured scrap. A base colour and a few speckles are enough to see if the form reads.'],
['cracks-and-detail','紙粘土が割れる・模様が消えるとき｜厚みと押し跡','Fix paper-clay cracks and disappearing relief','乾燥後に割れたのか、作っている途中で押した模様が浅くなったのかを切り分けます。','Separate a dried crack from a pattern that became shallow during shaping.',
'厚い場所だけ割れた','Cracks only in thick spots','同じ粘土で厚みをそろえた小片を作り、説明書の乾燥条件で比べます。一律の時間ではなく厚みと状態を見ます。','Make a small piece of even thickness from the same compound. Use the same recommended drying conditions rather than relying on a universal time.',
'押し跡だけが浅い','The impressed detail looks shallow','細かい模様を足す前に、大きなくぼみを一つだけ押します。横から光を当てると、色と本当の段差を見分けやすくなります。','Try one broad recessed shape before adding small motifs. Raking light separates colour from actual relief.']
]),
'wire-sculpture':O('wire-sculpture',['ワイヤーアート','wire sculpture'],r.wire,[
['drawing-in-space','ワイヤーアートとは？｜カルダーの空間に描く線','What is wire sculpture? Drawing in space with Calder','カルダーのワイヤー作品では、立体の線が人や動物の姿を示します。線のないところも作品の一部として見られます。','Calder’s wire contours suggest people and animals in space. The gaps matter as much as the strands.',
'背中の一本から全体を読む','Read a shape from the line of a back','頭と背の曲線がつながるだけで、面を囲わなくても体が想像できます。線が少ないのに何だか分かる作例を探します。','A curve between head and back can imply a body without enclosing it. Look for recognizable shapes made with very few lines.',
'斜めと影は別の絵','The angle and the shadow are separate drawings','壁と作品に距離があれば、光で影がずれます。正面、横、壁の影を順に見て、線が重なる場所を比べます。','A gap between wall and sculpture lets directional light move the shadow. Compare where contours overlap from the front, side and shadow.'],
['wire-and-pliers','ワイヤーアートの針金とペンチ｜初めの一本','First wire and pliers for wire sculpture','小さな花なら、広い曲線を手で作れる工作用ワイヤーと、細かな丸みを支える丸ペンチから。','For a small flower, choose craft wire you can bend by hand and round-nose pliers for tighter curves.',
'端材で曲がり方を比べる','Compare bends on offcuts','候補が二つなら、小さな輪を作って戻り方と跡を比べます。太さの数字だけでは同じ扱いになるとは限りません。','Bend a small loop in each sample and compare spring-back and marks. Matching diameters do not guarantee matching behaviour.',
'切り口を内側へ収める','Plan to turn the ends inward','切断時は保護メガネを使い、切り口が目や手に向かないようにします。触る作品は端を内へ返す長さも残します。','Wear eye protection when cutting, with the cut end directed away from eyes and hands. Leave room to turn any exposed ends inward.'],
['wall-or-standing','ワイヤー作品を壁掛けか自立にするか｜輪郭と安定','Wall-mounted or freestanding wire sculpture?','壁掛けは正面の輪郭を、自立は斜めからの奥行きも見せられます。線を増やす前に、置き方を決めます。','Wall pieces favour a frontal outline; freestanding work invites angled views. Choose the support before adding more lines.',
'壁掛けでは影の重なりを見る','Check shadow overlap on the wall','離れて見て黒い線が塊になるなら、壁からの距離や光の角度を変えてみます。固定方法は壁の条件に合わせます。','If contours merge when viewed from a distance, change the spacing or light angle. Match the mounting method to the wall.',
'自立は安定した低い面で試す','Test standing work on a low surface','台の端に重さが寄っていないかを確認します。高い棚に移すのは低い場所で傾きやがたつきがないと確かめてから。','Check whether weight sits too close to one edge. Move the piece to a high shelf only after checking for wobble on a stable low surface.']
]),
};
Object.assign(objectColumns,{
'intaglio-drypoint':O('intaglio-drypoint',['ドライポイント版画','drypoint prints'],r.dry,[
['velvety-line','ドライポイントの仕組み｜線が毛羽立って見える理由','Why drypoint prints have a velvety edge','版に直接引いた溝の縁に金属などの「まくれ」ができます。そこがインクを抱え、線の外側を柔らかく見せます。','The point leaves a burr alongside the groove. It holds ink around the cut, creating a soft edge.',
'線の中心と外側を分けて見る','Separate the centre from the edge','定規で引いた線と見比べると、濃い中心の外に淡い帯が見えることがあります。それが、線の太さだけでは説明できない質感です。','Compare the mark with a ruled line. A faint halo around the dark centre explains a texture that line width alone cannot.',
'同じ版の刷りでも変わる','One plate can give different impressions','繰り返し刷るとまくれが摩耗して、縁の柔らかさが弱くなる場合があります。初期と後期の刷りがあれば輪郭から比べます。','As impressions accumulate, the burr can wear. If early and late proofs are available, compare the softness at their edges.'],
['plate-choice','ドライポイント初心者の版選び｜樹脂板か銅版か','Plastic or copper for your first drypoint plate?','最初に確かめるのは価格より、工房のプレスで使える素材と厚みです。体験なら機材一式を用意せず一枚刷れます。','First ask which materials and thicknesses the studio’s press can use. A workshop lets you make a print before buying equipment.',
'樹脂の透明さを生かす','Use transparent plastic to trace','透明な板なら下に置いた葉の輪郭やスケッチを透かして写せます。小さな版から始めると刷りの違いを追いやすくなります。','A transparent plate shows the drawing beneath. A small first plate makes variations easier to see in each proof.',
'銅は手応えと刷りを確かめる','Compare the feel and print of copper','実際の手応えと線を工房で比べます。尖った道具やプレスは指導に沿って扱い、自宅で無理に始める必要はありません。','Compare the feel and printed marks in a studio. Follow guidance for sharp tools and presses rather than setting up at home for a first attempt.'],
['drypoint-or-etching','ドライポイントとエッチングの違い｜版と線の見分け方','Drypoint vs etching: what changes in the plate and line?','ドライポイントは針先で版を直接刻みます。エッチングは露出させた部分を腐食させる工程を使います。','Drypoint marks the plate directly with a point. Etching forms lines by biting the exposed plate.',
'写真の線だけでは決めない','Do not identify the method from a photograph alone','柔らかな線は手がかりになりますが、拭き取りや刷りの条件でも変わります。作品ラベルや制作記録から確かめます。','A soft line is a clue, not proof. Wiping and printing also affect the mark, so use the object label or studio notes.',
'一枚に両方使うこともある','A single print can use both','違う線が同じ画面にあっても、別作品とは限りません。工房の試し刷りや美術館の解説付き見本なら比較できます。','Different marks can share a single sheet. Compare labeled studio proofs or museum examples rather than assuming all marks used one method.']
]),
'stereoscopy':O('stereoscopy',['ステレオ写真','stereoscopic photography'],r.stereo,[
['depth-from-two-views','ステレオ写真の仕組み｜二枚で奥行きが生まれる理由','Why two photographs create stereoscopic depth','右と左の目に少し違う位置からの写真を届けると、手前と奥のずれ方が奥行きの手がかりになります。','Two photographs taken from slightly different positions give each eye a separate view. The relative shift is a cue to depth.',
'柱と遠くの山を見比べる','Compare a post with a distant mountain','二枚で手前の柱が遠い山に対してどう動くかを探します。写真を並べるだけでもずれ方は見えます。','Compare how a nearby post moves against a far mountain between the photographs. The shift is visible even without a viewer.',
'昔のカードの手前にあるもの','Notice the foreground on old cards','風景の手前に柵や枝が入ると、ずれを追う目印になります。史料の二枚を見て、同じ場所で奥行きが出そうな箇所を選びます。','A fence or branch in the foreground gives the shift an easy reference. Pick a spot in an archival pair where depth should stand out.'],
['viewer-and-cards','ステレオスコープの選び方｜ビューアと写真カード','Choosing a stereoscope and its matching cards','最初は対応カードと本体をセットで使えるものが簡単。寸法と並びに加え、左右が本当に別視点かを見ます。','A viewer with matching cards is a simpler first choice. Check format and that the pictures really come from separate viewpoints.',
'同じ写真が二枚では足りない','Two copies of one picture are not enough','左にだけ見える手前の縁などを探します。見た目だけで分からなければ、出品説明や館の記録で立体写真の対になっているか調べます。','Look for a foreground edge revealed in only one view. If uncertain, check the object record rather than assuming any two pictures form a stereo pair.',
'撮る前に見る','View a working pair before making one','まず一組で奥行きがどう見えるかを確かめます。目がつらいときは無理に合わせようとせず、見るのをやめます。','Look at a proven pair before making your own. If viewing feels uncomfortable, stop rather than forcing your eyes to fuse it.'],
['pair-alignment','ステレオ写真が立体に見えない｜左右・高さ・動き','Stereo pair won’t fuse? Check order, height and movement','景色の左右差だけが必要でも、高さや傾きのずれが加わると合わせにくくなります。まず画像同士を見ます。','Height and tilt differences can make a pair harder to match. Check the images before straining to see depth.',
'並びを説明書と合わせる','Follow the documented left and right order','奥行きが裏返って見えるなら左右を確認します。ビューア指定の方式が違う画像は混ぜません。','If depth looks reversed, check the order against the viewer instructions. Do not mix images made for different viewing formats.',
'撮り直すなら静物から','Retake with a still subject','二枚を撮る間に人や車が動くと、その場所は一致しなくなります。動かない物と水平の目印で比べます。','People or cars that move between shots no longer line up. Start with a still subject and a clear level reference.']
]),
'dip-pen-lettering':O('dip-pen-lettering',['つけペンの文字','dip-pen lettering'],r.nib,[
['pointed-vs-broad','つけペンの太い線はどうできる？｜尖筆と平ペン先','How pointed and broad dip-pen nibs change stroke width','柔らかい尖筆は圧で開き、幅のある平ペン先は線を引く方向と刃先の角度で太さが変わります。','A flexible pointed nib spreads under pressure. A broad-edge nib changes width with travel direction and angle.',
'尖筆で二本の引き線','Make two pull strokes with a pointed nib','軽く引いた線の横に、圧を少し加えた引き線を置きます。文字の形ではなく幅だけを比べます。','Put a lightly drawn pull stroke beside one with a little more pressure. Compare the widths before worrying about letters.',
'平ペン先は角度を保つ','Keep a broad edge at a steady angle','ペン先の向きを変えず、進む向きだけを変えて線を引きます。斜めの二本でも違いが見えます。','Keep the nib angle fixed and draw in two directions. Even a pair of diagonal strokes shows the difference.'],
['first-nib-and-ink','つけペン初心者の道具｜ペン先・軸・インクと紙','Dip-pen starter tools: nib, holder, ink and paper','まず書きたい線を一つ決めます。圧で強弱を付けるか、平たい先の向きで幅を変えるかで道具を選べます。','Choose one kind of stroke. Pressure variation and directional width call for different nibs.',
'軸とペン先の適合を確認','Check nib and holder fit','ペン先だけ手に入れても軸に合わない場合があります。互換情報を確認し、指定されたつけペン用インク一つで試します。','A separate nib may not fit your holder. Check compatibility and start with one ink recommended for the system.',
'紙は本番の端でも比べる','Make a sample on your final stock','練習紙と同じ線を、本番用の端切れに一本引きます。輪郭と乾いた跡を確認し、手入れはメーカーの指示に従います。','Draw the same mark on practice stock and a scrap of your final paper. Check the dry edges, and clean the nib as directed by its maker.'],
['ink-flow','つけペンのインクが出ない・にじむときの確認順','Dip-pen ink won’t flow or feathers?','線が途切れる症状と、紙で広がる症状は別です。紙・ペン先・インクを一度に買い替えず、一条件ずつ確かめます。','Interrupted flow and spreading ink are different problems. Check one variable rather than replacing everything together.',
'一画目だけしみになる','A blot appears only on the first stroke','余分なインクを落として端紙へ。反対に出ないときは先の汚れを確認し、説明に沿って洗ってから試します。','Wick off excess ink and try on scrap. If it will not flow, check for residue, then clean the nib as directed.',
'紙の上で線が広がる','The line feathers on the paper','インクとペン先をそろえたまま、紙だけを替えます。片方だけ毛羽立つなら、まず紙を見直します。','With the same nib and ink, draw on two different scraps. If only one feathers, reconsider the paper first.']
]),
'pinhole-camera':O('pinhole-camera',['ピンホールカメラ','pinhole cameras'],r.pin,[
['upside-down-image','ピンホールカメラの仕組み｜像が逆さまになる理由','Why a pinhole camera makes an inverted image','窓の上側から来た光は穴を過ぎて下へ、下側から来た光は上へ届きます。奥のスクリーンでは左右も入れ替わります。','Light from the top crosses the hole to reach the lower screen, and vice versa. Left and right also reverse.',
'穴ではなくスクリーンを見る','Look at the screen, not through the hole','明るい色の室内物を選び、実物の上が箱の奥のどこへ写ったかを目で追います。太陽には向けません。','Choose a brightly lit indoor object and trace where its top goes on the screen. Do not point the device at the Sun.',
'見せる箱と記録する箱','Projection is not the same as recording','スクリーンなら条件が合えばその場で見えます。一枚の写真にするには感光材などの記録手段が別に必要です。','A screen can show the image immediately. Making a photograph requires a separate light-sensitive material or other recording method.'],
['viewer-or-film','投影箱とフィルム式ピンホールカメラ｜最初はどちら？','Pinhole viewing box or film camera: where to start?','その場で光の像を観察するなら投影箱。写真に残すなら、感光材の装填と処理も学べる工房が出発点です。','Choose a box viewer for a live projection, or a class that covers loading and processing for a permanent photograph.',
'投影箱は題材だけ替えられる','Change only the subject in a viewing box','室内の明るい色の物を選び、位置を変えて像がどう見えるかを確認します。撮影用の感光材を準備する必要はありません。','Use a brightly lit indoor object and see how its projection changes with position. No recording material is needed for this comparison.',
'一枚残すなら暗室の体験から','Try a supervised darkroom for a print','撮影の一枚には露光と処理があります。暗室設備のある教室なら、用品を一式買う前に流れを知ることができます。','A print takes both exposure and processing. A class with a darkroom lets you try the sequence before buying a setup.'],
['dim-or-blurry','ピンホールの像が暗い・ぼやける｜穴と光漏れ','Pinhole image too dim or blurry? Check the hole and leaks','穴を変える前に、箱の隙間から光が漏れていないかを確かめます。光漏れでも像の輪郭が見えにくくなります。','Before changing the aperture, check seams for stray light. A leak can wash out an otherwise useful projection.',
'暗さと輪郭を分ける','Compare brightness and sharpness separately','暗ければ観察側の余計な光を減らし、太陽ではない明るい題材を選びます。ぼやける場合は一度に一箇所だけ変えます。','Shade the viewing area and use a bright subject other than the Sun. If edges look soft, change only one factor at a time.',
'大きい穴なら鮮明とは限らない','A larger hole does not guarantee sharpness','穴を広げると光は増えても輪郭が広がることがあります。教材の指定に沿い、見え方を小さな差で比べます。','A larger hole may admit more light while softening edges. Follow the educator’s guide and compare a small change.']
])
});
