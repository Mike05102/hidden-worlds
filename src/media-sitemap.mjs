// Google image/video sitemap extensions. These entries are actual user-visible
// media on the listed canonical HTML pages, not cover thumbnails from navigation.
export const xmlEscape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const skip=/\b(?:related|card|bridge-link|bridge-connections|extension-related|world-portal)\b/;
const voids=new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
export function mainImages(html){
 const body=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||'';
 const result=new Set(),stack=[];
 for(const [tag] of body.matchAll(/<\/?[a-z][a-z0-9:-]*(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/gi)){
  const name=tag.match(/<\/?([a-z][a-z0-9:-]*)/i)?.[1].toLowerCase();if(!name)continue;
  if(tag.startsWith('</')){for(let i=stack.length-1;i>=0;i--)if(stack[i].name===name){stack.length=i;break;}continue;}
  const cls=tag.match(/\bclass="([^"]*)"/)?.[1]||'',blocked=stack.some(x=>x.blocked)||skip.test(cls)||/\bhidden(?:\s|=|\/?>)/.test(tag)||name==='template';
  if(!blocked&&name==='img'){
   const f=tag.match(/\bsrc="\/assets\/([a-z0-9-]+\.(?:webp|jpg|png|jpeg))"/i)?.[1];
   const alt=tag.match(/\balt="([^"]+)"/)?.[1];if(f&&alt)result.add(f);
  }
  if(!blocked&&name==='video'){
   const f=tag.match(/\bposter="\/assets\/([a-z0-9-]+\.(?:webp|jpg|png|jpeg))"/i)?.[1];if(f)result.add(f);
  }
  if(!voids.has(name)&&!tag.endsWith('/>'))stack.push({name,blocked});
 }
 return [...result];
}
export function mediaSitemap({pages,origin,watch}){
 const lines=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">'];
 const e=xmlEscape;
 for(const [route,html] of pages){
  // Article/exhibit and watch pages have real page-specific media. Don't list
  // an entire index/catalog of navigational photos against the home page.
  const isHome=route==='/'||route==='/en/';
  if(!isHome&&!/^\/(?:en\/)?(?:hobbies|guides|stories|watch)\/.+\/$/.test(route))continue;
  const images=isHome?[...new Set([...html.matchAll(/src="\/assets\/(future-[a-z]+\.webp)"/g)].map(x=>x[1]))]:mainImages(html);const v=watch[route];
  if(!images.length&&!v)continue;
  lines.push('<url><loc>'+e(origin+route)+'</loc>');
  for(const f of images)lines.push('<image:image><image:loc>'+e(origin+'/assets/'+f)+'</image:loc></image:image>');
  if(v)lines.push('<video:video><video:thumbnail_loc>'+e(v.thumbnailUrl)+'</video:thumbnail_loc><video:title>'+e(v.name)+'</video:title><video:description>'+e(v.description)+'</video:description><video:content_loc>'+e(v.contentUrl)+'</video:content_loc><video:duration>'+Math.round(Number(v.duration.slice(2,-1)))+'</video:duration><video:publication_date>'+e(v.uploadDate)+'</video:publication_date><video:family_friendly>yes</video:family_friendly></video:video>');
  lines.push('</url>');
 }
 return lines.concat('</urlset>').join('\n')+'\n';
}
