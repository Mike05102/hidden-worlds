// Crawl the public, unrendered HTML from the homepages. A sitemap is not a
// substitute for discoverable internal links; this guard keeps both paths open.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root='dist',origin='https://hidden-worlds-91b.pages.dev';
const preview=fs.readFileSync(path.join(root,'robots.txt'),'utf8').includes('Disallow: /');
const xml=fs.readFileSync(preview?'sitemaps/sitemap.xml':path.join(root,'sitemap.xml'),'utf8');
const routes=new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname));
assert.ok(routes.size>=1106,'expected existing bilingual route inventory');
const links=new Map(),incoming=new Map([...routes].map(r=>[r,new Set()]));
for(const route of routes){
 const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
 const found=new Set();
 for(const [,h] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)){
  const u=new URL(h.replaceAll('&amp;','&'),origin+route);
  if(u.origin===origin&&routes.has(u.pathname))found.add(u.pathname);
 }
 links.set(route,found);for(const target of found)if(target!==route)incoming.get(target).add(route);
}
function walk(home,allow=()=>true){
 const depth=new Map([[home,0]]),queue=[home];
 for(let i=0;i<queue.length;i++){
  const x=queue[i];for(const y of links.get(x)||[]){if(allow(y)&&!depth.has(y)){depth.set(y,depth.get(x)+1);queue.push(y)}}
 }
 return depth;
}
const all=walk('/');
assert.equal(all.size,routes.size,'Every sitemap URL must be reachable through HTML links without JavaScript');
assert.ok(Math.max(...all.values())<=3,'A public route is more than three links from the homepage');
for(const [home,isEnglish] of [['/',false],['/en/',true]]){
 const matches=p=>p.startsWith('/en/')===isEnglish;
 const local=walk(home,matches);
 const expected=[...routes].filter(matches);
 assert.ok(expected.every(r=>local.has(r)),home+' has orphaned routes');
 assert.ok(Math.max(...local.values())<=3,home+' has an unnecessarily deep path');
 console.log(home+': '+local.size+' same-language HTML routes reachable in at most '+Math.max(...local.values())+' links.');
}
for(const [route,from] of incoming)assert.ok(from.size>=1,route+' has no incoming internal link');
const counts=Object.fromEntries([0,1,2,3].map(n=>[n,[...all.values()].filter(d=>d===n).length]));
console.log('PASS: '+routes.size+' routes, zero orphan pages, link hops '+JSON.stringify(counts)+', incoming links validated.');
