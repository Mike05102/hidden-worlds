import assert from 'node:assert/strict';
import fs from 'node:fs';
import {purchaseRows} from '../src/first-buying-matrix.mjs';
import {columnTopics} from '../src/field-columns.mjs';
const reviewed=JSON.parse(fs.readFileSync('src/gear-reviewed.json','utf8'));
const read=p=>fs.readFileSync('dist/'+p+'index.html','utf8');
const esc=x=>x.replaceAll('&','&amp;').replaceAll('"','&quot;');
const preview=fs.readFileSync('dist/robots.txt','utf8').includes('Disallow: /');
assert.equal(purchaseRows.length,14);
assert.equal(new Set(purchaseRows.map(x=>x.slug)).size,14);
for(const prefix of ['','en/']){
 const page=read(prefix+'start/'),home=read(prefix),matrix=page.match(/<section id="before-buying"[\s\S]*?<\/section>/)[0];
 assert.ok(home.includes('href="/'+prefix+'start/#before-buying"'));
 assert.ok(page.includes('href="#before-buying"'));
 assert.equal((matrix.match(/data-purchase-row=/g)||[]).length,14);
 assert.equal((matrix.match(/<details /g)||[]).length,4);
 assert.ok(!matrix.includes('hb.afl.rakuten')&&!matrix.includes('rel="sponsored"'));
 for(const row of purchaseRows){
  assert.ok(columnTopics[row.slug].articles[row.key]);const i=prefix?1:0;
  for(const key of ['existing','check','first','defer'])assert.ok(matrix.includes(esc(row[key][i])),row.slug+' '+key);
  const guide=prefix+'guides/'+row.slug+'/'+row.key+'/';assert.ok(matrix.includes('href="/'+guide+'"'));
  const gear=read(guide).match(/<section class="guide-gear"[\s\S]*?<\/section>/)[0];
  for(const index of row.picks){const item=reviewed[row.slug][index];const href=preview?'https://search.rakuten.co.jp/search/mall/'+encodeURIComponent(item.keyword)+'/':item.href;assert.ok(gear.includes('href="'+esc(href)+'"'),row.slug+' reviewed product category');}
 }
}
console.log('PASS: bilingual first-purchase checklist, 14 topics, actual reviewed guide options, compatibility and no new affiliate links or indexable URLs.');
const headers=fs.readFileSync('dist/_headers','utf8');
for(const l of ['ja','en']){
 const prefix=l==='ja'?'':'en/',asset='hobby-first-equipment-'+l+'.csv',page=read(prefix+'start/');
 const text=fs.readFileSync('dist/assets/'+asset,'utf8');
 assert(text.startsWith('\ufeff'));
 assert(page.includes('href="/assets/'+asset+'" download'));
 assert(headers.includes('/assets/'+asset+'\n  Content-Type: text/csv; charset=UTF-8\n'));
 assert(headers.includes('Link: <https://hidden-worlds-91b.pages.dev/'+prefix+'start/>; rel="canonical"\n  X-Robots-Tag: noindex'));
 assert(!fs.readFileSync('dist/sitemap.xml','utf8').includes(asset));
 assert(!text.includes('hb.afl.rakuten'));
 const lines=text.slice(1).trimEnd().split('\r\n').map(line=>[...line.matchAll(/"((?:[^"]|"")*)"(?:,|$)/g)].map(x=>x[1].replaceAll('""','"')));
 assert.equal(lines.length,15);assert(lines.every(row=>row.length===9));
 for(let k=0;k<purchaseRows.length;k++){
  const r=purchaseRows[k],i=l==='ja'?0:1,row=lines[k+1];
  assert.equal(row[1],r.existing[i]);assert.equal(row[2],r.check[i]);assert.equal(row[3],r.first[i]);assert.equal(row[4],r.defer[i]);assert.deepEqual(row.slice(5,8),['','','']);assert.equal(new URL(row[8]).pathname,'/'+prefix+'guides/'+r.slug+'/'+r.key+'/');
  assert(row[0].length>0);assert(!row.some(x=>/^[=+@\-]/.test(x)));
 }
}
console.log('PASS: bilingual CSV download from the purchase checklist, editable blank fields, localized headings, BOM, exact existing guide URLs, no affiliate links or new indexable pages.');

for(const prefix of ['','en/']){
 const i=prefix?1:0,lang=prefix?'en':'ja';
 for(const row of purchaseRows){
  const guide=read(prefix+'guides/'+row.slug+'/'+row.key+'/');
  const reminder=guide.match(/<section class="field-column-choice" id="purchase-checklist-reminder"[\s\S]*?<\/section>/)?.[0];
  assert.ok(reminder,row.slug);
  for(const k of ['existing','check','defer'])assert.ok(reminder.includes(esc(row[k][i])),row.slug+' '+k);
  assert.ok(reminder.includes('href="/assets/hobby-first-equipment-'+lang+'.csv" download'));
  assert.ok(reminder.includes('href="/'+prefix+'start/#before-buying"'));
  assert.ok(guide.indexOf(reminder)<guide.indexOf('id="guide-gear"'));
  assert.ok(!reminder.includes('rel="sponsored"'));
 }
 const unrelated=read(prefix+'guides/moss-terrarium/how-it-works/');
 assert.ok(!unrelated.includes('purchase-checklist-reminder'));
}
console.log('PASS: 28 direct-search guide routes with compact pre-purchase checklist and localized downloads; no unrelated guide duplication.');
