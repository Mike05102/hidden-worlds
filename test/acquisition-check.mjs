import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {catalog} from '../src/collections.mjs';
const root=path.resolve('dist'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const preview=read('robots.txt').includes('Disallow: /');
const exact=`<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "1349d79fdddd4520a4c4d174d2b922ae"}'></script>`;
let count=0;
function walk(dir){
 for(const e of fs.readdirSync(dir,{withFileTypes:true})){
  const p=path.join(dir,e.name);
  if(e.isDirectory()){walk(p);continue}
  if(!e.name.endsWith('.html'))continue;
  const html=fs.readFileSync(p,'utf8');
  // Only shell-generated HTML is instrumented, never verification files.
  if(!html.includes('class="top-in"'))continue;
  count++;
  const n=(html.match(/static\.cloudflareinsights\.com\/beacon\.min\.js/g)||[]).length;
  assert.equal(n,preview?0:1,p+' analytics count');
  if(!preview)assert.ok(html.includes(exact+'</body>'),p+' exact dashboard snippet missing');
 }
}
walk(root);
assert.ok(count>Object.keys(catalog).length*2);
assert.doesNotMatch(read('_headers'),/Content-Security-Policy/i);
for(const [lang,prefix] of [['ja',''],['en','en/']]){
 const html=read(prefix+'index.html'),h1=[...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)];
 assert.equal((html.match(/<link rel="preload" as="image" href="\/assets\/world-people-rock-v2-poster\.webp" fetchpriority="high">/g)||[]).length,1);
 assert.match(html,/<video data-mix-video playsinline preload="none" controls poster="\/assets\/world-people-rock-v2-poster\.webp"/);
 assert.equal(h1.length,1);assert.ok(h1[0][1].includes(String(Object.keys(catalog).length)));
 assert.match(h1[0][1],lang==='ja'?/趣味/:/hobbies/);
 const nav=html.match(/<nav class="film-library-banner home-entry"[^>]*>(.*?)<\/nav>/s)[1];
 const links=[...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(links,['/'+prefix+'start/','/'+prefix+'watch/','/'+prefix+'hobbies/marbling/#marble-atelier','/'+prefix+'learn/']);
 for(const link of links)assert.ok(fs.existsSync(path.join(root,link.split('#')[0],'index.html')));
 const about=read(prefix+'about/index.html');
 assert.equal(about.includes('Cloudflare Web Analytics'),!preview);
 assert.doesNotMatch(about,/アクセス解析や会員登録を使いません|does not use analytics scripts/);
}
console.log('PASS: '+count+' shell pages; '+(preview?'no analytics in preview':'exact single production analytics snippet')+'; both languages have descriptive H1, four distinct starter links, and accurate privacy notes.');
