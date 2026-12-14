/* Peixos de lletres al cel (v5.9) — ECHOES OF WHO I WAS
   Inspiració: koi fets de caràcters dins de caselles d'una retícula.
   Cada peix és la cançó que més vaig escoltar un any (2021–2026). Neda entre les estrelles,
   fa lloc quan s'hi acosta el cursor i, si Spotify ho permet, agafa els colors de la portada.
   Les caselles s'enganxen a una retícula fixa, com a la referència. */
(() => {
  const sky = document.getElementById('top'), cv = document.getElementById('sky-koi');
  const D = window.ECHOES_DATA, C = window.EchoesCovers;
  if (!sky || !cv || !D || !D.spotify || !D.spotify.stars) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = cv.getContext('2d');

  /* la cançó més escoltada de cada any */
  const byYear = {};
  D.spotify.stars.forEach(s => { if (!byYear[s.year] || byYear[s.year].hours < s.hours) byYear[s.year] = s; });
  const songs = Object.values(byYear).sort((a, b) => a.year - b.year);

  /* paletes de reserva (tons de koi, apagats per al fons fosc) si no es pot llegir la portada */
  const FALLBACK = [
    ['#d9673f', '#e8e1d0'], ['#c99a2e', '#e8e1d0'], ['#6d6860', '#d9673f'],
    ['#e8e1d0', '#d9673f'], ['#b8452f', '#c99a2e'], ['#e8e1d0', '#6d6860']];
  const RAMP = ' .:;+*xXZ%#';

  let W = 0, H = 0, CELL = 11, COLS = 0, ROWS = 0, dpr = 1;
  const fit = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight;
    CELL = W < 700 ? 8 : 11;
    COLS = Math.ceil(W / CELL); ROWS = Math.ceil(H / CELL);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  };
  let avoid = null;
  const head = sky.querySelector('.sky-head');
  const measure = () => { if (!head) return; const a = head.getBoundingClientRect(), b = cv.getBoundingClientRect(); avoid = { l: a.left - b.left - 20, r: a.left - b.left + Math.min(a.width, W * 0.62), t: a.top - b.top - 20, b: a.bottom - b.top + 20 }; };
  fit(); addEventListener('resize', () => { fit(); measure(); }); setTimeout(measure, 300);

  /* llavor estable per peix */
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  const GAP = 5;                       // el rastre guarda un punt cada 2 px; el cos en pren un cada GAP (≈10 px)
  const small = innerWidth < 700;      // al mòbil, només tres peixos i més tènues
  const fish = (small ? songs.slice(-3) : songs).map((s, i) => {
    const r = rng(s.year * 97 + i);
    const f = {
      song: s, pal: FALLBACK[i % FALLBACK.length].slice(),
      x: (0.12 + r() * 0.76) * W, y: (0.15 + r() * 0.6) * H,
      a: r() * Math.PI * 2, sp: 0.35 + r() * 0.25,             // rumb i velocitat (px per frame a 60fps)
      len: 15 + Math.round(r() * 7), wmax: 2.2 + r() * 1.1,      // llargada (punts del cos) i amplada en caselles
      ph: r() * 100, trail: [], spots: rng(s.year * 13)
    };
    for (let k = 0; k < f.len * GAP + 4; k++) f.trail.push([f.x - Math.cos(f.a) * k * 2, f.y - Math.sin(f.a) * k * 2]);
    return f;
  });

  /* colors de la portada: dos tons dominants (fosc/viu i clar). Si el navegador no deixa llegir-la, es queda la reserva */
  if (C && C.cover) fish.forEach(f => C.cover(f.song.uri).then(url => {
    if (!url) return;
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = c.height = 16;
        const g = c.getContext('2d'); g.drawImage(img, 0, 0, 16, 16);
        const d = g.getImageData(0, 0, 16, 16).data, px = [];
        for (let i = 0; i < d.length; i += 4) {
          const [R, G, B] = [d[i], d[i + 1], d[i + 2]], mx = Math.max(R, G, B), mn = Math.min(R, G, B);
          px.push({ R, G, B, sat: mx ? (mx - mn) / mx : 0, lum: (R * .3 + G * .59 + B * .11) / 255 });
        }
        const vivid = px.slice().sort((a, b) => (b.sat * (0.4 + b.lum)) - (a.sat * (0.4 + a.lum)))[0];
        const light = px.slice().sort((a, b) => b.lum - a.lum)[Math.floor(px.length * 0.1)];
        const hex = p => '#' + [p.R, p.G, p.B].map(v => Math.max(60, v).toString(16).padStart(2, '0')).join('');
        f.pal = [hex(vivid), hex(light)];
      } catch (e) { /* CORS: es queda la paleta de reserva */ }
    };
    img.src = url;
  }));

  /* cursor: els peixos fan lloc */
  let mx = -1e4, my = -1e4;
  sky.addEventListener('pointermove', e => { const R = cv.getBoundingClientRect(); mx = e.clientX - R.left; my = e.clientY - R.top; });
  sky.addEventListener('pointerleave', () => { mx = my = -1e4; });

  const step = (f, t) => {
    // rumb que divaga suau
    f.a += Math.sin(t * 0.00031 + f.ph) * 0.012 + Math.sin(t * 0.00087 + f.ph * 2) * 0.008;
    // tornar cap a dins si s'acosta a les vores
    const cx = W / 2, cy = H * 0.45, m = 60;
    if (f.x < m || f.x > W - m || f.y < m || f.y > H * 0.9) {
      const to = Math.atan2(cy - f.y, cx - f.x), da = Math.atan2(Math.sin(to - f.a), Math.cos(to - f.a));
      f.a += da * 0.04;
    }
    // no nedar per sobre del títol: el bloc del títol empeny suau
    if (avoid && f.x > avoid.l && f.x < avoid.r && f.y > avoid.t && f.y < avoid.b) {
      const to = Math.atan2(f.y - (avoid.t + avoid.b) / 2, f.x - avoid.l + 40), da = Math.atan2(Math.sin(to - f.a), Math.cos(to - f.a));
      f.a += da * 0.05;
    }
    // no amuntegar-se: cada peix s'aparta una mica dels altres
    fish.forEach(o => { if (o === f) return; const d = Math.hypot(f.x - o.x, f.y - o.y); if (d < 140) { const aw = Math.atan2(f.y - o.y, f.x - o.x), da = Math.atan2(Math.sin(aw - f.a), Math.cos(aw - f.a)); f.a += da * 0.02 * (1 - d / 140); } });
    // fer lloc al cursor
    const dx = f.x - mx, dy = f.y - my, dist = Math.hypot(dx, dy);
    let boost = 1;
    if (dist < 170) {
      const away = Math.atan2(dy, dx), da = Math.atan2(Math.sin(away - f.a), Math.cos(away - f.a));
      f.a += da * 0.09 * (1 - dist / 170); boost = 1 + 1.6 * (1 - dist / 170);
    }
    f.x += Math.cos(f.a) * f.sp * boost; f.y += Math.sin(f.a) * f.sp * boost;
    const h = f.trail[0];
    if (Math.hypot(f.x - h[0], f.y - h[1]) >= 2) { f.trail.unshift([f.x, f.y]); if (f.trail.length > f.len * GAP + 4) f.trail.pop(); }
  };

  /* rasteritza el peix a la retícula: cada casella guarda intensitat i posició al llarg del cos */
  const raster = (f, t) => {
    const cells = new Map();
    const N = f.len;
    for (let k = 0; k < N; k++) {
      const p = f.trail[Math.min(f.trail.length - 1, k * GAP)];
      const s = k / (N - 1);                                         // 0 cap · 1 cua
      // perfil del cos: cap arrodonit, panxa ampla, cua prima amb aleta
      let w = f.wmax * Math.sin(Math.PI * Math.min(1, (s + 0.12) / 0.95)) ** 0.8;
      if (s > 0.86) w = f.wmax * 0.9 * (s - 0.86) / 0.14 + 0.6;      // aleta de la cua
      const wig = Math.sin(t * 0.006 - s * 6 + f.ph) * s * 0.9;       // ondulació
      const q = f.trail[Math.min(f.trail.length - 1, k * GAP + 3)];
      const ang = Math.atan2(p[1] - q[1], p[0] - q[0]) + Math.PI / 2;
      const px = p[0] + Math.cos(ang) * wig * CELL, py = p[1] + Math.sin(ang) * wig * CELL;
      const gx = Math.round(px / CELL), gy = Math.round(py / CELL), R = Math.ceil(w);
      for (let oy = -R; oy <= R; oy++) for (let ox = -R; ox <= R; ox++) {
        const d = Math.hypot(gx + ox - px / CELL, gy + oy - py / CELL);
        if (d > w) continue;
        const key = (gx + ox) + ',' + (gy + oy), v = 1 - d / (w + 0.6);
        const old = cells.get(key);
        if (!old || old.v < v) cells.set(key, { x: gx + ox, y: gy + oy, v, s });
      }
      // aletes laterals, a un terç del cos
      if (k === Math.round(N * 0.3)) for (const sg of [-1, 1]) {
        const fx = px + Math.cos(ang) * sg * (w + 1.4) * CELL - Math.cos(ang - Math.PI / 2) * 1.5 * CELL;
        const fy = py + Math.sin(ang) * sg * (w + 1.4) * CELL - Math.sin(ang - Math.PI / 2) * 1.5 * CELL;
        const key = Math.round(fx / CELL) + ',' + Math.round(fy / CELL);
        if (!cells.has(key)) cells.set(key, { x: Math.round(fx / CELL), y: Math.round(fy / CELL), v: 0.25, s, fin: true });
      }
    }
    return cells;
  };

  /* taques: soroll estable per casella, perquè cada peix tingui el seu dibuix */
  const spot = (x, y, seed) => { const v = Math.sin(x * 0.9 + seed) * Math.cos(y * 1.1 - seed * 0.7) + Math.sin((x + y) * 0.45 + seed * 1.3); return v > 0.55; };

  let last = 0;
  const draw = t => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.font = `500 ${Math.round(CELL * 0.82)}px "DM Mono", ui-monospace, monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    fish.forEach((f, i) => {
      ctx.font = `500 ${Math.round(CELL * 0.82)}px "DM Mono", ui-monospace, monospace`; ctx.textAlign = 'center';
      const cells = raster(f, t), seed = f.song.year * 0.37;
      const glyphs = f.song.name.toUpperCase().replace(/[^A-Z0-9]/g, '');
      cells.forEach(c => {
        const flick = Math.sin(t * 0.004 + c.x * 1.7 + c.y * 2.3) * 0.08;
        const v = Math.max(0, Math.min(1, c.v + flick));
        const col = c.fin ? f.pal[1] : spot(c.x, c.y, seed) ? f.pal[0] : f.pal[1];
        const X = c.x * CELL, Y = c.y * CELL;
        // casella
        ctx.globalAlpha = (c.fin ? 0.05 : 0.05 + v * 0.17) * (1 - c.s * 0.35);
        ctx.fillStyle = col; ctx.fillRect(X - CELL / 2 + 0.5, Y - CELL / 2 + 0.5, CELL - 1, CELL - 1);
        // caràcter: a la part més densa, lletres del títol; a la resta, la rampa
        const ch = v > 0.72 && glyphs ? glyphs[(c.x * 7 + c.y * 3 + i) % glyphs.length] : RAMP[Math.max(1, Math.round(v * (RAMP.length - 1)))];
        ctx.globalAlpha = (0.26 + v * 0.5) * (1 - c.s * 0.45);
        ctx.fillText(ch, X, Y + 0.5);
      });
      // etiqueta discreta al costat del cap: any i cançó
      const hd = f.trail[0], near = Math.max(0, 1 - Math.hypot(hd[0] - mx, hd[1] - my) / 260);
      if (near <= 0) return;
      ctx.globalAlpha = 0.75 * near; ctx.fillStyle = '#ebe6da';
      ctx.font = `400 10px "DM Mono", ui-monospace, monospace`; ctx.textAlign = 'left';
      ctx.fillText(`${f.song.year} · ${f.song.name}`, hd[0] + Math.cos(f.a - 1.2) * 46, hd[1] + Math.sin(f.a - 1.2) * 46);
      ctx.font = `500 ${Math.round(CELL * 0.82)}px "DM Mono", ui-monospace, monospace`; ctx.textAlign = 'center';
    });
    ctx.globalAlpha = 1;
  };
  if (small) cv.style.opacity = '.55';

  if (reduce) { draw(0); return; }
  const loop = t => {
    const vis = sky.getBoundingClientRect().bottom > 0;
    if (vis) { fish.forEach(f => step(f, t)); if (t - last > 33) { draw(t); last = t; } }   // ~30 fps de dibuix
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  window.EchoesKoi = { fish };
})();
