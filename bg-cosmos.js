/* Fons de tota la web (v6.2) — ECHOES OF WHO I WAS
   Un cel fix darrere de tots els capítols perquè la web sigui un sol espai: estrelles de píxel,
   petites estrelles de caràcters dins de caselles (com la galàxia de la portada), núvols de pols
   de caselles i, de tant en tant, un estel fugaç de píxels.
   Tot s'enganxa a la mateixa retícula de 11 px que la portada. Tres capes es mouen a velocitats
   diferents amb l'scroll (paral·laxi), així sembla que viatges cap endavant. El cursor fa de llanterna. */
(() => {
  const cv = document.createElement('canvas');
  cv.className = 'bg-cosmos'; cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CELL = 11, GLYPHS = ['·', '+', '*', '✶', '×'];
  let W = 0, H = 0, dpr = 1, stars = [], clouds = [];

  let seed = 20260614;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // capes: velocitat de paral·laxi, mida, brillantor
  const LAYERS = [{ sp: 0.08, size: 1, a: 0.35 }, { sp: 0.2, size: 2, a: 0.55 }, { sp: 0.42, size: 3, a: 0.8 }];

  const build = () => {
    seed = 20260614; stars = []; clouds = [];
    const n = Math.round(W * H / (W < 700 ? 5200 : 4200));
    for (let i = 0; i < n; i++) {
      const L = rnd() < 0.62 ? 0 : rnd() < 0.7 ? 1 : 2, glyph = rnd() < (L === 2 ? 0.55 : 0.12);
      stars.push({ x: Math.floor(rnd() * W / CELL) * CELL + CELL / 2, y: rnd() * H * 1.4, L, glyph,
        ch: GLYPHS[Math.floor(rnd() * GLYPHS.length)], ph: rnd() * 6.283, tw: 0.0006 + rnd() * 0.0018 });
    }
    // núvols de pols: taques de caselles molt tènues
    const nc = W < 700 ? 3 : 6;
    for (let k = 0; k < nc; k++) {
      const cx = rnd() * W, cy = rnd() * H * 1.4, R = 5 + rnd() * 7, s = rnd() * 50, cells = [];
      for (let gy = -R; gy <= R; gy++) for (let gx = -R * 1.6; gx <= R * 1.6; gx++) {
        const r = Math.hypot(gx / 1.6, gy) / R; if (r > 1) continue;
        const n = 0.5 + 0.25 * (Math.sin(gx * 0.7 + s) * Math.cos(gy * 0.9 - s) + Math.sin((gx - gy) * 0.45 + s * 2));
        const v = n * (1 - r * r) * 1.8 - 0.35; if (v > 0) cells.push([Math.round(gx), Math.round(gy), Math.min(1, v)]);
      }
      clouds.push({ x: Math.round(cx / CELL) * CELL, y: cy, cells, ph: rnd() * 6.283 });
    }
  };
  const fit = () => {
    dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); build();
  };
  fit(); addEventListener('resize', fit);

  let mx = -1e4, my = -1e4;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => { mx = my = -1e4; });

  // estel fugaç de píxels, de tant en tant
  let shoot = null, nextShoot = 6000;
  const wrap = (y, span) => ((y % span) + span) % span;

  let last = 0;
  const draw = t => {
    const sy = scrollY, span = H * 1.4;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const lamp = (x, y) => 1 + 1.6 * Math.exp(-((x - mx) ** 2 + (y - my) ** 2) / (130 * 130));

    // núvols
    ctx.font = `500 ${Math.round(CELL * 0.8)}px "DM Mono", ui-monospace, monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    clouds.forEach(c => {
      const cy = Math.round((wrap(c.y - sy * 0.25, span) - H * 0.2) / CELL) * CELL;
      const br = 0.75 + 0.25 * Math.sin(t * 0.0003 + c.ph);
      c.cells.forEach(([gx, gy, v]) => {
        const X = c.x + gx * CELL, Y = cy + gy * CELL; if (Y < -CELL || Y > H + CELL) return;
        const l = lamp(X, Y) * br;
        ctx.globalAlpha = Math.min(1, (0.018 + v * 0.05) * l); ctx.fillStyle = '#ebe6da';
        ctx.fillRect(X - CELL / 2 + 0.5, Y - CELL / 2 + 0.5, CELL - 1, CELL - 1);
        if (v > 0.45) { ctx.globalAlpha = Math.min(1, v * 0.14 * l); ctx.fillText(v > 0.75 ? '+' : ':', X, Y + 0.5); }
      });
    });

    // estrelles
    stars.forEach(s => {
      const Ly = LAYERS[s.L], Y = Math.round((wrap(s.y - sy * Ly.sp, span) - H * 0.2) / CELL) * CELL + CELL / 2;
      if (Y < -CELL || Y > H + CELL) return;
      const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.tw + s.ph));          // apareix i s'esvaeix
      const a = Math.min(1, Ly.a * tw * lamp(s.x, Y));
      ctx.fillStyle = '#ebe6da';
      if (s.glyph) {
        ctx.globalAlpha = a * 0.1; ctx.fillRect(s.x - CELL / 2 + 0.5, Y - CELL / 2 + 0.5, CELL - 1, CELL - 1);
        ctx.globalAlpha = a * 0.75; ctx.fillText(s.ch, s.x, Y + 0.5);
      } else {
        ctx.globalAlpha = a; const z = Ly.size; ctx.fillRect(Math.round(s.x - z / 2), Math.round(Y - z / 2), z, z);
      }
    });

    // estel fugaç
    if (!reduce) {
      if (!shoot && t > nextShoot) shoot = { x: rnd() * W * 0.7, y: rnd() * H * 0.5, t0: t, dx: 1, dy: 0.45 };
      if (shoot) {
        const k = (t - shoot.t0) / 1400;
        if (k > 1) { shoot = null; nextShoot = t + 9000 + rnd() * 9000; }
        else for (let j = 0; j < 14; j++) {
          const d = (k * 520 - j * CELL), X = Math.round((shoot.x + d * shoot.dx) / CELL) * CELL, Y = Math.round((shoot.y + d * shoot.dy) / CELL) * CELL;
          const f = (1 - j / 14) * Math.sin(Math.PI * k);
          ctx.globalAlpha = 0.16 * f; ctx.fillRect(X - CELL / 2 + 0.5, Y - CELL / 2 + 0.5, CELL - 1, CELL - 1);
          ctx.globalAlpha = 0.85 * f; ctx.fillText(j === 0 ? '✶' : j < 4 ? '*' : '·', X, Y + 0.5);
        }
      }
    }
    ctx.globalAlpha = 1;
  };

  if (reduce) { draw(0); addEventListener('scroll', () => draw(0), { passive: true }); addEventListener('resize', () => draw(0)); return; }
  const loop = t => { if (!document.hidden && t - last > 33) { draw(t); last = t; } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
