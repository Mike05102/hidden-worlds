import fs from 'node:fs';
import path from 'node:path';
import {starterRoutes,filterValues} from './starter-finder.mjs';
import {checklistRows} from './learn-checklist.mjs';
import {columnTopics} from './field-columns.mjs';
export const edition='2026-12-24';
const base=l=>l==='ja'?'/':'/en/';
const canonical=l=>base(l)+'start/#starter-data';
const file=(l,ext)=>'hobby-first-experiences-'+l+'.'+ext;
const names=new Map(checklistRows.map(x=>[x.slug,x]));
const company={solo:['一人向け','Solo'],either:['一人でも人とでも','Solo or shared'],group:['教室・仲間と','Class or companions']};
const fields=[['slug','識別ID','ID'],['hobby','趣味','Hobby'],['world','世界','World'],['subject','分野','Subject'],['setting_code','場所コード','Setting code'],['setting','場所','Setting'],['cost_code','費用方式コード','Cost route code'],['cost','費用方式','Cost route'],['time_code','時間方式コード','Time route code'],['time','時間の使い方','Time commitment'],['company_code','人数コード','Company code'],['company','人数','Company'],['first_experience','最初に試すこと','First experience'],['requirements','必要なもの・注意点','What you need and checks'],['hobby_url','展示URL','Hobby URL'],['guide_url','解説URL','Guide URL'],['edition','編集版','Edition'],['source_url','出典URL','Source URL']];
const i=l=>l==='ja'?0:1;
const tr=(l,ja,en)=>l==='ja'?ja:en;
const label=(l,field,k)=>(field==='who'?company[k]:filterValues[field][k])[i(l)];
const E=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const quotes=x=>'"'+String(x).replaceAll('"','""')+'"';
export function rows(l,origin){
 return starterRoutes.map(r=>{
  const n=names.get(r.slug);if(!n||!columnTopics[r.slug]?.articles[r.guide])throw Error('Invalid comparison guide '+r.slug);
  return {slug:r.slug,hobby:n.name[i(l)],world:n.worldLabel[i(l)],subject:n.groupLabel[i(l)],setting_code:r.where,setting:label(l,'where',r.where),cost_code:r.cost,cost:label(l,'cost',r.cost),time_code:r.time,time:label(l,'time',r.time),company_code:r.who,company:label(l,'who',r.who),first_experience:r.first[i(l)],requirements:r.check[i(l)],hobby_url:origin+base(l)+'hobbies/'+r.slug+'/',guide_url:origin+base(l)+'guides/'+r.slug+'/'+r.guide+'/',edition,source_url:origin+canonical(l)};
 });
}
const total=starterRoutes.length;
const title=l=>tr(l,total+'の趣味・初回体験比較',total+' hobbies: First experiences compared');
const method=l=>tr(l,'全132テーマのうち、編集部が具体的な初回体験と準備・注意事項を記述済みの'+total+'テーマを収録。各趣味につき一つの体験案を、場所・費用方式・時間の使い方・人数で分類しました。別の始め方もあります。人気順、実測費用・所要時間、安全性の保証、利用者アンケートではありません。','This covers the '+total+' of 132 catalog hobbies with curated first experiences and practical preparation notes. Each row classifies one proposed first experience by setting, spending route, scheduling and company. Other ways to start are possible. This is editorial guidance, not a popularity ranking, measured cost or duration, safety guarantee, or survey.');
const caution=l=>tr(l,'料金、貸出条件、予約、天候、体調や地域のルールを実際の提供元で確認してください。手持ち品を使う分類も完全無料とは限りません。','Confirm pricing, rentals, booking, weather, personal suitability and local rules with the actual provider. “Try with what I own” does not guarantee zero total cost.');
const definitions=l=>Object.fromEntries(['where','cost','time','who'].map((k,n)=>[['setting_code','cost_code','time_code','company_code'][n],Object.fromEntries(Object.keys(k==='who'?company:filterValues[k]).filter(x=>x!=='all').map(v=>[v,label(l,k,v)]))]));
export function data(l,origin){
 const r=rows(l,origin);
 return {title:title(l),edition,language:l,source:origin+canonical(l),publisher:'HIDDEN WORLDS',catalog_count:checklistRows.length,row_count:r.length,methodology:method(l),caution:caution(l),field_labels:Object.fromEntries(fields.map(f=>[f[0],f[i(l)+1]])),category_codes:definitions(l),citation:tr(l,'HIDDEN WORLDS「'+title(l)+'」'+edition+'版、'+origin+canonical(l),'HIDDEN WORLDS, “'+title(l)+'”, '+edition+' edition, '+origin+canonical(l)),rows:r};
}
export function csv(l,origin){
 return '\ufeff'+[fields.map(f=>f[i(l)+1]),...rows(l,origin).map(r=>fields.map(f=>r[f[0]]))].map(r=>r.map(quotes).join(',')).join('\r\n')+'\r\n';
}
export function writeStarterData(dist,origin){
 for(const l of ['ja','en']){
  fs.writeFileSync(path.join(dist,'assets',file(l,'csv')),csv(l,origin));
  fs.writeFileSync(path.join(dist,'assets',file(l,'json')),JSON.stringify(data(l,origin),null,2)+'\n');
 }
}
export function starterDataHeaders(origin){
 return ['ja','en'].flatMap(l=>['csv','json'].map(ext=>'/assets/'+file(l,ext)+'\n  Content-Type: '+(ext==='csv'?'text/csv':'application/json')+'; charset=UTF-8\n  Link: <'+origin+base(l)+'start/>; rel="canonical"\n  X-Robots-Tag: noindex\n')).join('');
}
export function starterDataSchema(l,origin,pageTitle,description){
 const page=origin+base(l)+'start/',id=origin+canonical(l);
 return {'@context':'https://schema.org','@graph':[
 {'@type':'CollectionPage','@id':page,url:page,name:pageTitle,description,inLanguage:l,hasPart:{'@id':id}},
 {'@type':'Dataset','@id':id,url:id,name:title(l),description:method(l),inLanguage:l,dateModified:edition,creator:{'@type':'Organization',name:'HIDDEN WORLDS'},isAccessibleForFree:true,variableMeasured:fields.slice(1,16).map(f=>f[i(l)+1]),distribution:['csv','json'].map(ext=>({'@type':'DataDownload',encodingFormat:ext==='csv'?'text/csv':'application/json',contentUrl:origin+'/assets/'+file(l,ext)}))}
 ]};
}
export function starterDataBlock(l,origin){
 const t=(ja,en)=>E(tr(l,ja,en)),d=data(l,origin),r=d.rows;
 const counts=['home','outdoor','venue'].map(k=>'<div><strong>'+r.filter(x=>x.setting_code===k).length+'</strong><span>'+E(label(l,'where',k))+'</span></div>').join('');
 const cols=['hobby','setting','cost','time','company','first_experience','requirements'];
 const head=cols.map(k=>'<th scope="col">'+E(d.field_labels[k])+'</th>').join('')+'<th scope="col">'+t('詳しいガイド','Guide')+'</th>';
 const body=r.map(x=>'<tr data-starter-data-row="'+E(x.slug)+'"><th scope="row"><a href="'+E(new URL(x.hobby_url).pathname)+'">'+E(x.hobby)+'</a></th>'+cols.slice(1).map(k=>'<td data-label="'+E(d.field_labels[k])+'">'+E(x[k])+'</td>').join('')+'<td data-label="'+t('詳しいガイド','Guide')+'"><a href="'+E(new URL(x.guide_url).pathname)+'">'+t('始め方・道具','Getting started')+' ↗</a></td></tr>').join('');
 return '<section id="starter-data" class="starter-data" aria-labelledby="starter-data-title"><div class="sd-head"><div><span class="eyebrow">THE FIRST EXPERIENCE INDEX</span><h2 id="starter-data-title">'+E(title(l))+'</h2><p>'+t('次の休日を計画したり、趣味を紹介する記事・資料を作るときに使える、具体的な体験の比較表です。','A concrete comparison for planning your next weekend or referencing introductory hobbies in a guide.')+'</p><small>'+E(edition)+' '+t('編集版 · '+total+'件 / 全132テーマ','edition · '+total+' of 132 catalog hobbies')+'</small></div><div class="sd-counts">'+counts+'</div></div><div class="sd-downloads">'+['csv','json'].map(ext=>'<a href="/assets/'+file(l,ext)+'" download><strong>'+ext.toUpperCase()+'</strong><span>'+t(ext==='csv'?'表計算で比較する':'データを読み込む',ext==='csv'?'Compare in a spreadsheet':'Structured data for tools')+'<small>'+t(total+'件・日本語',total+' rows · English')+'</small></span><span aria-hidden="true">↓</span></a>').join('')+'</div><details class="sd-details"><summary>'+t(total+'件の比較表を開く','Open all '+total+' comparisons')+'</summary><p class="sd-scroll-hint">'+t('表は横にスクロールできます。趣味名は左に固定されます。','Scroll the table horizontally; hobby names stay visible.')+'</p><div class="sd-table-scroll" tabindex="0" role="region" aria-label="'+t(total+'件の比較表',total+' comparison rows')+'"><table><caption>'+t('趣味ごとの最初の体験案・準備・注意点','Proposed first experience, preparation and checks for each hobby')+'</caption><thead><tr>'+head+'</tr></thead><tbody>'+body+'</tbody></table></div></details><details class="sd-details sd-method"><summary>'+t('分類方法・引用情報','Method and citation')+'</summary><p>'+E(d.methodology)+'</p><p>'+E(d.caution)+'</p><dl>'+Object.entries(d.category_codes).map(([k,v])=>'<dt>'+E(d.field_labels[k])+'</dt><dd>'+Object.entries(v).map(([code,name])=>'<code>'+E(code)+'</code> '+E(name)).join(' ／ ')+'</dd>').join('')+'</dl><p><strong>'+t('出典の記載例','Suggested citation')+'</strong><br>'+E(d.citation)+'</p><p><a href="'+base(l)+'learn/#hobby-checklist">'+t('全132テーマの発見チェックリスト（PDF・CSV）','Complete 132-hobby discovery checklist (PDF / CSV)')+' ↗</a></p></details></section>';
}
