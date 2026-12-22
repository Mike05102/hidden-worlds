(() => {
const bilingual=(a,b)=>[a,b];
const pick=(node,v)=>v[node.dataset.hwb3Lang==='ja'?0:1];
const labels={
  bStart:bilingual('色ルール：光るスタートから、同じ色でいちばん近い次の点へ。','Start at the lit hold and look for the closest next dot of the same color.'),
  bOff:bilingual('この課題の色ではありません。別の色が見えても使えるとは限りません。','That color is not in this problem. A visible hold need not be in play.'),
  bSkip:bilingual('この展示では近い方から順に進みます。実際の壁では複数の順番がありえます。','In this exhibit, follow the closest holds first. Real walls can allow different sequences.'),
  bNext:bilingual('ここまでつながった。次は、同じ色で近い点。','The route is taking shape. Find the next nearby dot of the same color.'),
  bWin:bilingual('ゴール。もう一方の色ではスタートも順路も違います。','Finished. Try the other color: the start and route are different.'),
  st0:bilingual('直径と一辺が同じなら、球の体積は立方体の約52%。同じ材質なので球側は軽くなり、天びんが傾きます。','If the diameter equals the edge length, the sphere has about 52% of the cube’s volume. With the same material, the sphere is lighter and the scale tilts.'), 
  st1:bilingual('体積が同じなら、同じ材質では質量も同じ。球の直径は立方体の一辺の約1.24倍になり、天びんは水平になります。','If their volumes and materials match, so do their masses. The sphere’s diameter is about 1.24 times the cube’s edge and the scale balances.')
};
const n=[[bilingual('○ 伝書は、その時代に何が記録されたかを読む手がかり。内容がもっと古い時代の実践すべてを証明するわけではありません。','Yes: a compilation records ideas in circulation when it was made. It cannot prove that everyone in an earlier time put those ideas into practice.'),bilingual('この問いでは、絵より記録の文書が直接的です。','For this question, a written record is more direct than an image.'),bilingual('今の案内板から当時の記述は確認できません。','Modern signage cannot tell you what the early text said.')],[bilingual('伝書は、画家の表現に関する直接資料ではありません。','A compilation is not direct evidence of what an artist chose to depict.'),bilingual('○ 絵は作者や時代が好んだ表現を調べる資料です。当時の人の服装をそのまま写した写真ではありません。','Yes: the print shows conventions used by an artist and era. It is not a photograph of what historical people wore.'),bilingual('施設案内は、当時の画家が何を描いたかの資料にはなりません。','A visitor sign does not document an earlier artist’s choices.')],[bilingual('この問いでは現在の所在地に近い資料を探します。','Look for evidence about its current location.'),bilingual('版画は現在の施設案内ではありません。','An old print is not a current museum directory.'),bilingual('○ 案内板から施設名を確認し、住所と公開状況は施設の公式情報で照合するのが確実です。','Yes: get its name from the sign, then verify the address and opening details with the institution.')]];
const a=[
[[bilingual('受付で見学席を聞く','Ask the host where to sit'),bilingual('○ 会場の案内に従えば、場を横切らずに見学できます。','Yes. The host can show you a view that does not interrupt the event.')],[bilingual('入口から空いている席へ進む','Walk to the first empty seat'),bilingual('空席でも通路が観覧用とは限りません。受付か主催者に先に尋ねましょう。','An empty seat does not mean its access route is open to spectators. Ask the host first.')]],
[[bilingual('カメラを出す前に主催者に聞く','Ask before taking out the camera'),bilingual('○ 見学の許可と撮影の許可は別です。禁止なら帰りにノートへ。','Yes. Permission to watch is separate from permission to photograph. Make written notes later if photography is restricted.')],[bilingual('無音なら撮ってよいと思う','Assume a silent camera is fine'),bilingual('音がなくても、撮影可否や写り込みは別の話です。','Silence does not resolve a photography restriction or the privacy of others.')]],
[[bilingual('終了後の質問時間を待つ','Wait for a suitable time after the event'),bilingual('○ 稽古が止まってからなら、相手も落ち着いて答えられます。','Yes. Waiting gives the people practicing space to respond without interrupting the session.')],[bilingual('すぐ近くの参加者を呼び止める','Call over a nearby participant immediately'),bilingual('動いている人は呼び止めず、質問は案内された時間に。','Do not interrupt a participant. Save the question for the time the organizer designates.')]]
];
const routes=[[0,2,4,7],[1,3,5,6]];
document.querySelectorAll('[data-hwb3]').forEach(node=>{
  const type=node.dataset.hwb3, status=node.querySelector('[role=status]'), opts=[...node.querySelectorAll('[data-hwb3-option]')], holds=[...node.querySelectorAll('[data-hwb3-hold]')], evid=[...node.querySelectorAll('[data-hwb3-answer]')];
  let k=0,i=0;
  const say=v=>{status.textContent=pick(node,v)};
  const set=v=>{
    k=v;i=0;
    opts.forEach((e,x)=>e.setAttribute('aria-pressed',String(x===k)));
    if(type==='bouldering'){
      node.dataset.route=String(k);
      holds.forEach((h,x)=>{h.classList.remove('done');h.classList.toggle('start',x===routes[k][0])});
      say(labels.bStart);
    } else if(type==='stone-lifting'){
      node.dataset.hwb3Scale=String(k);
      say(k===0?labels.st0:labels.st1);
    } else if(type==='ninja-history'){
      evid.forEach(x=>x.setAttribute('aria-pressed','false'));
      say(bilingual('今回の問いに一番直接答えられる資料を選んでください。','Choose the source that speaks most directly to this question.'));
    } else {
      const place=node.querySelector('[data-hwb3-answers]');
      place.replaceChildren(...a[k].map(([x,y])=>{
       const b=document.createElement('button');
       b.type='button';b.textContent=pick(node,x);
       b.onclick=()=>{[...place.children].forEach(z=>z.setAttribute('aria-pressed',String(z===b)));say(y)};
       return b;
      }));
      say(bilingual('この場面なら、どちらを選びますか？','Which would you choose in this situation?'));
    }
  };
  opts.forEach((o,x)=>o.onclick=()=>set(x));
  holds.forEach((h,x)=>h.onclick=()=>{
    const r=routes[k];
    if(!r.includes(x))return say(labels.bOff);
    if(x!==r[i])return say(i===r.length?labels.bWin:labels.bSkip);
    h.classList.add('done');i++;
    say(i===r.length?labels.bWin:labels.bNext);
  });
  evid.forEach((h,x)=>h.onclick=()=>{evid.forEach(y=>y.setAttribute('aria-pressed',String(y===h)));say(n[k][x]);});
  node.querySelector('[data-hwb3-options]').hidden=false;set(0);
});
})();
