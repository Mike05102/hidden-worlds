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
  if(s==='kaleidoscope-collecting'){
   assert.equal((html.match(/data-video-cue=/g)||[]).length,3);
   assert.ok(html.includes('src="/assets/kaleido-view.mp4"')&&html.includes('Clément Bucco-Lechat'));
   assert.ok(statSync(new URL('../dist/assets/kaleido-view.mp4',import.meta.url)).size<800000);
  }
  if(s==='paper-making'){
   assert.equal((html.match(/data-focus-frame=/g)||[]).length,2);
   assert.ok(html.includes('class="focus-credit"')&&html.includes('Charles Kazilek'));
  }
  if(s==='insect-macro-photography'){
   assert.equal((html.match(/data-focus-frame=/g)||[]).length,3);
   assert.ok(html.includes('class="focus-credit"')&&html.includes('Muhammad Mahdi Karim'));
  }
  if(s==='shibori')assert.equal((html.match(/<details class="journey-reveal">/g)||[]).length,3);
  if(s==='model-railways'){
   assert.match(html,/<video[^>]*poster="\/assets\/rail-freight.webp" controls playsinline preload="none">/);
   assert.ok(html.includes('src="/assets/rail-freight.mp4"')&&html.includes('class="text-link motion-still" href="/assets/rail-freight.webp"')&&html.includes('Chris Light'));
   assert.ok(statSync(new URL('../dist/assets/rail-freight.mp4',import.meta.url)).size<600000);
  }
  if(s==='indoor-rc-drift')assert.ok(html.includes(prefix?'Illustrative image (AI-generated)':'参考イメージ（生成画像）'));
 }
}
console.log('PASS: bilingual visual journeys and on-demand video, real-image credits, labeled illustrative photo, chapter navigation and all photographs in Article metadata.');
for(const prefix of ['', 'en/']){
 const html=readFileSync(new URL('../dist/'+prefix+'hobbies/urban-night-photography/index.html',import.meta.url),'utf8');
 assert.ok(html.includes('href="#shutter-lab"')&&html.includes('data-shutter-output')&&html.includes('data-shutter-compare'));
 assert.match(html,/<video data-shutter-video data-source="\/assets\/night-shutter-bridge-v1\.mp4" muted playsinline preload="none"/);
 assert.match(html,/<noscript><p class="shutter-method">/);
 assert.ok(html.includes('Traffic_on_bridge_at_night.webm')&&html.includes('CC BY 3.0'));
}
assert.ok(statSync(new URL('../dist/assets/night-shutter-bridge-v1.mp4',import.meta.url)).size<550000);
console.log('PASS: bilingual shutter experiment, no video preload, static fallback and attribution.');
