import {potentialBySlug} from '../src/potential.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {catalog} from '../src/collections.mjs';

const read=file=>readFileSync(file,'utf8');
const plates=JSON.parse(read('src/field-plates.json'));
const rows=[...read('docs/exhibits.md').matchAll(/^\| (\d+) \| ([\w-]+) \| (改修|維持) \| (.+) \|$/gm)];
assert.deepEqual(rows.map(r=>r[2]),Object.keys(catalog).filter(x=>!potentialBySlug[x]));
assert.equal(rows.length,100);
assert.equal(rows.filter(r=>r[3]==='改修').length,84);
assert.equal(Object.keys(plates).length,9);
for(const [,number,slug,decision] of rows){
 assert.equal(number,String(Object.keys(catalog).indexOf(slug)+1));
 const titles=[];
 for(const [i,prefix] of ['','en/'].entries()){
  const page=read('dist/'+prefix+'hobbies/'+slug+'/index.html');
  const upgraded=decision==='改修';
  assert.equal(page.includes('id="hands-on"'),upgraded,slug);
  assert.ok(!page.includes('class="studio-jump"'),slug+' unnecessary near-section jump');
  const bundles=[...page.matchAll(/\/assets\/(studio-[a-g])\.([\da-f]{12})\.(css|mjs)/g)];
  assert.equal(bundles.length,upgraded?2:0,slug);
  if(upgraded){
   assert.equal(bundles[0][1],bundles[1][1]);
   assert.deepEqual(bundles.map(b=>b[3]),['css','mjs']);
   for(const [,name,digest,ext] of bundles){
    const data=readFileSync('assets/'+name+'.'+ext);
    assert.equal(createHash('sha256').update(data).digest('hex').slice(0,12),digest);
    assert.ok(readFileSync('dist/assets/'+name+'.'+digest+'.'+ext).equals(data));
   }
   const panel=page.split('id="hands-on"')[1].split('</section>')[0];
   if(slug==='terracotta-figurines'){assert.match(panel,/class="sf-model"/);assert.match(panel,/1926\.522/);assert.ok(readFileSync('dist/assets/terracotta-cma-1926-522.glb').subarray(0,4).toString()==='glTF');assert.ok(readFileSync('dist/assets/terracotta-3d.mjs','utf8').includes('loadAsync'));}else assert.match(panel,/<(canvas|video)\b|data-obscura/);
   assert.doesNotMatch(panel,/\bundefined\b|\[object Object\]/);
   titles.push(panel.match(/<h2[^>]*>([^<]+)<\/h2>/)[1]);
  }
  const p=plates[slug];
  if(p){
   assert.ok(page.includes('/assets/field-'+slug+'.webp'));
   assert.ok(page.includes(p.alt[i])&&page.includes(p.note[i]));
   assert.ok(page.includes(p.sourceUrl)&&page.includes(p.license));
   assert.match(p.license,/^(Public domain|CC BY(-SA)? [34]\.0)$/);
   if(p.license!=='Public domain') assert.ok(p.author&&p.licenseUrl.startsWith('https://creativecommons.org/')&&page.includes(p.licenseUrl));
  }
 }
 if(titles.length)assert.notEqual(...titles,slug);
}
console.log('PASS: 100 audit decisions, 84 bilingual workshops, matching bundles and 9 credited plates.');
