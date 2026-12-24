import {withWorldBackground,fixedWorldBackground} from './world-backgrounds.mjs';
import {worldJump} from './world-jump.mjs';
import {marbleAtelier} from './marble-atelier.mjs';
import {imageRefs,uniquePlates,reserve,distinctLab} from './image-use.mjs';
import {peopleInWorld} from './people-in-world.mjs';
import {worlds,worldFor,worldCount} from './world-portals.mjs';
import {firstBuyingMatrix,writeFirstBuyingCSV,firstBuyingHeaders,firstBuyingGuideReminder} from './first-buying-matrix.mjs';
import {hobbyChoiceBridge} from './hobby-choice-links.mjs';
import {starterRoutes,starterFinder,starterShortlistBlock,collectionIntents} from './starter-finder.mjs';
import {intentGuides,intentBody,intentSchema,intentLinks} from './intent-guides.mjs';
import {homeIntentGroups,homeIntentBody,homeIntentTitle,homeIntentDescription,homeIntentSchema,bodyIntentBlock} from './home-intent.mjs';
import {starterDataBlock,starterDataSchema,writeStarterData,starterDataHeaders} from './starter-data.mjs';
import {checklistBlock,checklistSchema,writeChecklistAssets,checklistHeaders} from './learn-checklist.mjs';
import {mixHero,mixCredits} from './mix-hero.mjs';
import {futureDiscovery} from './future-discovery.mjs';
import {depthExhibit,depthSlugs,collageStudio} from './depth-exhibits.mjs';
import {goals,skills,paths,bridges} from './discovery-paths.mjs';
import {real5} from './real5.mjs';
import {motionPanel,pinholePanel,realMotion} from './real-motion.mjs';
import {p0Motion} from './p0-motion.mjs';
import {sportP1} from './sport-p1.mjs';
import {watchFilms,videoName,videoDescription,videoSchema} from './watch-library.mjs';
import {guideCalculators,calculatorSection} from './guide-calculators.mjs';
import {mediaSitemap,xmlEscape} from './media-sitemap.mjs';
import {enhancePageMedia,webpSize} from './media-seo.mjs';
import {potential,potentialBySlug,potentialLabGroups} from './potential.mjs';
import {studio as studioa} from './studio-a.mjs';
import {studio as studiob} from './studio-b.mjs';
import {studio as studioc} from './studio-c.mjs';
import {studio as studiod} from './studio-d.mjs';
import {studio as studioe} from './studio-e.mjs';
import {studio as studiof} from './studio-f.mjs';
import {studio as studiog} from './studio-g.mjs';
import {gearEditorial} from './gear-editorial.mjs';
import {journeyPhotos} from './photo-journeys.mjs';
import {newBySlug,newExhibits,nextExhibits} from './expansion.mjs';
import {newExhibitLayout,kusamonoHero} from './expansion-layout.mjs';
import {decisionTools,decisionSection} from './decision-tools.mjs';
import {compareNotes,observations} from './photo-proof.mjs';
import {atlasOpening,atlasSpread,chooseAtlas} from './exhibit-atlas.mjs';
import {bismuthCinema} from './bismuth-cinema.mjs';
import {kintsugiProof} from './kintsugi-proof.mjs';
import {letterpressProof} from './letterpress-proof.mjs';
import {fluorExhibit,fluorFiles} from './fluor-exhibit.mjs';
import {extraPhotoAlt,extraPhotoTitle} from './observation-gallery.mjs';
import {columnTopics} from './field-columns.mjs';
import {essay,essayPath} from './opening-essay.mjs';
import {study} from './studies.mjs';
import {searchTitles,queryNotes,guideData} from './search-guides.mjs';
import {rcSection} from './rc-exhibit.mjs';
import {mossRoomSection} from './moss-room.mjs';
import {benefits} from './exhibit-benefits.mjs';
import {intros} from './exhibit-intros.mjs';
import {createHash} from 'node:crypto';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { groups, catalog, custom, featured } from './collections.mjs'; import {pilot,seo} from './pilot.mjs';
import {notes} from './exhibit-notes.mjs'; import {galleries,variantAlts} from './exhibit-visuals.mjs';
import {openings} from './exhibit-stories.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)), dist=path.join(root,'dist');
const packedMedia={};
const mushroomFullPhotos=JSON.parse(fs.readFileSync(path.join(root,'src','mushroom-camera-data.json'),'utf8')).map(p=>({file:p.file}));
for(const f of fs.readdirSync(path.join(root,'src')).filter(n=>/^media-release-[0-9]{8}[a-z]{0,2}\.json$/.test(n)).sort()){
 for(const [name,record] of Object.entries(JSON.parse(fs.readFileSync(path.join(root,'src',f),'utf8')))){
  if(Object.hasOwn(packedMedia,name))throw Error('Duplicate packed media '+name);packedMedia[name]=record;
 }
}

const preview=process.env.PREVIEW==='1';
const bundleName=(file)=>{const ext=path.extname(file), digest=createHash('sha256').update(fs.readFileSync(path.join(root,'assets',file))).digest('hex').slice(0,12);return file.slice(0,-ext.length)+'.'+digest+ext;};
const cssName=bundleName('style.css'), jsName=bundleName('site.js'), rcName=bundleName('rc-rock.mjs'),tryName=bundleName('study-view.mjs'),inkName=bundleName('study-ink.mjs');
const studios={a:studioa,b:studiob,c:studioc,d:studiod,e:studioe,f:studiof,g:studiog};
const labFiles={
 ...Object.fromEntries([...new Set(potential.map(x=>x.labGroup))].map(k=>['potential-'+k,k==='active'?['potential.css']:['potential.css','potential-'+k+'.css','potential-'+k+'.js']])),
 ...Object.fromEntries(Object.keys(studios).map(key=>['studio-'+key,
   ['css','mjs'].map(ext=>'studio-'+key+'.'+ext)
 ])),

 fluorescence:['fluor-exhibit.css','fluor-exhibit.js'],
 bismuth:['bismuth-cinema.mjs','bismuth-three.css'],
 decision:['decision-tools.mjs'],
 'guide-calc':['guide-calculators.mjs'],
 'starter-finder':['starter-finder.css','starter-finder.mjs','starter-data.css','home-intent.css'],
 'home-intent':['home-intent.css'],
 kintsugi:['kintsugi-proof.css','kintsugi-proof.js'],
 letterpress:['letterpress-proof.css','letterpress-proof.mjs']
};
const labBundles=Object.fromEntries(Object.entries(labFiles).map(([key,files])=>[key,files.map(bundleName)]));
const labMarkup=lab=>[lab].flat().filter(Boolean).flatMap(name=>labBundles[name]).map(f=>f.endsWith('.css')?'<link rel="stylesheet" href="/assets/'+f+'">':'<script '+(f.endsWith('.mjs')?'type="module" ':'')+'defer src="/assets/'+f+'"></script>').join('');
const production='https://hidden-worlds-91b.pages.dev';
const origin=new URL(process.env.SITE_URL||production).origin;
if(!preview&&origin!==production)throw Error('Production SITE_URL must match '+production);
const gsc=process.env.GOOGLE_SITE_VERIFICATION||'';
const googleTags=preview?[]:[...new Set(['USYRUMpyJrDEqU0dEbRUyqYXUFuYISu4D9ho8TJRTpE',gsc].filter(Boolean))];
// Exact dashboard-issued public site snippet; never instrument preview builds.
const analyticsMarkup=(!preview&&origin===production)?`<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "1349d79fdddd4520a4c4d174d2b922ae"}'></script>`:'';

const photoLabs=Object.fromEntries(JSON.parse(fs.readFileSync(path.join(root,'src/real-photo-labs.json'),'utf8')).map(x=>[x.slug,x.lab]));
const reviewedGear=JSON.parse(fs.readFileSync(path.join(root,'src/gear-reviewed.json'),'utf8'));
const affiliate=JSON.parse(fs.readFileSync(path.join(root,'src/affiliate.json'),'utf8'));
const additional=fs.readFileSync(path.join(root,'src/editorial.jsonl'),'utf8').trim().split('\n').filter(Boolean).map(x=>JSON.parse(x));
const items=new Map([...custom,...additional].map(row=>[row[0],row]));
const all=Object.keys(catalog);
const studies=Object.assign({}, ...['study-crafts.json','study-objects.json'].map(file=>JSON.parse(fs.readFileSync(path.join(root,'src',file),'utf8'))));
const pairOk=v=>Array.isArray(v)&&v.length===2&&v.every(x=>typeof x==='string'&&x.trim().length>0);
for(const slug of all.filter(x=>!newBySlug[x]&&!potentialBySlug[x]&&!['bismuth-crystals','kintsugi','letterpress'].includes(x))){
 const o=observations[slug];if(!o||![o.title,o.result].every(pairOk)||o.tests.length<2||!o.tests.every(x=>[x.name,x.evidence].every(pairOk)))throw Error('Missing checked observation notes: '+slug);
}
const discovery=['moss-terrarium','rc-crawling','fluorescent-minerals','book-nook','motorcycle-gymkhana','bismuth-crystals'];
const expansionSlugs=new Set(discovery.slice(1));
const front=['trail-running','surfing','street-dance','moss-terrarium','calisthenics','mountain-biking','rc-crawling','bismuth-crystals','snowboarding','calligraphy-brush','stand-up-paddleboarding','urban-night-photography','kayaking','skateboarding','book-nook'];
const homeOrder=[...new Set([...front.filter(s=>all.includes(s)),...discovery.filter(s=>all.includes(s)),...all])];
if(items.size!==all.length||all.some(s=>!items.has(s)||(!newBySlug[s]&&!potentialBySlug[s]&&(notes[s]?.length!==4||!openings[s]?.length))))throw Error('Editorial rows must cover every catalog slug exactly once');
if(gsc&&!/^[a-zA-Z0-9_-]+$/.test(gsc))throw Error('Invalid Google verification token');
const affiliateConfigured=!preview&&affiliate.siteVerified===origin&&Object.values(affiliate.links).some(v=>Object.keys(v).length);
const pages=new Map(), langs=['ja','en']; const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const j=(a,l)=>a?.[l==='ja'?0:1]??''; const t=(l,a,b)=>l==='ja'?a:b;
const url=(l,p='')=>(l==='en'?'/en/':'/')+p;
const artExt=(slug,size)=>Object.hasOwn(packedMedia,slug+'-'+size+'.webp')||fs.existsSync(path.join(root,'assets',slug+'-'+size+'.webp'));
const picture=(slug,l,cls='',eager=false)=>{
 const fresh=newBySlug[slug], pot=potentialBySlug[slug];
 const alt=pot?j(pot.images[0].alt,l):fresh?j(fresh.photos[0].alt,l):slug==='hero'?t(l,'ガラスの瓶の中の苔と小さなシダを接写した展示イメージ','A close-up editorial image of moss and small ferns inside a glass jar'):j(items.get(slug)?.[1],l)+t(l,'の展示イメージ',' editorial illustration');
 const source=artExt(slug,'large')?slug:slug==='hero'?'moss-terrarium':slug;
 if(!artExt(source,'large'))return '<div class="art-missing" aria-hidden="true"><span>'+E(groups[catalog[slug]?.[0]||'nature'][5])+'</span></div>';
 const hero=source==='hero'; const widths=pot?[480,1280]:fresh?[fresh.photos[0].thumbWidth||480,fresh.photos[0].width]:hero?[640,1280]:discovery.includes(source)&&source!=='moss-terrarium'?[360,960]:[360,720];
 return '<img class="'+cls+'" src="/assets/'+source+'-large.webp" srcset="/assets/'+source+'-small.webp '+widths[0]+'w, /assets/'+source+'-large.webp '+widths[1]+'w" sizes="'+(hero?'(max-width: 750px) 100vw, 80vw':cls==='starter-thumb'?'(max-width: 540px) 86px, (max-width: 880px) 24vw, 120px':cls==='detail-image'?'(max-width: 750px) 100vw, 50vw':'(max-width: 650px) 94vw, (max-width: 960px) 48vw, 32vw')+'" alt="'+E(alt)+'" width="'+widths[1]+'" height="'+(pot?Math.round(widths[1]*2/3):fresh?fresh.photos[0].height:Math.round(widths[1]*2/3))+'" '+(eager?'fetchpriority="high"':'loading="lazy" decoding="async"')+'>';
};
const aliases={"moss-terrarium":"こけ 苔 モス テラリウム moss jar","kokedama":"こけ 苔 コケ玉 moss ball","cyanotype":"サイアノタイプ 青写真 せいしゃしん 日光写真 cyanotype sun print blueprint","suminagashi":"すみながし 墨ながし 墨流し ink marbling","sashiko":"さしこ 刺しこ 刺子","kintsugi":"きんつぎ 金つぎ 金継","temari":"てまり 手毬","letterpress":"かっぱん 活版","nalbinding":"ノールビンディング ノールバインディング ナルビンディング nalbinding","loom-weaving":"ており 手織り","book-nook":"ブックヌック 本棚ジオラマ book nook","rc-crawling":"RC ラジコン ロッククローラー crawler","fluorescent-minerals":"蛍光鉱物 蛍光石 ultraviolet fluorescent mineral","motorcycle-gymkhana":"二輪 ジムカーナ バイク motorcycle gymkhana","bismuth-crystals":"ビスマス 虹色 階段結晶 bismuth hopper crystal"};
const groupColor=s=>groups[catalog[s][0]][4];
const tag=(s,l)=>E(j(groups[catalog[s][0]],l));
const itemUrl=(l,s)=>url(l,'hobbies/'+s+'/');
const guideUrl=(l,k)=>url(l,'collections/'+k+'/');
const brand=(l)=>'<a class="brand" href="'+url(l)+'"><span class="mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="16"/><circle cx="20" cy="20" r="11"/><path d="M20 5v30M5 20h30M11 29L29 11"/><circle cx="25" cy="15" r="2" fill="currentColor"/></svg></span><span><b>HIDDEN WORLDS</b><small>'+t(l,'新しい自分に出会う趣味図鑑','DISCOVER YOUR NEXT SELF')+'</small></span></a>';
const homeTitle=l=>t(l,'大人におすすめの趣味'+all.length+'選｜趣味一覧・始め方｜HIDDEN WORLDS',all.length+' Hobby Ideas for Adults: Explore & Get Started | HIDDEN WORLDS');
const descr=l=>t(l,'新しい趣味を探すなら。スポーツ・アウトドア・手仕事・科学・教養まで'+all.length+'の趣味を紹介。写真や映像で魅力を体験し、初心者の始め方や道具の選び方、歴史と仕組みを日英で学べます。','Discover '+all.length+' hobbies, from sport and outdoor adventure to craft, science and culture. Explore the appeal through photography and film, then find beginner guidance, gear choices, history and how things work.');
const mediaSizes=new Map();
function localMediaSize(file){
 if(!mediaSizes.has(file)){
  const local=path.join(root,'assets',file),packed=packedMedia[file];
  const bytes=packed?Buffer.from(packed.base64.slice(0,512),'base64'):fs.existsSync(local)?fs.readFileSync(local):null;
  mediaSizes.set(file,bytes?webpSize(bytes):null);
 }
 return mediaSizes.get(file);
}
function shell(l,p,title,desc,body,{image='hero',imageFile=null,noindex=false,schema=null,lab=null}={}){
 body=withWorldBackground(p,body);
 const wallSlug=/^hobbies\/([^/]+)\//.exec(p)?.[1],wallpaper=fixedWorldBackground(p,wallSlug?catalog[wallSlug]?.[0]:null);
 const media=enhancePageMedia({route:p,body,schema,origin,dimensions:localMediaSize});
 body=media.body;schema=media.schema;imageFile=media.imageFile||imageFile;
 const next=l==='ja'?'en':'ja', canonical=origin+url(l,p), alt=origin+url(next,p), img=origin+'/assets/'+(imageFile||image+'-large.webp');
 const robot=preview||noindex?'noindex,nofollow':'index,follow,max-image-preview:large';
 const json=JSON.stringify(schema||{'@context':'https://schema.org','@type':p?'WebPage':'WebSite',name:title,url:canonical,inLanguage:l,description:desc}).replaceAll('<','\\u003c');
 return '<!doctype html><html lang="'+l+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>'+E(title)+'</title><meta name="description" content="'+E(desc)+'"><meta name="robots" content="'+robot+'">'+(p===''?googleTags.map(token=>'<meta name="google-site-verification" content="'+E(token)+'">').join(''):'')+(p===''&&!noindex?'<link rel="preload" as="image" href="/assets/world-people-rock-v2-poster.webp" fetchpriority="high">':'')+'<link rel="canonical" href="'+E(canonical)+'"><link rel="alternate" hreflang="'+l+'" href="'+E(canonical)+'"><link rel="alternate" hreflang="'+next+'" href="'+E(alt)+'"><link rel="alternate" hreflang="x-default" href="'+E(origin+url('ja',p))+'"><meta property="og:site_name" content="HIDDEN WORLDS"><meta property="og:type" content="'+(/^watch\/.+/.test(p)?'video.other':/^(hobbies|guides|stories)\//.test(p)?'article':'website')+'"><meta property="og:title" content="'+E(title)+'"><meta property="og:description" content="'+E(desc)+'"><meta property="og:url" content="'+E(canonical)+'"><meta property="og:image" content="'+E(img)+'">'+media.meta+'<meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/x-icon" sizes="64x64" href="/favicon.ico"><link rel="stylesheet" href="/assets/'+cssName+'"><script defer src="/assets/'+jsName+'"></script>'+labMarkup(lab)+'<script type="application/ld+json">'+json+'</script></head><body class="has-fixed-world">'+wallpaper+'<a class="skip" href="#main">'+t(l,'本文へ移動','Skip to content')+'</a><header class="top"><div class="top-in">'+brand(l)+'<nav aria-label="'+t(l,'メインメニュー','Main menu')+'"><a href="'+url(l)+'#index">'+t(l,'展示室','Collection')+'</a><a href="'+url(l,'start/')+'">'+t(l,'趣味の探し方','Find a hobby')+'</a><a class="language" lang="'+next+'" hreflang="'+next+'" href="'+url(next,p)+'">'+t(l,'EN','日本語')+'</a></nav></div></header><main id="main">'+body+'</main><footer><div class="foot-in">'+brand(l)+'<div><a href="'+url(l,'about/')+'">'+t(l,'編集方針','Editorial policy')+'</a><a href="'+url(l,'start/')+'">'+t(l,'最初のひとつを選ぶ','Find a starting point')+'</a><a href="'+url(l,'learn/')+'">'+t(l,'趣味とコラムの索引','Hobby & guide index')+'</a><a href="'+url(l,'watch/')+'">'+t(l,'映像図鑑','Film library')+'</a></div><small>HIDDEN WORLDS · FIELD GUIDE 01</small></div></footer>'+analyticsMarkup+'</body></html>';
}
function card(l,s,i){
 const row=items.get(s), [g,level]=catalog[s]; const title=E(j(row[1],l)),path=paths[s];
 return '<article class="card" style="--room:'+groupColor(s)+'" data-card'+(potential.length?potentialBySlug[s]?' data-fresh':'':newBySlug[s]?' data-fresh':'')+' data-category="'+g+'" data-goals="'+path.goals.join(' ')+'" data-level="'+level+'" data-search="'+E(row[1].join(' ')+' '+row[2].join(' ')+' '+row[4].flat().join(' ')+' '+groups[g].slice(0,2).join(' ')+' '+(aliases[s]||''))+'"><a href="'+itemUrl(l,s)+'" class="card-link"><div class="card-media">'+picture(s,l)+'<span class="accession">N° '+String(i+1).padStart(2,'0')+'</span></div><div class="card-copy"><div class="catalog-meta"><span>'+tag(s,l)+'</span></div><h3>'+title+'</h3><p>'+E(j(row[2],l))+'</p><p class="path-reason" data-path-reason hidden>'+E(j(path.headline,l))+'</p><span class="read">'+t(l,'この世界へ','Explore this world')+' <span aria-hidden="true">↗</span></span></div></a></article>';
}

function discoveryGoals(l){
 const buttons=Object.entries(goals).map(([key,v])=>'<button type="button" class="goal-chip" data-goal="'+key+'" aria-pressed="false" data-goal-desc="'+E(j(v.desc,l))+'"><span aria-hidden="true">'+E(v.symbol)+'</span> '+E(j(v.label,l))+'</button>').join('');
 return '<section class="goal-finder goal-finder-compact" data-goal-finder hidden aria-labelledby="goal-finder-title"><div class="goal-heading"><div><span class="eyebrow">CHOOSE YOUR PURPOSE</span><h3 id="goal-finder-title">'+t(l,'目的でさらに絞る','Filter by what you want to discover')+'</h3><p>'+t(l,'上の趣味カテゴリーとは別に、あなたが得たい変化で選べます。','A separate filter for what you want from the hobbies, not their categories.')+'</p></div></div><div class="goal-chip-options"><button class="goal-clear" type="button" data-goal="all" aria-pressed="true">'+t(l,'目的指定なし','Any purpose')+'</button>'+buttons+'</div><p class="goal-feedback" aria-live="polite" data-goal-feedback></p></section>';
}
function worldPortals(l){
 const tiles=worlds.map(w=>'<button type="button" class="world-portal" data-filter="'+w.key+'" data-world-groups="'+w.groups.join(' ')+'" data-world-label="'+E(j(w.label,l))+'" aria-pressed="false" style="--world-accent:'+w.accent+'"><span class="world-media">'+picture(w.photo,l,'world-photo')+'</span><span class="world-copy"><strong>'+E(j(w.label,l))+'</strong><small>'+E(j(w.intro,l))+'</small><span class="world-count" data-world-count>'+worldCount(w)+' <span>'+t(l,'の趣味','hobbies')+'</span></span></span><span class="world-arrow" aria-hidden="true">↗</span></button>').join('');
 return '<section class="world-portals" aria-labelledby="world-portals-title"><div class="world-heading"><div><span class="eyebrow">WORLDS TO EXPLORE</span><h3 id="world-portals-title">'+t(l,'どの世界を開く？','Which world will you open?')+'</h3></div><button type="button" class="chip world-all" data-filter="all" aria-pressed="true">'+t(l,'すべて','All')+'</button></div><div class="world-grid">'+tiles+'</div></section>';
}
function discoveryBridge(l,s){
 const path=paths[s];
 return '<section class="discovery-bridge editorial-benefit" data-discovery-bridge id="new-perspective"><h2>'+E(j(path.headline,l))+'</h2><p>'+E(j(path.proof,l))+'</p></section>';
}
function guideLinks(l){
 return '<nav class="guide-links" aria-label="'+t(l,'分野別の趣味ガイド','Hobby guides by subject')+'">'+Object.keys(guideData).map(k=>'<a href="'+guideUrl(l,k)+'">'+E(j(guideData[k].title,l))+'</a>').join('')+'</nav>';
}
const columnPath=(subject,k)=>'guides/'+subject+'/'+k+'/';
const columnSubjects=Object.keys(columnTopics);
function columnLinks(l,subject,current=null){
 const meta=columnTopics[subject];
 const links=Object.entries(meta.articles).filter(([k])=>k!==current).map(([k,x])=>'<li><a href="'+url(l,columnPath(subject,k))+'">'+E(j(x.link,l))+'</a></li>').join('');
 return '<section class="field-reading"'+(current?'':' id="'+meta.anchor+'"')+'><span class="eyebrow">FIELD NOTES / '+meta.label+'</span><h2>'+E(meta.heading?j(meta.heading,l):j(items.get(subject)[1],l)+t(l,'のコラム',' field notes'))+'</h2><ul>'+links+'</ul></section>';
}
const starterColumns=['moss-terrarium','cyanotype','book-nook'];
function collectionColumns(l,group){
 const subjects=columnSubjects.filter(x=>catalog[x][0]===group);
 if(!subjects.length)return '';
 const blocks=subjects.map(subject=>{
  const meta=columnTopics[subject], name=E(j(items.get(subject)[1],l));
  const links=Object.entries(meta.articles).map(([key,d])=>'<li><a href="'+url(l,columnPath(subject,key))+'">'+E(j(d.link,l))+'</a></li>').join('');
  return '<details><summary>'+name+'</summary><ul>'+links+'</ul></details>';
 }).join('');
 return '<section class="subject-notes"><span class="eyebrow">FIELD NOTES</span><h2>'+t(l,'この展示室のコラム','Field notes from this collection')+'</h2><div class="subject-notes-grid">'+blocks+'</div></section>';
}
// Specific snippets and a short route to actual purchase comparisons for
// readers who arrive intending to choose equipment rather than read the whole exhibit.
const firstBuyMeta={
 'guides/birdwatching/binoculars-magnification/':['バードウォッチング初心者の双眼鏡選び。8×32と8×42の射出瞳径・重さ・暗所での見え方、10倍の視野と手ぶれ、眼鏡使用時のアイレリーフを比較し、購入前の3つの観察テストを紹介します。','Choose beginner birdwatching binoculars: compare 8×32 and 8×42 exit pupils, weight and low-light use, 10× field of view and shake, and eye relief. Try three tests before buying.'],
 'guides/calisthenics/first-equipment/':['カリステニクス（自重トレーニング）の初心者向け器具選び。プッシュアップバーやマットを比較する前に、設置場所、静止と動作の使用条件、耐荷重・滑り止めを確認。体験教室と購入の判断も解説します。','Choose beginner calisthenics equipment. Before buying push-up bars or a mat, check space, static versus dynamic use, load ratings and grip. Decide whether to try an instructed session first.']
};
function editorialColumn(l,subject,k){
 const meta=columnTopics[subject];
 const d=meta.articles[k], key=columnPath(subject,k), exhibit=itemUrl(l,subject), name=j(items.get(subject)[1],l), title=j(d.title,l), headline=j(d.heading,l), desc=firstBuyMeta[key]?j(firstBuyMeta[key],l):j(d.lead,l), canonical=origin+url(l,key);
 const tool=decisionTools[subject], hasDecision=tool?.key===k, hasCalc=Boolean(guideCalculators[subject+'/'+k]);
 const sources=d.sources.map(([label,href])=>'<li><a href="'+E(href)+'">'+E(label)+'</a></li>').join('');
 const credit=d.photoCredit, photoCredit=credit?'<p>'+t(l,'写真：','Photograph: ')+'<a href="'+E(credit.sourceUrl)+'">'+E(credit.author)+'</a> · '+(credit.licenseUrl?'<a href="'+E(credit.licenseUrl)+'">'+E(credit.license)+'</a>':E(credit.license))+' · '+t(l,'WebP変換・サイズ調整','Resized and converted to WebP')+'</p>':'';
 const gearSection=guideGearSection(l,subject,k);
 const choiceBridge=hobbyChoiceBridge(l,subject,k,{guideExists:(s,k)=>Boolean(columnTopics[s]?.articles[k]),name:s=>j(items.get(s)[1],l),url:p=>url(l,p)});
 // Keep the shortcut only when it saves substantial reading across both editions.
 const jaLength=d.sections.map(([h,p])=>h[0]+p[0]).join('').length;
 const enWords=d.sections.map(([h,p])=>h[1]+' '+p[1]).join(' ').trim().split(/\s+/).length;
 const gearJump=gearSection&&d.sections.length>=3&&jaLength>=250&&enWords>=80;
 const body='<article class="section utility narrow field-column"><nav class="crumb" aria-label="'+t(l,'パンくず','Breadcrumb')+'"><a href="'+url(l)+'">'+t(l,'趣味図鑑','Collection')+'</a> / <a href="'+exhibit+'">'+E(name)+'</a></nav><span class="eyebrow">FIELD NOTES / '+meta.label+'</span><h1>'+E(title)+'</h1><p class="intro">'+E(desc)+'</p>'+(gearJump?'<p><a class="text-link" href="#guide-gear">'+t(l,'道具の比較へ進む','Jump to equipment comparisons')+' ↘</a></p>':'')+'<figure class="field-column-art"><img src="/assets/'+d.photo+'.webp" alt="'+E(j(d.alt,l))+'" fetchpriority="high" decoding="async"></figure>'+ (hasDecision?decisionSection(l,subject,exhibit):'') +'<div class="field-column-copy">'+(headline===title?'':'<p class="field-column-line">'+E(headline)+'</p>')+d.sections.map(([h,p])=>'<section><h2>'+E(j(h,l))+'</h2><p>'+E(j(p,l))+'</p></section>').join('')+calculatorSection(l,subject,k) +firstBuyingGuideReminder(l,subject,k,p=>url(l,p))+gearSection+choiceBridge+'<p class="field-column-cta"><a href="'+exhibit+d.cta[2]+'" class="text-link">'+E(j(d.cta,l))+' ↗</a></p>'+columnLinks(l,subject,k)+'<details class="field-column-sources"><summary>'+t(l,'参考資料','Sources')+'</summary><ul>'+sources+'</ul>'+photoCredit+'</details></div></article>';
 const crumbs=[[t(l,'趣味図鑑','Collection'),origin+url(l)],[name,origin+exhibit],[title,canonical]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}));
 const schema={'@context':'https://schema.org','@graph':[{'@type':'Article',headline:title,description:desc,image:origin+'/assets/'+d.photo+'.webp',inLanguage:l,mainEntityOfPage:canonical,author:{'@type':'Organization',name:'HIDDEN WORLDS'},publisher:{'@type':'Organization',name:'HIDDEN WORLDS'}},{'@type':'BreadcrumbList',itemListElement:crumbs}]};
 return shell(l,key,title+' | HIDDEN WORLDS',desc,body,{imageFile:d.photo+'.webp',schema,lab:[hasDecision&&subject==='book-nook'?'decision':null,hasCalc?'guide-calc':null].filter(Boolean)});
}
const activeEntryMedia={
 'calisthenics':{file:'hw124-calisthenics-4.webp',alt:['屋外のトレーニング器具を使う人物','Athlete exercising on outdoor bars'],author:'Nikola Vu',sourceUrl:'https://www.pexels.com/photo/man-in-shorts-exercising-on-bars-outdoors-10021264/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'},
 'bouldering':{file:'p1-boulder-wide-poster.webp',alt:['傾斜のある人工壁を登る人物','Climber on a steep indoor wall'],author:'Pavel Danilyuk',sourceUrl:'https://www.pexels.com/video/a-man-climbing-a-wall-7591809/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'},
 'street-dance':{file:'active-street-dance-1839062.webp',alt:['屋外で踊る男性グループ','Street dance group'],author:'Muffin Creatives',sourceUrl:'https://www.pexels.com/photo/male-dance-group-performing-1839062/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'},
 'kettlebell-sport':{file:'hw124-kettlebell-sport-3.webp',alt:['ケトルベルを使った練習風景','Person training with a kettlebell'],author:'Abdulrhman Alkady',sourceUrl:'https://www.pexels.com/photo/a-man-working-out-with-a-kettlebell-4976933/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'},
 'hand-balancing':{file:'hw124-hand-balancing-5.webp',alt:['倒立のポーズ','A handstand pose'],author:'Cgxlav',sourceUrl:'https://commons.wikimedia.org/wiki/File:S_Handstand.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
 'slacklining':{file:'p1-slackline-view-poster.webp',alt:['屋外の一本のラインを渡る人物','A person crossing a line outdoors'],author:'ArtHouse Studio',sourceUrl:'https://www.pexels.com/video/man-walking-on-a-rope-outdoors-8492954/',license:'Pexels License',licenseUrl:'https://www.pexels.com/license/'}
};
function photoSources(l,records){
 const list=records.filter(x=>x?.author&&(x.sourceUrl||x.source));
 if(!list.length)return '';
 return '<details class="hi-credits"><summary>'+t(l,'写真の出典','Image sources')+'</summary><ul>'+list.map(x=>'<li><a href="'+E(x.sourceUrl||x.source)+'">'+E(x.author)+'</a> · '+(x.licenseUrl?'<a href="'+E(x.licenseUrl)+'">'+E(x.license)+'</a>':E(x.license||''))+'</li>').join('')+'</ul><p>'+t(l,'WebP変換・表示に合わせたトリミングを含みます。','Includes WebP conversion and display cropping.')+'</p></details>';
}
function activeEntryPhoto(l,s){
 const a=activeEntryMedia[s];
 return '<img src="/assets/'+a.file+'" alt="'+E(j(a.alt,l))+'" loading="lazy" decoding="async">';
}
// Compare the kind of work, what a beginner kit must include and what can wait.
// All detailed links are checked against existing registered column topics.
function objectPurchaseBlock(l){
 const rows=[
  ['book-nook','kit-selection',['本棚に小さな街を作りたい','Build a tiny street on a bookshelf'],['完成外寸、部品加工済みか、照明・電池・接着剤・説明書の有無。棚板の高さと奥行きを実測してから選ぶ。','Check finished dimensions, pre-cut parts, lighting, batteries, glue and instructions. Measure the shelf height and depth first.'],['装飾用の追加パーツは、最初のキットを組み立ててから。','Wait until after the first kit before buying decorative add-ons.']],
  ['paper-clay-miniatures','air-dry',['食べ物や小物の形を自分で作りたい','Shape miniature food and everyday objects'],['使う粘土の乾燥方式を確認。小さな形を作って、ひび割れ・乾燥・着色の相性を見てから大量の材料を買う。','Check how the clay dries. Make a small shape first and observe cracking, drying and colouring compatibility before buying in bulk.'],['専用モールドは、同じ形を繰り返し作りたい場合に。','A dedicated mould can wait until you want to repeat a particular shape.']],
  ['kintsugi','studio-or-kit',['思い出の器に、新しい景色を残したい','Turn a cherished broken vessel into a new object'],['補修の種類、材料、本漆か簡易方式か、保護具、硬化条件を確認。最初は練習用の器や教室を選び、食器としての使用可否は製品の説明・講師に確認する。','Check the repair type, materials, lacquer or simplified method, protection and curing conditions. Start with a practice piece or class; verify food-contact suitability with product instructions and the instructor.'],['高価な金粉や大切な器の補修は、工程と安全を理解してから。','Reserve expensive powders and cherished objects until you understand the process and safety.']],
  ['stamp-carving','first-tools',['自分だけの柄を紙に押したい','Print your own pattern on paper'],['彫る材料と刃物の種類、滑り止め・作業台、インクの適合を確認。初めは簡単な形と安全な彫り方から。','Check the carving material, tool type, secure work surface and compatible ink. Begin with a simple design and safe instruction.'],['複数種類の刃物・大きな材料は、彫りたい柄が決まってから。','More blades and larger materials can wait until your preferred pattern is clear.']],
  ['wire-sculpture','wire-and-pliers',['細い線を立体にして飾りたい','Turn lines into a three-dimensional sculpture'],['線材の材質・太さとペンチの相性、保護具、切断端の処理を確認。手で扱える小さな作品から始める。','Match wire material and thickness to the pliers, and check protection and safe treatment of cut ends. Start with a small manageable piece.'],['太い線材や大型工具は、技術と作業場所が整ってから。','Thicker wire and larger tools can wait until you have suitable skills and workspace.']]
 ];
 const cards=rows.map(([s,key,why,check,later])=>{
  if(!columnTopics[s]?.articles[key]||!items.has(s))throw Error('Missing object purchase guide '+s+'/'+key);
  return '<li><a href="'+itemUrl(l,s)+'">'+E(j(items.get(s)[1],l))+'</a><span><b>'+E(j(why,l))+'</b><br>'+t(l,'キット・道具を選ぶとき：','Before choosing a kit or tools: ')+E(j(check,l))+'<br>'+t(l,'あとで足せるもの：','What can wait: ')+E(j(later,l))+'</span><a href="'+url(l,columnPath(s,key))+'">'+t(l,'購入前の選び方ガイド','Buying guide')+' ↗</a><a href="'+itemUrl(l,s)+'#gear">'+t(l,'道具・材料を見る','Explore tools and materials')+' ↗</a></li>';
 }).join('');
 return '<section id="craft-kit-compare"><h2>'+t(l,'大人の手作り趣味、初心者キットの選び方','Choosing a beginner craft kit as an adult')+'</h2><p>'+t(l,'完成写真がきれいなだけでは、自分に合うキットか判断できません。作りたいもの、必要な作業環境、セット外の道具を先に比べてみましょう。','A beautiful finished photograph does not tell you whether a kit suits you. Compare what you want to make, the workspace and the tools not supplied before buying.')+'</p><ul class="guide-first">'+cards+'</ul></section>';
}
function collectionGuide(l,k){
 const data=guideData[k],slugs=all.filter(s=>catalog[s][0]===k), intent=collectionIntents[k];
 const title=intent?t(l,j(intent.title,l)+slugs.length+'選｜初心者の始め方',slugs.length+' '+j(intent.title,l)+': Where to Start'):j(data.title,l);
 const desc=intent?t(l,slugs.length+'の趣味を紹介。'+j(intent.examples,l),j(intent.examples,l)+' Browse '+slugs.length+' hobbies and their guides.'):j(data.desc,l);
 const starterInGroup=starterRoutes.filter(r=>catalog[r.slug][0]===k);
 const sampleOrder=[...new Set([...starterInGroup.map(r=>r.slug),...data.order])].slice(0,3);
 const sampleRows=sampleOrder.map(s=>{
  const r=starterInGroup.find(x=>x.slug===s);
  return '<li><a href="'+itemUrl(l,s)+'">'+E(j(items.get(s)[1],l))+'</a><span>'+E(r?j(r.first,l)+' '+j(r.check,l):j(items.get(s)[2],l))+'</span>'+(r?.guide&&columnTopics[s]?.articles[r.guide]?'<a href="'+url(l,columnPath(s,r.guide))+'">'+t(l,'詳しい始め方・選び方','Getting-started guide')+' ↗</a>':'')+'</li>';
 }).join('');
 const order=[...new Set([...data.order,...slugs])].filter(s=>slugs.includes(s));
 const key='collections/'+k+'/', canonical=origin+guideUrl(l,k), name=t(l,'趣味図鑑','Collection');
 const list=order.map((s,i)=>({'@type':'ListItem',position:i+1,url:origin+itemUrl(l,s),name:j(items.get(s)[1],l)}));
 const schema={'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name: title,description:desc,url:canonical,inLanguage:l,mainEntity:{'@type':'ItemList',itemListElement:list}},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name,item:origin+url(l)},{'@type':'ListItem',position:2,name:title,item:canonical}]}]};
 const bodyExtras=k==='body'?bodyIntentBlock(l,{name:s=>j(items.get(s)[1],l),url:p=>url(l,p),guideExists:(s,key)=>Boolean(columnTopics[s]?.articles[key]),image:s=>activeEntryPhoto(l,s),credit:()=>photoSources(l,Object.values(activeEntryMedia))}):'';
 const body='<section class="section utility collection-guide"><nav class="crumb" aria-label="'+t(l,'パンくず','Breadcrumb')+'"><a href="'+url(l)+'#index">'+name+'</a> / '+E(title)+'</nav><span class="eyebrow">THE FIELD GUIDE</span><h1>'+E(title)+'</h1><p class="intro">'+E(desc)+'</p><p>'+E(j(data.lead,l))+'</p>'+bodyExtras+(k==='object'?objectPurchaseBlock(l):'')+'<h2>'+t(l,'最初に試すなら','Where to start')+'</h2><ul class="guide-first">'+sampleRows+'</ul><p><a class="text-link" href="'+url(l,'start/#hobby-finder')+'">'+t(l,'場所・費用・時間で自分に合う趣味を探す','Find a hobby by setting, budget and time')+' ↗</a></p><h2>'+t(l,'この展示室の趣味','Hobbies in this collection')+'</h2><div class="grid">'+order.map(s=>card(l,s,all.indexOf(s))).join('')+'</div>'+collectionColumns(l,k)+'<h2>'+t(l,'ほかの分野も見る','Explore another subject')+'</h2>'+guideLinks(l)+'</section>';
 return shell(l,key,title+' | HIDDEN WORLDS',desc,body,{image:data.order[0],schema,lab:k==='body'?'home-intent':null});
}
const exhibitPhoto=(l,name,alt,attrs='')=>{
 const file=name+'.webp', size=localMediaSize(file);
 const geometry=size?' width="'+size[0]+'" height="'+size[1]+'"':'';
 return '<img src="/assets/'+file+'" alt="'+E(j(alt,l))+'"'+geometry+' decoding="async" '+attrs+'>';
};
function homeEssay(l){
 const c=essay.chapters[1];
 const cards=essay.homeCards.map(([n,h,p,slug])=>'<article><span class="eyebrow">'+n+'</span><h3>'+E(j(h,l))+'</h3><p>'+E(j(p,l))+'</p><a href="'+itemUrl(l,slug)+'">'+E(j(items.get(slug)[1],l))+' ↗</a></article>').join('');
 return '<section class="section opening-essay" id="new-world" aria-labelledby="new-world-title"><div class="essay-home-grid"><div><span class="eyebrow">THE EDITOR’S LETTER</span><h2 id="new-world-title">'+E(j(essay.heading,l))+'</h2><p>'+E(j(essay.deck,l))+'</p><a class="text-link" href="'+url(l,essayPath)+'">'+t(l,'趣味が日常を変える話を読む','Read how a hobby changes everyday life')+' ↗</a></div><figure>'+exhibitPhoto(l,c.img,c.alt,'loading="lazy"')+'</figure></div><div class="essay-home-cards">'+cards+'</div></section>';
}
function essayPage(l){
 const title=j(essay.title,l), desc=j(essay.deck,l), canonical=origin+url(l,essayPath);
 const chapters=essay.chapters.map((c,i)=>'<section class="essay-chapter" id="'+c.k+'"><span class="eyebrow">0'+(i+1)+' / '+E(c.k.toUpperCase())+'</span><h2>'+E(j(c.h,l))+'</h2><figure>'+exhibitPhoto(l,c.img,c.alt,'loading="lazy"')+'</figure>'+c.paragraphs.map(p=>'<p>'+E(j(p,l))+'</p>').join('')+'<ul class="essay-links">'+c.links.map(([ja,en,href])=>'<li><a href="'+url(l,href.slice(1))+'">'+E(t(l,ja,en))+' ↗</a></li>').join('')+'</ul></section>').join('');
 const body='<article class="section utility narrow opening-feature"><nav class="crumb" aria-label="'+t(l,'パンくず','Breadcrumb')+'"><a href="'+url(l)+'#new-world">'+t(l,'HIDDEN WORLDS トップ','HIDDEN WORLDS home')+'</a></nav><span class="eyebrow">THE EDITOR’S LETTER</span><h1>'+E(j(essay.heading,l))+'</h1><p class="intro">'+E(desc)+'</p>'+chapters+'<p class="essay-ending">'+E(j(essay.closing,l))+'</p><a class="text-link" href="'+url(l)+'#index">'+t(l,all.length+'の趣味から、気になる世界を探す','Find your next world among '+all.length+' hobbies')+' ↗</a></article>';
 const schema={'@context':'https://schema.org','@type':'Article',headline:j(essay.heading,l),description:desc,image:origin+'/assets/book-nook-variant-2.webp',inLanguage:l,mainEntityOfPage:canonical,author:{'@type':'Organization',name:'HIDDEN WORLDS'},publisher:{'@type':'Organization',name:'HIDDEN WORLDS'}};
 return shell(l,essayPath,title+' | HIDDEN WORLDS',desc,body,{image:'book-nook',schema});
}
// A few editorial first-buy questions with static HTML links, not an
// additional catalogue. Every choice already has a dedicated article.
function homeBuyingLinks(l){
 const entries=[
 ['moss-terrarium','containers',['苔テラリウム：最初の容器・キット選び','Moss terrarium: choose the first container and kit']],
 ['book-nook','kit-selection',['ブックヌック：組立キットの選び方','Book nook: how to choose a kit']],
 ['birdwatching','binoculars-magnification',['野鳥観察：双眼鏡の倍率・口径を比較','Birdwatching: compare binocular magnification and size']],
 ['urban-night-photography','night-camera-gear',['夜景・長時間露光：カメラと三脚の選び方','Night photography: choose a camera and tripod']],
 ['calisthenics','first-equipment',['自重トレーニング：初心者に必要な道具','Calisthenics: choosing first equipment']]
 ];
 return '<section id="first-buying-guides"><h2>'+t(l,'始めたい趣味が決まったら、道具の選び方へ','Ready to begin? Choose the right first equipment')+'</h2><p>'+t(l,'初めての購入で困りやすい寸法・仕様・安全・予算を、具体的な5つの入門記事から確認できます。','Five practical buying guides cover the dimensions, compatibility, safety and costs that matter before your first purchase.')+'</p><div class="hi-entry">'+entries.map(([s,key,label])=>{if(!columnTopics[s]?.articles[key])throw Error('Missing home buying guide '+s+'/'+key);return '<a href="'+url(l,columnPath(s,key))+'">'+E(j(label,l))+' ↗</a>';}).join('')+'<a href="'+url(l,'start/#before-buying')+'">'+t(l,'最初の道具14趣味：買うもの・後回しを比較','Compare first purchases for 14 hobbies')+' ↗</a></div></section>';
}
function home(l){
 const newest=potential.length||newExhibits.length;
 const tags=(newest?'<button type="button" class="chip" data-filter="new" aria-pressed="false">'+t(l,'新着 '+newest,'New · '+newest)+'</button>':'')+['paper','textile','object'].map(k=>'<button type="button" class="chip" data-filter="'+k+'" aria-pressed="false">'+E(j(groups[k],l))+'</button>').join('');
 const help='<details class="world-guide-details"><summary>'+t(l,'分野別の詳しいガイド','More detailed subject guides')+'</summary>'+guideLinks(l)+'</details>';
 return shell(l,'',homeTitle(l),descr(l),mixHero(l,all.length)+worldJump(l)+( '<nav class="film-library-banner home-entry" aria-label="'+t(l,'趣味の見つけ方','Ways to find a hobby')+'"><a href="'+url(l,'start/')+'">'+t(l,'自分に合う趣味探し','Find a hobby that fits')+' <span aria-hidden="true">↗</span></a><a href="'+url(l,'watch/')+'">'+t(l,'映像で魅力を体験','Explore through film')+' <span aria-hidden="true">↗</span></a><a href="'+url(l,'hobbies/marbling/')+'#marble-atelier">'+t(l,'指で描く、私の一枚','Create your own artwork')+' <span aria-hidden="true">↗</span></a><a href="'+url(l,'learn/')+'">'+t(l,'仕組み・歴史・道具','History, how things work & gear')+' <span aria-hidden="true">↗</span></a></nav><div class="museum-strip"><span><strong>'+all.length+'</strong> '+t(l,'の趣味','HOBBIES')+'</span><span><strong>'+String(worlds.length).padStart(2,'0')+'</strong> '+t(l,'の世界','WORLDS')+'</span><span><strong>JA / EN</strong> '+t(l,'日英で読める','BILINGUAL')+'</span></div>'+futureDiscovery(l)+'<nav class="section search-entry-paths" aria-label="'+t(l,'生活に合う趣味を探す','Find a hobby to fit your life')+'"><h2>'+t(l,'大人におすすめの趣味を、暮らしから探す','Hobby ideas for the way you live')+'</h2><p>'+t(l,'必要な場所、道具の費用、一人から始められるか。自分の生活に合う入口から、気になる趣味を比べてみよう。','Consider space, equipment costs and whether you want to start alone. Compare hobbies that fit the life you lead.')+'</p><div class="hi-entry"><a href="'+url(l,'start/at-home/')+'">'+t(l,'家でできる趣味12選','12 hobbies to do at home')+' ↗</a><a href="'+url(l,'start/low-cost/')+'">'+t(l,'お金のかからない趣味12選','12 low-cost hobbies')+' ↗</a><a href="'+url(l,'collections/body/')+'#first-active">'+t(l,'大人の運動・筋トレ趣味','Fitness hobbies for adults')+' ↗</a><a href="'+url(l,'start/with-others/')+'">'+t(l,'友達ができる趣味・一人参加の始め方','Hobbies for meeting people')+' ↗</a><a href="'+url(l,'start/')+'#hobby-finder">'+t(l,'趣味の見つけ方：'+starterRoutes.length+'の体験を比較','Find a hobby: compare '+starterRoutes.length+' experiences')+' ↗</a><a href="'+url(l,'learn/')+'#hobby-checklist">'+t(l,'趣味一覧132選・無料チェックリスト','132 hobbies: free checklist')+' ↗</a></div>'+homeBuyingLinks(l)+'</nav><section class="section index" id="index" aria-labelledby="directory"><div class="section-heading"><span class="eyebrow">01 / THE COLLECTION</span><h2 id="directory">'+t(l,all.length+'の趣味一覧','Explore all '+all.length+' hobbies')+'</h2><p>'+t(l,'身につける技、つくる作品、広がる教養。まずは気になる世界を選んでください。','New skills, things to create, ideas to explore. Start by choosing a world.')+'</p></div><div class="filter-box collection-controls" data-controls hidden>'+worldPortals(l)+discoveryGoals(l)+'<label for="find" class="sr">'+t(l,'趣味を検索','Search hobbies')+'</label><div class="find-box"><span aria-hidden="true">⌕</span><input id="find" type="search" placeholder="'+t(l,'苔、筋トレ、忍者、記憶術…','Moss, calisthenics, ninja, memory…')+'"></div><details class="advanced-filters"><summary>'+t(l,'さらに絞り込む','More filters')+'</summary><div class="filters">'+tags+'<button type="button" class="chip easy" id="easy" aria-pressed="false">'+t(l,'入門向け','Beginner-friendly')+'</button></div></details><p id="results" aria-live="polite"></p></div><div class="grid" id="grid">'+homeOrder.map(s=>card(l,s,all.indexOf(s))).join('')+'</div><p id="empty" hidden>'+t(l,'該当する展示がありません。目的や検索語を変えてみてください。','No matches. Try another purpose or search term.')+'</p>'+help+'</section>'+homeEssay(l)+'<section class="section closing"><span class="eyebrow">YOUR NEXT WORLD</span><h2>'+t(l,'ひとつの興味から、世界は広がる。','One interest can open another world.')+'</h2><p>'+t(l,'作品をつくる。身体を磨く。知らない文化と出会う。自分が面白いと思うものから始めよう。','Make something, explore movement or encounter a new culture. Begin with what sparks your interest.')+'</p><a class="text-link" href="'+url(l,'start/')+'">'+t(l,worlds.length+'つの世界への入り方','Find your way into '+worlds.length+' worlds')+' ↗</a></section>'+mixCredits(l)),{imageFile:'pop-backdrop-jp-ensemble-1600.webp'});
}
// A small, relevant shortlist on purchase-intent guide articles. No new
// tracking links: use only the exact same reviewed official link as the exhibit.
const guideGearMap={
 'moss-terrarium':['containers',[0,1]],'book-nook':['kit-selection',[0,1]],
 'mountain-biking':['first-mtb-gear',[0,1]],'kayaking':['kayak-first-day',[0,1]],
 'stand-up-paddleboarding':['sup-gear-safety',[2,4]],'snowboarding':['first-snowboard-trip',[0,2]],
 'skateboarding':['first-skateboard',[1,2]],
 'birdwatching':['binoculars-magnification',[0,1]],'wheel-pottery':['wheel-pottery-first-tools',[0,1]],'calligraphy-brush':['brush-first-set',[0,2]],
 'analog-film-photography':['used-film-camera-choosing',[0,1]],'urban-night-photography':['night-camera-gear',[1,3]],'model-railways':['railway-starter-kit',[0,2]],
 'mechanical-keyboards':['keyboard-beginner-buying',[0,1]],'indoor-rc-drift':['rc-drift-rtr-first',[0,1]],'bonsai':['bonsai-first-tree-gear',[0,1]],
 'lunar-observing':['moon-binoculars-telescope',[0,1]],'insect-macro-photography':['insect-macro-first-gear',[0,1]],'fountain-pen-collecting':['first-fountain-pen-set',[0,1]],
 'visible-mending':['choose-material',[1,4]],'speedcubing':['speedcubing-buy-first-cube',[0,1]],'chess':['chess-choosing',[0,1]],
 'bismuth-crystals':['specimen-cabinet',[0,1]],'paper-clay-miniatures':['small-pear',[0,1]],
 'wire-sculpture':['wire-and-pliers',[0,3]],'stereoscopy':['viewer-and-cards',[0,2]],
 'intaglio-drypoint':['plate-choice',[0,1]],'soroban':['soroban-first-abacus-selection',[0,3]],
 'loom-weaving':['choose-first-loom',[0,1]],'kumihimo':['disk-or-stand',[0,1]],
 'table-magic':['table-magic-first-props',[0,1]],'dorset-button':['choose-ring-and-thread',[0,1]],
 'memory-palace':['memory-palace-choosing',[0,1]],'perfumery':['perfumery-choosing',[0,1]],
 'bookbinding':['pamphlet-workshop',[0,2]],'leaf-printing':['first-rubbing',[0,1]],
 'quilling':['coil-basics',[0,1]],'rc-crawling':['first-obstacle',[1,3]],
 'tangram-design':['read-outline',[0,2]],'pressed-flower':['first-press',[0,1]],
 'miniature-landscape':['texture-scale',[0,4]],
 'fluorescent-minerals':['museum-viewing',[0,4]],'kokedama':['watering-record',[1,2]],
 'paper-cutting':['layered-shadows',[1,4]],
 'calisthenics':['first-equipment',[0,3]],'street-dance':['dance-first-class',[0,1]],'surfing':['surf-lesson-equipment',[0,2]],
 'botanical-drawing':['first-leaf',[0,1]],'suminagashi':['first-rings',[0,1]],'letterpress':['paper-choice',[0,1]],
 'marbling':['kit-check',[0,2]],'motorcycle-gymkhana':['novice-event',[0,1]],
 'stamp-carving':['first-tools',[0,1]],'dip-pen-lettering':['first-nib-and-ink',[0,1]],
 'sashiko':['choose-needle-thread',[0,1]],'origami-tessellation':['choose-grid',[0,1]],'bouldering':['first-gym-shoes',[0,1]],
 'kettlebell-sport':['choose-a-bell',[0,1]],'hand-balancing':['getting-started',[0,1]],'slacklining':['getting-started',[0,1]]
};
const extraGuideGear={
 'ikebana':[0,1],'orchid-display':[0,1],'miniature-dollhouse':[1,0],'stained-glass':[2,4],
 'crochet-amigurumi':[0,1],'needle-felting':[0,1],'macrame':[0,1],'watch-collecting':[0,1],
 'coin-collecting':[0,1],'disc-golf':[0,1],'bicycle-trials':[0,1],'kite-flying':[0,2],
 // Each follows the third field-note article's actual purchase decision.
 'alpine-plant-growing':[0,4],'cloud-spotting':[0,1],'kusamono':[0,1],'landscape-nature-journaling':[0,3],
 'mushroom-photography':[0,1],'rock-gardening':[1,3],'succulent-arranging':[0,4],'tide-pooling':[0,2],
 'asemic-writing':[0,4],'collage-art':[0,1],'flipbook-animation':[0,1],'paper-making':[0,3],
 'paper-model-making':[2,1],'pastel-drawing':[4,3],'pop-up-paper':[2,1],'relief-linocut':[3,1],
 'urban-sketching':[0,1],'watercolor-sketchbook':[2,1],'woodblock-printing':[2,1],'zine-making':[0,1],
 'basket-weaving':[0,4],'block-print-textile':[0,1],'bobbin-lace':[0,4],'cross-stitch':[0,4],
 'natural-indigo':[0,1],'quilting':[0,1],'shibori':[0,4],'tablet-weaving':[0,1],'tapestry-weaving':[0,1],'tatting':[0,1],
 'ceramics-handbuilding':[0,4],'model-sailing-ships':[0,3],'mosaic-art':[0,3],'terracotta-figurines':[4,1],
 'wooden-marquetry':[3,4],'woodturning':[2,3],'fountain-pen-ink-swatches':[0,1],
 'kaleidoscope-collecting':[0,2],'sundial-observation':[0,1],'fingerboarding':[0,3],'yo-yo-tricks':[0,1]
};
// Extra established routes keep their existing companion guide shortlists intact.
const secondaryGuideGear={'suminagashi/paper-tested':[1,3],'letterpress/type-and-plates':[1,3],'bookbinding/accordion-layout':[3,4],'marbling/combed-patterns':[1,2],
 'leaf-printing/pick-leaves':[0,1],'leaf-printing/two-tone':[0,1],'rc-crawling/two-player':[1,3],
 'kayaking/paddling-world':[0,4],'botanical-drawing/two-leaves':[1,2],
 'suminagashi/drift-pattern':[1,4],'miniature-landscape/path-depth':[3,4],
 'skateboarding/street-and-park':[1,2],'soroban/soroban-history-japan':[0,3],'snowboarding/snowboard-disciplines':[1,2],
 'botanical-drawing/pencil-to-color':[0,1],'bookbinding/stab-vs-pamphlet':[0,2],'quilling/miniature-bowl':[0,3],
 'tangram-design/make-a-puzzle':[0,1],'dip-pen-lettering/pointed-vs-broad':[1,2],'kokedama/shelf-light':[2,3],
 'quilling/paper-edge-letter':[0,4],'pressed-flower/framing':[2,3],'mountain-biking/mtb-disciplines':[0,1],
 'paper-cutting/folded-symmetry':[0,1],'origami-tessellation/backlit-folds':[3,4],'marbling/ebru-and-stone':[0,4],
 'tangram-design/seven-pieces':[0,2],'stereoscopy/pair-alignment':[1,4],
 'pressed-flower/specimen-label':[3,4],'paper-cutting/portrait-profile':[0,1],'skateboarding/skateboard-parts':[0,1],
 'stamp-carving/patchy-prints':[1,2],'dip-pen-lettering/ink-flow':[1,3],'kayaking/kayak-canoe':[0,2],
 'paper-clay-miniatures/cracks-and-detail':[0,1],'origami-tessellation/first-twist':[0,1],'speedcubing/speedcubing-piece-mechanics':[0,2],
 'paper-clay-miniatures/air-dry':[0,1],'wire-sculpture/wall-or-standing':[0,1],
 'pinhole-camera/upside-down-image':[0,1],'pinhole-camera/dim-or-blurry':[0,1],'pinhole-camera/viewer-or-film':[0,3],
 'world-mythology/mythology-first-book':[0,1],'soroban/soroban-carry-explained':[0,1],'stand-up-paddleboarding/board-and-water':[2,3],'stamp-carving/mirror-image':[1,4],
 'visible-mending/lifting-patch':[0,4],'kumihimo/uneven-braid':[1,2],'temari/fix-off-center-pattern':[2,4],
 'loom-weaving/edges-pull-in':[1,4],'dorset-button/off-center-spokes':[0,1],'letterpress/raised-type':[0,1],
 'stereoscopy/depth-from-two-views':[0,2],'nalbinding/first-needle-yarn':[0,1],'nalbinding/tight-loops':[2,4],
 'visible-mending/patch-or-darn':[0,1],'loom-weaving/plain-weave-or-twill':[1,4],
 'temari/choose-base-thread':[0,1],'kumihimo/round-flat-square':[0,1],'sashiko/stitch-and-boro':[0,1],
 'intaglio-drypoint/velvety-line':[1,3],
 'world-mythology/mythology-objects-across-cultures':[1,3],'world-mythology/mythology-reading-symbols':[1,2],
 'ninja-history/iga-koka-regional-history':[1,2],'ninja-history/museum-reading-list':[0,3],
 'sashiko/puckering':[1,2],'temari/how-divisions-work':[2,4]};
function guideGearSection(l,s,key){
 const secondary=secondaryGuideGear[s+'/'+key];
 const mapped=secondary?[key,secondary]:guideGearMap[s]||(extraGuideGear[s]&&columnTopics[s]?[Object.keys(columnTopics[s].articles).at(-1),extraGuideGear[s]]:null);
 if(!mapped||mapped[0]!==key)return '';
 const list=mapped[1].map(i=>reviewedGear[s][i]);const cards=list.map(v=>{
  const label=t(l,'楽天市場で比較する','Compare on Rakuten Japan'),name=j(v.name,l);
  const link=affiliateConfigured?v.href:null;
  let href='https://search.rakuten.co.jp/search/mall/'+encodeURIComponent(v.keyword)+'/';
  if(link){const u=new URL(link),dest=new URL(u.searchParams.get('pc'));if(u.protocol!=='https:'||u.hostname!=='hb.afl.rakuten.co.jp'||!u.pathname.endsWith('_RTLink169759')||dest.hostname!=='search.rakuten.co.jp'||decodeURIComponent(dest.pathname.split('/').at(-2))!==v.keyword)throw Error('Unverified guide gear destination '+s);href=u.href;}
  return '<article><h3>'+E(name)+'</h3><p>'+E(j(v.reason,l))+'</p><a href="'+E(href)+'" target="_blank" rel="'+(link?'sponsored ':'')+'noopener noreferrer" aria-label="'+E(label+t(l,'：',': ')+name+t(l,'（新しいタブ）',' (new tab)'))+'">'+label+' ↗</a></article>';
 }).join('');
 return '<section class="guide-gear" data-guide-gear="'+s+'" id="guide-gear"><span class="eyebrow">MAKE IT REAL</span><h2>'+t(l,'道具を選ぶときに見るポイント','What to look for in your gear')+'</h2><p>'+t(l,'使う場面に合う道具かを比較してみましょう。価格と仕様は販売ページで確認できます。','Compare the supplies against what you actually want to do. Check prices and specifications with the seller.')+'</p>'+(l==='en'&&affiliateConfigured&&list.some(v=>v.href)?'<p class="paid-links-note">Paid links · Overseas shipping is not verified.</p>':'')+'<div>'+cards+'</div></section>';
}
function reviewedCards(l,s){
 const list=reviewedGear[s];if(!list||list.length!==5)throw Error('Five relevant gear selections required: '+s);
 const paid=[],ordinary=[];
 for(const [i,v] of list.entries()){
  const link=affiliateConfigured?v.href:null;
  let href='https://search.rakuten.co.jp/search/mall/'+encodeURIComponent(v.keyword)+'/';
  if(link){const u=new URL(link), dest=new URL(u.searchParams.get('pc'));if(u.protocol!=='https:'||u.hostname!=='hb.afl.rakuten.co.jp'||!u.pathname.endsWith('_RTLink169759')||dest.hostname!=='search.rakuten.co.jp'||decodeURIComponent(dest.pathname.split('/').at(-2))!==v.keyword)throw Error('Unverified affiliate destination: '+s+' '+v.keyword);href=u.href;}
  const reason=j(v.reason,l),label=t(l,'楽天市場で見る','View on Rakuten Japan'),name=j(v.name,l);
  (link?paid:ordinary).push('<li class="kit-with-advice" data-gear-index="'+i+'"><span class="kit-number">'+String(i+1).padStart(2,'0')+'</span><strong>'+E(name)+'</strong>'+(reason?'<span class="kit-advice">'+E(reason)+'</span>':'')+'<a href="'+E(href)+'" target="_blank" rel="'+(link?'sponsored ':'')+'noopener noreferrer" aria-label="'+E(label+t(l,'：',': ')+name+t(l,'（新しいタブ）',' (new tab)'))+'">'+label+' ↗</a></li>');
 }
 return {paid,ordinary};
}
function productList(l,s,row){
 const {paid,ordinary}=reviewedCards(l,s);
 const n=queryNotes[s];
 const steps='<ol class="steps">'+row[5].map(a=>'<li>'+E(j(a,l))+'</li>').join('')+'</ol>';
 const start=n?'<div class="how-to"><h3>'+E(j(n.title,l))+'</h3><p>'+E(j(n.lead,l))+'</p>'+steps+'<p>'+E(j(n.extra,l))+'</p></div>':'<details class="quick-start"><summary>'+t(l,'はじめて試すときのポイント','Quick start tips')+'</summary>'+steps+'</details>';
 return '<section id="gear" class="gear"><span class="eyebrow">03 / TOOLKIT</span><h2>'+t(l,'道具の選び方','Choosing tools')+'</h2><p>'+t(l,'価格・送料・対応機種・セット内容は販売ページで確認できます。','Check price, delivery, compatibility and kit contents on Rakuten Japan. Overseas shipping is not verified.')+'</p>'+start+(row[7]?'<p class="safety">'+E(j(row[7],l))+'</p>':'')+(pilot[s]?'<div class="compare">'+pilot[s].map(x=>'<div><h3>'+E(j(x,l))+'</h3><p>'+E(j(x.slice(2),l))+'</p></div>').join('')+'</div>':'')+(paid.length?(l==='en'?'<p class="paid-links-note">Paid links</p>':'')+'<ul class="kit-list">'+paid.join('')+'</ul>':'')+(ordinary.length?(paid.length?'<p class="standard-notice">'+t(l,'通常の楽天市場検索','Regular Rakuten Japan search')+'</p>':'')+'<ul class="kit-list">'+ordinary.join('')+'</ul>':'')+'</section>';
}
function story(l,s,r,seen=new Set()){
 const note=notes[s], galleryText=galleries[s], jp=l==='ja';
 const eyebrow=(a)=>'<span class="eyebrow">'+a+'</span>';
 const opening=openings[s].map(pair=>'<p>'+E(j(pair,l))+'</p>').join('');
 const changes='<div class="life-benefits" aria-labelledby="life-benefits-title"><h3 id="life-benefits-title">'+t(l,'始めると、どう変わる？','What changes when you start?')+'</h3><div class="benefit-items">'+benefits[s].map(b=>'<div class="benefit-item"><h4>'+E(j(b,l))+'</h4><p>'+E(b[jp?2:3])+'</p></div>').join('')+'</div></div>';
 const alt=extraPhotoAlt(l,s),extra=alt&&artExt(s,'observation')&&!seen.has(s+'-observation.webp')?'<div class="exhibit-photo-extra"><h3>'+E(extraPhotoTitle(l,s))+'</h3><a href="/assets/'+s+'-observation.webp"><img src="/assets/'+s+'-observation.webp" alt="'+E(alt)+'" width="1200" height="800" loading="lazy" decoding="async"></a></div>':'';
 const uvExtra=s==='fluorescent-minerals'&&artExt(s,'macro-extra')&&!seen.has(s+'-macro-extra.webp')?'<div class="exhibit-photo-extra"><h3>'+t(l,'色の境目を、写真でもう一枚','Where two colours meet')+'</h3><a href="/assets/fluorescent-minerals-macro-extra.webp"><img src="/assets/fluorescent-minerals-macro-extra.webp" alt="'+t(l,'緑と橙の発光を表現した蛍光鉱物の展示イメージ','An editorial image of a fluorescent mineral with green and orange areas')+'" width="1200" height="800" loading="lazy"></a></div>':'';
 const gallery=galleryText?['room','making'].filter(k=>artExt(s,k)&&!seen.has(s+'-'+k+'.webp')).map(k=>'<figure><a class="variant-photo" href="/assets/'+s+'-'+k+'.webp"><img src="/assets/'+s+'-'+k+'.webp" alt="'+E(j(galleryText[k],l))+'" width="960" height="640" loading="lazy" decoding="async"></a></figure>').join(''):'';
 return '<section id="story">'+eyebrow('01 / THE STORY')+'<h2>'+t(l,'何が面白い？','What makes it interesting?')+'</h2><div class="story-opening">'+opening+'</div>'+(gallery?'<div class="detail-gallery">'+gallery+'</div>':'')+extra+uvExtra+changes+'<div class="look-closer">'+eyebrow(t(l,'ここに注目','LOOK CLOSER'))+'<h3>'+E(note[jp?0:1])+'</h3><p>'+E(note[jp?2:3])+'</p></div><div class="context-note">'+eyebrow(t(l,'背景を知る','THE BACKSTORY'))+'<p>'+E(j(r[3],l))+'</p>'+(r[8]?'<p class="source"><a href="'+E(r[8])+'" target="_blank" rel="noopener noreferrer">'+t(l,'参考資料を読む','Read the reference')+' ↗</a></p>':'')+'</div></section>';
}
function variations(l,s,r){
 let variants=r[4].map((a,i)=>{
  const size='variant-'+(i+1), has=artExt(s,size), name=j(a,l);
  const alt=j(variantAlts[s]?.[i],l)||t(l,j(r[1],l)+'のバリエーション「'+name+'」の作例',name+' example of '+j(r[1],l));
  return {name, image:has?'<a class="variant-photo" href="/assets/'+s+'-'+size+'.webp"><img src="/assets/'+s+'-'+size+'.webp" alt="'+E(alt)+'" width="960" height="640" loading="lazy" decoding="async"></a>':''};
 });
 if(expansionSlugs.has(s))variants=variants.filter(v=>v.image);
 if(!variants.length)return '';
 return '<section id="styles"><span class="eyebrow">02 / THE VARIATIONS</span><h2>'+t(l,'どんな種類がある？','Ways to explore it')+'</h2><ul class="variants count-'+variants.length+'">'+variants.map(v=>'<li'+(v.image?'':' class="variant-text"')+'>'+v.image+'<span>'+E(v.name)+'</span></li>').join('')+'</ul></section>';
}
const fieldPlates=JSON.parse(fs.readFileSync(path.join(root,'src/field-plates.json'),'utf8'));
function fieldPlate(slug,l){
 const p=fieldPlates[slug];
 if(!p)return '';
 const file='/assets/field-'+slug+'.webp';
 const license=p.licenseUrl?'<a href="'+E(p.licenseUrl)+'">'+E(p.license)+'</a>':E(p.license);
 return `<div class="field-plate">
  <a href="${file}" class="variant-photo"><img src="${file}" width="${p.width}" height="${p.height}" alt="${E(j(p.alt,l))}" loading="lazy" decoding="async"></a>
  <div><span class="eyebrow">${t(l,'実物資料 ・ タップで拡大','FROM THE ARCHIVE · TAP TO ENLARGE')}</span>
  <h3>${E(j(p.alt,l))}</h3><p>${E(j(p.note,l))}</p>
  <small><a href="${E(p.sourceUrl)}">${E(p.author||'Wikimedia Commons')}</a> · ${license} · ${t(l,'縮小・WebP変換','Resized and converted to WebP')}</small></div></div>`;
}
function workshop(slug,lang){
 const matches=Object.entries(studios).map(([key,render])=>[key,render(slug,lang)]).filter(([,html])=>html);
 if(matches.length>1)throw Error('Duplicate workshop: '+slug);
 if(!matches.length)return {jump:'',panel:'',lab:null};
 const [[key,html]]=matches;
 return {
  jump:'<a class="studio-jump" href="#hands-on">'+t(lang,'手を動かして試す','Try it yourself')+' ↓</a>',
  panel:'<div id="hands-on">'+(slug==='marbling'?marbleAtelier(lang):p0Motion(lang,slug)||(slug==='miniature-landscape'?motionPanel(lang,slug)+html:(slug==='collage-art'?collageStudio(lang):depthExhibit(lang,slug))||motionPanel(lang,slug)||(slug==='pinhole-camera'?pinholePanel(lang):html)))+'</div>',
  lab:'studio-'+key
 };
}
function potentialDetail(l,x){
 const s=x.slug, g=x.category, p='hobbies/'+s+'/', name=j(x.name,l), desc=j(x.intro,l), title=name+t(l,'の魅力と始め方｜新しい趣味',' : What It Is & How to Begin')+' | HIDDEN WORLDS';
 const caption=im=>'<small class="potential-credit"><a href="'+E(im.sourceUrl)+'">'+E(im.author)+'</a> · '+(im.licenseUrl?'<a href="'+E(im.licenseUrl)+'">'+E(im.license)+'</a>':E(im.license))+' · '+t(l,'縮小・WebP変換','Resized / WebP')+'</small>';
 const plate=(im,hero=false)=>'<figure class="potential-plate"><a class="variant-photo" href="/assets/'+E(im.file)+'"><img src="/assets/'+E(im.file)+'" alt="'+E(j(im.alt,l))+'" '+(hero?'fetchpriority="high"':'loading="lazy"')+' decoding="async"></a>'+caption(im)+'</figure>';
 const guide=guideUrl(l,g);
 const related=all.filter(y=>y!==s&&catalog[y][0]===g).slice(0,3);
 const {paid,ordinary}=reviewedCards(l,s);
 const gear=paid.join('')+ordinary.join('');
 const labHtml=distinctLab(s,sportP1(l,s)||p0Motion(l,s)||motionPanel(l,s)||j(photoLabs[s]||x.lab,l),x.images,l);
 const labFiles=imageRefs(labHtml),typeFiles=new Set(x.types.map(v=>v.image));
 const preferredHero={"ninja-history":"ninja-castle-new.webp","slacklining":"slackline-hero-new.webp","stone-lifting":"stone-hero-new.webp","hema-history":"hema-armor-new.webp"}[s];
 const heroPhoto=x.images.find(im=>im.file===preferredHero&&!labFiles.has(im.file)&&!typeFiles.has(im.file))||x.images.find(im=>!labFiles.has(im.file)&&!typeFiles.has(im.file))||x.images[0];
 const storyPhotos=x.images.filter(im=>im.file!==heroPhoto.file&&!labFiles.has(im.file)&&!typeFiles.has(im.file));
 const hero='<section class="section potential-opening" data-atlas-opening="'+s+'"><nav class="crumb"><a href="'+url(l)+'#index">'+t(l,'趣味図鑑','Collection')+'</a> / <a href="'+guide+'">'+tag(s,l)+'</a></nav><div class="potential-mast"><div><span class="eyebrow">N° '+String(all.indexOf(s)+1).padStart(3,'0')+' / '+E(groups[g][1].toUpperCase())+'</span><h1>'+E(name)+'</h1><p class="exhibit-definition">'+E(desc)+'</p></div>'+plate(heroPhoto,true)+'</div></section>';
 const stories='<section id="story" class="section potential-story"><span class="eyebrow">01 / THE STORY</span><h2>'+t(l,'始めたら、世界がどう変わる？','How might your world change?')+'</h2><p class="intro">'+E(j(x.story,l))+'</p>'+(storyPhotos.length?'<div class="potential-photo-grid">'+storyPhotos.map(im=>plate(im)).join('')+'</div>':'')+'<h3>'+t(l,'歴史と背景','History & context')+'</h3><p>'+E(j(x.history,l))+'</p></section>';
 const freshTypes=x.types.filter(v=>!labFiles.has(v.image)&&v.image!==heroPhoto.file);
 const styles=freshTypes.length?'<section id="styles" class="section potential-varieties"><h2>'+t(l,'どんな種類がある？','Ways to explore')+'</h2><div class="potential-type-grid">'+freshTypes.map(v=>'<article><a class="variant-photo" href="/assets/'+E(v.image)+'"><img src="/assets/'+E(v.image)+'" alt="'+E(j(v.name,l))+'" loading="lazy" decoding="async"></a><h3>'+E(j(v.name,l))+'</h3><p>'+E(j(v.description,l))+'</p></article>').join('')+'</div></section>':'<span id="styles" class="legacy-exhibit-anchor" aria-hidden="true"></span>';

 const toolkit='<section class="section potential-toolkit" id="gear"><span class="eyebrow">03 / TOOLKIT</span><h2>'+t(l,'はじめ方・道具の選び方','Getting started & choosing tools')+'</h2><p>'+t(l,'初めてなら見学や入門講座から。道具は目的と使用条件に合わせて選びましょう。価格・仕様・送料は販売ページで確認してください。','Begin with observation or an introductory class where appropriate. Choose tools for the activity and check the seller’s specifications, price and shipping.')+'</p>'+(l==='en'&&paid.length?'<p class="paid-links-note">Paid links · Overseas shipping is not verified.</p>':'')+'<ul class="kit-list">'+gear+'</ul></section>';
 const photoCredits='<details class="potential-photo-credits"><summary>'+t(l,'写真資料と出典','Photographs and sources')+'</summary><ul>'+x.images.map(im=>'<li><a href="/assets/'+E(im.file)+'">'+E(j(im.alt,l))+'</a> · '+caption(im)+'</li>').join('')+'</ul></details>';
 const reading='<div class="section potential-reading">'+columnLinks(l,s)+'</div>';
 const body=hero+'<div id="hands-on" class="section potential-experience">'+labHtml+(watchFilms[s]?watchJump(l,s):'')+'</div>'+peopleInWorld(l,s)+stories+styles+photoCredits+toolkit+reading+'<section class="section related"><h2>'+t(l,'この世界から、もうひとつ','Explore another world')+'</h2><div class="grid">'+related.map(y=>card(l,y,all.indexOf(y))).join('')+'</div></section>';
 const canonical=origin+url(l,p), schema={'@context':'https://schema.org','@graph':[{'@type':'Article',headline:title,description:desc,image:x.images.map(im=>origin+'/assets/'+im.file),inLanguage:l,mainEntityOfPage:canonical,author:{'@type':'Organization',name:'HIDDEN WORLDS'}},{'@type':'BreadcrumbList',itemListElement:[[t(l,'趣味図鑑','Collection'),url(l)],[j(groups[g],l),guide],[name,url(l,p)]].map(([name,href],i)=>({'@type':'ListItem',position:i+1,name,item:origin+href}))}]};
 return shell(l,p,title,desc,body.replace('<section class="section potential-toolkit"',discoveryBridge(l,s)+'<section class="section potential-toolkit"'),{image:s,schema,lab:'potential-'+x.labGroup});
}
function detail(l,s){
 if(potentialBySlug[s])return potentialDetail(l,potentialBySlug[s]);
 const work=workshop(s,l);
 const r=items.get(s), [g]=catalog[s], name=j(r[1],l), desc=newBySlug[s]?j(r[2],l)+' '+j(newBySlug[s].watch,l):j(r[2],l), ttl=(searchTitles[s]||seo[s]?j(searchTitles[s]||seo[s],l):name+t(l,'の魅力と始め方',': A Beginner’s Guide'))+' | HIDDEN WORLDS';
 const p='hobbies/'+s+'/', ordinal=String(all.indexOf(s)+1).padStart(2,'0');
 const fresh=newBySlug[s];
 if(fresh){
  const group=groups[g],guide=guideUrl(l,g),home=url(l),canonical=origin+url(l,p);
  const near=nextExhibits(s,all.filter(x=>catalog[x][0]===g),x=>items.has(x));
  const links=near.map(x=>'<li><a href="'+itemUrl(l,x)+'">'+E(j(items.get(x)[1],l))+'</a></li>').join('');
  for(const p of fresh.photos)if(!fs.existsSync(path.join(root,'assets',p.file)))throw Error('Missing new exhibit photo '+p.file);
  if(!artExt(s,'large')||!artExt(s,'small'))throw Error('Missing new card artwork '+s);
  let body=newExhibitLayout(l,fresh,{work,ordinal,group,guide,home,item:itemUrl(l,s),labGear:discoveryBridge(l,s)+productList(l,s,r)+(columnTopics[s]?'<div class="section potential-reading">'+columnLinks(l,s)+'</div>':''),allRelated:'<section class="section extension-related"><span class="eyebrow">KEEP EXPLORING</span><h2>'+t(l,'この展示室から、もうひとつ','Another world in this collection')+'</h2><ul>'+links+'</ul></section>'});
  if(s==='urban-night-photography')body=body.replace('<div class="article-wrap section">',real5(s,l)+'<div class="article-wrap section">');
  if(s==='birdwatching')body=body.replace('<div class="article-wrap section">',depthExhibit(l,s)+'<div class="article-wrap section">');
  if(s==='calligraphy-brush')body=body.replace('<div class="article-wrap section">',peopleInWorld(l,s)+motionPanel(l,s)+'<div class="article-wrap section">');
  const schema={'@context':'https://schema.org','@graph':[{'@type':'Article',headline:ttl,description:desc,image:(s==='kusamono'?[kusamonoHero,...journeyPhotos(fresh)]:s==='mushroom-photography'?[...journeyPhotos(fresh),...mushroomFullPhotos]:journeyPhotos(fresh)).map(x=>origin+'/assets/'+x.file),inLanguage:l,mainEntityOfPage:canonical,author:{'@type':'Organization',name:'HIDDEN WORLDS'}},{'@type':'BreadcrumbList',itemListElement:[[t(l,'趣味図鑑','Collection'),home],[j(group,l),guide],[name,itemUrl(l,s)]].map(([name,href],i)=>({'@type':'ListItem',position:i+1,name,item:origin+href}))}]};
  return shell(l,p,ttl,desc,body,{image:s,schema,lab:work.lab});
 }
 const related=all.filter(x=>x!==s&&catalog[x][0]===g).slice(0,3);
 const originalRow=chooseAtlas(s,k=>fs.existsSync(path.join(root,'assets',k+'.webp')));if(!originalRow)throw Error('Missing photo-led sequence: '+s);
 const room=s==='moss-terrarium'?mossRoomSection(l,(id,state)=>fs.existsSync(path.join(root,'assets','moss-room-'+id+'-'+state+'.webp'))):'';
 const trial=s==='rc-crawling'?rcSection(l,rcName):'';
 let lab=null,experience='',experienceAnchor='try-it';
 if(s==='bismuth-crystals'){lab='bismuth';experience=bismuthCinema(l,k=>fs.existsSync(path.join(root,'assets',k+'.webp')));}
 else if(s==='kintsugi'){lab='kintsugi';experience='<div class="section" id="try-it">'+kintsugiProof(l)+'</div>';}
 else if(s==='letterpress'){lab='letterpress';experience='<div class="section" id="try-it">'+letterpressProof(l)+'</div>';}
 else if(s==='fluorescent-minerals'){
  lab='fluorescence';if(!fluorFiles.every(f=>fs.existsSync(path.join(root,'assets',f))))throw Error('Missing fluorescence photos');
  experience='<div class="section" id="try-it">'+fluorExhibit(l)+'</div>';
 }
 else if(s==='suminagashi'){
  const source=studies[s], plates=[['making',['水面に墨を置く筆先','Brush tips placing ink on water']],null,['room',['輪が重なる墨流しの作例','An example of overlapping ink rings']]];
  experience=study(l,s,{...source,scenes:source.scenes.map((x,i)=>{const p=plates[i];return p&&artExt(s,p[0])?{...x,art:{src:'/assets/'+s+'-'+p[0]+'.webp',alt:p[1]}}:x;})},picture(s,l,'try-img'),tryName,inkName);
 }
 const special=Boolean(room||trial||experience);
 const variants=variations(l,s,r);
 const field=fieldPlate(s,l),compare=compareNotes(l,s),people=peopleInWorld(l,s);
 const used=imageRefs(work.panel,field,room,trial,experience,compare,variants,people);
 const candidates=[...originalRow.plates];
 for(const k of ['large','room','making','observation','close'])if(artExt(s,k)){
  const alt=(k==='room'||k==='making')?galleries[s]?.[k]:null;
  const observation=k==='observation'?[extraPhotoAlt('ja',s),extraPhotoAlt('en',s)]:null;
  const desc=alt||((observation?.[0]&&observation?.[1])?observation:null)||[j(r[1],'ja')+'の展示イメージ',j(r[1],'en')+' exhibit image'];
  candidates.push({asset:s+'-'+k,title:k==='room'?['暮らしの中で楽しむ','In everyday life']:k==='making'?['手を動かす時間','At work']:['別の角度から見る','Another view'],alt:desc});
 }
 let plates=uniquePlates(candidates,used);
 if(!plates.length)plates=[originalRow.plates[0]];
 const row={...originalRow,plates:plates.slice(0,3)};
 const spread=atlasSpread(l,row,{anchor:!special,compact:special});
 const storyUsed=reserve(used,...row.plates.map(x=>x.asset+'.webp'));
 const oldAnchor=['letterpress','kintsugi','book-nook','stamp-carving','paper-clay-miniatures','wire-sculpture','intaglio-drypoint'].includes(s)?'<span id="object-study" class="legacy-exhibit-anchor" aria-hidden="true"></span>':'';
 const anchor=room?'moss-room':trial?'rc-trial':s==='bismuth-crystals'?'try-it':'try-it';
 const label=room?t(l,'部屋に置いてみる','Try it in a room'):trial?t(l,'岩越えを試す','Try a rock crawl'):s==='bismuth-crystals'?t(l,'虹色の結晶を拡大','See the rainbow up close'):s==='fluorescent-minerals'?t(l,'同じ標本に光を当てる','Illuminate the same specimen'):special?t(l,'展示を体験する','Explore the close-up'):t(l,'作例をもっと見る','See more examples');
 const decision=decisionTools[s];
 const action=decision?'<div class="atlas-guide"><a class="text-link" href="'+url(l,columnPath(s,decision.key))+'#decision">'+E(j(decision.link,l))+' ↗</a></div>':'';
 const mast=atlasOpening(l,{row,name,definition:j(intros[s],l),ordinal,family:groups[g][1].toUpperCase(),group:g,origin:url(l),trail:[guideUrl(l,g),tag(s,l)],action,subject:s});
 const crumb=[{'@type':'ListItem',position:1,name:t(l,'趣味図鑑','Collection'),item:origin+url(l)},{'@type':'ListItem',position:2,name:j(guideData[g].title,l),item:origin+guideUrl(l,g)},{'@type':'ListItem',position:3,name,item:origin+url(l,p)}];
 const schema={'@context':'https://schema.org','@graph':[{'@type':'Article',headline:ttl,description:desc,image:origin+'/assets/'+(artExt(s,'large')?s:'hero')+'-large.webp',inLanguage:l,mainEntityOfPage:origin+url(l,p),author:{'@type':'Organization',name:'HIDDEN WORLDS'},publisher:{'@type':'Organization',name:'HIDDEN WORLDS'}},{'@type':'BreadcrumbList',itemListElement:crumb}]};
 return shell(l,p,ttl,desc,mast+work.panel+field+oldAnchor+spread+room+people+trial+experience+compare+'<div class="article-wrap section"><article class="article">'+story(l,s,r,storyUsed)+variants+(s!=='moss-terrarium'&&columnTopics[s]?columnLinks(l,s):'')+discoveryBridge(l,s)+productList(l,s,r)+(s==='moss-terrarium'?columnLinks(l,s):'')+'</article><aside class="contents"><span class="eyebrow">IN THIS EXHIBIT</span><a href="#story">'+t(l,'魅力と背景','Why it’s interesting')+'</a>'+(variants?'<a href="#styles">'+t(l,'種類','Variations')+'</a>':'')+'<a href="#gear">'+t(l,'道具の選び方','Choosing tools')+'</a>'+(columnTopics[s]?'<a href="#'+columnTopics[s].anchor+'">'+E(j(columnTopics[s].short,l))+'</a>':'')+'</aside></div><section class="section related"><div class="section-heading"><span class="eyebrow">KEEP EXPLORING</span><h2>'+t(l,'こちらもおすすめ','You might also like')+'</h2></div><div class="grid">'+related.map(x=>card(l,x,all.indexOf(x))).join('')+'</div><p><a class="text-link" href="'+guideUrl(l,g)+'">'+E(j(guideData[g].title,l))+' ↗</a></p></section>',{image:artExt(s,'large')?s:'hero',schema,lab:[work.lab,lab].filter(Boolean)});
}
const watchPath=s=>'watch/'+s+'/';
function watchJump(l,s){
 return '<div class="watch-jump"><a class="text-link" href="'+url(l,watchPath(s))+'">'+t(l,'映像だけをじっくり見る','Watch the film on its own')+' ↗</a></div>';
}
function watchIndex(l){
 const title=t(l,'映像で世界をめぐる｜趣味の映像図鑑','Explore worlds in motion | Hobby films');
 const desc=t(l,'波の中を走るサーファー、森へ飛び込む自転車、ガラス瓶に小さな森をつくる手。動きの中から、夢中になれる世界を見つけよう。','Ride into a wave, follow a bike into the forest, or see a tiny landscape take shape under glass. Discover new interests through the moments that make them captivating.');
 const order=['surfing','mountain-biking','street-dance','trail-running','moss-terrarium','skateboarding','kayaking','snowboarding','stand-up-paddleboarding'].filter(x=>watchFilms[x]);
 const cards=order.map(s=>{const v=watchFilms[s],name=j(items.get(s)[1],l);
 return '<article class="watch-card"><a href="'+url(l,watchPath(s))+'"><div class="watch-thumb"><img src="/assets/'+v.poster+'" alt="'+E(j(v.title,l))+'" width="1280" height="720" loading="lazy"><span>'+Math.round(v.duration)+'s · ▶</span></div><div><span class="eyebrow">'+E(name)+'</span><h2>'+E(j(v.title,l))+'</h2><p>'+E(j(v.intro,l))+'</p><b>'+t(l,'映像を見る','Watch the film')+' ↗</b></div></a></article>';}).join('');
 const schema={'@context':'https://schema.org','@type':'CollectionPage',name:title,description:desc,url:origin+url(l,'watch/'),inLanguage:l,mainEntity:{'@type':'ItemList',itemListElement:order.map((s,i)=>({'@type':'ListItem',position:i+1,name:videoName(l,s,j(items.get(s)[1],l)),url:origin+url(l,watchPath(s))}))}};
 return shell(l,'watch/',title+' | HIDDEN WORLDS',desc,'<section class="section watch-index"><nav class="crumb"><a href="'+url(l)+'">'+t(l,'ホーム','Home')+'</a> / '+t(l,'映像図鑑','Film library')+'</nav><span class="eyebrow">WORLDS IN MOTION</span><h1>'+E(title)+'</h1><p class="intro">'+E(desc)+'</p><div class="watch-grid">'+cards+'</div></section>',{imageFile:watchFilms.surfing.poster,schema});
}
const watchSchemas={};
function watchPage(l,s){
 const p=watchPath(s),v=watchFilms[s],name=j(items.get(s)[1],l),title=videoName(l,s,name),desc=videoDescription(l,s),canonical=origin+url(l,p),schema=videoSchema(l,s,name,canonical,origin);
 watchSchemas[url(l,p)]=schema;
 const chapterList=v.moments.map(m=>'<li><button type="button" class="watch-time" data-watch-time="'+m.start+'">'+Math.floor(m.start/60)+':'+String(Math.floor(m.start%60)).padStart(2,'0')+'</button><div><strong>'+E(j(m.label,l))+'</strong><p>'+E(j(m.detail,l))+'</p></div></li>').join('');
 const body='<article class="section watch-page" data-watch-page><nav class="crumb"><a href="'+url(l,'watch/')+'">'+t(l,'映像図鑑','Film library')+'</a> / <a href="'+itemUrl(l,s)+'">'+E(name)+'</a></nav><span class="eyebrow">WORLDS IN MOTION / '+Math.round(v.duration)+' SEC</span><h1>'+E(title)+'</h1>'+motionPanel(l,s,v)+'<section class="watch-chapters"><h2>'+t(l,'見どころと時間','Key moments')+'</h2><ol>'+chapterList+'</ol></section><section class="watch-next"><span class="eyebrow">YOUR NEXT SELF</span><h2>'+t(l,'この世界に、一歩入ってみる。','Take a step into this world.')+'</h2><p>'+E(j(paths[s].proof,l))+'</p><div class="watch-actions"><a href="'+itemUrl(l,s)+'">'+t(l,'魅力と始め方を知る','Explore the hobby and how to begin')+' ↗</a><a href="'+itemUrl(l,s)+'#gear">'+t(l,'必要な道具を見る','See the gear')+' →</a></div></section><p><a class="text-link" href="'+url(l,'watch/')+'">'+t(l,'他の映像へ','More films')+' ↗</a></p></article>';
 return shell(l,p,title+' | HIDDEN WORLDS',desc,body,{imageFile:v.poster,schema});
}
function learningIndex(l){
 const title=t(l,'趣味'+all.length+'選のチェックリスト・無料PDF｜趣味と関連コラムの索引',all.length+' Hobbies Checklist (Free PDF) | Hobby & Guide Index');
 const desc=t(l,'8つの世界から'+all.length+'の趣味をチェック。印刷用の無料PDF、CSV一覧、自分だけの発見リストを作る機能と、仕組み・歴史・道具選びのコラムをひとつの索引に。','Discover '+all.length+' hobbies across eight worlds. Download the free printable PDF and CSV, create your personal shortlist, and explore related guides to mechanisms, history and equipment.');
 const sections=Object.entries(groups).map(([k,g])=>'<section class="learning-group"><h2><a href="'+guideUrl(l,k)+'">'+E(j(g,l))+'</a></h2><div class="learning-items">'+all.filter(s=>catalog[s][0]===k).map(s=>{const name=j(items.get(s)[1],l),cols=columnTopics[s],links=cols?Object.entries(cols.articles).map(([key,d])=>'<li><a href="'+url(l,columnPath(s,key))+'">'+E(j(d.link,l))+'</a></li>').join(''):'';
 return '<article class="learning-item" data-learning-item><h3><a href="'+itemUrl(l,s)+'">'+E(name)+'</a></h3>'+(watchFilms[s]?'<a class="learning-video" href="'+url(l,watchPath(s))+'">▶ '+t(l,'映像を見る','Watch film')+'</a>':'')+(links?'<ul>'+links+'</ul>':'<a class="text-link" href="'+itemUrl(l,s)+'#gear">'+t(l,'道具の選び方','Choosing gear')+' ↗</a>')+'</article>';}).join('')+'</div></section>').join('');
 return shell(l,'learn/',title+' | HIDDEN WORLDS',desc,'<section class="section learning-index" data-learning-index><nav class="crumb"><a href="'+url(l)+'">'+t(l,'ホーム','Home')+'</a> / '+t(l,'学びの索引','Learning index')+'</nav><span class="eyebrow">THE LEARNING INDEX</span><h1>'+E(t(l,'趣味一覧'+all.length+'選・無料チェックリスト',all.length+' Hobbies: Free Discovery Checklist'))+'</h1><p class="intro">'+E(t(l,'新しい趣味を探すなら、身体を動かす趣味から手仕事・科学・教養まで。全'+all.length+'種類と関連コラムを一覧で比較し、気になる趣味を無料のチェックリストに残せます。','Compare '+all.length+' hobbies, from movement and crafts to science and culture, and save your favourites in a free discovery checklist.'))+'</p>'+checklistBlock(l)+'<p><a class="text-link" href="'+url(l,'start/#starter-data')+'">'+t(l,starterRoutes.length+'の趣味・体験条件の比較データ（CSV / JSON）',starterRoutes.length+' first-experience comparisons (CSV / JSON)')+' ↗</a> · <a class="text-link" href="'+url(l,'start/at-home/')+'">'+t(l,'家でできる趣味12選','12 at-home hobbies')+' ↗</a></p>'+intentLinks(l,p=>url(l,p),'at-home')+'<label class="learning-find">'+t(l,'趣味やコラムを検索','Search hobbies and guides')+'<input type="search" data-learning-find placeholder="'+t(l,'例：ろくろ、双眼鏡、フィルム','e.g. pottery, binoculars, film')+'"></label><p data-learning-result aria-live="polite"></p>'+sections+'</section>',{schema:checklistSchema(l,origin,title,desc)});
}
function start(l){
 const title=t(l,'大人の趣味の見つけ方｜おすすめ'+starterRoutes.length+'の体験を場所・費用で比較','How to Find a Hobby as an Adult: Compare '+starterRoutes.length+' First Experiences');
 const desc=t(l,'趣味がない、何を始めたいかわからない大人へ。家・アウトドア・教室、費用や時間、一人か仲間と楽しむかを選んで'+starterRoutes.length+'の体験を比較。全'+all.length+'テーマの始め方と道具選びにも直接進めます。','Not sure what hobby to try? Compare '+starterRoutes.length+' ways to start by setting, spending route, time and company. Explore first steps and gear for all '+all.length+' hobbies.');
 const portals=worlds.map(w=>'<article class="start-world"><a href="'+itemUrl(l,w.start)+'"><span class="start-world-photo">'+picture(w.photo,l)+'</span><div><span class="eyebrow">'+E(j(w.label,l))+'</span><h3>'+E(j(w.intro,l))+'</h3><p>'+t(l,'最初に知っておきたい世界：','A starting point: ')+E(j(items.get(w.start)[1],l))+'</p><span class="text-link">'+t(l,'展示へ','Explore')+' ↗</span></div></a></article>').join('');
 const method='<ol class="starter-how"><li><strong>'+t(l,'01｜興味のある動きを思い出す','01 | Recall what you enjoy')+'</strong>'+t(l,'集める、観察する、つくる、身体を動かす。好きだった動作があるなら、別の趣味にも見つかるかもしれません。','Collecting, observing, making or moving: a process you enjoyed before can become the starting point for a new hobby.')+'</li><li><strong>'+t(l,'02｜生活に合う条件から絞る','02 | Fit it to your life')+'</strong>'+t(l,'家でできるか、道具は借りられるか、時間を少しずつ取れるか。条件を二つほど選び、候補を絞ります。','Can you try it at home, borrow the equipment, or fit it into a small part of your day? Use a couple of constraints to narrow the list.')+'</li><li><strong>'+t(l,'03｜買う前に、最初の体験をする','03 | Try before committing')+'</strong>'+t(l,'一枚作る、一つ観察する、教室で試す。もう一度やりたくなる工程があれば、そこから道具や時間を足します。','Make one thing, observe one object or try one class. If you want to repeat that process, invest in the supplies or time you actually need.')+'</li></ol>';
 const finder=starterFinder(l,{name:s=>j(items.get(s)[1],l),url:p=>url(l,p),image:s=>picture(s,l,'starter-thumb'),guideExists:(s,k)=>Boolean(columnTopics[s]?.articles[k])});
 const shortlists=starterShortlistBlock(l,{name:s=>j(items.get(s)[1],l),url:p=>url(l,p),guideExists:(s,k)=>Boolean(columnTopics[s]?.articles[k])});
 const buyingMatrix=firstBuyingMatrix(l,{name:s=>j(items.get(s)[1],l),url:p=>url(l,p),guideExists:(s,k)=>Boolean(columnTopics[s]?.articles[k])});
 const directory=Object.entries(groups).map(([k,g])=>{
  const members=all.filter(s=>catalog[s][0]===k),intent=collectionIntents[k],heading=intent?j(intent.title,l):j(g,l);
  return '<details><summary>'+E(heading)+'（'+members.length+'）</summary><p><a href="'+guideUrl(l,k)+'">'+t(l,'この分野の始め方・比較ガイド','Compare and start in this subject')+' ↗</a></p><ul>'+members.map(s=>'<li><a data-starter-directory-link="'+s+'" href="'+itemUrl(l,s)+'">'+E(j(items.get(s)[1],l))+'</a></li>').join('')+'</ul></details>';
 }).join('');
 const body='<section class="section utility starter-hub"><span class="eyebrow">YOUR FIRST DISCOVERY</span><h1>'+t(l,'大人の趣味の見つけ方','Find a hobby that fits your life')+'</h1><p class="intro">'+t(l,'「趣味がない」「何か始めたいけど、何が合うかわからない」。そんなときは、身近な行動から探すのがおすすめです。いきなり道具を買わなくても、小さな体験から新しい世界が見つかります。','If you want to try something new but do not know what fits, begin with actions you already enjoy. A small experiment can reveal a new interest without buying a complete setup.')+'</p><p class="starter-jump"><a class="text-link" href="#all-hobbies">'+t(l,'全'+all.length+'テーマを一覧で見る','See all '+all.length+' hobbies')+' ↓</a> <a class="text-link" href="#starter-data">'+t(l,'比較表・無料データ','Comparison table and free data')+' ↓</a> <a class="text-link" href="#before-buying">'+t(l,'最初の道具を選ぶ','First equipment checklist')+' ↓</a></p>'+intentLinks(l,p=>url(l,p))+'<div class="hi-entry"><a href="'+url(l,'collections/body/#first-active')+'">'+t(l,'大人の運動趣味を始める','Getting started with active hobbies')+' ↗</a></div><details class="starter-method-details"><summary>'+t(l,'趣味を見つける3つの手順','Three steps to find a hobby')+'</summary>'+method+'</details>'+shortlists+buyingMatrix+finder+starterDataBlock(l,origin)+'<h2>'+t(l,'さらに8つの世界から探す','Explore eight worlds')+'</h2><p>'+t(l,'気になる分野が見つかったら、画像で魅力を見てから展覧室に進みましょう。','When a subject catches your interest, see what it looks like and explore its exhibits.')+'</p><div class="start-world-grid">'+portals+'</div><section id="all-hobbies" class="starter-directory"><h2>'+t(l,'大人の趣味一覧：全'+all.length+'テーマ','All '+all.length+' hobbies for adults')+'</h2><p>'+t(l,'定番から珍しい趣味まで。分野を開くと、すべての趣味の魅力・体験・道具へ進めます。','From familiar hobbies to unusual interests. Open each subject to find every exhibit, first experience and its gear.')+'</p>'+directory+'</section><section class="starter-related"><h2>'+t(l,'興味を持った世界をもっと深く知る','Explore an interest further')+'</h2>'+starterColumns.map(x=>columnLinks(l,x,starterRoutes.find(r=>r.slug===x)?.guide)).join('')+'</section></section>';
 return shell(l,'start/',title+' | HIDDEN WORLDS',desc,body,{lab:'starter-finder',schema:starterDataSchema(l,origin,title,desc)});
}
function atHome(l){
 const title=homeIntentTitle(l),desc=homeIntentDescription(l);
 const name=s=>j(items.get(s)[1],l),link=p=>url(l,p);
 const body=homeIntentBody(l,{name,url:link,image:s=>picture(s,l,'hi-thumb'),guideExists:(s,k)=>Boolean(columnTopics[s]?.articles[k]),credit:()=>photoSources(l,homeIntentGroups.flatMap(g=>g.rows).map(r=>potentialBySlug[r.slug]?.images?.[0]||newBySlug[r.slug]?.photos?.[0]))});
 return shell(l,'start/at-home/',title+' | HIDDEN WORLDS',desc,body+'<section class="section utility" aria-label="'+t(l,'ほかの条件から趣味を探す','Find hobbies by other interests')+'">'+intentLinks(l,link,'at-home')+'</section>',{image:'moss-terrarium',schema:homeIntentSchema(l,origin,title,desc,name,link),lab:'home-intent'});
}
function intentPage(l,key){
 const v=intentGuides[key],title=j(v.title,l),desc=j(v.description,l),name=s=>j(items.get(s)[1],l),link=p=>url(l,p);
 const body=intentBody(l,key,{name,url:link,image:(s,eager=false)=>picture(s,l,'hi-thumb',eager),guideExists:(s,k)=>Boolean(columnTopics[s]?.articles[k]),credit:slugs=>photoSources(l,[v.heroFile,...slugs.map(s=>potentialBySlug[s]?.images?.[0]||newBySlug[s]?.photos?.[0])])});
 return shell(l,'start/'+key+'/',title+' | HIDDEN WORLDS',desc,body,{image:v.hero,imageFile:v.heroFile.file,schema:intentSchema(l,key,origin,title,desc,name,link),lab:'home-intent'});
}
function about(l){
 return shell(l,'about/',t(l,'編集方針・画像・広告','Editorial, Images & Advertising')+' | HIDDEN WORLDS',t(l,'HIDDEN WORLDSの編集、画像、広告リンクについて。','How HIDDEN WORLDS handles editorial content, illustrations and advertising.'),'<section class="section utility narrow"><span class="eyebrow">ABOUT THE MUSEUM</span><h1>'+t(l,'編集方針','Editorial policy')+'</h1><h2>'+t(l,'どんな図鑑？','What this guide is')+'</h2><p>'+t(l,'身体、冒険、手仕事、創造、科学、文化を通じ、まだ知らない自分や世界に出会うための入口を紹介します。経験や興味に合わせた始め方と、道具の選び方を伝えます。','We introduce ways to discover new sides of yourself through movement, outdoor adventure, craft, science and culture, with practical starting points and gear choices.')+'</p><h2>'+t(l,'画像','Illustrations')+'</h2><p>'+t(l,'展示には本サイト用にAIで制作した編集イメージを使っています。実標本の写真を使う展示では、写真の出典・ライセンス・加工箇所を展示内に記載します。紹介する商品の外観や同梱物を示すものではありません。','Exhibits use original AI-generated editorial imagery. Where we use photographs of real specimens, the exhibit lists the sources, licences and any edits. No exhibit photo represents the contents of a kit.')+'</p><h2>'+t(l,'広告と外部リンク','Advertising and external links')+'</h2><p>'+t(l,'道具の掲載は、初心者の関心や活動内容に合うかを基準にしています。本サイトは楽天アフィリエイトに参加しています。「広告」と表示した楽天アフィリエイトリンクを通じた購入により、運営者が報酬を受け取る場合があります。通常の検索リンクは広告ではありません。','We suggest tools that suit beginners’ interests and activities, regardless of advertising. This site participates in Rakuten Affiliate and may receive a commission on qualifying purchases through links identified as advertising. Ordinary shopping searches are not affiliate links.')+'</p><p>'+t(l,'本サイトには会員登録機能はありません。','This site does not use user accounts.')+(preview?'':t(l,'訪問数やページの表示性能を把握するため、Cloudflare Web Analyticsを利用しています。Cookieによる追跡は行いません。','We use Cloudflare Web Analytics to understand aggregate visits and page performance. It does not track visitors using cookies.')+' <a href="https://developers.cloudflare.com/web-analytics/about/">Cloudflare Web Analytics</a>'+t(l,'。','.') )+t(l,'外部サイトを開くと、各サービスの規約・プライバシー方針が適用されます。',' Third-party sites apply their own terms and privacy policies.')+'</p></section>');
}
for(const l of langs){
 pages.set(url(l),home(l)); pages.set(url(l,'start/'),start(l)); pages.set(url(l,'start/at-home/'),atHome(l)); for(const key of Object.keys(intentGuides)) pages.set(url(l,'start/'+key+'/'),intentPage(l,key)); pages.set(url(l,'about/'),about(l)); pages.set(url(l,essayPath),essayPage(l));
 for(const s of all){let html=detail(l,s);if(s==='moss-terrarium')html=html.replace('<section class="section people-world"','<div class="section watch-jump">'+watchJump(l,s)+'</div><section class="section people-world"');pages.set(itemUrl(l,s),html);}
 pages.set(url(l,'watch/'),watchIndex(l));for(const s of Object.keys(watchFilms))pages.set(url(l,watchPath(s)),watchPage(l,s));
 pages.set(url(l,'learn/'),learningIndex(l));
 for(const x of columnSubjects)for(const k of Object.keys(columnTopics[x].articles))pages.set(url(l,columnPath(x,k)),editorialColumn(l,x,k));
 for(const k of Object.keys(guideData))pages.set(guideUrl(l,k),collectionGuide(l,k));
}
// Secondary public sitemap: Google supports an external same-site URL list
// referenced by this site's robots.txt. Never write this mirror from a preview,
// and stop a production build if a URL change would leave the mirror stale.
const xml=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...[...pages.keys()].map(p=>'<url><loc>'+E(origin+p)+'</loc></url>'),'</urlset>'].join('\n');
const mirrorPath=path.join(root,'sitemaps','sitemap.xml');
const mirrorUrl='https://raw.githubusercontent.com/Mike05102/hidden-worlds/main/sitemaps/sitemap.xml';
const syncMirror=process.argv.includes('--sync-sitemap');
if(preview&&syncMirror)throw Error('A preview cannot sync the public sitemap mirror.');
if(!preview){
 const bytes=Buffer.from(xml,'utf8');
 if(syncMirror){fs.mkdirSync(path.dirname(mirrorPath),{recursive:true});fs.writeFileSync(mirrorPath,bytes);}
 if(!fs.existsSync(mirrorPath)||!fs.readFileSync(mirrorPath).equals(bytes))throw Error('Public sitemap mirror is missing or stale. Run npm run sitemap:sync, then commit sitemaps/sitemap.xml with the URL-list changes.');
}
fs.rmSync(dist,{force:true,recursive:true});fs.mkdirSync(dist,{recursive:true});fs.cpSync(path.join(root,'assets'),path.join(dist,'assets'),{recursive:true});
// Existing mark.svg rendered at 64px for browsers and Google Search.
fs.writeFileSync(path.join(dist,'favicon.ico'),Buffer.from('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','base64'));
writeChecklistAssets(dist,origin);writeStarterData(dist,origin);
for(const l of ['ja','en'])writeFirstBuyingCSV(dist,l,{origin,name:s=>j(items.get(s)[1],l),guideExists:(s,k)=>Boolean(columnTopics[s]?.articles[k])});
// Batch-delivered binary media is reconstructed byte-for-byte at build time.
// It is not served as base64 or fetched at runtime.
for(const [name,record] of Object.entries(packedMedia)){
 if(!/^(?:[a-z0-9-]+\.(?:mp3|mp4|webp|glb)|vendor\/draco\/draco_decoder\.wasm|moon-2026\/\d{2}\.webp|coin-atlas\/[a-z0-9-]+\.(?:webp|glb))$/.test(name))throw Error('Invalid media path: '+name);
 const bytes=Buffer.from(record.base64,'base64');
 if(createHash('sha256').update(bytes).digest('hex')!==record.sha256)throw Error('Invalid media digest: '+name);
 const target=path.join(dist,'assets',name);
 if(fs.existsSync(target)&&!fs.readFileSync(target).equals(bytes))throw Error('Conflicting media: '+name);
 fs.mkdirSync(path.dirname(target),{recursive:true});
 fs.writeFileSync(target,bytes);
}

if(!preview){
 // Keep Google's owner verification file public after verification.
 const f='google220f539104775fea.html';
 fs.copyFileSync(path.join(root,'src',f),path.join(dist,f));
}
for(const [name,version] of [['style.css',cssName],['site.js',jsName],['rc-rock.mjs',rcName],['study-view.mjs',tryName],['study-ink.mjs',inkName]])fs.copyFileSync(path.join(dist,'assets',name),path.join(dist,'assets',version));
for(const [p,html] of pages){const d=path.join(dist,p);fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,'index.html'),html);}
for(const [lab,files] of Object.entries(labFiles))files.forEach((f,i)=>fs.copyFileSync(path.join(dist,'assets',f),path.join(dist,'assets',labBundles[lab][i])));
fs.writeFileSync(path.join(dist,'404.html'),shell('ja','',t('ja','ページが見つかりません | HIDDEN WORLDS','Not found'),'', '<section class="section utility"><h1>展示が見つかりません</h1><p><a href="/">図鑑トップへ / Back to the collection</a></p></section>',{noindex:true}));
fs.writeFileSync(path.join(dist,'sitemap.xml'),preview?'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>':xml);
if(!preview){const indexNowKey=fs.readFileSync(path.join(root,'src','indexnow-public-key.txt'),'utf8').trim();if(!/^[a-f0-9]{32}$/.test(indexNowKey))throw Error('Invalid public IndexNow ownership key');fs.writeFileSync(path.join(dist,indexNowKey+'.txt'),indexNowKey+'\n');fs.writeFileSync(path.join(dist,'sitemap.txt'),[...pages.keys()].map(p=>origin+p).join('\n')+'\n');
fs.writeFileSync(path.join(dist,'sitemap-media.xml'),mediaSitemap({pages,origin,watch:watchSchemas}));}

fs.writeFileSync(path.join(dist,'robots.txt'),preview?'User-agent: *\nDisallow: /\n':'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\nSitemap: '+origin+'/sitemap.txt\nSitemap: '+origin+'/sitemap-media.xml\nSitemap: '+mirrorUrl+'\n');
fs.writeFileSync(path.join(dist,'_headers'),'/assets/*\n  Cache-Control: public, max-age=86400\n/sitemap.xml\n  Content-Type: application/xml; charset=UTF-8\n/sitemap-media.xml\n  Content-Type: application/xml; charset=UTF-8\n/sitemap.txt\n  Content-Type: text/plain; charset=UTF-8\n/robots.txt\n  Content-Type: text/plain; charset=UTF-8\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n'+(preview?'  X-Robots-Tag: noindex, nofollow\n':'')+checklistHeaders(origin)+starterDataHeaders(origin)+firstBuyingHeaders(origin)+(preview?'':'/'+fs.readFileSync(path.join(root,'src','indexnow-public-key.txt'),'utf8').trim()+'.txt\n  Content-Type: text/plain; charset=UTF-8\n  X-Robots-Tag: noindex\n'));
console.log(pages.size+' '+(preview?'private preview':'indexable')+' routes written');
