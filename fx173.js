window.FX173 = (() => {
  'use strict';

  const easeOut = (t) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

  // Crisp multi-layer tapered anime crescent slash (glow ribbon + colored arc + white-hot core + trails)
  function drawSlashArc(ctx, fx, prog) {
    const alpha = prog < 0.28 ? 1 : Math.max(0, 1 - (prog - 0.28) / 0.72);
    const scale = (fx.scale || 1) * (0.58 + easeOut(prog) * 0.92);
    const sweep = easeOut(Math.min(1, prog * 2.1));
    const col = fx.color || '#fde047';
    const thick = fx.thick || 1;

    ctx.save();
    ctx.translate(fx.x, fx.y);
    ctx.rotate(fx.angle || -0.5);
    ctx.scale(scale, scale);

    // 1. Soft additive outer glow ribbon
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha * 0.55;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-98, 42 * thick);
    ctx.quadraticCurveTo(-8, -86 * thick, 108, -28 * thick);
    ctx.quadraticCurveTo(10, -24 * thick, -98, 42 * thick);
    ctx.closePath();
    ctx.fill();

    // 2. Main sharp tapered crescent
    ctx.globalAlpha = alpha * 0.95;
    const grad = ctx.createLinearGradient(-96, 40, 106, -34);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.28, col);
    grad.addColorStop(0.72, '#ffffff');
    grad.addColorStop(1, col);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-92, 46 * (0.8 + sweep * 0.2));
    ctx.quadraticCurveTo(2, -74 * thick, 104, -30 * thick);
    ctx.quadraticCurveTo(18, -32 * thick, -92, 46 * (0.8 + sweep * 0.2));
    ctx.closePath();
    ctx.fill();

    // 3. Blazing white-hot razor core
    ctx.globalAlpha = Math.min(1, alpha * 1.15);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-66, 22);
    ctx.quadraticCurveTo(6, -60 * thick, 98, -28 * thick);
    ctx.quadraticCurveTo(20, -40 * thick, -66, 22);
    ctx.closePath();
    ctx.fill();

    // 4. Trailing feathered speed arcs
    ctx.globalAlpha = alpha * 0.65;
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-78, 56);
    ctx.quadraticCurveTo(-4, -32, 74, -4);
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-54, 10);
    ctx.quadraticCurveTo(12, -82 * thick, 114, -40 * thick);
    ctx.stroke();

    ctx.restore();
  }

  // Sharp anime starburst spikes
  function drawStarburst(ctx, fx, prog) {
    const a = prog < 0.2 ? 1 : Math.max(0, 1 - (prog - 0.2) / 0.8);
    const r = fx.radius * (0.35 + easeOut(prog) * 0.95);
    const rays = fx.rays || 12;
    ctx.save();
    ctx.translate(fx.x, fx.y);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = a * 0.92;
    ctx.fillStyle = fx.color || '#fde047';
    ctx.beginPath();
    for (let i = 0; i < rays * 2; i++) {
      const ang = (Math.PI * i) / rays + (fx.rot || 0);
      const len = i % 2 === 0 ? r * (0.78 + ((i * 37) % 10) * 0.04) : r * 0.16;
      const px = Math.cos(ang) * len;
      const py = Math.sin(ang) * len;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    // Hot white center
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 0.48);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.55, fx.color || '#fde047');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Ground slam shock cracks
  function drawGroundCrack(ctx, fx, prog) {
    const a = Math.max(0, 1 - Math.max(0, (prog - 0.35) / 0.65));
    const reach = fx.radius * easeOut(Math.min(1, prog * 3.2));
    ctx.save();
    ctx.translate(fx.x, fx.y);
    ctx.globalAlpha = a;
    // Perspective flat ring
    ctx.strokeStyle = fx.color || '#fde047';
    ctx.lineWidth = Math.max(1.5, 6 * (1 - prog * 0.7));
    ctx.beginPath();
    ctx.ellipse(0, 0, reach * 1.15, reach * 0.28, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Jagged radiating crack lines
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#1f120b';
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + 0.25;
      const ex = Math.cos(ang) * reach * 1.05;
      const ey = Math.sin(ang) * reach * 0.26;
      const mx = ex * 0.5 + (i % 2 ? 8 : -8);
      const my = ey * 0.5 + (i % 2 ? -5 : 5);
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(mx, my); ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.strokeStyle = fx.color || '#fde047';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.strokeStyle = '#1f120b';
      ctx.lineWidth = 2.6;
    }
    ctx.restore();
  }

  // Full-stage energy beam for ranged gun Supers
  function drawBeam(ctx, fx, prog) {
    const a = prog < 0.16 ? prog / 0.16 : prog < 0.72 ? 1 : Math.max(0, 1 - (prog - 0.72) / 0.28);
    const pulse = 1 + Math.sin(prog * 44) * 0.18;
    const h = (fx.height || 34) * pulse * (prog > 0.72 ? (1 - (prog - 0.72) / 0.28) : 1);
    const len = (fx.x2 - fx.x1) * easeOut(Math.min(1, prog * 5));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = a * 0.85;
    const g = ctx.createLinearGradient(0, fx.y - h, 0, fx.y + h);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.28, fx.color || '#fde047');
    g.addColorStop(0.5, '#ffffff');
    g.addColorStop(0.72, fx.color || '#fde047');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(fx.x1, fx.y - h, len, h * 2);

    // Muzzle flash (soft radial flare + horizontal spike — no hard half-circle edge!)
    const mg = ctx.createRadialGradient(fx.x1, fx.y, 2, fx.x1, fx.y, h * 1.35);
    mg.addColorStop(0, '#ffffff');
    mg.addColorStop(0.35, fx.color || '#fde047');
    mg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(fx.x1, fx.y, h * 1.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Rich upgraded particle types: spark, ash, ember, shard, star, puff
  function drawParticle(ctx, p, snap) {
    const ratio = p.life / p.maxLife;
    const a = Math.max(0, 1 - ratio);
    ctx.save();
    if (p.shape === 'spark') {
      const spd = Math.hypot(p.vx, p.vy) || 1;
      const len = Math.min(36, Math.max(8, spd * 0.052)) * (0.45 + a * 0.7);
      const ang = Math.atan2(p.vy, p.vx);
      ctx.translate(p.x, p.y);
      ctx.rotate(ang);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color || '#fde047';
      ctx.fillRect(-len * 0.65, -p.size * 0.28, len, p.size * 0.56);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-len * 0.35, -p.size * 0.12, len * 0.55, p.size * 0.24);
    } else if (p.shape === 'ash') {
      const flutter = Math.sin((p.phase || 0) + p.life * 10) * 2.2;
      ctx.translate(p.x + flutter, p.y);
      ctx.rotate((p.rot || 0) + p.life * (p.vrot || 3.5));
      ctx.globalAlpha = Math.max(0, a * 0.96);
      const s = p.size * (0.65 + a * 0.65);
      // Crisp burning ember rim -> smoky dark charcoal flake drifting upward
      ctx.fillStyle = ratio < 0.28 ? '#ea580c' : ratio < 0.52 ? '#334155' : '#0f172a';
      ctx.beginPath();
      ctx.moveTo(-s * 0.7, -s * 0.22); ctx.lineTo(s * 0.2, -s * 0.5); ctx.lineTo(s * 0.75, s * 0.15); ctx.lineTo(-s * 0.15, s * 0.48);
      ctx.closePath();
      ctx.fill();
      if (ratio < 0.36) {
        ctx.fillStyle = ratio < 0.18 ? '#fef08a' : '#fb923c';
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillRect(-s * 0.24, -s * 0.14, s * 0.48, s * 0.28);
      }
    } else if (p.shape === 'ember') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = a;
      const s = p.size * (0.5 + a * 0.6);
      ctx.fillStyle = p.color || '#fb923c';
      ctx.beginPath();
      ctx.arc(p.x, p.y, s * 0.66, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, s * 0.26, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.shape === 'shard') {
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot || 0) + p.life * (p.vrot || 7));
      ctx.globalAlpha = a;
      const s = p.size * (0.55 + a * 0.5);
      ctx.fillStyle = p.color || '#fde047';
      ctx.beginPath();
      ctx.moveTo(0, -s); ctx.lineTo(s * 0.58, 0); ctx.lineTo(0, s * 0.76); ctx.lineTo(-s * 0.48, -s * 0.12);
      ctx.closePath();
      ctx.fill();
    } else if (p.shape === 'star') {
      const px = snap(p.x), py = snap(p.y);
      const s = p.size * (0.55 + a * 0.65);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = a;
      ctx.translate(px, py);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = p.color || '#ffffff';
      ctx.fillRect(-s * 1.15, -s * 0.22, s * 2.3, s * 0.44);
      ctx.fillRect(-s * 0.22, -s * 1.15, s * 0.44, s * 2.3);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-s * 0.6, -s * 0.18, s * 1.2, s * 0.36);
      ctx.fillRect(-s * 0.18, -s * 0.6, s * 0.36, s * 1.2);
    } else if (p.shape === 'puff') {
      const s = p.size * (0.7 + (1 - a) * 1.1);
      ctx.globalAlpha = a * 0.5;
      ctx.fillStyle = p.color || '#e2e8f0';
      ctx.beginPath();
      ctx.arc(p.x, p.y, s / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Render legacy 'sq' calls as sleek velocity-aligned glowing shards (no blocky confetti!)
      const spd = Math.hypot(p.vx, p.vy) || 1;
      const len = Math.min(26, Math.max(6, spd * 0.042)) * (0.45 + a * 0.65);
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.atan2(p.vy, p.vx));
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = a * 0.92;
      ctx.fillStyle = p.color || '#fde047';
      ctx.beginPath();
      ctx.moveTo(len * 0.6, 0); ctx.lineTo(0, -p.size * 0.36); ctx.lineTo(-len * 0.55, 0); ctx.lineTo(0, p.size * 0.36);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-len * 0.18, -p.size * 0.12, len * 0.36, p.size * 0.24);
    }
    ctx.restore();
  }

  // Generate rich burning-ash disintegration storm
  function pushAshStorm(particles, px, py, count, isBoss) {
    const rand = (a, b) => a + Math.random() * (b - a);
    const ashCols = ['#1e293b', '#334155', '#64748b', '#94a3b8'];
    const emberCols = isBoss ? ['#ffffff', '#fef08a', '#fb923c', '#ef4444'] : ['#fef08a', '#fb923c', '#f97316'];
    for (let i = 0; i < count; i++) {
      const roll = Math.random();
      const shape = roll < 0.52 ? 'ash' : roll < 0.8 ? 'ember' : roll < 0.93 ? 'spark' : 'puff';
      const spreadX = isBoss ? 56 : 42;
      const spreadY = isBoss ? 72 : 52;
      particles.push({
        x: px + rand(-spreadX, spreadX),
        y: py + rand(-spreadY, spreadY),
        vx: shape === 'spark' ? rand(40, 260) : rand(-28, 125),
        vy: shape === 'ash' ? rand(-165, -45) : shape === 'ember' ? rand(-240, -65) : rand(-190, 20),
        life: 0,
        maxLife: shape === 'ash' ? rand(0.65, 1.25) : rand(0.35, 0.85),
        size: shape === 'ash' ? rand(4, isBoss ? 11 : 8) : shape === 'ember' ? rand(3, isBoss ? 9 : 6) : rand(5, 12),
        gravity: shape === 'ash' ? -68 : shape === 'ember' ? -130 : shape === 'spark' ? 95 : -45,
        color: shape === 'ash' ? ashCols[i % ashCols.length] : emberCols[i % emberCols.length],
        shape,
        phase: rand(0, 6.28),
        rot: rand(0, 6.28),
        vrot: rand(-6, 6)
      });
    }
  }

  // Trigger brief full-screen monochrome/gold anime impact frame + zoom punch
  function impactFrame(kind, zoomCls) {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const old = document.querySelector('.v173-impact-frame');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'v173-impact-frame ' + (kind || 'is-gold');
    document.body.append(el);
    setTimeout(() => el.remove(), kind === 'is-perfect' ? 260 : 190);

    const backdrop = document.getElementById('battle-backdrop');
    if (backdrop && zoomCls) {
      backdrop.classList.remove('v173-zoom', 'v173-zoom-super', 'v173-zoom-perfect');
      void backdrop.offsetWidth;
      backdrop.classList.add(zoomCls);
      setTimeout(() => backdrop.classList.remove(zoomCls), zoomCls === 'v173-zoom-perfect' ? 880 : zoomCls === 'v173-zoom-super' ? 640 : 260);
    }
  }

  function showChainPill(text) {
    const ov = document.getElementById('vfx-overlay');
    if (!ov || !text) return;
    ov.querySelectorAll('.v173-chain-pill').forEach(e => e.remove());
    const el = document.createElement('div');
    el.className = 'v173-chain-pill';
    el.textContent = text;
    ov.append(el);
    setTimeout(() => el.remove(), 800);
  }

  // Upgraded Tower hit FX (razor slash + starburst + floating pop + optional impact frame)
  function towerStrikeFX(stageEl, color, dmg, isSuper, isCrit, tag) {
    if (!stageEl) return;
    const ew = stageEl.querySelector('#v16-enemy-wrap');
    if (!ew) return;
    const sr = stageEl.getBoundingClientRect();
    const er = ew.getBoundingClientRect();
    const cx = er.left - sr.left + er.width * 0.5;
    const cy = er.top - sr.top + er.height * 0.45;
    const col = color || (isSuper ? '#fde047' : isCrit ? '#fb923c' : '#38bdf8');

    const count = isSuper ? 3 : isCrit ? 2 : 1;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const s = document.createElement('div');
        s.className = 'v173-tower-slash';
        s.style.cssText = `left:${cx + (i - 1) * 14}px;top:${cy + (i % 2 ? -10 : 10)}px;--v173-col:${i % 2 ? '#ffffff' : col};`;
        stageEl.append(s);
        setTimeout(() => s.remove(), 360);
      }, i * 55);
    }
    const st = document.createElement('div');
    st.className = 'v173-tower-star';
    st.style.cssText = `left:${cx}px;top:${cy}px;--v173-col:${col};`;
    stageEl.append(st);
    setTimeout(() => st.remove(), 340);

    const pop = document.createElement('div');
    pop.className = 'v173-tower-pop';
    pop.style.cssText = `left:${cx}px;top:${Math.max(24, cy - 34)}px;`;
    pop.textContent = (tag ? tag + ' ' : '') + `-${dmg}`;
    stageEl.append(pop);
    setTimeout(() => pop.remove(), 840);

    if (isSuper) impactFrame('is-perfect', null);
    else if (isCrit) impactFrame('is-gold', null);
  }

  return {
    drawSlashArc,
    drawStarburst,
    drawGroundCrack,
    drawBeam,
    drawParticle,
    pushAshStorm,
    impactFrame,
    showChainPill,
    towerStrikeFX
  };
})();
