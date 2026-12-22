import assert from 'node:assert/strict';
import fs from 'node:fs';
import {jumpWorlds} from '../src/world-jump.mjs';
assert.equal(jumpWorlds.length,3);
assert.equal(new Set(jumpWorlds.map(w=>w.audio)).size,3);
assert.equal(new Set(jumpWorlds.flatMap(w=>w.choices.map(c=>c.slug))).size,6);
const read=p=>fs.readFileSync('dist/'+p,'utf8');
for(const prefix of ['','en/']){
 const html=read(prefix+'index.html');
 const block=html.split('id="world-jump"')[1].split('</section>')[0];
 assert.ok(block.includes('data-wj-config'));
 assert.ok(html.includes('href="#world-jump" class="mix-explore"'));
 assert.ok(html.includes('data-mix-video playsinline preload="none" controls'));
 assert.match(block,/<video data-wj-video playsinline muted preload="none" aria-label=/);
 assert.match(block,/<audio data-wj-audio preload="none"><\/audio>/);
 assert.equal([...block.matchAll(/data-wj-world="/g)].length,3);
 for(const w of jumpWorlds){
  for(const file of [w.audio,w.intro.file,w.intro.poster,...w.choices.flatMap(c=>[c.movie.file,c.movie.poster])])assert.ok(fs.statSync('dist/assets/'+file).size>1000,file);
  for(const c of w.choices){
   const detail=read(prefix+'hobbies/'+c.slug+'/index.html');
   assert.ok(detail.includes('id="'+c.anchor+'"'),c.slug);
   assert.ok(detail.includes('id="gear"'),c.slug);
  }
 }
}
console.log('PASS branching 3 worlds, 6 distinct outcomes, 3 credited soundtracks, confirmed exhibit/gear anchors, and no eager multimedia load.');
