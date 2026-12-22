// One editorial placement for each photograph on an exhibit.
// A photo can be enlarged or used in an actual comparison; repeated unrelated
// galleries should never show the same file as another static section.
export function imageRefs(...parts){
 const out=new Set();
 for(const part of parts.flat())for(const [,f] of String(part||'').matchAll(/(?:src|poster)="\/assets\/([^"?#]+\.(?:webp|jpg|png|jpeg))"/gi))out.add(f);
 return out;
}
export function uniquePlates(plates,reserve){
 const seen=new Set(reserve);return plates.filter(p=>{const f=p.asset+'.webp';if(seen.has(f))return false;seen.add(f);return true;});
}
export function reserve(set,...names){return new Set([...set,...names]);}
// These photographs are better contextual views of the same activity. Moving
// them to the lab leaves the existing type-specific photos in their own place.
export const labContextAlternates={
 'kettlebell-sport':['hw124-kettlebell-sport-1.webp','hw124-kettlebell-sport-3.webp'],
 'grip-sport':['hw124-grip-sport-1.webp','hw124-grip-sport-2.webp'],
 'hand-balancing':['hw124-hand-balancing-2.webp','hw124-hand-balancing-5.webp'],
 'soroban':['soro-wood.webp','soro-close.webp']
};
export function distinctLab(slug,html,images,lang){
 const pair=labContextAlternates[slug];if(pair){
  const im=images.find(x=>x.file===pair[1]);if(im){
   // Only replace the independent contextual photograph, not any dynamic control.
   html=html.replace(/<figure class="context-lab-photo">[\s\S]*?<\/figure>/,block=>block.includes(pair[0])?block.replace(pair[0],pair[1]).replace(/alt="[^"]*"/,'alt="'+String(im.alt[lang==='ja'?0:1]).replace(/[&"]/g,c=>c==='&'?'&amp;':'&quot;')+'"'):block);
   if(slug==='hand-balancing')html=html.replace(/data-photos="[^"]*"|data-photos='[^']*'/g,tag=>tag.replace(/hw124-hand-balancing-[124]\.webp/g,pair[1])).replace(/<img[^>]*src="\/assets\/hw124-hand-balancing-2\.webp"[^>]*>/g,tag=>tag.replace(pair[0],pair[1]).replace(/alt="[^"]*"/,'alt="'+im.alt[lang==='ja'?0:1]+'"'));
   // Soroban's contextual illustration lives in its own simple figure/section.
   if(slug==='soroban')html=html.replace(new RegExp('<img[^>]*src="/assets/'+pair[0].replace('.','\\.')+'"[^>]*>'),tag=>tag.replace(pair[0],pair[1]).replace(/alt="[^"]*"/,'alt="'+String(im.alt[lang==='ja'?0:1]).replace(/[&"]/g,c=>c==='&'?'&amp;':'&quot;')+'"'));
  }
 }
 // In a tabbed instrument, the selected photograph appears large, not once
 // in the selected thumbnail and once again in its panel. Other thumbnails
 // remain visible and the handler toggles them as the user changes plates.
 html=html.replace(/<button[^>]+data-hwl-pick="[^"]+"[^>]*aria-pressed="true"[^>]*>[\s\S]*?<\/button>/g,tag=>tag.replace(/<img\b/,'<img hidden'));
 return html;
}
