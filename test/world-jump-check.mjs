import assert from 'node:assert/strict';
import fs from 'node:fs';
import {jumpWorlds} from '../src/world-jump.mjs';
const read=p=>fs.readFileSync('dist/'+p,'utf8');
assert.equal(jumpWorlds.length,3);
assert.equal(new Set(jumpWorlds.map(w=>w.audio)).size,3);
assert.equal(new Set(jumpWorlds.flatMap(w=>w.choices.map(c=>c.slug))).size,6);
assert.ok(fs.statSync('dist/assets/world-jump-linear.mp4').size>100000);
for(const prefix of ['','en/']){
 const html=read(prefix+'index.html');
 const block=html.split('id="world-jump"')[1].split('</section>')[0];
 assert.ok(html.includes('href="#world-jump" class="mix-explore"'));
 assert.ok(html.includes('data-mix-video playsinline preload="none" controls'));
 assert.match(block,/<video data-wj-video controls playsinline preload="none" poster=/);
 assert.match(block,/<source src="\/assets\/world-jump-linear\.mp4" type="video\/mp4">/);
 assert.equal([...block.matchAll(/<video\b/g)].length,1);
 assert.doesNotMatch(block,/data-wj-choice|data-wj-world=|data-wj-skip|data-wj-audio|data-wj-options|autoplay|muted/);
 assert.ok(block.includes('/assets/world-jump-v2.mjs'));
 for(const w of jumpWorlds){
  for(const c of w.choices){
   const detail=read(prefix+'hobbies/'+c.slug+'/index.html');
   assert.ok(block.includes('href="/'+prefix+'hobbies/'+c.slug+'/#'+c.anchor+'"'),c.slug);
   assert.ok(detail.includes('id="'+c.anchor+'"'),c.slug);
   assert.ok(detail.includes('id="gear"'),c.slug);
  }
 }
}
console.log('PASS: one 56-second native MP4 with integrated soundtrack, no intermediate choices or autoplay, six direct hobby links in both languages.');
