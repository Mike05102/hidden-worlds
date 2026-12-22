// Actual people and activity footage, separate from fantasy and editorial art.
const people={
 'moss-terrarium':{
  label:['小さな森を育てる人。','The person behind a miniature forest.'],
  text:['ふだんの暮らしの一角で、植物の形をひとつずつ整えていく。自分の手でつくった小さな風景が、部屋に帰る楽しみになる。','In a corner of an ordinary room, a maker adjusts each plant. A tiny landscape made with your own hands becomes a small pleasure to return to.'],
  video:'moss-maker',photo:'moss-maker-portrait.webp',author:'Anna Shvets',source:'https://www.pexels.com/video/a-man-planting-in-the-glass-jar-5910452/',photoSource:'https://www.pexels.com/photo/a-man-in-white-shirt-holding-a-green-plant-in-a-clear-glass-jar-5830818/',
  alt:['眼鏡をかけた男性がピンセットでガラス容器の植物を整える','A man with glasses tending plants in a glass jar with tweezers']},
 'calligraphy-brush':{
  label:['一筆に、目を奪われる。','A single stroke can command attention.'],
  text:['筆を立て、ゆっくり動かすだけで、線の表情が変わる。伝統衣装の筆文字作家が、紙に向き合う姿を眺めてみよう。映像は筆の文化の一例です。','Hold the brush upright and watch the character of a line change as it moves. See an artist in traditional clothing concentrating on the paper. This is one example of brush-writing culture.'],
  video:'brush-artist',photo:'brush-artist-portrait.webp',author:'cottonbro studio',source:'https://www.pexels.com/video/a-woman-doing-calligraphy-9478307/',photoSource:'https://www.pexels.com/photo/woman-in-her-traditional-clothes-holding-a-brush-for-calligraphy-9478276/',
  alt:['伝統衣装の女性が筆を持ち、紙に文字を書く','A woman in traditional attire writing with a brush on paper']},
 'kettlebell-sport':{
  label:['身体を動かすことが、楽しみになる。','Making movement something to look forward to.'],
  text:['青空の下でケトルベルを動かす姿から、重さと身体のリズムに意識が向く。これはケトルベルを使う運動の一例で、競技の正式な実技や初心者向けの手順ではありません。','An outdoor workout draws attention to the interplay of weight and rhythm. This is an example of exercise using a kettlebell, not a demonstration of competition technique or a beginner tutorial.'],
  video:'kettlebell-athlete',author:'Serg Alesenko',source:'https://www.pexels.com/video/a-shirtless-man-doing-swings-with-a-kettlebell-on-a-sandy-beach-15700446/',
  alt:['浜辺でケトルベルを動かす男性','A man exercising with a kettlebell on a beach']}
};
export function peopleInWorld(l,s){
 const d=people[s];if(!d)return '';const t=(a,b)=>l==='ja'?a:b,p=x=>t(...x);
 return '<section class="section people-world" data-people-world="'+s+'" aria-labelledby="people-world-title"><div class="people-world-copy"><span class="eyebrow">PEOPLE / REAL LIFE</span><h2 id="people-world-title">'+p(d.label)+'</h2><p>'+p(d.text)+'</p></div><div class="people-world-media'+(d.photo?' has-portrait':'')+'">'+(d.photo?'<figure><img loading="lazy" decoding="async" src="/assets/'+d.photo+'" alt="'+p(d.alt)+'"></figure>':'')+'<figure><video playsinline controls muted preload="none" poster="/assets/'+d.video+'-poster.webp" src="/assets/'+d.video+'.mp4" aria-label="'+p(d.alt)+'"></video><button class="people-world-play" data-people-play type="button" hidden>▶ '+t('映像を再生','Play footage')+'</button></figure></div><details class="people-world-credit"><summary>'+t('映像・写真の出典','Footage & photo credits')+'</summary><a href="'+d.source+'">'+d.author+' · '+t('映像','Footage')+'</a>'+(d.photoSource?' · <a href="'+d.photoSource+'">'+t('写真','Photo')+'</a>':'')+' · <a href="https://www.pexels.com/license/">Pexels License</a></details></section>';
}
