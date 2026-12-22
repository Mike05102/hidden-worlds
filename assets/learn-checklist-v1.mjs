const STORE='hw-discovery-shortlist-v1';
for(const root of document.querySelectorAll('[data-learn-checklist]')){
 const ja=root.lang==='ja',t=(a,b)=>ja?a:b,$=s=>root.querySelector(s),rows=[...root.querySelectorAll('[data-lc-row]')],worlds=[...root.querySelectorAll('[data-lc-world-group]')];
 const lookup=new Set(rows.map(r=>r.dataset.lcRow)),total=rows.length;
 const goal=$('[data-lc-goal]'),search=$('[data-lc-search]'),only=$('[data-lc-selected-only]'),status=$('[data-lc-status]'),copybox=$('[data-lc-copy]');
 const buttons=['share','print','save','clear'].map(x=>$('[data-lc-'+x+']'));
 let selected=new Set(),storageOK=true,allOpen=new Set();
 try{const prev=JSON.parse(localStorage.getItem(STORE)||'[]');if(Array.isArray(prev))selected=new Set(prev.filter(s=>lookup.has(s)));}catch{storageOK=false;}
 const persist=()=>{try{localStorage.setItem(STORE,JSON.stringify([...selected]));}catch{storageOK=false;$('.lc-saving-note').textContent=t('このブラウザでは保存できません。テキスト保存や印刷をご利用ください。','This browser cannot save selections. Save as text or print instead.');}};
 const norm=s=>String(s).normalize('NFKC').toLocaleLowerCase().trim();
 function refresh(){
  const q=norm(search.value),g=goal.value,checked=only.checked,filter=!!q||g!=='all'||checked;
  let matches=0;
  for(const r of rows){
   const has=selected.has(r.dataset.lcRow);
   r.querySelector('input').checked=has;
   const match=(!q||norm(r.querySelector('.lc-hobby').textContent).includes(q)||norm(r.dataset.lcRow).includes(q))&&(g==='all'||r.dataset.lcGoals.split(' ').includes(g))&&(!checked||has);
   r.hidden=!match;if(match)matches++;
  }
  for(const w of worlds){
   const children=[...w.querySelectorAll('[data-lc-row]')],count=children.filter(r=>selected.has(r.dataset.lcRow)).length,visible=children.some(r=>!r.hidden);
   w.hidden=!visible;w.querySelector('[data-lc-world-count]').textContent=count+' / '+children.length;
   if(filter&&visible)w.open=true;
   for(const ul of w.querySelectorAll('ul')){const show=[...ul.querySelectorAll('li')].some(x=>!x.hidden);ul.hidden=!show;if(ul.previousElementSibling?.matches('.lc-group-label'))ul.previousElementSibling.hidden=!show;}
  }
  $('[data-lc-count]').textContent=selected.size;$('[data-lc-summary-count]').textContent=selected.size+' / '+total;$('[data-lc-progress]').value=selected.size;
  $('[data-lc-results]').textContent=matches+' '+t('テーマを表示','hobbies shown')+(matches===0?t('。条件を変えてください。','. Try different filters.'):'');
  buttons.forEach(b=>b.disabled=selected.size===0);
 }
 for(const r of rows)r.querySelector('input').addEventListener('change',e=>{const slug=r.dataset.lcRow;if(e.target.checked)selected.add(slug);else selected.delete(slug);persist();refresh();});
 [goal,only].forEach(e=>e.addEventListener('change',refresh));search.addEventListener('input',refresh);
 const current=()=>rows.filter(r=>selected.has(r.dataset.lcRow));
 function text(){
  const parts=[t('HIDDEN WORLDS｜私が試したい趣味','HIDDEN WORLDS | My hobby shortlist')];
  for(const w of worlds){const chosen=current().filter(r=>r.dataset.lcWorld===w.dataset.lcWorldGroup);if(!chosen.length)continue;parts.push('',w.querySelector('summary>span:nth-child(2)').textContent);for(const r of chosen){const a=r.querySelector('a');parts.push('☐ '+a.textContent+' — '+a.href);}}
  parts.push('',t('発見チェックリスト','Discovery checklist')+': '+location.origin+(ja?'/learn/':'/en/learn/')+'#hobby-checklist');return parts.join('\n');
 }
 function expose(s){copybox.hidden=false;copybox.value=s;copybox.focus();copybox.select();}
 $('[data-lc-share]').addEventListener('click',async()=>{
  if(!selected.size)return;
  const s=text();copybox.hidden=true;
  if(navigator.share){try{await navigator.share({title:t('私の発見リスト','My discovery list'),text:s});status.textContent=t('共有しました。','Shared.');return;}catch(e){if(e?.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(s);status.textContent=t('共有用リストをコピーしました。','Shortlist copied to clipboard.');}catch{expose(s);status.textContent=t('共有用テキストを選択しました。コピーして送れます。','Shortlist selected, ready to copy.');}
 });
 $('[data-lc-save]').addEventListener('click',()=>{if(!selected.size)return;const blob=new Blob(['\ufeff'+text()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='hidden-worlds-my-shortlist-'+(ja?'ja':'en')+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent=t('テキストファイルを保存できます。','Your text file is ready.');});
 $('[data-lc-print]').addEventListener('click',()=>{
  if(!selected.size)return;
  document.querySelector('#lc-print-sheet')?.remove();const sheet=document.createElement('section');sheet.id='lc-print-sheet';
  const title=document.createElement('h1');title.textContent=t('HIDDEN WORLDS｜私の発見リスト','HIDDEN WORLDS | My discovery list');sheet.append(title);
  const subt=document.createElement('p');subt.textContent=t('気になった趣味 '+selected.size+'件','My '+selected.size+' selected hobbies');sheet.append(subt);
  for(const w of worlds){const chosen=current().filter(r=>r.dataset.lcWorld===w.dataset.lcWorldGroup);if(!chosen.length)continue;const h=document.createElement('h2');h.textContent=w.querySelector('summary>span:nth-child(2)').textContent;sheet.append(h);
   const list=document.createElement('ul');for(const r of chosen){const li=document.createElement('li'),a=r.querySelector('a').cloneNode(true);li.append(document.createTextNode('☐ '),a);list.append(li);}sheet.append(list);}
  const a=document.createElement('a');a.href=location.origin+(ja?'/learn/':'/en/learn/')+'#hobby-checklist';a.textContent=a.href;sheet.append(a);document.body.append(sheet);document.body.dataset.lcPrint='true';
  const cleanup=()=>{delete document.body.dataset.lcPrint;sheet.remove();window.removeEventListener('afterprint',cleanup);};
  window.addEventListener('afterprint',cleanup);window.print();
 });
 $('[data-lc-clear]').addEventListener('click',()=>{selected.clear();persist();only.checked=false;copybox.hidden=true;status.textContent=t('すべての選択を解除しました。','All selections cleared.');refresh();});
 window.addEventListener('storage',e=>{if(e.key!==STORE)return;try{const v=JSON.parse(e.newValue||'[]');selected=new Set(Array.isArray(v)?v.filter(s=>lookup.has(s)):[]);refresh();}catch{}});
 if(!storageOK){$('.lc-saving-note').textContent=t('このブラウザでは保存できません。テキスト保存や印刷をご利用ください。','This browser cannot save selections. Save as text or print instead.');}
 refresh();
}
