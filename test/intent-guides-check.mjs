import assert from 'node:assert/strict';
import fs from 'node:fs';
import {intentGuides} from '../src/intent-guides.mjs';
import {starterRoutes} from '../src/starter-finder.mjs';
const base='https://hidden-worlds-91b.pages.dev';
const read=path=>fs.readFileSync('dist/'+path+'index.html','utf8');
const map=fs.readFileSync('dist/sitemap.xml','utf8'),media=fs.readFileSync('dist/sitemap-media.xml','utf8');
assert.equal(map,fs.readFileSync('sitemaps/sitemap.xml','utf8'));
for(const [key,v] of Object.entries(intentGuides)){
 const rows=v.groups.flatMap(g=>g.rows),expected=key==='low-cost'?12:9;
 assert.equal(rows.length,expected);assert.equal(new Set(rows.map(r=>r.slug)).size,expected);
 for(const r of rows){
  const match=starterRoutes.find(x=>x.slug===r.slug);assert.ok(match?.guide);
  if(key==='low-cost')assert.equal(match.cost,'owned');
  assert.ok(r.note.every(x=>x.length>20));
 }
 for(const pref of ['','en/']){
  const path=pref+'start/'+key+'/',h=read(path),other=(pref?'':'en/')+'start/'+key+'/';
  assert.equal((h.match(/data-intent-choice="/g)||[]).length,expected);
  assert.equal((h.match(/class="hi-photo"/g)||[]).length,expected);
  if(key==='low-cost'){
   const primers=h.split('id="free-resources"')[1]?.split('</section>')[0]||'';
   assert.equal((primers.match(/<h3>/g)||[]).length,5);
   for(const href of ['data.jma.go.jp','wbsj.org','eco.mtk.nao.ac.jp','lichess.org/learn','metmuseum.org/hubs/open-access'])assert.ok(primers.includes(href),href);
   for(const slug of ['cloud-spotting','birdwatching','lunar-observing','chess','collage-art'])assert.ok(primers.includes('href="/'+pref+'hobbies/'+slug+'/"'),slug);
  }else assert.ok(!h.includes('id="free-resources"'));

  assert.ok(h.includes('rel="canonical" href="'+base+'/'+path+'"'));
  assert.ok(h.includes('hreflang="'+(pref?'ja':'en')+'" href="'+base+'/'+other+'"'));
  assert.ok(map.includes('<loc>'+base+'/'+path+'</loc>'));
  assert.ok(media.includes('<loc>'+base+'/'+path+'</loc>'));
  for(const r of rows){
   const guide=starterRoutes.find(x=>x.slug===r.slug).guide;
   assert.ok(h.includes('href="/'+pref+'hobbies/'+r.slug+'/"'));
   assert.ok(h.includes('href="/'+pref+'guides/'+r.slug+'/'+guide+'/"'));
   assert.ok(fs.existsSync('dist/'+pref+'guides/'+r.slug+'/'+guide+'/index.html'));
  }
  for(const x of ['start/','start/at-home/','learn/'])assert.ok(read(pref+x).includes('href="/'+path+'"'));
  assert.ok(h.includes('"@type":"CollectionPage"')&&h.includes('"@type":"ItemList"'));
 }
}
console.log('PASS 12 owned-equipment trials and 9 social discovery paths, 42 individually written bilingual cards, accessible existing guides, photos, sitemap and three internal entry pages per language.');
