/* 物理直觉共享闯关引擎的时钟、存档、错题重练和结算。 */
(() => {
  'use strict';
  const A=window.NSApp,F=window.Physics,{$,el}=A;
  const atlas=$('#physicsAtlas'), filter=$('#atlasFilter'), search=$('#atlasSearch');
  const records=()=>A.profile.physics;
  const format=(n,u)=>F.format(n)+' '+u;
  const forTopic=topic=>F.catalog.filter(q=>q.topic===topic);
  const text=(value,cls='')=>el('span',cls,value);
  const icon=name=>`<svg class="ic" aria-hidden="true"><use href="#ic-${name}"/></svg>`;
  function button(label,activate,cls='btn') {
    const b=el('button',cls,label);
    b.type='button';
    b.onclick=event=>{if(A.running)activate(b,event)};
    return b;
  }
  function header(s){
    const q=F.get(s.q);
    const name=(s.type==='review'?'错题重练':'物理直觉')+'　/　'+F.topics[q.topic];
    A.banner(name,q.title,q.body,s.index+1,s.list.length,'不限时',s.score,s.streak);
    const art=$('#physicsArt');
    art.hidden=false;
    art.innerHTML=window.PhysicsArt(q,s.locked);
    const zoom=button('',()=>{
      $('#zoomTitle').textContent=q.title;
      $('#zoomPrompt').textContent=q.body+(s.locked?'　'+q.why:'');
      const large=$('#zoomArt');
      large.innerHTML=window.PhysicsArt(q,s.locked).replaceAll('phys','detail');
      large.setAttribute('role','img');
      large.setAttribute('aria-label',q.alt||q.title);
      $('#physicsZoom').showModal();
    },'phy-zoom');
    zoom.setAttribute('aria-label','放大题图'+(q.alt?'。'+q.alt:''));
    zoom.title='放大题图';
    zoom.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg>';
    art.append(zoom);
    $('.vista').classList.add('physics-scene');
    $('.vista').dataset.topic=q.topic;
  }

  // 物理图鉴。只显示题名和个人最佳分，没有作答时看不到参考答案。
  let choose;
  const keywords={
    egg:'一个鸡蛋的重量 鸡蛋质量', tree:'一棵树的高度 树高',
    coil:'螺线管中心磁场强度 磁感应强度 B',fieldH:'螺线管中心磁场强度 H',
    oxide:'电解电容器内部电场强度 氧化铝',sunEscape:'太阳逃逸速度 第二宇宙速度',
    earthEscape:'地球逃逸速度 第二宇宙速度',scope:'示波器频率',earthB:'地磁场'
  };
  function renderAtlas(){
    const box=$('#atlasList'),term=search.value.trim().toLowerCase();
    box.replaceChildren();
    for(const [id,topic] of Object.entries(F.topics)){
      if (filter.value!=='all'&&filter.value!=='new'&&filter.value!=='weak'&&id!==filter.value)continue;
      const entries=forTopic(id).filter(item=>{
        const stat=records()[item.id];
        if (filter.value==='new'&&stat||filter.value==='weak'&&(!stat||stat.hit))return false;
        const haystack=[topic,item.title,item.variants[0].body,item.unit,keywords[item.id]].join(' ').toLowerCase();
        return term.split(/\s+/).every(word=>haystack.includes(word));
      });
      if(!entries.length)continue;
      box.append(el('h3','',topic+' · '+entries.length));
      for(const item of entries){
        const b=el('button','atlas-entry'),stat=records()[item.id];
        b.append(text(item.title),text(stat?stat.best+' 分':'未尝试',stat?.best>=95?'shining':stat?.hit?'hit':'muted'));
        b.onclick=()=>{atlas.close();choose(item.topic,item.id)};
        box.append(b);
      }
    }
    if(!box.childElementCount)box.append(el('p','muted','这里还没有题目，试试其他关键词或筛选。'));
    box.scrollTop=0;
  }
  for(const [key,title] of Object.entries({all:'全部主题',new:'未尝试',weak:'未命中',...F.topics}))filter.add(new Option(title,key));
  search.oninput=filter.onchange=renderAtlas;
  function openAtlas(topic='all'){
    if(!A.running)return;
    search.value='';filter.value=topic;
    $('#atlasIntro').textContent='点一道题，从它开始一局 8 题的主题练习。';
    renderAtlas();
    atlas.showModal();
  }
  function updateAtlas(){
    const book=records(), stats=Object.values(book), box=$('#tab-atlas');
    const count=stats.filter(r=>r.hit).length;
    const head=el('div','phy-book-head');
    head.append(el('b','','已命中 '+count+' / '+F.catalog.length),text('★ '+stats.filter(r=>r.best>=95).length+' 道精准','shining'));
    box.replaceChildren(head);
    for (const [topic,label] of Object.entries(F.topics)){
      const items=forTopic(topic), hits=items.filter(q=>book[q.id]?.hit).length;
      const row=button('',()=>openAtlas(topic),'phy-topic');
      const track=el('span','phy-track');
      track.append(el('i'));track.firstChild.style.width=100*hits/items.length+'%';
      row.append(text(label),track,text(hits+' / '+items.length));
      box.append(row);
    }
    const explore=button('搜索题目',()=>openAtlas());
    box.append(explore,el('p','muted','每题 95 分点亮一颗星。已猜对 '+stats.filter(r=>r.predicted).length+' 道不同题的追问。'));
  }
  function routeSelect(s,selectRoute){
    const select=el('select','phy-route');
    select.setAttribute('aria-label','切换物理题组');
    for(const [id,name] of Object.entries(F.routes))select.add(new Option(name,id));
    select.value=s.route;
    select.onchange=()=>{
      const id=select.value;
      select.value=s.route;
      if(A.running)selectRoute(id);
    };
    return select;
  }
  let lastNext;
  function question(board,s,change,submit){
    if(s.type==='physics')choose=change;
    const q=F.get(s.q);
    const form=el('form','phy-form');
    const tools=el('div','phy-tools');
    if(s.type==='physics'){
      tools.append(routeSelect(s,change),button('物理图鉴',()=>openAtlas(),'plain phy-book'));
    }else tools.append(text('原题重练 · 命中即可移出错题本','muted'));
    const hint=button('',b=>{
      s.hints=1;clue.hidden=!clue.hidden;
      b.setAttribute('aria-expanded',String(!clue.hidden));
      b.innerHTML=icon('hint')+(clue.hidden?'提示':'收起提示');
      A.sfx.hint();
    },'plain phy-hint');
    hint.innerHTML=icon('hint')+'提示';
    hint.setAttribute('aria-expanded','false');
    hint.setAttribute('aria-controls','phyClue');
    const reveal=button('看答案 · 0 分',(_,event)=>{
      // 下一题和看答案在小屏上可能重叠。连点同一位置时保住新题的作答机会。
      if(event.detail && lastNext && event.timeStamp-lastNext.time<450 &&
        Math.hypot(event.clientX-lastNext.x,event.clientY-lastNext.y)<30)return;
      send(true);
    },'plain phy-reveal');
    tools.append(hint,reveal);
    const clue=el('div','phy-clue',q.hint);
    clue.hidden=true;clue.id='phyClue';
    form.append(tools,clue);
    form.insertAdjacentHTML('beforeend',`
      <div class="phy-entry">
        <input id="phyInput" aria-label="我的物理估计值" aria-describedby="qTarget qNote phyReadout" type="text" inputmode="decimal" placeholder="写下你的估计" autocomplete="off" spellcheck="false" maxlength="48">
        <select id="phyUnit" aria-label="选择物理单位"></select>
        <button id="phySubmit" class="btn primary">提交估计 ${icon('arrow')}</button>
      </div>
      <div id="phyReadout" class="muted" role="status"></div>
      <div class="phy-scale">
        <div class="phy-scale-head">
          <b>数量级滑尺</b>
          <button type="button" class="btn tiny" id="phyPower" aria-label="输入十次幂指数" aria-controls="phyScientific" aria-expanded="false">×10ⁿ</button>
          <button type="button" class="btn tiny" id="phyDown">÷ 10</button><button type="button" class="btn tiny" id="phyUp">× 10</button>
        </div>
        <div id="phyScientific" hidden>
          <span id="phyFactor"></span>
          <button type="button" id="phySign" class="btn tiny" aria-label="切换指数正负号"></button>
          <input id="phyExponent" inputmode="numeric" type="text" maxlength="2" placeholder="指数" aria-label="指数绝对值" autocomplete="off">
          <button type="button" class="btn tiny" id="phyDone">完成</button>
        </div>
        <div class="phy-ruler">
          <input id="phyRange" type="range" step="0.005" aria-label="按数量级估计">
          <div class="phy-ticks" aria-hidden="true"></div>
        </div>
      </div>
      <div class="phy-rule">输入数值或拖动滑尺，越接近得分越高。相差不超过 2 倍算命中，差 10 倍得 50 分。</div>`);
    board.append(form);
    const input=$('#phyInput'),unit=$('#phyUnit'),range=$('#phyRange'),readout=$('#phyReadout');
    const ticks=$('.phy-ticks',form);
    const power=$('#phyPower'),scientific=$('#phyScientific'),exponent=$('#phyExponent'),sign=$('#phySign');
    for(const symbol of F.choices(q.unit))unit.add(new Option(symbol,symbol));
    const read=()=>F.parse(input.value,unit.value,q.unit);
    function ruler(){
      const [lo,hi]=F.scale(q,unit.value);
      range.min=lo;range.max=hi;
      ticks.replaceChildren();
      const count=(hi-lo)===3?3:4;
      for(let i=0;i<=count;i++){
        const n=Math.round(lo+(hi-lo)*i/count),mark=text(n===0?'1':n===1?'10':n===2?'100':F.power(n));
        mark.style.left=100*(n-lo)/(hi-lo)+'%';
        ticks.append(mark);
      }
      ticks.style.setProperty('--divisions',hi-lo);
    }
    function showError(msg){
      readout.textContent=msg;
      readout.className='phy-error';
      input.setAttribute('aria-invalid','true');
    }
    function preview(){
      const r=read();
      input.removeAttribute('aria-invalid');
      readout.className='muted';
      range.classList.toggle('empty',!!r.error);
      if(r.error){
        readout.textContent='可输入小数、1e-6 或带单位的数值。';
        range.value=(+range.min+ +range.max)/2;
        range.setAttribute('aria-valuetext','尚未估计');
        return;
      }
      if(unit.value!==r.unit){unit.value=r.unit;ruler()}
      const n=Math.log10(r.number);
      range.value=n;
      range.setAttribute('aria-valuetext',format(r.number,r.unit));
      const converted=r.unit===q.unit?F.choices(q.unit)[1]:q.unit;
      const other=converted?' ≈ '+format(F.convert(r.number,r.unit,converted),converted):'';
      readout.textContent=format(r.number,r.unit)+other+((n<+range.min||n>+range.max)?' · 超出滑尺范围，仍可提交':'');
    }
    // 手机十进制键盘通常没有 e 和负号。指数编辑器只改同一个答案框，提交始终使用框中显示的数。
    let factor;
    function endPower(){
      scientific.hidden=true;
      power.setAttribute('aria-expanded','false');
    }
    function applyPower(){
      exponent.value=exponent.value.replace(/[^0-9]/g,'');
      input.value=factor+(+exponent.value?'e'+(sign.textContent==='−'?'-':'')+Number(exponent.value):'');
      preview();
    }
    power.onclick=()=>{
      if(!scientific.hidden){endPower();return}
      const r=read();
      if(r.error&&input.value.trim()){showError(r.error);return}
      const [a,n]=(r.number||1).toExponential().split('e');
      factor=a;
      exponent.value=+n===0?'':String(Math.abs(+n));
      sign.textContent=+n<0||(+n===0 && +range.max<0)?'−':'+';
      $('#phyFactor').textContent=factor+' × 10 ^';
      power.setAttribute('aria-expanded','true');
      scientific.hidden=false;
      exponent.focus();exponent.select();
    };
    sign.onclick=()=>{sign.textContent=sign.textContent==='+'?'−':'+';applyPower();exponent.focus()};
    exponent.oninput=applyPower;
    $('#phyDone').onclick=()=>{endPower();power.focus({preventScroll:true})};
    exponent.onkeydown=e=>{
      if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();endPower();input.focus({preventScroll:true})}
    };
    function setNumber(number){
      endPower();
      input.value=String(+number.toPrecision(10));
      preview();
    }
    unit.onchange=()=>{
      endPower();
      const r=read();
      if(!r.error)input.value=String(r.number);
      ruler();preview();A.sfx.type();
    };
    input.oninput=()=>{endPower();preview()};
    input.onkeydown=e=>{
      if(e.isComposing)return;
      if(e.key==='Escape'){endPower();input.value='';preview()}
      if(e.key==='Enter'&&e.repeat)e.preventDefault();
    };
    range.oninput=()=>setNumber(+Math.pow(10,+range.value).toPrecision(3));
    // 点中初始游标时滑条的值没变，浏览器不会派发 input。
    range.onpointerup=()=>{if(range.classList.contains('empty'))range.oninput()};
    range.onchange=()=>A.sfx.type();
    function shift(factor){
      const r=read();
      if(r.error&&input.value.trim()){showError(r.error);return}
      const num=(r.number||1)*factor;
      if(F.parse(String(num),unit.value,q.unit).error){showError('已到输入范围边界。');return}
      setNumber(num);A.sfx.type();
    }
    $('#phyUp').onclick=()=>shift(10);$('#phyDown').onclick=()=>shift(.1);
    function send(revealed){
      if(s.locked||!A.running)return;
      const r=read();
      if(!revealed&&r.error){showError(r.error);input.focus({preventScroll:true});return}
      const target=q.range?q.range.join(' – ')+' '+q.unit:format(q.answer,q.unit);
      if(revealed)submit({points:0,ok:false,user:'未作答',revealed:true,target});
      else submit({...F.grade(q,r.value),unit:r.unit,user:format(r.number,r.unit),value:r.value,target, revealed:false});
    }
    form.onsubmit=e=>{e.preventDefault();send(false)};
    ruler();preview();
    if(!matchMedia('(pointer:coarse)').matches)input.focus({preventScroll:true});
  }

  function record(s,result){
    const book=records(), q=F.get(s.q), old=book[q.id];
    book[q.id]={
      plays:(old?.plays||0)+1, best:Math.max(old?.best||0,result.points),
      last:s.q.v, hit:!!old?.hit||result.ok, predicted:!!old?.predicted
    };
    if(s.type==='physics')s.history.push(result);
    updateAtlas();
  }
  function direction(r){
    if(r.revealed)return '已看答案 · 留待重练';
    if(Math.abs(r.log)<1e-10)return '正中目标';
    if(r.factor<1.1)return (r.log>0?'高出 ':'低了 ')+F.format(Math.abs(10**r.log-1)*100,2)+'%';
    const factor=F.format(r.factor,3);
    return r.log>0?'偏高 · 估计是参考的 '+factor+' 倍':'偏低 · 参考是估计的 '+factor+' 倍';
  }
  function meter(result){
    const line=el('div','phy-meter');
    // 量级差大时扩大比例尺，保持估计点、绿色命中区及参考线在同一对数坐标上。
    const step=Math.max(1,Math.ceil(Math.abs(result.log)/2-1e-10)), perDecade=25/step;
    const labels=step===1?['1/100','1/10','参考','10 倍','100 倍']:
      [-2,-1,0,1,2].map(k=>k===0?'参考':F.power(k*step)+' 倍');
    line.setAttribute('aria-hidden','true');
    const hitZone=el('i','phy-hit-zone');
    hitZone.style.width=2*Math.log10(2)*perDecade+'%';
    line.append(hitZone);
    labels.forEach((v,i)=>{
      const t=text(v);
      t.style.left=25*i+'%';
      line.append(t);
    });
    const mark=el('i','phy-pin');
    mark.style.left=Math.min(100,Math.max(0,50+result.log*perDecade))+'%';
    line.append(mark);
    return line;
  }
  function experiment(q,result){
    const {label,exponent,amount,unit,condition}=q.lab;
    const box=el('div','phy-lab'), output=el('output'), choices=el('div','phy-factors');
    const values=F.experiment(q);
    const showInput=n=>format(n,unit).trim();
    const powerName={1:'',2:'的平方',3:'的立方',0.5:'的平方根'}[Math.abs(exponent)];
    const relation='结果与'+label+powerName+(exponent>0?'成正比':'成反比');
    const graph=el('table','phy-graph');
    graph.hidden=true;
    const caption=graph.createCaption();
    caption.textContent=relation+'。'+(condition?condition+'。':'');
    const head=graph.createTHead().insertRow();
    for(const title of [label,'相对大小','结果'])head.append(el('th','',title));
    const body=graph.createTBody();
    const maxRatio=Math.max(...values.map(v=>v.ratio));
    function showLab(){
      const feedback=box.closest('.phy-result');
      const target=feedback.offsetHeight+24<=innerHeight?feedback:box;
      target.scrollIntoView({block:'nearest'});
    }
    for(const {input,ratio,output:value} of values){
      const row=body.insertRow(),cell=el('td'),bar=el('i');
      bar.style.width=100*ratio/maxRatio+'%';
      cell.append(bar);
      cell.setAttribute('aria-label','原来的 '+F.format(ratio,3)+' 倍');
      row.append(el('td','',showInput(input)),cell,el('td','',format(value,q.unit)));
    }
    function update(factor,inspect=true){
      const index=values.findIndex(v=>v.factor===factor);
      const {input,ratio,output:value}=values[index];
      for(let i=0;i<values.length;i++){
        choices.children[i].setAttribute('aria-pressed',String(i===index));
        body.rows[i].classList.toggle('selected',i===index);
      }
      output.textContent=(inspect?showInput(input)+' → ':'')+format(value,q.unit)+
        (factor===1?'':' · 原来的 '+F.format(ratio,3)+' 倍');
      if(inspect&&graph.hidden){
        graph.hidden=false;
        showLab();
      }
    }
    for(const {factor} of values){
      const b=button('×'+factor,()=>{update(factor);A.sfx.move()},'');
      b.value=factor;b.setAttribute('aria-label',label+'变为原来的 '+factor+' 倍');
      choices.append(b);
    }
    box.append(text('试一试 · 改变'+label),choices,output);
    const ask=button('追问一题',()=>{
      const {change,answer,choices:options}=F.prediction(q);
      const prompt=el('div','phy-follow');
      prompt.append(el('b','',(condition||'其他条件不变')+'。'+label+'从 '+showInput(amount)+' 变为 '+
        showInput(amount*change)+'（原来的 '+change+' 倍），结果约是多少？'));
      const responses=el('div','phy-options');
      prompt.append(responses,text('不计入本局分数','muted'));
      box.replaceChildren(prompt);
      for(const ratio of options){
        const b=button(format(q.answer*ratio,q.unit),()=>{
          if(result.prediction!==undefined)return;
          result.prediction=ratio===answer;
          if(result.prediction){
            records()[q.id].predicted=true;
            A.saveProfile();A.checkAwards();updateAtlas();A.sfx.good();
          }else A.sfx.hint();
          const msg=(result.prediction?'猜对了！':'你选了 '+format(q.answer*ratio,q.unit)+'。')+
            label+'变为 '+change+' 倍，结果变为 '+F.format(answer)+' 倍，约为 '+format(q.answer*answer,q.unit)+'。';
          const note=el('p',result.prediction?'hit':'shining',msg);
          note.setAttribute('role','status');note.tabIndex=-1;
          box.replaceChildren(note,text('再试试 · '+label),choices,output,graph);
          update(change);
          note.focus({preventScroll:true});
          showLab();
        },'btn');
        responses.append(b);
      }
      responses.firstChild.focus({preventScroll:true});
      prompt.scrollIntoView({block:'nearest'});
    },'btn tiny phy-ask');
    box.append(ask,graph);
    update(1,false);
    return box;
  }
  function feedback(board,s,r,advance){
    const q=F.get(s.q);
    const box=el('div','phy-result');
    const lead=el('div','phy-lead');
    lead.setAttribute('role','status');
    const disk=el('div','phy-points'+(r.ok?' hit':''));
    disk.style.setProperty('--points',r.points+'%');
    disk.append(el('strong','',r.points),text('分'));
    const score=el('div');
    const title=r.revealed?'看看怎么估':r.points>=95?'精准命中':r.ok?'命中！':r.points>=50?'数量级接近':'记下这个量级';
    score.append(el('h3','',title+(s.streak>1?' · '+s.streak+' 连击':'')),el('p','',direction(r)));
    lead.append(disk,score);
    const next=button(s.index===s.list.length-1?'查看成绩':'下一题',(_,event)=>{
      lastNext={time:event.timeStamp,x:event.clientX,y:event.clientY};
      advance();
    },'btn primary phy-next');
    next.insertAdjacentHTML('beforeend',icon('arrow'));
    lead.append(next);
    const compare=el('div','phy-values');
    const target=el('div');
    target.append(text(q.range?'参考区间':'参考值'),el('strong','',r.target));
    if(r.unit&&q.unit!==r.unit){
      const converted=(q.range||[q.answer]).map(n=>F.format(F.convert(n,q.unit,r.unit))).join(' – ');
      target.append(text('≈ '+converted+' '+r.unit,'muted'));
    }
    const user=el('div');
    user.append(text('你的估计'),el('strong','',r.user));
    if(r.unit&&q.unit!==r.unit)user.append(text('≈ '+format(r.value,q.unit),'muted'));
    compare.append(user,target);
    box.append(lead,compare);
    if(!r.revealed)box.append(meter(r));
    const explanation=el('div','phy-why');
    explanation.append(el('b','','怎么估'),document.createTextNode(q.why));
    const ref=q.source||(q.topic==='micro'?'micro':['room','gold','foil','iceberg','melt','tea','steam'].includes(q.id)?'tables':null);
    if(ref){
      const [name,href]=F.sources[ref],link=el('a','',name+' ↗');
      link.href=href;link.target='_blank';link.rel='noopener noreferrer';
      explanation.append(link);
    }
    box.append(explanation);
    if(q.lab)box.append(experiment(q,r));
    board.replaceChildren(box);
    next.focus({preventScroll:true});
    if(lead.getBoundingClientRect().top<0 || next.getBoundingClientRect().bottom>innerHeight)lead.scrollIntoView({block:'start'});
  }
  function summary(board,s,again,rank){
    const n=s.list.length;
    A.banner('物理直觉 · '+F.routes[s.route],s.score+' / '+n*100+' 分','命中 '+s.right+' / '+n+' 题　·　最高连击 '+s.best,0,0,'已结束',s.score,s.streak);
    const box=el('div','phy-summary'),tools=el('div','phy-tools');
    const save=button('记入排行榜',b=>{rank();b.disabled=true});
    save.disabled=!!s.ranked||!s.score;
    const nextRoute=s.route==='intro'?'mix':s.route;
    tools.append(button(s.route==='intro'?'挑战混合题':s.route==='today'?'重玩今日题':'再来一局',()=>again(nextRoute),'btn primary'),
      save,routeSelect(s,again),button('图鉴',()=>openAtlas(),'plain'));
    const high=s.history.filter(r=>r.log>1e-10).length,low=s.history.filter(r=>r.log< -1e-10).length;
    const predicted=s.history.filter(r=>r.prediction!==undefined);
    const extra=predicted.length?'追问猜对 '+predicted.filter(r=>r.prediction).length+' / '+predicted.length+' 题。':'';
    box.append(tools,el('p','muted','估高 '+high+' 题，估低 '+low+' 题。'+extra+'点开题目可复盘。'));
    if(s.right<n&&A.profile.mistakes.some(m=>m.kind==='physics'&&s.list.some(q=>q.id===m.id&&q.v===m.v)))
      box.append(button('去错题重练',()=>A.setMode('trail','review'),'plain phy-review'));
    s.list.forEach((ref,i)=>{
      const q=F.get(ref),r=s.history[i],row=el('details'),label=el('summary');
      label.append(text(q.title),text((r.revealed?'看了答案 · ':!r.ok?(r.log>0?'偏高':'偏低')+' · ':'')+r.points+' 分',r.ok?'hit':'shining'));
      row.append(label,el('p','muted',q.body),el('p','','估计 '+r.user+'　·　参考 '+r.target+'　·　'+direction(r)),el('p','muted',q.why));
      box.append(row);
    });
    board.replaceChildren(box);
    A.showQuestion();
    tools.firstChild.focus({preventScroll:true});
  }
  window.PhysicsView={header,question,record,feedback,summary,updateAtlas};
})();
