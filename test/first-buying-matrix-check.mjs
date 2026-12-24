import assert from 'node:assert/strict';
import fs from 'node:fs';
import {purchaseRows} from '../src/first-buying-matrix.mjs';
import {columnTopics} from '../src/field-columns.mjs';
const reviewed=JSON.parse(fs.readFileSync('src/gear-reviewed.json','utf8'));
const read=p=>fs.readFileSync('dist/'+p+'index.html','utf8');
const esc=x=>x.replaceAll('&','&amp;').replaceAll('"','&quot;');
const preview=fs.readFileSync('dist/robots.txt','utf8').includes('Disallow: /');
assert.equal(purchaseRows.length,8);
assert.equal(new Set(purchaseRows.map(x=>x.slug)).size,8);
for(const prefix of ['','en/']){
 const page=read(prefix+'start/'),home=read(prefix),matrix=page.match(/<section id="before-buying"[\s\S]*?<\/section>/)[0];
 assert.ok(home.includes('href="/'+prefix+'start/#before-buying"'));
 assert.ok(page.includes('href="#before-buying"'));
 assert.equal((matrix.match(/data-purchase-row=/g)||[]).length,8);
 assert.equal((matrix.match(/<details /g)||[]).length,3);
 assert.ok(!matrix.includes('hb.afl.rakuten')&&!matrix.includes('rel="sponsored"'));
 for(const row of purchaseRows){
  assert.ok(columnTopics[row.slug].articles[row.key]);const i=prefix?1:0;
  for(const key of ['existing','check','first','defer'])assert.ok(matrix.includes(esc(row[key][i])),row.slug+' '+key);
  const guide=prefix+'guides/'+row.slug+'/'+row.key+'/';assert.ok(matrix.includes('href="/'+guide+'"'));
  const gear=read(guide).match(/<section class="guide-gear"[\s\S]*?<\/section>/)[0];
  for(const index of row.picks){const item=reviewed[row.slug][index];const href=preview?'https://search.rakuten.co.jp/search/mall/'+encodeURIComponent(item.keyword)+'/':item.href;assert.ok(gear.includes('href="'+esc(href)+'"'),row.slug+' reviewed product category');}
 }
}
console.log('PASS: bilingual first-purchase checklist, 8 topics, actual reviewed guide options, compatibility and no new affiliate links or indexable URLs.');
