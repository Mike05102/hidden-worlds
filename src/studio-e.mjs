export function studio(slug, l) {
  const t = (ja, en) => l === 'ja' ? ja : en;
  const key = { 'basket-weaving':'basket','block-print-textile':'print','bobbin-lace':'lace','crochet-amigurumi':'bird','cross-stitch':'cross',macrame:'cord','natural-indigo':'indigo','needle-felting':'felt',quilting:'quilt',shibori:'resist','tapestry-weaving':'loom',tatting:'ring' }[slug];
  if (!key) return '';
  const slider = (id,label,min,max,value) => `<label>${label}<input data-knob="${id}" type="range" min="${min}" max="${max}" value="${value}"></label>`;
  const action = (id,label) => `<button type="button" data-act="${id}">${label}</button>`;
  const [title,hint,controls,story] = ({
    basket:[
      t('底を変えずに、口を広げる。','One base, many baskets'),
      t('立て芯を外へ開き、横の段を足してみてください。鍵が取り出しやすいのはどの形？','Flare the stakes, then build up the sides. Which shape lets you scoop out your keys?'),
      slider('flare',t('口の開き','Rim flare'),-35,55,34)+slider('rows',t('横編みの段数','Woven rows'),4,14,9),
      t('帰宅した人の手の大きさに合わせて、玄関の鍵入れを編む。初めは底と立て芯が揃った籐のキットで、一段ごとに縁の幅を測ると、片側の引きすぎに気づけます。','Weave a key tray sized to the hand that reaches for it each morning. Start with a reed kit that includes a base and stakes. Measure across the rim each round to catch one side pulling in.'),
    ],
    print:[
      t('一枚の版で、花畑をずらす。','A garden from one block'),
      t('二版目の赤い花芯を合わせてから、列をずらして白い余白を眺めます。','Register the red centers with the flowers, then stagger the rows and follow the unprinted channels.'),
      slider('offset',t('赤の版ずれ','Red block offset'),-17,17,8)+action('stagger',t('半送りと整列を切り替える','Toggle half-drop')),
      t('友達と一色ずつ担当して弁当包みに押すと、少しのずれが二人の手の記録に。小さな木版と、洗濯する布に使えるインクで端切れに試し、表示どおり定着させます。','Share the two colors with a friend and print a lunch wrap. Small slips show where your hands met. Try a small block on a scrap with washable-fabric ink and follow its setting instructions.'),
    ],
    lace:[
      t('青い一本を、端から端へ。','Follow one blue thread'),
      t('交差で中央の二本、ねじりで左右それぞれの二本を入れ替えます。青を右端に送る順番を探しましょう。','Cross swaps the middle two threads. Twist swaps the two within each pair. Find a sequence that carries blue all the way right.'),
      action('twist',t('ねじり','Twist'))+action('cross',t('交差','Cross'))+action('undo',t('一手戻す','Undo')),
      t('栞の縁に細いレースを添える前に、枕にピンを打ち、木のボビン四本のうち一本だけ糸の色を替えてみる。手が止まっても、その一本が次の道を教えてくれます。','Before edging a bookmark, pin the start on a lace pillow and wind one of four wooden bobbins in a different color. If you lose your place, trace that thread to the last crossing.'),
    ],
    bird:[
      t('一目離すと、誰に似てくる？','One stitch changes a face'),
      t('目の間隔を編み目の数で調整し、くちばしに近い段と遠い段で見比べます。','Space the eyes by counting stitches. Try a row near the beak, then move up and compare.'),
      slider('gap',t('目の中心の間隔（目）','Eye spacing in stitches'),2,10,6)+slider('level',t('目を置く段','Eye row'),5,10,8),
      t('朝、机の上で眠そうにしている小鳥を編む。かぎ針と毛糸に加えて、段の始まりを示すリングがあれば、左右の目を同じ高さに糸で刺しやすくなります。','Crochet a sleepy little companion for your desk. Add a stitch marker to your hook and yarn. Marking each round helps you embroider both eyes at the same height.'),
    ],
    cross:[
      t('糸の十字で、小さな庭を刺す。','A garden in crosses'),
      t('布をタップして十字を刺し、同じ色でもう一度押すと抜けます。矢印キーで移動、空白キーで刺すこともできます。','Tap to stitch, then tap again in the same color to unpick. Or move with arrow keys and stitch with Space.'),
      action('red',t('茜','Madder'))+action('green',t('葉緑','Leaf'))+action('blue',t('紺','Navy'))+action('blank',t('白紙にする','Clear')),
      t('家族の好きな花を一輪だけ、ハンカチの角に。まず升目の大きなアイーダ布と先丸針で、十字の上側の向きを揃えると、窓辺で糸の光が一方向に流れます。','Make a flower for a family member’s handkerchief. Practice on coarse Aida with a blunt tapestry needle. Keep the top arm of every cross facing the same way and watch the light travel across the thread.'),
    ],
    cord:[
      t('ひもを結ばない長さを選ぶ。','Design the gaps between knots'),
      t('平結びの列を交互にずらした壁飾りです。結び目の間を広げ、房がどれだけ残るか見てください。','In this hanging, square knots alternate across rows. Space them farther apart and watch how much fringe remains.'),
      slider('space',t('段と段の間','Row spacing'),22,46,34)+slider('count',t('結ぶ段数','Knot rows'),2,5,4),
      t('ベッド脇の白い壁に、夕日でひし形の影を落とす。棒と柔らかい綿ひもで一列だけ試し、実際に結び目が使った長さを測ってから残りを切ります。','Catch diamonds of evening light on a bedroom wall. Try one row with soft cotton cord on a rod. Measure what the knots used before cutting the remaining lengths.'),
    ],
    indigo:[
      t('空気に触れるまで、青を待つ。','Wait for air to bring out the blue'),
      t('浸す深さを変え、染めと空気にさらす操作を交互に。色の変化を早送りしたモデルです。','Choose a depth, dip and expose to air in turn. This model speeds up the color change.'),
      slider('depth',t('布を浸す割合（%）','Dip depth (%)'),10,100,70)+action('dip',t('浸す','Dip'))+action('air',t('空気にさらす','Expose to air')),
      t('同じ木綿から家族それぞれの青いコースターを作る。天然藍の体験キットで、説明書の保護具を使い、小布の端に浸した回数を記録すると好きな青を探せます。','Dye a different blue coaster for each person at home. Use the protective equipment specified by your natural indigo kit. Record the dip count on a tag for each cotton sample to find a favorite shade.'),
    ],
    felt:[
      t('ふわふわの原毛に、くぼみをつくる。','Sculpt a dimple in loose wool'),
      t('羊毛を指でなぞると、その場所に繊維が集まります。上をくぼませてリンゴに。矢印キーで移動、空白キーで刺せます。','Rub a spot to pack the wool there. Press the top into an apple shape. You can also move with the arrow keys and punch with Space.'),
      action('crown',t('上を刺す','Punch the top'))+action('roll',t('全体を締める','Firm all over')),
      t('旅先で食べたリンゴを、手のひらに載る大きさで残す。専用マットと指サックを使い、針は同じ角度で抜き差しします。転がしながら硬さを指で確かめると、形の偏りに気づきます。','Keep a tiny wool apple as a memory of an orchard visit. Use a felting mat and finger guards. Withdraw the needle at the angle it went in. Set it down and roll the wool between your fingers to feel uneven spots.'),
    ],
    quilt:[
      t('三角を回して、風車を縫う。','Turn triangles into a pinwheel'),
      t('一枚ずつタップで回転。四隅を中央に寄せるとひし形に。矢印キーと空白キーでも回せます。','Tap a square to rotate it. Point four colored corners inward to make a diamond. Arrow keys and Space work too.'),
      action('wind',t('風車に並べる','Pinwheels'))+action('diamond',t('ひし形に並べる','Diamonds'))+action('mix',t('混ぜる','Shuffle')),
      t('着なくなったシャツの柄を食卓に残す。色の濃い布と薄い布を二枚ずつ並べ、配置を写真に撮ってから薄手のキルト芯を挟んでコースターにします。','Save an old shirt’s print for the breakfast table. Lay out two dark and two light pieces, photograph the arrangement, then sandwich thin batting inside a coaster.'),
    ],
    resist:[
      t('折った布の一か所を、板で守る。','Clamp one spot through many folds'),
      t('折り畳んだ布の上で板を動かし、開いてみましょう。折り目を境に形が反転します。','Shift the board on a folded cloth and open it up. Each crease mirrors the shape.'),
      action('open',t('開く・畳む','Unfold / fold'))+slider('x',t('板の左右位置','Board position'),20,80,36)+slider('size',t('丸板の大きさ','Disc size'),12,35,23),
      t('誰かに贈る手ぬぐいの模様を、先に紙で折って予想する。板締め用の板と小さな木綿で試すと、板際のにじみが予想図にない表情を足してくれます。','Fold paper first to predict a gift towel’s pattern. Try resist boards on a cotton scrap. The seepage along the edges adds something the paper plan could never show.'),
    ],
    loom:[
      t('糸を折り返す場所が、山の稜線になる。','Turn a thread to make a mountain'),
      t('経糸の上を左右になぞって山の高さを決めます。矢印キーでも列と高さを選べます。','Draw across the warp to set the height of each peak. Or use the arrows to change column and height.'),
      action('valley',t('谷を織る','Weave a valley'))+action('slope',t('斜面を織る','Weave a slope'))+action('fringe',t('房を結ぶ・ほどく','Tie / untie fringe')),
      t('通学路の坂を思い出して、机の横に掛ける。卓上の織り枠に丈夫な経糸を張り、柔らかな色糸を少し弓なりに通すと、打ち込んでも両端がすぼみにくくなります。','Recreate the hill on your old school route and hang it beside your desk. Tension a strong warp on a tabletop frame. Lay the colored weft in a shallow arc so the sides draw in less when you beat it down.'),
    ],
    ring:[
      t('リングの外に、糸の輪を残す。','Leave little loops outside the ring'),
      t('結び目の間に余らせる糸がピコです。長さを変え、リングを引き締めて花にします。','The thread left between stitches makes a picot. Adjust the loops, then close the rings into a flower.'),
      slider('picot',t('ピコの長さ','Picot length'),2,17,8)+slider('close',t('引き締め具合','How tightly to close'),0,100,68),
      t('手紙の封に一輪だけ添える。シャトル一つと撚りの強い明るい糸で、結び目が芯糸の上を滑るか一目ずつ確かめると、最後に輪が閉じる瞬間を味わえます。','Tuck one flower into a letter. Start with one shuttle and light-colored, tightly twisted thread. Check that every stitch slides along the core so you can feel the ring close with one last pull.'),
    ]
  })[key];
  const draw = ['cross','quilt','felt','loom'].includes(key);
  return `<section class="section fiber" data-fiber="${key}" aria-labelledby="fiber-title">
    <div class="fiber-copy"><span class="eyebrow">FIBER STUDIO / ${t('制作シミュレーション','MAKING SIMULATION')}</span>
    <h2 id="fiber-title">${title}</h2><p>${hint}</p></div>
    <div class="fiber-board" hidden>
      <canvas width="840" height="630" role="img" ${draw?'tabindex="0"':''} aria-label="${title}"></canvas>
      <div class="fiber-tools">${controls}${action('reset',t('最初に戻す','Reset'))}</div>
      <output aria-live="polite"></output>
    </div>
    <p class="fiber-story">${story}</p>
  </section>`;
}
