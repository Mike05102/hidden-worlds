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
r('birdwatching','binoculars-magnification',[0,1],p('手持ちのスマホや双眼鏡、安全な観察場所','Existing phone or binoculars and a safe observation site'),p('倍率・口径、重さ、眼鏡での見やすさや持ちやすさ。','Magnification, objective diameter, weight, eyeglass comfort and handling.'),p('肉眼から。必要なら8×32と8×42等を試し用途別に比較。太陽は見ない。','Begin unaided. If needed, compare options such as 8×32 and 8×42 for use and handling. Never look at the Sun.'),p('高倍率望遠鏡、大型三脚','High-magnification scopes and large tripods')),
r('pressed-flower','first-press',[0,1],p('手持ちの紙・平らな作業場所、使用許可のある花','Owned paper, a flat workspace and flowers you may use'),p('プレスの内寸、吸水シートの枚数と交換方法、花の厚さ。','Press interior dimensions, blotter quantity and replacement instructions, flower thickness.'),p('少量の花で乾燥を試し、必要ならプレスと対応シートを選ぶ。','Try a small sample, then choose a press and compatible blotters if needed.'),p('額、展示用の大量材料','Frames and bulk display supplies')),
r('paper-clay-miniatures','small-pear',[0,1],p('小さな作品の置き場所、手持ちの工作用具','A place for a small model and owned basic craft tools'),p('軽量紙粘土の乾燥条件・収縮、道具の大きさ、安全表示。','Drying conditions and shrinkage of lightweight paper clay, tool size and safety information.'),p('一つの小さな形を試す少量の粘土と必要な造形道具。','A small amount of clay and suitable tools for one small form.'),p('大量粘土、塗装一式、大きな芯材','Bulk clay, full paint sets and large armatures')),
r('loom-weaving','choose-first-loom',[0,1],p('織りたい幅と置き場所、手持ち糸','Desired weaving width, available space and owned yarn'),p('織り幅、たて糸の適合、付属具、張り直し方法を教材と照合。','Check usable weaving width, warp compatibility, included accessories and setup instructions against a tutorial.'),p('小さな試し織り用の織り機と対応するたて糸を必要に応じて選択。','Choose an accessible small loom and compatible warp yarn if needed for a sample.'),p('大型織機、複雑な模様用の追加部品','Large looms and accessories for complex patterns')),
r('cross-stitch','cross-stitch-fabric-count-first-kit',[0,4],p('手持ち布、糸、図案のマス数','Owned fabric, thread and pattern stitch count'),p('布のカウントと完成寸法、キットの糸・針・図案の同梱。','Fabric count, finished dimensions and inclusion of thread, needle and chart.'),p('小さな図案のキットか、図案に適合する布を必要分だけ。','A small-chart kit or just enough compatible fabric for a chosen pattern.'),p('大型図案、全色の糸と複数の枠','Large charts, complete thread ranges and multiple hoops')),
r('model-railways','railway-starter-kit',[0,2],p('置き場所の幅と奥行、手持ちの車両・レールの規格','Available width and depth, existing vehicle and rail standards'),p('線路規格、最小曲線半径、電源・車両・線路の同梱、完成配置寸法。','Track standard, minimum curve radius, power supply, rolling stock, included track and layout footprint.'),p('適合する小さなスターターセットか、既存規格に合う不足レール。','A compatible small starter set or missing track that matches existing equipment.'),p('複数の車両、複雑な駅・立体配置','Multiple trains, elaborate stations and multi-level layouts')),
r('rc-crawling','first-obstacle',[1,3],p('安全な専用体験場所、手持ち車両の規格','A safe approved activity venue and existing vehicle specifications'),p('RTRの送信機・電池・メーカー指定充電器の付属、地域の電波規則、走行場所の許可。','RTR transmitter, battery and manufacturer-approved charger inclusions; local radio rules and venue permission.'),p('先に貸出・体験。必要なら規格の合う小型完成車と安全な低い障害物を比較。','Try a rental first. If needed, compare a compliant compact ready-to-run vehicle and low safe obstacles.'),p('改造部品、別規格の電池や充電器','Modification parts and incompatible batteries or chargers'))
];
const groups=[
[p('セットを買う前に、完成条件が分かるか','Kits: check the finished project first'),['moss-terrarium','book-nook','pressed-flower']],
[p('材料だけ買い足せばできる？','Materials: can existing supplies be reused?'),['sashiko','dip-pen-lettering','quilling','paper-clay-miniatures','cross-stitch']],
[p('自分に合う規格か、先に試せるか','Equipment: test compatibility before committing'),['speedcubing','mechanical-keyboards','birdwatching']],
[p('場所・規格を確認してから道具を選ぶ','Space and standards: check before choosing'),['loom-weaving','model-railways','rc-crawling']]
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
return '<section id="before-buying" class="starter-shortlists first-buying-matrix" aria-labelledby="buying-matrix-title"><span class="eyebrow">BEFORE THE FIRST PURCHASE</span><h2 id="buying-matrix-title">'+L('趣味を始める道具：本当に必要なものだけ選ぶ','First hobby equipment: choose only what you need')+'</h2><p>'+L('購入前に手持ち品、セットの同梱物、適合する規格を確認すると重複と買い直しを減らせます。14の趣味を例に、今買うものと後回しにするものを比べましょう。','Check what you own, kit contents and compatibility before buying to avoid duplicates and replacements. Compare fourteen hobbies and separate first setups from later upgrades.')+'</p><p class="buying-matrix-download"><a href="/assets/'+file(l)+'" download>'+L('購入チェック表（CSV）を保存','Save the purchase checklist (CSV)')+' ↓</a><small>'+L('手持ち品・買うもの・予算の記入欄付き。表計算で編集できます。','Includes blank fields for owned supplies, planned purchases and budget. Edit in a spreadsheet.')+'</small></p>'+groups.map(([heading,slugs],index)=>'<details class="buying-matrix-group"'+(index===0?' open':'')+'><summary>'+J(heading)+'</summary><div class="starter-shortlist-grid">'+slugs.map(slug=>{
const a=purchaseRows.find(x=>x.slug===slug);if(!a||!guideExists(slug,a.key))throw Error('Missing purchase guide '+slug);
return '<article class="starter-shortlist buying-matrix-card" data-purchase-row="'+E(slug)+'"><h3>'+E(name(slug))+'</h3><dl><dt>'+L('まず手元を確認','Check what you own')+'</dt><dd>'+J(a.existing)+'</dd><dt>'+L('注文前の確認','Before ordering')+'</dt><dd>'+J(a.check)+'</dd><dt>'+L('最初の選択','First choice')+'</dt><dd>'+J(a.first)+'</dd><dt>'+L('後回しでよい','Can wait')+'</dt><dd>'+J(a.defer)+'</dd></dl><a class="starter-shortlist-compare" href="'+E(url('guides/'+slug+'/'+a.key+'/'))+'">'+L('道具の比較・選び方へ','Compare equipment in the guide')+' ↗</a></article>';
}).join('')+'</div></details>').join('')+'<p class="starter-method">'+L('選び方の例であり、価格や在庫の一覧ではありません。商品ごとの付属品・規格・安全条件は購入先で確認しましょう。手持ち品が使える場合、購入は不要です。','These are editorial selection examples, not price or stock listings. Confirm contents, compatibility and safety conditions at the seller. No purchase is needed when suitable equipment is already owned.')+'</p></section>';
}

// A compact reminder for readers arriving directly from a search result.
// The same reviewed checklist is the single editorial source for both paths.
export function firstBuyingGuideReminder(l,slug,key,url){
 const row=purchaseRows.find(x=>x.slug===slug&&x.key===key);if(!row)return '';
 const i=l==='ja'?0:1,L=(ja,en)=>E(i?en:ja);
 return '<section class="field-column-choice" id="purchase-checklist-reminder"><h2>'+L('注文前に、ここだけ確認','Before ordering, check these essentials')+'</h2><p><strong>'+L('手元にあるもの：','What you may already own: ')+'</strong>'+E(row.existing[i])+'</p><p><strong>'+L('注文前の確認：','Verify before ordering: ')+'</strong>'+E(row.check[i])+'</p><p><strong>'+L('後回しでよい：','Can wait: ')+'</strong>'+E(row.defer[i])+'</p><p><a class="text-link" href="/assets/'+file(l)+'" download>'+L('購入チェック表を保存（CSV・14趣味）','Save the purchasing checklist (CSV, 14 hobbies)')+' ↓</a> · <a class="text-link" href="'+E(url('start/#before-buying'))+'">'+L('ほかの趣味の道具も比較','Compare first equipment for other hobbies')+' ↗</a></p></section>';
}
