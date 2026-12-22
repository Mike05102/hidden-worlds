import {motionPanel} from './real-motion.mjs';
const pair=(a,b)=>[a,b],P=(author,path)=>({author,source:'https://www.pexels.com/video/'+path+'/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'});
const clips={
 floor:{...P('cottonbro studio','woman-doing-a-handstand-4327275'),video:'p0-hand-floor.mp4',poster:'p0-hand-floor-poster.webp',width:720,height:1366,duration:29,active:true,
 title:pair('静けさの中で、身体が空へ伸びる。','In a moment of stillness, the body rises.'),
 intro:pair('床のマットで演技する経験者。肩と手の位置、身体の輪郭が変化する瞬間を、動きの中で見つける。','An experienced performer on a floor mat. Observe how the shoulders, hands and outline of the body change in motion.'),
 note:pair('熟練者の演技を鑑賞するための映像。練習手順ではありません。初めての方は有資格の指導者がいる安全な施設で相談を。','Experienced performance for observation, not practice instructions. Beginners should consult a qualified instructor in an appropriate facility.'),
 moments:[
 {at:5.5,start:3.5,end:9,label:pair('床から離れる瞬間','Leaving the floor'),detail:pair('手がマットに残ったまま身体の位置が変わる。手の位置と胴体の輪郭を交互に見る。','The hands stay on the mat while the body changes position. Compare the position of the hands with the outline of the torso.')},
 {at:13,start:10,end:19,label:pair('静止に見えるバランス','Balance that looks still'),detail:pair('足先が高く伸びる時間にも姿勢の小さな変化がある。肩から手までの位置を観察する。力の大きさは映像だけでは測れない。','Even while the feet point upward, small postural changes occur. Notice the shoulder and hand positions; force cannot be measured from the clip alone.')},
 {at:23,start:20,end:26,label:pair('床へ戻る軌跡','The return toward the floor'),detail:pair('足の方向が変わる間も手は床の上にある。静止した作品写真では見えなかった支持と動きの関係。','The feet change direction while the hands remain on the floor, revealing a relationship between support and motion that a still image cannot show.')}
 ]},
 stage:{...P('Tima Miroshnichenko','a-woman-hand-standing-at-the-gym-6572682'),video:'p0-hand-stage.mp4',poster:'p0-hand-stage-poster.webp',width:1080,height:720,duration:20.48,active:true,
 title:pair('片手でつくる、空中の水平線。','A horizon held in one hand.'),
 intro:pair('マットのある体育館で演技する体操選手。別の映像で、空中の身体と支点の位置関係を見る。','A gymnast performs in a matted gym. This separate clip reveals the relationship between the body and its visible support.'),
 note:pair('別の熟練演技者による会場での実演。練習方法や安全な体重配分を示すものではありません。','A separate skilled performer in a gym; not an instruction for practice or safe load distribution.'),
 moments:[
 {at:6.5,start:4.5,end:8.1,label:pair('支点が残る','A fixed support'),detail:pair('身体の輪郭が水平方向へ伸びる。台の上の手と胴体の向きが変わる様子に注目。','The body extends horizontally; observe the changing relationship between hands on the supports and torso orientation.')},
 {at:11.5,start:8.7,end:15,label:pair('片手の演技','One-hand performance'),detail:pair('腕の一方が上へ伸び、もう一方の手が台に残る。ここでは見える接点だけを観察する。','One arm extends upward while the other hand remains on its support. Observe only the visible points of contact.')},
 {at:17.5,start:15.2,end:19,label:pair('着地へ戻る','Returning to the mat'),detail:pair('伸びていた身体の形が変わり、足元がマットへ戻る。演技の終わりまでが見える一連の場面。','The extended shape changes and the feet return to the mat, completing the visible performance.')}
 ]},
 rc:{...P('Ivan Chumak','toy-car-drifting-on-asphalt-10075365'),video:'p0-rc-slide.mp4',poster:'p0-rc-slide-poster.webp',width:1280,height:720,duration:2.6,active:true,
 title:pair('車体は左へ、進路は斜めへ。','The car points left while its path bends.'),
 intro:pair('屋内コースではない舗装面の短い走行例。車体の先端が向く方向と、車が画面を移動する方向の違いをスローで見る。','A short outdoor asphalt example, not an indoor circuit. Slow it down to compare which way the nose points and which way the car moves across the frame.'),
 note:pair('同じ2.6秒の走行を繰り返し観察する。移動と向きの目印は実映像の位置を画面上で読み取った概略で、実距離・実角度ではありません。','Repeat the same 2.6-second run. Tracking markers approximate positions in the video image, not real-world distances or angles.'),
 moments:[
 {at:.45,start:.32,end:.85,label:pair('横を向いて入る','Entering sideways'),detail:pair('赤い車が右下から現れ、車首は左に向く。同じ瞬間に車体全体は画面上方へも移動している。','The red car enters from the lower right with its nose pointing left, while the whole vehicle is also travelling upward in the image.')},
 {at:1.05,start:.65,end:1.45,label:pair('曲線の途中','Mid-arc'),detail:pair('車体の向きは左寄りだが、たどる位置は左上へ移る。進行方向と車体向きが一致しない場面を見比べる。','The body points mostly left while its position travels up-left. Compare heading with movement direction in this part of the arc.')},
 {at:1.85,start:1.45,end:2.13,label:pair('曲線の出口','Leaving the arc'),detail:pair('車は左上の画面端へ近づく。ここでのカメラ映像だけではタイヤ角や操作量は測定できない。','The car approaches the upper-left edge. This camera angle cannot establish exact steering angle or transmitter inputs.')}
 ]}
};
const css='<link rel="stylesheet" href="/assets/p0-motion-20261222.css"><script type="module" src="/assets/p0-motion-20261222.mjs"></script>';
export function p0Motion(l,slug){
 const jp=l==='ja',t=(a,b)=>jp?a:b,j=p=>p[jp?0:1];
 if(slug==='hand-balancing')return css+'<section class="p0-motion p0-hand" data-p0-motion="hand-balancing" lang="'+l+'"><span class="eyebrow">BODY IN MOTION</span><h2>'+t('一瞬の静止に、無数の動きがある。','A moment of stillness contains movement.')+'</h2><p class="p0-deck">'+t('足元から離れた身体は、手や肩の位置とどう関わるのか。二つの異なる演技を同じ方法で観察する。','How do hands and shoulders relate to a body off the ground? Observe two distinct performances in the same way.')+'</p><div class="p0-choices" data-p0-tabs role="group" aria-label="'+t('演技を選ぶ','Choose a performance')+'"><button type="button" data-p0-choice="floor" aria-pressed="true"><b>01</b> '+t('床の手倒立','Floor handstand')+'</button><button type="button" data-p0-choice="stage" aria-pressed="false"><b>02</b> '+t('片手のバランス','One-hand balance')+'</button></div>'+['floor','stage'].map((v,i)=>'<div data-p0-view="'+v+'"'+(i?' hidden':'')+'><h3>'+j(clips[v].title)+'</h3>'+motionPanel(l,slug,clips[v])+'</div>').join('')+'<p class="p0-editorial">'+t('体重を支える圧力や筋力は映像から直接測れません。見える動きを観察するための展示です。','Pressure and muscular force cannot be measured directly from the video. This exhibit is about observing visible movement.')+'</p></section>';
 if(slug==='indoor-rc-drift')return css+'<section class="p0-motion p0-rc" data-p0-motion="indoor-rc-drift" lang="'+l+'"><span class="eyebrow">BODY & PATH / DRIFT</span><h2>'+t('車の向きと、車の進む方向が違う瞬間。','When a car points one way and travels another.')+'</h2><p class="p0-deck">'+t('短い走行から横滑りを読み解く。まず車体だけを見てから、画面上の軌跡と車首の向きを重ねて確かめる。','Read a slide from one short run. Watch the vehicle, then overlay its observed image-space path and heading.')+'</p><div data-p0-view="rc"><h3>'+j(clips.rc.title)+'</h3>'+motionPanel(l,slug,clips.rc)+'</div><div class="p0-observation"><button type="button" data-p0-overlay aria-pressed="false">'+t('車体の向きと移動の軌跡を重ねる','Show nose and observed travel path')+'</button><p data-p0-legend hidden><span class="p0-nose">'+t('実映像の車首の向き','Observed nose direction')+'</span><span class="p0-trail">'+t('画面内の車体中心の軌跡','Observed image-space centre path')+'</span></p></div><a class="p0-official" href="https://www.teamyokomo.com/en/blogs/events/round-26">'+t('国内の屋内ドリフトコース：大会映像と現場の記録（ヨコモ公式）','Indoor drift circuit: official event footage and report (YOKOMO)')+' ↗</a><div class="p0-official-film"><h3>DRIFT DANCE</h3><p>'+t('仲間と走る屋内コースへ。ヨコモ公式のイベント映像を、公開プレイヤーで見る。','Enter the indoor circuit with fellow drivers. Watch YOKOMO’s official event film in its public player.')+'</p><button type="button" data-p0-official-play>'+t('▶ DRIFT DANCE を見る','▶ Watch DRIFT DANCE')+'</button><div data-p0-official-frame hidden></div><small><a href="https://www.teamyokomo.com/en/pages/about">YOKOMO</a> · <a href="https://www.youtube.com/watch?v=fVI27V3DSf8">'+t('YouTubeで開く','Open on YouTube')+'</a></small></div></section>';
 return '';
}
export {clips as p0Clips};
