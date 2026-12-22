// The photo credits in the article also apply to the interactive crops.
const exhibits={
 'fountain-pen-ink-swatches':[
  ['紙の上で線がほどける','Where the line unravels'],
  ['罫線に指でイニシャルを書いて、紙の吸い込みを変えよう。細い線が隣の線とつながるのはいつ？','Write your initials on the ruled paper. Change the absorbency until two fine strokes bleed into each other.'],
  ['手紙の宛名がつぶれた夜、封筒の切れ端に同じ名前を三度。細いペン先とにじみにくい紙の組み合わせが見つかれば、次は友達に小さな色見本を添えられます。','After an address blurs, try the same name three times on an envelope offcut. Find a fine nib and paper that hold the gaps in each letter, then slip a tiny colour sample into a friend’s letter.'],
  [['吸い込み','Absorbency',0,100,32,'%'],['ペン幅','Nib width',1,9,4,'']],['書き直す','Clear writing']],
 'lunar-observing':[
  ['ティコの光条を追う','Follow Tycho’s rays'],
  ['満月の下半分に白い筋が集まる場所があります。月齢を戻すと、いつ光の境がそこを横切る？','Find the hub of white streaks below the centre at full moon. Wind back the lunar age. When does the edge of daylight pass over it?'],
  ['夕食後、同じ窓から三晩。双眼鏡を窓枠で支え、光と影の境だけをスケッチして家族と重ねると、月が丸くなる速さが見えてきます。観察は日没後に。','After sunset on three evenings, brace binoculars against a window frame. Sketch just the edge of the light, then stack the family’s tracings to see how fast the Moon fills out.'],
  [['月齢','Moon age',0,29.5,14.8,'d',0.1]],['ティコを拡大','Zoom to Tycho'],'large','CC BY-SA 3.0'],
 'bicycle-trials':[
  ['前輪の荷重を抜ける？','Can you unload the front wheel?'],
  ['写真上で仮の重心を後輪側へ。前輪に残る重さを10%以下にしよう。横から見た静止モデルで、写真から実際の荷重は測れません。','Shift a virtual centre of mass towards the rear until the front carries 10% or less. This static side-view model uses the wheel positions as landmarks. Actual forces cannot be read from this photograph.'],
  ['仲間と平地で、ブレーキを握ったまま腰を少し後ろへ。前輪が軽くなる瞬間を横から撮ってもらうと、自分の感覚と姿勢の差が分かります。整備した車体とヘルメットで、最初は両足を地面に。','On level ground, hold both brakes and ease your hips back. Ask a friend for a side view as the front feels lighter. Compare posture with sensation. Start with a serviced bike, helmet and both feet planted.'],
  [['前輪からの位置','Position from front',0,100,46,'%'],['人と車体','Rider + bike',40,115,72,'kg']],null,'large','CC BY-SA 3.0'],
 'disc-golf':[
  ['右へ逃がして、左へ戻す','Start right, finish left'],
  ['右投げバックハンドの終盤の左カーブを見込んで、写真に置いた白い輪を狙おう。風を変えたら同じ向きで届く？','Allow for the late left fade of a right-handed backhand. Aim for the white ring added to the photo. Can you repeat the shot in a crosswind?'],
  ['公園の専用コースで、友達と同じ短いホールを二周。まっすぐ飛ぶパターを一枚借り、木のどちら側を通すか言ってから投げると、距離より狙いの話で盛り上がります。人がいないことを確認してから。','Try one short hole twice with a friend on a designated course. Borrow a straight putter and call which side of a tree you’ll pass. Once the fairway is clear, throw and compare lines instead of distances.'],
  [['投げ出す向き','Release direction',-20,24,13,'°'],['横風（＋は右へ）','Crosswind (+ right)',-6,6,1,'m/s']],['投げる','Throw'],'large','Public domain'],
 'fingerboarding':[
  ['テールの一押しで段差へ','Pop onto the ledge'],
  ['後ろ指で弾く強さと前指を滑らせるタイミングを決め、板を水平に着地させよう。','Set the force of the rear finger and the moment the front finger slides. Try to land level on the ledge.'],
  ['宿題の後、ノート一冊を段差に。スマホのスロー動画を友達と止めて見ると、空中で板が立つ理由が分かります。指が滑りにくいデッキテープの一枚から。','After homework, a notebook becomes a ledge. Pause a slow-motion clip together to see why the nose stays high. Start with one board with grippy tape.'],
  [['弾く強さ','Pop',25,100,55,'%'],['前指を送る時刻','Slide timing',40,300,240,'ms',10]],['オーリーを試す','Try an ollie']],
 'indoor-rc-drift':[
  ['横を向いたまま出口へ','Slide through the exit'],
  ['車体の向きと進む向きは別。後輪を滑らせ、逆方向に切る量を調整して、黄色のゲートを通そう。','The nose and the direction of travel can diverge. Break rear grip, then try enough opposite lock to slide through the yellow gate.'],
  ['レンタル車で同じコーナーを三周。仲間に出口から見てもらい、送信機の切り戻しだけを変えると、速さよりも二台の間隔をそろえる面白さが見えてきます。タイヤはコース指定を確認。','Borrow a car for three laps. Ask a friend to watch the exit as you vary only the steering correction. Holding a gap between two cars becomes its own challenge. Check the track’s required tyres first.'],
  [['後輪の滑り','Rear slip',5,55,37,'°'],['逆ハンドル','Opposite lock',0,50,10,'°']],['走らせる','Run the corner']],
 'kite-flying':[
  ['糸を倍にしたら高さは？','Twice the line, twice the height?'],
  ['まず糸の長さを固定して風を弱めます。糸を繰り出しても凧が上がらなくなる境目を探してみよう。','Keep the line fixed and ease off the wind. Find the point where paying out more line no longer lifts the kite.'],
  ['海辺で子どもが先に気づくのは、手に戻る小さな震え。一本糸の軽い凧と糸巻きで、風が変わるたびに交代して引きを比べよう。人や電線、空港から離れた許可された広場で、雷や強風の日は休みます。','At the coast a child notices a tremor in the line first. Trade the reel of a light single-line kite and compare the pull. Use an approved open space far from people, wires and airports. Skip storms and strong winds.'],
  [['風速','Wind',1,7,4,'m/s',0.1],['糸の長さ','Line out',5,35,23,'m']],null],
 'yo-yo-tricks':[
  ['ひもの長さで拍を変える','Change the beat with string length'],
  ['左右に振る「ブランコ」のリズムを、毎分120拍の光に合わせよう。端から端までが一拍。','Match a rocking yo-yo to the pulse at 120 beats per minute. Count one beat from one extreme to the other.'],
  ['友達が手をたたくたびに、ひもの三角の中を片道ずつ。まずは引いて戻る機種で、回さずに形をつくると、どの指が通り道を狭めていたか分かります。','Have a friend clap while you rock through the string triangle. Use a responsive yo-yo and make the shape with the axle still first. You’ll spot which finger is blocking the path.'],
  [['振り子の長さ','Pendulum length',12,55,40,'cm']],['拍を合わせる','Start the beat'],'large','CC BY-SA 2.0']
};
export function studio(slug,l){
 if(slug==='lunar-observing')return moonExhibit(l);
 if(!Object.hasOwn(exhibits,slug))return '';
 const [title,hint,story,settings,action,image,license]=exhibits[slug];
 const t=(ja,en)=>l==='ja'?ja:en;
 return `<section class="sg" data-event="${slug}">
 <div><span class="eyebrow">${image?'PHOTO + ':''}${t('体験モデル','SIMULATION')}</span>
 <h2>${t(...title)}</h2><p>${t(...hint)}</p></div>
 <div class="sg-stage"><canvas width="1280" height="900" role="img" aria-label="${t(...title)}" ${image?'data-src="/assets/'+slug+'-'+image+'.webp"':''}></canvas>
 <output aria-live="polite"></output></div>
 <div class="sg-tools">${settings.map(([ja,en,min,max,value,unit,step=1])=>`<label>${t(ja,en)} <b></b><input type="range" min="${min}" max="${max}" value="${value}" step="${step}" data-unit="${unit}"></label>`).join('')}
 ${action?`<button type="button">${t(...action)}</button>`:''}
 </div><div><p>${t(...story)}</p>
 ${image?`<small>${t('写真の切り抜き・合成。出典は下記の写真クレジット。加工画像も','Photo crop and overlay. See credits below. Modified image also under')} ${license}</small>`:''}</div></section>`;
}

function moonExhibit(l){
 const t=(ja,en)=>l==='ja'?ja:en;
 // Four real selections from the existing NASA SVS 2026 rendered dataset.
 // Use the existing controls themselves so we do not repeat a static gallery.
 const views=[
  [4,'2026-01-21','7.34','細い月','Waxing crescent'],
  [8,'2026-01-25','42.28','上弦付近','Near first quarter'],
  [15,'2026-02-01','99.71','満月付近','Near full'],
  [23,'2026-02-09','50.42','下弦付近','Near last quarter']
 ];
 const pick=views.map(([i,date,phase,ja,en])=>`<button type="button" data-day="${i}" class="moon-jump-photo"><img src="/assets/moon-2026/${String(i).padStart(2,'0')}.webp" alt="${t(`NASA SVSの月面可視化、${date} 12:00 UTC、照らされた割合${phase}%`,`NASA SVS lunar rendering for ${date} 12:00 UTC, ${phase}% illuminated`)}" aria-hidden="true" width="1800" height="1800" loading="lazy" decoding="async"><span>${t(ja,en)}</span></button>`).join('');

 return `<section class="sg sg-moon" data-event="lunar-observing">
 <div><span class="eyebrow">LUNAR ATLAS · 2026</span><h2>${t('月面に朝が来る。','Watch sunrise on the Moon.')}</h2><p>${t('指で1か月を進め、クレーターの縁に影が落ちる瞬間を探そう。満月で初めて気づく白い光条も、同じ月の別の表情です。','Slide through a month and watch dawn uncover crater rims. The white rays that emerge at full Moon reveal another face of the very same landscape.')}</p></div>
 <div class="sg-stage moon-stage"><canvas width="730" height="730" role="img" aria-label="${t('LROの地形データに基づく月の姿','Moon rendered from LRO terrain data')}"></canvas><output aria-live="polite"></output></div>
 <div class="sg-tools moon-tools"><label>${t('1月17日〜2月15日（2026年・UTC）','Jan 17–Feb 15 (2026, UTC)')} <b></b><input type="range" min="0" max="29" step="1" value="8" aria-label="${t('観察日を選ぶ','Select observation day')}"></label>
 <div class="moon-jumps">${pick}</div>
 <button type="button" data-play>${t('1か月を再生する','Play the month')}</button>
 <div class="moon-locations"><button type="button" data-spot="all" aria-pressed="true">${t('月全体','Full disc')}</button><button type="button" data-spot="tycho" aria-pressed="false">${t('ティコ：光条','Tycho: rays')}</button><button type="button" data-spot="copernicus" aria-pressed="false">${t('コペルニクス：影','Copernicus: shadows')}</button></div></div>
 <div><p data-spot-note></p><p>${t('次に晴れた夜、同じ地形を双眼鏡で探してみよう。月齢が近い日を選ぶと、ここで見た光と影を思い出せます。','On the next clear night, find the same landscape through binoculars. A similar lunar age will bring back the play of light and shade you explored here.')}</p><small>${t('NASA Scientific Visualization StudioによるLRO地形・色データを用いた可視化（2026年、地球中心・北上）。1日ごとの代表時刻、拡大は画像内の領域。望遠鏡の倍率を示すものではありません。','NASA Scientific Visualization Studio rendering using LRO terrain and colour data (2026, geocentric, north up). One sample per day; our zoom crops the image rather than representing telescope magnification.')} <a href="https://science.nasa.gov/svs/moon-phase-and-libration-2026/">NASA SVS</a> · <a href="https://science.nasa.gov/mission/lro/">LRO</a></small></div></section>`;
}
