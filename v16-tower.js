/* =========================================================
   讀嘟會考 v16 — 讀嘟會考・無限鎮妖塔・山海經圖鑑・限定扭蛋擴充・三新角色模組
   ========================================================= */
(() => {
  "use strict";

  const SUBJ_KEYS = ["chinese", "english", "math", "social", "science"];
  const SUBJ_LABEL = { chinese: "國文", english: "英文", math: "數學", social: "社會", science: "自然" };

  // 17 山海經妖怪完整建檔：10 隻已有專屬像素圖（custom:true），7 隻誠實標註封印靈影／待補專屬像素圖（生圖配額冷卻中，絕不貼圖充數）
  const CREATURES = [
    // 小怪 (5) — 全部專屬像素圖
    { id: "bifang", tier: "mob", name: "畢方", title: "獨足火鶴", element: "火", lore: "《山海經・西山經》章莪之山神鳥，形如鶴而一足，青羽赤文白喙，現則怪火起。", desc: "單足踏火、青赤羽翼的古靈鳥。", custom: true },
    { id: "ninetail_cub", tier: "mob", name: "九尾狐幼體", title: "青丘幻狐", element: "焰", lore: "《山海經・南山經》青丘之山靈獸，幼體已生九尾，尾尖常燃赤金靈火。", desc: "靈巧狡黠的九尾小狐。", custom: true },
    { id: "taotie_cub", tier: "mob", name: "饕餮幼獸", title: "青銅貪狼", element: "土", lore: "古傳四凶饕餮的幼年化身，胸前浮現青銅獸面印記，見題便想吞噬。", desc: "金角銅紋、胸懷饕餮印的小獸。", custom: true },
    { id: "zhulong_shade", tier: "mob", name: "燭龍影", title: "冥燭蛇靈", element: "曜", lore: "章尾山神龍燭龍的影子分體，睜眼微明、閉眼入夜，伴隨赤金火星。", desc: "盤旋暗霧中的赤焰燭龍殘影。", custom: true },
    { id: "xiangliu_clone", tier: "mob", name: "相柳分身", title: "毒淵三首", element: "毒", lore: "共工臣相柳之分體，蛇身多首、噴吐幽紫碧毒之霧，需速戰速決。", desc: "纏繞毒霧的翡翠三首蛇靈。", custom: true },

    // 菁英 (5) — 4 隻專屬像素圖 + 1 隻誠實待補
    { id: "qiongqi", tier: "elite", name: "窮奇", title: "翼虎凶獸", element: "風", lore: "《山海經・海內北經》四凶之一，狀如虎有翼，性喜顛倒善惡。", desc: "墨藍虎身、赤翼銅環的凶悍菁英。", custom: true },
    { id: "hundun", tier: "elite", name: "混沌", title: "六翼無面", element: "虛", lore: "《山海經・西山經》天山神鳥，狀如黃囊赤如丹火，六足四翼、渾敦無面目。", desc: "無眼無口、周身浮現紫符的六翼靈獸。", custom: true },
    { id: "taowu", tier: "elite", name: "檮杌", title: "鐵鬃暴獸", element: "鋼", lore: "上古四凶之一，傲狠難馴，虎身獠牙、長尾掃鐵。", desc: "披甲巨牙、長刺尾的狂暴菁英。", custom: true },
    { id: "jiuying", tier: "elite", name: "九嬰", title: "水火九首", element: "衡", lore: "能噴水火的九頭凶怪，左噴烈焰、右吐寒濤，極考驗五科均衡。", desc: "九首雙屬、水火齊發的強敵。", custom: true },
    { id: "bashe", tier: "elite", name: "巴蛇", title: "玄淵巨蟒", element: "淵", lore: "《山海經・海內南經》載「巴蛇食象，三歲而出其骨」，玄鱗萬丈。", desc: "吞象古蟒（專屬像素圖待補，目前顯示封印靈影）。", custom: false },

    // 每 10 層守塔 Boss (7) — 混沌獸置於 F10 首戰展示真實像素 Boss；其餘 6 隻誠實標註待補專屬圖
    { id: "hundun_boss", tier: "boss", name: "混沌獸", title: "太初無面尊主", element: "太虛", lore: "鎮妖塔十層首座守關尊主！無面虛空漩渦、六翼炎羽與金符光環壓制全場。", desc: "太初混沌完全體，無面紫金法陣守護。", custom: true },
    { id: "taotie_boss", tier: "boss", name: "饕餮", title: "萬噬古銅魔君", element: "噬金", lore: "羊身人面、目在腋下、虎齒人爪，胸腹巨口能吞萬物。", desc: "四凶之首・貪噬魔君（專屬像素圖待補）。", custom: false },
    { id: "qiongqi_king", tier: "boss", name: "窮奇王", title: "黑翼雷虎皇", element: "風雷", lore: "窮奇覺醒形態，率領罡風與雷霆鎮守高層。", desc: "四凶翼虎之王（專屬像素圖待補）。", custom: false },
    { id: "zhulong_boss", tier: "boss", name: "燭龍", title: "晝夜主宰神龍", element: "日月", lore: "視為晝、瞑為夜、吹為冬、呼為夏的章尾山古神。", desc: "執掌晝夜之古龍（專屬像素圖待補）。", custom: false },
    { id: "yinglong_boss", tier: "boss", name: "應龍", title: "雲翼天龍尊", element: "霖霆", lore: "有翼之龍，蓄水行雨、助禹治水的上古瑞獸龍皇。", desc: "雙翼天龍（專屬像素圖待補）。", custom: false },
    { id: "xingtian_boss", tier: "boss", name: "刑天", title: "舞戚戰神", element: "戰意", lore: "「刑天舞干戚，猛志固常在。」無首而以乳為目、臍為口，戰意不滅。", desc: "干戚不屈戰神（專屬像素圖待補）。", custom: false },
    { id: "chiyou_boss", tier: "boss", name: "蚩尤", title: "九黎兵主魔皇", element: "兵戈", lore: "銅頭鐵額、呼風喚雨、統御八十一兄弟的上古兵主。", desc: "上古兵主終極守塔者（專屬像素圖待補）。", custom: false },
  ];

  const MOBS = CREATURES.filter((c) => c.tier === "mob");
  const ELITES = CREATURES.filter((c) => c.tier === "elite");
  // F10 = 混沌獸（真像素 Boss），之後依序循環並逐輪強化
  const BOSS_ORDER = [
    "hundun_boss", "taotie_boss", "qiongqi_king", "zhulong_boss",
    "yinglong_boss", "xingtian_boss", "chiyou_boss"
  ];
  const BY_ID = Object.fromEntries(CREATURES.map((c) => [c.id, c]));

  const HERO_SKINS_V16 = [
    { id: "skin_whiterose_gold", heroId: "whiterose", name: "聖冠白玫瑰", rarity: "legend", aura: "drop-shadow(0 0 12px #fef08a) drop-shadow(0 0 22px #38bdf8)", tag: "聖冠覺醒", desc: "白玫瑰限定造型：金羽聖光環繞" },
    { id: "skin_blackrose_eclipse", heroId: "blackrose", name: "緋月黑玫瑰", rarity: "legend", aura: "drop-shadow(0 0 12px #f43f5e) drop-shadow(0 0 22px #a855f7)", tag: "緋月覺醒", desc: "黑玫瑰限定造型：血月荊棘紫光" },
    { id: "skin_blacksamurai_shogun", heroId: "blacksamurai", name: "修羅黑武士", rarity: "legend", aura: "drop-shadow(0 0 12px #ef4444) drop-shadow(0 0 22px #f59e0b)", tag: "修羅覺醒", desc: "黑武士限定造型：緋金居合鬼氣" },
  ];

  const TOWER_TITLES_V16 = [
    { id: "title_tower_novice", name: "鎮妖新秀", icon: "🏯", rarity: "rare", desc: "登塔限定稱號：初入鎮妖塔的勇者" },
    { id: "title_tower_hunter", name: "山海獵師", icon: "📜", rarity: "rare", desc: "登塔限定稱號：熟悉上古妖獸的獵師" },
    { id: "title_tower_breaker", name: "十層破封者", icon: "🔓", rarity: "epic", desc: "登塔限定稱號：親手擊破守塔 Boss 封印" },
    { id: "title_tower_lord", name: "萬妖鎮守使", icon: "🛡", rarity: "epic", desc: "登塔限定稱號：高層連勝的護城先鋒" },
    { id: "title_tower_myth", name: "洪荒登頂王", icon: "👑", rarity: "legend", desc: "傳說稱號：傲視鎮妖塔排行榜之王" },
  ];

  const PET_SPECS_V16 = [
    { id: "pet_bifang", creatureId: "bifang", name: "畢方靈羽", rarity: "rare", bonusDesc: "隨行夥伴：大廳與塔戰展翅伴飛" },
    { id: "pet_ninetail", creatureId: "ninetail_cub", name: "九尾幼狐", rarity: "epic", bonusDesc: "隨行夥伴：九尾赤焰守護答題" },
    { id: "pet_taotie", creatureId: "taotie_cub", name: "饕餮幼獸", rarity: "epic", bonusDesc: "隨行夥伴：青銅小獸幫你吞錯題" },
    { id: "pet_zhulong", creatureId: "zhulong_shade", name: "燭龍殘影", rarity: "legend", bonusDesc: "傳說夥伴：晝夜龍影盤旋身側" },
    { id: "pet_hundun", creatureId: "hundun", name: "混沌萌球", rarity: "legend", bonusDesc: "傳說夥伴：六翼紅球符文環繞" },
  ];

  const SHANHAI_FX_V16 = [
    { id: "fx_sup_zhulong", pool: "limited", type: "fx", cat: "山海經大招", fxSlot: "superSkin", rarity: "legend", label: "燭龍炎日", name: "大招皮膚・燭龍炎日", icon: "☀", flash: "#fbbf24", slash: "#ea580c", ring: "#dc2626", burst: ["#ffffff","#fef08a","#f97316","#b91c1c"], desc: "限定大招：睜眼為晝、炎日破屏", shardCost: 50 },
    { id: "fx_sup_hundun", pool: "limited", type: "fx", cat: "山海經大招", fxSlot: "superSkin", rarity: "legend", label: "混沌湮滅", name: "大招皮膚・混沌湮滅", icon: "🌀", flash: "#c084fc", slash: "#7e22ce", ring: "#f43f5e", burst: ["#fdf4ff","#c084fc","#7c3aed","#f43f5e"], desc: "限定大招：虛空紫金符陣湮滅", shardCost: 50 },
    { id: "fx_sup_xiangliu", pool: "limited", type: "fx", cat: "山海經大招", fxSlot: "superSkin", rarity: "epic", label: "相柳毒霧", name: "大招皮膚・相柳毒霧", icon: "🐍", flash: "#34d399", slash: "#059669", ring: "#9333ea", burst: ["#ecfdf5","#34d399","#9333ea","#10b981"], desc: "限定大招：碧紫蛇影毒瀾席捲", shardCost: 30 },
    { id: "fx_sup_rose", pool: "limited", type: "fx", cat: "山海經大招", fxSlot: "superSkin", rarity: "epic", label: "玫瑰棘華", name: "大招皮膚・玫瑰棘華", icon: "🌹", flash: "#fb7185", slash: "#be123c", ring: "#fef08a", burst: ["#fff1f2","#fb7185","#be123c","#fde047"], desc: "限定大招：紅白玫瑰花瓣與荊棘暴風", shardCost: 30 },
  ];

  const SPEC_PITY_MAX = 20;
  const UR_PITY_MAX = 50;
  const UR_HERO_SPECS_V16 = [
    { id: "ur_hero_whiterose", heroId: "whiterose", name: "UR・白玫瑰", rate: 0.5, desc: "UR 限定角色（0.5%・50抽必出任一UR）：治療連擊 x2+ 回 6 HP、大招回 20 HP" },
    { id: "ur_hero_blackrose", heroId: "blackrose", name: "UR・黑玫瑰", rate: 0.5, desc: "UR 限定角色（0.5%・50抽必出任一UR）：答錯荊棘反傷 -8 HP、大招 +25%" },
    { id: "ur_hero_blacksamurai", heroId: "blacksamurai", name: "UR・黑武士", rate: 0.5, desc: "UR 限定角色（0.5%・50抽必出任一UR）：居合斬 x3+ ×1.18、大招 ×1.32" },
  ];
  const ENEMY_ATK_SPEC = {
    bifang:        { move: "赤火掠空！",     fx: "flame",        colors: ["#fef08a","#fb923c","#dc2626"], shake: "sm", glyph: "🔥" },
    ninetail_cub:  { move: "狐火九尾！",     fx: "flame",        colors: ["#fde047","#f97316","#f43f5e"], shake: "sm", glyph: "🦊" },
    taotie_cub:    { move: "銅印噬爪！",     fx: "claw",         colors: ["#fde68a","#34d399","#92400e"], shake: "sm", glyph: "🐾" },
    zhulong_shade: { move: "燭影炎弧！",     fx: "volt",         colors: ["#fde047","#f43f5e","#6366f1"], shake: "sm", glyph: "⚡" },
    xiangliu_clone:{ move: "碧紫毒霧！",     fx: "poison",       colors: ["#6ee7b7","#10b981","#9333ea"], shake: "sm", glyph: "☠" },
    qiongqi:       { move: "黑翼裂風！",     fx: "wind",         colors: ["#e2e8f0","#f43f5e","#475569"], shake: "md", glyph: "🌪" },
    hundun:        { move: "紫符虛空震！",   fx: "void",         colors: ["#f5d0fe","#c084fc","#f97316"], shake: "md", glyph: "✦" },
    taowu:         { move: "鐵鬃獠牙衝！",   fx: "tusk",         colors: ["#fde68a","#b45309","#ef4444"], shake: "md", glyph: "💥" },
    jiuying:       { move: "水火雙吐息！",   fx: "dual_elem",    colors: ["#fb923c","#38bdf8","#ef4444"], shake: "md", glyph: "🔥" },
    bashe:         { move: "玄淵吞噬！",     fx: "abyss",        colors: ["#34d399","#0f766e","#a855f7"], shake: "md", glyph: "🌑" },
    hundun_boss:   { move: "太初虛空破！",   fx: "boss_chaos",   colors: ["#fdf4ff","#c084fc","#f43f5e","#fde047"], shake: "lg", glyph: "🌀" },
    taotie_boss:   { move: "萬噬銅淵！",     fx: "boss_maw",     colors: ["#fef08a","#ca8a04","#b91c1c","#1e293b"], shake: "lg", glyph: "👑" },
    qiongqi_king:  { move: "黑翼雷罡！",     fx: "boss_tempest", colors: ["#e0f2fe","#a855f7","#f43f5e","#fde047"], shake: "lg", glyph: "⚡" },
    zhulong_boss:  { move: "晝夜交替炎！",   fx: "boss_solar",   colors: ["#ffffff","#fef08a","#ea580c","#b91c1c"], shake: "lg", glyph: "☀" },
    yinglong_boss: { move: "雲霆決堤！",     fx: "boss_flood",   colors: ["#e0f2fe","#38bdf8","#fde047","#0284c7"], shake: "lg", glyph: "🐉" },
    xingtian_boss: { move: "干戚崩天！",     fx: "boss_axe",     colors: ["#fecaca","#ef4444","#f59e0b","#ffffff"], shake: "lg", glyph: "🪓" },
    chiyou_boss:   { move: "九黎兵戈陣！",   fx: "boss_war",     colors: ["#fde047","#dc2626","#7c3aed","#f97316"], shake: "lg", glyph: "⚔" },
  };
  let koCleanupTimer = null;
  let H = null; // hooks passed by main script
  let timerId = null;
  let busy = false;
  let curTab = "play"; // play | codex
  let abandonArmed = false;
  let abandonTimer = null;

  function art() { return window.V16_ART || { towerBg: "", heroes: {}, creatures: {} }; }

  function creatureArt(cid) {
    return art().creatures?.[cid] || null;
  }

  function renderCreatureImgOrSeal(cid, cls = "v16-enemy-sprite", isAvatar = false, locked = false) {
    const c = BY_ID[cid];
    const ca = creatureArt(cid);
    const lockCls = locked ? " is-locked" : "";
    if (ca && ca.custom && (isAvatar ? ca.avatar : ca.sprite)) {
      return `<img class="${cls}${lockCls}" src="${isAvatar ? ca.avatar : ca.sprite}" alt="${c ? c.name : cid}" />`;
    }
    // Honest sealed talisman emblem for quota-pending creatures (zero mismatched/fake art)
    const label = locked ? "未現身" : (c?.name || cid);
    const sub = locked ? "待解鎖" : "封印靈影・待補專屬圖";
    return `<div class="${cls} v16-seal-card${lockCls}" aria-label="${label}（${sub}）">
      <div class="v16-seal-ring">
        <span class="v16-seal-kanji">${locked ? "封" : (c?.name?.[0] || "妖")}</span>
      </div>
      ${isAvatar ? "" : `<div class="v16-seal-name">${label}</div><div class="v16-seal-sub">${sub}</div>`}
    </div>`;
  }

  function getLimitedPool() {
    const out = [];
    // 1. 10 real Shan Hai Jing avatars
    for (const c of CREATURES) {
      const ca = creatureArt(c.id);
      if (!ca || !ca.custom || !ca.avatar) continue;
      const rar = c.tier === "boss" ? "legend" : c.tier === "elite" ? "epic" : "rare";
      out.push({
        id: `av_shj_${c.id}`,
        pool: "limited",
        type: "avatar",
        rarity: rar,
        cat: "鎮妖塔妖怪",
        name: `妖怪頭像・${c.name}`,
        icon: c.tier === "boss" ? "👑" : c.tier === "elite" ? "👹" : "🦊",
        src: ca.avatar,
        frame: c.tier === "boss" ? "legend" : c.tier === "elite" ? "gold" : "",
        desc: `${c.title}｜山海經鎮妖塔限定頭像`,
        shardCost: rar === "legend" ? 50 : rar === "epic" ? 30 : 16,
      });
    }
    // 2. 4 Shan Hai Jing super FX
    out.push(...SHANHAI_FX_V16);
    // 3. 5 tower titles
    for (const t of TOWER_TITLES_V16) {
      out.push({
        id: t.id, pool: "limited", type: "title", rarity: t.rarity,
        cat: "登塔稱號", name: `稱號・${t.name}`, icon: t.icon,
        desc: t.desc, titleName: t.name,
        shardCost: t.rarity === "legend" ? 50 : t.rarity === "epic" ? 30 : 16,
      });
    }
    // 4. 5 companion pets (all real pixel art!)
    for (const p of PET_SPECS_V16) {
      const ca = creatureArt(p.creatureId);
      out.push({
        id: p.id, pool: "limited", type: "pet", rarity: p.rarity,
        cat: "妖怪夥伴", name: `夥伴・${p.name}`, icon: "🐾",
        src: ca?.avatar || "", sprite: ca?.sprite || "",
        creatureId: p.creatureId,
        frame: p.rarity === "legend" ? "legend" : p.rarity === "epic" ? "gold" : "",
        desc: p.bonusDesc,
        shardCost: p.rarity === "legend" ? 50 : p.rarity === "epic" ? 30 : 16,
      });
    }
    // 5. 3 new hero awakened skins
    for (const sk of HERO_SKINS_V16) {
      const ha = art().heroes?.[sk.heroId];
      out.push({
        id: sk.id, pool: "limited", type: "skin", rarity: sk.rarity,
        cat: "新角色造型", name: `造型・${sk.name}`, icon: "✨",
        heroId: sk.heroId, src: ha?.avatar || "", aura: sk.aura, tag: sk.tag,
        frame: "legend", desc: sk.desc,
        shardCost: 50,
      });
    }
    // 6. 3 UR限定角色（各約 0.5%，特殊券抽，50 抽保底必出任一 UR）
    for (const uh of UR_HERO_SPECS_V16) {
      const ha = art().heroes?.[uh.heroId];
      out.push({
        id: uh.id, pool: "limited", type: "hero", rarity: "UR",
        cat: "UR 限定角色", name: uh.name, icon: "👑",
        heroId: uh.heroId, src: ha?.avatar || "", frame: "ur",
        ratePct: uh.rate, desc: uh.desc, shardCost: 0,
      });
    }
    return out;
  }

  function ensureTowerState(st) {
    if (!st.tower || typeof st.tower !== "object") {
      st.tower = {
        bestFloor: 0,
        weekBestFloor: 0,
        weekKey: H?.monday?.() || "",
        codex: {},
        clearedBossFloors: [],
        lastRunFloor: 1,
        runActive: null,
      };
    }
    const tw = st.tower;
    if (!tw.codex || typeof tw.codex !== "object") tw.codex = {};
    if (!Array.isArray(tw.clearedBossFloors)) tw.clearedBossFloors = [];
    const wk = H?.monday?.() || "";
    if (wk && tw.weekKey !== wk) {
      tw.weekKey = wk;
      tw.weekBestFloor = 0; // weekly resets; bestFloor is PERMANENT!
    }
    if (typeof st.gachaSpecTickets !== "number") st.gachaSpecTickets = 0;
    if (typeof st.specPity !== "number") st.specPity = 0;
    if (typeof st.urPity !== "number") st.urPity = 0;
    if (!Array.isArray(st.ownedPets)) st.ownedPets = [];
    if (typeof st.equippedPet !== "string") st.equippedPet = "";
    if (!Array.isArray(st.ownedSkins)) st.ownedSkins = [];
    if (!st.equippedSkins || typeof st.equippedSkins !== "object") st.equippedSkins = {};
    return tw;
  }

  function getCreatureForFloor(floor) {
    if (floor % 10 === 0) {
      const idx = Math.floor(floor / 10) - 1;
      const cid = BOSS_ORDER[idx % BOSS_ORDER.length];
      const cycle = Math.floor(idx / BOSS_ORDER.length) + 1;
      return { creature: BY_ID[cid], cycle, isBoss: true, isElite: false };
    }
    if (floor % 5 === 0) {
      const idx = Math.floor(floor / 5) - 1;
      const cycle = Math.floor(idx / ELITES.length) + 1;
      return { creature: ELITES[idx % ELITES.length], cycle, isBoss: false, isElite: true };
    }
    const cidIdx = (floor - 1) % MOBS.length;
    const cycle = Math.floor((floor - 1) / 10) + 1;
    return { creature: MOBS[cidIdx], cycle, isBoss: false, isElite: false };
  }

  function floorTimeLimit(floor) {
    const isBoss = floor % 10 === 0;
    const base = Math.max(15, 42 - Math.floor((floor - 1) / 3) * 2);
    return isBoss ? Math.max(18, base + 3) : base;
  }

  function floorMaxHp(floor, info) {
    const cycMult = Math.pow(1.35, Math.max(0, info.cycle - 1));
    if (info.isBoss) return Math.round((75 + floor * 2.2) * cycMult);
    if (info.isElite) return Math.round((52 + floor * 1.6) * cycMult);
    return Math.round((34 + floor * 1.1) * cycMult);
  }

  function floorPrimarySubject(floor) {
    return SUBJ_KEYS[(floor - 1) % 5];
  }

  function isWeakFloor(floor) {
    const weak = H?.weakSubject?.() || "";
    return !!weak && floorPrimarySubject(floor) === weak;
  }

  function pickQuestionsForFloor(floor) {
    // 5 questions rotating all 5 subjects, scaling difficulty with floor
    const offset = (floor - 1) % 5;
    const subjects = Array.from({ length: 5 }, (_, i) => SUBJ_KEYS[(offset + i) % 5]);
    const targetDiff = floor <= 5 ? [1, 2] : floor <= 15 ? [2, 3] : [3, 2];
    const bank = window.GAME_DATA?.questions || {};
    return subjects.map((subj) => {
      const b = bank[subj] || { core: [], alt: [] };
      const all = [...(b.core || []), ...(b.alt || [])].filter((q) => !q.ai && Array.isArray(q.options) && q.options.length >= 2);
      const preferred = all.filter((q) => targetDiff.includes(q.difficulty || 2));
      const pool = preferred.length >= 3 ? preferred : all;
      const q = pool[Math.floor(Math.random() * pool.length)];
      // shuffled display order
      const order = q.options.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      return { subj, id: q.id, order };
    });
  }

  function getQuestionById(subj, id) {
    const b = window.GAME_DATA?.questions?.[subj];
    if (!b) return null;
    return [...(b.core || []), ...(b.alt || [])].find((q) => q.id === id) || null;
  }

  function recordFloorPeak(floor) {
    const st = H.getState();
    const tw = ensureTowerState(st);
    let newBest = false;
    if (floor > (tw.bestFloor || 0)) { tw.bestFloor = floor; newBest = true; }
    if (floor > (tw.weekBestFloor || 0)) tw.weekBestFloor = floor;
    tw.lastRunFloor = floor;
    return newBest;
  }

  function unlockCodex(cid, floor) {
    const st = H.getState();
    const tw = ensureTowerState(st);
    const prev = tw.codex[cid];
    if (!prev) {
      tw.codex[cid] = { count: 1, firstFloor: floor };
      return true;
    }
    prev.count = (prev.count || 0) + 1;
    return false;
  }

  function startFloor(run, floor, keepHp = true) {
    const st = H.getState();
    const info = getCreatureForFloor(floor);
    const maxHp = floorMaxHp(floor, info);
    const qList = pickQuestionsForFloor(floor);
    const tLim = floorTimeLimit(floor);
    run.floor = floor;
    run.creatureId = info.creature.id;
    run.cycle = info.cycle;
    run.isBoss = info.isBoss;
    run.isElite = info.isElite;
    run.enemyMaxHp = maxHp;
    run.enemyHp = maxHp;
    run.qList = qList;
    run.qIdx = 0;
    run.timeLimit = tLim;
    run.timeLeft = tLim;
    run.deadlineMs = Date.now() + tLim * 1000;
    run.timeoutKey = "";
    run.awaitingNext = false;
    run.lastFeedback = null;
    run.chestPending = null;
    run.dropPending = null;
    run.skipPending = 0;
    run.floorMistakes = 0;
    run.weakFloor = isWeakFloor(floor);
    run.enemyVanished = false;
    run.koDone = false;
    run.koMode = "";
    run.enemyAttacking = false;
    run.enemyAtkSpec = null;
    if (!keepHp) {
      run.heroMaxHp = H.heroMaxHp();
      run.heroHp = run.heroMaxHp;
      run.superGauge = 0;
      run.streak = 0;
      run.totalAnswered = 0;
      run.totalCorrect = 0;
      run.bossesDefeated = 0;
    }
    recordFloorPeak(floor);
    st.tower.runActive = run;
    H.saveState();
  }

  function startNewRun(startFloorNum = 1) {
    const st = H.getState();
    const tw = ensureTowerState(st);
    const run = {
      startedAtMs: Date.now(),
      heroId: H.activeHero().id,
      heroMaxHp: H.heroMaxHp(),
      heroHp: H.heroMaxHp(),
      superGauge: 0,
      streak: 0,
      maxStreak: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      bossesDefeated: 0,
      specTicketsEarned: 0,
      floor: startFloorNum,
      qIdx: 0,
      awaitingNext: false,
      heroPose: "idle",
      enemyHit: false,
      enemyVanished: false,
      dead: false,
    };
    startFloor(run, startFloorNum, false);
    tw.runActive = run;
    H.saveState();
    H.syncArena?.();
    H.updateHeader?.();
    render();
    startTimer();
  }

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function syncTimer() {
    const st = H?.getState?.();
    const run = st?.tower?.runActive;
    if (!run || run.awaitingNext || run.dead) return;
    if (!document.getElementById("view-tower")?.classList.contains("active")) return;
    if (curTab !== "play") return;
    if (!Number.isFinite(run.deadlineMs) || run.deadlineMs <= 0) {
      run.deadlineMs = Date.now() + Math.max(0, run.timeLeft || run.timeLimit) * 1000;
    }
    const rem = Math.max(0, Math.ceil((run.deadlineMs - Date.now()) / 1000));
    run.timeLeft = rem;
    const tEl = document.getElementById("v16-timer-val");
    const tBar = document.getElementById("v16-timer-bar");
    if (tEl) {
      tEl.textContent = `${rem}s`;
      tEl.classList.toggle("is-low", rem <= 7);
    }
    if (tBar) {
      const pct = Math.max(0, Math.min(100, (rem / Math.max(1, run.timeLimit)) * 100));
      tBar.style.width = `${pct}%`;
      tBar.classList.toggle("is-low", rem <= 7);
    }
    if (rem <= 0) {
      const key = `${run.floor}-${run.qIdx}`;
      if (run.timeoutKey === key) return;
      run.timeoutKey = key;
      submitAnswer(-1, true);
    }
  }

  function startTimer() {
    stopTimer();
    const run = H?.getState?.()?.tower?.runActive;
    if (!run || run.awaitingNext || run.dead) return;
    if (!Number.isFinite(run.deadlineMs) || run.deadlineMs <= 0) {
      run.deadlineMs = Date.now() + Math.max(1, run.timeLeft || run.timeLimit) * 1000;
    }
    syncTimer();
    timerId = setInterval(syncTimer, 250);
  }

  function applyHeroPassiveCorrect(heroId, streak, isSuper) {
    if (heroId === "whiterose") {
      if (isSuper) return { heal: 20, dmgMult: 1.0, note: "白玫瑰大招：回復 +20 HP！" };
      if (streak >= 2) return { heal: 6, dmgMult: 1.0, note: "白玫瑰連擊治療：+6 HP" };
    }
    if (heroId === "blackrose") {
      if (isSuper) return { heal: 0, dmgMult: 1.25, note: "黑玫瑰荊棘大招：額外 +25% 荊棘暴擊！" };
      if (streak >= 3) return { heal: 0, dmgMult: 1.12, note: "黑玫瑰荊棘連擊：+12% 傷害" };
    }
    if (heroId === "blacksamurai") {
      if (isSuper) return { heal: 0, dmgMult: 1.32, note: "黑武士居合奧義：無明一閃 ×1.32！" };
      if (streak >= 3) return { heal: 0, dmgMult: 1.18, note: "黑武士居合暴擊：×1.18！" };
    }
    return { heal: 0, dmgMult: 1.0, note: "" };
  }

  function applyHeroPassiveWrong(heroId) {
    if (heroId === "blackrose") {
      return { thornDmg: 8, note: "黑玫瑰荊棘反傷 −8 HP！" };
    }
    return { thornDmg: 0, note: "" };
  }

  function flashFx(text, cls = "") {
    const stage = document.getElementById("v16-stage");
    if (!stage) return;
    const old = stage.querySelector(".v16-pop-banner");
    if (old) old.remove();
    const el = document.createElement("div");
    el.className = `v16-pop-banner ${cls}`;
    el.textContent = text;
    stage.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  function spawnTowerParticles(mode, colors) {
    const stage = document.getElementById("v16-stage");
    if (!stage || document.body.classList.contains("no-motion")) return;
    const cols = Array.isArray(colors) && colors.length ? colors : ["#fef08a", "#fb923c", "#f43f5e", "#e2e8f0"];
    if (mode === "boss-ash" || mode === "ash") {
      const cnt = mode === "boss-ash" ? 36 : 22;
      if (mode === "boss-ash") {
        const ring = document.createElement("div");
        ring.className = "v16-shock-ring";
        stage.appendChild(ring);
        setTimeout(() => ring.remove(), 950);
      }
      for (let i = 0; i < cnt; i++) {
        const pt = document.createElement("span");
        pt.className = "v16-ash-dot";
        const ang = (Math.PI * 2 * i) / cnt + (Math.random() - 0.5) * 0.4;
        const dist = (mode === "boss-ash" ? 75 : 48) + Math.random() * 88;
        pt.style.setProperty("--dx", `${Math.round(Math.cos(ang) * dist)}px`);
        pt.style.setProperty("--dy", `${Math.round(Math.sin(ang) * dist - 42)}px`);
        pt.style.background = cols[i % cols.length];
        pt.style.width = pt.style.height = `${5 + (i % 5) * 2}px`;
        pt.style.animationDelay = `${(i % 6) * 28}ms`;
        stage.appendChild(pt);
        setTimeout(() => pt.remove(), 1100);
      }
    } else if (mode === "launch") {
      const tr = document.createElement("div");
      tr.className = "v16-launch-streak";
      stage.appendChild(tr);
      setTimeout(() => tr.remove(), 800);
    }
  }

  function spawnEnemyAtkFx(creatureId) {
    const stage = document.getElementById("v16-stage");
    const spec = ENEMY_ATK_SPEC[creatureId] || { move: "妖氣襲擊！", fx: "flame", colors: ["#fde047","#fb923c","#dc2626"], shake: "sm", glyph: "💥" };
    if (!stage) return spec;
    const isMotion = !document.body.classList.contains("no-motion");
    if (isMotion) {
      const beam = document.createElement("div");
      beam.className = `v16-enemy-fx fx-${spec.fx}`;
      beam.style.setProperty("--fx-c1", spec.colors[0]);
      beam.style.setProperty("--fx-c2", spec.colors[1] || spec.colors[0]);
      beam.style.setProperty("--fx-c3", spec.colors[2] || spec.colors[0]);
      beam.innerHTML = `<span class="v16-enemy-fx-glyph">${spec.glyph}</span>`;
      stage.appendChild(beam);
      setTimeout(() => beam.remove(), spec.shake === "lg" ? 950 : 680);

      const shakeCls = `is-shake-${spec.shake}`;
      stage.classList.remove("is-shake-sm", "is-shake-md", "is-shake-lg");
      void stage.offsetWidth;
      stage.classList.add(shakeCls);
      setTimeout(() => stage.classList.remove(shakeCls), 520);

      for (let i = 0; i < (spec.shake === "lg" ? 18 : spec.shake === "md" ? 12 : 8); i++) {
        const sp = document.createElement("span");
        sp.className = "v16-hit-spark";
        sp.style.setProperty("--sx", `${Math.round((Math.random() - 0.5) * 90)}px`);
        sp.style.setProperty("--sy", `${Math.round((Math.random() - 0.5) * 75)}px`);
        sp.style.background = spec.colors[i % spec.colors.length];
        stage.appendChild(sp);
        setTimeout(() => sp.remove(), 580);
      }
    }
    return spec;
  }

  function showChestBanner(info) {
    const mount = document.getElementById("v16-chest-mount");
    if (!mount) return;
    mount.hidden = false;
    mount.innerHTML = `<div class="v16-chest-card">
      <div style="font-size:2.4rem;">🎁</div>
      <h3>第 ${info.floor} 層守塔寶箱開啟！</h3>
      <p>擊破 <strong>${info.bossName}</strong>${info.isNewCodex ? "　✨ <strong>山海經圖鑑新解鎖！</strong>" : ""}</p>
      <div class="v16-chest-rewards">
        <span>🎟 特殊扭蛋券 <strong>+${info.specTickets}</strong>${info.isWeak ? "（弱科層雙倍！）" : ""}</span>
        <span>⭐ 星幣 <strong>+${info.stars}</strong></span>
        <span>⚡ EXP <strong>+${info.xp}</strong></span>
      </div>
      <button type="button" class="rpg-btn jade" id="v16-chest-ok">收下寶箱，繼續攀登 →</button>
    </div>`;
    document.getElementById("v16-chest-ok").onclick = () => {
      const st = H.getState();
      const run = st?.tower?.runActive;
      if (run) {
        run.chestPending = null;
        H.saveState();
      }
      mount.hidden = true;
      H.updateHeader?.();
      nextStep();
    };
  }

  function completeCurrentFloor(run, viaSuper) {
    const st = H.getState();
    const tw = ensureTowerState(st);
    const c = BY_ID[run.creatureId];
    const isNew = unlockCodex(run.creatureId, run.floor);
    run.enemyHp = 0;
    run.enemyVanished = true;
    run.koDone = false;
    run.koMode = run.isBoss ? "boss-ash" : (Math.random() < 0.5 ? "ash" : "launch");
    H.playSfx?.(run.isBoss ? "ko" : "tier");
    const xp = run.isBoss ? 50 : run.isElite ? 30 : 18;
    const stars = run.isBoss ? 2 : run.isElite ? 1 : 0;
    if (stars > 0) st.walletStars = (st.walletStars || 0) + stars;
    H.awardXp?.(xp);

    if (run.isBoss) {
      run.bossesDefeated = (run.bossesDefeated || 0) + 1;
      if (!tw.clearedBossFloors.includes(run.floor)) tw.clearedBossFloors.push(run.floor);
      const specAdd = run.weakFloor ? 2 : 1;
      st.gachaSpecTickets = (st.gachaSpecTickets || 0) + specAdd;
      run.specTicketsEarned = (run.specTicketsEarned || 0) + specAdd;
      run.chestPending = {
        floor: run.floor,
        bossName: c?.name || "守塔 Boss",
        isNewCodex: isNew,
        specTickets: specAdd,
        isWeak: run.weakFloor,
        stars,
        xp,
      };
      // Auto-unlock title milestones
      const addTitle = (id) => {
        if (!st.unlockedTitles.includes(id)) st.unlockedTitles.push(id);
      };
      addTitle("title_tower_breaker");
      if (run.floor >= 30) addTitle("title_tower_lord");
      if (run.floor >= 50) addTitle("title_tower_myth");
    }

    // Streak skip: 5+ consecutive => +1 floor; 10+ consecutive => +2 floors (never skip 5× elite OR 10× boss floors!)
    let skipAdd = 0;
    if (!run.isBoss && run.streak >= 5) {
      const want = run.streak >= 10 ? 2 : 1;
      let target = run.floor + 1;
      for (let i = 0; i < want; i++) {
        if (target % 5 === 0) break; // stop AT elite (5×) or boss (10×) floor!
        target += 1;
      }
      skipAdd = Math.max(0, target - (run.floor + 1));
    }
    run.skipPending = skipAdd;
    run.clearMsg = `${viaSuper ? "⚡ 大招直接清層！" : "✨ 成功清層！"}解鎖【${c?.name || ""}】${isNew ? "（新圖鑑）" : ""}，+${xp} EXP${stars ? ` / +${stars} ★` : ""}${skipAdd ? `｜連對跳層 +${skipAdd}！` : ""}`;
    recordFloorPeak(run.floor);
    H.syncArena?.();
    H.updateHeader?.();
    H.saveState();
  }

  function submitAnswer(dispIdx, isTimeout = false) {
    if (busy) return;
    const st = H.getState();
    const run = st.tower.runActive;
    if (!run || run.awaitingNext || run.dead) return;
    stopTimer();
    const slot = run.qList[run.qIdx];
    const q = slot ? getQuestionById(slot.subj, slot.id) : null;
    if (!q) return;

    const origIdx = isTimeout ? -1 : slot.order[dispIdx];
    const isCorrect = !isTimeout && origIdx === q.answer;
    const hero = H.activeHero();
    run.totalAnswered = (run.totalAnswered || 0) + 1;
    run.awaitingNext = true;
    run.deadlineMs = 0;
    run.clearMsg = "";
    run.dropPending = null;
    run.chestPending = null;
    run.skipPending = 0;

    let pendingBanner = null;
    let pendingTowerFx = null;
    if (isCorrect) {
      run.totalCorrect = (run.totalCorrect || 0) + 1;H.reviewHit?.(q);
      run.streak = (run.streak || 0) + 1;
      run.maxStreak = Math.max(run.maxStreak || 0, run.streak);
      let isSuper = false;
      if ((run.superGauge || 0) >= 100) {
        isSuper = true;
        run.superGauge = 0;
      } else {
        const gain = run.streak >= 3 ? 35 : 25;
        run.superGauge = Math.min(100, (run.superGauge || 0) + gain);
      }
      const pas = applyHeroPassiveCorrect(hero.id, run.streak, isSuper);
      if (pas.heal > 0) run.heroHp = Math.min(run.heroMaxHp, run.heroHp + pas.heal);
      const eqW = window.J?.equip?.(hero.id) || null;
      const wBonus = eqW?.bonus || 0;
      const wMove = eqW && window.J?.moveName ? window.J.moveName(eqW, null, isSuper) : "";
      const baseDmg = Math.round((14 + (run.streak >= 5 ? 8 : run.streak >= 3 ? 5 : 2)) * pas.dmgMult) + wBonus;
      const dmg = isSuper ? run.enemyHp : baseDmg; // 氣條大招直接清層！
      run.enemyHp = Math.max(0, run.enemyHp - dmg);
      run.heroPose = isSuper ? "ult" : "attack";
      run.enemyHit = true;
      const wColors173 = ["#cbd5e1", "#67dfff", "#d0a2ff", "#ffd776", "#ff949d"];
      pendingTowerFx = { color: eqW ? wColors173[eqW.r] : null, dmg, isSuper, isCrit: run.streak >= 3, tag: isSuper ? "★ SUPER!" : run.streak >= 3 ? `${run.streak}連擊!` : run.streak === 2 ? "二連!" : "" };
      H.playSfx?.(isSuper ? "ko" : run.streak >= 3 ? "crit" : "hit");
      pendingBanner = {
        text: isSuper
          ? `★ ${wMove || (hero.name + " 大招")} 清層！-${dmg}`
          : `${wMove ? `${wMove} ` : (run.streak >= 2 ? `${run.streak} 連擊！` : "命中！")}-${dmg}`,
        cls: isSuper ? "is-super" : "is-hit",
      };

      // Update weak-subject / title progression
      run.lastFeedback = {
        ok: true, isTimeout: false, isSuper, subj: slot.subj,
        chosen: origIdx, correct: q.answer, clue: q.clue || "",
        note: [
          wMove ? `⚔ ${wMove}（武器 +${wBonus}）` : "",
          pas.note || (isSuper ? "氣條滿格釋放大招，直接斬破本層妖怪！" : (run.superGauge >= 100 ? "🔥 大招就緒！下一題答對立刻清層！" : ""))
        ].filter(Boolean).join("｜")
      };
      if (run.streak >= 5 && !st.unlockedTitles.includes("title_tower_novice")) {
        st.unlockedTitles.push("title_tower_novice");
      }
      if (run.floor >= 10 && !st.unlockedTitles.includes("title_tower_hunter")) {
        st.unlockedTitles.push("title_tower_hunter");
      }

      if (isSuper || run.enemyHp <= 0 || run.qIdx >= run.qList.length - 1) {
        completeCurrentFloor(run, isSuper);
      }
    } else {
      // Wrong or timeout: -10 HP (single deduct), gauge -25, streak reset, drop 3 floors!
      run.floorMistakes = (run.floorMistakes || 0) + 1;
      run.streak = 0;
      run.superGauge = Math.max(0, (run.superGauge || 0) - 25);
      run.heroHp = Math.max(0, run.heroHp - 10);
      run.heroPose = "hurt";
      run.enemyHit = false;
      run.enemyAttacking = true;
      const atkSpec = ENEMY_ATK_SPEC[run.creatureId] || { move: "妖氣襲擊！", fx: "flame", colors: ["#fde047","#fb923c","#dc2626"], shake: "sm", glyph: "💥" };
      run.enemyAtkSpec = atkSpec;
      const pasW = applyHeroPassiveWrong(hero.id);
      if (pasW.thornDmg > 0) run.enemyHp = Math.max(1, run.enemyHp - pasW.thornDmg);
      H.playSfx?.(isTimeout ? "hurt" : "combo_break");
      const nextFloor = Math.max(1, run.floor - 3);
      run.dropPending = { from: run.floor, to: nextFloor };
      pendingBanner = { text: `${BY_ID[run.creatureId]?.name || ""}・${atkSpec.move} −10 HP！掉至第 ${nextFloor} 層`, cls: "is-hurt" };
      H.recordWrong?.("tower", slot.subj, q, origIdx);
      if (run.heroHp <= 0) {
        run.dead = true;
      }
      run.lastFeedback = {
        ok: false, isTimeout, isSuper: false, subj: slot.subj,
        chosen: origIdx, correct: q.answer, clue: q.clue || "",
        note: `${isTimeout ? "逾時未作答（只扣 10 HP 一次）。" : ""}答錯將掉 3 層：第 ${run.floor} 層 → 第 ${nextFloor} 層${pasW.note ? `｜${pasW.note}` : ""}`
      };
    }

    busy = true;
    render();
    if (pendingBanner) flashFx(pendingBanner.text, pendingBanner.cls);
    if (pendingTowerFx && window.FX173?.towerStrikeFX) {
      window.FX173.towerStrikeFX(document.getElementById("v16-stage"), pendingTowerFx.color, pendingTowerFx.dmg, pendingTowerFx.isSuper, pendingTowerFx.isCrit, pendingTowerFx.tag);
    }
    if (run.enemyAttacking) {
      spawnEnemyAtkFx(run.creatureId);
    }
    if (run.enemyVanished && run.koMode) {
      const cSpec = ENEMY_ATK_SPEC[run.creatureId];
      spawnTowerParticles(run.koMode, cSpec?.colors);
      clearTimeout(koCleanupTimer);
      koCleanupTimer = setTimeout(() => {
        run.koDone = true;
        const ew = document.getElementById("v16-enemy-wrap");
        if (ew) { ew.classList.add("is-corpse-gone"); }
      }, run.isBoss ? 1000 : 780);
    }
    setTimeout(() => {
      busy = false;
      run.heroPose = "idle";
      run.enemyHit = false;
      run.enemyAttacking = false;
      const hImg = document.getElementById("v16-hero-sprite");
      if (hImg && !run.dead) {
        const ha = art().heroes?.[hero.id] || {};
        const baseIdle = ha.idle || hero.idle || "";
        hImg.src = window.J?.dress ? window.J.dress(hero.id, baseIdle, false) : baseIdle;
        hImg.classList.remove("is-dash", "is-hurt", "is-ult");
      }
      const ew = document.getElementById("v16-enemy-wrap");
      ew?.classList.remove("is-hit", "is-enemy-atk");
    }, run.lastFeedback?.isSuper ? 850 : 480);

    H.saveState();
    H.syncArena?.();
    H.updateHeader?.();
    if (run.chestPending) showChestBanner(run.chestPending);
  }

  function nextStep() {
    const st = H.getState();
    const run = st.tower.runActive;
    if (!run) return;
    if (run.dead) {
      finishRunToHub("勇者體力耗盡，已安全撤出鎮妖塔（歷史最高與圖鑑皆保留）");
      return;
    }
    if (run.chestPending) {
      showChestBanner(run.chestPending);
      return;
    }
    if (run.dropPending) {
      const to = run.dropPending.to;
      startFloor(run, to, true);
      H.showToast?.(`墜落至第 ${to} 層，重整旗鼓再上！`);
      render();
      startTimer();
      return;
    }
    if (run.enemyVanished || run.qIdx >= run.qList.length - 1) {
      const target = run.floor + 1 + (run.skipPending || 0);
      run.enemyVanished = false;
      startFloor(run, target, true);
      if (target > (run.lastAnnounced || 0) && run.isBoss) {
        H.showToast?.(`🔥 第 ${target} 層守塔 Boss【${BY_ID[run.creatureId]?.name}】現身！`);
      }
      run.lastAnnounced = target;
      render();
      startTimer();
      return;
    }
    run.qIdx += 1;
    run.awaitingNext = false;
    run.lastFeedback = null;
    run.timeLeft = run.timeLimit;
    run.deadlineMs = Date.now() + run.timeLimit * 1000;
    run.timeoutKey = "";
    H.saveState();
    render();
    startTimer();
  }

  function finishRunToHub(msg) {
    stopTimer();
    const st = H.getState();
    const tw = ensureTowerState(st);
    recordFloorPeak(tw.runActive?.floor || 1);
    tw.runActive = null;
    H.saveState();
    H.syncArena?.();
    H.updateHeader?.();
    H.renderHub?.();
    if (msg) H.showToast?.(msg);
  }

  function renderCodexHtml(tw) {
    const unlocked = Object.keys(tw.codex || {}).length;
    const customCnt = CREATURES.filter((c) => c.custom).length;
    const groups = [
      ["小怪（5 隻・全專屬圖）", MOBS],
      ["菁英（5 隻・4 專屬圖／1 待補）", ELITES],
      ["守塔 Boss（7 隻循環・1 專屬圖／6 待補）", BOSS_ORDER.map((id) => BY_ID[id])],
    ];
    return `<div class="v16-codex-head">
      <strong>📖 山海經妖怪圖鑑：已解鎖 ${unlocked} / ${CREATURES.length}</strong>
      <span class="stage-tag">已生成專屬像素圖 ${customCnt}/${CREATURES.length}｜其餘誠實標註待補</span>
    </div>
    ${groups.map(([title, list]) => `
      <h3 class="v16-codex-sub">${title}</h3>
      <div class="v16-codex-grid">
        ${list.map((c) => {
          const rec = tw.codex?.[c.id];
          const ok = !!rec;
          return `<article class="v16-codex-card ${ok ? "is-unlocked" : "is-locked"}">
            <div class="v16-codex-img-box">${renderCreatureImgOrSeal(c.id, "v16-codex-img", false, !ok)}</div>
            <div class="v16-codex-meta">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                <strong>${c.name}</strong>
                <span class="v16-el-chip">${c.element}</span>
              </div>
              <small style="color:#64748b;font-weight:700;">${c.title}${!c.custom ? "・待補圖" : ""}</small>
              <p>${ok ? c.lore : "擊破此妖怪後解鎖山海經詳解！"}</p>
              <div class="v16-codex-stat">${ok ? `✓ 首破第 ${rec.firstFloor} 層｜擊破 ${rec.count} 次` : "🔒 尚未解鎖"}</div>
            </div>
          </article>`;
        }).join("")}
      </div>`).join("")}`;
  }

  function render() {
    const view = document.getElementById("view-tower");
    if (!view || !H) return;
    const st = H.getState();
    const tw = ensureTowerState(st);
    const run = tw.runActive;
    const hero = H.activeHero();
    const ha = art().heroes?.[hero.id] || {};
    const heroSkin = st.equippedSkins?.[hero.id] ? HERO_SKINS_V16.find((x) => x.id === st.equippedSkins[hero.id] && (st.ownedSkins || []).includes(x.id)) : null;
    const pet = st.equippedPet ? PET_SPECS_V16.find((x) => x.id === st.equippedPet && (st.ownedPets || []).includes(x.id)) : null;
    const petArt = pet ? creatureArt(pet.creatureId) : null;

    const topStats = document.getElementById("v16-tower-stats");
    if (topStats) {
      topStats.innerHTML = `
        <span class="v16-chip gold">🏆 歷史最高：<strong>F${tw.bestFloor || 0}</strong></span>
        <span class="v16-chip">📅 本週最高：<strong>F${tw.weekBestFloor || 0}</strong></span>
        <span class="v16-chip spec">🎟 特殊扭蛋券：<strong>${st.gachaSpecTickets || 0}</strong></span>
        <span class="v16-chip">📖 圖鑑：<strong>${Object.keys(tw.codex || {}).length} / ${CREATURES.length}</strong></span>
      `;
    }
    view.querySelectorAll("[data-v16-tab]").forEach((b) => {
      b.className = b.dataset.v16Tab === curTab ? "rpg-btn" : "rpg-btn ghost";
      b.onclick = () => {
        H.playSfx?.("click");
        curTab = b.dataset.v16Tab;
        if (curTab === "codex") stopTimer();
        render();
        if (curTab === "play" && tw.runActive && !tw.runActive.awaitingNext) startTimer();
      };
    });

    const body = document.getElementById("v16-tower-body");
    if (!body) return;
    if (curTab === "codex") {
      body.innerHTML = renderCodexHtml(tw);
      return;
    }

    if (!run) {
      const resumeFl = Math.max(1, Math.min(tw.bestFloor || 1, tw.bestFloor || 1));
      body.innerHTML = `<div class="v16-lobby" style="background-image:linear-gradient(180deg,rgba(11,19,43,0.72),rgba(11,19,43,0.88)),url('${art().towerBg || ""}')">
        <h2>🏯 讀嘟會考・無限鎮妖塔・山海經試煉</h2>
        <p>層數無上限｜每層 5 題五科輪替｜越爬越難計時越短｜答錯掉 3 層｜連對跳層｜氣條滿大招直接清層！</p>
        <div class="v16-rule-grid">
          <div><strong>每 10 層寶箱</strong><br>必掉特殊扭蛋券（弱科層雙倍），20 抽必傳說、50 抽必 UR！</div>
          <div><strong>首戰守塔 Boss</strong><br>F10【混沌獸】→ 饕餮 → 窮奇王 → 燭龍 → 應龍 → 刑天 → 蚩尤 循環強化</div>
          <div><strong>三新角色特性</strong><br>白玫瑰治療連擊｜黑玫瑰荊棘大招｜黑武士居合暴擊</div>
        </div>
        <div class="v16-lobby-actions">
          <button type="button" class="rpg-btn jade" id="v16-btn-start-f1">⚔ 從第 1 層開始攀登</button>
          ${tw.bestFloor >= 2 ? `<button type="button" class="rpg-btn" id="v16-btn-start-best">🔥 從歷史最高第 ${resumeFl} 層挑戰</button>` : ""}
          <button type="button" class="rpg-btn navy" id="v16-btn-open-gacha-lim">🎟 前往限定池（${st.gachaSpecTickets || 0} 張）</button>
        </div>
      </div>`;
      document.getElementById("v16-btn-start-f1").onclick = () => { H.playSfx?.("gear"); startNewRun(1); };
      document.getElementById("v16-btn-start-best")?.addEventListener("click", () => { H.playSfx?.("gear"); startNewRun(resumeFl); });
      document.getElementById("v16-btn-open-gacha-lim").onclick = () => { H.playSfx?.("click"); H.openLimitedGacha?.(); };
      return;
    }

    const c = BY_ID[run.creatureId] || MOBS[0];
    const slot = run.qList[run.qIdx];
    const q = slot ? getQuestionById(slot.subj, slot.id) : null;
    const rawHeroImgSrc = run.heroPose === "ult" ? (ha.ult || hero.tier4 || hero.attack)
      : run.heroPose === "attack" ? (ha.attack || hero.attack)
      : run.heroPose === "hurt" ? (ha.hurt || hero.hurt)
      : (ha.idle || hero.idle);
    const eqW = window.J?.equip?.(hero.id) || null;
    const isAtkPose = run.heroPose === "attack" || run.heroPose === "ult";
    const heroImgSrc = window.J?.dress ? window.J.dress(hero.id, rawHeroImgSrc, isAtkPose) : rawHeroImgSrc;
    const enemyPct = Math.max(0, Math.min(100, (run.enemyHp / Math.max(1, run.enemyMaxHp)) * 100));
    const heroPct = Math.max(0, Math.min(100, (run.heroHp / Math.max(1, run.heroMaxHp)) * 100));
    const superPct = Math.max(0, Math.min(100, run.superGauge || 0));
    const weakBadge = run.weakFloor ? `<span class="v16-weak-badge">🔥 弱科層・特殊券雙倍</span>` : "";

    body.innerHTML = `
      <div class="v16-topbar">
        <div class="v16-floor-info">
          <strong class="v16-floor-num">第 ${run.floor} 層</strong>
          <span class="v16-tier-pill ${run.isBoss ? "boss" : run.isElite ? "elite" : ""}">${run.isBoss ? `守塔 BOSS・輪次 ${run.cycle}` : run.isElite ? "菁英妖怪" : "鎮妖小怪"}</span>
          <span>第 ${run.qIdx + 1} / 5 題・${SUBJ_LABEL[slot?.subj || "english"]}</span>
          ${weakBadge}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="rpg-btn ghost" id="v16-btn-save-exit" style="padding:5px 10px;font-size:.78rem;">💾 暫存回城</button>
          <button type="button" class="rpg-btn ghost" id="v16-btn-abandon" style="padding:5px 10px;font-size:.78rem;">${abandonArmed ? "確定放棄？（再點一次）" : "🏳 放棄本場"}</button>
        </div>
      </div>

      <div class="v16-stage" id="v16-stage" style="background-image:url('${art().towerBg || ""}')">
        <div class="v16-hud-row">
          <div class="v16-bar-card">
            <div class="v16-bar-head"><span>${hero.name}${heroSkin ? `・${heroSkin.tag}` : ""}</span><span>${run.heroHp} / ${run.heroMaxHp}</span></div>
            <div class="v16-hp-track"><div class="v16-hp-fill hero" style="width:${heroPct}%"></div></div>
            <div class="v16-gauge-row">
              <span class="${superPct >= 100 ? "is-ready" : ""}">${superPct >= 100 ? "★ 大招就緒！" : `氣條 ${superPct}%`}</span>
              <span class="v16-streak-pill">連對 x${run.streak || 0}</span>
            </div>
            <div class="v16-super-track"><div class="v16-super-fill ${superPct >= 100 ? "is-ready" : ""}" style="width:${superPct}%"></div></div>
            ${eqW ? `<div class="v16-weapon-tag">⚔ ${eqW.n} <em>+${eqW.bonus}</em></div>` : ""}
          </div>
          <div class="v16-timer-pill">
            <span>⏱</span><strong id="v16-timer-val" class="${run.timeLeft <= 7 ? "is-low" : ""}">${run.timeLeft}s</strong>
            <div class="v16-timer-track"><div id="v16-timer-bar" style="width:${Math.max(0, Math.min(100, (run.timeLeft / Math.max(1, run.timeLimit)) * 100))}%"></div></div>
          </div>
          <div class="v16-bar-card">
            <div class="v16-bar-head"><span>${c.name}</span><span>${run.enemyHp} / ${run.enemyMaxHp}</span></div>
            <div class="v16-hp-track"><div class="v16-hp-fill enemy" style="width:${enemyPct}%"></div></div>
            <div style="font-size:.72rem;color:#cbd5e1;margin-top:3px;">${c.title}${!c.custom ? "（封印靈影）" : ""}</div>
          </div>
        </div>

        <div class="v16-actors">
          <div class="v16-hero-wrap">
            ${pet && petArt?.sprite ? `<img class="v16-pet-float" src="${petArt.sprite}" alt="${pet.name}" title="隨行夥伴：${pet.name}" />` : ""}
            <img id="v16-hero-sprite" class="v16-hero-sprite ${run.heroPose === "attack" ? "is-dash" : run.heroPose === "hurt" ? "is-hurt" : run.heroPose === "ult" ? "is-ult" : ""}" style="${heroSkin ? `filter:${heroSkin.aura}` : ""}" src="${heroImgSrc}" alt="${hero.name}" />
            <div class="v16-shadow"></div>
          </div>
          <div id="v16-enemy-wrap" class="v16-enemy-wrap ${run.enemyHit ? "is-hit" : ""} ${run.enemyAttacking ? "is-enemy-atk" : ""} ${run.enemyVanished ? (run.koDone ? "is-corpse-gone" : (run.koMode === "launch" ? "is-ko-launch" : run.koMode === "boss-ash" ? "is-ko-boss-ash" : "is-ko-ash")) : ""}">
            ${renderCreatureImgOrSeal(c.id, `v16-enemy-sprite ${run.isBoss ? "is-boss" : ""}`, false, false)}
            <div class="v16-shadow"></div>
          </div>
        </div>
      </div>

      <div id="v16-chest-mount" hidden></div>

      ${q ? `<div class="v16-qcard">
        <div class="v16-qmeta">
          <span class="stage-tag">${SUBJ_LABEL[slot.subj]}・難度 ${q.difficulty || 2}</span>
          ${q.source?.unit ? `<span style="font-size:.75rem;color:#64748b;">${q.source.unit}</span>` : ""}
        </div>
        ${q.audioScript ? `<div class="v16-audio-bar">
          <button type="button" class="rpg-btn jade" id="v16-audio-play" style="padding:5px 10px;font-size:.8rem;">🔊 播放聽力</button>
          <button type="button" class="rpg-btn navy" id="v16-audio-slow" style="padding:5px 10px;font-size:.8rem;">🐢 慢速播放</button>
          <button type="button" class="rpg-btn ghost" id="v16-audio-script-btn" style="padding:5px 10px;font-size:.8rem;">📜 顯示題稿</button>
          <div id="v16-audio-status" class="v16-audio-status" hidden></div>
        </div>` : ""}
        ${q.passageBody ? `<details class="v16-passage"><summary>${q.passageTitle || "閱讀短文（點擊展開）"}</summary><p>${q.passageBody}</p></details>` : ""}
        <div class="v16-prompt">${q.prompt}</div>
        <div class="v16-options" id="v16-options">
          ${slot.order.map((origI, dI) => {
            const fb = run.lastFeedback;
            let cls = "v16-opt";
            if (fb) {
              if (origI === q.answer) cls += " is-correct";
              else if (origI === fb.chosen && !fb.ok) cls += " is-wrong";
            }
            return `<button type="button" class="${cls}" data-v16-opt="${dI}" ${run.awaitingNext ? "disabled" : ""}>
              <b>${["A","B","C","D"][dI]}</b><span>${q.options[origI]}</span>
            </button>`;
          }).join("")}
        </div>
        ${run.lastFeedback ? `<div class="v16-fb ${run.lastFeedback.ok ? "ok" : "bad"}">
          <strong>${run.lastFeedback.ok ? (run.lastFeedback.isSuper ? "★ 大招清層成功！" : "✓ 答對了！") : (run.lastFeedback.isTimeout ? "⏱ 逾時未作答" : "✗ 答錯了")}</strong>
          ${run.lastFeedback.note ? `<div style="margin:3px 0;font-weight:800;">${run.lastFeedback.note}</div>` : ""}
          ${run.clearMsg ? `<div style="margin:3px 0;color:#0f766e;font-weight:900;">${run.clearMsg}</div>` : ""}
          ${run.lastFeedback.clue ? `<div style="font-size:.82rem;margin-top:4px;color:#334155;">解析：${run.lastFeedback.clue}</div>` : ""}
          <button type="button" class="rpg-btn ${run.dead ? "ghost" : "jade"}" id="v16-btn-next" style="margin-top:8px;">
            ${run.dead ? "返回大廳（保留最高層與圖鑑）" : run.chestPending ? "開啟守塔寶箱 →" : run.dropPending ? `確認解析・墜落至第 ${run.dropPending.to} 層 →` : (run.enemyVanished || run.qIdx >= run.qList.length - 1) ? `進入第 ${run.floor + 1 + (run.skipPending || 0)} 層 →` : "下一題 →"}
          </button>
        </div>` : ""}
      </div>` : ""}
    `;

    if (q?.audioScript) {
      const stEl = document.getElementById("v16-audio-status");
      const showScript = (prefix) => {
        if (!stEl) return;
        stEl.hidden = false;
        stEl.textContent = `${prefix}${q.audioScript}`;
      };
      const doPlay = (rate) => {
        if (stEl) { stEl.hidden = false; stEl.textContent = "🔊 正在播放聽力…"; }
        if (H.speakScript) {
          H.speakScript(q.audioScript, rate, () => showScript("語音播放失敗，已自動顯示題稿："));
        } else {
          showScript("目前裝置不支援語音，已顯示題稿：");
        }
      };
      document.getElementById("v16-audio-play")?.addEventListener("click", () => doPlay(0.95));
      document.getElementById("v16-audio-slow")?.addEventListener("click", () => doPlay(0.72));
      document.getElementById("v16-audio-script-btn")?.addEventListener("click", () => showScript("聽力題稿："));
    }
    body.querySelectorAll("[data-v16-opt]").forEach((btn) => {
      btn.onclick = () => submitAnswer(Number(btn.dataset.v16Opt), false);
    });
    document.getElementById("v16-btn-next")?.addEventListener("click", nextStep);
    document.getElementById("v16-btn-save-exit")?.addEventListener("click", () => {
      // Save exact remaining time & clear running deadline so timer pauses while safely in Hub
      run.timeLeft = Math.max(0, Math.ceil(((run.deadlineMs || Date.now()) - Date.now()) / 1000));
      run.deadlineMs = 0;
      stopTimer();
      H.saveState();
      H.renderHub?.();
      H.showToast?.(`已暫存鎮妖塔進度（第 ${run.floor} 層・剩餘 ${run.timeLeft}s）`);
    });
    document.getElementById("v16-btn-abandon")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      if (!abandonArmed) {
        abandonArmed = true;
        btn.textContent = "確定放棄？（再點一次）";
        clearTimeout(abandonTimer);
        abandonTimer = setTimeout(() => { abandonArmed = false; if (btn) btn.textContent = "🏳 放棄本場"; }, 4000);
        return;
      }
      clearTimeout(abandonTimer);
      abandonArmed = false;
      finishRunToHub("已放棄本次攀登並清除暫存（歷史最高層、圖鑑、星幣皆保留）。");
    });
    if (run.chestPending) showChestBanner(run.chestPending);
  }

  function openTower(tab = "play") {
    H.playSfx?.("click");
    curTab = tab;
    const st = H.getState();
    ensureTowerState(st);
    const run = st.tower.runActive;
    if (run && !run.awaitingNext && !run.dead && (!run.deadlineMs || run.deadlineMs <= 0)) {
      run.deadlineMs = Date.now() + Math.max(1, run.timeLeft || run.timeLimit) * 1000;
    }
    H.showView("tower");
    render();
    if (curTab === "play" && run && !run.awaitingNext && !run.dead) startTimer();
  }

  function renderHubBanner() {
    const mount = document.getElementById("v16-tower-resume-banner");
    if (!mount || !H) return;
    const st = H.getState();
    const tw = ensureTowerState(st);
    const run = tw.runActive;
    if (!run || run.dead) { mount.hidden = true; return; }
    mount.hidden = false;
    const c = BY_ID[run.creatureId];
    mount.innerHTML = `<div class="resume-banner-text">
      🏯 偵測到未完成的鎮妖塔攀登：<strong>第 ${run.floor} 層｜${c?.name || ""}</strong>
      <span>進度：第 ${(run.qIdx || 0) + 1} / 5 題・HP ${run.heroHp}/${run.heroMaxHp}・氣條 ${run.superGauge || 0}%</span>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button type="button" class="rpg-btn jade" id="v16-hub-resume">繼續爬塔 →</button>
      <button type="button" class="rpg-btn ghost" id="v16-hub-abandon">放棄這場戰鬥</button>
    </div>`;
    document.getElementById("v16-hub-resume").onclick = () => openTower("play");
    let armed = false, tm = null;
    document.getElementById("v16-hub-abandon").onclick = (e) => {
      if (!armed) {
        armed = true; e.currentTarget.textContent = "確定放棄？（再點一次）";
        clearTimeout(tm); tm = setTimeout(() => { armed = false; e.currentTarget.textContent = "放棄這場戰鬥"; }, 4000);
        return;
      }
      clearTimeout(tm);
      finishRunToHub("已放棄鎮妖塔暫存（歷史最高層與圖鑑皆保留）。");
    };
  }

  function init(hooks) {
    H = hooks;
    const back = document.getElementById("btn-tower-back");
    if (back) back.onclick = () => {
      const run = H.getState().tower?.runActive;
      if (run && !run.awaitingNext && !run.dead && run.deadlineMs > 0) {
        run.timeLeft = Math.max(0, Math.ceil((run.deadlineMs - Date.now()) / 1000));
        run.deadlineMs = 0;
        H.saveState();
      }
      stopTimer(); H.playSfx?.("click"); H.renderHub?.();
    };
    document.getElementById("btn-open-tower")?.addEventListener("click", () => openTower("play"));
    document.getElementById("btn-bar-tower")?.addEventListener("click", () => openTower("play"));
    document.getElementById("btn-bar-codex")?.addEventListener("click", () => openTower("codex"));
    document.addEventListener("visibilitychange", () => { if (!document.hidden) syncTimer(); });
    window.addEventListener("focus", () => syncTimer());
    window.addEventListener("pageshow", () => syncTimer());
    document.addEventListener("keydown", (e) => {
      if (!document.getElementById("view-tower")?.classList.contains("active") || curTab !== "play") return;
      const run = H.getState().tower?.runActive;
      if (!run) return;
      if (run.awaitingNext && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); nextStep(); return; }
      if (!run.awaitingNext) {
        const idx = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
        if (idx !== undefined) { e.preventDefault(); submitAnswer(idx, false); }
      }
    });
  }

  window.DemonTower16 = {
    CREATURES,
    BOSS_ORDER,
    HERO_SKINS_V16,
    TOWER_TITLES_V16,
    PET_SPECS_V16,
    SHANHAI_FX_V16,
    SPEC_PITY_MAX,
    UR_PITY_MAX,
    UR_HERO_SPECS_V16,
    ENEMY_ATK_SPEC,
    computeSkipAdd: (floor, isBoss, streak) => {
      if (isBoss || streak < 5) return 0;
      const want = streak >= 10 ? 2 : 1;
      let target = floor + 1;
      for (let i = 0; i < want; i++) { if (target % 5 === 0) break; target += 1; }
      return Math.max(0, target - (floor + 1));
    },
    init,
    openTower,
    render,
    renderHubBanner,
    ensureTowerState,
    getLimitedPool,
    applyHeroPassiveCorrect,
    applyHeroPassiveWrong,
    getBestFloor: (st) => st?.tower?.bestFloor || 0,
    getWeekBest: (st) => {
      const wk = H?.monday?.() || "";
      if (!st?.tower) return 0;
      return (st.tower.weekKey === wk) ? (st.tower.weekBestFloor || 0) : 0;
    },
    getEquippedSkin: (st, heroId) => {
      const sid = st?.equippedSkins?.[heroId];
      if (!sid || !(st.ownedSkins || []).includes(sid)) return null;
      return HERO_SKINS_V16.find((x) => x.id === sid) || null;
    },
    getEquippedPet: (st) => {
      const pid = st?.equippedPet;
      if (!pid || !(st.ownedPets || []).includes(pid)) return null;
      const p = PET_SPECS_V16.find((x) => x.id === pid);
      return p ? { ...p, art: creatureArt(p.creatureId) } : null;
    },
    getTitleName: (id) => TOWER_TITLES_V16.find((t) => t.id === id)?.name || "",
    // Expose safe test-helpers info
    debugMeta: () => ({ creatures: CREATURES.length, customArt: CREATURES.filter((c) => c.custom).length, limitedPool: getLimitedPool().length }),
  };
})();
