import assert from 'node:assert/strict';
import fs from 'node:fs';
import {data,csv,starterDataBlock,starterDataSchema,starterDataHeaders} from '../src/starter-data.mjs';
import {starterRoutes} from '../src/starter-finder.mjs';
const origin='https://hidden-worlds-91b.pages.dev';
const ids=starterRoutes.map(x=>x.slug);
for(const l of ['ja','en']){
 const d=data(l,origin),p=l==='ja'?'/':'/en/';
 assert.equal(d.row_count,60);assert.equal(d.catalog_count,132);assert.deepEqual(d.rows.map(x=>x.slug),ids);
 assert.equal(new Set(ids).size,60);assert.equal(d.rows.filter(x=>x.setting_code==='home').length+d.rows.filter(x=>x.setting_code==='outdoor').length+d.rows.filter(x=>x.setting_code==='venue').length,60);
 d.rows.forEach((r,n)=>{
  const raw=starterRoutes[n];
  assert.equal(r.first_experience,raw.first[l==='ja'?0:1]);assert.equal(r.requirements,raw.check[l==='ja'?0:1]);
  assert.equal(r.hobby_url,origin+p+'hobbies/'+raw.slug+'/');assert.equal(r.guide_url,origin+p+'guides/'+raw.slug+'/'+raw.guide+'/');
  assert.equal(r.source_url,origin+p+'start/#starter-data');assert.equal(r.edition,d.edition);
 });
 const text=csv(l,origin);assert.ok(text.startsWith('\ufeff'));assert.equal(text.trimEnd().split('\r\n').length,61);
 const html=starterDataBlock(l,origin);assert.equal((html.match(/data-starter-data-row=/g)||[]).length,60);assert.equal((html.match(/ download>/g)||[]).length,2);
 assert.match(html,/aria-labelledby="starter-data-title"/);assert.ok(html.includes('href="'+p+'learn/#hobby-checklist"'));
 const schema=starterDataSchema(l,origin,'title','description')['@graph'];assert.equal(schema[1]['@type'],'Dataset');assert.equal(schema[1].distribution.length,2);assert.equal(schema[1].creator.name,'HIDDEN WORLDS');assert.equal(schema[1].license,undefined);
 assert.ok(starterDataHeaders(origin).includes('Link: <'+origin+p+'start/>; rel="canonical"'));
 if(fs.existsSync('dist/start/index.html')){
  const get=q=>fs.readFileSync('dist/'+q);
  const built=get(p.slice(1)+'start/index.html').toString();
  assert.ok(built.includes(html));assert.ok(get(p.slice(1)+'learn/index.html').toString().includes(p+'start/#starter-data'));
  assert.deepEqual(JSON.parse(get('assets/hobby-first-experiences-'+l+'.json')),d);assert.equal(get('assets/hobby-first-experiences-'+l+'.csv').toString(),text);
  for(const row of d.rows)for(const k of ['guide_url','hobby_url'])assert.ok(fs.existsSync('dist'+new URL(row[k]).pathname+'index.html'),row[k]);
  assert.ok(!get('sitemap.xml').toString().includes('hobby-first-experiences'));
 }
}
console.log('PASS 60 bilingual rows from canonical source, 120 guide and exhibit URL pairs, two actual download formats, metadata, schema, exact output if dist exists.');
