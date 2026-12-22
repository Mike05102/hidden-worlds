// Approved original 3D-style backgrounds, separate from the documentary photography.
// Add a distinct, topic-appropriate asset after visual and license QA, not a shared generic fallback.
export const worldBackgrounds = Object.freeze({
  'surfing': 'ocean',
  'skateboarding': 'city',
  'bismuth-crystals': 'crystal',
});
export function withWorldBackground(route,body) {
  const m=/^hobbies\/([^/]+)\/$/.exec(route);
  if(!m || !worldBackgrounds[m[1]]) return body;
  const id=worldBackgrounds[m[1]], marker='data-atlas-opening="'+m[1]+'"';
  if(!body.includes(marker)) throw Error('Missing opening for background: '+m[1]);
  return body.replace(marker,marker+' data-world-backdrop="'+id+'" style="--world-backdrop:url(/assets/pop-backdrop-'+id+'-1600.webp);--world-backdrop-small:url(/assets/pop-backdrop-'+id+'-960.webp)"');
}
