import assert from 'node:assert/strict';
import fs from 'node:fs';
import {worldBackgrounds,sharedWorldBackground} from '../src/world-backgrounds.mjs';
import {webpSize} from '../src/media-seo.mjs';
const routes=[...fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>new URL(x[1]).pathname);
const read=route=>fs.readFileSync('dist'+route+'index.html','utf8');
for(const route of routes){
 const h=read(route),id=h.match(/data-world-wallpaper="([^"]+)"/)?.[1];
 assert.equal(id,sharedWorldBackground,route+' must use the single ensemble wallpaper');
 assert.ok(!h.includes('data-pop-background='),route+' must not rotate backgrounds');
 assert.ok(h.includes('<source media="(max-width:780px) and (orientation:portrait)" srcset="/assets/pop-backdrop-'+id+'-mobile.webp">'));
}
const bytes=f=>fs.readFileSync('dist/assets/'+f);
for(const id of new Set([sharedWorldBackground,...Object.values(worldBackgrounds)])){
 const mobile=bytes('pop-backdrop-'+id+'-mobile.webp'),desktop=bytes('pop-backdrop-'+id+'-2200.webp'),[mw,mh]=webpSize(mobile);
 assert.ok(mh>1000&&mw<mh,id+' must have genuine portrait dimensions');
 assert.ok(mobile.length<desktop.length*.6,id+' mobile reduction must be at least 40%');
}
for(const prefix of ['/','/en/']){
 const nav=read(prefix).match(/<nav class="section search-entry-paths"[\s\S]*?<\/nav>/)[0];
 for(const p of ['start/at-home/','start/low-cost/','collections/body/#first-active','start/with-others/','start/#hobby-finder','learn/#hobby-checklist'])assert.ok(nav.includes('href="'+prefix+p+'"'),p);
}
console.log('PASS: '+routes.length+' responsive shared ensemble wallpapers; '+Object.keys(worldBackgrounds).length+' prior theme arts retained and six crawlable home search-entry links per language.');
