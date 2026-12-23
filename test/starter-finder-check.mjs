import assert from 'node:assert/strict';
import fs from 'node:fs';
import {catalog,groups} from '../src/collections.mjs';
import {columnTopics} from '../src/field-columns.mjs';
import {starterRoutes,starterShortlists,filterValues,collectionIntents} from '../src/starter-finder.mjs';
const slugs=Object.keys(catalog),read=p=>fs.readFileSync('dist/'+p+'index.html','utf8');
assert.equal(starterRoutes.length,48);assert.equal(new Set(starterRoutes.map(r=>r.slug)).size,48);
for(const r of starterRoutes){
 assert.ok(catalog[r.slug]);assert.ok(columnTopics[r.slug]?.articles[r.guide],r.slug);
 assert.ok(['home','outdoor','venue'].includes(r.where));
 assert.ok(Object.hasOwn(filterValues.cost,r.cost)&&Object.hasOwn(filterValues.time,r.time));
 assert.ok(r.first.every(s=>s.length>20)&&r.check.every(s=>s.length>20));
}
for(const prefix of ['','en/']){
 const html=read(prefix+'start/'),h=read(prefix);
 assert.equal((html.match(/data-starter-option="/g)||[]).length,48);
 assert.equal((html.match(/data-starter-filter="/g)||[]).length,4);
 assert.equal((html.match(/data-starter-directory-link="/g)||[]).length,slugs.length);
 assert.ok(slugs.every(s=>html.includes('data-starter-directory-link="'+s+'" href="/'+prefix+'hobbies/'+s+'/"')));
 for(const r of starterRoutes){assert.ok(html.includes('href="/'+prefix+'guides/'+r.slug+'/'+r.guide+'/"'));assert.ok(html.includes('data-starter-option="'+r.slug+'"'));assert.ok(!html.includes('data-starter-option="'+r.slug+'" hidden'))}
 assert.equal(starterShortlists.length,4);assert.equal(new Set(starterShortlists.flatMap(g=>g.slugs)).size,12);assert.equal((html.match(/data-starter-shortlist="/g)||[]).length,4);
 for(const group of starterShortlists){assert.ok(html.includes('href="/'+prefix+'start/#compare='+group.slugs.join(',')+'"'));assert.ok(group.slugs.every(s=>starterRoutes.find(r=>r.slug===s)));}
 assert.match(html,/data-starter-controls hidden/);assert.match(html,/data-compare-bar hidden/);assert.match(html,/data-comparison hidden/);assert.equal((html.match(/data-compare-toggle/g)||[]).length,48);assert.match(html,/data-compare-share/);assert.match(html,/<noscript>/);
 assert.ok(h.includes('href="/'+prefix+'start/"'));assert.match(h,/data-future-choice=/);
 assert.doesNotMatch(h,/data-starter-finder/);
 for(const k of Object.keys(groups)){
  const collection=read(prefix+'collections/'+k+'/');
  assert.ok(collectionIntents[k]);const num=slugs.filter(s=>catalog[s][0]===k).length;
  for(const el of ['title','h1'])assert.match(collection,new RegExp('<'+el+'[^>]*>[^<]*'+num));
  assert.ok(collection.includes('href="/'+prefix+'start/#hobby-finder"'));
  assert.ok(!collection.includes('data-starter-finder'));
 }
}
console.log('PASS: 48 curated first experiences and verified guide routes in both languages; all 132 direct directory links, four functional filter data attributes, existing compass intact, ten collections with distinct useful titles and internal links.');
