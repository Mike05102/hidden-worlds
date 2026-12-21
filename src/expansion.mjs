import {readFileSync} from 'node:fs';
export const newExhibits=JSON.parse(readFileSync(new URL('./expansion/exhibits.json',import.meta.url),'utf8'));
export const newBySlug=Object.fromEntries(newExhibits.map(x=>[x.slug,x]));
const pair=x=>Array.isArray(x)&&x.length===2&&x.every(t=>typeof t==='string'&&t.trim().length>0);
const https=x=>{try{return new URL(x).protocol==='https:'}catch{return false}};
export function checkExpansion(groups,oldSlugs){
 const seen=new Set(oldSlugs), seenPhotos=new Set();
 for(const r of newExhibits){
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.slug)||seen.has(r.slug)||!Object.hasOwn(groups,r.group)||![1,2,3].includes(r.difficulty))throw Error('Invalid or duplicate new exhibit '+r.slug);
  seen.add(r.slug);
  for(const k of ['name','intro','story','watch'])if(!pair(r[k]))throw Error(r.slug+' missing bilingual '+k);
  for(const k of ['variants','steps','gear'])if(!Array.isArray(r[k])||r[k].length<(k==='gear'?1:2)||!r[k].every(pair))throw Error(r.slug+' missing '+k);
  if(r.photos.length!==2||new Set(r.photos.map(p=>p.file)).size!==2)throw Error(r.slug+' needs two distinct photographs');
  for(const [i,p] of r.photos.entries()){
   if(!/^[a-z0-9-]+\.webp$/.test(p.file)||!pair(p.alt)||!p.author||!p.license||!https(p.sourceUrl)||!https(p.licenseUrl)||p.width<(i===0?1200:900)||p.height<480)throw Error(r.slug+' missing photo rights or resolution '+p.file);
   if(!/^(PD|Public Domain|CC0|CC BY(?:-SA)?(?: |$))/i.test(p.license)||/BY-N[CD]/i.test(p.license))throw Error(r.slug+' has unsupported photo rights '+p.license);
   if(seenPhotos.has(p.sourceUrl))throw Error(r.slug+' reuses image '+p.sourceUrl);
   seenPhotos.add(p.sourceUrl);
  }
 }
}

// Cross-shelf relationships describe what visitors actually see and make, rather
// than the first three alphabetically sorted titles in an entire collection.
export const studyClusters=[
 ['moss-terrarium','kokedama','kusamono','bonsai','alpine-plant-growing','rock-gardening','succulent-arranging'],
 ['botanical-drawing','pressed-flower','ikebana','orchid-display','landscape-nature-journaling','urban-sketching','watercolor-sketchbook'],
 ['insect-macro-photography','mushroom-photography','birdwatching','tide-pooling','cloud-spotting','lunar-observing','sundial-observation'],
 ['paper-making','paper-cutting','paper-model-making','origami-tessellation','pop-up-paper','flipbook-animation','bookbinding','zine-making','collage-art'],
 ['cyanotype','stamp-carving','intaglio-drypoint','letterpress','relief-linocut','woodblock-printing','block-print-textile'],
 ['dip-pen-lettering','calligraphy-brush','asemic-writing','fountain-pen-collecting','fountain-pen-ink-swatches','pastel-drawing'],
 ['sashiko','visible-mending','cross-stitch','quilting','crewel-embroidery','needle-felting','crochet-amigurumi','natural-indigo','shibori'],
 ['loom-weaving','tablet-weaving','tapestry-weaving','basket-weaving','kumihimo','macrame','bobbin-lace','tatting','temari'],
 ['book-nook','miniature-dollhouse','paper-clay-miniatures','model-railways','model-sailing-ships','terracotta-figurines'],
 ['kintsugi','ceramics-handbuilding','wheel-pottery','mosaic-art','stained-glass','wooden-marquetry','woodturning'],
 ['bismuth-crystals','fluorescent-minerals','kaleidoscope-collecting','stereoscopy','urban-night-photography','analog-film-photography','pinhole-camera'],
 ['coin-collecting','watch-collecting','fountain-pen-collecting','mechanical-keyboards'],
 ['rc-crawling','indoor-rc-drift','motorcycle-gymkhana','bicycle-trials','fingerboarding','yo-yo-tricks','disc-golf','kite-flying']
];
export function nextExhibits(slug,sameShelf,has){
 const linked=studyClusters.flatMap(group=>{
  const i=group.indexOf(slug);
  return i<0?[]:[...group.slice(i+1),...group.slice(0,i)];
 });
 const i=sameShelf.indexOf(slug);
 return [...new Set([...linked,...sameShelf.slice(i+1),...sameShelf.slice(0,i)])].filter(x=>x!==slug&&has(x)).slice(0,3);
}
