import {catalog} from './collections.mjs';
// Primary discovery categories, deliberately different from desired outcomes.
// Entries remain in their existing canonical collections; no new URLs are needed.
export const worlds=[
 {key:'body',groups:['body'],photo:'calisthenics',label:['筋トレ・身体能力','Fitness & body skills'],intro:['力・バランス・動きを磨く','Strength, balance and movement'],accent:'#c7da53',start:'calisthenics'},
 {key:'adventure',groups:['adventure'],photo:'trail-running',label:['アウトドア・冒険','Outdoor adventure'],intro:['山・海・雪を舞台に新しい自分へ','Explore the outdoors, discover yourself'],accent:'#9fddcf',start:'trail-running'},
 {key:'culture',groups:['culture'],photo:'capoeira',label:['武術・身体文化','Martial arts & movement culture'],intro:['身体に宿る技と伝統を知る','Discover traditions in motion'],accent:'#efad73',start:'capoeira'},
 {key:'craft',groups:['paper','textile','object'],photo:'cyanotype',label:['手仕事・アート','Craft & art'],intro:['手を動かして作品を生み出す','Make something of your own'],accent:'#e9c88b',start:'collage-art'},
 {key:'nature',groups:['nature'],photo:'moss-terrarium',label:['自然・植物','Nature & plants'],intro:['身近な自然に驚く','Find wonders close to home'],accent:'#8cce79',start:'birdwatching'},
 {key:'optical',groups:['optical'],photo:'bismuth-crystals',label:['科学・観察','Science & observation'],intro:['見えない構造や光に出会う','See hidden structures and light'],accent:'#9fd6ed',start:'bismuth-crystals'},
 {key:'motion',groups:['motion'],photo:'rc-crawling',label:['乗り物・操縦','Vehicles & control'],intro:['動くものを操る喜び','Discover control and motion'],accent:'#f4a99d',start:'rc-crawling'},
 {key:'mind',groups:['mind'],photo:'memory-palace',label:['知性・教養','Mind & culture'],intro:['記憶・思考・知識を広げる','Expand memory and ideas'],accent:'#c7b1f7',start:'memory-palace'}
];
export const worldFor=slug=>worlds.find(w=>w.groups.includes(catalog[slug]?.[0]));
if(Object.keys(catalog).some(s=>worlds.filter(w=>w.groups.includes(catalog[s][0])).length!==1))throw Error('Every hobby must belong to exactly one primary world');
export const worldCount=w=>Object.keys(catalog).filter(s=>worldFor(s)?.key===w.key).length;
