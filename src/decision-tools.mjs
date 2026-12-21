// Localized decision cards. All branches remain readable without JavaScript.
const T=(l,a)=>a[l==='ja'?0:1];
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const decisionTools={
 'book-nook':{key:'shelf-fit',link:['キットが棚に入るか調べる','Check whether the kit fits']},
 'moss-terrarium':{key:'containers',link:['置き場所から容器を選ぶ','Match a jar to your space'],head:['どこに、小さな森を置く？','Where would you put a tiny forest?'],cases:[
  [['棚の奥','At the back of a shelf'],['棚に入れたまま手入れできる？','Can you tend it while it is on the shelf?'],['ふたを開ける上の余裕と、取り出す経路を先に測る。明るい間接光が届かないなら、容器を買う前に置き場所を変える。','Measure lid clearance and the path out. If bright indirect light does not reach the shelf, choose a different spot before buying a jar.']],
  [['手入れしやすさ優先','Easy maintenance'],['広口のふた付きから','Start with a wide mouth and a lid'],['広口ならピンセットで石や苔を動かしやすい。先に家の空き瓶で手が届くか試せば、容器を買わずに始められることも。','A wide opening makes it easier to move moss and stones. Try reaching into an empty jar you own before buying one.']],
  [['乾きやすい場所','A spot that dries quickly'],['見た目より水分管理','Prioritize moisture control'],['乾きやすい場所ではふたなしよりふた付きから。直射日光や暖房の風が当たるなら別の場所に。ふたを閉めるだけで解決するとは限らない。','Start with a lid rather than an open dish. Move away from direct sun or heater drafts; a lid alone does not correct the location.']]
 ]},
 cyanotype:{key:'materials',link:['刷りたいものから材料を選ぶ','Pick a material for your print'],head:['何を青に閉じ込めたい？','What do you want to hold in blue?'],cases:[
  [['葉やレース','Leaves or lace'],['まずは感光紙で輪郭を見る','Start with a crisp outline on pre-coated paper'],['初回は小さな葉を平らに置く。紙・光・露光時間を固定すれば、葉の浮きで線がぼけたか比べやすい。','Start with a small, flat leaf. Hold paper, light and exposure fixed to see whether poor contact softened the outline.']],
  [['写真や手描きの線','Photos or drawn lines'],['透明ネガで小さく試す','Test a small transparency first'],['濃い部分が光を遮り、白く残る。透明フィルムと感光紙を密着させ、まず小さな一枚で濃淡を確認する。','Dense areas block light and print white. Keep the transparency flush against the sensitized paper and test the tones on a small print.']],
  [['布に残す','Print on fabric'],['青写真用の布で端切れテスト','Test on a cyanotype-ready swatch'],['仕上げたい布と同じ素材で先に試す。布のしわと織り目で細い線が変わるので、いきなり本番の布を使わない。','Test material that matches the final piece. Wrinkles and weave change thin lines, so do not start with the fabric you intend to keep.']]
 ]},
 sashiko:{key:'choose-needle-thread',link:['布と模様から針・糸を選ぶ','Match the needle and thread to your cloth'],head:['いま刺したい布は？','What are you stitching first?'],cases:[
  [['薄手の布・細かい模様','Fine cloth or a dense pattern'],['太い糸を先に買わない','Do not start with the thickest thread'],['布の目を押し広げない細めの糸から。針を通した跡が残る、布が寄るなら、端切れで針と糸を一段細くして比べる。','Start with thread that does not spread the weave. If holes or puckers remain, compare a finer needle and thread on a scrap.']],
  [['ふきん・直線が多い','A cloth with long straight rows'],['長めの刺し子針で同じ線を試す','Test a longer sashiko needle on a straight row'],['一度にいくつかの目を拾い、糸を引いたあとで布を平らに戻す。曲がる場所が多いなら短めの針も比べる。','Pick up a few stitches and flatten the fabric after drawing the thread through. Compare a shorter needle if your pattern turns often.']],
  [['厚地の繕い','Mending thicker cloth'],['補修箇所と同じ重なりで試す','Test the same number of layers'],['余り布を重ね、無理に押し込まなくても通る針と糸を選ぶ。仕事着なら、裏の糸が引っ掛からないかも見る。','Layer scraps and choose a needle and thread that pass without force. For workwear, also check for snagging on the reverse.']]
 ]},
 'bismuth-crystals':{key:'origin',link:['標本の販売ページで見るところ','Read a specimen listing'],head:['この写真の結晶が、そのまま届く？','Will the crystal in this photo be the one delivered?'],cases:[
  [['虹色と階段を優先','Colour and stepped shape'],['現品写真があるものから','Look for photos of the exact specimen'],['「写真は一例」では段の深さや色を選べない。正面と斜めの写真、寸法、人工育成の表記を見てから選ぶ。','A representative photo cannot tell you which colours and terraces you will receive. Look for front and oblique photos, dimensions and a lab-grown label.']],
  [['自然標本の来歴を優先','Natural origin matters'],['産地とラベルの情報を先に','Start with locality and label details'],['虹色だけで天然とは判断できない。採集地やラベルの写真、天然・人工の説明が曖昧なら、断定して買わない。','Rainbow colours do not prove natural origin. Look for a locality, a photographed label and a clear natural or synthetic description.']],
  [['棚に飾りたい','Display it on a shelf'],['標本だけでなく台座まで測る','Include the base in your measurements'],['写真の倍率では大きさが分からない。現品の最大幅と高さ、台座を足した高さ、倒れにくく置ける底面を確認する。','Photo scale is misleading. Check specimen width and height, the combined height with the base, and whether it can rest stably.']]
 ]},
 'fluorescent-minerals':{key:'home-enclosed',link:['発光写真と販売条件の見方','Read a fluorescence listing'],head:['光る色だけで、標本を決めない。','Look beyond the colour that glows.'],cases:[
  [['自宅で観察したい','Observe at home'],['買う前に、密閉型展示と仕様を確認','Check the enclosed viewer and its specification first'],['販売写真の照明波長と、密閉型の観察器が対応する波長を照合する。波長が書かれていない標本は同じ光り方を期待しない。','Match the listed illumination wavelength to the enclosed viewer. If the listing gives none, do not expect the same glow.']],
  [['まず発光の違いを見たい','Compare the glow first'],['道具を買う前に展示を見る','See an exhibit before buying equipment'],['同じ石を普通の光と展示光で見比べる。まずは博物館などの管理された展示で、色が変わる瞬間を見てから選べる。','Compare a specimen under ordinary and exhibit light. Start with a supervised museum display before choosing equipment.']],
  [['写真の色を判断したい','Judge the photos'],['同じ現品の二枚を探す','Look for two views of the exact specimen'],['白色光と発光時の写真、波長、現品寸法がそろうかを確認。カメラの露出などで色の明るさは違って見える。','Look for ordinary-light and fluorescent photographs, the wavelength and dimensions. Camera exposure can change how bright the colours appear.']]
 ]}
};
function fit(l){
 const a=(ja,en)=>E(T(l,[ja,en]));
 const axis=[['幅','Width'],['高さ','Height'],['奥行き','Depth']];
 const cell=(label,key,v)=>'<label>'+E(T(l,label))+'<input type="number" inputmode="decimal" step="any" min="0.1" max="1000" required name="'+key+'" value="'+v+'"></label>';
 const row=(id,label,vals)=>'<fieldset><legend>'+E(T(l,label))+'</legend><div class="fit-fields">'+axis.map((x,i)=>cell(x,id+i,vals[i])).join('')+'</div></fieldset>';
 return '<p>'+a('棚の内寸と、完成品の外寸を入力。縁の出っ張りや背面のコードがある場合は、その分だけ棚の使える寸法を小さく見積もってください。初期値は入力例です。','Enter the shelf opening and built dimensions. Reduce the usable opening for lips and rear cables. The initial numbers are examples.')+'</p><form data-fit-form hidden>'+row('s',['棚の有効内寸（cm）','Usable shelf opening (cm)'],[15,25,20])+row('k',['完成品の外寸（cm）','Built kit outside dimensions (cm)'],[12,23,19])+'<button type="submit">'+a('入るか判定する','Check the fit')+'</button><output data-fit-output role="status"></output></form><noscript><p>'+a('棚の内寸から完成品の外寸を、幅・高さ・奥行きそれぞれで引いてください。負の値は不足、ゼロは余裕がないことを示します。','Subtract built kit dimensions from the shelf opening on all three axes. A negative number means it does not fit; zero means no clearance.')+'</p></noscript>';
}
export function decisionSection(l,id,exhibit){
 const d=decisionTools[id];if(!d)return '';
 const a=(ja,en)=>E(T(l,[ja,en]));
 const fitMode=id==='book-nook';
 const title=fitMode?['そのキット、うちの棚に入る？','Will the kit fit on your shelf?']:d.head;
 const actions=fitMode?fit(l):'<p>'+a('いまの目的を選ぶと、買う前に見るべきものが分かります。','Choose what matters to you to see what to check before buying.')+'</p><div class="decision-cases">'+d.cases.map(([label,h,copy])=>'<details><summary>'+E(T(l,label))+'</summary><div><strong>'+E(T(l,h))+'</strong><p>'+E(T(l,copy))+'</p></div></details>').join('')+'</div>';
 return '<section class="decision-card" id="decision" aria-labelledby="decision-title" data-decision="'+id+'"><span class="eyebrow">BEFORE YOU CHOOSE</span><h2 id="decision-title">'+E(T(l,title))+'</h2>'+actions+'<p class="decision-tools-link"><a class="text-link" href="'+E(exhibit)+'#gear">'+a('展示の道具・材料を見る','See tools and materials in the exhibit')+' ↗</a></p></section>';
}
