import {keyboardLab} from './keyboard-lab.mjs';
import {negativeLab} from './negative-lab.mjs';
import {coinLab} from './coin-lab.mjs';
import {flipbookLab} from './flipbook-lab.mjs';
import {brushLab} from './brush-lab.mjs';
import {mosaicLab} from './mosaic-lab.mjs';
import {birdLab} from './bird-lab.mjs';
import {turningBand} from './turning-band.mjs';
import {sundialLab} from './sundial-lab.mjs';
import {mirrorLab} from './mirror-lab.mjs';
import {shutterLab} from './shutter-lab.mjs';
import {journeyContent} from './photo-journeys.mjs';
import {atlasOpening} from './exhibit-atlas.mjs';
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const kusamonoHero={file:'kusamono-new.webp',alt:['木の台に置かれた、アスチルベと草を植えた小さな草もの','A small accent planting with astilbe and grass on a wood slab'],author:'Cliff',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/',sourceUrl:'https://commons.wikimedia.org/wiki/File:Astilbe_(Astilbe)_Queen_of_Holland_%26_Bermuda_Grass_(Cynodon_dactylon)_(3561670134).jpg',width:1400,height:934};
export function newExhibitLayout(l,r,{work,ordinal,group,guide,home,item,labGear,allRelated}){
 const t=(a,b)=>l==='ja'?a:b, j=a=>a[l==='ja'?0:1], n=j(r.name), id='look-'+r.slug;
 const visual=(p)=>'<a class="variant-photo full-specimen" href="/assets/'+p.file+'"><img src="/assets/'+p.file+'" alt="'+E(j(p.alt))+'" width="'+p.width+'" height="'+p.height+'" loading="lazy" decoding="async"></a>';
 const credit=(p)=>p.illustration?t('参考イメージ（生成画像）','Illustrative image (AI-generated)'):'<a href="'+E(p.sourceUrl)+'">'+E(p.author)+'</a> · <a href="'+E(p.licenseUrl)+'">'+E(p.license)+'</a> · '+(p.excerpt?(p.noCrop?t('映像を抜粋・縮小・無音化・MP4変換、静止画を抽出','Video excerpt resized, muted and encoded as MP4; still frame extracted'):t('映像を抜粋・切り抜き・無音化・MP4変換、静止画を抽出','Video excerpt cropped, muted and encoded as MP4; still frame extracted')):(p.cropped||p.file.startsWith('quilting-'))?t('一部切り抜き・縮小・WebP変換','Cropped, resized and encoded as WebP'):t('縮小・WebP変換','Resized and encoded as WebP'));
 const hero=r.slug==='kusamono'?kusamonoHero:r.photos[0], detail=r.photos[1], journey=journeyContent(l,r);
 const experiment=({
  'urban-night-photography':['shutter-lab',t('自分で夜景を撮る','Take your own night photograph'),shutterLab],
  'kaleidoscope-collecting':['mirror-lab',t('自分で模様をつくる','Make your own patterns'),mirrorLab],
  'tablet-weaving':['turning-band',t('模様を自分で織る','Weave a pattern yourself'),turningBand],
  'birdwatching':['bird-lab',t('耳で野鳥を見つける','Identify birds by ear'),birdLab],
  'flipbook-animation':['flipbook-lab',t('写真をめくって動かす','Turn the photos into motion'),flipbookLab],
  'calligraphy-brush':['brush-lab',t('指で毛筆を試す','Try a brush stroke'),brushLab],
  'mosaic-art':['mosaic-lab',t('自分でモザイクを作る','Make a mosaic'),mosaicLab],
  'analog-film-photography':['negative-lab',t('ネガから写真を現す','Reveal a photo from its negative'),negativeLab],
  'coin-collecting':['coin-lab',t('硬貨に刻まれた謎を読む','Read a coin’s clues'),coinLab],
  'mechanical-keyboards':['keyboard-lab',t('打鍵音を聞き比べる','Compare real keystroke sounds'),keyboardLab],
  'sundial-observation':['sundial-lab',t('影が消える場所を探す','Find where shadows vanish'),sundialLab]
 })[r.slug];
 const opening=atlasOpening(l,{row:{plates:[{asset:hero.file.slice(0,-5),alt:hero.alt}],intro:r.intro,deck:r.story},name:n,definition:r.definition?j(r.definition):null,ordinal,family:group[1].toUpperCase(),group:r.group,origin:home,trail:[guide,E(j(group))],action:'<div class="atlas-jumps">'+work.jump+'<a href="'+(experiment?'#'+experiment[0]:'#try-it')+'">'+(experiment?experiment[1]:journey?.label||t('写真で見どころへ','See what to look for'))+' ↓</a><a href="#gear">'+t('最初の一歩','Find a first step')+' ↓</a></div>',subject:r.slug,portrait:hero.width/hero.height<1.12});
 const experimentHtml=experiment?experiment[2](l):'';const sharedDetail=experimentHtml.includes('/assets/'+detail.file);
 const close=experimentHtml+(journey?.render||'<section class="section extended-close'+(sharedDetail?' shared-detail':'')+'" id="try-it" data-atlas-spread aria-labelledby="'+id+'">'+(sharedDetail?'':'<div class="extended-close-photo">'+visual(detail)+'</div>')+'<div class="extended-close-copy"><span class="eyebrow">02 / LOOK CLOSER</span><h2 id="'+id+'">'+t('写真の、ここが面白い。','Here’s what to look for.')+'</h2><p>'+E(j(r.watch))+'</p><a class="text-link" href="/assets/'+detail.file+'">'+t('写真を大きく開く','Open the full photograph')+' ↗</a></div></section>');
 const modes='<section id="styles"><span class="eyebrow">03 / CHOOSE A DIRECTION</span><h2>'+t('どこから入る？','Pick a way in')+'</h2><ul class="expansion-styles">'+r.variants.map(p=>'<li>'+E(j(p))+'</li>').join('')+'</ul></section>';
 const rights='<details class="extension-credits"><summary>'+t('写真・映像の出典とライセンス','Photo and video credits and licenses')+'</summary><ul>'+(r.slug==='kusamono'?[kusamonoHero,...(journey?.photos||r.photos)]:(journey?.photos||r.photos)).map((p,i)=>'<li>'+String(i+1).padStart(2,'0')+' · '+credit(p)+'</li>').join('')+'</ul></details>';
 return opening+work.panel+close+'<div class="article-wrap section"><article class="article extension-article" id="story">'+modes+labGear+rights+'</article><aside class="contents"><span class="eyebrow">IN THIS EXHIBIT</span>'+(experiment?'<a href="#'+experiment[0]+'">'+experiment[1]+'</a>':'')+'<a href="#try-it">'+t('見るポイント','What to look for')+'</a><a href="#styles">'+t('楽しみ方','Ways to explore')+'</a><a href="#gear">'+t('道具と始め方','Getting started')+'</a><a href="'+guide+'">'+t('同じ展示室へ','Back to the collection')+'</a></aside></div>'+allRelated;
}
