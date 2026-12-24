import fs from 'node:fs';
import path from 'node:path';
const p=(ja,en)=>[ja,en],r=(slug,key,picks,existing,check,first,defer)=>({slug,key,picks,existing,check,first,defer});
export const purchaseRows=[
r('moss-terrarium','containers',[0,1],p('手持ちの透明な広口容器・ふた','An owned clear wide-mouth vessel and lid'),p('容器の実寸、栽培苔と専用土の同梱、材料と容器の用途が合うか。','Vessel dimensions; whether suitable cultivated moss and substrate are included.'),p('適した容器があれば買い直さない。必要なら内容明記の入門キット。','Reuse a suitable vessel; if necessary, compare starter kits with stated contents.'),p('大型容器や大量の造園材料','Large jars and bulk landscaping supplies')),
r('book-nook','kit-selection',[0,1],p('棚の幅・奥行・高さ、手持ち工具','Shelf width, depth, height and owned tools'),p('完成外寸（外箱寸法でない）、照明、電源、接着剤、工具の同梱条件。','Finished dimensions rather than packaging; lighting, power, glue and tool inclusions.'),p('棚に収まるキットを一つ。不足工具は同梱表で確認。','Choose one kit that fits; buy only tools missing from the contents list.'),p('追加照明、別の大型キット','Additional lighting and a second large kit')),
r('sashiko','choose-needle-thread',[0,1],p('手持ちの布、糸、針の太さと針穴','Existing fabric, thread, needle gauge and eye'),p('図案の有無、布と糸の太さ、キットの針と糸の同梱。','Whether a printed pattern is needed; fabric and thread thickness, included needles and thread.'),p('柄付き布か手持ち布を選び、適合する糸・針のみ。','Choose a preprinted sampler or owned fabric; obtain compatible thread and needles only.'),p('大量の色糸、長さ違いの針一式','Bulk colour assortments and full needle sets')),
r('dip-pen-lettering','first-nib-and-ink',[0,1],p('手持ちのペン軸・インク・紙','Existing holder, ink and paper'),p('尖筆か平ペンか、軸と先の規格、インクの用途、紙のにじみ。','Pointed versus broad nib, holder compatibility, intended ink use and paper feathering.'),p('教材に合うペン先・軸・インクの入門セット、必要なら練習紙。','Starter setup matching the tutorial’s nib, holder and ink; practice paper if needed.'),p('大量のペン先、全色インク','Large nib assortments and complete ink colour sets')),
r('quilling','coil-basics',[0,1],p('台紙、紙用接着剤','Backing card and paper adhesive'),p('教材の紙幅、巻き工具と紙の相性、接着剤の同梱。','Strip width in the tutorial, compatibility with the slotted tool and adhesive inclusion.'),p('適合する少量の紙と巻き工具。台紙と接着剤は手持ちで足りるか。','A small pack of matching strips and a suitable tool; check existing backing and adhesive.'),p('大きな作品用の大量色紙、特殊型','Bulk project strips and specialised templates')),
r('speedcubing','speedcubing-buy-first-cube',[0,1],p('手持ちのキューブの種類・状態','Type and condition of an owned cube'),p('3×3を学ぶか2×2を選ぶか、寸法、対象年齢、動かしやすさ。','3×3 or 2×2 learning goal, size, intended age and ease of turning.'),p('手持ちで試す。買うなら学びたい種類を一個。','Start with an owned cube or select one cube of the type you want to learn.'),p('タイマーマット、別サイズ一式','Timer mats and sets of additional sizes')),
r('mechanical-keyboards','keyboard-beginner-buying',[0,1],p('現在の配列・接続・机・音環境','Current layout, connections, desk and noise constraints'),p('日本語・英語配列、ホットスワップ規格、スイッチやキーキャップの付属。','Japanese or English layout, hot-swap compatibility, switch and keycap inclusions.'),p('試打かテスターで手応えを比較。適合を確認して本体へ。','Try a demo or switch tester; choose a board after confirming compatibility.'),p('交換スイッチ全数、高価なキーキャップ','Full replacement switch sets and premium keycaps')),
r('birdwatching','binoculars-magnification',[0,1],p('手持ちのスマホや双眼鏡、安全な観察場所','Existing phone or binoculars and a safe observation site'),p('倍率・口径、重さ、眼鏡での見やすさや持ちやすさ。','Magnification, objective diameter, weight, eyeglass comfort and handling.'),p('肉眼から。必要なら8×32と8×42等を試し用途別に比較。太陽は見ない。','Begin unaided. If needed, compare options such as 8×32 and 8×42 for use and handling. Never look at the Sun.'),p('高倍率望遠鏡、大型三脚','High-magnification scopes and large tripods'))
];
const groups=[
[p('セットを買う前に、完成条件が分かるか','Kits: check the finished project first'),['moss-terrarium','book-nook']],
[p('材料だけ買い足せばできる？','Materials: can existing supplies be reused?'),['sashiko','dip-pen-lettering','quilling']],
[p('自分に合う規格か、先に試せるか','Equipment: test compatibility before committing'),['speedcubing','mechanical-keyboards','birdwatching']]
];
const E=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Same editorial data as the cards, plus blank fields for a reader's own shopping plan.
const file=l=>'hobby-first-equipment-'+l+'.csv';
const languageBase=l=>l==='ja'?'/':'/en/';
const checklistColumns=[
 ['hobby','趣味','Hobby'],['owned','手持ち品の確認','Check owned supplies'],
 ['verify','注文前の確認','Verify before ordering'],['first','最初の選択','First choice'],
 ['defer','後回しでよい','Can wait'],['myOwned','自分の手持ち品（記入欄）','What I already own (fill in)'],
 ['myBuy','買うもの（記入欄）','What I will buy (fill in)'],['myBudget','予算（記入欄）','My budget (fill in)'],
 ['guide','詳しい解説URL','Guide URL']
];
const cell=v=>'"'+String(v).replaceAll('"','""')+'"';
export function firstBuyingCSV(l,{origin,name,guideExists}){
 const i=l==='ja'?0:1;
 const rows=purchaseRows.map(r=>{
  if(!guideExists(r.slug,r.key))throw Error('Missing purchase guide '+r.slug);
  return [name(r.slug),r.existing[i],r.check[i],r.first[i],r.defer[i],'','','',origin+languageBase(l)+'guides/'+r.slug+'/'+r.key+'/'];
 });
 return '\ufeff'+[checklistColumns.map(x=>x[i+1]),...rows].map(row=>row.map(cell).join(',')).join('\r\n')+'\r\n';
}
export function writeFirstBuyingCSV(dist,l,options){
 fs.writeFileSync(path.join(dist,'assets',file(l)),firstBuyingCSV(l,options));
}
export function firstBuyingHeaders(origin){
 return ['ja','en'].map(l=>'/assets/'+file(l)+'\n  Content-Type: text/csv; charset=UTF-8\n  Link: <'+origin+languageBase(l)+'start/>; rel="canonical"\n  X-Robots-Tag: noindex\n').join('');
}
export function firstBuyingMatrix(l,{name,url,guideExists}){
const i=l==='ja'?0:1,L=(ja,en)=>E(i?en:ja),J=a=>E(a[i]);
return '<section id="before-buying" class="starter-shortlists first-buying-matrix" aria-labelledby="buying-matrix-title"><span class="eyebrow">BEFORE THE FIRST PURCHASE</span><h2 id="buying-matrix-title">'+L('趣味を始める道具：本当に必要なものだけ選ぶ','First hobby equipment: choose only what you need')+'</h2><p>'+L('購入前に手持ち品、セットの同梱物、適合する規格を確認すると重複と買い直しを減らせます。8つの趣味を例に、今買うものと後回しにするものを比べましょう。','Check what you own, kit contents and compatibility before buying to avoid duplicates and replacements. Compare eight hobbies and separate first setups from later upgrades.')+'</p><p class="buying-matrix-download"><a href="/assets/'+file(l)+'" download>'+L('購入チェック表（CSV）を保存','Save the purchase checklist (CSV)')+' ↓</a><small>'+L('手持ち品・買うもの・予算の記入欄付き。表計算で編集できます。','Includes blank fields for owned supplies, planned purchases and budget. Edit in a spreadsheet.')+'</small></p>'+groups.map(([heading,slugs],index)=>'<details class="buying-matrix-group"'+(index===0?' open':'')+'><summary>'+J(heading)+'</summary><div class="starter-shortlist-grid">'+slugs.map(slug=>{
const a=purchaseRows.find(x=>x.slug===slug);if(!a||!guideExists(slug,a.key))throw Error('Missing purchase guide '+slug);
return '<article class="starter-shortlist buying-matrix-card" data-purchase-row="'+E(slug)+'"><h3>'+E(name(slug))+'</h3><dl><dt>'+L('まず手元を確認','Check what you own')+'</dt><dd>'+J(a.existing)+'</dd><dt>'+L('注文前の確認','Before ordering')+'</dt><dd>'+J(a.check)+'</dd><dt>'+L('最初の選択','First choice')+'</dt><dd>'+J(a.first)+'</dd><dt>'+L('後回しでよい','Can wait')+'</dt><dd>'+J(a.defer)+'</dd></dl><a class="starter-shortlist-compare" href="'+E(url('guides/'+slug+'/'+a.key+'/'))+'">'+L('道具の比較・選び方へ','Compare equipment in the guide')+' ↗</a></article>';
}).join('')+'</div></details>').join('')+'<p class="starter-method">'+L('選び方の例であり、価格や在庫の一覧ではありません。商品ごとの付属品・規格・安全条件は購入先で確認しましょう。手持ち品が使える場合、購入は不要です。','These are editorial selection examples, not price or stock listings. Confirm contents, compatibility and safety conditions at the seller. No purchase is needed when suitable equipment is already owned.')+'</p></section>';
}
