import assert from 'node:assert/strict';
import fs from 'node:fs';
import {worldBackgrounds} from '../src/world-backgrounds.mjs';
import {webpSize} from '../src/media-seo.mjs';
const routes=[...fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>new URL(x[1]).pathname);
const read=route=>fs.readFileSync('dist'+route+'index.html','utf8');
for(const route of routes){
 const h=read(route),id=h.match(/data-world-wallpaper="([^"]+)"/)?.[1];
 assert.ok(id?.startsWith('jp-'),route+' must use the redesigned character artwork');
 assert.ok(h.includes('<source media="(max-width:780px) and (orientation:portrait)" srcset="/assets/pop-backdrop-'+id+'-mobile.webp">'));
}
const bytes=f=>fs.readFileSync('dist/assets/'+f);
for(const [slug,id] of Object.entries(worldBackgrounds)){
 for(const lang of ['','en/'])assert.ok(read('/'+lang+'hobbies/'+slug+'/').includes('data-world-wallpaper="'+id+'"'));
 const mobile=bytes('pop-backdrop-'+id+'-mobile.webp'),desktop=bytes('pop-backdrop-'+id+'-2200.webp'),[mw,mh]=webpSize(mobile);
 assert.ok(mh>1000&&mw<mh,id+' must have genuine portrait dimensions');
 assert.ok(mobile.length<desktop.length*.6,id+' mobile reduction must be at least 40%');
}
for(const prefix of ['/','/en/']){
 const nav=read(prefix).match(/<nav class="section search-entry-paths"[\s\S]*?<\/nav>/)[0];
 for(const p of ['start/at-home/','start/low-cost/','collections/body/#first-active','start/with-others/','start/#hobby-finder','learn/#hobby-checklist'])assert.ok(nav.includes('href="'+prefix+p+'"'),p);
}
console.log('PASS: '+routes.length+' responsive wallpapers; '+Object.keys(worldBackgrounds).length+' distinct dedicated themes and six crawlable home search-entry links per language.');
