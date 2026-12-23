import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {htmlAttrs} from '../src/media-sitemap.mjs';
import {webpSize} from '../src/media-seo.mjs';
const variants=JSON.parse(fs.readFileSync('src/responsive-hero.json','utf8'));
const dist='dist',assets=path.join(dist,'assets'),read=f=>fs.readFileSync(path.join(assets,f));
for(const [original,renditions] of Object.entries(variants)){
 const source=read(original),dim=webpSize(source);
 assert.ok(dim&&renditions.length,original);
 for(const [file,width] of renditions){
  const derived=read(file),size=webpSize(derived);
  assert.equal(size[0],width,file);
  assert.ok(size[0]<dim[0]&&Math.abs(size[0]/size[1]-dim[0]/dim[1])<.01,file+' geometry');
  assert.ok(derived.length<=source.length*.8,file+' must provide meaningful savings');
 }
}
const seen=new Map(),videoCount={ja:0,en:0};
for(const [lang,dir] of [['ja','hobbies'],['en','en/hobbies']]){
 for(const slug of fs.readdirSync(path.join(dist,dir))){
  const file=path.join(dist,dir,slug,'index.html');if(!fs.existsSync(file))continue;
  const html=fs.readFileSync(file,'utf8');
  for(const tag of html.match(/<img\b[^>]*>/g)||[]){
   const a=htmlAttrs(tag),src=a.get('src')?.replace(/^\/assets\//,'');
   if(!variants[src]||a.get('fetchpriority')!=='high')continue;
   const srcset=a.get('srcset');
   assert.ok(srcset?.includes('/assets/'+src+' '),slug+' original candidate');
   for(const [name,width] of variants[src])assert.ok(srcset.includes('/assets/'+name+' '+width+'w'),slug+' '+name);
   assert.equal(a.get('loading'),'eager');assert.ok(a.get('sizes'),slug+' sizes');
   if(!seen.has(src))seen.set(src,new Set());seen.get(src).add(lang);
  }
  for(const tag of html.match(/<video\b[^>]*>/g)||[]){
   const a=htmlAttrs(tag);
   if(a.has('data-video-near')){
    videoCount[lang]++;assert.equal(a.get('preload'),'none');assert.ok(!a.has('autoplay'));
    assert.ok(a.get('poster'),slug+' poster retained');
   }
  }
 }
}
// The three broad-query starter pages share responsive editorial heroes.
// Verify the original full-size candidate and both translated pages.
for(const [lang,pre] of [['ja',''],['en','en/']]){
 for(const slug of ['at-home','low-cost','with-others']){
  const html=fs.readFileSync(path.join(dist,pre,'start',slug,'index.html'),'utf8');
  for(const tag of html.match(/<img\b[^>]*>/g)||[]){
   const a=htmlAttrs(tag),src=a.get('src')?.replace(/^\/assets\//,'');
   if(!variants[src]||a.get('fetchpriority')!=='high')continue;
   const srcset=a.get('srcset');
   assert.ok(srcset?.includes('/assets/'+src+' '),slug+' original candidate');
   for(const [name,width] of variants[src])assert.ok(srcset.includes('/assets/'+name+' '+width+'w'),slug+' '+name);
   assert.equal(a.get('loading'),'eager');assert.ok(a.get('sizes'),slug+' sizes');
   if(!seen.has(src))seen.set(src,new Set());seen.get(src).add(lang);
  }
 }
}
assert.equal(seen.size,Object.keys(variants).length);
assert.ok([...seen.values()].every(l=>l.size===2),'responsive hero must appear in both languages');
assert.ok(videoCount.ja>0&&videoCount.ja===videoCount.en,'bilingual deferred video setup');
console.log('PASS: '+seen.size+' high-resolution hero sources retained, '+Object.values(variants).flat().length+' correctly sized lighter variants; '+(videoCount.ja+videoCount.en)+' below-fold video placements with posters retained and no autoplay.');

for(const page of ['index.html','en/index.html','stories/why-try-a-new-hobby/index.html','en/stories/why-try-a-new-hobby/index.html']){
 const html=fs.readFileSync(path.join(dist,page),'utf8');
 const tags=(html.match(/<img\b[^>]*>/g)||[]).map(htmlAttrs);
 const covers=tags.filter(a=>/\/(book-nook-variant-2|cyanotype-making|sashiko-large)\.webp$/.test(a.get('src')||''));
 assert.ok(covers.some(a=>a.get('src')?.includes('book-nook-variant-2')),page+' essay photo');
 for(const a of covers){const dims=webpSize(read(a.get('src').split('/').at(-1)));assert.equal(Number(a.get('width')),dims[0],page+' image width');assert.equal(Number(a.get('height')),dims[1],page+' image height');}
}
console.log('PASS: editor essay photographs reserve their real intrinsic dimensions in both languages.');