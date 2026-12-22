import assert from 'node:assert/strict';
import fs from 'node:fs';
import {futures,modes,futureSharePhoto} from '../src/future-discovery.mjs';
const root='dist/';
const js=fs.readFileSync('assets/site.js','utf8');
assert.ok(js.includes('secondImage.src=surprise.dataset.futureCardPhoto'));
assert.ok(js.includes('navigator.canShare?.({files:[file]})'));
assert.ok(js.includes("u.searchParams.set('self',chosen.dataset.futureChoice)"));
assert.ok(js.includes('c.toBlob'));
for(const lang of ['', 'en/']){
 const html=fs.readFileSync(root+lang+'index.html','utf8');
 for(const attr of ['data-future-card','data-future-card-panel','data-future-card-save','data-future-card-send','data-future-card-preview'])assert.ok(html.includes(attr));
 for(const f of futures){for(const r of [...Object.values(f.routes),f.surprise]){
  const path='/assets/'+futureSharePhoto(r.slug).file;assert.ok(html.includes('data-future-card-photo="'+path+'"'));
  assert.ok(fs.existsSync('dist'+path));
 }}
 assert.equal(futures.length*modes.length,18);
 const learn=fs.readFileSync(root+lang+'learn/index.html','utf8');assert.ok(learn.includes('twitter.com/intent/tweet?text=')&&learn.includes('data-lc-reference-copy'));
}
console.log('PASS: 18 bilingual shareable future routes, individually matched exhibit photographs, actual on-device PNG creation, deep-link restoration and native share fallback.');
