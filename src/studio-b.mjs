import {newBySlug} from './expansion.mjs';

// Each entry specifies the controls used by its renderer, in display order.
const entries={
 kumihimo:[
 '八本の糸を配色する|Colour eight strands',
 '番号を押すと、その糸だけ色が変わります。隣り合う二本を同じ色にして、組み目の中で再会する場所を探して。|Tap a number to recolour one strand. Match two neighbours and follow them until they meet again.',
 '鍵につける短い紐を、家族で一色ずつ選ぶ。初めは組みひもディスクと、太さを揃えた綿糸なら、色の順だけを変えて試せます。|Have each person at home pick a colour for a key fob. A braiding disk and equal-weight cotton cords let you experiment with order alone.',
 [],'1|2|3|4|5|6|7|8'],
 temari:[
 '手まりを傾けて、菊を咲かせる|Turn a chrysanthemum on a sphere',
 '分割数を変え、極から赤道まで傾けてください。花びらの先が、横から見ると帯のようにつながります。|Change the divisions and tip the pole towards the equator. From the side, the tips form a band.',
 '贈る人の誕生月の数で花を作ってみる。手まりの土台に紙テープを一周させ、等分の印を写すと、最後の花びらも同じ幅に。|Design a birthday ball with a favourite number of petals. Wrap a paper strip around a thread ball and mark equal intervals on it so the last petal fits.',
 ['分割|Divisions|5|16|10','傾き|Tilt|0|180|24|°']],
 'dorset-button':[
 '糸で包んだ輪に芯を織る|Weave a centre into a bound ring',
 '放射状の糸に沿って中心から織り進めます。芯をずらすと隙間はどちらに残るでしょう。|Build rows around the spokes. Shift the hub and see which side leaves more open space.',
 'シャツの予備ボタンを小さな花に。洗えるリングと綿糸を選び、まず縫い付ける前に、糸を巻いた厚みでボタン穴を通るか試します。|Give a spare shirt button a second life as a flower. Pick a washable ring and cotton thread. Test the wrapped thickness in the buttonhole before sewing it on.',
 ['織る段数|Woven rows|1|19|12','芯の位置|Hub offset|-55|55|0']],
 'stamp-carving':[
 '白く彫って、反転して刷る|Cut white lines and print in reverse',
 '左の版に指で葉脈を彫ります。右の紙に出る白い筋は、どちらに曲がるでしょう。|Carve veins in the block on the left. Which way will they curl on the print at right?',
 '手紙の封に小さな葉をひとつ。彫刻用消しゴムと細い丸刀なら、短い線を少しずつ抜けます。刃の先に手を置かず、体から離す向きに。|Seal a letter with a tiny leaf. A carving block and a narrow gouge let you cut short veins. Cut away from yourself with both hands behind the edge.',
 ['刃幅|Gouge width|3|24|9'],'一手戻す|Undo'],
 letterpress:[
 '二文字の間に光を通す|Set the space between two letters',
 '鏡文字の組版と刷り上がりを比べます。空きを詰め、インクを増やすと小さな隙間はどうなる？|Compare reversed type with its proof. Tighten the spacing and increase ink coverage. What gap closes first?',
 '名刺に二文字の頭文字を刷るなら、工房で同じ活字と薄いスペース材を借りて数枚試し刷り。友人に読みやすい一枚を選んでもらいます。|For a calling card, borrow type and thin spacing material at a workshop. Print two initials several times and ask a friend which pair reads most easily.',
 ['字間|Spacing|0|56|14','インク量|Ink load|2|10|7']],
 'paper-clay-miniatures':[
 '指で絞った洋梨に光を当てる|Pinch a pear and rake it with light',
 '上を細く絞り、横から照らしてみてください。肩の丸みが影に出ます。|Pinch the top narrower and move the light sideways. Watch the shoulder appear in shadow.',
 '台所の果物を小さなパン屋の棚に並べる。きめの細かい紙粘土を使い、爪楊枝の丸い端で軸のくぼみをつけるだけで、縮尺の手掛かりが生まれます。|Stock a miniature bakery with fruit from the kitchen. Dimple fine paper clay with the blunt end of a toothpick. That tiny stalk hollow gives a clue to scale.',
 ['絞り|Pinch|0|90|56|%','光の向き|Light angle|-75|75|-35|°']],
 'wire-sculpture':[
 '空中で線を結び、影をほどく|Tie a line in space and unwind its shadow',
 '針金を回して、重なるところの前後を確かめます。壁との距離を変えて影を離してみて。|Turn the wire to check which strand crosses in front. Move it away from the wall to separate its shadow.',
 '玄関の壁に掛けるなら、柔らかなアルミ線を丸棒に沿わせ、端は丸ペンチで内側へ。帰宅する時間にライトをつけ、家族の目線で影の形を選びます。|For a hallway hanging, bend soft aluminium around a dowel and curl ends inward with round-nose pliers. Test the shadow at eye level when everyone gets home.',
 ['回転|Rotation|0|360|30|°','壁との距離|Wall gap|0|100|50']],
 'intaglio-drypoint':[
 '一枚目の黒を追う|Follow the black of a first impression',
 '羽根の細い筋を指で足してから、刷り重ねてください。溝の脇のまくれが潰れると、柔らかな黒が引いていきます。|Draw more barbs on the feather, then run successive prints. As the raised burr flattens, the soft black recedes.',
 '同じ版から二人に違う絵葉書を。透明なドライポイント用の板なら、下絵を透かしてなぞれます。工房で刷った順を余白に記録して交換しましょう。|Make two different cards from one plate. Trace through a clear drypoint sheet. Number the margins at the print studio and trade impressions with a friend.',
 ['針の圧|Needle pressure|1|8|4'],'次を刷る|Pull again'],
 stereoscopy:[
 '二つの景色のずれを探す|Register two views',
 '左右の図を赤と青緑で重ねます。建物の縁を合わせてから、手前の木の輪郭を見て。裸眼で色ずれを観察できます。|Overlay the pair in red and cyan. Align a roof edge, then inspect the tree in front. Look for colour fringes without special glasses.',
 '散歩道で友人と一本の木を選び、スマホを少し横に移して二枚撮影。水平を保てる小型三脚があると、上下のずれを減らせます。|Pick a tree on a walk with a friend. Take two phone photos a small step apart. A level tripod helps control vertical drift.',
 ['横位置|Horizontal shift|-90|90|0','高さ|Vertical shift|-50|50|0'],'左のみ|Left only|右のみ|Right only|重ねる|Overlay','stereoscopy-variant-1'],
 'dip-pen-lettering':[
 '一本の線に太さを宿す|Put contrast into a single stroke',
 '指で輪を描きます。平たいペン先の角度を変えて、同じ軌跡の細いところを探してください。|Draw a loop. Rotate a broad nib and locate the hairlines along the same path.',
 '食卓の席札に一文字ずつ。平ペンとにじみにくい紙で、招く人の頭文字だけ先に何度も練習します。紙を少し回すと手首が楽に。|Letter a place card for each guest. Practise just their initials with a broad nib on smooth, ink-resistant paper. Turn the sheet to ease your wrist.',
 ['ペン先の角度|Nib angle|0|90|36|°','幅|Nib width|4|40|25'],'白紙にする|Clear'],
 'pinhole-camera':[
 '草原を暗箱に映す|Project the prairie inside a box',
 '上下左右が逆の像です。穴を小さくして、光が減った分だけ時間を延ばします。極端に小さいと回折でぼやけます。|The scene is inverted on both axes. Shrink the hole and lengthen exposure to compensate. At tiny apertures diffraction softens detail.',
 '窓辺で毎朝同じ景色を一枚。遮光できる箱と薄い穴あき金属板を使い、時計で露光時間を記録すれば、曇った日の一枚が次の手掛かりに。|Photograph the same view each morning with a light-tight box and thin pinhole plate. Time each exposure with a watch so even a cloudy frame informs the next.',
 ['穴の径|Diameter|5|100|30|×0.01 mm','露光|Exposure|1|80|8|s'],'正立で見る|View upright','cloud-spotting-large'],
 'tangram-design':[
 '七片の正方形を解く|Take apart a seven-piece square',
 '一片をドラッグして動かし、ボタンで回転。大きな三角二枚を帆にして、残りで船体をつくってみて。|Drag a piece and rotate it with the button. Use both large triangles for sails and build the hull from what remains.',
 '木製の七片を食卓に広げ、一人が組んだ形を紙になぞる。境目を消した輪郭だけを相手に渡すと、夕食前の小さな謎解きになります。|Trace a wooden seven-piece arrangement on paper at the dinner table. Hand over just the outline for a puzzle before supper.',
 [],'次の片|Next piece|45° 回す|Turn 45°|裏返す|Flip|影絵|Silhouette'],
 'book-nook':[
 '本の間に灯りを置く|Light an alley between books',
 '画面に触れて光源を動かします。色と広がりを調整し、奥に視線を誘う一か所を選んでください。|Touch to position the light. Adjust its colour and spread to draw the eye deeper into the alley.',
 '読み終えた小説の舞台を本の隣に置く。電池式の小型LEDを仮留めし、夜に椅子から見たとき光源が直接見えない位置を探します。|Make a setting for a favourite novel beside its spine. Temporarily tape a small battery LED in place and check from your reading chair that the bulb stays hidden.',
 ['光の広がり|Spread|65|360|190','暖かさ|Warmth|0|100|76|%'],null,'book-nook-large'],
 'motorcycle-gymkhana':[
 '同じ八の字で二本の走行を比べる|Race two lines through a figure eight',
 '白い基準線に対して金の走路を変えます。曲率に応じて速度を制限した模型です。距離を縮めても速くなるとは限りません。|Adjust the gold path against a white reference. This model limits speed by curvature. A shorter line can take longer.',
 '公認の練習会で、まずはコース外の指定席から観戦。ストップウォッチで左右の旋回を別々に測り、友人と同じ場所から撮った映像で違いを探します。|At an organised event, watch from the designated spectator area. Time each turn with a stopwatch and compare footage with a friend filming from the same spot.',
 ['旋回幅|Turn width|20|90|55','交差角の調整|Crossing shape|-25|25|0'],'同時スタート|Race both'],
 'bismuth-crystals':[
 '一段の色を拾って並べる|Sample a terrace palette',
 '標本写真をなぞると、拡大鏡の中央の色を下に記録します。段を横切る時と、縁に沿う時の違いを見てください。|Trace the specimen to collect the colour under the loupe in the strip below. Compare crossing a terrace with following its edge.',
 '机に標本と白いカードを置き、ルーペで見つけた色の順を家族と描き比べて。照明に対する目の位置だけで違った帯ができます。|Place a specimen on white card. Compare the order of colours each person sees through a loupe. Just changing your position relative to the light can give a different band.',
 ['倍率|Magnification|2|7|3|×'],'帯を消す|Clear strip','bi-rainbow-facets']
};
export function studio(slug,l){
 if(!entries[slug])return '';
 const [title,tip,story,controls,actions,image]=entries[slug], en=l==='en', t=x=>x.split('|')[+en];
 const credit=image==='cloud-spotting-large'?newBySlug['cloud-spotting'].photos[0]:image==='bi-rainbow-facets'?{sourceUrl:'https://commons.wikimedia.org/wiki/File:Rainbow_Bismuth_(198159087).jpeg',author:'Chad Ajamian',licenseUrl:'https://creativecommons.org/licenses/by/3.0/',license:'CC BY 3.0'}:null;
 const buttons=actions?.split('|')||[], threads=slug==='kumihimo';
 return `<section class="bench-b" data-bench="${slug}" data-source="${image||''}" hidden>
 <header><small>${t('手を動かす ・ 模擬体験|WORKBENCH · INTERACTIVE STUDY')}</small><h2>${t(title)}</h2><p>${t(tip)}</p></header>
 <div><canvas width="800" height="560" role="img" aria-label="${t(title)}"></canvas>
 <aside>${controls.map(c=>{const [,,min,max,v,u='']=c.split('|');return `<label>${t(c)}<output></output><input type="range" min="${min}" max="${max}" value="${v}" data-unit="${u}"></label>`}).join('')}
 <div>${buttons.filter((_,i)=>threads||i%2===+en).map(s=>`<button type="button">${s}</button>`).join('')}<button type="button">${t('最初に戻す|Reset')}</button></div>
 <span aria-live="polite"></span></aside></div>
 ${credit?`<small><a href="${credit.sourceUrl}">${credit.author}</a> · <a href="${credit.licenseUrl}">${credit.license}</a> · ${t('WebP変換・切抜き・画面上で加工|WebP crop and live adaptation')}</small>`:image?`<small>${t('生成画像を使ったシミュレーション|Simulation using an AI-generated image')}</small>`:''}
 <p>${t(story)}</p></section>`;
}
