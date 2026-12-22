import {readFileSync} from 'node:fs';
import {catalog} from './collections.mjs';
const raw=readFileSync(new URL('./discovery-paths.tsv',import.meta.url),'utf8').trim().split('\n');
export const goals={
 home:{label:['暮らしを美しく','Make life beautiful'],desc:['身近な空間に、自分の美意識を持ち込む。','Bring your own sense of beauty into everyday surroundings.'],photo:'moss-terrarium',symbol:'✧'},
 create:{label:['作品を生み出す','Create something'],desc:['頭の中のイメージを、人に見せられる形にする。','Turn an idea into something you can show.'],photo:'cyanotype',symbol:'◇'},
 observe:{label:['世界の見方を変える','See the world differently'],desc:['いつもの景色や身の回りの物に、新しい発見を増やす。','Find new things in familiar scenes and everyday objects.'],photo:'bismuth-crystals',symbol:'◉'},
 focus:{label:['集中する時間を持つ','Find your focus'],desc:['一つの作業や観察に意識を向ける習慣を楽しむ。','Enjoy giving your attention to one task or observation.'],photo:'sashiko',symbol:'◎'},
 move:{label:['身体を自在に楽しむ','Enjoy movement'],desc:['速さや強さだけではなく、自分の動きと空間の感覚を楽しむ。','Explore movement, timing and space beyond speed or strength alone.'],photo:'parkour',symbol:'↗'},
 culture:{label:['教養を深める','Explore culture'],desc:['歴史と技の背景を知り、旅や美術、会話の見方を広げる。','Explore the stories behind skills, art, history and everyday culture.'],photo:'ninja-history',symbol:'✦'},
 connect:{label:['人と楽しくつながる','Share an experience'],desc:['共通の話題、作品、遊びをきっかけに、人との時間を楽しむ。','Use a shared interest, artwork or activity to enjoy time with others.'],photo:'capoeira',symbol:'∞'}
};
export const skills={
 composition:['構成力','Composition'],pattern:['パターンを見抜く','Pattern recognition'],observation:['観察する視点','Observation'],light:['光を読む','Reading light'],material:['素材への理解','Understanding materials'],precision:['細部を見る力','Attention to detail'],geometry:['空間を想像する力','Spatial thinking'],rhythm:['リズムと順序','Rhythm and sequence'],balance:['バランス感覚','Balance and control'],strength:['身体への意識','Body awareness'],history:['歴史を読み解く視点','Historical literacy'],memory:['記憶の工夫','Memory techniques'],logic:['選択と論理','Logic and choices']
};
export const paths=Object.fromEntries(raw.map((line,i)=>{
 const [slug,keys,skill,hj,pj,he,pe,...rest]=line.split('|'),g=keys?.split(',');
 if(rest.length||!catalog[slug]||!g||g.length!==2||new Set(g).size!==2||!g.every(x=>goals[x])||!skills[skill]||![hj,pj,he,pe].every(x=>x?.trim()))throw Error('Invalid discovery path line '+(i+1)+' '+slug);
 return [slug,{goals:g,skill,headline:[hj,he],proof:[pj,pe]}];
}));
if(raw.length!==Object.keys(catalog).length||Object.keys(paths).length!==raw.length||Object.keys(catalog).some(s=>!paths[s]))throw Error('Discovery paths must cover all exhibits exactly');
export function bridges(slug){
 const current=paths[slug], group=catalog[slug][0];
 // Prefer a different collection with the same underlying skill; otherwise a different
 // collection connected through the same purpose. Selection is editorial and deterministic.
 const candidates=Object.keys(paths).filter(s=>s!==slug&&catalog[s][0]!==group).map(s=>{
  const v=paths[s],sameSkill=v.skill===current.skill, overlap=v.goals.filter(x=>current.goals.includes(x));
  return {s,sameSkill,overlap,score:(sameSkill?100:0)+overlap.length*10+(v.goals[0]===current.goals[0]?3:0)};
 }).sort((a,b)=>b.score-a.score);
 const out=[],groupsUsed=new Set([group]);for(const row of candidates){const family=catalog[row.s][0];if(row.score<10||groupsUsed.has(family))continue;out.push(row);groupsUsed.add(family);if(out.length===2)break;}
 if(out.length<2){for(const row of candidates){if(!out.some(x=>x.s===row.s)&&row.score>=10){out.push(row);if(out.length===2)break;}}}
 if(!out.length)throw Error('No discovery bridge for '+slug);
 return out;
}
