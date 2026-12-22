import {realMotion} from './real-motion.mjs';
const active=Object.entries(realMotion).filter(([,v])=>v.active===true).map(([slug,v])=>[slug,{...v,uploadDate:'2026-12-22'}]);
const mossSources=['a-man-planting-in-the-glass-jar-5910452','hands-putting-sand-in-the-glass-plant-pot-5910448','a-person-planting-in-the-glass-jar-5910468','a-person-planting-in-the-glass-jar-5910442','man-fixing-his-terrarium-5909480'].map(s=>({source:'https://www.pexels.com/video/'+s+'/',author:'Anna Shvets',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'}));
const moss={
 active:true,uploadDate:'2026-12-22',video:'moss-terrarium-film.mp4',poster:'moss-terrarium-film-poster.webp',duration:44.958,width:1280,height:720,sources:mossSources,...mossSources[0],
 title:['ガラス瓶の中に森が生まれる45秒','45 seconds in a moss terrarium workshop'],
 intro:['土を器に入れる瞬間、苔を選ぶ指先、ピンセットで仕上げる景色。45秒の実写を通して、小さな森に手を入れる魅力を見てみましょう。','Watch the soil, the hands selecting moss, and the long tweezers arranging a miniature landscape in this 45-second workshop film.'],
 moments:[
 {at:2,start:0,end:4.8,label:['瓶の中の森を整える','Tend a miniature forest'],detail:['手元のピンセットと透明な容器に注目。すでに植えた小さな景色を少しずつ整えています。','Notice the tweezers and the clear bottle as the maker tends a miniature landscape.']},
 {at:8,start:5,end:13.8,label:['土と器を準備する','Prepare the soil and container'],detail:['手で素材を扱い、器の底に土を入れる場面です。','Watch as the material is handled and added to the bottom of the container.']},
 {at:17,start:14,end:21.8,label:['苔を手に取る','Select and shape the moss'],detail:['苔の小さなまとまりを選ぶ指先と粒の違いに注目します。','Look at the small patches of moss and how the maker handles them.']},
 {at:26,start:22,end:29.8,label:['ピンセットと苔','Moss and fine tools'],detail:['苔を見ながら長いピンセットを手に取り、小さな容器の中の景色に向き合います。','The maker studies the moss and picks up long tweezers to work inside a small container.']},
 {at:34,start:30,end:37.8,label:['瓶の首から植栽を整える','Work through the bottle neck'],detail:['狭い口から道具を入れ、ガラスの中の緑に手を加えています。','Watch the tool enter a narrow opening and tend the plants behind the glass.']},
 {at:41,start:38,end:44.7,label:['小さな森の接写','Look closely at the finished green world'],detail:['葉と苔の重なりを近くから眺めると、小さな器に奥行きが生まれます。','The layers of leaves and moss give the tiny container a sense of depth.']}
 ],
 note:['Anna Shvetsによる五つの実写素材を編集。異なる容器の制作風景であり、単一の瓶を最初から最後まで作る手順動画ではありません。','Edited from five real clips by Anna Shvets. Different vessels are shown; this is not a continuous tutorial for building one container.']
};
// A concise collection of substantial, intentional edits, not every short clip.
export const watchFilms=Object.fromEntries([['moss-terrarium',moss],...active]);
const translate=(l,p)=>p[l==='ja'?0:1];
export function videoName(l,s,name){const v=watchFilms[s];return l==='ja'?name+'の実写動画｜'+translate(l,v.title):name+' in motion | '+translate(l,v.title);}
export function videoDescription(l,s){const v=watchFilms[s];return translate(l,v.intro)+' '+(l==='ja'?'実写'+Math.round(v.duration)+'秒、場面選択とスロー再生で見る。':Math.round(v.duration)+' seconds of real footage with chapter selection and slow motion.');}
export function videoSchema(l,s,name,canonical,origin,href){
 const v=watchFilms[s];
 return {'@context':'https://schema.org','@type':'VideoObject','@id':canonical+'#video',
 name:videoName(l,s,name),description:videoDescription(l,s),thumbnailUrl:origin+'/assets/'+v.poster,
 uploadDate:v.uploadDate,duration:'PT'+Number(v.duration.toFixed(3))+'S',contentUrl:origin+'/assets/'+v.video,
 inLanguage:l,isAccessibleForFree:true,mainEntityOfPage:canonical,
 hasPart:v.moments.map(m=>({'@type':'Clip',name:translate(l,m.label),startOffset:m.start,endOffset:m.end,url:canonical+'?t='+m.start})),
 publisher:{'@type':'Organization',name:'HIDDEN WORLDS'},
 isBasedOn:(v.sources||[v]).map(x=>x.source),url:canonical};
}
