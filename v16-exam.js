/* =========================================================
   讀嘟會考 v17 — 首屏「月考強化」獨立模組
   - 選年級（七/八/九）、學期（上/下）、月考（一/二/三次）
   - 自動勾選五科對應單元（皆可自由改勾）、題數即時顯示
   - 嚴格 80% 所選範圍出題＋20% 跨單元複習
   - 平日模式、一般關卡與模擬考完全不受影響
   ========================================================= */
(() => {
  "use strict";

  const SUBJS = ["chinese", "english", "math", "social", "science"];
  const SUBJ_LABEL = { chinese: "國文", english: "英文", math: "數學", social: "社會", science: "自然" };
  const BOOK_LABEL = { 1: "七上", 2: "七下", 3: "八上", 4: "八下", 5: "九上", 6: "九下" };
  const ROUND_LABEL = { 1: "第一次月考", 2: "第二次月考", 3: "第三次月考" };

  let H = null;
  let cfg = { grade: 9, sem: "up", round: 1, subject: "all", count: 10, unitsBySubj: {} };
  let session = null;
  let timerId = null;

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

  function getSelectedPools() {
    const book = calcBook(cfg.grade, cfg.sem);
    const bySubj = getBookUnits(book);
const enabled=SUBJS.filter(s=>H?.getState?.()?.midtermCfg?.subjects?.[s]!==false);
const activeSubjs=cfg.subject==='all'?enabled:[cfg.subject];
    const inScope = [];
    const perSubj = {};
    for (const s of SUBJS) {
      const selSet = new Set(cfg.unitsBySubj[s] || []);
      const list = bySubj[s].filter((u) => selSet.has(u.unit)).flatMap((u) => u.qs.map((q) => ({ q, subj: s, inScope: true })));
      perSubj[s] = list.length;
      if (activeSubjs.includes(s)) inScope.push(...list);
    }
    // Out-of-scope review pool (other units in same book or other questions from active subjects)
    const inIds = new Set(inScope.map((x) => x.q.id));
    const bank = window.GAME_DATA?.questions || {};
    const outScope = [];
    for (const s of activeSubjs) {
      const b = bank[s] || { core: [], alt: [] };
      const all = [...(b.core || []), ...(b.alt || [])].filter((q) => q.source?.book===book && !q.ai && !inIds.has(q.id));
      outScope.push(...all.map((q) => ({ q, subj: s, inScope: false })));
    }
    return { book, bySubj, activeSubjs, inScope, outScope, perSubj };
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildSessionQuestions() {
    const pools = getSelectedPools();
    const total = cfg.count || 10;const due=new Set((H?.getState?.()?.wrongBook||[]).filter(w=>!w.cleared).map(w=>w.id)),priority=(a,b)=>Number(due.has(b.q.id))-Number(due.has(a.q.id));
    const wantIn = Math.round(total * 0.8); // 80% 範圍出題
    const wantOut = total - wantIn;          // 20% 溫故跨單元

    // Balance across subjects when "all" is chosen
    let pickedIn = [];
    if (pools.activeSubjs.length > 1) {
      const buckets = {};
      for (const s of pools.activeSubjs) buckets[s] = shuffle(pools.inScope.filter((x) => x.subj === s)).sort(priority).reverse();
      let progressed = true;
      while (pickedIn.length < wantIn && progressed) {
        progressed = false;
        for (const s of pools.activeSubjs) {
          if (pickedIn.length >= wantIn) break;
          if (buckets[s].length) { pickedIn.push(buckets[s].pop()); progressed = true; }
        }
      }
    } else {
      pickedIn = shuffle(pools.inScope).sort(priority).slice(0, wantIn);
    }
    const usedIds = new Set(pickedIn.map((x) => x.q.id));
    const remOut = shuffle(pools.outScope.filter((x) => !usedIds.has(x.q.id))).sort(priority);
    const needOut = total - pickedIn.length;
    const pickedOut = remOut.slice(0, Math.max(wantOut, needOut));if(pickedOut.length<needOut)pickedIn.push(...shuffle(pools.inScope.filter(x=>!usedIds.has(x.q.id))).slice(0,needOut-pickedOut.length));
    const finalList = shuffle([...pickedIn, ...pickedOut]).slice(0, total).map((item) => {
      const opts = item.q.options || [];
      const order = opts.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      return { q: item.q, subj: item.subj, inScope: item.inScope, order };
    });
    return {
      book: pools.book,
      round: cfg.round,
      subject: cfg.subject,
      total: finalList.length,
      inScopeCount: finalList.filter((x) => x.inScope).length,
      outScopeCount: finalList.filter((x) => !x.inScope).length,
      questions: finalList,
    };
  }

  function saveCfg() {
    const st = H?.getState?.();
    if (!st) return;
    st.examBoostCfg = JSON.parse(JSON.stringify(cfg));
const m=st.midtermCfg,n=calcBook(cfg.grade,cfg.sem);
if(m&&m.anchor171!==n){m.anchor171=n;for(let i=1;i<=6;i++)m.books[i]=i===n}
    H.saveState?.();
  }

  function loadCfg() {
    const st = H?.getState?.();
{
      cfg = Object.assign({ grade: 9, sem: "up", round: 1, subject: "all", count: 10, unitsBySubj: {} }, st?.examBoostCfg || {});
    }if(st?.midtermCfg?.subjects?.[cfg.subject]===false)cfg.subject='all';
    const book = calcBook(cfg.grade, cfg.sem);
    const hasAny = SUBJS.some((s) => Array.isArray(cfg.unitsBySubj?.[s]) && cfg.unitsBySubj[s].length > 0);
    if (!hasAny) autoSelectForRound(book, cfg.round);
  }

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function syncTimer() {
    if (!session || session.done || session.awaitingNext) return;
    if (!document.getElementById("view-exam-boost")?.classList.contains("active")) return;
    const rem = Math.max(0, Math.ceil((session.deadlineMs - Date.now()) / 1000));
    session.timeLeft = rem;
    const el = document.getElementById("eb-timer-val");
    if (el) { el.textContent = `${rem}s`; el.classList.toggle("is-low", rem <= 7); }
    if (rem <= 0 && !session.timeoutApplied[session.idx]) {
      session.timeoutApplied[session.idx] = true;
      answer(-1, true);
    }
  }

  function startTimer() {
    stopTimer();
    if (!session || session.done || session.awaitingNext) return;
    session.deadlineMs = Date.now() + 45 * 1000;
    session.timeLeft = 45;
    timerId = setInterval(syncTimer, 250);
  }

  function startSession() {
    const built = buildSessionQuestions();
    if (!built.questions.length) {
      H.showToast?.("請至少勾選 1 個單元再開始月考強化！");
      return;
    }
    saveCfg();
    session = {
      ...built,
      idx: 0,
      answers: [],
      timeoutApplied: {},
      awaitingNext: false,
      done: false,
      lastFb: null,
      deadlineMs: Date.now() + 45000,
      timeLeft: 45,
      rewarded: false,
    };
    H.playSfx?.("gear");
    renderSession();
    startTimer();
  }

  function answer(dispIdx, isTimeout = false) {
    if (!session || session.done || session.awaitingNext) return;
    stopTimer();
    const item = session.questions[session.idx];
    const origIdx = isTimeout ? -1 : item.order[dispIdx];
    const ok = !isTimeout && origIdx === item.q.answer;
    session.answers[session.idx] = { subj: item.subj, inScope: item.inScope, ok, chosen: origIdx, isTimeout };
    session.awaitingNext = true;
    session.lastFb = { ok, isTimeout, chosen: origIdx, correct: item.q.answer, clue: item.q.clue || "", inScope: item.inScope };
    if (ok) {
      H.playSfx?.("hit");H.reviewHit?.(item.q);
    } else {
      H.playSfx?.("hurt");
      H.recordWrong?.("exam_boost", item.subj, item.q, origIdx);
      H.updateHeader?.();
    }
    renderSession();
  }

  function nextQuestion() {
    if (!session || session.done) return;
    if (session.idx >= session.questions.length - 1) {
      session.done = true;
      stopTimer();
      if (!session.rewarded) {
        session.rewarded = true;
        const okCnt = session.answers.filter((a) => a?.ok).length;
        const xp = Math.max(10, okCnt * 8);
        const stars = okCnt >= Math.ceil(session.total * 0.8) ? 2 : okCnt >= Math.ceil(session.total * 0.5) ? 1 : 0;
        const st = H.getState();
        if (stars > 0) st.walletStars = (st.walletStars || 0) + stars;
        H.awardXp?.(xp);
        session.xpEarned = xp;
        session.starsEarned = stars;
        H.saveState?.();
        H.updateHeader?.();
        H.playSfx?.(okCnt >= Math.ceil(session.total * 0.6) ? "win" : "fail");
      }
      renderSession();
      return;
    }
    session.idx += 1;
    session.awaitingNext = false;
    session.lastFb = null;
    renderSession();
    startTimer();
  }

  function renderConfig() {
    stopTimer();
    session = null;
    const body = document.getElementById("eb-body");
    if (!body) return;
    const pools = getSelectedPools();
    const bookName = BOOK_LABEL[pools.book] || `第 ${pools.book} 冊`;
    const wantIn = Math.round(cfg.count * 0.8);
    const wantOut = cfg.count - wantIn;
    const actualIn = Math.min(wantIn, pools.inScope.length);
const available=Math.min(cfg.count,pools.inScope.length+pools.outScope.length),outN=Math.min(available-actualIn,pools.outScope.length),pctText='範圍 '+(available-outN)+' 題＋同冊溫故 '+outN+' 題';

    body.innerHTML = `
      <div class="eb-step-card">
        <div class="eb-step-row">
          <div>
            <div class="eb-label">① 年級</div>
            <div class="eb-pills">
              ${[7, 8, 9].map((g) => `<button type="button" class="rpg-btn ${cfg.grade === g ? "" : "ghost"}" data-eb-grade="${g}">${g === 7 ? "七年級" : g === 8 ? "八年級" : "九年級"}</button>`).join("")}
            </div>
          </div>
          <div>
            <div class="eb-label">② 學期</div>
            <div class="eb-pills">
              <button type="button" class="rpg-btn ${cfg.sem === "up" ? "" : "ghost"}" data-eb-sem="up">上學期</button>
              <button type="button" class="rpg-btn ${cfg.sem === "down" ? "" : "ghost"}" data-eb-sem="down">下學期</button>
            </div>
          </div>
          <div>
            <div class="eb-label">③ 月考次</div>
            <div class="eb-pills">
              ${[1, 2, 3].map((r) => `<button type="button" class="rpg-btn ${cfg.round === r ? "" : "ghost"}" data-eb-round="${r}">${ROUND_LABEL[r]}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="eb-step-row" style="margin-top:10px;">
          <div>
            <div class="eb-label">④ 出題科目</div>
            <div class="eb-pills">
              <button type="button" class="rpg-btn ${cfg.subject === "all" ? "jade" : "ghost"}" data-eb-subj="all">範圍內綜合</button>
              ${SUBJS.filter(s=>H.getState().midtermCfg.subjects[s]!==false).map((s) => `<button type="button" class="rpg-btn ${cfg.subject === s ? "jade" : "ghost"}" data-eb-subj="${s}">${SUBJ_LABEL[s]}</button>`).join("")}
            </div>
          </div>
          <div>
            <div class="eb-label">⑤ 題數</div>
            <div class="eb-pills">
              ${[10, 15, 20].map((n) => `<button type="button" class="rpg-btn ${cfg.count === n ? "navy" : "ghost"}" data-eb-cnt="${n}">${n} 題</button>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="eb-live-summary" id="eb-live-summary">
        <div>
          <strong>📌 目前設定：${bookName}・${ROUND_LABEL[cfg.round]}（${cfg.subject === "all" ? "範圍內綜合" : SUBJ_LABEL[cfg.subject]}）</strong>
          <div style="font-size:.86rem;margin-top:3px;">
            已勾選範圍題數：<strong id="eb-total-q" style="color:#b45309;font-size:1.1rem;">${pools.inScope.length}</strong> 題｜
            出題比例：<strong>${pctText}</strong>
          </div>
          <div class="eb-subj-counts">
            ${pools.activeSubjs.map((s) => `<span>${SUBJ_LABEL[s]} <b>${pools.perSubj[s]}</b> 題</span>`).join("")}
          </div>
        </div>
        <button type="button" class="rpg-btn jade eb-start-btn" id="eb-btn-start" ${pools.inScope.length ? "" : "disabled"}>🚀 開始月考強化（${available} 題）</button>
      </div>

      <div class="eb-units-wrap">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
          <strong style="color:var(--navy-950);">📚 ${bookName} 單元範圍（初次依${ROUND_LABEL[cfg.round]}自動勾選，可自由調整）</strong>
          <button type="button" class="rpg-btn ghost" id="eb-btn-reauto" style="padding:4px 10px;font-size:.78rem;">↺ 依月考預設重勾</button>
        </div>
        <div class="eb-subj-grid">
          ${pools.activeSubjs.map((s) => {
            const units = pools.bySubj[s];
            const selSet = new Set(cfg.unitsBySubj[s] || []);
            const bookTot = units.reduce((a, u) => a + u.count, 0);
            return `<section class="eb-subj-box ${cfg.subject !== "all" && cfg.subject !== s ? "is-dim" : ""}">
              <header>
                <strong>${SUBJ_LABEL[s]}（已選 ${pools.perSubj[s]} / ${bookTot} 題）</strong>
                <span style="display:flex;gap:4px;">
                  <button type="button" data-eb-all="${s}">全選</button>
                  <button type="button" data-eb-none="${s}">清空</button>
                </span>
              </header>
              <div class="eb-unit-list">
                ${units.map((u) => `<label class="eb-unit-item ${selSet.has(u.unit) ? "is-on" : ""}">
                  <input type="checkbox" data-eb-unit="${s}|||${u.unit.replace(/"/g, "&quot;")}" ${selSet.has(u.unit) ? "checked" : ""} />
                  <span>${u.unit}</span>
                  <b>${u.count}</b>
                </label>`).join("") || `<div style="color:#64748b;font-size:.78rem;">本冊無題目</div>`}
              </div>
            </section>`;
          }).join("")}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-eb-grade]").forEach((b) => b.onclick = () => {
      cfg.grade = Number(b.dataset.ebGrade);
      autoSelectForRound(calcBook(cfg.grade, cfg.sem), cfg.round);
      saveCfg(); H.playSfx?.("click"); renderConfig();
    });
    body.querySelectorAll("[data-eb-sem]").forEach((b) => b.onclick = () => {
      cfg.sem = b.dataset.ebSem;
      autoSelectForRound(calcBook(cfg.grade, cfg.sem), cfg.round);
      saveCfg(); H.playSfx?.("click"); renderConfig();
    });
    body.querySelectorAll("[data-eb-round]").forEach((b) => b.onclick = () => {
      cfg.round = Number(b.dataset.ebRound);
      autoSelectForRound(calcBook(cfg.grade, cfg.sem), cfg.round);
      saveCfg(); H.playSfx?.("click"); renderConfig();
    });
    body.querySelectorAll("[data-eb-subj]").forEach((b) => b.onclick = () => {
      cfg.subject = b.dataset.ebSubj; saveCfg(); H.playSfx?.("click"); renderConfig();
    });
    body.querySelectorAll("[data-eb-cnt]").forEach((b) => b.onclick = () => {
      cfg.count = Number(b.dataset.ebCnt); saveCfg(); H.playSfx?.("click"); renderConfig();
    });
    body.querySelectorAll("[data-eb-all]").forEach((b) => b.onclick = () => {
      const s = b.dataset.ebAll;
      cfg.unitsBySubj[s] = pools.bySubj[s].map((u) => u.unit);
      saveCfg(); H.playSfx?.("click"); renderConfig();
    });
    body.querySelectorAll("[data-eb-none]").forEach((b) => b.onclick = () => {
      const s = b.dataset.ebNone;
      cfg.unitsBySubj[s] = [];
      saveCfg(); H.playSfx?.("click"); renderConfig();
    });
    body.querySelectorAll("[data-eb-unit]").forEach((ck) => ck.onchange = () => {
      const [s, u] = ck.dataset.ebUnit.split("|||");
      const list = new Set(cfg.unitsBySubj[s] || []);
      if (ck.checked) list.add(u); else list.delete(u);
      cfg.unitsBySubj[s] = [...list];
      saveCfg();
      renderConfig();
    });
    document.getElementById("eb-btn-reauto")?.addEventListener("click", () => {
      autoSelectForRound(calcBook(cfg.grade, cfg.sem), cfg.round);
      saveCfg(); H.playSfx?.("click"); renderConfig();
    });
    document.getElementById("eb-btn-start")?.addEventListener("click", startSession);
  }

  function renderSession() {
    const body = document.getElementById("eb-body");
    if (!body || !session) return;
    if (session.done) {
      const okCnt = session.answers.filter((a) => a?.ok).length;
      const pct = Math.round((okCnt / Math.max(1, session.total)) * 100);
      const inPct = Math.round((session.inScopeCount / Math.max(1, session.total)) * 100);
      const bySubj = {};
      session.questions.forEach((q, i) => {
        bySubj[q.subj] = bySubj[q.subj] || { ok: 0, tot: 0 };
        bySubj[q.subj].tot++;
        if (session.answers[i]?.ok) bySubj[q.subj].ok++;
      });
      body.innerHTML = `<div class="eb-result-card">
        <h2>🎉 月考強化結算（${BOOK_LABEL[session.book]}・${ROUND_LABEL[session.round]}）</h2>
        <div class="result-score-grid">
          <div class="score-box"><div class="label">答對率</div><div class="val" style="color:#0f766e;">${pct}%（${okCnt}/${session.total}）</div></div>
          <div class="score-box"><div class="label">範圍題比例</div><div class="val" style="color:#b45309;">${inPct}%（${session.inScopeCount}/${session.total}）</div></div>
          <div class="score-box"><div class="label">獲得經驗 / 星幣</div><div class="val">+${session.xpEarned || 0} EXP / +${session.starsEarned || 0} ★</div></div>
        </div>
        <div class="eb-subj-counts" style="justify-content:center;margin:10px 0;">
          ${Object.entries(bySubj).map(([s, v]) => `<span>${SUBJ_LABEL[s]}：<b>${v.ok}/${v.tot}</b></span>`).join("")}
        </div>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="rpg-btn jade" id="eb-btn-retry">↻ 同範圍再練一次</button>
          <button type="button" class="rpg-btn navy" id="eb-btn-reconfig">← 調整月考範圍</button>
          <button type="button" class="rpg-btn ghost" id="eb-btn-to-hub">返回首頁</button>
        </div>
      </div>`;
      document.getElementById("eb-btn-retry").onclick = startSession;
      document.getElementById("eb-btn-reconfig").onclick = renderConfig;
      document.getElementById("eb-btn-to-hub").onclick = () => { H.playSfx?.("click"); H.renderHub?.(); };
      return;
    }

    const item = session.questions[session.idx];
    const q = item.q;
    const fb = session.lastFb;
    body.innerHTML = `<div class="eb-quiz-card">
      <div class="eb-quiz-head">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <strong>第 ${session.idx + 1} / ${session.total} 題</strong>
          <span class="stage-tag">${SUBJ_LABEL[item.subj]}</span>
          <span class="eb-scope-pill ${item.inScope ? "in" : "out"}">${item.inScope ? "📌 本次月考範圍" : "🔄 同冊溫故"}</span>
          <span style="font-size:.76rem;color:#64748b;">範圍題 ${session.inScopeCount}/${session.total}</span>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <strong id="eb-timer-val" class="${session.timeLeft <= 7 ? "is-low" : ""}">${session.timeLeft}s</strong>
          <button type="button" class="rpg-btn ghost" id="eb-btn-exit" style="padding:4px 9px;font-size:.78rem;">結束並重設</button>
        </div>
      </div>
      ${q.audioScript ? `<div class="v16-audio-bar">
        <button type="button" class="rpg-btn jade" id="eb-audio-play" style="padding:4px 10px;font-size:.8rem;">🔊 播放聽力</button>
        <button type="button" class="rpg-btn navy" id="eb-audio-slow" style="padding:4px 10px;font-size:.8rem;">🐢 慢速播放</button>
        <button type="button" class="rpg-btn ghost" id="eb-audio-script" style="padding:4px 10px;font-size:.8rem;">📜 顯示題稿</button>
        <div id="eb-audio-status" class="v16-audio-status" hidden></div>
      </div>` : ""}
      ${q.passageBody ? `<details class="v16-passage" open><summary>${q.passageTitle || "閱讀短文"}</summary><p>${q.passageBody}</p></details>` : ""}
      <div class="v16-prompt">${q.prompt}</div>
      <div class="v16-options">
        ${item.order.map((origI, dI) => {
          let cls = "v16-opt";
          if (fb) {
            if (origI === q.answer) cls += " is-correct";
            else if (origI === fb.chosen && !fb.ok) cls += " is-wrong";
          }
          return `<button type="button" class="${cls}" data-eb-opt="${dI}" ${session.awaitingNext ? "disabled" : ""}><b>${["A","B","C","D"][dI]}</b><span>${q.options[origI]}</span></button>`;
        }).join("")}
      </div>
      ${fb ? `<div class="v16-fb ${fb.ok ? "ok" : "bad"}">
        <strong>${fb.ok ? "✓ 答對了！" : fb.isTimeout ? "⏱ 逾時未作答" : "✗ 答錯了（已排入重練）"}</strong>
        ${fb.clue ? `<div style="margin-top:4px;font-size:.84rem;">解析：${fb.clue}</div>` : ""}
        <button type="button" class="rpg-btn jade" id="eb-btn-next" style="margin-top:8px;">${session.idx >= session.questions.length - 1 ? "查看結算報告 →" : "下一題 →"}</button>
      </div>` : ""}
    </div>`;

    if (q.audioScript) {
      const stEl = document.getElementById("eb-audio-status");
      const showSc = (pfx) => { if (stEl) { stEl.hidden = false; stEl.textContent = `${pfx}${q.audioScript}`; } };
      document.getElementById("eb-audio-play")?.addEventListener("click", () => {
        if (stEl) { stEl.hidden = false; stEl.textContent = "🔊 正在播放聽力…"; }
        H.speakScript ? H.speakScript(q.audioScript, 0.95, () => showSc("語音失敗，已自動顯示題稿：")) : showSc("裝置不支援語音，題稿：");
      });
      document.getElementById("eb-audio-slow")?.addEventListener("click", () => {
        if (stEl) { stEl.hidden = false; stEl.textContent = "🐢 正在慢速播放…"; }
        H.speakScript ? H.speakScript(q.audioScript, 0.72, () => showSc("語音失敗，已自動顯示題稿：")) : showSc("裝置不支援語音，題稿：");
      });
      document.getElementById("eb-audio-script")?.addEventListener("click", () => showSc("聽力題稿："));
    }
    body.querySelectorAll("[data-eb-opt]").forEach((b) => b.onclick = () => answer(Number(b.dataset.ebOpt), false));
    document.getElementById("eb-btn-next")?.addEventListener("click", nextQuestion);
    document.getElementById("eb-btn-exit")?.addEventListener("click", () => { stopTimer(); renderConfig(); });
  }

  function open() {
    loadCfg();
    H.playSfx?.("click");
    H.showView("exam-boost");
    renderConfig();
  }

  function init(hooks) {
    H = hooks;

    document.getElementById("btn-eb-back")?.addEventListener("click", () => {
      stopTimer(); H.playSfx?.("click"); H.renderHub?.();
    });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) syncTimer(); });
    window.addEventListener("focus", () => syncTimer());
  }

  window.ExamBoost161 = {
    init,
    open,
    renderConfig,
    // Pure test helpers
    previewScope: (grade, sem, round, subject = "all", count = 10) => {
      cfg.grade = grade; cfg.sem = sem; cfg.round = round; cfg.subject = subject; cfg.count = count;
      autoSelectForRound(calcBook(grade, sem), round);
      const pools = getSelectedPools();
      const built = buildSessionQuestions();
      return { book: pools.book, inScopePool: pools.inScope.length, perSubj: pools.perSubj, total: built.total, inScopeCount: built.inScopeCount, outScopeCount: built.outScopeCount };
    },
  };
})();
