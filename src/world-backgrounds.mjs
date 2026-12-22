// Original 3D-style backgrounds, separate from the documentary photography.
// Add a distinct, topic-appropriate asset after visual and license QA, not a shared generic fallback for finished themes.
export const worldBackgrounds = Object.freeze({
  'surfing': 'jp-v2-ocean',
  'skateboarding': 'jp-v2-city',
  'bismuth-crystals': 'jp-v2-crystal',
  'moss-terrarium': 'jp-v2-moss',
  'calligraphy-brush': 'jp-v2-calligraphy',
  'rc-crawling': 'jp-v2-rc',
  'parkour': 'jp-v2-parkour',
  'street-dance': 'jp-v2-dance',
  'bouldering': 'jp-v2-boulder',
  'lunar-observing': 'jp-v2-lunar',
  'urban-night-photography': 'jp-v2-night',
  'bonsai': 'jp-v2-bonsai',
  'speedcubing': 'jp-v2-cube',
  'calisthenics': 'jp-v2-calisthenics',
  'mountain-biking': 'jp-v2-mtb',
  'chess': 'jp-v2-chess',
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
  const fallback=group==='optical'||group==='paper'||group==='textile'?'jp-v2-crystal':
    group==='motion'||group==='body'||group==='culture'||group==='mind'?'jp-v2-city':'jp-v2-ocean';
  const id=dedicated||fallback;
  return '<picture class="fixed-world-backdrop" aria-hidden="true" data-world-wallpaper="'+id+'"'+
    (!route?' data-pop-background="jp-v2-ocean,jp-v2-calisthenics,jp-v2-calligraphy,jp-v2-city,jp-v2-moss,jp-v2-mtb,jp-v2-crystal,jp-v2-parkour,jp-v2-dance,jp-v2-rc,jp-v2-boulder,jp-v2-lunar,jp-v2-night,jp-v2-chess,jp-v2-bonsai,jp-v2-cube"':'')+
    '><source media="(max-width:780px) and (orientation:portrait)" srcset="/assets/pop-backdrop-'+id+'-mobile.webp"><img src="/assets/pop-backdrop-'+id+'-1600.webp" srcset="/assets/pop-backdrop-'+id+'-960.webp 960w, /assets/pop-backdrop-'+id+'-1600.webp 1600w, /assets/pop-backdrop-'+id+'-2200.webp 2200w" sizes="(max-width:780px) 960px, 100vw" width="1600" height="900" alt="" '+(!route?'fetchpriority="high"':'fetchpriority="low"')+' decoding="async"></picture>';
}
