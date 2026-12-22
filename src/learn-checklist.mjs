import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {catalog,custom,groups} from './collections.mjs';
import {worlds,worldFor} from './world-portals.mjs';
import {goals,paths,skills} from './discovery-paths.mjs';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rows0=fs.readFileSync(new URL('./editorial.jsonl',import.meta.url),'utf8').trim().split('\n').filter(Boolean).map(x=>JSON.parse(x));
const items=new Map([...custom,...rows0].map(x=>[x[0],x]));
const locale=l=>l==='ja'?0:1;
export const checklistRows=Object.keys(catalog).map(slug=>{
 const group=catalog[slug][0],world=worldFor(slug);if(!items.has(slug)||!world||!paths[slug])throw Error('Missing checklist data for '+slug);
 return {slug,name:items.get(slug)[1],group,groupLabel:groups[group].slice(0,2),world:world.key,worldLabel:world.label,goals:paths[slug].goals,skill:paths[slug].skill};
});
if(checklistRows.length!==items.size||new Set(checklistRows.map(x=>x.slug)).size!==checklistRows.length)throw Error('Checklist catalogue mismatch');
export const checklistDigest=createHash('sha256').update(JSON.stringify(checklistRows)).digest('hex');
const itemPath=(l,s)=>(l==='ja'?'/':'/en/')+'hobbies/'+s+'/';
const learnPath=l=>l==='ja'?'/learn/':'/en/learn/';
const file=(l,ext)=>'hobby-discovery-checklist-'+l+'.'+ext;
const editionPath=new URL('./learn-checklist-pdf.json',import.meta.url);
const getEdition=()=>JSON.parse(fs.readFileSync(editionPath,'utf8'));
const quoted=x=>'"'+String(x??'').replace(/"/g,'""')+'"';
export function checklistCSV(l,origin){
 const idx=locale(l),header=idx===0?['趣味','世界','分野','目的1','目的2','視点・スキル','ページURL']:['Hobby','World','Subject','Goal 1','Goal 2','Skill or perspective','Page URL'];
 return '\ufeff'+[header,...checklistRows.map(r=>[r.name[idx],r.worldLabel[idx],r.groupLabel[idx],goals[r.goals[0]].label[idx],goals[r.goals[1]].label[idx],skills[r.skill][idx],origin+itemPath(l,r.slug)])].map(row=>row.map(quoted).join(',')).join('\r\n')+'\r\n';
}
export function writeChecklistAssets(dist,origin){
 const ed=getEdition();
 for(const l of ['ja','en']){
  const r=ed.files[file(l,'pdf')];if(!r)throw Error('Missing printable checklist '+l);
  const bytes=Buffer.from(r.base64,'base64');
  if(bytes.subarray(0,5).toString()!=='%PDF-'||createHash('sha256').update(bytes).digest('hex')!==r.sha256)throw Error('Invalid checklist PDF '+l);
  fs.writeFileSync(path.join(dist,'assets',file(l,'pdf')),bytes);
  fs.writeFileSync(path.join(dist,'assets',file(l,'csv')),checklistCSV(l,origin));
 }
}
export function checklistHeaders(origin){
 return ['ja','en'].map(l=>'\n/assets/'+file(l,'pdf')+'\n  Content-Type: application/pdf\n  Link: <'+origin+learnPath(l)+'>; rel="canonical"\n/assets/'+file(l,'csv')+'\n  Content-Type: text/csv; charset=UTF-8\n  X-Robots-Tag: noindex\n').join('');
}
export function checklistBlock(l){
 const i=locale(l),t=(a,b)=>i===0?a:b,j=p=>esc(p[i]),ed=getEdition(),num=checklistRows.length;
 const pdfSize=(Buffer.from(ed.files[file(l,'pdf')].base64,'base64').length/1024).toFixed(0);
 const date=esc(ed.edition),n=ed.count,edition=t(date+'版・'+n+'テーマ',date+' edition · '+n+' hobbies');
 const sections=worlds.map(w=>{
  const r=checklistRows.filter(x=>x.world===w.key);
  const content=w.groups.map(group=>{
   const list=r.filter(x=>x.group===group);
   return (w.groups.length>1?'<h4 class="lc-group-label">'+j(groups[group])+'</h4>':'')+'<ul class="lc-options">'+list.map(x=>'<li data-lc-row="'+esc(x.slug)+'" data-lc-world="'+w.key+'" data-lc-goals="'+x.goals.join(' ')+'"><label class="lc-tick"><input type="checkbox" data-lc-check="'+esc(x.slug)+'"><span class="lc-sr">'+t('選ぶ：','Select: ')+j(x.name)+'</span></label><a class="lc-hobby" href="'+itemPath(l,x.slug)+'">'+j(x.name)+'</a></li>').join('')+'</ul>';
  }).join('');
  return '<details data-lc-world-group="'+w.key+'"><summary><span class="lc-world-icon" style="--lc-accent:'+esc(w.accent)+'" aria-hidden="true"></span><span>'+j(w.label)+'</span><small data-lc-world-count="'+w.key+'">0 / '+r.length+'</small></summary><div class="lc-world-items">'+content+'</div></details>';
 }).join('');
 return '<section id="hobby-checklist" class="lc-resource" data-learn-checklist lang="'+l+'" data-lc-total="'+num+'"><link rel="stylesheet" href="/assets/learn-checklist-v1.css"><script type="module" src="/assets/learn-checklist-v1.mjs"></script><div class="lc-top"><div><span class="eyebrow">YOUR FIELD GUIDE</span><h2>'+t(num+'の趣味、自分だけの発見リスト。',num+' hobbies. Make your own discovery list.')+'</h2><p>'+t('気になる趣味に印をつけて、次の休日に試す世界を選ぶ。8つの世界から新しい自分への一歩を見つけよう。','Check the hobbies you would love to explore and find a new world for your next weekend. Eight categories, one personal shortlist.')+'</p></div><div class="lc-edition" aria-hidden="true"><strong>'+num+'</strong><span>'+t('趣味 / 8つの世界','HOBBIES / 8 WORLDS')+'</span></div></div><div class="lc-downloads"><a class="lc-pdf" href="/assets/'+file(l,'pdf')+'" download><span class="lc-filebadge">PDF</span><span><b>'+t('チェックリストを印刷・保存','Print or save the complete checklist')+'</b><small>'+edition+' · '+ed.pages+' '+t('ページ','pages')+' · '+pdfSize+' KB</small></span><span aria-hidden="true">↓</span></a><a class="lc-csv" href="/assets/'+file(l,'csv')+'" download><span class="lc-filebadge">CSV</span><span><b>'+t('趣味一覧データを保存','Download the complete hobby data')+'</b><small>'+t('名称・分類・目的・ページURL','Names, categories, goals and page URLs')+' · '+num+' '+t('件','rows')+'</small></span><span aria-hidden="true">↓</span></a></div><div class="lc-reference"><b>'+t('132の趣味、何個知ってる？','How many of the 132 hobbies do you know?')+'</b><p>'+t('友達やブログで紹介するときは、チェックリストのページをシェアできます。','Share the checklist page with friends or use it as a reference in your blog.')+'</p><div><a href="https://twitter.com/intent/tweet?text='+encodeURIComponent(t('132の趣味、何個知ってる？ 無料の趣味チェックリスト｜HIDDEN WORLDS','How many of these 132 hobbies do you know? Free checklist | HIDDEN WORLDS'))+'&amp;url='+encodeURIComponent('https://hidden-worlds-91b.pages.dev'+learnPath(l))+'" target="_blank" rel="noopener noreferrer">'+t('Xで紹介する','Share on X')+' ↗</a><button type="button" data-lc-reference-copy data-reference-url="https://hidden-worlds-91b.pages.dev'+learnPath(l)+'">'+t('紹介リンクをコピー','Copy reference link')+'</button></div><span data-lc-reference-status role="status"></span><input data-lc-reference-input readonly hidden type="url" aria-label="'+t('紹介リンク','Reference URL')+'"></div><details class="lc-interactive" data-lc-interactive><summary><span>'+t('ブラウザで、自分のリストを作る','Build your shortlist in the browser')+'</span><small data-lc-summary-count>0 / '+num+'</small></summary><div class="lc-inner"><div class="lc-counter"><p><strong data-lc-count>0</strong> / '+num+' '+t('件を選択','selected')+'</p><progress data-lc-progress value="0" max="'+num+'" aria-label="'+t('選択数','Number selected')+'"></progress></div><p class="lc-saving-note">'+t('印はこの端末にだけ保存されます。会員登録は不要です。','Selections are saved on this device only. No account required.')+'</p><div class="lc-filter-row"><label>'+t('目的で絞る','Filter by intent')+'<select data-lc-goal><option value="all">'+t('すべての目的','All goals')+'</option>'+Object.entries(goals).map(([k,v])=>'<option value="'+k+'">'+j(v.label)+'</option>').join('')+'</select></label><label>'+t('趣味名で探す','Find a hobby')+'<input type="search" data-lc-search autocomplete="off" placeholder="'+t('例：苔、筋トレ','e.g. moss, rings')+'"></label><label class="lc-only"><input type="checkbox" data-lc-selected-only> '+t('選んだものだけ','Selected only')+'</label></div><p data-lc-results role="status" class="lc-results">'+num+' '+t('テーマ','hobbies')+'</p><div class="lc-worlds">'+sections+'</div><div class="lc-actions"><button type="button" data-lc-share disabled>'+t('選んだリストを共有','Share my shortlist')+'</button><button type="button" data-lc-print disabled>'+t('選んだリストを印刷','Print my shortlist')+'</button><button type="button" data-lc-save disabled>'+t('テキストで保存','Save as text')+'</button><button type="button" data-lc-clear disabled>'+t('選択を解除','Clear selections')+'</button></div><p data-lc-status class="lc-status" role="status" aria-live="polite"></p><textarea data-lc-copy hidden readonly rows="6" aria-label="'+t('共有用テキスト','Shortlist text to copy')+'"></textarea><noscript><p>'+t('PDF・CSVはJavaScriptなしで利用できます。一覧の保存・絞り込み機能はJavaScriptが必要です。','PDF and CSV work without JavaScript. Saved selections and filtering require JavaScript.')+'</p></noscript></div></details></section>';
}
export function checklistSchema(l,origin,title,description){
 const i=locale(l),t=(a,b)=>i===0?a:b,canonical=origin+learnPath(l),dataset=canonical+'#hobby-data',pdf=canonical+'#print-checklist',ed=getEdition();
 const fields=i===0?['趣味名','世界','分野','目的1','目的2','視点・スキル','ページURL']:['Hobby name','World','Subject','Goal 1','Goal 2','Skill or perspective','Page URL'];
 return {'@context':'https://schema.org','@graph':[
  {'@type':'CollectionPage','@id':canonical,name:title,description,url:canonical,inLanguage:l,hasPart:[{'@id':dataset},{'@id':pdf}]},
  {'@type':'Dataset','@id':dataset,name:t('HIDDEN WORLDS 趣味一覧データ','HIDDEN WORLDS hobby directory data'),description:t(checklistRows.length+'テーマの趣味名、分類、目的、視点とページURLを収録。','A directory of '+checklistRows.length+' hobbies, categories, goals, perspectives and page URLs.'),url:canonical+'#hobby-checklist',inLanguage:l,creator:{'@type':'Organization',name:'HIDDEN WORLDS'},isAccessibleForFree:true,variableMeasured:fields,distribution:[{'@type':'DataDownload',encodingFormat:'text/csv',contentUrl:origin+'/assets/'+file(l,'csv')}]},
  {'@type':'CreativeWork','@id':pdf,name:t('趣味発見チェックリスト（印刷用）','Hobby discovery checklist (print edition)'),description:t(ed.count+'テーマのチェック欄と各趣味へのリンク、次に試したい趣味の記入欄。','Printable checklist with '+ed.count+' hobby links, checkboxes and space to plan what to explore next.'),datePublished:ed.edition,inLanguage:l,isAccessibleForFree:true,encoding:{'@type':'MediaObject',encodingFormat:'application/pdf',contentUrl:origin+'/assets/'+file(l,'pdf')}}
 ]};
}
