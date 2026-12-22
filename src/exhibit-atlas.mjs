import {objectPlates} from './atlas/objects.mjs';
import {textilePlates} from './atlas/textile.mjs';
import {opticsPlates} from './atlas/optics.mjs';
import {paperPlates} from './atlas/paper.mjs';
const bi={intro:['金属の階段、その縁にだけ虹が走る。','A rainbow catches on the edge of a metal staircase.'],deck:['机にひとつ置き、少し角度を変えるだけで、違う稜線が光る。写真ではその光を、さらに奥では原子の層を追えます。','Put one specimen on a desk and tilt it a little. Another rim catches the light. Follow the colour in the photographs, then go deeper to the atomic layers.'],plates:[
 {asset:'bi-rainbow-specimen',title:['虹色の階段を見下ろす','Look down into the rainbow staircase'],alt:['紫と青緑と金の段が重なる実物のビスマス結晶','A real bismuth crystal with purple, teal and gold terraces']},
 {asset:'bismuth-crystals-shelf-extra',title:['机上に、小さな地形をひとつ','A miniature terrain to live with'],alt:['棚の台座に一つ置いた虹色の結晶','An iridescent crystal on a pedestal in a cabinet']}
]};
export const atlasPlates={...objectPlates,...textilePlates,...opticsPlates,...paperPlates,'bismuth-crystals':bi};
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const l=(lang,a,b)=>lang==='ja'?a:b;
const J=(lang,a)=>E(a[lang==='ja'?0:1]);
const art=(asset,alt,sizes,featured=false)=>'<img src="/assets/'+asset+'.webp" alt="'+alt+'" sizes="'+sizes+'" '+(featured?'fetchpriority="high" loading="eager"':'loading="lazy"')+' decoding="async">';
const link=(p,lang,sizes,first=false)=>'<a href="/assets/'+E(p.asset)+'.webp" class="atlas-magnify variant-photo" aria-label="'+J(lang,p.alt)+'">'+art(E(p.asset),J(lang,p.alt),sizes,first)+'</a>';
const extraLead={
 'motorcycle-gymkhana':['motorcycle-gymkhana-observation',['パイロンのそばでラインを見る','See the line beside the cones'],['閉鎖コースのパイロンを回るライダーと、柵の外の観客','A rider rounding cones on a closed course with spectators behind a barrier']],
 'nalbinding':['nalbinding-observation',['一本の針と、短い毛糸','One needle and a short length of yarn'],['手の中の毛糸の輪に、一本の丸い針を通す手元','Hands passing a single blunt needle through a wool loop']],
 'pinhole-camera':['pinhole-camera-observation',['箱から出てきた、一枚の像','One image made in a box'],['黒い箱型のピンホールカメラと、椅子が写った白黒の作品','A black box pinhole camera beside a monochrome print of a chair']],

 'kintsugi':['kintsugi-glaze-atlas',['金の線が、黒い釉薬の肌を渡る','Gold crosses the texture of the black glaze'],['黒い茶碗の細かな凹凸を渡る、金色の継ぎ目の接写','A close-up of a gold seam crossing the textured glaze of a dark bowl']],
 'letterpress':['letterpress-press-atlas',['紙が届く、活字の高さ','The raised face meets the paper'],['手動の活版印刷機の奥に並ぶ金属活字と紙','Metal type and paper in a hand-operated printmaking workshop']],
 'loom-weaving':['loom-weaving-thread-atlas',['糸を通した分だけ、布になる','Every pass becomes part of the cloth'],['木の織り機に張った糸の間を横糸が通る手元の作例','Editorial view of weft passing through warp on a wooden loom']],
 'book-nook':['book-nook-shelf-atlas',['ソファから見える、棚の奥の灯り','The lit alley from the reading chair'],['読書椅子のそばにある本棚。その本の間に灯りのともる路地','A warmly lit miniature alley on a bookshelf by a reading chair']]
};
export function chooseAtlas(slug,has){
 const row=atlasPlates[slug];if(!row)return null;
 let plates=row.plates.filter(p=>has(p.asset));
 if(['stamp-carving','intaglio-drypoint'].includes(slug)&&plates.length>1)plates=[plates[1],plates[0],...plates.slice(2)];

 if(slug==='bismuth-crystals'&&!has('bi-rainbow-specimen'))plates=[{asset:'bi-scale-specimen',title:['実物の階段状の標本','A photographed hopper crystal'],alt:['四角い段が虹色に光るビスマス標本写真','A real photograph of rainbow reflections on a stepped bismuth specimen']},...plates];
 const e=extraLead[slug];if(e?.[1]&&has(e[0]))plates=[{asset:e[0],title:e[1],alt:e[2]},...plates.filter(p=>p.asset!==e[0])].slice(0,3);
 if(plates.length<2)return null;
 return {...row,plates};
}
export function atlasOpening(lang,{row, name, definition, ordinal, family, group, origin, trail, action, subject, portrait=false}){
 const hero=row.plates[0];
 const text='<div class="atlas-lead-text"><p class="atlas-series">HIDDEN WORLDS <span aria-hidden="true">/</span> '+E(family)+'</p><h1>'+E(name)+'</h1><p class="atlas-invitation">'+J(lang,row.intro)+'</p></div>';
 const shot='<div class="atlas-lead-shot">'+link(hero,lang,'(max-width: 680px) 100vw, 70vw',true)+'<span class="atlas-shot-index" aria-hidden="true">'+E(ordinal)+'</span></div>';
 return '<section class="section exhibit-opening exhibit-'+E(group)+(portrait?' exhibit-portrait':'')+'" data-atlas-opening="'+E(subject)+'"><nav class="crumb atlas-trail" aria-label="'+l(lang,'パンくず','Breadcrumb')+'"><a href="'+origin+'#index">'+l(lang,'趣味図鑑','Collection')+'</a><span aria-hidden="true"> / </span><a href="'+trail[0]+'">'+E(trail[1])+'</a></nav><div class="atlas-lead">'+shot+text+'</div><div class="atlas-before"><div><p class="atlas-deck">'+J(lang,row.deck)+'</p>'+(definition?'<p class="exhibit-definition">'+E(definition)+'</p>':'')+'</div>'+action+'</div></section>';
}
export function atlasSpread(lang,row,{anchor=false,compact=false}={}){
 const photos=row.plates.slice(1);
 if(!photos.length)return anchor?'<span id="try-it" data-atlas-spread class="legacy-exhibit-anchor" aria-hidden="true"></span>':'';
 return '<section class="section atlas-spread'+(compact?' atlas-spread-compact':'')+'"'+(anchor?' id="try-it"':'')+' data-atlas-spread aria-label="'+l(lang,'見どころを写真で','Photographic highlights')+'">'+photos.map((p,i)=>'<figure class="atlas-plate">'+link(p,lang,'(max-width: 680px) 100vw, '+(photos.length===2?'45vw':'82vw'))+'<figcaption class="atlas-plate-title">'+J(lang,p.title)+'</figcaption></figure>').join('')+'</section>';
}
