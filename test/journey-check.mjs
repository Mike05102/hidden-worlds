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
  for(const [i,scene] of d.scenes.entries()){assert.equal(html.includes('href="#'+scene.id+'"'),i>0);assert.ok(html.includes('id="'+scene.id+'"'));}
  const schema=JSON.parse(html.match(/application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.equal(schema['@graph'][0].image.length,photo.length+(s==="kusamono"?1:0));
  for(const p of photo)assert.ok(schema['@graph'][0].image.some(u=>u.endsWith("/"+p.file)));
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
 assert.ok(html.includes('id="shutter-lab"')&&html.includes('paired-window')&&html.includes('data-shutter-example'));
 assert.match(html,/<video data-shutter-video data-source="\/assets\/night-shutter-compare-v2\.mp4" poster="\/assets\/night-shutter-compare-v2\.webp" width="750" height="724" muted playsinline preload="none"/);
 assert.match(html,/<noscript><p class="shutter-method">/);
 assert.ok(html.includes('Traffic_on_bridge_at_night.webm')&&html.includes('CC BY 3.0'));
}
assert.ok(statSync(new URL('../dist/assets/night-shutter-compare-v2.mp4',import.meta.url)).size<1000000);
console.log('PASS: bilingual shutter experiment, no video preload, static fallback and attribution.');
for(const prefix of ['', 'en/']){
 for(const [slug,id,script] of [
  ['kaleidoscope-collecting','mirror-lab','mirror-lab-v1.mjs'],
  ['sundial-observation','sundial-lab','sundial-lab-v1.mjs'],
  ['tablet-weaving','turning-band','turning-band-v1.mjs'],
  ['birdwatching','bird-lab','bird-lab-v1.mjs']]){
  const html=readFileSync(new URL('../dist/'+prefix+'hobbies/'+slug+'/index.html',import.meta.url),'utf8');
  assert.ok(html.includes('id="'+id+'"')&&html.includes('/assets/'+script));
  assert.ok(html.includes('<noscript>'));
  if(slug==='birdwatching'){
   assert.equal((html.match(/<audio controls preload="none"/g)||[]).length,2);
   assert.ok(html.includes('SND_4458a.ogg')&&html.includes('The Nature Box'));
  }
 }
}
const {poleShadow}=await import('../assets/sundial-lab-v1.mjs');
assert.ok(Math.abs(poleShadow(35.68,23.44,720).meters-.217)<.005);
assert.ok(Math.abs(poleShadow(35.68,-23.44,720).meters-1.67)<.01);
assert.ok(poleShadow(0,0,720).meters<1e-8&&poleShadow(0,0,360)===null);
console.log('PASS: four bilingual experiment entry points, licensed bird audio and solar-shadow calculation.');
for(const lang of ['', 'en/'])for(const [slug,id,script] of [
 ['calligraphy-brush','brush-lab','brush-lab-v1.mjs'],
 ['flipbook-animation','flipbook-lab','flipbook-lab-v1.mjs'],
 ['mosaic-art','mosaic-lab','mosaic-lab-v1.mjs'],
 ['analog-film-photography','negative-lab','negative-lab-v1.mjs'],
 ['coin-collecting','coin-lab','coin-lab-v1.mjs'],
 ['mechanical-keyboards','keyboard-lab','keyboard-lab-v1.mjs']]){
 const html=readFileSync(new URL('../dist/'+lang+'hobbies/'+slug+'/index.html',import.meta.url),'utf8');
 assert.ok(html.includes('id="'+id+'"')&&html.includes('/assets/'+script));
 if(slug==='mechanical-keyboards')assert.equal((html.match(/<audio controls preload="none"/g)||[]).length,2);
 if(slug==='coin-collecting'){assert.equal((html.match(/data-select=/g)||[]).length,6);assert.ok(html.includes('data-coin-data')&&!html.includes('data-coin-case'));assert.equal(readFileSync(new URL('../dist/assets/coin-atlas/roman-bronze.glb',import.meta.url)).subarray(0,4).toString(),'glTF');}
 if(slug==='analog-film-photography')assert.ok(html.includes('Lozère')&&html.includes('negative-lab-reference.webp'));
 if(slug==='flipbook-animation')assert.ok(html.includes('Muybridge')&&html.includes('max="10"'));
}
console.log('PASS: six additional bilingual hands-on exhibits with original source credits and mobile interaction entry points.');
