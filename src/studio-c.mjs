import {mushroomCamera} from './mushroom-camera.mjs';
import {newBySlug} from './expansion.mjs'
import {journeyPhotos} from './photo-journeys.mjs'

const labs = {
 'alpine-plant-growing': [
   'alpine',[3], '砂利の庭で、花の密度を測る','Survey a gravel garden',
   '写真をタップして枠を花の上と石の上に移し、赤紫に近い画素の割合を比べよう。影も拾うので株数の推定には使えません。',
   'Tap the photo to move the survey square from a tuft of flowers to bare grit. Compare the share of purplish pixels. Shadows can fool this test, so it cannot count plants.',
   '栽培苗を一鉢、同じ角度から毎週撮影。花が減った週の気温を家族と振り返ると、来年の置き場所を考える手がかりになります。まず苗の名前を控え、その種に合う用土を園芸店で相談しましょう。',
   'Photograph one nursery plant weekly from the same spot. When flowers fade, check the temperatures together before picking next year’s position. Take the plant name to a nursery for advice on a suitable mix.',
   [['調査枠の幅','Quadrat width',12,40,25,'%'],['色を強調','Mark detected pixels']]
 ],
 'bonsai': [
   'tree',[1],'根元から、どこへ伸びる？','Which way does the tree lean?',
   'いちばん高い枝先を指して、根元からの傾きを調べよう。次は左端、右端で試すと、枝が幹の傾きをどう支えるか見えてきます。',
   'Mark the highest tip and read its angle from the base. Then mark the left and right edges. How does the crown balance the lean?',
   '朝、玄関で一枚。月末に同じ位置からもう一枚。伸びた枝を見つけてから、手入れを教えてくれる店でその樹種の剪定時期を聞けば、最初のはさみを入れる理由ができます。',
   'Photograph your tree by the door one morning and again at month’s end. Once you see which shoot grew, ask a nursery when this species can be pruned. Now there’s a reason for that first cut.',
   [['樹冠の左右を記録','Record the crown edges']]
 ],
 'cloud-spotting': [
   'sky',[0],'積雲の底に線を引く','Find the cloud floor',
   '中央の大きな雲の底に水平線を合わせよう。空気が上昇して冷え、水滴ができ始める高さです。気温と露点の差から、別の日の雲底の高さも試算できます。',
   'Match the line to the flat base of the large central cloud. Here rising air has cooled enough for droplets to form. Try a separate estimate using the difference between air temperature and dew point.',
   '駅までの道で同じ空を二人で見上げ、雲の底をノートに描きます。昼休みに図鑑を開いて、平らなままの底と盛り上がった頂上を見分けてみましょう。太陽は直接見ないでください。',
   'On the way to the station, sketch the same clouds with a friend. At lunch, open a cloud guide and compare the level bases with the growing tops. Never look directly at the sun.',
   [['雲底の位置','Cloud baseline',10,58,28,'%'],['気温 − 露点（仮定）','Air − dew point (example)',2,18,8,'°C']]
 ],
 'ikebana': [
   'stem',[0],'一枚の葉で、余白を開く','Open space with one leaf',
   '左の葉の束と花枝の間にできる空間を見ながら、葉を傾けよう。実写から葉を切り出した構成練習です。',
   'Tilt the spray of leaves and watch the space between leaf and blossom. This composition study uses a photographic cutout.',
   '夕食の席から花が顔に重なる。そんなときは安定した器の中で葉だけを動かしてみます。切り詰める前に向きを試すと、向かいの人の表情も花も見える角度が見つかります。',
   'A leaf gets in the way of a face across the dinner table. Turn it in a steady vase before reaching for the shears and find an angle that leaves room for both the flowers and a smile.',
   [['葉の回転','Leaf rotation',-18,26,10,'°'],['原作を見る','View original']]
 ],
 'insect-macro-photography': [
   'focus',[1,2,3],'翅にピントを塗り足す','Paint the wings into focus',
   '目に合わせた写真に、もう一枚から翅の細部を指で重ねよう。境界が二重になったら戻して、実際の6枚合成と比較。手動マスクの練習です。',
   'Brush the sharp wings from a second shot onto the eye-focused frame. Undo if you see double edges. Compare your hand-painted mask to a real six-frame stack.',
   '朝の散歩で、じっとしている虫の目だけを一枚。帰宅して触角のぼけに気づいたら、次は等倍マクロのピントを少し奥に送ってもう一枚。二枚の違いを仲間に見せると、見たい細部が人によって違うとわかります。',
   'On a morning walk, focus on a resting insect’s eye. Notice the soft antennae back home? Next time, shift the focus of a 1:1 macro lens a little deeper for a second shot. Friends often pick different details as their favorites.',
   [['筆幅','Brush size',5,40,18,'%'],['一筆戻す','Undo stroke'],['6枚合成を見る','View six-frame stack']]
 ],
 'kusamono': [
   'pot',[0,1],'同じ鉢を、真上と横から見る。','The same pot, from above and the side.',
   '同じシダとイチゴの鉢を二方向から撮影した写真。気になる葉をタップして拡大し、上から見た広がりと横から見た高さを比べよう。',
   'These photographs show the same fern and strawberry planting from two actual viewpoints. Tap a leaf to magnify it and compare spread from above with height from the side.',
   '浅鉢を仕事机に飾る数分間、葉の重なりを見ます。先週は隠れていた新芽に気づいたら、家族にも同じ席から見てもらいましょう。寄せ植えには光と水の好みが近い草を選びます。',
   'Bring a shallow pot to your desk for a few minutes. A shoot hidden last week appears through the fronds. Invite someone to sit in your chair to see it too. Pair plants with similar light and water needs.',
   [['拡大率','Magnification',2,6,3,'×'],['横・上を交互に拡大','Switch magnified view']]
 ],
 'landscape-nature-journaling': [
   'sketch',[1],'三本の線で散歩を残す','Keep a walk in three lines',
   '木の幹、地平線、地面の影を指で描き、下絵を薄くしてみよう。何を残せば場所を思い出せるでしょう。',
   'Trace the trunk, horizon and shadow with a finger, then fade out the reference. Which marks bring the place back?',
   '帰り道の公園で、鉛筆と小さなノートだけを取り出します。次の週に同じベンチで影を描き足すと、日没の早まりを自分の線で読めます。',
   'Take a pencil and pocket notebook to the park on your way home. Add a shadow from the same bench next week and watch an earlier sunset appear in your own lines.',
   [['下絵の濃さ','Reference opacity',0,100,64,'%'],['一筆戻す','Undo stroke'],['鉛筆と赤芯を替える','Switch graphite / red pencil']]
 ],
 'mushroom-photography': [
   'bounce',[1],'森の床で光を返す','Bounce light off the forest floor',
   '傘のひだを指して白い紙の反射光を当てよう。返す光と全体の露出の違いを、写真の明暗を変える模擬撮影で比べます。',
   'Point at the gills to aim a white reflector. Compare local fill with whole-frame exposure in this tonal simulation.',
   '落ち葉に触れず低い三脚を据え、同行者に白い紙を持ってもらいます。ひだの影が残る位置で一枚。暗い林で二人の手が小さな撮影班になります。写真から食用の判断はできません。',
   'Set a low tripod without disturbing the leaf litter. Have a friend hold a white card and shoot while the gills still cast shadows. Two walkers become a tiny film crew. Never infer edibility from a photo.',
   [['反射光','Fill',0,100,45,'%'],['全体の露出','Exposure',-2,2,0,' EV']]
 ],
 'orchid-display': [
   'palette',[3],'花の色で展示台を仕立てる','Build a display around a petal',
   '花弁や茎を指して色を採り、背景に使う明るさを決めよう。黄色が浮かぶのはどんな壁でしょう。',
   'Sample a petal or stem and adjust the shade of the surrounding mat. Which wall makes the yellows sing?',
   '花屋で撮影の許可をもらって一輪を記録。家で壁紙の前に写真をかざすと、鉢を選ぶ会話が始まります。管理札で光の条件を確かめてから置き場所を決めましょう。',
   'Ask to photograph a bloom at the florist. Hold the picture against your wallpaper at home to start a conversation about the pot. Check the care tag for light requirements before choosing its spot.',
   [['台紙の明るさ','Mat brightness',15,160,65,'%'],['補色を試す','Try the opposite hue']]
 ],
 'rock-gardening': [
   'wall',[0],'石の継ぎ目をずらす','Stagger the joints',
   '植物園の石を切り出した二段の石積み。上段を横にずらし、下の継ぎ目を一枚の石でまたぐ配置を探そう。安定性を保証する計算ではありません。',
   'Slide the top course of these botanical garden stone cutouts. Can one stone bridge the joint below? This is a layout exercise, not a structural test.',
   '休日に小石三つで鉢の中に小道を作ります。雨の翌日、隙間に土が残った場所を子どもと探してみてください。重い石や擁壁の施工は専門家に任せましょう。',
   'Make a tiny path in a pot with three small stones. After rain, look with a child for pockets where soil stayed put. Leave heavy stones and retaining walls to professionals.',
   [['上段の位置','Upper course',-45,45,4,'%'],['継ぎ目を表示','Show joints']]
 ],
 'succulent-arranging': [
   'rosette',[0],'もう一株育つ余白をつくる','Leave room for another rosette',
   '鉢の中を指して三株のうち一番近い株を動かし、葉が広がったときを試そう。実写の切り抜きで、成長率は仮定です。',
   'Tap the bowl to move the nearest of three plants. Then project a wider leaf spread. These are photo cutouts with hypothetical growth.',
   '排水穴のある鉢を食卓に置き、紙に丸を描いて苗を並べます。水やりの好みが近い株を選んでおくと、旅行中の世話を頼むときにも一鉢ずつ説明できます。',
   'Trace a pot with drainage holes on paper at the kitchen table and arrange nursery plants inside the circle. Group plants with similar watering needs so a friend can care for each pot while you travel.',
   [['葉張りの倍率','Projected spread',100,165,125,'%'],['最初の配置に戻す','Restore layout']]
 ],
 'tide-pooling': [
   'water',[1],'水面の反射を消してみる','See past the reflections',
   '水面に空が映るように光を加えた実写です。偏光フィルターを回して、反射が弱まる角度を探そう。すべての反射が消えるわけではありません。',
   'This photograph has simulated sky glare. Turn the polarizer to find the darkest reflection. In the field some glare remains.',
   '友達と地元の潮汐表と波予報を確認し、退路に余裕のある岸から観察。滑りにくい靴を履き、水に手を入れず、波が引いた一瞬に見えた色を防水ノートで照らし合わせます。',
   'Check local tides and surf with a friend. Watch from shore with a clear retreat and grippy shoes. Keep hands out of the pool and compare the colors you glimpsed between ripples in waterproof notebooks.',
   [['偏光軸','Polarizer',0,180,20,'°'],['波の位相','Ripple phase',0,360,80,'°']]
 ]
}

const escape = s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
export function studio(slug,l) {
 if(slug==='mushroom-photography')return mushroomCamera(l);
 if (!labs[slug]) return ''
 const t=(j,e)=>l==='ja'?j:e
 const [key,indexes,j,e,ij,ie,sj,se,inputs]=labs[slug]
 const photos=journeyPhotos(newBySlug[slug])
 const sources=indexes.map(i=>photos[i])
 const height=({pot:1000,palette:900,rosette:1000,wall:750})[key]||Math.round(1000*sources[0].height/sources[0].width)
 const controls=inputs.map(([j,e,min,max,value,unit])=>min===undefined
   ? `<button type="button">${t(j,e)}</button>`
   : `<label>${t(j,e)} <span>${value}${unit}</span><input type="range" min="${min}" max="${max}" value="${value}" data-unit="${unit}"></label>`).join('')
 const credits=[...new Map(sources.map(p=>[p.sourceUrl,p])).values()].map(p=>`<a href="${escape(p.sourceUrl)}">${escape(p.author)}</a> · <a href="${escape(p.licenseUrl)}">${p.license}</a>`).join(' / ')
 return `<section class="section field-practice" id="nature-studio" lang="${l}" data-nature="${key}" data-plates="${sources.map(p=>p.file).join(' ')}">
  <header><span class="eyebrow">FIELD PRACTICE</span><h2>${t(j,e)}</h2><p>${t(ij,ie)}</p></header>
  <div class="field-stage">
   <canvas width="1000" height="${height}" tabindex="0" aria-label="${escape(t(...sources[0].alt))}"></canvas>
   <output aria-live="polite"></output>
   <div class="field-tools">${controls}</div>
   <small>${t('写真の加工・構成練習（加工後も各写真のライセンスを適用）','Photos adapted under their respective licenses')} · ${credits}</small>
  </div>
  <p>${t(sj,se)}</p>
 </section>`
}
