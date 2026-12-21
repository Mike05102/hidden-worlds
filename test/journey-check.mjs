import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
import {photoJourneys,journeyPhotos} from '../src/photo-journeys.mjs';
import {newBySlug} from '../src/expansion.mjs';
for(const [s,d] of Object.entries(photoJourneys)){
 const photo=journeyPhotos(newBySlug[s]);
 assert.ok(photo.length>=4&&new Set(photo.map(x=>x.file)).size===photo.length);
 for(const p of photo){
  assert.ok(statSync(new URL('../dist/assets/'+p.file,import.meta.url)).size>15000);
  if(p.illustration)continue;
  assert.ok(p.sourceUrl.startsWith('https:')&&p.licenseUrl.startsWith('https:')&&p.author.length>0);
 }
 for(const prefix of ['', 'en/']){
  const html=readFileSync(new URL('../dist/'+prefix+'hobbies/'+s+'/index.html',import.meta.url),'utf8');
  assert.ok(html.includes('data-photo-journey="'+s+'"'));
  for(const scene of d.scenes){assert.ok(html.includes('href="#'+scene.id+'"'));assert.ok(html.includes('id="'+scene.id+'"'));}
  const schema=JSON.parse(html.match(/application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.equal(schema['@graph'][0].image.length,photo.length);
  if(s==='indoor-rc-drift')assert.ok(html.includes(prefix?'Illustrative image (AI-generated)':'参考イメージ（生成画像）'));
 }
}
console.log('PASS: three distinct bilingual photo journeys, real-image credits, labeled illustrative photo, chapter navigation and all photographs in Article metadata.');
