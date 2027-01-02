// v17.6 原冊別單元與三次月考分段，僅在選定範圍內輪替。
(() => {
  "use strict";

  const SUBJS = ["chinese", "english", "math", "social", "science"];
  const SUBJ_LABEL = { chinese: "國文", english: "英文", math: "數學", social: "社會", science: "自然" };
  const BOOK_LABEL = { 1: "七上", 2: "七下", 3: "八上", 4: "八下", 5: "九上", 6: "九下" };
  const ROUND_LABEL = { 1: "第一次月考", 2: "第二次月考", 3: "第三次月考" };

  let H = null;
  let cfg = { grade: 9, sem: "up", round: 1, subject: "all", count: 10, unitsBySubj: {} };



  function calcBook(grade, sem) {
    return (grade - 7) * 2 + (sem === "down" ? 2 : 1);
  }

  function getBookUnits(book) {
    const bank = window.GAME_DATA?.questions || {};
    const out = {};
    for (const s of SUBJS) {
      const b = bank[s] || { core: [], alt: [] };
      const all = [...(b.core || []), ...(b.alt || [])].filter((q) => !q.ai && (q.source?.book === book));
      const map = new Map();
      for (const q of all) {
        const u = q.source?.unit || "綜合單元";
        if (!map.has(u)) map.set(u, []);
        map.get(u).push(q);
      }
      out[s] = [...map.entries()]
        .sort((a, b2) => a[0].localeCompare(b2[0], "zh-Hant"))
        .map(([unit, qs]) => ({ unit, count: qs.length, qs }));
    }
    return out;
  }

  function autoSelectForRound(book, round) {
    const bySubj = getBookUnits(book);
    const chosen = {};
    for (const s of SUBJS) {
      const units = bySubj[s];
      const n = units.length;
      if (!n) { chosen[s] = []; continue; }
      const seg = Math.max(1, Math.ceil(n / 3));
      const start = round === 1 ? 0 : round === 2 ? Math.min(n - 1, seg) : Math.min(n - 1, seg * 2);
      const end = round === 3 ? n : Math.min(n, start + seg);
      let slice = units.slice(start, Math.max(start + 1, end)).map((u) => u.unit);
      if (!slice.length) slice = [units[Math.min(n - 1, round - 1)].unit];
      chosen[s] = slice;
    }
    cfg.unitsBySubj = chosen;
  }

  const $=id=>document.getElementById(id),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const short=u=>u.replace(/^[七八九][上下]・/,'');
  const copy=x=>JSON.parse(JSON.stringify(x));
  const book=()=>calcBook(cfg.grade,cfg.sem);
  const title=()=>BOOK_LABEL[book()]+'・'+ROUND_LABEL[cfg.round];
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){let k=Math.floor(Math.random()*(i+1));[a[k],a[i]]=[a[i],a[k]]}return a};
  function previewScope(grade,sem,round){
    const prev=cfg;cfg={grade,sem,round};
    const b=book();autoSelectForRound(b,round);
    const groups=getBookUnits(b),unitsBySubj=cfg.unitsBySubj;
    const ids=Object.fromEntries(SUBJS.map(s=>[s,groups[s].filter(g=>unitsBySubj[s].includes(g.unit)).flatMap(g=>g.qs.map(q=>q.id))]));
    const perSubj=Object.fromEntries(SUBJS.map(s=>[s,ids[s].length]));
    const pool=Object.values(ids).flat().length;cfg=prev;
    return {book:b,ids,perSubj,unitsBySubj,inScopePool:pool,total:Math.min(pool,10),outScopeCount:0};
  }
  function remember(){
    H.getState().examBoostCfg=copy({...cfg,version:176});H.saveState();
  }
  function open(){
    let c=H.getState().examBoostCfg||{};
    cfg={grade:[7,8,9].includes(+c.grade)?+c.grade:9,sem:c.sem==='down'?'down':'up',round:[1,2,3].includes(+c.round)?+c.round:1};
    autoSelectForRound(book(),cfg.round);
    if(c.version===176)for(const s of SUBJS)if(Array.isArray(c.unitsBySubj?.[s]))cfg.unitsBySubj[s]=cfg.unitsBySubj[s].filter(u=>c.unitsBySubj[s].includes(u));
    H.showView('exam-boost');draw();
  }
  function selection(){
    const scope=previewScope(cfg.grade,cfg.sem,cfg.round),groups=getBookUnits(book()),pool={},all=[];
    for(const s of SUBJS){
      const inRound=scope.unitsBySubj[s];
      pool[s]=groups[s].filter(g=>inRound.includes(g.unit)&&cfg.unitsBySubj[s].includes(g.unit)).flatMap(g=>g.qs);
      all.push(...pool[s]);
    }
    return {scope,groups,pool,all};
  }
  function draw(advanced=false){
    const {scope,groups,pool,all}=selection();
    function choose(k,title,opts){return '<div class="slot"><b>'+title+'</b>'+opts.map(([v,n])=>'<button data-pick="'+k+'" data-value="'+v+'" aria-pressed="'+(cfg[k]===v)+'">'+n+'</button>').join('')+'</div>'}
    const info=SUBJS.map(s=>{
      const units=cfg.unitsBySubj[s];
      return '<div class="sub"><b>'+SUBJ_LABEL[s]+'</b><div>'+units.map(u=>esc(short(u))).join('、')+(units.length?'':scope.unitsBySubj[s].length?'已取消全部單元':'無對應單元')+'</div><strong>'+(pool[s].length?pool[s].length+' 題':'缺題 0 題')+'</strong></div>'
    }).join('');
    const checks=SUBJS.map(s=>'<fieldset><legend>'+SUBJ_LABEL[s]+'</legend>'+scope.unitsBySubj[s].map((u,i)=>'<label><input type="checkbox" data-s="'+s+'" data-i="'+i+'" '+(cfg.unitsBySubj[s].includes(u)?'checked':'')+'>'+esc(short(u))+' · '+(groups[s].find(g=>g.unit===u)?.count||'缺題 0')+' 題</label>').join('')+'</fieldset>').join('');
    $('eb-body').innerHTML=`<header><div><small>三步選範圍</small><h1>月考強化</h1></div><button id="btn-eb-back">返回</button></header>
      <div class="sheet"><div class="picks">
      ${choose('grade','年級',[[7,'七年級'],[8,'八年級'],[9,'九年級']])}
      ${choose('sem','學期',[['up','上學期'],['down','下學期']])}
      ${choose('round','月考',[[1,'第一次'],[2,'第二次'],[3,'第三次']])}</div>
      <div class="range"><h2>${title()}</h2>${info}<div class="total" aria-live="polite">五科合計　${all.length} 題</div></div>
      <details ${advanced?'open':''}><summary>進階勾選 · 調整本次單元</summary>${checks}</details>
      <p>依原月考冊單元分組，部分單元跨兩次月考。請對照學校公告。出處標示為自編／待核。</p></div>
      <footer><button id="begin176" ${all.length?'':'disabled'}>開始月考戰鬥　·　${Math.min(all.length,10)} 題</button></footer>`;
    $('btn-eb-back').onclick=H.renderHub;
    $('begin176').onclick=()=>launch(false);
    const sheet=$('eb-body').querySelector('.sheet');
    for(const el of sheet.querySelectorAll('[data-pick]'))el.onclick=()=>{
      const {pick,value}=el.dataset;if(String(cfg[pick])===value)return;
      cfg[pick]=pick==='sem'?value:Number(value);autoSelectForRound(book(),cfg.round);remember();draw()
    };
    for(const el of sheet.querySelectorAll('input'))el.onchange=()=>{
      const {s}=el.dataset,scroll=sheet.scrollTop;
      cfg.unitsBySubj[s]=scope.unitsBySubj[s].filter((u,i)=>sheet.querySelector('[data-s="'+s+'"][data-i="'+i+'"]').checked);
      remember();draw(true);$('eb-body').querySelector('.sheet').scrollTop=scroll;
    };
  }
  function launch(retry){
    const {pool,all}=selection(),state=H.getState(),due=new Set(state.errors176||[]);
    remember();
    const bag={},deck=[],counts={};
    for(const s of SUBJS){
      counts[s]=pool[s].length;
      bag[s]=shuffle(pool[s].filter(q=>!retry||due.has(q.id))).sort((a,b)=>Number(due.has(b.id))-Number(due.has(a.id)));
    }
    const turn=shuffle(SUBJS.slice()),used={};let last='';
    while(deck.length<10){
      const available=turn.filter(s=>bag[s].length);
      const s=available.filter(s=>s!==last).sort((a,b)=>(used[a]||0)-(used[b]||0))[0]||available[0];
      if(!s)break;
      deck.push(bag[s].shift().id);last=s;used[s]=(used[s]||0)+1;
    }
    if(!deck.length)return;
    H.fight({deck,title:title(),counts,units:copy(cfg.unitsBySubj),book:book(),round:cfg.round,retry,eligible:all.map(q=>q.id)});
  }
  function result(b){
    const ex=b.exam176,st=H.getState(),ids=(st.errors176||[]).filter(id=>ex.eligible.includes(id));
    const data=Object.values(b.firstAnswers14||{}),total=data.filter(a=>a.isCorrect).length;
    const pct=(a,n)=>n?Math.round(a*100/n)+'%':'—';
    const lines=SUBJS.map(s=>{
      const answers=data.filter(a=>a.subject===s),right=answers.filter(a=>a.isCorrect).length,stats=new Map();
      for(const a of answers){
        const u=short(H.question(a.qId).source.unit);
        const z=stats.get(u)||[0,0];z[0]+=Number(a.isCorrect);z[1]++;stats.set(u,z);
      }
      const weakest=[...stats].filter(([,v])=>v[0]<v[1]).sort(([,a],[,b])=>a[0]/a[1]-b[0]/b[1]||b[1]-a[1])[0];
      const note=!ex.counts[s]?'缺題 0 題，已跳過':!answers.length?'本場未抽到':weakest?esc(weakest[0]):'全對';
      return '<tr><th>'+SUBJ_LABEL[s]+'</th><td>'+answers.length+'</td><td>'+right+'</td><td>'+pct(right,answers.length)+'</td><td>'+note+'</td></tr>'
    }).join('');
    H.showView('exam-boost');
    $('eb-body').innerHTML=`<header><div><small>${ex.title}</small><h1>${ex.retry?'錯題重練':'月考戰報'}</h1></div><button id="exit176">離開月考模式</button></header>
    <div class="sheet"><section class="ratio"><b>${pct(total,data.length)}</b><div>首答答對 ${total} / ${data.length} 題<br>範圍內待重練 ${ids.length} 題</div></section>
    <table><thead><tr><th>科目</th><th>作答</th><th>答對</th><th>正確率</th><th>最弱單元</th></tr></thead><tbody>${lines}</tbody></table>
    <p>每題只計首次作答。重打同一段不會覆蓋成績。</p></div>
    <footer><button id="fix176" ${ids.length?'':'disabled'}>重練錯題 · ${ids.length}</button><button id="again176">再打一場</button></footer>`;
    $('exit176').onclick=H.leave;$('again176').onclick=()=>launch(false);$('fix176').onclick=()=>launch(true);
  }
  window.ExamBoost161={init(h){H=h},open,previewScope,result};
})();
