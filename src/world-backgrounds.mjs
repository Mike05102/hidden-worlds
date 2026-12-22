// Approved original 3D-style backgrounds, separate from the documentary photography.
// Add a distinct, topic-appropriate asset after visual and license QA, not a shared generic fallback for finished themes.
export const worldBackgrounds = Object.freeze({
  'surfing': 'ocean',
  'skateboarding': 'city',
  'bismuth-crystals': 'crystal',
  'moss-terrarium': 'moss',
  'calligraphy-brush': 'calligraphy',
  'rc-crawling': 'rc',
  'parkour': 'parkour',
  'street-dance': 'dance',
  'bouldering': 'boulder',
  'lunar-observing': 'lunar',
  'urban-night-photography': 'night',
  'bonsai': 'bonsai',
  'speedcubing': 'cube',
});
export function withWorldBackground(route,body) {
  const m=/^hobbies\/([^/]+)\/$/.exec(route);
  if(!m || !worldBackgrounds[m[1]]) return body;
  const id=worldBackgrounds[m[1]], marker='data-atlas-opening="'+m[1]+'"';
  if(!body.includes(marker)) throw Error('Missing opening for background: '+m[1]);
  return body.replace(marker,marker+' data-world-backdrop="'+id+'"');
}

// A viewport-fixed wallpaper is present on every public route; the three approved artworks
// form the common visual identity while distinct topic-specific backgrounds are produced.
// Existing documentary content and image metadata remain separate.
export function fixedWorldBackground(route, group) {
  const m=/^hobbies\/([^/]+)\//.exec(route);
  const dedicated=m&&worldBackgrounds[m[1]];
  const fallback=group==='optical'||group==='paper'||group==='textile'?'crystal':
    group==='motion'||group==='body'||group==='culture'||group==='mind'?'city':'ocean';
  const id=dedicated||fallback;
  return '<picture class="fixed-world-backdrop" aria-hidden="true" data-world-wallpaper="'+id+'"'+
    (!route?' data-pop-background="ocean,city,crystal,moss,calligraphy,rc,parkour,dance,boulder,lunar,night,bonsai,cube"':'')+
    '><source media="(max-width:780px) and (orientation:portrait)" srcset="/assets/pop-backdrop-'+id+'-mobile.webp"><img src="/assets/pop-backdrop-'+id+'-1600.webp" srcset="/assets/pop-backdrop-'+id+'-960.webp 960w, /assets/pop-backdrop-'+id+'-1600.webp 1600w, /assets/pop-backdrop-'+id+'-2200.webp 2200w" sizes="(max-width:780px) 960px, 100vw" width="1600" height="900" alt="" '+(!route?'fetchpriority="high"':'fetchpriority="low"')+' decoding="async"></picture>';
}
