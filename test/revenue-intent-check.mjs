import assert from 'node:assert/strict';
import fs from 'node:fs';
import {columnTopics} from '../src/field-columns.mjs';
import {activeBuyingGuides} from '../src/field-notes/active-buying.mjs';
import {firstExperienceGuides} from '../src/field-notes/first-experience.mjs';
import {creativeFirstPurchaseGuides} from '../src/field-notes/creative-first-purchase.mjs';
import {equipmentDecisionGuides} from '../src/field-notes/equipment-decisions.mjs';
import {practicalChoiceGuides} from '../src/field-notes/practical-choice.mjs';
import {makeAndLearnGuides} from '../src/field-notes/make-and-learn.mjs';
import {compareObserveGuides} from '../src/field-notes/compare-and-observe.mjs';
import {seeChooseGuides} from '../src/field-notes/see-and-choose.mjs';
import {compareDetailsGuides} from '../src/field-notes/compare-details.mjs';
import {firstFixesGuides} from '../src/field-notes/first-fixes.mjs';
import {corePrincipleGuides} from '../src/field-notes/core-principles.mjs';
import {craftAdjustmentGuides} from '../src/field-notes/craft-adjustments.mjs';
import {selectCareGuides} from '../src/field-notes/select-with-care.mjs';
import {readingCompetitionGuides} from '../src/field-notes/reading-competition.mjs';
import {cultureSafetyGuides} from '../src/field-notes/culture-and-safety.mjs';
import {observeRecordGuides} from '../src/field-notes/observe-and-record.mjs';
import {structureCultureGuides} from '../src/field-notes/structure-and-culture.mjs';
import {readingObjectGuides} from '../src/field-notes/reading-objects.mjs';
const specs=[
 ['rc-crawling','ready-to-run',['1/24','1/18','1/10','RTR'],['指定充電器','manufacturer directs']],
 ['kintsugi','studio-or-kit',['金継ぎ','本漆','Kintsugi'],['食品接触','food-use suitability']],
 ['trail-running','first-trail-gear',['トレイルランニング','Trail Running'],['つま先','toes']],
 ['bismuth-crystals','origin',['骸晶','Hopper'],['271','271']],
 ['bismuth-crystals','angle-light',['虹色','Rainbow'],['薄膜干渉','Thin-Film Interference']]
];
const xml=fs.readFileSync('dist/sitemap.xml','utf8');
for(const [subject,key,terms,safety] of specs){
 const article=columnTopics[subject].articles[key];
 assert.equal(Object.keys(columnTopics[subject].articles).length,3);
 assert.ok(article.sections.length>=4);
 assert.ok(article.sources.length>=2);
 assert.ok(article.sections.every(([h,b])=>h.length===2&&b.length===2&&b[0].length>=65&&b[1].length>=90));
 for(const q of terms)assert.ok(article.title.join(' ').includes(q),subject+' '+q);
 for(const [i,prefix] of ['','en/'].entries()){
  const route=prefix+'guides/'+subject+'/'+key+'/';
  const exhibit=prefix+'hobbies/'+subject+'/';
  const h=fs.readFileSync('dist/'+route+'index.html','utf8');
  assert.ok(h.includes('rel="canonical" href="https://hidden-worlds-91b.pages.dev/'+route+'"'));
  assert.ok(xml.includes('https://hidden-worlds-91b.pages.dev/'+route));
  assert.ok(h.includes('href="/'+exhibit+article.cta[2]+'"'));
  for(const [_,url] of article.sources)assert.ok(h.includes(url));
  assert.ok(h.includes(safety[i]),subject+' '+prefix+' safety/decision');
  assert.ok(fs.readFileSync('dist/'+exhibit+'index.html','utf8').includes('href="/'+route+'"'));
 }
}
console.log('PASS: five source-backed guides, 10 bilingual routes, preserved URL/canonical/sitemap/CTA, source and bidirectional links.');

const reviewed=JSON.parse(fs.readFileSync('src/gear-reviewed.json','utf8'));
const esc=x=>x.replaceAll('&','&amp;').replaceAll('"','&quot;');
const preview=fs.readFileSync('dist/robots.txt','utf8').includes('Disallow: /');
assert.equal(activeBuyingGuides.length,5);
assert.equal(firstExperienceGuides.length,6);
assert.equal(creativeFirstPurchaseGuides.length,6);
assert.equal(equipmentDecisionGuides.length,9);
assert.equal(practicalChoiceGuides.length,8);
assert.equal(makeAndLearnGuides.length,9);
assert.equal(compareObserveGuides.length,10);
assert.equal(seeChooseGuides.length,10);
assert.equal(compareDetailsGuides.length,10);
assert.equal(firstFixesGuides.length,10);
assert.equal(corePrincipleGuides.length,10);
assert.equal(craftAdjustmentGuides.length,10);
assert.equal(selectCareGuides.length,10);
assert.equal(readingObjectGuides.length,10);
assert.equal(structureCultureGuides.length,10);
assert.equal(observeRecordGuides.length,10);
assert.equal(cultureSafetyGuides.length,10);
assert.equal(readingCompetitionGuides.length,6);
for(const [slug,key,picks] of [...activeBuyingGuides,...firstExperienceGuides,...creativeFirstPurchaseGuides,...equipmentDecisionGuides,...practicalChoiceGuides,...makeAndLearnGuides,...compareObserveGuides,...seeChooseGuides,...compareDetailsGuides,...firstFixesGuides,...corePrincipleGuides,...craftAdjustmentGuides,...selectCareGuides,...readingObjectGuides,...structureCultureGuides,...observeRecordGuides,...cultureSafetyGuides,...readingCompetitionGuides]){
 const a=columnTopics[slug].articles[key];
 assert.equal(a.sections.length,5);
 assert.ok(a.sections.every(([h,b])=>h.length===2&&b.length===2&&b[0].length>=70&&b[1].length>=120),slug);
 assert.ok(a.sources.length>=2);
 for(const prefix of ['','en/']){
  const route=prefix+'guides/'+slug+'/'+key+'/',exhibit=prefix+'hobbies/'+slug+'/';
  const h=fs.readFileSync('dist/'+route+'index.html','utf8'),e=fs.readFileSync('dist/'+exhibit+'index.html','utf8');
  assert.ok(h.includes('rel="canonical" href="https://hidden-worlds-91b.pages.dev/'+route+'"'),slug);
  assert.ok(xml.includes('https://hidden-worlds-91b.pages.dev/'+route));
  assert.ok(e.includes('href="/'+route+'"')&&h.includes('href="/'+exhibit+a.cta[2]+'"'),slug);
  for(const [_,u] of a.sources)assert.ok(h.includes(esc(u)),slug+' '+u);
  const gear=h.match(/<section class="guide-gear"[\s\S]*?<\/section>/)?.[0];
  if(!picks.length){assert.ok(!gear&&!h.includes('href="#guide-gear"'),slug+' no irrelevant shopping');continue;}
  assert.ok(gear,slug);
  assert.equal((gear.match(/<article>/g)||[]).length,2,slug);
  for(const i of picks){const item=reviewed[slug][i],href=preview?'https://search.rakuten.co.jp/search/mall/'+encodeURIComponent(item.keyword)+'/':item.href;assert.ok(gear.includes('href="'+esc(href)+'"'),slug);}
  assert.equal((h.match(/href="#guide-gear"/g)||[]).length,1,slug);
 }
}
console.log('PASS: one hundred and fifty-nine active and practical guides, 318 bilingual routes, existing relevant equipment links, source links and specific preparation criteria.');
