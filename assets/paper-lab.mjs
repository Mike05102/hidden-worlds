const topics={
 cyanotype:[['葉を紙から浮かせてみる','Lift the leaf off the paper'],['同じ葉・同じ露光を想定。高さだけを変え、影の縁を見ます。','Keep the leaf and exposure fixed. Change only the gap and watch the edge of the shadow.'],['紙と葉のすき間','Gap between paper and leaf'],['紙に密着','In contact'],['先端が浮く','Tip lifted'],['根元が密着したまま、先端ほど輪郭がぼけます。露光時間の目安ではありません。','The base stays in contact while the tip softens. This does not predict exposure time.']],
 marbling:[['櫛を通して墨の筋をつくる','Pull a comb through the colors'],['同じ色の点に櫛を通します。右へ動かすと反対向きの二度目まで見られます。','Run a comb through the same spots. Move right to add a second pass in the opposite direction.'],['櫛の通り方','Comb passes'],['色を置いたまま','Untouched drops'],['反対からもう一度','Return pass'],['間隔と色は変えず、櫛が動いたところだけ輪郭が引き伸ばされます。','The colors and spacing stay the same; the edges stretch where the comb passes.']],
 bookbinding:[['三つの綴じ方を開き比べる','Open three kinds of bookbinding'],['紙の幅は同じ。綴じ方を選んでから開くと、背に隠れる場所が見えます。','Keep the paper width fixed. Pick a binding and open it to see what disappears into the spine.'],['開き具合','How far the pages open'],['閉じる','Closed'],['開く','Open'],['実物の開き方は紙や作りで変わります。この模型では使える見開きの違いを比べます。','Real books depend on paper and construction. This model compares usable spread area.']],
 'paper-cutting':[['同じ切り絵の背景を替える','Change the backdrop, not the cut'],['葉の形はそのまま。背景を引き替え、抜いた場所と残った紙のどちらが先に見えるか比べます。','The leaf stays put. Slide a new backing behind it and see whether the cutouts or the paper stand out first.'],['背景の切り替え位置','Backing split'],['濃い台紙','Dark backing'],['窓辺の光','Window light'],['背景色は穴にだけ通ります。輪郭が違って見えても、紙の形は同じです。','Only openings admit the backing color. The outline may read differently even though the paper is unchanged.']],
 quilling:[['渦をほどいて花びらにする','Open a coil and pinch it into a petal'],['紙帯の太さはそのまま。巻きを緩めてから片側をつまみ、中央の形を見ます。','Keep the paper width fixed. Loosen the coil, then pinch one side and watch what happens to its center.'],['巻き具合','Coil tension'],['きつく巻く','Tight coil'],['少し緩める','Loose coil'],['緩めると渦の間に隙間が出ます。端をつまむと、丸に向きが生まれます。','Loosening shows the gaps between turns. A pinch gives the circle a direction.']],
 'origami-tessellation':[['同じ折り柄に光を当てる','Light the same folded surface'],['光の方向を動かし、山と谷にもできる影を見ます。透かすと重なりが暗くなります。','Move the light relative to the ridges. In backlight, look for darker overlapping layers.'],['光の位置','Light direction'],['左から','Left'],['右から','Right'],['昼の窓と横からのランプでは、同じ折り目でも見える模様が変わります。','The same folds show different patterns under a window and a lamp to one side.']]
};
const controls={
 bookbinding:[['中綴じ','Pamphlet'],['和綴じ','Side stitch'],['蛇腹','Accordion']],
 quilling:[['丸く','Round'],['片側をつまむ','Pinched']],
 'origami-tessellation':[['横から照らす','Side light'],['窓に透かす','Backlight']]
};
const h=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f=n=>Number(n).toFixed(1);
const leaf='M142 156 Q158 117 164 91 Q113 94 115 71 Q133 55 151 65 Q123 40 145 31 Q164 26 176 47 Q181 17 204 22 Q220 29 214 45 Q239 29 254 42 Q268 62 241 73 Q266 74 256 96 Q236 116 202 104 Q173 125 151 166Z';
const veins='M151 155Q179 106 201 43M175 116L146 80M190 97L236 82M194 82L166 54M181 108L214 103';
const background=(fill)=>'<rect width="360" height="205" fill="'+fill+'"/>';
export function drawPaper(slug,v=45,k=0){
 const q=Math.max(0,Math.min(1,Number(v)/100));
 if(slug==='cyanotype'){
  const blur=f(q*7), edge=f(190-q*80);
  return '<defs><filter id="pl-blur"><feGaussianBlur stdDeviation="'+blur+'"/></filter><linearGradient id="pl-sharp"><stop stop-color="white"/><stop offset="'+edge/2+'%" stop-color="white"/><stop offset="100%" stop-color="black"/></linearGradient><linearGradient id="pl-tip" x1="0" y1="1" x2="1" y2="0"><stop offset="22%" stop-color="white"/><stop offset="83%" stop-color="black"/></linearGradient><mask id="pl-base"><rect width="360" height="205" fill="url(#pl-tip)"/></mask></defs>'+background('#17302d')+'<rect x="71" y="14" width="218" height="177" rx="2" fill="#155081"/><path d="'+leaf+'" fill="#f5edd3" filter="url(#pl-blur)"/><g mask="url(#pl-base)"><path d="'+leaf+'" fill="#f5edd3"/><path d="'+veins+'" stroke="#95b0ae" fill="none" stroke-width="1.4"/></g>';
 }
 if(slug==='marbling'){
  const palettes=['#f2d699','#7f4436','#2c6871','#2d3a47'];
  function ywarp(x,y){return y+q*36*Math.sin(x/25)*Math.exp(-Math.abs(y-110)/75)+Math.max(0,q-.5)*47*Math.sin(x/13+1)*Math.exp(-Math.abs(y-88)/60);}
  const p=[];
  for(let j=0;j<4;j++)for(let i=0;i<6;i++){
   const cx=53+i*51+(j%2)*9, cy=34+j*45, pts=[];
   for(let n=0;n<=48;n++){const a=n*Math.PI/24,x=cx+23*Math.cos(a),y=cy+(19+(i%2)*4)*Math.sin(a);pts.push(f(x)+','+f(ywarp(x,y)));}
   p.push('<polygon points="'+pts.join(' ')+'" fill="'+palettes[(i+2*j)%4]+'" stroke="#e7cba5" stroke-width="1"/>');
  }
  return background('#ddbe9b')+p.join('')+'<path d="M12 '+f(184-q*142)+'h336" fill="none" stroke="#fef8db" stroke-width="2" opacity=".56" stroke-dasharray="3 8"/>';
 }
 if(slug==='bookbinding'){
  const open=22+q*(137-(k===1?32:0)), l=180-open,r=180+open,g=k===1?15:4+q*3;
  const pts=(a)=>a.map(p=>f(p[0])+','+f(p[1])).join(' ');
  const face=(a,b,i)=>'<polygon points="'+pts([[a,40+(i%2)*8],[b,30+(i%2)*12],[b,169-(i%2)*8],[a,174-(i%2)*12]])+'" fill="'+(i%2?'#e1cbaa':'#f5e4c2')+'" stroke="#b49872" stroke-width="1"/>';
  let html=background('#203a38');
  if(k===2){for(let i=0;i<6;i++)html+=face(l+i*(2*open/6),l+(i+1)*(2*open/6),i);}
  else{
   html+=face(l,180,0)+face(180,r,1)+'<path d="M180 38v131" stroke="#82694f" stroke-width="'+g+'"/>';
   for(let i=0;i<(k===1?4:3);i++){const yy=52+i*(k===1?30:47);html+='<path d="M'+(180-(k===1?12:4))+' '+yy+'h'+(k===1?24:8)+'" stroke="#813e36" stroke-width="3"/>';}
   for(let i=0;i<5;i++){const y=64+i*17;html+='<path d="M'+f(l+7)+' '+y+'H'+f(179-g/2)+'M'+f(181+g/2)+' '+y+'H'+f(r-7)+'" opacity=".46" stroke="#8a725c"/>';}
  }
  return html;
 }
 if(slug==='paper-cutting'){
  const x=f(360*q);
  return background('#233444')+'<rect width="'+x+'" height="205" fill="#fce3a8"/><path fill="#759f75" fill-rule="evenodd" d="M43 18H317V188H43Z '+leaf+' M174 105Q190 67 201 44Q182 73 174 105Z"/><path d="'+veins+'" fill="none" stroke="#759f75" stroke-width="3"/><path d="M'+x+' 0v205" stroke="#fff3cf" stroke-opacity=".65" stroke-width="2"/>';
 }
 if(slug==='quilling'){
  const n=255,max=12+q*67,aMax=Math.PI*10, p=[];
  for(let i=0;i<=n;i++){const a=i/n*aMax, rr=3+i/n*max, dx=rr*Math.cos(a),dy=rr*Math.sin(a);p.push(f(180+dx+(k?Math.pow(Math.max(0,dx/(max+3)),5)*29:0))+','+f(103+dy*(k?1-Math.max(0,dx/(max+3))*.42:1)));}
  return background('#382637')+'<polyline points="'+p.join(' ')+'" fill="none" stroke="#f4aeb6" stroke-width="3.1" stroke-linecap="round"/><circle cx="180" cy="103" r="2" fill="#fff0d3"/>';
 }
 if(slug==='origami-tessellation'){
  let html=background(k?'#decda1':'#203633');
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=55+54*i, y=40+53*j;for(const [a,pts] of [[0,[[x,y-25],[x-26,y],[x,y+8]]],[1,[[x,y-25],[x+26,y],[x,y+8]]],[2,[[x-26,y],[x,y+8],[x,y+25]]],[3,[[x+26,y],[x,y+8],[x,y+25]]]]){const lum=k?[74,63,53,59][a]:[64+25*(1-q),64+25*q,32+29*(1-q),32+29*q][a]; html+='<polygon points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="hsl('+(k?'42':'43')+' 38% '+f(lum)+'%)" stroke="#5d544343" stroke-width=".6"/>';}}
  return html;
 }
 return '';
}
export const paperSlugs=Object.keys(topics);
export function renderPaper(slug,lang='ja'){
 if(!topics[slug])return '';
 const j=lang==='en'?1:0,a=topics[slug],choices=controls[slug],initial=slug==='marbling'?0:45;
 const label=(i)=>h(a[i][j]);
 return '<section class="paper-lab" data-paper-lab="'+slug+'" data-paper-state="0" id="try-it"><header><h2>'+label(0)+'</h2><p>'+label(1)+'</p></header><svg viewBox="0 0 360 205" role="img" aria-label="'+label(0)+'" data-paper-picture>'+drawPaper(slug,initial)+'</svg><div data-paper-controls hidden>'+(choices?'<div class="paper-lab-options" role="group" aria-label="'+label(0)+'">'+choices.map((x,i)=>'<button type="button" data-paper-option="'+i+'" aria-pressed="'+String(i===0)+'">'+h(x[j])+'</button>').join('')+'</div>':'')+'<label><span>'+label(2)+'</span><input type="range" min="0" max="100" value="'+initial+'" data-paper-range></label><div class="paper-lab-endpoints"><span>'+label(3)+'</span><span>'+label(4)+'</span></div><button type="button" data-paper-reset>'+(j?'Reset':'元に戻す')+'</button></div><p class="paper-lab-note">'+label(5)+'</p></section>';
}
export function mount(root){
 const s=root.dataset.paperLab,svg=root.querySelector('[data-paper-picture]'),range=root.querySelector('[data-paper-range]'),buttons=Array.from(root.querySelectorAll('[data-paper-option]')),reset=root.querySelector('[data-paper-reset]'),group=root.querySelector('[data-paper-controls]');
 if(!topics[s]||!svg||!range||!reset||!group)return;
 const initial=range.value;let mode=0;
 const paint=()=>{svg.innerHTML=drawPaper(s,range.value,mode);root.dataset.paperState=String(mode);buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(mode===n)));};
 range.addEventListener('input',paint);
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{mode=i;paint();}));
 reset.addEventListener('click',()=>{range.value=initial;mode=0;paint();});
 group.hidden=false;paint();
}
if(typeof document!=='undefined')for(const root of document.querySelectorAll('[data-paper-lab]'))mount(root);
