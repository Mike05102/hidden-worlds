import assert from 'node:assert/strict';
import fs from 'node:fs'; import path from 'node:path';
import {catalog,featured} from '../src/collections.mjs';
const root=path.resolve('dist'), maps=new Map(), preview=fs.readFileSync(path.join(root,'robots.txt'),'utf8').includes('Disallow: /');
const count=(str,re)=>[...str.matchAll(re)].length;
function walk(dir){
 for(const ent of fs.readdirSync(dir,{withFileTypes:true})){
 const p=path.join(dir,ent.name);if(ent.isDirectory())walk(p);
 else if(ent.name==='index.html')maps.set('/'+path.relative(root,dir).split(path.sep).filter(Boolean).join('/')+(dir===root?'':'/'),fs.readFileSync(p,'utf8'));
 }
}
walk(root);
assert.equal(maps.size,66);
const canonical=new Map(), titles=new Set, alt=(s,l)=>s.match(new RegExp('hreflang="'+l+'" href="([^"]+)"'))?.[1];
for(const [p,s] of maps){
 const isEN=p.startsWith('/en/'), lg=isEN?'en':'ja', counterpart=isEN?p.slice(3):'/en'+p;
 assert.match(s,new RegExp('<html lang="'+lg+'"'));assert.equal(count(s,/<h1>/g),1);
 const title=s.match(/<title>([^<]+)<\/title>/)?.[1];assert.ok(title);assert.ok(!titles.has(title),p+' duplicate title');titles.add(title);
 assert.match(s,/<meta name="description" content=".{28,}"/);
 assert.match(s,preview?/content="noindex,nofollow"/:/content="index,follow,max-image-preview:large"/);
 const can=s.match(/rel="canonical" href="([^"]+)"/)?.[1];assert.equal(new URL(can).pathname,p);canonical.set(p,can);
 assert.equal(alt(s,lg),can);assert.equal(new URL(alt(s,isEN?'ja':'en')).pathname,counterpart);
 assert.equal(new URL(alt(s,'x-default')).pathname,isEN?counterpart:p);assert.ok(maps.get(counterpart).includes('href="'+can+'"'));
 assert.ok(JSON.parse(s.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1]));
 for(const [,href] of s.matchAll(/(?:href|src)="(\/[^"#]*)"/g))assert.ok(href.endsWith('/')?maps.has(href):fs.existsSync(path.join(root,href)),p+' missing '+href);
 for(const [,srcset] of s.matchAll(/srcset="([^"]+)"/g))for(const entry of srcset.split(','))assert.ok(fs.existsSync(path.join(root,entry.trim().split(' ')[0])));
 const ids=[...s.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
 for(const [,id] of s.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(id),p+' missing anchor '+id);
 assert.ok(!s.includes('art-missing'),p+' missing art');
 if(p.includes('/hobbies/')){
  const slug=p.split('/').at(-2), interactive=featured.includes(slug);
  assert.match(s,/class="look-closer"/);
  assert.match(s,/class="context-note"/);
  assert.doesNotMatch(s,/id="first"|href="#first"|03 \/ FIRST PROJECT/);
  assert.equal(count(s,/<ol class="steps">/g),1);
  assert.match(s,/id="gear"[^]*<details class="quick-start">/);
  assert.ok(s.includes('search.rakuten.co.jp')||s.includes('rel="sponsored '));
  assert.equal(count(s,/<button type="button" data-scene-button=/g),interactive?3:0);
  if(interactive){
   for(let i=0;i<3;i++)assert.match(s,new RegExp('aria-controls="study-'+i+'"[^]*?id="study-'+i+'"'));
   for(const k of ['room','making'])if(fs.existsSync(path.join(root,'assets',slug+'-'+k+'.webp')))assert.ok(s.includes('/assets/'+slug+'-'+k+'.webp'),p+' gallery missing '+k);
  }
 }
}
for(const lang of ['','en/']){
 const html=maps.get('/'+lang);assert.doesNotMatch(html,/CURATOR’S PICKS|class="section feature"/);assert.equal(count(html,/<article class="card"/g),30);assert.equal(count(html.split('id="grid"')[1].split('</section>')[0],/data-card/g),30);
 for(const slug of Object.keys(catalog))assert.ok(html.includes('href="/'+lang+'hobbies/'+slug+'/"'));
}
const xml=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');assert.equal(count(xml,/<loc>/g),preview?0:66);
if(!preview)for(const can of canonical.values())assert.ok(xml.includes('<loc>'+can+'</loc>'));
for(const name of ['hero',...Object.keys(catalog)])for(const size of ['small','large'])assert.ok(fs.statSync(path.join(root,'assets',name+'-'+size+'.webp')).size<275000);
console.log('PASS: 66 HTML routes, 30 entries × 2 languages; anchors and local assets; reciprocal hreflang, unique SEO metadata, robots/sitemap, 62 WebP size checks, shopping disclosure/link separation, one home catalog per language, 60 close-looking notes, toolkit migration, and six interactive exhibits.');
