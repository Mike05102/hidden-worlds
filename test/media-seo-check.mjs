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
assert.equal(Object.keys(guideCalculators).length,12);
console.log('PASS: new seven craft and shopping calculators, arithmetic references.');

const sweepAudit=JSON.parse(fs.readFileSync('docs/quality-audit-132.json','utf8'));
assert.deepEqual(sweepAudit.map(x=>x.slug).sort(),Object.keys(catalog).sort());
assert.ok(sweepAudit.every(x=>x.observed&&x.preferredUpgrade&&typeof x.implementedInPatch==='boolean'));
console.log('PASS: audit coverage of 132 distinct exhibits, actual implementations separately counted.');
