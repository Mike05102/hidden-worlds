import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {evaluateFit} from '../assets/decision-tools.mjs';
import {decisionTools} from '../src/decision-tools.mjs';
assert.deepEqual(evaluateFit([15,25,20],[12,23,19]),{state:'fit',margins:[3,2,1]});
assert.deepEqual(evaluateFit([15,25,20],[16,23,19]),{state:'fail',margins:[-1,2,1]});
assert.deepEqual(evaluateFit([15,25,20],[12,25,19]),{state:'tight',margins:[3,0,1]});
assert.equal(evaluateFit([15,NaN,20],[12,25,19]),null);
assert.equal(evaluateFit([15,25,20],[12,0,19]),null);
for(const prefix of ['','en/'])for(const [subject,d] of Object.entries(decisionTools)){
 const article=`/guides/${subject}/${d.key}/`;
 const s=readFileSync(new URL(`../dist/${prefix}${article.slice(1)}index.html`,import.meta.url),'utf8');
 const exhibit=readFileSync(new URL(`../dist/${prefix}hobbies/${subject}/index.html`,import.meta.url),'utf8');
 assert.ok(s.includes(`data-decision="${subject}"`));
 assert.ok(s.includes(`href="/${prefix}hobbies/${subject}/#gear"`));
 assert.ok(exhibit.includes(`href="/${prefix}${article.slice(1)}#decision"`));
 if(subject==='book-nook') {
  assert.match(s,/decision-tools\.[\da-f]{12}\.mjs/);
  assert.ok(s.includes('book-nook-shelf-atlas.webp'));
  assert.equal((s.match(/<input .*?required/g)||[]).length,6);
 }else assert.equal((s.match(/<details><summary>/g)||[]).length,3);
}
console.log('PASS: shelf fit calculations and twelve bilingual navigation and decision tools.');
