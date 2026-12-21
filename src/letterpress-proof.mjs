const text={
ja:{title:'活字から紙へ、赤い R を追う',lead:'版と刷りを並べ、インクがどこに付き、どちらを向くかを見比べます。',left:'版｜鏡文字',right:'紙｜読める文字',stage:[
['インクを載せる','ローラーを通すと、インクは高く出た鏡文字の頂面だけに付きます。周囲の低い金属面には付きません。','赤い R と、無着色の金属面の境目を見る。'],
['紙を当てる','紙を版の頂面に押し当て、接触した部分からインクを移します。紙を強くへこませることが目的ではありません。','試し刷りで線の欠けやムラを確認。圧力だけでなく、インク量や紙も影響します。'],
['刷りを読む','紙を版から離して印刷面を手前に向けると、左右が反転し、R が正しい向きで読めます。','縦棒の位置が、版では右、紙では左に移る。']
],compare:'鏡文字と印刷面を見分ける',demo:'同じ字形を左右反転した見本',zoom:'写真を拡大',caption:'AIで再現した接写。実物の試し刷りではありません。',source:'参考：米国議会図書館の凸版印刷解説'},
en:{title:'Follow a red R from type to paper',lead:'Read the metal face and the impression side by side: where does the ink sit, and which way does it read?',left:'Type · wrong-reading',right:'Paper · right-reading',stage:[
['Ink the face','The roller deposits ink on the raised face of the mirrored letter. The recessed metal around it stays clear.','Look for the boundary between the red face and bare metal.'],
['Bring paper into contact','Pressure brings the sheet against the raised face so it can take the ink. A deep dent is not the purpose of printing.','Inspect a proof for missing or uneven marks. Ink supply and paper matter as well as pressure.'],
['Read the impression','Lift the sheet and turn the printed side toward you. Left and right are exchanged, so the impression reads as a normal R.','The upright stem is on the right on the type and on the left on the paper.']
],compare:'Compare the mirror letter and its print',demo:'The same glyph, reversed exactly',zoom:'Enlarge photographs',caption:'AI-generated close-ups, not actual press proofs.',source:'Reference: Library of Congress on relief printing'}
};
const match=[
 ['縦の線','The upright stem','赤い縦棒は版では右、紙では左。','The inked upright is on the right on the type and on the left on the paper.',62,42,34,45],
 ['抜けた内側','The open counter','金属で一段低い内側にはインクが届かず、紙の繊維がそのまま見える。','The recessed counter takes no ink; the paper grain stays visible.',49,32,51,38],
 ['斜めの脚','The diagonal leg','版の左側に伸びた脚が、紙では右下へ伸びる。','The leg extending left on the type extends down to the right in the impression.',43,51,67,61]
];
function matchMarkup(ja){return '<div class="lp-find" data-lp-find hidden><div>'+match.map((q,i)=>'<button type="button" aria-pressed="'+String(i===0)+'" data-lp-pick="'+i+'" data-lp-points="'+q.slice(4).join(',')+'" data-lp-note="'+q[ja?2:3]+'">'+q[ja?0:1]+'</button>').join('')+'</div><p data-lp-read aria-live="polite">'+match[0][ja?2:3]+'</p></div>';}
export function letterpressProof(lang){const t=text[lang]||text.ja,ja=lang!=='en';return `<section id="letterpress-proof" class="lp-proof" data-lp-proof aria-labelledby="letterpress-title"><header class="lp-heading"><p>WORKSHOP · 01</p><h2 id="letterpress-title">${t.title}</h2><p>${t.lead}</p></header><div class="lp-photos"><figure><span>${t.left}</span><a class="lp-portal" data-lp-plate="0" href="/assets/lp-type.webp" aria-label="${t.zoom} · ${t.left}"><img src="/assets/lp-type.webp" alt="${t.left}" width="887" height="887" loading="lazy" decoding="async"><span data-lp-ring aria-hidden="true" hidden></span></a></figure><figure><span>${t.right}</span><a class="lp-portal" data-lp-plate="1" href="/assets/lp-paper.webp" aria-label="${t.zoom} · ${t.right}"><img src="/assets/lp-paper.webp" alt="${t.right}" width="887" height="887" loading="lazy" decoding="async"><span data-lp-ring aria-hidden="true" hidden></span></a></figure></div><p class="lp-caption">${t.caption}</p>${matchMarkup(ja)}<div class="lp-steps">${t.stage.map(([label,body,inspect],i)=>`<details${i===0?' open':''}><summary><span>0${i+1}</span> ${label}</summary><p>${body}</p><p class="lp-inspect">${inspect}</p></details>`).join('')}</div><p class="lp-caption"><a href="https://blogs.loc.gov/maps/2024/05/fabricating-the-world-printing-with-wood/">${t.source}</a></p></section>`;}
