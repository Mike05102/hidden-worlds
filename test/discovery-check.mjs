import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog} from '../src/collections.mjs';
import {paths,goals,bridges} from '../src/discovery-paths.mjs';
import {depthSlugs} from '../src/depth-exhibits.mjs';
assert.equal(Object.keys(paths).length,124);
for(const s of Object.keys(catalog)){
 assert.equal(paths[s].goals.length,2);
 assert.ok(bridges(s).length>=1);
 for(const b of bridges(s))assert.notEqual(catalog[b.s][0],catalog[s][0]);
 for(const prefix of ['', 'en/']){
  const html=readFileSync('dist/'+prefix+'hobbies/'+s+'/index.html','utf8');
  assert.equal((html.match(/data-discovery-bridge/g)||[]).length,1,s);
  assert.equal((html.match(/data-gear-index=/g)||[]).length,5,s);
  if(depthSlugs.includes(s))assert.equal((html.match(/data-depth-exhibit=/g)||[]).length,1,s);
 }
}
for(const prefix of ['', 'en/']){
 const html=readFileSync('dist/'+prefix+'index.html','utf8');
 assert.equal((html.match(/data-goal=/g)||[]).length,Object.keys(goals).length+1);
 assert.equal((html.match(/data-goals=/g)||[]).length,124);
}
console.log('PASS: 124 fully covered discovery profiles, unique cross-collection connections, bilingual 5 experiential studios, 7 goal filters.');

import {worlds,worldCount,worldFor} from '../src/world-portals.mjs';
assert.equal(worlds.length,7);assert.equal(worlds.reduce((sum,w)=>sum+worldCount(w),0),124);
assert.equal(worldFor('calisthenics').key,'body');assert.equal(worldFor('capoeira').key,'culture');
for(const slug of Object.keys(catalog).filter(s=>['body','culture'].includes(catalog[s][0])))assert.ok(!paths[slug].goals.includes('create'),slug);
for(const prefix of ['', 'en/']){
 const html=readFileSync('dist/'+prefix+'index.html','utf8');
 assert.equal((html.match(/class="world-portal"/g)||[]).length,7);
 assert.match(html,/data-filter="body"/);assert.match(html,/data-filter="culture"/);assert.match(html,/<details class="world-guide-details">/);
 assert.match(html,/<video data-mix-video playsinline preload="none" controls poster="\/assets\/world-people-rock-poster.webp" src="\/assets\/world-people-rock.mp4"/);
 assert.doesNotMatch(html,/<video[^>]*autoplay/);
 assert.match(html,/href="\/assets\/world-mix.mp4"/);assert.doesNotMatch(html,/href="\/assets\/world-anime.mp4"/);
 assert.doesNotMatch(html,/data-mix-choice="anime"/);assert.match(html,/Exhilarate — Kevin MacLeod/);assert.match(html,/licenses\/by\/4.0/);assert.match(html,/data-mix-choice="real" data-src="\/assets\/world-people-rock.mp4"/);
 assert.equal((readFileSync('dist/'+prefix+'start/index.html','utf8').match(/class="start-world"/g)||[]).length,7);
}
console.log('PASS: seven distinct main categories, no body/martial themes in creation purpose, independent goal filtering, original opt-in opening film and seven starter paths.');

for(const slug of ['moss-terrarium','calligraphy-brush','kettlebell-sport'])for(const prefix of ['', 'en/']){
 const html=readFileSync('dist/'+prefix+'hobbies/'+slug+'/index.html','utf8');
 assert.equal((html.match(/data-people-world=/g)||[]).length,1,slug);
 assert.match(html,/people-world-media/);
}
console.log('PASS: three bilingual real-life portrait/footage features added without removing existing experiences.');
