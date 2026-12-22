(() => {
  const init=(root)=>{
    if(root.dataset.body1Ready)return;
    root.dataset.body1Ready='1';
    const q=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
    const en=root.lang==='en', l=(j,e)=>en?e:j;
    const num=s=>Number(q(s).value);
    const say=(s)=>{q('[data-answer]').textContent=s};
    if(root.dataset.body1==='lever'){
      const update=()=>{
        const angle=num('input'), rad=angle*Math.PI/180, x=110+150*Math.sin(rad), y=46+150*Math.cos(rad);
        const lever=q('[data-lever]'); lever.setAttribute('x2',x);lever.setAttribute('y2',y);
        const mass=q('[data-mass]'); mass.setAttribute('cx',x);mass.setAttribute('cy',y);
        const force=q('[data-force]'); force.setAttribute('x1',x);force.setAttribute('x2',x);force.setAttribute('y1',y+14);force.setAttribute('y2',y+42);
        const arm=q('[data-arm]'); arm.setAttribute('x2',x);
        q('[data-label]').textContent=angle+'°';
        say(l('回そうとする力の比：','Relative turning effect: ')+Math.round(Math.sin(rad)*100)+' / 100');
      }; q('input').addEventListener('input',update);update();
    }
    if(root.dataset.body1==='judge'){
      const cases=[
        [true,l('カウント。頭上でベルと身体の停止が明瞭に確認できる。','Count it. Both the bell and the athlete are visibly stable overhead.')],
        [false,l('ノーカウント。この例ではベルが止まる前に降ろしている。','No count. The bell descends before a stable finish is shown.')],
        [true,l('カウント。上がる速さではなく、止まった瞬間がポイント。','Count it. The stable finish matters here, not the speed of ascent.')]
      ];
      let i=0, done=false, score=0;
      const taps=all('[data-vote]'), next=q('[data-next]'), frames=all('[data-frame]');
      const display=()=>{frames.forEach((el,k)=>el.hidden=k!==i);q('[data-round]').textContent=(i+1)+' / 3';done=false;taps.forEach(b=>b.disabled=false);next.hidden=true;say(l('この1回は有効？','Would you count this rep?'));};
      taps.forEach(b=>b.addEventListener('click',()=>{
        if(done)return;done=true;const good=(b.dataset.vote==='yes')===cases[i][0]; if(good)score++;
        taps.forEach(b=>b.disabled=true);
        say((good?l('正解。','Correct. '):l('判定を見てみよう。','Here is the decision. '))+cases[i][1]+(i===2?l(' 結果：',' Score: ')+score+' / 3':''));
        next.textContent=i===2?l('もう一度','Play again'):l('次の判定','Next decision');next.hidden=false;
      }));
      next.addEventListener('click',()=>{i=(i+1)%3;if(i===0)score=0;display();taps[0].focus()});display();
    }
    if(root.dataset.body1==='clubs'){
      let phase=0;
      const make=(theta,cx,dir=1)=>[cx+60*Math.sin(theta*dir),88-60*Math.cos(theta*dir)];
      const update=()=>{
        const t=num('input')/100*Math.PI*2, a=make(t,90), b=make(t+phase,230,1);
        ['a','b'].forEach((k,i)=>{
          const [x,y]=[a,b][i], node=q('[data-club-'+k+']');
          node.setAttribute('x2',x);node.setAttribute('y2',y);q('[data-dot-'+k+']').setAttribute('cx',x);q('[data-dot-'+k+']').setAttribute('cy',y);
        });
        const relation=phase===0?l('両方の先端は同じ向き。','Both tips point the same way.'):phase===Math.PI?l('先端は常に反対向き。','The tips always point in opposite directions.'):l('青が4分の1周先。','Blue leads by a quarter turn.');
        say(l('現在位置：','Position: ')+Math.round(t*180/Math.PI)+'° · '+relation);
      };
      all('[data-phase]').forEach(b=>b.addEventListener('click',()=>{phase=Number(b.dataset.phase)*Math.PI/2;all('[data-phase]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));update()}));
      q('input').addEventListener('input',update);update();
    }
    if(root.dataset.body1==='grip'){
      const update=()=>{
        const pressure=num('[data-pressure]'), texture=num('[data-texture]'), friction=.2+texture*.006, cap=2*pressure*friction, height=Math.min(90,cap), held=cap>=40;
        const block=q('[data-block]');block.setAttribute('y',held?72:137);
        q('[data-cap]').setAttribute('width',height*2.2);
        q('[data-cap]').setAttribute('fill',held?'#96d8a3':'#e3a78c');
        q('[data-p-label]').textContent=pressure;
        q('[data-t-label]').textContent=friction.toFixed(2);
        say((held?l('保持。','Held. '):l('滑る。','Slips. '))+l('支えられる重さ（模型）：','Model holding capacity: ')+cap.toFixed(1)+' / 40');
      };all('input').forEach(el=>el.addEventListener('input',update));update();
    }
  };
  const go=()=>document.querySelectorAll('[data-body1]').forEach(init);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go,{once:true});else go();
})();
