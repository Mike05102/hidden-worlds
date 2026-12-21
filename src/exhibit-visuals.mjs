// Explanatory diagrams, not photographs or quantitative simulations.
export const exhibits = {
 'moss-terrarium':{
  room:['木の棚に並べた、形の違う三つの苔の庭','Three moss gardens in different glass vessels on a wooden cabinet'],
  making:['友人と、長いピンセットで瓶に苔を置く','Two friends placing moss in a glass jar with long tweezers'],
  title:['同じ瓶の中で、景色が変わる','Change the view inside the same jar'],
  steps:[['地面','Ground','石と苔を置く前の土台。手前に空きがあると、奥行きをつくりやすくなります。','Before the stone and moss go in, leave a little open ground near the front.'],['石','Stone','石を少し横に寄せると、反対側に小道を通せます。','Set the stone a little off-center to leave a path on the other side.'],['苔','Moss','苔をまとめて配置し、一部の土を残すと、緑の輪郭を見渡せます。','Gather the moss into patches and leave some ground visible so the green has an edge.']]
 },
 cyanotype:{
  room:['乾いた青写真を室内に飾る','A dried cyanotype displayed indoors'],
  making:['感光紙に植物を並べる準備','Arranging a botanical specimen on light-sensitive paper'],
  title:['葉の影が、青と白に分かれるまで','How the shadow divides into blue and white'],
  steps:[['配置','Arrange','一枚の葉を感光紙に置きます。葉先の密着具合で紙に残る輪郭が変わります。','Put a leaf on the treated paper. Its contact with the sheet changes the edge of the print.'],['露光','Expose','葉が光を遮った部分と、光が当たった部分が分かれます。','Areas under the leaf are shaded while the surrounding paper receives the light.'],['水洗い・乾燥','Rinse & dry','葉の影が白く残り、その周りの青が乾きながら深まります。','The leaf shadow remains pale while the blue around it deepens as the print dries.']]
 },
 suminagashi:{
  room:['墨流しの紙を額に入れて、部屋に並べる','Two framed suminagashi prints displayed indoors'],
  making:['墨の模様が移った和紙を、水面からそっと引き上げる','Lifting the washi sheet after transferring the floating ink pattern'],
  title:['水面の輪を、紙の上へ','Move the rings from water to paper'],
  steps:[['最初の輪','First ring','筆先を触れると、墨は水面を薄く広がります。','Ink spreads in a thin layer when the brush first touches the water.'],['流れ','Drift','輪が増えると、水のわずかな動きで中心と間隔がずれます。','As rings accumulate, slight movement shifts their centers and spacing.'],['転写','Transfer','紙に移るのは、そのときの形だけ。同じ模様は一枚限りです。','The sheet takes up that one arrangement before the water moves again.']]
 }
};
const svg=(stage,inner)=>'<svg class="effect effect-'+stage+'" viewBox="0 0 400 218" focusable="false" aria-hidden="true">'+inner+'</svg>';
const leaf='M191 173 C170 138 115 109 152 88 C164 79 171 87 177 84 C151 59 187 52 191 64 C197 37 218 38 221 56 C238 49 253 63 243 77 C265 70 270 92 254 109 C242 123 231 137 204 165 L196 187Z';
const leafLines='M196 173Q207 109 217 54M206 125L167 99M209 111L244 92M212 92L188 73M204 142L232 121';
const jar='<path d="M152 31H248V49Q274 54 277 87L289 174Q290 198 271 198H131Q110 198 112 174L124 87Q128 54 152 49Z" fill="#25442f" stroke="#a6b7a2" stroke-width="2"/><path d="M146 30H254M147 39H253M137 82L127 167" stroke="#d7f0d07d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M118 173Q191 158 282 175L282 180Q282 191 267 191H136Q119 191 118 173Z" fill="#9c805f"/>';
const stone='<path d="M182 169l23-34 30-13 24 21 9 29Z" fill="#a2a28b"/><path d="M205 135l30-13 24 21-30-8-15 21Z" fill="#c2bda4"/>';
const moss='<path d="M123 173C127 151 145 148 155 157C164 143 184 143 186 163C201 149 223 153 229 170Q180 165 123 175ZM243 172C248 152 254 151 263 156C270 146 277 153 280 176Z" fill="#83b14e"/><path d="M132 164l8-4m9 6l9-5m9 8l10-7m67 8l7-6m9 6l8-7" stroke="#c4d773" stroke-width="2"/>';
const paper=(fill)=>'<rect x="113" y="23" width="174" height="173" rx="3" fill="'+fill+'" stroke="#b5c7cf" stroke-width="2"/>';
const rings=(count,shift=0,col='#90b0b5')=>Array.from({length:count},(_,i)=>'<ellipse cx="'+(198+i*shift)+'" cy="'+(108-i*shift*.25)+'" rx="'+(14+i*16)+'" ry="'+(10+i*11)+'" fill="none" stroke="'+col+'" stroke-width="'+(i%3===0?2.8:1.4)+'" transform="rotate('+(-i*3)+' 200 108)"/>').join('');
export const art=(s,i)=>{
 if(s==='moss-terrarium')return svg(i,jar+(i>0?stone:'')+(i>1?moss:''));
 if(s==='cyanotype')return svg(i,paper(['#d3d48d','#6f8a83','#163d70'][i])+'<path d="'+leaf+'" fill="'+['#536746','#526b5a','#ebe7c7'][i]+'"/><path d="'+leafLines+'" stroke="'+['#b3c17c','#8eaa83','#92b0c8'][i]+'" stroke-width="2" fill="none"/>');
 return svg(i,(i===2?paper('#e8e2cc'):'<ellipse cx="200" cy="109" rx="136" ry="76" fill="#284c54" stroke="#a0b5b7" stroke-width="2"/>')+ (i===2?'<g transform="translate(53 0) scale(.73 1)">'+rings(7,2,'#333b42')+'</g>':rings([3,7][i],i?3:0,'#adc2bd')));
};
