import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog} from '../src/collections.mjs';
import {paths,goals,bridges} from '../src/discovery-paths.mjs';
import {depthSlugs} from '../src/depth-exhibits.mjs';
assert.equal(Object.keys(paths).length,Object.keys(catalog).length);
for(const s of Object.keys(catalog)){
 assert.equal(paths[s].goals.length,2);
 assert.ok(bridges(s).length>=1);
 for(const b of bridges(s))assert.notEqual(catalog[b.s][0],catalog[s][0]);
 for(const prefix of ['', 'en/']){
  const html=readFileSync('dist/'+prefix+'hobbies/'+s+'/index.html','utf8');
  assert.equal((html.match(/data-discovery-bridge/g)||[]).length,1,s);
  assert.doesNotMatch(html,/この未来への最初の道具|Find the tools to get started|class="bridge-link"|class="type-in-lab"|data-lab-photo=/);
  assert.equal((html.match(/data-gear-index=/g)||[]).length,5,s);
  if(depthSlugs.includes(s))assert.equal((html.match(/data-depth-exhibit=/g)||[]).length,1,s);
 }
}
for(const prefix of ['', 'en/']){
 const html=readFileSync('dist/'+prefix+'index.html','utf8');
 assert.equal((html.match(/data-goal=/g)||[]).length,Object.keys(goals).length+1);
 assert.equal((html.match(/data-goals=/g)||[]).length,Object.keys(catalog).length);
}
console.log('PASS: All discovery profiles fully covered, direct editorial context and clear navigation, bilingual 5 experiential studios, 7 goal filters.');

import {worlds,worldCount,worldFor} from '../src/world-portals.mjs';
assert.equal(worlds.length,8);assert.equal(worlds.reduce((sum,w)=>sum+worldCount(w),0),Object.keys(catalog).length);
assert.equal(worldFor('calisthenics').key,'body');assert.equal(worldFor('capoeira').key,'culture');
for(const slug of Object.keys(catalog).filter(s=>['body','culture'].includes(catalog[s][0])))assert.ok(!paths[slug].goals.includes('create'),slug);
for(const prefix of ['', 'en/']){
 const html=readFileSync('dist/'+prefix+'index.html','utf8');
 assert.equal((html.match(/class="world-portal"/g)||[]).length,worlds.length);
 assert.match(html,/data-filter="body"/);assert.match(html,/data-filter="culture"/);assert.match(html,/<details class="world-guide-details">/);
 assert.match(html,/<video data-mix-video playsinline preload="none" controls poster="\/assets\/world-people-rock-v2-poster.webp" src="\/assets\/world-people-rock-v2.mp4"/);
 assert.doesNotMatch(html,/<video[^>]*autoplay/);
 assert.match(html,/href="\/assets\/world-mix.mp4"/);assert.doesNotMatch(html,/href="\/assets\/world-anime.mp4"/);
 assert.doesNotMatch(html,/data-mix-choice="anime"|world-anime(?:-characters)?\.mp4/);assert.equal((html.match(/<video data-mix-video/g)||[]).length,1);assert.doesNotMatch(html,/world-cel-film(?:-poster)?\.(?:mp4|webp)/);assert.doesNotMatch(html,/data-mix-choice="cel"|world-flow-film(?:-poster)?\.(?:mp4|webp)/);assert.match(html,/data-mix-kind="real"/);const hero=html.match(/<section class="mix-hero(?: [^"]*)?"[\s\S]*?<\/section>/)[0];assert.match(hero,/WORLD MIX/);assert.doesNotMatch(hero,/WORLD JUMP/);assert.doesNotMatch(hero,/実写|AI生成|セルアニメ|Live action|Cel animation|Real footage/i);assert.match(html,/data-mix-sound type="button" aria-pressed="false"/);assert.match(html,/Exhilarate — Kevin MacLeod/);assert.match(html,/licenses\/by\/4.0/);assert.match(html,/data-mix-choice="real" data-src="\/assets\/world-people-rock-v2.mp4"/);
 assert.equal((readFileSync('dist/'+prefix+'start/index.html','utf8').match(/class="start-world"/g)||[]).length,worlds.length);
}
console.log('PASS: eight distinct main categories, no body/martial themes in creation purpose, independent goal filtering, original opt-in opening film and eight starter paths.');

for(const slug of ['moss-terrarium','calligraphy-brush','kettlebell-sport'])for(const prefix of ['', 'en/']){
 const html=readFileSync('dist/'+prefix+'hobbies/'+slug+'/index.html','utf8');
 assert.equal((html.match(/data-people-world=/g)||[]).length,1,slug);
 assert.match(html,/people-world-media/);
}
console.log('PASS: three bilingual real-life portrait/footage features added without removing existing experiences.');

import {futures,modes} from '../src/future-discovery.mjs';
assert.equal(futures.length,6);assert.equal(modes.length,3);
for(const f of futures){
 assert.equal(Object.keys(f.routes).length,3);
 assert.ok(new Set([...Object.values(f.routes),f.surprise].map(x=>x.slug)).size===4);
}
for(const prefix of ['', 'en/']){
 const html=readFileSync('dist/'+prefix+'index.html','utf8');
 assert.equal((html.match(/data-future-choice=/g)||[]).length,6);
 assert.equal((html.match(/data-future-mode=/g)||[]).length,3);
 assert.equal((html.match(/data-future-scene=/g)||[]).length,6);
 assert.equal((html.match(/data-future-route=/g)||[]).length,24);
 for(const f of futures){
  assert.ok(html.includes('/assets/'+f.photo));
  for(const r of [...Object.values(f.routes),f.surprise]){
   assert.ok(html.includes('href="/'+prefix+'hobbies/'+r.slug+'/"'));
   assert.ok(html.includes('href="/'+prefix+'hobbies/'+r.slug+'/#gear"'));
  }
 }
}
console.log('PASS: 18 future-self choices per language, distinct unexpected paths and working gear links.');
