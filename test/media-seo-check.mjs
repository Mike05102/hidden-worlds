import assert from 'node:assert/strict';
import fs from 'node:fs';
import {catalog} from '../src/collections.mjs';
import {columnTopics} from '../src/field-columns.mjs';
import {watchFilms} from '../src/watch-library.mjs';
import {mainImages} from '../src/media-sitemap.mjs';
const read=p=>fs.readFileSync('dist/'+p,'utf8');
const origin='https://hidden-worlds-91b.pages.dev';
const preview=read('robots.txt').includes('Disallow: /');
const routes=[];
for(const lang of ['','en/']){
 const directory=read(lang+'watch/index.html'),learning=read(lang+'learn/index.html');
 assert.equal((directory.match(/class="watch-card"/g)||[]).length,Object.keys(watchFilms).length);
 for(const s of Object.keys(catalog)){
  assert.ok(learning.includes('href="/'+lang+'hobbies/'+s+'/"'),s+' missing from human index');
  for(const k of Object.keys(columnTopics[s]?.articles||{}))assert.ok(learning.includes('href="/'+lang+'guides/'+s+'/'+k+'/"'));
 }
 for(const [s,v] of Object.entries(watchFilms)){
  const route='/'+lang+'watch/'+s+'/';routes.push(route);
  const html=read(route.slice(1)+'index.html'),data=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.equal((html.match(/<video\b/g)||[]).length,1);
  assert.equal(data['@type'],'VideoObject');assert.equal(data.contentUrl,new URL('/assets/'+v.video,origin).href.replace(origin,new URL(data.contentUrl).origin));
  assert.ok(html.includes('src="/assets/'+v.video+'"')&&html.includes('poster="/assets/'+v.poster+'"'));
  assert.equal(data.thumbnailUrl.split('/').at(-1),v.poster);
  assert.equal(data.hasPart.length,v.moments.length);
  for(const [i,c] of data.hasPart.entries()){
   assert.equal(c.startOffset,v.moments[i].start);assert.equal(c.endOffset,v.moments[i].end);
   const u=new URL(c.url);assert.equal(u.pathname,route);assert.equal(Number(u.searchParams.get('t')),c.startOffset);
   assert.ok(html.includes('data-watch-time="'+c.startOffset+'"'));
  }
  assert.equal(data.uploadDate,'2026-12-22');
  assert.ok(html.includes('href="/'+lang+'hobbies/'+s+'/"')&&html.includes('href="/'+lang+'hobbies/'+s+'/#gear"'));
  const detail=read(lang+'hobbies/'+s+'/index.html');assert.ok(detail.includes('href="'+route+'"'),s+' missing watch link');
  assert.ok(directory.includes('href="'+route+'"')&&learning.includes('href="'+route+'"'));
 }
}
const moss=mainImages(read('hobbies/moss-terrarium/index.html'));
assert.equal(moss.length,13);assert.ok(moss.includes('moss-terrarium-film-poster.webp'));
if(!preview){
 const sitemap=read('sitemap-media.xml');
 assert.equal((sitemap.match(/<video:video>/g)||[]).length,routes.length);
 for(const route of routes)assert.ok(sitemap.includes('<loc>'+origin+route+'</loc>'));
 const images=[...sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(x=>x[1]);assert.ok(images.length>=1400);
 for(const u of images){const a=new URL(u);assert.equal(a.origin,origin);assert.ok(fs.existsSync('dist'+a.pathname),u);}
 assert.ok(read('robots.txt').includes('Sitemap: '+origin+'/sitemap-media.xml'));
 console.log('PASS: '+routes.length+' video-first watch pages with key-moment metadata, '+images.length+' valid image-sitemap placements, human learning index for every theme.');
}else assert.ok(!fs.existsSync('dist/sitemap-media.xml'));
import {calculations} from '../assets/guide-calculators.mjs';
import {guideCalculators} from '../src/guide-calculators.mjs';
assert.deepEqual(calculations.binocular('8,32','8,42'),[4,5.25]);
const telescope=calculations.telescope(900,25,10,50);
assert.equal(telescope[0],36);assert.equal(telescope[1],90);assert.ok(Math.abs(telescope[2]-50/36)<1e-10);
assert.equal(calculations.rail(20,6,150,80)[2],0);
assert.deepEqual(calculations.film(2000,1500,25),[3500,140]);
assert.ok(Math.abs(calculations.exposure(1,8,100,5.6,400)[0]-.1225)<1e-10);
for(const [key,d] of Object.entries(guideCalculators))for(const prefix of ['', 'en/']){
 const html=read(prefix+'guides/'+key+'/index.html');
 assert.ok(html.includes('data-guide-calc="'+d.kind+'"')&&html.includes('data-calc-out'));
 assert.match(html,/<script type="module" defer src="\/assets\/guide-calculators\.[a-f0-9]+\.mjs"/);
}
console.log('PASS: twelve useful bilingual guide calculators and reference-value math.');
import {expansionGuideTopics} from '../src/field-columns.mjs';
assert.equal(Object.keys(expansionGuideTopics).length,65);
assert.equal(Object.keys(columnTopics).length,Object.keys(catalog).length);
assert.ok(Object.values(columnTopics).every(c=>Object.keys(c.articles).length===3));
const guidePhotos=Object.values(expansionGuideTopics).flat().map(g=>g.photo);
assert.equal(new Set(guidePhotos).size,guidePhotos.length,'Each new article gets a distinct image');
for(const [s,guides] of Object.entries(expansionGuideTopics)){
 assert.equal(guides.length,3);assert.equal(new Set(guides.map(g=>g.photo)).size,3);
 for(const lang of ['', 'en/']){
  let n=0;
  for(const g of guides){
   const html=read(lang+'guides/'+s+'/'+g.slug+'/index.html');
   assert.ok(g.photoCredit.author&&g.photoCredit.sourceUrl&&g.photoCredit.license);
   assert.ok(html.includes(g.photoCredit.sourceUrl)&&html.includes('/assets/'+g.photo+'.webp'));
   assert.match(html,new RegExp('og:image" content="[^"]+/assets/'+g.photo+'\\.webp"'));
   if(html.includes('data-guide-gear="'+s+'"'))n++;
  }
  assert.equal(n,1,s+' gear guide');
 }
}
console.log('PASS: 65 distinct photo-backed guide clusters and purchase decision shortlists in both languages.');

assert.deepEqual(calculations.quilt(10,5,7,.7),[50,70,11.4]);
assert.ok(Math.abs(calculations.cross(60,85,14,5)[2]-20.885714285714286)<1e-8);
assert.ok(Math.abs(calculations.paperScale(100,75,12,19)[1]-16)<1e-8);
assert.deepEqual(calculations.ship(55,100,10,75),[55,65,10]);
assert.deepEqual(calculations.mosaic(15,15,12,10),[169,186]);
assert.deepEqual(calculations.flipbook(3,12,4),[36,40]);
assert.deepEqual(calculations.zine(14,8),[4,32,2]);
assert.equal(Object.keys(guideCalculators).length,14);
console.log('PASS: new seven craft and shopping calculators, arithmetic references.');

const sweepAudit=JSON.parse(fs.readFileSync('docs/quality-audit-132.json','utf8'));
assert.deepEqual(sweepAudit.map(x=>x.slug).sort(),Object.keys(catalog).sort());
assert.ok(sweepAudit.every(x=>x.observed&&x.preferredUpgrade&&typeof x.implementedInPatch==='boolean'));
console.log('PASS: audit coverage of 132 distinct exhibits, actual implementations separately counted.');

// Media discovery must follow actual HTML attributes, not data-src lookalikes
// or accessible-name masking. Nested asset paths must remain indexable.
import {mainMedia,htmlAttrs,assetImage} from '../src/media-sitemap.mjs';
import {webpSize,enhancePageMedia} from '../src/media-seo.mjs';
const fixture='<main><div class="related"><img src="/assets/unrelated.webp" alt="Unrelated"></div><img data-base-src="/assets/wrong.webp" src="/assets/actual.webp" alt="Visible"><img aria-hidden="true" src="/assets/coin-atlas/owl-a.webp" alt="Visible button image"><div hidden=""><img src="/assets/hidden.webp" alt="Hidden"></div><img src="/assets/decorative.webp" alt=""><noscript><img alt="Fallback" src="/assets/fallback.webp"></noscript><video data-poster="/assets/wrong-poster.webp" poster="/assets/moon-2026/15.webp"></video></main>';
assert.deepEqual(mainImages(fixture),['actual.webp','coin-atlas/owl-a.webp','moon-2026/15.webp']);
assert.equal(assetImage('/assets/../private.webp'),null);
assert.equal(htmlAttrs('<img data-src="wrong" src="right" aria-hidden="true">').get('src'),'right');
assert.deepEqual(enhancePageMedia({route:'',body:'<img src="/assets/example.webp">',schema:null,origin,dimensions:()=>[100,200]}),{body:'<img src="/assets/example.webp">',schema:null,meta:'',imageFile:null},'home untouched');
const sizeCache=new Map(),size=f=>{
 if(!sizeCache.has(f))sizeCache.set(f,webpSize(fs.readFileSync('dist/assets/'+f)));
 return sizeCache.get(f);
};
const routesToAudit=[];
for(const lang of ['', 'en/']){
 for(const s of Object.keys(catalog)){
  routesToAudit.push(lang+'hobbies/'+s+'/index.html');
  for(const k of Object.keys(columnTopics[s].articles))routesToAudit.push(lang+'guides/'+s+'/'+k+'/index.html');
 }
}
let articleChecked=0,imageChecked=0;
for(const route of routesToAudit){
 const html=read(route),primary=mainMedia(html)[0];assert.ok(primary?.file,route+' needs a primary image');
 const data=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
 const a=(data['@graph']||[data]).find(v=>v['@type']==='Article');assert.ok(a,route);
 const i=Array.isArray(a.image)?a.image[0]:a.image;
 assert.equal(new URL(i).pathname,'/assets/'+primary.file,route+' Article must start with opening photograph');
 const og=html.match(/property="og:image" content="([^"]+)"/)?.[1];assert.equal(new URL(og).pathname,'/assets/'+primary.file,route);
 const d=size(primary.file);assert.ok(d,route);
 assert.ok(html.includes('property="og:image:width" content="'+d[0]+'"')&&html.includes('property="og:image:height" content="'+d[1]+'"'),route);
 assert.match(html,/property="og:image:alt" content="[^"]+"/);
 let first=false;
 for(const [tag] of html.matchAll(/<img\b(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/gi)){
  const at=htmlAttrs(tag),f=assetImage(at.get('src'));if(!f)continue;
  const d=size(f),w=+at.get('width'),h=+at.get('height');assert.ok(d&&w>0&&h>0,route+' dimensions '+f);
  // Existing intentional display widths can be retained; the aspect ratio
  // must reflect the real asset, within integer rounding.
  assert.ok(Math.abs(w/h-d[0]/d[1])<=.025,route+' aspect mismatch '+f);
  if(f===primary.file&&!first){
   first=true;assert.equal(at.get('loading'),'eager',route);assert.equal(at.get('fetchpriority'),'high',route);
  }
  if(at.has('srcset'))for(const x of at.get('srcset').split(',')){
   const [src,w]=x.trim().split(/\s+/),f=assetImage(src);
   if(f&&/^\d+w$/.test(w))assert.equal(+w.slice(0,-1),size(f)[0],route+' srcset '+f);
  }
  imageChecked++;
 }
 assert.ok(first,route);
 articleChecked++;
}
const specific={
 'coin-collecting':['coin-atlas/owl-a.webp','coin-atlas/owl-b.webp','coin-atlas/rainbow-a.webp','coin-atlas/gold-a.webp','coin-atlas/bronze-a.webp','coin-atlas/india-a.webp','coin-atlas/england-a.webp'],
 'lunar-observing':['moon-2026/04.webp','moon-2026/08.webp','moon-2026/15.webp','moon-2026/23.webp'],
 'memory-palace':['memory-palace-1761.webp','memory-palace-449664.webp','memory-palace-451836.webp','memory-palace-8339.webp','memory-palace-1386.webp','memory-palace-2102.webp'],
 'mushroom-photography':['mushroom-camera-gills.webp','mushroom-camera-red.webp','mushroom-camera-moss.webp','mushroom-camera-frost.webp'],
 'fluorescent-minerals':['fluor-macro-fluorite.webp']
};
for(const l of ['', 'en/']){
 for(const [s,files] of Object.entries(specific)){
  const route=l+'hobbies/'+s+'/',html=read(route+'index.html'),media=mainImages(html);
  for(const file of files){
   assert.ok(media.includes(file),'visible image absent '+route+file);
   if(!preview)assert.ok(read('sitemap-media.xml').includes('/assets/'+file+'</image:loc>'),file);
  }
  if(s==='mushroom-photography')assert.ok(!media.some(x=>/^mushroom-camera-.*-thumb\.webp$/.test(x)));
 }
 for(const [s,v] of Object.entries(watchFilms)){
  const html=read(l+'watch/'+s+'/index.html'),schema=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.ok(html.includes('property="og:video" content="'+schema.contentUrl+'"')&&html.includes('property="og:video:image" content="'+schema.thumbnailUrl+'"'));
  assert.ok(html.includes('poster="/assets/'+v.poster+'"'));
 }
}
console.log('PASS: '+articleChecked+' detail Article/OG actual hero matches, '+imageChecked+' image placements with checked intrinsic aspect/size and responsive descriptors; nested media and canonical watch thumbnails verified.');
