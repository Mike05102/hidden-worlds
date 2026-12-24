// Editorial bridges between real guide pages for adjacent buying/first-use intents.
// These are choices, not ranked recommendations or product-price claims.
const pairs=[
 [['moss-terrarium','containers'],['kokedama','shelf-light'],
  ['透明な瓶に小さな森を閉じ込めたいなら苔テラリウム。棚に植物の球体を置き、葉の姿の変化も楽しみたいなら苔玉です。置き場所の光と受け皿、水管理を先に確認すると選びやすくなります。','Choose a moss terrarium for a tiny forest in a jar. Choose kokedama for a living plant ball whose leaves change on your shelf. Check the shelf light, drainage dish and care routine before buying.'],
  ['鉢がない植物の球体を飾る苔玉と、容器の中の湿度を管理する苔テラリウム。どちらも緑を楽しめますが、飾り方と手入れは別です。容器の寸法や素材も比べてみましょう。','Kokedama displays a plant ball without a conventional pot; a moss terrarium manages moisture inside a vessel. Both offer greenery, but their display and care differ. Compare container size and materials before choosing.']],
 [['book-nook','kit-selection'],['miniature-landscape','texture-scale'],
  ['本棚の一角を小さな街にしたいなら、完成外寸が決まったブックヌック。地形・道・植物の配置を自由に考えたいなら卓上ジオラマも候補。まず実際に置ける幅と奥行きを測り、どちらの制作が楽しいか比べます。','A book nook fits a tiny street into a bookshelf; a tabletop miniature landscape gives you more control over terrain, paths and plants. Measure your available width and depth before comparing the two builds.'],
  ['自分で地形と質感を考えるジオラマは自由度が高い一方、既定の完成寸法から始めたい人にはブックヌックキットが向きます。棚の内寸と付属照明・工具を比較してから選びましょう。','A landscape gives you control over terrain and texture. If you prefer a build with an established finished size, a book nook kit is another option. Check the shelf dimensions and included tools or lighting first.']],
 [['sashiko','choose-needle-thread'],['cross-stitch','cross-stitch-fabric-count-first-kit'],
  ['線のリズムを揃えながら布を飾ったり繕ったりする刺し子と、布の目を数えて色の図柄を作るクロスステッチ。手持ちの布を活かしたいか、図案と完成寸法を先に決めたいかで入口を選べます。','Sashiko explores repeated running stitches on cloth, including mending; cross-stitch builds colour patterns by counting a fabric grid. Choose according to whether you want to reuse fabric or work from a counted design with a planned size.'],
  ['クロスステッチの図案のマス数が決まる安心感に対して、刺し子では線の間隔、布と糸の相性を楽しめます。手持ちの端切れがある人は刺し子の道具も比較してみましょう。','Cross-stitch has a counted pattern to guide placement. Sashiko invites you to explore stitch spacing and how thread feels on cloth. If you have fabric scraps, compare which tools would let you start.']],
 [['dip-pen-lettering','first-nib-and-ink'],['fountain-pen-ink-swatches','ink-swatch-starter'],
  ['線の太さや文字の形を作るならつけペン、インク色の濃淡や紙ごとの発色差を記録するならインク見本づくり。道具が似ていてもインクやペン先の適合は別なので、使い回す前に用途を確認します。','Dip pens let you shape lettering and line width; ink swatches are about recording colour and shading on different paper. Similar-looking tools are not automatically compatible, so check ink and nib use before sharing supplies.'],
  ['インク見本は色と紙の違いを記録する体験。文字そのものの線幅や形を主役にするならつけペンも面白い。インクの使用条件はペン軸やペン先に合わせて確認してください。','Ink swatches capture colour differences across papers. If you want the lettering itself to be the focus, explore dip pens. Verify that each ink is compatible with its intended writing tool.']],
 [['quilling','coil-basics'],['origami-tessellation','choose-grid'],
  ['紙を巻いて小さな曲線を重ねるクイリングと、一枚の紙の折り筋から規則的な立体模様を作る折り紙テセレーション。手持ちの紙だけで模様の構造を試したい人には折り紙も候補です。','Paper quilling builds shapes from curled strips; origami tessellation forms repeated patterns through folds in a sheet. If you want to explore geometry with paper you already have, try folding first.'],
  ['折り紙では折り筋と反復模様、クイリングでは巻き具と紙幅が仕上がりを変えます。平面に小さな曲線の作品を配置したい人はクイリングの入門も比べてみましょう。','In origami, crease placement shapes the repeated pattern; in quilling, strip width and rolling tool change the result. Explore quilling if you prefer arranging small curved forms on a flat composition.']],
 [['speedcubing','speedcubing-buy-first-cube'],['chess','chess-choosing'],
  ['手を動かしてパーツの位置関係を解くならキューブ。対局相手がいる中で次の一手を考えたいならチェス。持っている道具や無料の練習方法から、どちらもまず試せます。','Choose a cube if you enjoy manipulating pieces and exploring their positions. Choose chess if you prefer thinking about moves against an opponent. Both can start with owned equipment or free practice before buying.'],
  ['チェスは相手と駒の配置を考えるゲーム。キューブは一人でパーツの動きと解き方を磨くパズルです。対局相手の有無や机の使い方で、最初の道具を選びましょう。','Chess is a game of piece positions and an opponent. Speedcubing is a solo puzzle of piece movements and solving methods. Consider whether you want a partner and how you want to use your practice time.']],
 [['birdwatching','binoculars-magnification'],['cloud-spotting','cloud-observation-kit'],
  ['鳥の動きや特徴を見分ける野鳥観察と、空の形の変化を記録する雲の観察。同じ散歩道でも見る対象が変わります。雲は肉眼と手持ちのスマホから、太陽を直接見ずに楽しめます。','Birdwatching focuses on birds and their movements; cloud spotting records shapes and changes in the sky. The same walk can offer different discoveries. Start cloud observations unaided or with your phone, without looking directly at the Sun.'],
  ['空の変化だけでなく、近所で鳴く鳥や枝へ移動する鳥も探すと散歩の見方が広がります。最初は肉眼から。双眼鏡を検討する時は倍率、重さと視野の違いを比べ、絶対に太陽へ向けないでください。','If looking up at clouds makes walks more interesting, try observing nearby birds and how they move. Begin unaided. If considering binoculars, compare magnification, weight and field of view, and never point them at the Sun.']]
];
export const choiceLinks=pairs.flatMap(([a,b,ab,ba])=>[{source:a,dest:b,copy:ab},{source:b,dest:a,copy:ba}]);
const E=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function hobbyChoiceBridge(l,subject,key,{guideExists,name,url}){
 const link=choiceLinks.find(r=>r.source[0]===subject&&r.source[1]===key);
 if(!link)return '';
 const i=l==='ja'?0:1,[slug,guide]=link.dest;
 if(!guideExists(slug,guide))throw Error('Missing related guide '+slug+'/'+guide);
 return '<section id="compare-nearby-hobby" class="field-column-choice"><h2>'+E(i?'Compare a similar hobby before buying':'似た趣味と比べてから選ぶ')+'</h2><p>'+E(link.copy[i])+'</p><p><a class="text-link" href="'+E(url('guides/'+slug+'/'+guide+'/'))+'">'+E(name(slug))+'：'+E(i?'starting guide':'始め方・選び方')+' ↗</a></p></section>';
}
