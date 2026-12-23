import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {htmlAttrs} from '../src/media-sitemap.mjs';
const origin='https://hidden-worlds-91b.pages.dev';
const xml=fs.readFileSync('sitemaps/sitemap.xml','utf8');
const routes=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
const titleMap=new Map(),descMap=new Map();
const icon=fs.readFileSync('dist/favicon.ico');
assert.equal(icon.readUInt16LE(2),1,'valid ICO type');
assert.equal(icon.readUInt16LE(4),1,'one icon image');
assert.equal(icon[6],64,'favicon width');
assert.equal(icon[7],64,'favicon height');

const clean=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
for(const route of routes){
 const html=fs.readFileSync(path.join('dist',route,'index.html'),'utf8');
 assert.ok(html.includes('href="/favicon.ico"'),route+' declares the valid raster favicon');
 const titles=[...html.matchAll(/<title>(.*?)<\/title>/gs)];
 const headings=[...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)];
 const descriptions=[...html.matchAll(/<meta\b[^>]*>/gi)].map(m=>htmlAttrs(m[0])).filter(a=>a.get('name')==='description');
 assert.equal(titles.length,1,route+' title count');assert.equal(headings.length,1,route+' h1 count');assert.equal(descriptions.length,1,route+' description count');
 const title=clean(titles[0][1]),h1=clean(headings[0][1]),desc=clean(descriptions[0].get('content')||'');
 assert.ok(title&&h1&&desc,route+' has an empty title, H1, or description');
 assert.ok(!titleMap.has(title),route+' duplicate title: '+titleMap.get(title));
 assert.ok(!descMap.has(desc),route+' duplicate description: '+descMap.get(desc));
 titleMap.set(title,route);descMap.set(desc,route);
}
console.log('PASS: '+routes.length+' individually described, titled and headed bilingual search pages.');
