document.querySelectorAll('[data-mind]').forEach(root=>{
 const q=s=>root.querySelector(s), jp=root.lang==='ja', t=(a,b)=>jp?a:b, status=q('[role=status]');
 if(root.dataset.mind==='memory'){
  let seq=[],test=false,step=0;const slot=[...root.querySelectorAll('[data-slot]')],items=[...root.querySelectorAll('[data-item]')];
  function place(el,b){el.textContent="";let im=b.querySelector("img");if(im){let thumb=document.createElement("img");thumb.src=im.src;thumb.alt="";el.append(thumb);}const label=document.createElement("em");label.textContent=b.textContent.trim();el.append(label);}
  root.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.item!==undefined){const n=+b.dataset.item;
    if(!test){if(seq.includes(n)||seq.length===6)return;seq.push(n);place(slot[seq.length-1],b);b.disabled=true;}
    else if(n===seq[step]){place(slot[step],b);step++;status.textContent=step===6?t('６個を順に想起しました。','You recalled all six in order.'):t('次の場所へ。','Move to the next place.');}
    else status.textContent=t('その手前の場所を思い浮かべて、もう一度。','Picture the current stop and try again.');
   }
   if(b.dataset.action==='recall'&&seq.length===6){test=true;step=0;items.forEach(a=>a.disabled=false);slot.forEach(a=>a.textContent='?');status.textContent=t('玄関から順に選びます。','Start at the entrance.');}
   if(b.dataset.action==='reset'){seq=[];test=false;step=0;items.forEach(a=>a.disabled=false);slot.forEach(a=>a.textContent='—');status.textContent='';}
  });
 }
 if(root.dataset.mind==='perfume'){
  const shapes=[[88,33,12],[60,90,48],[22,67,100]],sel=[...root.querySelectorAll('select')];
  function draw(){root.querySelectorAll('[data-time]').forEach((row,i)=>row.querySelectorAll('span').forEach((bar,j)=>{const n=+sel[j].value;bar.style.width=shapes[n][i]+'%';bar.textContent=sel[j].selectedOptions[0].textContent;}));}
  sel.forEach(a=>a.addEventListener('change',draw));q('[data-action=reset]').addEventListener('click',()=>{sel.forEach((a,i)=>a.selectedIndex=i);draw();});draw();
 }
 if(root.dataset.mind==='chess'){
  const files='abcdefgh', board=q('[data-board]');let selected=false, solved=false;
  const initial={h8:'♚',h6:'♔',g6:'♕'};
  function draw(pos){board.innerHTML=Array.from({length:64},(_,i)=>{const x=i%8,y=Math.floor(i/8),s=files[x]+(8-y);return '<button aria-label="'+s+' '+(pos[s]||'')+'" data-square="'+s+'" class="sq'+(x+y)%2+'">'+(pos[s]||'')+'</button>'}).join('');}
  draw(initial);root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
   if(b.dataset.action==='reset'){selected=false;solved=false;draw(initial);status.textContent='';return;}
   const square=b.dataset.square;if(!square||solved)return;
   if(square==='g6'){selected=true;b.setAttribute('aria-pressed','true');status.textContent=t('白のクイーンを選択。移動先へ。','White queen selected. Pick a destination.');return;}
   if(!selected){status.textContent=t('まず g6 のクイーンを選択。','First select the queen on g6.');return;}
   if(['g7','h7'].includes(square)){draw({h8:'♚',h6:'♔',[square]:'♕'});solved=true;status.textContent=t('詰み。黒王は逃げられず、白王がクイーンを守っています。','Checkmate. The black king cannot escape, and the white king protects the queen.');}
   else status.textContent=t('黒王の逃げ道と、クイーンを取れるかを考えてみてください。','Check the king’s escape squares and whether it can capture the queen.');
  });
 }
});
document.querySelectorAll('[data-archive-quiz]').forEach(r=>r.addEventListener('click',e=>{const b=e.target.closest('[data-answer]');if(!b)return;const out=r.querySelector('output');out.textContent=b.dataset.answer==='1'?out.dataset.right:out.dataset.wrong;}));
