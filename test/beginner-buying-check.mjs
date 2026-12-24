import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buyingGuides} from '../src/field-notes/beginner-buying.mjs';
import {columnTopics} from '../src/field-columns.mjs';
import {contextualBudgetGuides} from '../src/guide-calculators.mjs';
import {calculations,getResults} from '../assets/guide-calculators.mjs';
const gear=JSON.parse(fs.readFileSync('src/gear-reviewed.json','utf8'));
const escrow={ 'moss-terrarium':[0,1], 'book-nook':[0,1], 'lunar-observing':[0,1], 'mechanical-keyboards':[0,1], 'indoor-rc-drift':[0,1], 'model-railways':[0,2], 'urban-night-photography':[1,3] };
const esc=x=>x.replaceAll('&','&amp;').replaceAll('"','&quot;');
const read=p=>fs.readFileSync('dist/'+p+'index.html','utf8');
assert.equal(buyingGuides.length,7);
const preview=fs.readFileSync('dist/robots.txt','utf8').includes('Disallow: /');
for(const [s,k] of buyingGuides){
 const a=columnTopics[s].articles[k];assert.equal(Object.keys(columnTopics[s].articles).length,3);
 assert.equal(a.sections.length,5);assert.ok(a.sources.length>=2);assert.equal(a.cta[2],'#gear');
 assert.ok(a.sections.every(([h,b])=>h.length===2&&b.length===2&&b[0].length>=55&&b[1].length>=100));
 assert.ok(a.sections.some(([_,b])=>b[0].includes('2026年12月22日')&&b[1].includes('22 December 2026')),s);
 assert.equal(gear[s].length,5);assert.ok(gear[s].every(x=>x.reason.every(y=>y.length>=20)),s);
 for(const [i,pre] of ['','en/'].entries()){
  const root='https://hidden-worlds-91b.pages.dev/',route=pre+'guides/'+s+'/'+k+'/',ex=pre+'hobbies/'+s+'/';
  const ahtml=read(route),h=read(ex);
  assert.ok(h.includes('href="/'+route+'"'),s);
  assert.ok(ahtml.includes('href="/'+ex+'#gear"'),s);
  for(const [_,u] of a.sources)assert.ok(ahtml.includes(esc(u)),s+' '+u);
  const box=ahtml.match(new RegExp('<section class="guide-gear" data-guide-gear="'+s+'"[\\s\\S]*?</section>'))?.[0];
  assert.ok(box,s);
  assert.equal((box.match(/<article>/g)||[]).length,2,s);
  for(const idx of escrow[s]){const v=gear[s][idx];const href=preview?'https://search.rakuten.co.jp/search/mall/'+encodeURIComponent(v.keyword)+'/':v.href;assert.ok(box.includes('href="'+esc(href)+'"'),s+' '+idx)}
  assert.equal((h.match(/data-gear-index=/g)||[]).length,5,s);
 }
}
assert.equal(Object.values(gear).flat().length,660);
// The repeated visual CTA keeps its compact appearance but every occurrence
// has a distinct product-specific accessible name (including new-tab behavior).
let labels=0,guides=0;
const escapeLabel=x=>x.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll("'",'&#39;');
for(const [slug,items] of Object.entries(gear))for(const [i,pre] of ['','en/'].entries()){
 const html=read(pre+'hobbies/'+slug+'/');
 for(const [n,item] of items.entries()){
  const card=html.match(new RegExp('data-gear-index="'+n+'"[\\s\\S]*?</li>'))?.[0];assert.ok(card,slug+' '+n);
  const label=(i?'View on Rakuten Japan: ':'楽天市場で見る：')+item.name[i]+(i?' (new tab)':'（新しいタブ）');
  assert.ok(card.includes('aria-label="'+escapeLabel(label)+'"'),slug+' '+label);labels++;
 }
}
for(const [slug,topic] of Object.entries(columnTopics))for(const k of Object.keys(topic.articles))for(const [i,pre] of ['','en/'].entries()){
 const html=read(pre+'guides/'+slug+'/'+k+'/'),box=html.match(/<section class="guide-gear"[\s\S]*?<\/section>/)?.[0];
 const jumps=(html.match(/href="#guide-gear"/g)||[]).length;
 const sections=topic.articles[k].sections;
 const jaLength=sections.map(([h,p])=>h[0]+p[0]).join('').length;
 const enWords=sections.map(([h,p])=>h[1]+' '+p[1]).join(' ').trim().split(/\s+/).length;
 const substantial=sections.length>=3&&jaLength>=250&&enWords>=80;
 assert.equal(jumps,box&&substantial?1:0,slug+'/'+k+' '+pre+' comparison jump only for lengthy articles');
 if(!box)continue;
 assert.equal((html.match(/id="guide-gear"/g)||[]).length,1,slug+'/'+k+' '+pre+' unique gear target');
 for(const card of box.match(/<article>[\s\S]*?<\/article>/g)||[]){
  const heading=card.match(/<h3>(.*?)<\/h3>/)?.[1];assert.ok(heading,slug);
  const label=(i?'Compare on Rakuten Japan: ':'楽天市場で比較する：')+heading+(i?' (new tab)':'（新しいタブ）');
  assert.ok(card.includes('aria-label="'+label+'"'),slug+' '+label);guides++;
 }
}
assert.equal(labels,1320);assert.ok(guides>0);
console.log('PASS: '+labels+' gear-card placements and '+guides+' guide comparison placements with product-specific accessible names.');

assert.deepEqual(calculations.starterBudget(12000,4000,16000,500,16000),[16000,16500,0,-500]);
assert.deepEqual(calculations.starterBudget(9000,0,8000,3000,10000),[9000,11000,1000,-1000]);
for(const [lang,pre] of [['ja',''],['en','en/']])for(const [s,k] of [['indoor-rc-drift','rc-drift-rtr-first'],['mechanical-keyboards','keyboard-beginner-buying']]){
 assert.match(read(pre+'guides/'+s+'/'+k+'/'),/data-guide-calc="starterBudget"/);
 assert.ok(getResults('starterBudget',{priceA:100,extraA:0,priceB:200,extraB:0,budget:100},lang)[2].includes(lang==='ja'?'予算超過':'over budget'));
}
console.log('PASS: 7 established buying guides × 2 languages, 35 contextual gear items, 14 original affiliate shortlists, source/date examples, 2 complete-cost comparison tools.');

assert.equal(Object.keys(contextualBudgetGuides).length,4);
for(const [key,c] of Object.entries(contextualBudgetGuides)){
 for(const [l,pre] of [['ja',''],['en','en/']]){
  const h=read(pre+'guides/'+key+'/'),i=l==='ja'?0:1;
  assert.ok(h.includes(c.title[i])&&h.includes(c.intro[i]));
  assert.equal((h.match(/id="calculate"/g)||[]).length,1);
  assert.ok(h.includes('data-guide-calc="starterBudget"'));
  for(const [field,v] of Object.entries(c.defaults))assert.match(h,new RegExp('name="'+field+'"[^>]*value="'+v+'"'));
  const d=c.defaults,calc=calculations.starterBudget(d.priceA,d.extraA,d.priceB,d.extraB,d.budget);
  assert.deepEqual(calc,[d.priceA+d.extraA,d.priceB+d.extraB,d.budget-d.priceA-d.extraA,d.budget-d.priceB-d.extraB]);
  assert.equal((h.match(/rel="sponsored[^"]*"/g)||[]).length,2);
 }
}
console.log('PASS: four additional context-specific total-cost comparisons in eight bilingual buyer guides; tax/delivery/compatibility and existing affiliate cards preserved.');
