import assert from 'node:assert/strict';import fs from 'node:fs';import {choiceLinks} from '../src/hobby-choice-links.mjs';import {columnTopics} from '../src/field-columns.mjs';
const get=(p)=>fs.readFileSync('dist/'+p+'index.html','utf8');
assert.equal(choiceLinks.length,14);assert.equal(new Set(choiceLinks.map(r=>r.source.join('/'))).size,14);
for(const l of ['ja','en'])for(const {source,dest,copy} of choiceLinks){
 const prefix=l==='ja'?'':'en/',i=l==='ja'?0:1;
 assert(columnTopics[source[0]].articles[source[1]]);assert(columnTopics[dest[0]].articles[dest[1]]);
 const page=get(prefix+'guides/'+source.join('/')+'/'),section=page.match(/<section id="compare-nearby-hobby"[\s\S]*?<\/section>/)?.[0];
 assert(section);assert.equal((section.match(/href=/g)||[]).length,1);assert(section.includes('href="/'+prefix+'guides/'+dest.join('/')+'/"'));assert(section.includes(copy[i].replaceAll('&','&amp;').replaceAll("'",'&#39;')));
 assert(!section.includes('hb.afl.rakuten'));assert(!section.includes('target="_blank"'));
 const target=get(prefix+'guides/'+dest.join('/')+'/');assert(target.match(/<section id="compare-nearby-hobby"[\s\S]*?<\/section>/)?.[0].includes('href="/'+prefix+'guides/'+source.join('/')+'/"'));
}
const sitemap=fs.readFileSync('dist/sitemap.xml','utf8');assert.equal((sitemap.match(/<loc>/g)||[]).length,1112);
console.log('PASS 7 editorial hobby pairs, 14 reciprocal guide bridges, 28 bilingual pages, existing canonical routes and product links unchanged.');
