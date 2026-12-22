// Original 3D-style backgrounds, separate from the documentary photography.
// Add a distinct, topic-appropriate asset after visual and license QA, not a shared generic fallback for finished themes.
export const worldBackgrounds = Object.freeze({
  'surfing': 'jp-ocean',
  'skateboarding': 'jp-city',
  'bismuth-crystals': 'jp-crystal',
  'moss-terrarium': 'jp-moss',
  'calligraphy-brush': 'jp-calligraphy',
  'rc-crawling': 'jp-rc',
  'parkour': 'jp-parkour',
  'street-dance': 'jp-dance',
  'bouldering': 'jp-boulder',
  'lunar-observing': 'jp-lunar',
  'urban-night-photography': 'jp-night',
  'bonsai': 'jp-bonsai',
  'speedcubing': 'jp-cube',
});
export function withWorldBackground(route,body) {
  const m=/^hobbies\/([^/]+)\/$/.exec(route);
  if(!m || !worldBackgrounds[m[1]]) return body;
  const id=worldBackgrounds[m[1]], marker='data-atlas-opening="'+m[1]+'"';
  if(!body.includes(marker)) throw Error('Missing opening for background: '+m[1]);
  return body.replace(marker,marker+' data-world-backdrop="'+id+'"');
}

// A viewport-fixed wallpaper is present on every public route; the three common artworks
// form the common visual identity while distinct topic-specific backgrounds are produced.
// Existing documentary content and image metadata remain separate.
export function fixedWorldBackground(route, group) {
  const m=/^hobbies\/([^/]+)\//.exec(route);
  const dedicated=m&&worldBackgrounds[m[1]];
  const fallback=group==='optical'||group==='paper'||group==='textile'?'jp-crystal':
    group==='motion'||group==='body'||group==='culture'||group==='mind'?'jp-city':'jp-ocean';
  const id=dedicated||fallback;
  return '<picture class="fixed-world-backdrop" aria-hidden="true" data-world-wallpaper="'+id+'"'+
    (!route?' data-pop-background="jp-ocean,jp-city,jp-crystal,jp-moss,jp-calligraphy,jp-rc,jp-parkour,jp-dance,jp-boulder,jp-lunar,jp-night,jp-bonsai,jp-cube"':'')+
    '><source media="(max-width:780px) and (orientation:portrait)" srcset="/assets/pop-backdrop-'+id+'-mobile.webp"><img src="/assets/pop-backdrop-'+id+'-1600.webp" srcset="/assets/pop-backdrop-'+id+'-960.webp 960w, /assets/pop-backdrop-'+id+'-1600.webp 1600w, /assets/pop-backdrop-'+id+'-2200.webp 2200w" sizes="(max-width:780px) 960px, 100vw" width="1600" height="900" alt="" '+(!route?'fetchpriority="high"':'fetchpriority="low"')+' decoding="async"></picture>';
}
