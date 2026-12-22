for(const panel of document.querySelectorAll('[data-hw-special]')){
 const name=panel.dataset.hwSpecial, ja=panel.lang==='ja', svg=panel.querySelector('svg'), img=panel.querySelector('img'), result=panel.querySelector('.special-result'), btns=[...panel.querySelectorAll('[data-special-choice]')];let timer=null,ctx=null;
 const path=(d,c='#f2c77c',w=4)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const dot=(x,y,r=8,c='#f4d28e')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#fff2d5" font-size="17">'+t+'</text>';
 const bar=(p)=>'<rect x="25" y="142" width="350" height="10" rx="5" fill="#4e6558"/><rect x="25" y="142" width="'+p*350+'" height="10" rx="5" fill="#f4c981"/>';
 function render(n,user=false){clearInterval(timer);timer=null;btns.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===n)));result.textContent=btns[n].dataset.answer;
  let s='';
  if(name==='hand-balancing'){const x=100+100*n;s=path('M70 130H330','#96b4a5')+path('M185 153L200 130L215 153')+dot(x,55,14)+path('M'+x+' 70V130')+path('M200 42V130','#fff0d1',2)+text(200,170,ja?'支点':'Support');}
  else if(name==='parkour'){s=path('M48 130L48 35H355V130M48 130H355M139 130V77H320V130','#779188')+path(['M48 130H355','M48 130H139V77H320V130H355','M48 130V35H355V130'][n], '#f2c77c',7)+dot(48,130)+dot(355,130)+text(45,170,ja?'入口':'Start')+text(355,170,ja?'出口':'Finish');}
  else if(name==='gymnastics-rings'){const x=145+55*n,p=Math.round((x-90)/220*100);s=path('M90 34H310M90 34V118M310 34V118','#9cb5aa')+path('M90 118H310')+dot(x,100,20)+text(90,166,(100-p)+'%')+text(310,166,p+'%');}
  else if(name==='slacklining'){const z=65+35*n;s=path('M25 42L200 '+z+'L375 42','#f2c77c',7)+dot(25,42)+dot(375,42)+dot(200,z)+path('M25 150H375','#759e89',2);}
  else if(name==='capoeira'){for(let i=0;i<8;i++)s+=dot(32+i*47,80,i%4===0?12:8,n===2?'#5d7368':'#e9c176');s+=text(200,132,ja?'4拍 × 2':'4 beats × 2');if(user&&n<2){const C=window.AudioContext||window.webkitAudioContext;if(C){ctx=ctx||new C();ctx.resume();let count=0;const play=()=>{if(count++>=16){clearInterval(timer);return}const o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime;o.frequency.value=n===1&&count%4===1?150:700;v.gain.setValueAtTime(.09,t);v.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(v);v.connect(ctx.destination);o.start(t);o.stop(t+.09);barUpdate(count);};play();timer=setInterval(play,600);}}}
  else if(name==='tai-chi'){s=text(200,73,[20,40,60][n]+' s')+bar(0);if(user){let start=performance.now();timer=setInterval(()=>{const p=Math.min(1,(performance.now()-start)/([20,40,60][n]*1000));svg.innerHTML=text(200,73,Math.ceil((1-p)*[20,40,60][n])+' s')+bar(p);if(p===1)clearInterval(timer)},200);}}
  else {const p=JSON.parse(panel.dataset.photos);img.src='/assets/'+p[n];s=path('M36 90H364','#66867d',3)+dot(65,90,n===0?16:8)+dot(200,90,n===1?16:8)+dot(335,90,n===2?16:8)+text(200,150,ja?'資料の観察ポイント':'Observation point');}
  svg.innerHTML=s;
  function barUpdate(k){svg.innerHTML=Array.from({length:8},(_,i)=>dot(32+i*47,80,i%4===0?12:8,i===(k-1)%8?'#fff':'#e9c176')).join('')+text(200,132,(k)+' / 16');}
 }
 btns.forEach((b,i)=>b.addEventListener('click',()=>render(i,true)));document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(timer)});render(0);
}
