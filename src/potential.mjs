import {readFileSync} from 'node:fs';
export const potential=JSON.parse(readFileSync(new URL('./potential/topics.json',import.meta.url),'utf8'));
export const potentialBySlug=Object.fromEntries(potential.map(r=>[r.slug,r]));
export const potentialGroups={
 adventure:['アウトドア・冒険','Outdoor adventures','山、海、雪、風の中で新しい世界を見つける。','Discover worlds among mountains, waves, snow and wind.','#467b86','✦'],
 body:['身体・スポーツ','Body & sport','身体を自在に操る喜び。','Discover the delight of movement and control.','#47654a','◈'],
 culture:['文化・武術','Culture & martial arts','身体の文化に、世界への入口がある。','Discover the cultures that shape human movement.','#8a583c','✦'],
 mind:['知性・教養','Mind & culture','見方、考え方、記憶の使い方が変わる。','Find new ways to observe, think and remember.','#4e6282','✺']
};
export const potentialGroupData={
 adventure:{title:['アウトドア・冒険の趣味｜山・海・雪へ飛び出す','Outdoor Adventure Hobbies: Mountains, Ocean and Snow'],desc:['トレイルランニング、マウンテンバイク、サーフィンやカヤック。外へ広がる趣味の魅力や初心者の体験方法、道具を比べる。','Explore the appeal, introductory experiences and practical gear for trail running, mountain biking, surfing and kayaking.'],lead:['季節や場所が変わるたび、同じ趣味も違う表情を見せます。自分の経験に合うフィールドと必要な装備を見極め、最初は適切な入門体験から楽しみましょう。','Each season and location brings a different side of these sports. Choose appropriate settings and gear for your experience, and begin with a suitable supervised introduction.']},
 body:{title:['身体を自在に操る趣味｜珍しい筋トレ・スポーツ','Unusual Fitness and Movement Hobbies'],desc:['自重運動やケトルベル、スラックライン。力だけでなく、バランス・リズム・観察の楽しさを知る。','Explore bodyweight sport, kettlebells and slacklining through balance, rhythm and observation.'],lead:['記録だけでは測れない身体の技術。最初は見学や安全な施設での体験から、心惹かれる動きを探してみましょう。','There is more to movement than records. Start by observing or visiting an appropriate supervised facility.']},
 culture:{title:['世界の身体文化・武術を知る趣味','World Movement Cultures and Martial Arts'],desc:['忍者の歴史、道場の礼法、世界の演舞や音楽。身体文化が育った背景や価値観を知る趣味。','Discover historical sources, dojo etiquette, and the music and performance traditions of the world.'],lead:['勝ち負けだけでなく、礼法、楽器、衣装、仲間との関わりに注目してみてください。','Look beyond competition to etiquette, instruments, clothing and community.']},
 mind:{title:['知性と教養を広げる趣味｜記憶術・調香・チェス','Hobbies for Curiosity, Memory and Culture'],desc:['記憶の宮殿、香りの配合、チェス、暗号、神話。新しい見方と会話の種を発見する趣味。','Explore memory palaces, perfume composition, chess, classical puzzles and mythology.'],lead:['普段は見えない仕組みを発見し、自分の言葉で誰かに説明できる楽しさを味わいましょう。','Discover an overlooked pattern and enjoy explaining it in your own words.']}
};
export const potentialLabGroups=['body1','body2','body3','culture','mind1','mind2','active'];
export function validatePotential(){
 const pair=x=>Array.isArray(x)&&x.length===2&&x.every(y=>typeof y==='string'&&y.trim().length>0);
 const https=x=>{try{return new URL(x).protocol==='https:'}catch{return false}};
 const seen=new Set(),assets=new Set(),source=new Set();
 for(const x of potential){
  if(!/^[a-z0-9-]+$/.test(x.slug)||seen.has(x.slug)||!Object.hasOwn(potentialGroups,x.category)||!potentialLabGroups.includes(x.labGroup))throw Error('Invalid potential topic '+x.slug);
  seen.add(x.slug);
  for(const k of ['name','intro','story','history','lab'])if(!pair(x[k]))throw Error(x.slug+' missing '+k);
  if(!Array.isArray(x.images)||x.images.length<5)throw Error(x.slug+' needs five images');
  for(const im of x.images){
    if(!/^[a-z0-9-]+\.webp$/.test(im.file)||assets.has(im.file)||!im.author||!pair(im.alt)||!https(im.sourceUrl)||!im.license||!(/^(PD|Public Domain|CC0|CC BY(?:-SA)?(?: |$))/i.test(im.license)||im.license==="Pexels License"&&im.licenseUrl==="https://www.pexels.com/license/"&&im.sourceUrl.startsWith("https://www.pexels.com/photo/"))||/BY-N[CD]/i.test(im.license)||source.has(im.sourceUrl))throw Error(x.slug+' missing or duplicate image rights '+im.file);
    if(!https(im.licenseUrl)&&!/^PD|Public Domain/i.test(im.license))throw Error(x.slug+' missing license URL');
    assets.add(im.file);source.add(im.sourceUrl);
  }
  if(x.types.length<3||x.types.some(v=>!pair(v.name)||!pair(v.description)||!x.images.some(im=>im.file===v.image)))throw Error(x.slug+' incomplete illustrated varieties');
  if(!x.gear.length||x.gear.some(v=>!pair(v.name)||!pair(v.description)||!v.keyword))throw Error(x.slug+' missing gear');
  if(x.guides.length!==3||new Set(x.guides.map(g=>g.slug)).size!==3)throw Error(x.slug+' needs distinct guides');
  for(const g of x.guides){
   if(!/^[a-z0-9-]+$/.test(g.slug)||!pair(g.title)||!pair(g.intro)||g.sections.length<3||g.sections.some(s=>!pair(s.heading)||!pair(s.body))||!g.sources.length||g.sources.some(s=>!s.name||!https(s.url)))throw Error(x.slug+' invalid guide '+g.slug);
  }
 }
}
validatePotential();
