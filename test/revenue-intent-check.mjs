import assert from 'node:assert/strict';
import fs from 'node:fs';
import {columnTopics} from '../src/field-columns.mjs';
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
