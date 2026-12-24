import {potential,potentialBySlug} from '../src/potential.mjs';
import {newBySlug,newExhibits} from '../src/expansion.mjs';
import {observations} from '../src/photo-proof.mjs';
import {atlasPlates,chooseAtlas} from '../src/exhibit-atlas.mjs';
import {essayPath} from '../src/opening-essay.mjs';
import {columnTopics,expansionGuideTopics} from '../src/field-columns.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import path from 'node:path';
import {catalog,custom,featured,groups} from '../src/collections.mjs';
import {watchFilms} from '../src/watch-library.mjs';
import {queryNotes,guideData} from '../src/search-guides.mjs';
import {intentGuides} from '../src/intent-guides.mjs';
import {intros} from '../src/exhibit-intros.mjs';
import {createHash} from 'node:crypto';
import {benefits} from '../src/exhibit-benefits.mjs';
const allRows=new Map([...custom,...fs.readFileSync('src/editorial.jsonl','utf8').trim().split('\n').map(JSON.parse)].map(row=>[row[0],row]));
const root=path.resolve('dist'), maps=new Map(), preview=fs.readFileSync(path.join(root,'robots.txt'),'utf8').includes('Disallow: /');
const count=(str,re)=>[...str.matchAll(re)].length;
function walk(dir){
 for(const ent of fs.readdirSync(dir,{withFileTypes:true})){
 const p=path.join(dir,ent.name);if(ent.isDirectory())walk(p);
 else if(ent.name==='index.html')maps.set('/'+path.relative(root,dir).split(path.sep).filter(Boolean).join('/')+(dir===root?'':'/'),fs.readFileSync(p,'utf8'));
 }
}
walk(root);
assert.equal(maps.size,Object.keys(catalog).length*2+10+Object.keys(intentGuides).length*2+2*(Object.keys(watchFilms).length+2)+Object.keys(guideData).length*2+Object.values(columnTopics).reduce((n,x)=>n+Object.keys(x.articles).length*2,0));
assert.equal(Object.keys(intros).length+newExhibits.length+potential.length,Object.keys(catalog).length);
assert.equal(Object.keys(benefits).length+newExhibits.length+potential.length,Object.keys(catalog).length);
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const canonical=new Map(), titles=new Set, alt=(s,l)=>s.match(new RegExp('hreflang="'+l+'" href="([^"]+)"'))?.[1];
for(const [p,s] of maps){
 const isEN=p.startsWith('/en/'), lg=isEN?'en':'ja', counterpart=isEN?p.slice(3):'/en'+p;
 assert.match(s,new RegExp('<html lang="'+lg+'"'));assert.equal(count(s,/<h1(?:\s[^>]*)?>/g),1);
 assert.doesNotMatch(s,/class="commercial"/);
 const title=s.match(/<title>([^<]+)<\/title>/)?.[1];assert.ok(title);assert.ok(!titles.has(title),p+' duplicate title');titles.add(title);
 assert.match(s,/<meta name="description" content=".{28,}"/);
 assert.match(s,preview?/content="noindex,nofollow"/:/content="index,follow,max-image-preview:large"/);
 const can=s.match(/rel="canonical" href="([^"]+)"/)?.[1];assert.equal(new URL(can).pathname,p);if(!preview)assert.equal(new URL(can).origin,'https://hidden-worlds-91b.pages.dev');canonical.set(p,can);
 assert.equal(alt(s,lg),can);assert.equal(new URL(alt(s,isEN?'ja':'en')).pathname,counterpart);if(!preview)for(const lang of ['en','ja','x-default'])assert.equal(new URL(alt(s,lang)).origin,'https://hidden-worlds-91b.pages.dev');
 assert.equal(new URL(alt(s,'x-default')).pathname,isEN?counterpart:p);assert.ok(maps.get(counterpart).includes('href="'+can+'"'));
 assert.ok(JSON.parse(s.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1]));
 for(const [,href] of s.matchAll(/(?:href|src)="(\/[^"#]*)"/g))assert.ok(href.endsWith('/')?maps.has(href):fs.existsSync(path.join(root,href)),p+' missing '+href);
 for(const [,srcset] of s.matchAll(/srcset="([^"]+)"/g))for(const entry of srcset.split(','))assert.ok(fs.existsSync(path.join(root,entry.trim().split(' ')[0])));
 const ids=[...s.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
 for(const [,id] of s.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(id),p+' missing anchor '+id);
 assert.ok(!s.includes('art-missing'),p+' missing art');
 if(p.includes('/hobbies/')){
  if(p.endsWith('/rc-crawling/')){
   assert.match(s,/id="rc-trial" data-rc-study data-rc-src="(\/assets\/rc-rock\.[a-z0-9]+\.mjs)"/);
   const bundle=s.match(/data-rc-src="([^"]+)"/)[1];
   assert.ok(fs.existsSync(path.join(root,bundle)));
   assert.ok(fs.existsSync(path.join(root,'assets/vendor/three-r170.min.mjs')));
   assert.ok(fs.existsSync(path.join(root,'assets/vendor/three-r170.LICENSE.txt')));
   assert.match(s,/data-rc-route="ledge"[^]*data-rc-route="slope"/);
   assert.match(s,/data-rc-fallback/);
   assert.match(s,/data-rc-scrub/);
  }else assert.doesNotMatch(s,/data-rc-study/);
  if(p.endsWith('/moss-terrarium/')){
   for(const state of ['before','after'])assert.match(s,new RegExp('<img data-room-'+state+'[^>]+loading="eager"[^>]+draggable="false"'));
   for(const end of [0,100])assert.ok(s.includes('data-room-end="'+end+'"'));
  }
  const slug=p.split('/').at(-2), gallery=featured.includes(slug), selected=allRows.get(slug)[4];
  if(potentialBySlug[slug]){
   const x=potentialBySlug[slug]; assert.ok(s.includes('data-atlas-opening="'+slug+'"'));
   for(const id of ["hands-on","story","styles","gear"])assert.ok(s.includes('id="'+id+'"'),slug+" "+id);
   for(const im of x.images){assert.ok(s.includes("/assets/"+im.file)&&s.includes(esc(im.license))&&s.includes(esc(im.sourceUrl)),slug+" image rights"); assert.ok(fs.statSync(path.join(root,"assets",im.file)).size<525000);}
   for(const v of x.types)assert.ok(s.includes("/assets/"+v.image));
   for(const guide of x.guides)assert.ok(s.includes("guides/"+slug+"/"+guide.slug+"/"));
   assert.ok(s.includes("href=\""+(isEN?"/en":"")+"/collections/"+x.category+"/\"")); continue;
  }
  if(newBySlug[slug]){
   const e=newBySlug[slug];
   assert.ok(s.includes('data-atlas-opening="'+slug+'"'));
   assert.ok(s.includes('id="try-it"')&&s.includes('id="gear"')&&s.includes('extension-credits'));
   assert.doesNotMatch(s,/expansion-styles|CHOOSE A DIRECTION|写真の、ここが面白い。|Here’s what to look for\./);
   for(const a of e.photos){assert.ok(s.includes('/assets/'+a.file));assert.ok(s.includes(a.license));assert.ok(fs.statSync(path.join(root,'assets',a.file)).size<525000);}
   assert.ok(s.includes('href="'+(isEN?'/en':'')+'/collections/'+e.group+'/"'));
   assert.equal(count(s,/<ol class="steps">/g),1); continue;
  }
  assert.doesNotMatch(s,/data-study|data-scene|DIAGRAM \/ THREE STAGES|AI生成の展示イメージ|<figcaption>/);
  const group=catalog[slug][0];
  assert.ok(s.includes('href="'+(isEN?'/en':'')+'/collections/'+group+'/"'));
  if(slug==='suminagashi'){
   assert.equal(count(s,/data-try-study/g),1);
   for(const action of ['add','air','lift','reset'])assert.ok(s.includes('data-ink-'+action));
  }else{
   assert.doesNotMatch(s,/data-try-study/,p+' still has the old generic experience');
   const specific={
    'moss-terrarium':'data-room-after','rc-crawling':'data-rc-study','fluorescent-minerals':'data-fluor-exhibit',
    'bismuth-crystals':'data-crystal-cinema','kintsugi':'data-kt-proof','letterpress':'data-lp-proof'
   }[slug];
   if(specific)assert.ok(s.includes(specific),p+' missing specialist observation');
   else assert.ok(s.includes('data-atlas-spread')&&s.includes('id="try-it"'));
   assert.doesNotMatch(s,/data-obs=|data-paper-lab=|data-hw-object=|data-textile-workbench=|data-bis-model|data-bi-scale|data-photo-proof=/,p+' displays a retired interactive diagram');
   if(slug==='fluorescent-minerals'){
    for(const action of ['locate','choice','x','y','scope'])assert.ok(s.includes('data-fluor-'+action));
    for(const photo of ['fluor-macro-fluorite.webp','fluor-macro-fluorite-base.webp','fluor-macro-willemite.webp','fluor-macro-calcite.webp'])assert.ok(s.includes('/assets/'+photo));
   }
   if(slug==='bismuth-crystals'){
    assert.equal(count(s,/data-crystal-pick="/g),3);
    assert.ok(s.includes('id="atomic"')&&s.includes('id="lattice"')&&s.includes('CC BY 3.0')&&s.includes('CC BY-SA 3.0'));
    assert.equal(count(s,/data-crystal-set/g),1);
    assert.ok(s.includes('data-crystal-angle="0"><a class="variant-photo" href="/assets/bi-rainbow-facets.webp"'));
    for(const n of ['facets','specimen','rim'])assert.ok(s.includes('/assets/bi-rainbow-'+n+'.webp'));
    assert.doesNotMatch(s,/bi-atlas-atomic-(?:oblique|layers|close)\.webp/);
    assert.ok(s.includes('data-bi-three')&&s.includes('data-three-canvas')&&s.includes('data-three-mode="crystal"')&&s.includes('data-three-mode="atoms"'));
    assert.ok(s.includes('0.307 nm')&&s.includes('0.353 nm')&&s.includes('data-three-reset'));
   }
   if(slug==='letterpress'){assert.equal(count(s,/data-lp-pick="/g),3);assert.ok(s.includes('/assets/lp-type.webp')&&s.includes('/assets/lp-paper.webp'));}
   if(slug==='kintsugi'){assert.ok(s.includes('data-path=')&&s.includes('/assets/kintsugi-large.webp'));}
   if(fs.existsSync(path.join(root,'assets',slug+'-observation.webp')))assert.ok(s.includes('/assets/'+slug+'-observation.webp'));
  }
  assert.ok(s.includes('data-atlas-opening="'+slug+'"'));
  const edition=chooseAtlas(slug,k=>fs.existsSync(path.join(root,'assets',k+'.webp')));
  assert.ok(edition.plates.length>=2&&new Set(edition.plates.map(x=>x.asset)).size===edition.plates.length,slug);
  for(const v of edition.plates)assert.ok(s.includes('/assets/'+v.asset+'.webp'),slug+' photo missing '+v.asset);
  const intro=intros[slug][isEN?1:0];
  assert.ok(intro.length>28 && s.includes('<p class="exhibit-definition">'+esc(intro)+'</p>'),p+' lacks its definition');
  assert.doesNotMatch(s,/class="facts"|分の目安|min initial session|class="primary detail-cta"/);
  const opening=s.match(/<div class="story-opening">([^]*?)<\/div>/)[1];
  assert.equal(count(opening,/<p>/g),slug==='moss-terrarium'?3:gallery?2:1);
  const expansion=['bismuth-crystals','fluorescent-minerals','book-nook','motorcycle-gymkhana','rc-crawling'].includes(slug);
  const shown=selected.map((item,i)=>[item,i]).filter(([,i])=>!expansion||fs.existsSync(path.join(root,'assets',slug+'-variant-'+(i+1)+'.webp')));
  if(shown.length)assert.ok(s.includes('class="variants count-'+shown.length+'"'));
  else assert.doesNotMatch(s,/id="styles"|href="#styles"/);
  assert.match(s,/class="look-closer"/);
  assert.match(s,/class="context-note"/);
  assert.doesNotMatch(s,/id="first"|href="#first"|03 \/ FIRST PROJECT/);
  assert.equal(count(s,/<ol class="steps">/g),1);
  if(queryNotes[slug])assert.match(s,/id="gear"[^]*class="how-to"/);
  else assert.match(s,/id="gear"[^]*<details class="quick-start">/);
  assert.ok(s.includes('search.rakuten.co.jp')||s.includes('rel="sponsored '));
  const variants=s.match(/<ul class="variants count-[123]">([^]*?)<\/ul>/)?.[1]??'';
  assert.equal(count(variants,/<li(?: |>)/g),shown.length);
  for(const [item, i] of shown){
   const filename=slug+'-variant-'+(i+1)+'.webp';
   assert.ok(variants.includes(esc(item[isEN?1:0])));
   if(fs.existsSync(path.join(root,'assets',filename))){
    assert.match(variants,new RegExp(filename+'" alt="[^"]{8,}"'));
    assert.ok(fs.statSync(path.join(root,'assets',filename)).size < 350000);
   }else assert.ok(!variants.includes(filename),p+' fakes missing variant image');
  }
  const gear=s.match(/<section id="gear"[^]*?<\/section>/)[0];
  const sponsored=gear.includes('rel="sponsored ');
  assert.equal(gear.includes('class="paid-links-note"'),sponsored&&isEN);
  assert.doesNotMatch(s,/紹介リンクについて|この欄の楽天市場リンクは成果報酬型です|広告｜楽天アフィリエイト|link-disclosure/);
  const benefitBlock=s.match(/aria-labelledby="life-benefits-title">([^]*?)<div class="look-closer">/)?.[1];
  assert.ok(benefitBlock,p+' missing benefits');
  assert.equal(count(benefitBlock,/<h4>/g),3);
  for(const b of benefits[slug]){
   assert.equal(b.length,4);
   assert.ok(benefitBlock.includes(esc(b[isEN?1:0]))&&benefitBlock.includes(esc(b[isEN?3:2])),p+' benefit copy mismatch');
  }
  if(preview)assert.ok(!sponsored);
  if(gallery){
   for(const k of ['room','making'])if(fs.existsSync(path.join(root,'assets',slug+'-'+k+'.webp')))assert.ok(s.includes('/assets/'+slug+'-'+k+'.webp'),p+' gallery missing '+k);
  }
 }
}
for(const lang of ['','en/']){
 const html=maps.get('/'+lang);assert.doesNotMatch(html,/CURATOR’S PICKS|class="section feature"/);assert.equal(count(html,/<article class="card"/g),Object.keys(catalog).length);assert.equal(count(html.split('id="grid"')[1].split('</section>')[0],/data-card/g),Object.keys(catalog).length);
 for(const slug of Object.keys(catalog))assert.ok(html.includes('href="/'+lang+'hobbies/'+slug+'/"'));
 for(const group of Object.keys(groups)){
  const route='/'+lang+'collections/'+group+'/';assert.ok(html.includes('href="'+route+'"'));
  const archive=maps.get(route);assert.match(archive,/"@type":"CollectionPage"/);
  for(const [slug, [g]] of Object.entries(catalog))if(g===group)assert.ok(archive.includes('href="/'+lang+'hobbies/'+slug+'/"'));
 }
}
assert.deepEqual(Object.keys(atlasPlates).sort(),Object.keys(catalog).filter(x=>!newBySlug[x]&&!potentialBySlug[x]).sort(),'All original exhibits need art direction');
assert.deepEqual(Object.keys(columnTopics).sort(),[...Object.keys(catalog).filter(x=>!newBySlug[x]),...Object.keys(expansionGuideTopics)].sort(),'All original and selected expanded exhibits must have columns');
for(const [subject,meta] of Object.entries(columnTopics)){
 assert.equal(Object.keys(meta.articles).length,3,subject+' needs three distinct guides');
 for(const [key,d] of Object.entries(meta.articles)){
  const pair=a=>Array.isArray(a)&&a.length===2&&a.every(x=>typeof x==='string'&&x.trim().length>0);
  for(const f of ['title','heading','link','lead','alt'])assert.ok(pair(d[f]),subject+'/'+key+' '+f);
  assert.ok(d.sections.length>=2&&d.sections.every(x=>x.length===2&&x.every(pair)),subject+'/'+key+' sections');
  assert.ok(d.sources.length>0&&d.sources.every(([label,href])=>label&&new URL(href).protocol==='https:'),subject+'/'+key+' sources');
  assert.ok(['#gear','#styles','#moss-room','#hands-on'].includes(d.cta[2]),subject+'/'+key+' CTA');
  assert.ok(fs.existsSync(path.join(root,'assets',d.photo+'.webp')),subject+'/'+key+' photo');
 }
}
for(const lang of ['', '/en'])for(const [subject,meta] of Object.entries(columnTopics)){
 const base=lang+'/guides/'+subject+'/', exhibit=lang+'/hobbies/'+subject+'/';
 assert.ok(maps.get(exhibit).includes('id="'+meta.anchor+'"'));
 for(const [key,guide] of Object.entries(meta.articles)){
  const html=maps.get(base+key+'/');
  assert.ok(html.includes('href="'+exhibit+guide.cta[2]+'"'));
  assert.ok(maps.get(exhibit).includes('id="'+guide.cta[2].slice(1)+'"'));
  assert.ok(html.includes('src="/assets/'+guide.photo+'.webp"'));
  assert.ok(html.includes('property="og:type" content="article"'));
  for(const route of [exhibit,lang+'/collections/'+catalog[subject][0]+'/',...(['moss-terrarium','cyanotype','book-nook'].includes(subject)?[lang+'/start/']:[]),...Object.keys(meta.articles).filter(x=>x!==key).map(x=>base+x+'/')]){
   assert.ok(maps.get(route).includes('href="'+base+key+'/"'),route+' missing '+key);
  }
 }
}
for(const lang of ['', '/en']){
 const home=maps.get(lang+'/'), essay=maps.get(lang+'/'+essayPath);
 assert.ok(home.includes('id="new-world"')&&home.includes('href="'+lang+'/'+essayPath+'"'));
 assert.ok(essay.includes('class="essay-ending"')&&essay.includes('href="'+lang+'/#new-world"'));
 for(const id of ['attention','conversation','work'])assert.ok(essay.includes('id="'+id+'"'));
}
const xml=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');assert.equal(count(xml,/<loc>/g),preview?0:maps.size);
if(!preview){
 const txt=fs.readFileSync(path.join(root,'sitemap.txt'),'utf8').trim().split('\n');
 assert.equal(txt.length,maps.size);
 assert.deepEqual(new Set(txt),new Set(canonical.values()));
}else assert.ok(!fs.existsSync(path.join(root,'sitemap.txt')));
if(!preview)for(const can of canonical.values())assert.ok(xml.includes('<loc>'+can+'</loc>'));
for(const name of ['hero',...Object.keys(catalog)])for(const size of ['small','large'])assert.ok(fs.statSync(path.join(root,'assets',name+'-'+size+'.webp')).size<(newBySlug[name]?(size==='small'?76000:525000):275000));

for(const file of ['style.css','site.js']){
 const ext=path.extname(file), bytes=fs.readFileSync(path.join('assets',file));
 const fingerprint=createHash('sha256').update(bytes).digest('hex').slice(0,12), compiled=file.slice(0,-ext.length)+'.'+fingerprint+ext;
 assert.deepEqual(fs.readFileSync(path.join(root,'assets',compiled)),bytes);
 for(const [p,html] of maps)assert.ok(html.includes('/assets/'+compiled),p+' does not load the current style/script');
}

console.log('PASS: '+maps.size+' HTML routes, '+Object.keys(catalog).length+' entries × 2 languages; anchors and local assets; reciprocal hreflang, unique SEO metadata, robots/sitemap, cover WebP size checks, shopping disclosure/link separation, one home catalog per language, bilingual close-looking notes, toolkit migration, story openings, unlabelled galleries, variant fallbacks, no diagrams, and localized ad disclosures.');
const reviewed=JSON.parse(fs.readFileSync('src/gear-reviewed.json','utf8'));
assert.deepEqual(Object.keys(reviewed),Object.keys(catalog));
let tracked=0,ordinary=0;
for(const slug of Object.keys(catalog)){
 const gear=reviewed[slug];assert.equal(gear.length,5,slug);
 assert.equal(new Set(gear.map(x=>x.keyword)).size,5,slug);
 for(const [i,x] of gear.entries()){
  assert.equal(x.name.length,2);assert.notEqual(x.name[0],x.name[1]);
  if(x.href){
   const u=new URL(x.href);assert.equal(u.hostname,'hb.afl.rakuten.co.jp');assert.ok(u.pathname.endsWith('_RTLink169759'));
   const dest=new URL(u.searchParams.get('pc'));assert.equal(dest.hostname,'search.rakuten.co.jp');assert.equal(decodeURIComponent(dest.pathname.split('/').at(-2)),x.keyword,slug+' '+i);
   if(!preview)for(const prefix of ['/','/en/'])assert.ok(maps.get(prefix+'hobbies/'+slug+'/').includes('href="'+esc(x.href)+'"'),slug);
   tracked++;
  }else{
   ordinary++;
   for(const prefix of ['/','/en/'])assert.ok(maps.get(prefix+'hobbies/'+slug+'/').includes('href="https://search.rakuten.co.jp/search/mall/'+encodeURIComponent(x.keyword)+'/'),slug);
  }
 }
 for(const prefix of ['/','/en/'])assert.equal(count(maps.get(prefix+'hobbies/'+slug+'/'),/data-gear-index="/g),5,slug);
}
assert.equal(tracked+ordinary,Object.keys(catalog).length*5);
console.log('PASS: '+tracked+' verified official gear links, '+ordinary+' ordinary search destinations; 5 distinct selections on each of '+Object.keys(catalog).length+' bilingual exhibits.');
