import {P,W,scene,reveal} from './journey-helpers.mjs';
const pan=W('night-pan-car',1720,1145,'Takashi Hososhima','2.0','A_car_running_through_full_of_lights_(7346712116).jpg',['車は形を残し、夜の街灯が左右に流れた流し撮り','A car keeps its outline while city lights smear sideways in a panning shot']);
const fixed=P('night-fixed-lanes',1720,1147,'Ihavenoidea49','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/','https://commons.wikimedia.org/wiki/File:Marsha_Sharp_Freeway_Light_Trails.jpg',['道路に沿って伸びる白と赤の光跡','White and red light trails following the road']);
const player=W('yoyo-string-player',1720,1376,'Benson Peter Arudo','4.0','Kenyan_Yoyo_player.jpg',['両手の間にヨーヨーのひもを張って技を見せるプレイヤー','A yo-yo player holding a string shape between his two hands']);
const string={...W('yoyo-string-closeup',1540,1148,'Benson Peter Arudo','4.0','Kenyan_Yoyo_player.jpg',['同じ写真の拡大。両手の指にかかるオレンジ色のヨーヨーのひも','A crop of the same photo showing the orange string over the player’s fingers']),cropped:true};
export const morningMotion={
 'urban-night-photography':{
  tone:'night',label:['夜の光で試す','Try two ways to catch night light'],
  title:['車を止めるか、街を止めるか。','Freeze the car, or freeze the street?'],
  deck:['同じ「夜の流れる光」でも、カメラが何についていくかで、まるで違う一枚になります。先にどちらを止めたいか選んでください。','Night lights can streak in two very different ways. Pick what you want to keep sharp, then look for what moves around it.'],
  scenes:[
   {...scene('night-shutter',['何を止める？','What will you freeze?'],['同じ光でも、時間の写り方が変わる','The same kind of light can record time differently'],['これは別々の場所で撮った実写です。秒数だけを変えた実験ではありません。車を追うと背景が流れ、カメラを動かさなければ光が道路の形をなぞります。','These are photographs from different locations, not a timed test of the same scene. Following the car sends the background streaking; holding the camera still lets moving lights trace the road.'],pan),
    legend:['止めたいものを選ぶ','Choose what to keep sharp'],compareNote:['別々の撮影例・WebP変換','Separate photographic examples encoded as WebP'],compare:[
     [['車を止める','Freeze the car'],['1/3秒の流し撮り。小さく写った黒い車を探すと、背景だけが横に流れています。','A 1/3-second pan. Find the small black car: the city streaks around it.'],null],
     [['街を止める','Freeze the street'],['120秒の長時間露光。道路や橋の形はそのまま、赤と白の光が道をなぞります。','A 120-second exposure. The road and bridge keep their shape while white and red lights draw the lanes.'],fixed]
    ]},
   reveal(scene('street-rhythm',['足元に景色を見つける','Find a scene at street level'],['シャッターの前に、立つ場所を変える','Change where you stand before changing the shutter'],['東京の街の別の実写です。明るい看板だけでなく、奥へ続く通りの向きや、手前の光がどこで途切れるかを見てください。','In another photograph from Tokyo, look beyond the bright signs. Follow the direction of the street and notice where the foreground light stops.'],1),['次に撮る一枚を決める','Plan your next picture'],['一晩に一枚だけ撮るなら、明るい窓が一つある通りで、建物の線と人や光の動きのどちらを残すか決めます。立ち止まっても通行を妨げない場所から。','If you make just one picture, try a street with a single bright window. Decide whether the building’s edges or the passing movement should stay sharp. Shoot from a place where stopping will not obstruct anyone.'])
  ]
 },
 'yo-yo-tricks':{
  tone:'track',label:['ひもの動きを読む','Read the yo-yo string'],title:['ヨーヨーではなく、ひもを追う。','Follow the string, not the yo-yo.'],
  deck:['二つの手の間に、回転したままの小さな車輪を迎えにいく。実演の一瞬から、速すぎて見落とす手元に寄ってみましょう。','Between two hands there is a string shape waiting for a spinning yo-yo. Move into one real frame of a trick and look at what goes by too quickly to notice.'],
  scenes:[
   {...scene('follow-the-string',['全身から指先へ','From the player to his fingers'],['指一本の位置で、ひもの道が変わる','One finger changes the path of the string'],['ケニアのプレイヤーを写した一枚。先に全体で両手の高さを見て、次に同じ写真の指先を拡大してください。完成した技の名前を覚えるより、ひもを支えている指を一つ見つけると面白くなります。','Start with the height of both hands in this photograph of a Kenyan player. Then open a crop of the same frame. Before you learn the trick’s name, find one finger supporting the string.'],player),
    legend:['同じ実写の見方を変える','Change the view of the same photograph'],compareNote:['同じ写真の全体と切り出し・WebP変換','Full photograph and crop, encoded as WebP'],compare:[
      [['全体','Whole frame'],['離れた二つの手で、ひもの高さが決まります。','The hands, held apart, set the height of the string.'],null],
      [['指先に寄る','Close on the fingers'],['オレンジのひもが指に触れる場所から目でたどります。','Start where the orange string meets a finger and trace it.'],string]
    ]},
   reveal(scene('gap-in-the-yo-yo',['本体のすき間を見る','Look into the gap'],['ひもが乗る場所を、形から考える','Read the shape where the string lands'],['横から見た本体を拡大すると、左右が開いて中央にすき間があります。写真の形は、実演でひもの途中にヨーヨーを乗せる技ともつながっています。','Open the side view. The body flares out on either side of the gap. That shape relates directly to tricks that land the spinning yo-yo on a segment of string.'],1),['形と技のつながりを見る','See how shape changes a trick'],['大きく開いた形は、ひもが本体のすき間に入る狙いをつけやすくします。最初は技を増やすより、まっすぐ落とし、手に戻す動きを揃えるところから。','A flared body gives the string a wider path into the gap. For a first session, work on a straight throw and clean return before collecting tricks.'])
  ]
 },
 'bicycle-trials':{
  tone:'track',label:['台の高さで見てみる','See it at obstacle height'],
  title:['行ける道より、止まれる場所を探す。','Look for a place to stop, not just a way through.'],
  deck:['舗装路で大切なスピードは、ここでは主役ではありません。選手と車体の実写から、「次の一歩をどこに置くか」が分かる三つの場面へ。','On a trials bike, speed is not the main event. Read three real photographs to see how riders and bikes are fitted to a new kind of terrain.'],
  scenes:[
   reveal(scene('trials-line',['次に置く前輪を読む','Read the next landing'],['台の高さではなく、端に注目','Look at the edge, not just the height'],['スペインの大会で、台の端に対して車輪がどこにあるか見てください。高さに目を奪われますが、車輪が置ける面の形も重要です。', 'At this competition in Spain, look at the wheel in relation to the platform’s edge. The height draws the eye, but so does the shape of the surface available for a wheel.'],1),['観戦するときの見どころ','Where to look when you watch'],['派手な跳躍の前後で、選手がどこで一瞬止まるかに注目。次の置き場所を決めてから動き始めると、短いコースにも選手ごとの違いが見えます。','Watch where each rider stops for a moment before or after the jump. Those pauses make different approaches visible even on a short course.']),
   scene('trials-clearance',['ペダルの下に寄る','Close in below the pedal'],['靴のすぐ下に、道との距離がある','The distance to the ground is right beneath the shoe'],['競技用の20インチ車の接写。靴、ペダル、タイヤと視線を移すと、足を置く位置と地面の離れ方が見えてきます。競技会で別の車体を見たら、最初に同じ三点を探してください。','In this close-up of a 20-inch trials bike, move your eye from shoe to pedal to tire. Notice the distance between the rider’s foot and the terrain. At an event, look for these three points on different bikes.'],W('bike-trials-frame',1391,1720,'Steve Bennett','3.0','MTB_Trials_6_Stevage.jpg',['赤い靴とペダル、その下にトライアル車の太いタイヤ','A red shoe, a pedal and the thick tire of a trials bicycle'])),
   scene('trials-second-angle',['屋外コースを観察する','Read an outdoor obstacle'],['速さより、自分で選ぶ余白がおもしろい','The choices matter more than outright speed'],['屋外の別の場面です。大きく上がった前輪だけでなく、地面の近くに残る後輪にも目を移してください。最初の観戦で詳しいルールを知らなくても、一人の選手を決めて「跳ぶ前にどこを見るか」を追うだけで競技が変わって見えます。','In this outdoor scene, look past the high front wheel to the rear wheel close to the ground. You do not need every rule at your first event: pick one rider and see where they look before they move.'],W('bike-trials-outdoor',816,612,'Tam Tam','2.0','Bicycle_trial.jpg',['前輪を大きく持ち上げる自転車トライアルの選手','Bicycle trials rider lifting the front wheel']))
  ]
 }
};
