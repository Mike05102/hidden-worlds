import fs from 'node:fs';
import assert from 'node:assert/strict';
const primary='https://hidden-worlds-91b.pages.dev';
const mirror='https://raw.githubusercontent.com/Mike05102/hidden-worlds/main/sitemaps/sitemap.xml';
const robots=fs.readFileSync('dist/robots.txt','utf8');
const deployed=fs.readFileSync('dist/sitemap.xml');
const committed=fs.readFileSync('sitemaps/sitemap.xml');
if(robots.includes('Disallow: /')){
 assert.ok(!robots.includes('Sitemap:'),'Preview must not advertise sitemap sources');
 assert.equal([...deployed.toString('utf8').matchAll(/<loc>/g)].length,0);
 console.log('PASS: preview lists no production sitemap.');
}else{
 assert.ok(robots.includes('Allow: /'));
 assert.deepEqual(robots.split('\n').filter(line=>line.startsWith('Sitemap: ')),[
  'Sitemap: '+primary+'/sitemap.xml',
  'Sitemap: '+primary+'/sitemap.txt',
  'Sitemap: '+primary+'/sitemap-media.xml',
  'Sitemap: '+mirror
 ],'All sources must stay available in public robots.txt.');
 assert.ok(committed.equals(deployed),'Mirror must be byte-identical to deployed sitemap.');
 const urls=[...committed.toString('utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 assert.ok(urls.length>0&&urls.length<=50000);
 assert.equal(new Set(urls).size,urls.length);
 assert.ok(urls.every(value=>{
  const u=new URL(value);
  return u.origin===primary&&!u.username&&!u.password&&!u.search&&!u.hash&&/^\/(?:[a-z0-9-]+\/)*$/.test(u.pathname);
 }),'Only public canonical route paths; no tokens, credentials, private identity or query parameters.');
 const txt=fs.readFileSync('dist/sitemap.txt','utf8').trimEnd().split('\n');
 assert.deepEqual(txt,urls,'Primary TXT and XML must list the same routes in the same order.');
 assert.ok([...fs.readFileSync('dist/sitemap-media.xml','utf8').matchAll(/<url><loc>([^<]+)<\/loc>/g)].every(m=>urls.includes(m[1])));
 console.log('PASS: byte-identical repository sitemap mirror, original XML/TXT lists, media routes and robots discovery ('+urls.length+' URLs).');
}

const ownership=fs.readFileSync('src/indexnow-public-key.txt','utf8').trim();
assert.match(ownership,/^[a-f0-9]{32}$/);
if(robots.includes('Disallow: /'))assert.ok(!fs.existsSync('dist/'+ownership+'.txt'));
else{
 assert.equal(fs.readFileSync('dist/'+ownership+'.txt','utf8'),ownership+'\n');
 assert.ok(!deployed.toString('utf8').includes(ownership));
 assert.ok(!robots.includes(ownership));
 assert.ok(fs.readFileSync('dist/_headers','utf8').includes('/'+ownership+'.txt\n  Content-Type: text/plain; charset=UTF-8\n  X-Robots-Tag: noindex'))
}
console.log('PASS: public IndexNow ownership file, no new indexable page; preview excludes ownership proof.');
