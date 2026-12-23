// Use the actual local asset header, not assumed image dimensions. No runtime
// requests or new renditions. All current public editorial assets are WebP.
import {readFileSync} from 'node:fs';
const responsiveHero=JSON.parse(readFileSync(new URL('./responsive-hero.json',import.meta.url),'utf8'));
import {assetImage,htmlAttrs,mainMedia,xmlEscape} from './media-sitemap.mjs';

export function webpSize(b){
 if(!b||b.length<30||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP')return null;
 for(let i=12;i+8<=b.length;){
  const type=b.toString('ascii',i,i+4),size=b.readUInt32LE(i+4),p=i+8;
  if(type==='VP8X'&&p+10<=b.length)return [1+b.readUIntLE(p+4,3),1+b.readUIntLE(p+7,3)];
  if(type==='VP8L'&&p+5<=b.length&&b[p]===0x2f){const bits=b.readUInt32LE(p+1);return [1+(bits&0x3fff),1+((bits>>>14)&0x3fff)];}
  if(type==='VP8 '&&p+10<=b.length&&b[p+3]===0x9d&&b[p+4]===1&&b[p+5]===0x2a)return [b.readUInt16LE(p+6)&0x3fff,b.readUInt16LE(p+8)&0x3fff];
  i=p+size+(size%2);if(i>b.length)break;
 }
 return null;
}
const e=xmlEscape;
const attrRx=k=>new RegExp('\\s'+k+'\\s*=\\s*(?:"[^"]*"|\'[^\']*\'|[^\\s>]+)','i');
const setAttr=(tag,k,v)=>attrRx(k).test(tag)?tag.replace(attrRx(k),' '+k+'="'+v+'"'):tag.replace(/\s*\/?>$/,' '+k+'="'+v+'">');
const decodeEntities=s=>String(s).replace(/&(?:amp|quot|lt|gt|apos|#39|#x27);/g,m=>({'&amp;':'&','&quot;':'"','&lt;':'<','&gt;':'>','&apos;':"'",'&#39;':"'",'&#x27;':"'"}[m]));
const meta=(p,v)=>'<meta property="'+p+'" content="'+e(v)+'">';
export function enhancePageMedia({route,body,schema,origin,dimensions}){
 const intentHero=/^start\/(?:at-home|low-cost|with-others)\/$/.test(route);
 if(!/^(?:hobbies|guides|watch)\/.+\/$/.test(route)&&!intentHero)return {body,schema,meta:'',imageFile:null};
 const primary=mainMedia('<main>'+body+'</main>')[0];
 if(!primary)return {body,schema,meta:'',imageFile:null};
 let first=true;
 // Image dimensions are intrinsic, so the browser can reserve the actual aspect
 // ratio while lazy photos load. Keep explicit correctly proportioned display
 // sizes and existing visual CSS; add attributes where omitted.
 body=body.replace(/<img\b(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/gi,tag=>{
  const a=htmlAttrs(tag),file=assetImage(a.get('src')),d=file&&dimensions(file);
  if(!d)return tag;
  const [w,h]=d,ow=Number(a.get('width')),oh=Number(a.get('height'));
  if(!ow&&!oh){
   tag=setAttr(setAttr(tag,'width',w),'height',h);
  }else if(ow&&!oh){
   tag=setAttr(tag,'height',Math.max(1,Math.round(ow*h/w)));
  }else if(oh&&!ow){
   tag=setAttr(tag,'width',Math.max(1,Math.round(oh*w/h)));
  }else if(Math.abs(ow/oh-w/h)>0.02){
   // Preserve the intended layout width and correct just its aspect ratio.
   tag=setAttr(tag,'height',Math.max(1,Math.round(ow*h/w)));
  }
  if(a.has('srcset')){
   const srcset=a.get('srcset'),updated=srcset.split(',').map(x=>x.trim().replace(/^(\/assets\/\S+)\s+\d+w$/,(all,asset)=>{
    const f=assetImage(asset),s=f&&dimensions(f);return s?asset+' '+s[0]+'w':all;
   })).join(', ');
   if(updated!==srcset)tag=setAttr(tag,'srcset',updated);
  }
  if(first&&file===primary.file&&primary.kind==='image'){
   first=false;
   tag=setAttr(setAttr(tag,'loading','eager'),'fetchpriority','high');
   // Responsive renditions derive from the exact source photograph. Retain
   // src, alt, dimensions, metadata and the full-resolution lightbox link.
   if((/^hobbies\//.test(route)||intentHero)&&!a.has('srcset')&&responsiveHero[file]){
    const choices=responsiveHero[file].filter(([f,n])=>dimensions(f)?.[0]===n);
    if(choices.length){
     const srcset=[...choices,[file,w]].sort((a,b)=>a[1]-b[1]).map(([f,n])=>'/assets/'+f+' '+n+'w').join(', ');
     tag=setAttr(tag,'srcset',srcset);
     if(!a.has('sizes'))tag=setAttr(tag,'sizes','(max-width: 750px) 100vw, 70vw');
    }
   }
  }else if(/^hobbies\//.test(route)&&a.get('loading')!=='lazy'&&!a.has('data-room-before')&&!a.has('data-room-after')){
   // The first photograph alone is eager; below-fold diagrams and preview
   // media still use their exact full-size source when actually needed.
   tag=setAttr(tag,'loading','lazy');
  }
  return tag;
 });
 if(/^hobbies\//.test(route)){
  // Keep crawlable video source/poster and native controls. Delay only the
  // off-screen metadata probe; dedicated watch pages keep eager metadata.
  body=body.replace(/<video\b(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/gi,tag=>{
   const a=htmlAttrs(tag);
   return a.get('preload')==='metadata'&&!a.has('autoplay')?setAttr(setAttr(tag,'preload','none'),'data-video-near','1'):tag;
  });
 }
 const full=origin+'/assets/'+primary.file,d=dimensions(primary.file);
 // Existing detailed gallery arrays remain intact. Reorder them so the first
 // image actually represents the article’s opening photograph. A former
 // card-thumbnail-only Article.image is replaced by that actual hero.
 const entries=schema?.['@graph']||[schema];
 for(const article of entries.filter(x=>x?.['@type']==='Article')){
  const old=article.image;
  article.image=Array.isArray(old)?[full,...new Set(old.filter(x=>x!==full))]:full;
 }
 let tags=primary.alt?meta('og:image:alt',decodeEntities(primary.alt)):'';
 if(d)tags+=meta('og:image:width',d[0])+meta('og:image:height',d[1]);
 // Same asset/thumbnail across HTML, VideoObject, video sitemap and OGP.
 if(/^watch\/.+/.test(route)&&schema?.['@type']==='VideoObject'){
  const player=body.match(/<video\b(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/i)?.[0];
  const a=player&&htmlAttrs(player);
  if(a&&d&&a.get('poster')==='/assets/'+primary.file){
   // Watch film/posters in this library are same-aspect; declared dimensions
   // reserve the visible poster/video region, without changing the controls.
   if(!a.has('width')&&!a.has('height'))body=body.replace(player,setAttr(setAttr(player,'width',d[0]),'height',d[1]));
  }
  tags+=meta('og:video',schema.contentUrl)+meta('og:video:type','video/mp4')+meta('og:video:image',schema.thumbnailUrl);
 }
 return {body,schema,meta:tags,imageFile:primary.file};
}
