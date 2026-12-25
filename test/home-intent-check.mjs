import assert from 'node:assert/strict';
import fs from 'node:fs';
import {homeIntentGroups} from '../src/home-intent.mjs';
import {starterRoutes} from '../src/starter-finder.mjs';
import {columnTopics} from '../src/field-columns.mjs';
const base='https://hidden-worlds-91b.pages.dev';
const reviewed=JSON.parse(fs.readFileSync('src/gear-reviewed.json','utf8'));
const picks=homeIntentGroups.flatMap(g=>g.rows);
assert.equal(picks.length,12);assert.equal(new Set(picks.map(r=>r.slug)).size,12);
for(const r of picks){
 assert.ok(starterRoutes.some(x=>x.slug===r.slug)&&columnTopics[r.slug]?.articles[r.guide]);
 assert.ok(r.space.every(s=>s.length>6)&&r.tryFirst.every(s=>s.length>20)&&r.upgrade.every(s=>s.length>20));
}
const read=p=>fs.readFileSync('dist/'+p+'index.html','utf8');
const sitemap=fs.readFileSync('dist/sitemap.xml','utf8'),media=fs.readFileSync('dist/sitemap-media.xml','utf8');
for(const pref of ['','en/']){
 const route=pref+'start/at-home/',html=read(route),other=pref?'':'en/';
 assert.equal((html.match(/data-home-intent="/g)||[]).length,12);
 assert.equal((html.match(/class="hi-photo"/g)||[]).length,12);
 assert.ok(html.includes('rel="canonical" href="'+base+'/'+route+'"'));
 assert.ok(html.includes('hreflang="'+(pref?'ja':'en')+'" href="'+base+'/'+other+'start/at-home/"'));
 assert.ok(sitemap.includes('<loc>'+base+'/'+route+'</loc>'));
 assert.ok(media.includes('<loc>'+base+'/'+route+'</loc>'));
 for(const r of picks){
  assert.ok(html.includes('href="/'+pref+'hobbies/'+r.slug+'/"'));
  assert.ok(html.includes('href="/'+pref+'guides/'+r.slug+'/'+r.guide+'/"'));
  assert.ok(fs.existsSync('dist/'+pref+'guides/'+r.slug+'/'+r.guide+'/index.html'));
 }
 const choices=[['succulent-arranging','succulent-container-kit'],['bonsai','bonsai-first-tree-gear'],['orchid-display','orchid-first-pot-setup'],['crochet-amigurumi','amigurumi-beginner-kit'],['sashiko','choose-needle-thread'],['cross-stitch','cross-stitch-fabric-count-first-kit']];
 assert.equal((html.match(/data-home-choice="/g)||[]).length,6);
 for(const [slug,key] of choices){assert.ok(html.includes('data-home-choice="'+slug+'"'));assert.ok(html.includes('href="/'+pref+'guides/'+slug+'/'+key+'/"'));assert.ok(fs.existsSync('dist/'+pref+'guides/'+slug+'/'+key+'/index.html'));}
 for(const anchor of ['indoor-plant-choice','needlework-choice']){assert.ok(html.includes('id="'+anchor+'"'));assert.ok(html.includes('href="#'+anchor+'"'));}
 for(const source of ['https://www.rhs.org.uk/plants/types/cacti-succulents/houseplants/growing-guide','https://www.rhs.org.uk/plants/types/trees/bonsai','https://www.rhs.org.uk/plants/types/orchids/indoor','https://www.clover.co.jp/kyan/knit/amigurumi.shtml','https://clover.co.jp/everymonth/sashiko.html','https://www.dmc.com/US/en/explore-cross-stitch'])assert.ok(html.includes(source));
 for(const g of homeIntentGroups)assert.ok(html.includes('/'+pref+'start/#compare='+g.rows.map(r=>r.slug).join(',')));
 assert.ok(read(pref+'start/').includes('href="/'+route+'"'));
 assert.ok(read(pref+'learn/').includes('href="/'+route+'"'));
 for(const [slug,key] of [['visible-mending','choose-material'],['speedcubing','speedcubing-buy-first-cube'],['chess','chess-choosing'],['calisthenics','first-equipment'],['street-dance','dance-first-class'],['bouldering','first-gym-shoes'],['kettlebell-sport','choose-a-bell'],['hand-balancing','getting-started'],['slacklining','getting-started']]){
  const guide=read(pref+'guides/'+slug+'/'+key+'/');
  assert.ok(guide.includes('data-guide-gear="'+slug+'"'));
  assert.equal((guide.match(/rel="sponsored noopener noreferrer"/g)||[]).length,2,slug);
  const linkset=[...guide.matchAll(/<a href="([^"]+)" target="_blank" rel="sponsored noopener noreferrer"/g)].map(x=>x[1].replaceAll('&amp;','&'));
  assert.equal(linkset.length,2);assert.ok(linkset.every(link=>reviewed[slug].some(g=>new URL(g.href).href===link)),slug+' original Rakuten URLs only');
 }
 const active=read(pref+'collections/body/');
 assert.equal((active.match(/data-body-intent="/g)||[]).length,6);
 assert.equal((active.match(/class="bi-photo"/g)||[]).length,6);
 assert.ok(media.includes('<loc>'+base+'/'+pref+'collections/body/</loc>'));
 assert.ok(active.includes('creative'+'commons.org/licenses/by-sa/4.0/'));
 assert.ok(active.includes('id="first-active"'));
 assert.ok(read(pref+'start/').includes('/'+pref+'collections/body/#first-active'));
}
assert.equal(fs.readFileSync('sitemaps/sitemap.xml','utf8'),sitemap);
console.log('PASS: 12 individually written at-home hobby paths × 2 languages, four functioning 3-way comparison URLs, 6 body routes, real guide URLs, canonical/hreflang and image sitemap/mirror.');
