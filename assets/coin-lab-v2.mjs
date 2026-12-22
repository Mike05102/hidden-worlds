const root=document.querySelector('.coin-atlas');
if(root){
 const ja=document.documentElement.lang==='ja',t=(a,b)=>ja?a:b,$=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)],data=JSON.parse($('[data-coin-data]').textContent),byId=id=>data.find(c=>c.id===id),canvas=$('canvas'),ctx=canvas.getContext('2d'),range=$('[data-zoom]');
 const key='hidden-worlds-coin-vault-v2',cache=new Map(),clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 let coin=data[0],side='a',zoom=1,focus=[.5,.5],stamp=0,collection=[];
 try{const val=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(val))collection=[...new Set(val)].filter(x=>byId(x)).slice(0,6)}catch{}
 const url=(id,s)=>'/assets/coin-atlas/'+id+'-'+s+'.webp';
 function image(id,s){const k=id+s;if(!cache.has(k)){const i=new Image();i.src=url(id,s);cache.set(k,i);if(cache.size>5)cache.delete(cache.keys().next().value)}return cache.get(k)}
 async function draw(){
  const token=++stamp,im=image(coin.id,side);
  try{await im.decode()}catch{if(token===stamp)ctx.clearRect(0,0,900,900);return}
  if(token!==stamp)return;
  const w=im.naturalWidth,h=im.naturalHeight,factor=Math.min(900/w,900/h)*zoom,dw=w*factor,dh=h*factor;
  const x=dw<=900?(900-dw)/2:clamp(450-focus[0]*dw,900-dw,0),y=dh<=900?(900-dh)/2:clamp(450-focus[1]*dh,900-dh,0);
  ctx.fillStyle='#161a20';ctx.fillRect(0,0,900,900);ctx.drawImage(im,x,y,dw,dh);
  canvas.dataset.image=coin.id+'-'+side;canvas.dataset.crop=[x,y,dw,dh].map(x=>Math.round(x)).join(',');
  canvas.setAttribute('aria-label',coin.name+' · '+(side==='a'?t('表','obverse'):t('裏','reverse'))+' · '+zoom.toFixed(1)+'×');
  $('[data-zoom-label]').textContent=zoom.toFixed(1)+'×';image(coin.id,side==='a'?'b':'a');
 }
 function update(){
  $('[data-title]').textContent=coin.name;$('[data-story]').textContent=coin.story;$('[data-era]').textContent=coin.region+' · '+coin.date;$('[data-metal]').textContent=coin.metal;$('[data-source]').href='https://www.clevelandart.org/art/'+coin.accession;
  $('[data-observe]').textContent=coin.obs[side==='a'?0:1];$('[data-side-label]').textContent=side==='a'?t('表','OBVERSE'):t('裏','REVERSE');
  $$('[data-select]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.select===coin.id)));
  $$('[data-side]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.side===side)));
  const reverse=$('[data-reverse-preview]');if(reverse){reverse.src=url(coin.id,'b');reverse.alt=coin.name+' · '+t('裏の図柄','reverse');}
  $('[data-add]').textContent=collection.includes(coin.id)?t('✓ 棚に展示中','✓ In my vault'):t('＋ 私の棚に飾る','+ Add to my vault');$('[data-add]').disabled=collection.includes(coin.id);range.value=zoom;
  draw();
 }
 $$('[data-select]').forEach(b=>b.onclick=()=>{coin=byId(b.dataset.select);side='a';zoom=1;focus=[.5,.5];update()});
 $$('[data-side]').forEach(b=>b.onclick=()=>{side=b.dataset.side;zoom=1;focus=[.5,.5];update()});
 range.oninput=()=>{zoom=+range.value;draw()};
 $('[data-detail]').onclick=()=>{zoom=2.1;range.value=zoom;focus=[.5,.46];draw()};
 let pointer=null;
 canvas.onpointerdown=e=>{if(!e.isPrimary)return;if(zoom===1){zoom=2.1;range.value=zoom;const r=canvas.getBoundingClientRect();focus=[clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)];draw()}pointer=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(!pointer||!canvas.hasPointerCapture(e.pointerId))return;const r=canvas.getBoundingClientRect();focus=[clamp(focus[0]-(e.clientX-pointer[0])/(r.width*zoom),0,1),clamp(focus[1]-(e.clientY-pointer[1])/(r.height*zoom),0,1)];pointer=[e.clientX,e.clientY];draw()};
 canvas.onpointerup=canvas.onpointercancel=()=>pointer=null;
 canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;e.preventDefault();if(e.key==='Home'){zoom=1;focus=[.5,.5]}else{if(zoom===1)zoom=2.1;focus=[clamp(focus[0]+(e.key==='ArrowRight'?.12:e.key==='ArrowLeft'?-.12:0),0,1),clamp(focus[1]+(e.key==='ArrowDown'?.12:e.key==='ArrowUp'?-.12:0),0,1)]}range.value=zoom;draw()};
 function persist(show=false){try{localStorage.setItem(key,JSON.stringify(collection));$('[data-saved]').textContent=show?t('保存しました。次回もこの棚から。','Saved. Return to this vault next time.'):t('端末に保存済み','Saved on this device')}catch{$('[data-saved]').textContent=t('端末の保存機能を利用できません。','Device storage is unavailable.')}}
 function shelf(){
  const el=$('[data-shelf]');el.replaceChildren();$('[data-count]').textContent=collection.length+' / 6';
  for(const [at,id] of collection.entries()){const c=byId(id),card=document.createElement('article');card.dataset.shelfId=id;
   const im=document.createElement('img');im.src=url(id,'a');im.alt=c.name;card.append(im);const title=document.createElement('b');title.textContent=c.name;card.append(title);
   const buttons=document.createElement('div');for(const [name,action,disable] of [[t('←','←'),-1,at===0],[t('→','→'),1,at===collection.length-1],[t('外す','Remove'),0,false]]){const b=document.createElement('button');b.type='button';b.textContent=name;b.disabled=disable;b.setAttribute('aria-label',action===-1?t('前へ移動','Move earlier'):action===1?t('後へ移動','Move later'):t('棚から外す','Remove from vault'));b.onclick=()=>{if(action===0)collection.splice(at,1);else [collection[at],collection[at+action]]=[collection[at+action],collection[at]];shelf();update();persist()};buttons.append(b)}card.append(buttons);el.append(card)}
  if(!collection.length){const p=document.createElement('p');p.className='coin-empty';p.textContent=t('お気に入りを1枚選ぶと、ここに最初の硬貨が現れます。','Choose your first favourite to begin the vault.');el.append(p)}
  const motifs=[...new Set(collection.map(id=>byId(id).motif))],regions=[...new Set(collection.map(id=>byId(id).region))];
  $('[data-personality]').textContent=collection.length?t('あなたの棚：'+motifs.join('・')+' ／ '+regions.length+'つの地域','Your vault: '+motifs.join(' · ')+' / '+regions.length+' regions'):t('まだ誰も持っていない、あなたの組み合わせを。','Make a combination all your own.');
 }
 $('[data-add]').onclick=()=>{if(!collection.includes(coin.id)){collection.push(coin.id);shelf();update();persist();$('[data-count]').animate?.([{transform:'scale(1)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:300})}};
 $('[data-save]').onclick=()=>persist(true);
 shelf();update();
 $('[data-scan-load]').onclick=async()=>{const b=$('[data-scan-load]');b.disabled=true;b.textContent=t('読み込み中…','Loading…');try{const m=await import('./coin-scan.mjs');await m.mountCoinScan(root)}catch(e){b.disabled=false;b.textContent=t('もう一度開く','Try again');$('[data-scan-status]').textContent=t('3Dを表示できません。上の写真と美術館の原典をご覧ください。','3D is unavailable. Explore the photographs and museum record instead.');console.warn(e)}};
}
