// Original 3D-style backgrounds, separate from the documentary photography.
// Add a distinct, topic-appropriate asset after visual and license QA, not a shared generic fallback for finished themes.
// Prior distinct theme illustrations remain available for a future approved design.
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
export const sharedWorldBackground = 'jp-ensemble';
export function withWorldBackground(route,body) {
  const m=/^hobbies\/([^/]+)\/$/.exec(route);
  if(!m || !worldBackgrounds[m[1]]) return body;
  const id=sharedWorldBackground, marker='data-atlas-opening="'+m[1]+'"';
  if(!body.includes(marker)) throw Error('Missing opening for background: '+m[1]);
  return body.replace(marker,marker+' data-world-backdrop="'+id+'"');
}

// The selected brand artwork is shared across all routes, including home.
// No automatic background switching. Editorial images are unaffected.
export function fixedWorldBackground(route, _group) {
  const id=sharedWorldBackground;
  return '<picture class="fixed-world-backdrop" aria-hidden="true" data-world-wallpaper="'+id+'"><source media="(max-width:780px) and (orientation:portrait)" srcset="/assets/pop-backdrop-'+id+'-mobile.webp"><img src="/assets/pop-backdrop-'+id+'-1600.webp" srcset="/assets/pop-backdrop-'+id+'-960.webp 960w, /assets/pop-backdrop-'+id+'-1600.webp 1600w, /assets/pop-backdrop-'+id+'-2200.webp 2200w" sizes="(max-width:780px) 960px, 100vw" width="1600" height="900" alt="" '+(!route?'fetchpriority="high"':'fetchpriority="low"')+' decoding="async"></picture>';
}
