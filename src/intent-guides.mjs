// Two practical discovery guides. Each entry points to an already researched exhibit.
// The first steps are editorial examples, not surveyed costs or guaranteed social outcomes.
import {starterRoutes} from './starter-finder.mjs';
const pair=(ja,en)=>[ja,en];
const R=(slug,ja,en)=>({slug,note:pair(ja,en)});
const G=(ja,en,overviewJa,overviewEn,rows)=>({title:pair(ja,en),overview:pair(overviewJa,overviewEn),rows});
export const intentGuides={
 'low-cost':{
  title:pair('お金のかからない趣味12選｜道具を買わずに始める大人の趣味','12 Low-Cost Hobbies for Adults: Start with What You Own'),
  h1:pair('お金のかからない趣味12選','12 Low-Cost Hobbies for Adults'),
  description:pair('紙とペン、スマホ、身の回りのものから楽しめる12の趣味。家でできるもの、外で体験するもの、身体を動かすものを、始め方と将来かかる費用の観点から比較します。','Compare 12 low-cost hobby ideas using paper, a phone or other things you may already own. Explore home projects, outdoor observations and movement, with first steps and ways to avoid unnecessary purchases.'),
  hero:'urban-sketching',heroFile:{file:'guide-urban-sketching-37386154.webp',width:1600,height:1067,alt:pair('屋外で建築物を観察しながら鉛筆でスケッチする手','A hand sketching a building in a notebook outdoors'),author:'Sami Raad',sourceUrl:'https://www.pexels.com/photo/hand-sketching-of-urban-architecture-outdoors-37386154/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'},kicker:'START WITH WHAT YOU HAVE',
  intro:pair('週末に新しい楽しみを増やしたい。でも、大きな買い物をする前に、自分に合うか試したい。机にある紙を動く絵に変える。帰り道に空の模様を記録する。同じ日常でも、見方が変わる瞬間から趣味は始まります。まずは買わずに試し、本当に面白かったものへ少しずつ投資しましょう。','A new hobby need not begin with a shopping trip. Turn paper into a moving drawing or record the patterns in the sky on your way home. An ordinary day can become more interesting when you look at it differently. Try first, and only invest in what really interests you.'),
  methodTitle:pair('初期費用と続ける費用を分けて考える','Separate first-day costs from ongoing costs'),
  method:pair('初日は手持ちの道具・無料で入れる場所を使う前提です。交通費や通信費、入場料が必要な場合は0円ではありません。繰り返し楽しみたくなってから、消耗品・教材・教室・専用道具のうち本当に必要なものを一つだけ選ぶと、無駄な買い物を避けやすくなります。','First-day trials assume supplies you already own and locations you can access for free. Transport, data or admission can still cost money. Only after you want to repeat an activity, decide which consumable, learning resource, class or dedicated tool actually helps.'),
  groups:[
   G('紙とペンで、小さな発見をつくる','Turn paper into small discoveries','家の机にあるものを作品や記録に変える。道具ではなく、変化を見る目が主役です。','Make an object or record from things on your desk. What matters is noticing a change, not buying a tool.',[
    R('flipbook-animation','完成した数秒の絵をスマホで撮れば、自分が作った動きが誰かにも伝わる。市販の専用ノートは何度も作りたくなってから。','Film your finished animation to share the motion you created. A dedicated notebook can wait until you want to make many more.'),
    R('origami-tessellation','同じ紙でも折る方向や間隔を変えると立体の表情が変わる。まずメモ用紙で一つの規則を見つけよう。','Changing the spacing and direction of folds gives ordinary paper a new relief. Begin by discovering one pattern on scrap paper.'),
    R('collage-art','捨てる紙が色や質感の素材になる。最初の一枚には雑誌の代わりに自分の写真や包装紙も使える。','Discarded paper becomes a collection of colours and textures. Start with packaging or your own photographs.'),
    R('memory-palace','よく知っている部屋が頭の中の舞台になる。今日一度、明日もう一度と同じ項目を記録して違いを見る。','A familiar room becomes an imaginary stage. Record the same items on two days and notice differences, without assuming a guaranteed memory benefit.')
   ]),
   G('散歩が、世界の観察に変わる','Turn a walk into an observation','遠くへ出かけるのではなく、いつもの場所を新しく見る。','Explore a familiar place in a new way instead of travelling far.',[
    R('cloud-spotting','同じ空を朝と夕方で比べると、日々に自分だけの観測記録が増えていく。手持ちのスマホで十分。','Compare the same sky in the morning and evening to build a personal record. A phone you already own is enough.'),
    R('birdwatching','見慣れた公園でも鳥の色・声・動きが気になるようになる。双眼鏡は、もっと細部を見たい場面が増えたら。','Notice markings, sounds and movements in a familiar park. Consider binoculars only when you want to see more detail.'),
    R('lunar-observing','月の形は日ごとに違う。観察日と見え方を手帳に残せば、月が身近な研究対象になる。','The Moon changes shape from day to day. Date each observation in a notebook and turn it into a personal study.'),
    R('urban-sketching','街の窓や階段をゆっくり観察すれば、いつも通り過ぎる建物にもデザインの理由が見える。','Slow down to study a window or staircase and discover design choices you usually pass by.')
   ]),
   G('頭も身体も、日常で動かす','Move your mind and body','特別な施設なしでも始められる入門体験。習得したいと思ったら次の段階へ。','Try introductory experiences without a dedicated venue. Take the next step only if you want to learn more.',[
    R('chess','一つの問題を考え抜く面白さから始める。対局したくなったら友人や初心者向けの会へ。','Enjoy working through one problem. When you want a match, invite a friend or seek a beginner-friendly session.'),
    R('world-mythology','図書館の一冊を入口に、国や時代の異なる人物の物語を比較する。知った話は次の会話にも使える。','Use a library book to compare figures across cultures and eras; what you learn can become a topic of conversation.'),
    R('calisthenics','自分の体を少し支える動作ができるだけでも達成感になる。高度な技より安全で無理のない継続を優先。','A comfortable bodyweight movement can offer a small sense of achievement. Prioritize safe, manageable practice over advanced tricks.'),
    R('street-dance','好きな一曲を選ぶと、練習が音楽を楽しむ時間になる。最初は安全な床と十分な広さで、簡単なステップから。','Choose one favourite song and turn practice into listening time. Start with an easy step on a safe floor with ample space.')
   ])
  ]
 },
 'with-others':{
  title:pair('大人の趣味で友達を作るには？一人参加しやすい趣味9選','9 Hobbies for Meeting People as an Adult: How to Start Solo'),
  h1:pair('一人参加から始める、仲間と出会う趣味9選','9 Hobbies to Meet People, Starting Solo'),
  description:pair('社会人になってから趣味の仲間を見つけたい人へ。教室・対局・観察会など、初対面でも共通の話題が生まれやすい9の趣味と、一人で参加する際の選び方を紹介します。','Looking to meet people as an adult? Explore nine hobbies that create shared tasks and natural conversation, with guidance on joining classes, clubs or observation events alone.'),
  hero:'street-dance',heroFile:{file:'active-street-dance-2820896.webp',width:1500,height:1000,alt:pair('観客に囲まれて行われるブレイキンのパフォーマンス','A breaking performance in a crowd'),author:'Wallace Chuck',sourceUrl:'https://www.pexels.com/photo/man-performing-hip-hop-dance-2820896/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'},kicker:'SHARE A NEW WORLD',
  intro:pair('大人になると、初対面の相手と何を話せばいいか迷うことがあります。でも、目の前に同じ課題があれば、会話はずっと自然になります。壁のコース、陶器の形、鳥の声。好きなことを教え合える場所へ行けば、仕事以外の自分を知るきっかけにもなります。','As an adult, talking to someone new can feel awkward. A shared challenge changes the situation: a climbing route, a pottery shape, or a bird call becomes an immediate topic. Explore a place where you can learn with others and discover a side of yourself outside work.'),
  methodTitle:pair('一人参加する前に、確認したい三つのこと','Three things to check before coming alone'),
  method:pair('初心者や一人参加者を受け入れているか、見学・体験・貸出の有無、料金と持ち物。最初は一度の体験で十分です。会話は無理につくるより、目の前の活動について「初めてなのですが、どこから始めましたか？」と聞くと自然。相手の都合や距離感を尊重しましょう。','Check whether solo beginners are welcome, whether trial sessions or rentals are available, and the fees and what to bring. One trial is enough to start. An easy opening is to ask about the activity: “I’m new—how did you get started?” Respect other people’s time and boundaries.'),
  groups:[
   G('身体を動かす仲間と出会う','Meet people through movement','練習内容が共通の話題になる。最初は初心者向け施設・教室を選び、指導者の案内に従いましょう。','Shared practice gives you something to talk about. Choose beginner-friendly instruction and follow the venue’s guidance.',[
    R('bouldering','「この色の課題は初めにどう見るんですか？」と聞くことから。壁ごとに違う解き方があり、上手な人の動きを見るだけでも楽しい。','Ask, “How do you read this colour of route?” There are different ways to solve a wall, and watching experienced climbers can be fascinating.'),
    R('street-dance','同じ曲を練習するクラスでは動きについて話題が生まれる。ジャンル・レベル・一人参加者の有無を確認する。','A class practising the same song creates easy topics about movement. Check style, level and whether solo learners are welcome.'),
    R('capoeira','音楽と動きが結びつく文化。初回は初心者向け教室で、楽器や歌の背景を聞いてみる。','Music and movement are connected. At an introductory class, ask about the instruments and songs as well as the movement.')
   ]),
   G('一緒に観察し、知識を分け合う','Observe together and exchange knowledge','同じものを眺めても、見つけるポイントは人それぞれ。小さな発見が会話の入口になります。','People notice different details in the same scene. A small discovery can start a conversation.',[
    R('birdwatching','初心者向けの観察会で、鳥の見分け方や安全な観察距離を教わる。見つからない時間も同じ景色を楽しめる。','At a beginner observation event, learn identification and respectful distances. Enjoy the shared scene even when no birds appear.'),
    R('urban-sketching','公開のスケッチ会で同じ街並みを描き、どこを切り取ったか見比べる。作風の違いが面白い。','At an open sketching session, draw the same streetscape and compare what others chose to frame.'),
    R('chess','初心者歓迎の交流会なら、対局の後にどこが分岐点だったか話すことができる。対戦相手の希望する速度やレベルも確認。','At a beginner-friendly event, discuss turning points after a game. Respect your opponent’s preferred level and pace.')
   ]),
   G('作品や機材を通じて話が広がる','Share projects and equipment interests','完成品や走行の感想など、共通の体験に自然と会話のきっかけが生まれます。','A finished piece or a driving result naturally creates things to discuss.',[
    R('wheel-pottery','隣で同じ粘土から違う形が生まれる。作品の工夫を聞く楽しさがある教室を選ぶ。会話より作業に集中する時間も尊重。','Watch different shapes emerge from the same clay. Choose a class where you can share ideas while respecting quiet working time.'),
    R('rc-crawling','コースでゆっくり車を走らせると、ライン取りや車体の違いが具体的な話題に。見学歓迎や貸し出し可能か先に確認。','A crawler course creates topics about routes and vehicle differences. Confirm whether visitors and rentals are welcome.'),
    R('kintsugi','器の思い出や直したい形を共有できる体験教室。割れた器の扱いと材料の安全は講師の説明を優先する。','A workshop can offer conversation about the pieces people wish to repair. Follow instruction on broken ceramics and safe material handling.')
   ])
  ]
 }
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const loc=(l,s)=>s[l==='ja'?0:1];
const t=(l,a,b)=>l==='ja'?a:b;
const j=(l,s)=>esc(loc(l,s));
// First-party free primers for a practical trial, not product endorsements.
const freePrimers=[
 {slug:'cloud-spotting',source:'気象庁 / Japan Meteorological Agency',url:'https://www.data.jma.go.jp/sapporo/bosai/bosaikyoiku/tenki/t20_iroironakumo.html',label:pair('10種類の雲の写真と見分け方','Photos and features of ten cloud types (Japanese)'),trial:pair('窓から見える雲を一枚撮り、形と高さの手がかりを資料と比べる。分からない雲は記録だけにしておく。','Photograph a cloud from your window and compare its shape and apparent height. Leave uncertain identifications open.')},
 {slug:'birdwatching',source:'日本野鳥の会 / Wild Bird Society of Japan',url:'https://www.wbsj.org/activity/spread-and-education/bbw/enjoy/',label:pair('身近な野鳥と季節の野鳥','Common and seasonal birds (Japanese)'),trial:pair('安全な場所から鳥を一種類だけ観察し、色・声・動きを記録する。追いかけたり餌付けしたりしない。','Observe one bird from a safe place, noting colour, call and movement. Do not chase or feed it.')},
 {slug:'lunar-observing',source:'国立天文台 / National Astronomical Observatory of Japan',url:'https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/skymap.cgi',label:pair('今日のほしぞら','Today’s sky (Japanese)'),trial:pair('今夜の月の見える方角と時刻を調べ、肉眼で形を観察して記録する。曇天なら別の日に試す。','Check the direction and time of the Moon, then record its shape with the naked eye. Try another evening if cloudy.')},
 {slug:'chess',source:'Lichess',url:'https://lichess.org/learn',label:pair('駒の動かし方を学ぶ無料レッスン','Free interactive chess basics'),trial:pair('ブラウザの練習で駒の動きを覚える。盤を買うのは実際に何度も対局したくなってから。','Learn how pieces move using the browser lessons. Buy a board only if you want to play repeatedly.')},
 {slug:'collage-art',source:'The Metropolitan Museum of Art',url:'https://www.metmuseum.org/hubs/open-access',label:pair('オープンアクセスの美術作品','Open Access artwork'),trial:pair('OA表示のある作品から色と形を観察し、紙のコラージュや無料編集環境で一つの構図を試す。作品ごとの利用条件を確認する。','Study colours and shapes in works marked OA, then try one composition with paper or a free editor. Check the rights of each work.')}
];
function freePrimerBlock(l,name,url){
 const list=freePrimers.map(r=>'<li><h3><a href="'+url('hobbies/'+r.slug+'/')+'">'+esc(name(r.slug))+'</a></h3><p>'+j(l,r.trial)+'</p><p><a class="text-link" href="'+esc(r.url)+'">'+esc(r.source)+'：'+j(l,r.label)+'</a></p></li>').join('');
 return '<section class="hi-heading" id="free-resources"><h2>'+t(l,'道具を買う前に試せる、無料の入門資料5選','Five free resources to try before buying equipment')+'</h2><p>'+t(l,'公的機関や提供元の公開資料を使って、手持ちの道具で最初の体験を。通信費や交通費が別途かかる場合があります。','Use public resources from the original institutions or providers for a first experience with equipment you already own. Data or travel costs may still apply.')+'</p><ul>'+list+'</ul></section>';
}
// A first-visit playbook: use the activity itself as a shared conversation topic.
const meetingRoutes=[
 {slugs:['bouldering','street-dance','capoeira'],title:pair('会話より先に、同じ練習を楽しみたい','Start with practice, not conversation'),search:pair('地名＋ボルダリング 初心者体験／ダンス 入門クラス／カポエイラ 体験','Your city + beginner climbing session / introductory dance class / capoeira trial'),ask:pair('一人参加・未経験でも、その日の内容についていけますか？ レンタルと体験料金も教えてください。','Can a solo first-timer follow this session? What is included in the trial fee, and what can I rent?'),first:pair('受付で初めてであることを伝え、講師やスタッフの案内を受ける。練習後に、次は何を試すとよいかという具体的な質問を一つする。','Tell the staff it is your first visit and follow their orientation. After practice, ask one specific question about what to try next.')},
 {slugs:['birdwatching','urban-sketching','chess'],title:pair('静かな活動から自然に話を広げたい','Let quiet shared interests start the conversation'),search:pair('地名＋野鳥観察会 初心者／スケッチ会 一人参加／チェス 交流会 初心者','Your city + beginner bird walk / open sketching group / beginner chess meetup'),ask:pair('一度だけ見学・参加できますか？ 当日の集合場所、必要な道具や経験は何ですか？','Can I attend or observe once? Where do we meet, and what equipment or experience do I need?'),first:pair('同じ景色や対局で気付いたことを一つ共有する。撮影・作品公開・対局のルールと、相手が静かに集中したい時間を尊重する。','Share one thing you noticed about a scene or game. Respect photography, sharing and game rules, as well as other people’s quiet focus.')},
 {slugs:['wheel-pottery','rc-crawling','kintsugi'],title:pair('作品や機材を話題にできる場所がいい','Find a shared project or equipment interest'),search:pair('地名＋ろくろ 体験 一人／RCクローラー コース 見学／金継ぎ 体験教室','Your city + solo pottery trial / crawler course visitors / kintsugi workshop'),ask:pair('手ぶらで参加できますか？ 料金に材料・貸出・持ち帰りが含まれますか？','Can I attend without equipment? Does the fee include materials, rentals and taking the work home?'),first:pair('完成品や機材を一つ見て、工夫したところを聞く。自分も試してみたい作業を選び、安全上の説明を先に受ける。','Pick one object and ask what went into it. Choose a task you would like to try and get the safety guidance first.')}
];
function meetingRouteBlock(l,name,url){
 const L=(ja,en)=>t(l,ja,en);
 const list=meetingRoutes.map(r=>'<div class="hi-copy"><h3>'+j(l,r.title)+'</h3><p>'+r.slugs.map(s=>'<a href="'+url('hobbies/'+s+'/')+'">'+esc(name(s))+'</a>').join(' · ')+'</p><p><b>'+L('探すときの言葉','Search terms')+'</b> '+j(l,r.search)+'</p><p><b>'+L('申込み前の質問','Ask before booking')+'</b> '+j(l,r.ask)+'</p><p><b>'+L('初回の楽しみ方','At your first visit')+'</b> '+j(l,r.first)+'</p></div>').join('');
 return '<section class="hi-heading" id="first-visit"><h2>'+L('社会人が一人で趣味の集まりに参加するには？','How to join a hobby group on your own')+'</h2><p>'+L('活動そのものに興味が持てる場所から選びましょう。以下は教室や会の探し方の例です。参加条件・料金は主催者の最新案内で確かめてください。','Choose a place where the activity itself interests you. These are example search terms, not verified event listings; confirm current terms and fees with the organizer.')+'</p>'+list+'<h3>'+L('次も行きたくなる場所かを確かめる','Decide whether you want to return')+'</h3><p>'+L('初回の帰り道で、活動自体をもう一度したいか、参加者との距離感が心地よかったか、費用や移動を無理なく続けられるかを振り返る。友人ができた人数ではなく、自分が楽しめる活動を見つけることを最初の目標にしよう。','After the first visit, consider whether you want to try the activity again, whether the pace of social interaction felt comfortable, and whether the cost and journey are sustainable. Begin with your enjoyment rather than counting new friends.')+'</p></section>';
}
// Separate recurring costs from attractive introductory prices; no seller quotes.
const budgetRoutes=[
 {slug:'birdwatching',title:pair('見えないものがあるときだけ、道具を足す','Upgrade only when there is something you cannot see'),test:pair('肉眼で記録を続けても細かい特徴が読み取れないとき、野鳥観察会で双眼鏡を試す。購入するなら倍率だけでなく視野、持ちやすさ、重さを比べる。','If unaided records miss the details you care about, try binoculars at an observation event. Before buying, compare field of view, comfort and weight as well as magnification.'),cost:pair('購入後も交通費や観察会の参加費がかかることがあります。','Travel or event fees may still apply after buying equipment.')},
 {slug:'urban-sketching',title:pair('消耗品は、使い切れるものから','Buy only the supplies you will use'),test:pair('身近な建物を手持ちの紙で2枚描き、紙のにじみや描き直しやすさを比べる。気に入った描き方が決まってからスケッチブックを選ぶ。','Draw a familiar building twice on paper you own and compare bleeding and ease of correction. Choose a sketchbook after finding a technique you enjoy.'),cost:pair('紙・替え芯・ペンの補充が消耗費。最初から色数や道具を増やさない。','Paper, refills and replacement pens are consumable costs. Avoid buying a large range of colours or tools at the start.')},
 {slug:'chess',title:pair('無料体験と専用品を使い分ける','Distinguish free practice from dedicated equipment'),test:pair('無料の練習問題や手持ちの盤で駒の動きと一局の楽しさを確かめる。実際に対面で何度も指したいなら、盤・駒の読みやすさを確認。','Try free puzzles or a board you own to see whether you enjoy the game. For regular in-person games, check the readability of a potential board and pieces.'),cost:pair('盤・駒は再利用できる一方、教室や交流会では参加費を確認。','A board and pieces are reusable, but classes and meetings may charge participation fees.')},
 {slug:'calisthenics',title:pair('安全な環境と、自分に合う練習が先','Prioritize a safe setting and suitable practice'),test:pair('安全な場所で無理のない基本動作を試す。器具を選ぶ前に使う場所、設置条件、適切な指導や安全管理を確認する。','Try a comfortable introductory movement in a safe place. Before selecting equipment, confirm the setting, installation requirements, instruction and safety provisions.'),cost:pair('無料の場所でも移動費、有料施設なら利用料・レンタル料を確認。','Check travel costs even for free spaces, and facility or rental fees for paid venues.')}
];
function budgetBlock(l,name,url,guideExists){
 const L=(ja,en)=>t(l,ja,en);
 const list=budgetRoutes.map(r=>{const row=starterRoutes.find(x=>x.slug===r.slug);if(!row||!guideExists(r.slug,row.guide))throw Error('Missing budget decision guide '+r.slug);return '<div class="hi-copy"><h3>'+j(l,r.title)+'</h3><p><a href="'+url('hobbies/'+r.slug+'/')+'">'+esc(name(r.slug))+'</a>：'+j(l,r.test)+'</p><p><b>'+L('続ける費用','Continuing costs')+'</b> '+j(l,r.cost)+'</p><a class="hi-guide" href="'+url('guides/'+r.slug+'/'+row.guide+'/')+'">'+L('道具の選び方','Choose equipment')+' ↗</a></div>';}).join('');
 return '<section class="hi-heading" id="monthly-budget"><h2>'+L('趣味に月いくらかかる？初回と1か月の費用を比較する','How much does a hobby cost per month? Compare initial and recurring expenses')+'</h2><p>'+L('初回の道具・送料と、1回ごとの消耗品・交通費・施設料を分けます。月額費用＝初回の購入費＋月額会費＋（1回の追加費用×月の回数）。初回購入費は購入した月だけに加え、次の月は実際の交換・補充費に置き換えましょう。','Separate initial equipment and shipping from per-visit supplies, transport and access fees. Monthly spending = initial purchases + membership + (cost per session × sessions). Include equipment purchases only in that month; in later months enter actual replacement or replenishment costs.')+'</p><p>'+L('例えば、月4回の趣味で道具2,000円・1回250円と仮定すると初月3,000円、翌月1,000円。購入不要でも1回800円かかる場合は月3,200円。これは計算例で、実際の価格や必要な支出ではありません。自分で確認した価格を当てはめてみてください。','For arithmetic only: at four sessions per month, equipment costing 20 currency units and 2.5 per session totals 30 in the first month and 10 the next month. An equipment-free activity costing 8 per session totals 32 a month. These are hypothetical examples, not market prices or required expenditure. Replace them with prices you actually confirm.')+'</p>'+list+'<p>'+L('無理に道具を買うのではなく、もう一度やりたいことと、今の道具で足りないことを一つずつ書いてから選ぶと、必要な買い物だけが見えてきます。','Write down one thing you want to do again and one limitation of your current equipment before choosing what to buy.')+'</p></section>';
}
export function intentBody(l,key,{name,url,image,guideExists,credit}){
 const v=intentGuides[key],L=(a,b)=>t(l,a,b),groups=v.groups,all=groups.flatMap(g=>g.rows);
 const cards=groups.map((g,i)=>'<section class="hi-group" id="choose-'+(i+1)+'"><div class="hi-heading"><span class="eyebrow">0'+(i+1)+'</span><h2>'+j(l,g.title)+'</h2><p>'+j(l,g.overview)+'</p></div><div class="hi-grid">'+g.rows.map(r=>{
 const row=starterRoutes.find(x=>x.slug===r.slug);if(!row||!guideExists(r.slug,row.guide))throw Error('Missing discovery guide '+r.slug);
 if(key==='low-cost'&&row.cost!=='owned')throw Error('Not an owned-equipment start '+r.slug);
 const href=url('hobbies/'+r.slug+'/');
 return '<article class="hi-card" data-intent-choice="'+r.slug+'"><a href="'+href+'" class="hi-photo">'+image(r.slug)+'</a><div class="hi-copy"><h3><a href="'+href+'">'+esc(name(r.slug))+'</a></h3><p>'+j(l,r.note)+'</p><p><b>'+L('まず試すこと','Try first')+'</b> '+j(l,row.first)+'</p><p><b>'+L('確認したいこと','Before you start')+'</b> '+j(l,row.check)+'</p><a class="hi-guide" href="'+url('guides/'+r.slug+'/'+row.guide+'/')+'">'+L('始め方・道具の選び方','Getting started and choosing gear')+' ↗</a></div></article>';
 }).join('')+'</div><a class="hi-compare" href="'+url('start/')+'#hobby-finder">'+L('場所・費用・時間・人数で比較する','Compare by place, cost, time and company')+' ↗</a></section>').join('');
 return '<article class="section utility home-interest"><nav class="crumb"><a href="'+url('')+'">'+L('ホーム','Home')+'</a> / <a href="'+url('start/')+'">'+L('趣味の見つけ方','Find a hobby')+'</a></nav><span class="eyebrow">'+v.kicker+'</span><h1>'+j(l,v.h1)+'</h1><figure class="hi-hero"><img src="/assets/'+v.heroFile.file+'" alt="'+j(l,v.heroFile.alt)+'" width="'+v.heroFile.width+'" height="'+v.heroFile.height+'" fetchpriority="high" decoding="async"></figure><p class="intro">'+j(l,v.intro)+'</p><nav class="hi-jumps" aria-label="'+L('興味から探す','Explore by interest')+'">'+groups.map((g,i)=>'<a href="#choose-'+(i+1)+'">'+j(l,g.title)+' ↓</a>').join('')+'</nav><section class="hi-heading"><h2>'+j(l,v.methodTitle)+'</h2><p>'+j(l,v.method)+'</p></section>'+(key==='low-cost'?freePrimerBlock(l,name,url)+budgetBlock(l,name,url,guideExists):meetingRouteBlock(l,name,url))+cards+credit(all.map(r=>r.slug))+'<section class="hi-next"><h2>'+L('次の休日、何から始める？','What will you try next weekend?')+'</h2><p>'+L('気になる体験を選び、まず一つ試してみよう。家で楽しめる趣味や、他の興味からも探せます。','Pick one experience and try it. Explore at-home hobbies or other interests too.')+'</p>'+intentLinks(l,url,key)+'<p><a class="text-link" href="'+url('learn/')+'">'+L('全132テーマの無料チェックリスト','Free checklist of all 132 hobbies')+' ↗</a></p></section></article>';
}
export function intentLinks(l,url,exclude){return '<div class="hi-entry">'+Object.entries(intentGuides).filter(([k])=>k!==exclude).map(([k,v])=>'<a href="'+url('start/'+k+'/')+'">'+j(l,v.h1)+' ↗</a>').join('')+(exclude==='at-home'?'':'<a href="'+url('start/at-home/')+'">'+t(l,'家でできる趣味12選','12 hobbies to do at home')+' ↗</a>')+'</div>'}
export function intentSchema(l,key,origin,title,description,name,url){
 const canonical=origin+url('start/'+key+'/'),all=intentGuides[key].groups.flatMap(g=>g.rows);
 return {'@context':'https://schema.org','@type':'CollectionPage','@id':canonical,name:title,description,url:canonical,inLanguage:l,mainEntity:{'@type':'ItemList',itemListElement:all.map((r,i)=>({'@type':'ListItem',position:i+1,name:name(r.slug),url:origin+url('hobbies/'+r.slug+'/')}))}};
}
