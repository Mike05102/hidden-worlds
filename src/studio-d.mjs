// Each entry pairs a hands-on prompt with a first project away from the screen.
const works = {
  'asemic-writing': [
    ['知らない文字で、手紙を書く','A letter in a script of your own'],
    ['下の行を指で一筆なぞって、自分の記号を作ろう。上の行で傾きと間隔を変えると、急ぎの伝言にも、静かな祈りにも。','Draw one looping sign on the bottom line. Change its slant and spacing above. Can you turn an urgent note into a quiet prayer?'],
    ['寝る前に細いペンと小さなノートを開き、一日の気分を一行だけ。友達に見せて、どんな声に聞こえるか尋ねると、余白にも調子があると気づきます。','Keep a fine pen and pocket notebook by the bed. Give each day one line. Ask a friend to read the mood aloud and hear how a blank space can change the tone.']
  ],
  'collage-art': [
    ['主役を切り取って、別の場所へ','Give the portrait a new setting'],
    ['古いコラージュから切り出した紙片を動かそう。選んだ一枚が手前に来ます。端を少し重ねて、一つの場面に見せられる？','Drag fragments cut from a historic collage. Each piece comes to the front when touched. Overlap their edges to join two scenes.'],
    ['読み終えた雑誌から、人の視線と行き先を別々に探します。はさみとのりを用意して、家族に行き先を選んでもらうと、旅の絵はがきが一枚できます。','Find a face in one old magazine and a destination in another. With scissors and a glue stick, make a postcard together. Let a family member choose where the gaze leads.']
  ],
  'paper-making': [
    ['光に透かして、薄い場所を探す','Hold a fresh sheet to the light'],
    ['漉き枠の傾きで繊維が片寄る様子を試そう。光を当てて、明るく透ける側に繊維を足せるかな。繊維の密度を描く模型です。','Tilt a mould to redistribute fibers. Switch on the backlight and try to fill the brighter side. This model shows how density affects translucency.'],
    ['小さな漉き枠と吸水布で、古紙から一筆箋を一枚。窓辺で繊維のむらを確かめると、次はどちらの手を低くするか見えてきます。','Use a small mould and absorbent cloth to turn scrap paper into a note. Hold it to the window before writing to a friend. A thin patch tells you which hand to lower on the next lift.']
  ],
  'paper-model-making': [
    ['六面がぴたりと出会うまで','Close the last seam'],
    ['展開図の折り角を動かし、箱を回そう。屋根になる面だけが二つの折り目を通って移動します。','Fold the net and turn the box. Follow the roof panel as it travels around two hinges.'],
    ['机の上の小さな倉庫を厚紙で作るなら、まず定規とインクの出ないボールペンで折り筋を。のりを付ける前に角を合わせる癖が、次の一軒をきれいにします。','Build a tiny warehouse for your desk. Score card with a ruler and a spent ballpoint. Fitting the corners before gluing will make every house on the street a little neater.']
  ],
  'pastel-drawing': [
    ['夜の紙に、粉で光を置く','Dust light onto night paper'],
    ['青の上に白を走らせ、ぼかしで二色の境目をこすろう。色の粒が残る場所と滑らかになる場所を比べます。','Drag white over blue, then rub the join with the blending tool. Compare the flecks of untouched paper with the soft transition.'],
    ['夕暮れの雲を暗い色の画用紙に。ソフトパステル二本と綿棒で、雲の下だけぼかすと光の向きを描けます。粉は吹き飛ばさず、湿った布で回収を。','Draw a cloud at dusk on dark textured paper. With two soft pastels and a cotton swab, soften just the underside to show where the light falls. Wipe dust up with a damp cloth.']
  ],
  'pop-up-paper': [
    ['折り目から街が起きる','Open a city along a crease'],
    ['カードを開き、段の奥行きを変えてください。台紙と平行に動く屋根と、手前に立つ壁を横から追ってみよう。','Open the card and vary the depth of its steps. Follow the roofs and walls as they move parallel to the two halves of the card.'],
    ['二つ折りのカードに、はさみで平行な切り込みを二本。同じ長さで切って内側に折り返すと、誕生日の小さなケーキを貼れる台になります。','Make two equal parallel snips across the fold of a card. Reverse the fold between them to make a platform. Add a tiny paper cake for a friend’s birthday.']
  ],
  'relief-linocut': [
    ['白を彫ると、左右が返る','Carve the light, reverse the print'],
    ['版に指で葉脈やイニシャルを彫り、試し刷りを。どこを彫り残せば黒い線になる？','Cut veins or initials into the block with your finger, then pull a proof. Which ridges need to stay to print a dark line?'],
    ['小さなリノ板で自分の蔵書票を。板を固定して手から離れる方向へ彫り、ローラーで薄くインクをのせます。試し刷りに次の一刀を鉛筆で描くと迷いません。','Make a bookplate on a small lino block. Secure it, cut away from your hands, then roll on a thin film of ink. Sketch the next cut in pencil on the proof before committing.']
  ],
  'urban-sketching': [
    ['東京の夜道を、線だけで歩く','Walk a Tokyo street in ink'],
    ['左右の軒先と道の端を指でなぞり、写真を消そう。数本の線が遠くで集まるだけで、道の奥行きが現れます。','Trace the eaves and pavements on either side, then fade the photograph. See how few converging lines it takes to give the street depth.'],
    ['駅前のベンチで小さなスケッチ帳と耐水ペンを開いてみて。次に同じ道を歩くときは、店先から続くひさしの高さまで目に入ります。','Take a pocket sketchbook and waterproof pen to a bench near the station. On the next walk you may notice exactly where one awning steps down to meet another.']
  ],
  'watercolor-sketchbook': [
    ['水辺の空に、色をにじませる','Let a wash bloom over the lake'],
    ['古い水彩画の上で、空と水面に一滴ずつ。濡れた紙では色が広がり、乾いた紙では縁が残る様子を試せます。','Tap the sky and the lake in this historic watercolor. Try the same drop on damp and dry paper to compare a spreading wash with a defined edge.'],
    ['公園の池で、水彩紙と丸筆一本に青を少し。空を塗ったあとの薄い色を水面に使えば、短い昼休みでも一枚に同じ光を通せます。','At a park pond, bring watercolor paper, a round brush and one blue. Paint the reflection with the pale wash left after the sky. A lunch break is enough to tie both halves together.']
  ],
  'woodblock-printing': [
    ['朱の版を、見当に合わせる','Register the vermilion block'],
    ['茶道具の版画から赤系の色を抜き出した模擬色版です。上下左右に動かして、皿の輪郭に模様を戻そう。','The red tones of this print have been separated digitally. Shift the color block until the pattern sits inside the rim of the dish.'],
    ['年賀状を二色で刷る日。紙の角と片辺を毎回同じ位置に置き、ばれんでこすると、ばらばらだった色が一つの絵になる瞬間を何度も楽しめます。','Print two-color New Year cards. Set a corner and one edge of every sheet against the same guides. Each pass of the baren brings separate colors into a single picture.']
  ],
  'zine-making': [
    ['一枚の紙に、八ページの物語','Eight pages on a single sheet'],
    ['ページを選び、短い言葉を入れよう。面付けに切り替えると、中央を切って折る前の順番になります。','Select a page and write a short line. Switch to the printer’s layout to see where it goes before the central slit and folds.'],
    ['散歩で見つけた八つの音を、コピー用紙とはさみで小さな本に。表紙に一番静かな音を置いて友達に渡すと、次の散歩で耳を澄ましてくれるかもしれません。','Collect eight sounds on a walk. Make a small book with copier paper and scissors. Put the quietest sound on the cover and give it to a friend before their next walk.']
  ]
}

export function studio(slug,l) {
  if (!Object.hasOwn(works,slug)) return ''
  const [title,prompt,project] = works[slug].map(pair=>pair[l==='ja'?0:1])
  const credit = slug==='urban-sketching' ? `<small>Tokyo street by night · <a href="https://commons.wikimedia.org/wiki/File:Tokyo_street_by_night_%289409508965%29.jpg">Maarten Heerlien</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · ${l==='ja'?'縮小・濃度調整・描画':'Resized, faded and overdrawn'}</small>` : ''
  return `<section class="section paperpress" data-paperpress="${slug}" aria-labelledby="press-title" hidden>
    <header><span class="eyebrow">OPEN STUDIO / PAPER &amp; INK</span><h2 id="press-title">${title}</h2><p>${prompt}</p><p class="press-story">${project}</p></header>
    <div class="press-bench"><canvas width="900" height="600" aria-label="${title}"></canvas>
    <div class="press-tray"></div>${credit}</div>
  </section>`
}
