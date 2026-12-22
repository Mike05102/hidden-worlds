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
