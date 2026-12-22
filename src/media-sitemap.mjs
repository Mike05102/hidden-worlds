// Google image/video sitemap extensions. These entries are actual user-visible
// media on listed canonical HTML pages, not decorative navigation covers.
export const xmlEscape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const skip=new Set(['related','card','bridge-link','bridge-connections','extension-related','world-portal']);
const voids=new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
// Parse complete attribute names; \bsrc alone also matches data-base-src,
// and \bhidden alone also matches aria-hidden. They mean different things.
export function htmlAttrs(tag){
 const inner=tag.replace(/^<\/?[^\s/>]+/,'').replace(/\/?\s*>$/,'');
 const attrs=new Map();
 for(const m of inner.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)){
  attrs.set(m[1].toLowerCase(),m[2]??m[3]??m[4]??'');
 }
 return attrs;
}
export function assetImage(src){
 // One or more safe path segments, e.g. coin-atlas/owl-a.webp, moon-2026/15.webp.
 return String(src??'').match(/^\/assets\/((?:[a-z0-9][a-z0-9-]*\/)*[a-z0-9][a-z0-9-]*\.(?:webp|jpg|png|jpeg))$/i)?.[1]||null;
}
export function mainMedia(html){
 const body=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||'';
 const result=[],stack=[];
 for(const [tag] of body.matchAll(/<\/?[a-z][a-z0-9:-]*(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/gi)){
  const name=tag.match(/<\/?([a-z][a-z0-9:-]*)/i)?.[1].toLowerCase();if(!name)continue;
  if(tag.startsWith('</')){for(let i=stack.length-1;i>=0;i--)if(stack[i].name===name){stack.length=i;break;}continue;}
  const a=htmlAttrs(tag),classes=(a.get('class')||'').split(/\s+/);
  // A visible image may be redundant in the accessibility tree (aria-hidden)
  // and still be useful as a photograph. Only actual hidden UI is excluded.
  const blocked=stack.some(x=>x.blocked)||classes.some(c=>skip.has(c))||a.has('hidden')||name==='template'||name==='script'||name==='style'||name==='noscript';
  if(!blocked&&name==='img'){
   const file=assetImage(a.get('src')),alt=a.get('alt');
   if(file&&alt?.trim())result.push({file,alt,kind:'image'});
  }
  if(!blocked&&name==='video'){
   const file=assetImage(a.get('poster'));if(file)result.push({file,alt:a.get('aria-label')||'',kind:'poster'});
  }
  if(!voids.has(name)&&!tag.endsWith('/>'))stack.push({name,blocked});
 }
 return result;
}
export function mainImages(html){return [...new Set(mainMedia(html).map(x=>x.file))];}
export function mediaSitemap({pages,origin,watch}){
 const lines=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">'];
 const e=xmlEscape;
 for(const [route,html] of pages){
  // Article/exhibit and watch pages have page-specific media. Don't list
  // an entire index/catalog of navigational photos against the home page.
  const isHome=route==='/'||route==='/en/';
  if(!isHome&&!/^\/(?:en\/)?(?:hobbies|guides|stories|watch)\/.+\/$/.test(route)&&!/^\/(?:en\/)?(?:start\/(?:at-home|low-cost|with-others)|collections\/body)\/$/.test(route))continue;
  const images=isHome?[...new Set([...html.matchAll(/src="\/assets\/(future-[a-z]+\.webp)"/g)].map(x=>x[1]))]:mainImages(html);const v=watch[route];
  if(!images.length&&!v)continue;
  lines.push('<url><loc>'+e(origin+route)+'</loc>');
  for(const f of images)lines.push('<image:image><image:loc>'+e(origin+'/assets/'+f)+'</image:loc></image:image>');
  if(v)lines.push('<video:video><video:thumbnail_loc>'+e(v.thumbnailUrl)+'</video:thumbnail_loc><video:title>'+e(v.name)+'</video:title><video:description>'+e(v.description)+'</video:description><video:content_loc>'+e(v.contentUrl)+'</video:content_loc><video:duration>'+Math.round(Number(v.duration.slice(2,-1)))+'</video:duration><video:publication_date>'+e(v.uploadDate)+'</video:publication_date><video:family_friendly>yes</video:family_friendly></video:video>');
  lines.push('</url>');
 }
 return lines.concat('</urlset>').join('\n')+'\n';
}
