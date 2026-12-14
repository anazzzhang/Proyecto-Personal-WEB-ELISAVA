/* Galàxia de lletres (v6.0) — ECHOES OF WHO I WAS
   Nebuloses, una galàxia espiral, un estel, Saturn i una estrella fets de caràcters dins de caselles
   d'una retícula fixa. Cada cos és la cançó que més vaig escoltar un any (2021–2026).
   Es mouen com els peixos de la v5.9: deriven, el cos segueix el camí que fan (es corba), no passen per sobre
   del títol, no s'amunteguen i fan lloc quan s'hi acosta el cursor. Des de la v6.1, en grisos: cada cos té una llum diferent, una profunditat i una opacitat que respira; el cursor fa de llanterna. */
(() => {
  const sky = document.getElementById('top'), cv = document.getElementById('sky-cosmos');
  const D = window.ECHOES_DATA, C = window.EchoesCovers;
  if (!sky || !cv || !D || !D.spotify || !D.spotify.stars) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = cv.getContext('2d');
  const RAMP = ' .:;+*xXZ%#';

  /* la cançó més escoltada de cada any */
  const byYear = {};
  D.spotify.stars.forEach(s => { if (!byYear[s.year] || byYear[s.year].hours < s.hours) byYear[s.year] = s; });
  const songs = Object.values(byYear).sort((a, b) => a.year - b.year);

  /* un tipus de cos per any i la seva paleta de reserva (si no es pot llegir la portada) */
  const KINDS = [
    // v6.1 · només grisos. Cada cos té una llum diferent (d'on li ve: angle; 'core' = des del centre),
    // una profunditat (més lluny = més transparent) i una respiració d'opacitat pròpia
    { kind: 'nebula', home: [0.3, 0.17], pal: ['#d8d6d0', '#8f8d88', '#55534f'], light: 2.4, depth: 0.7, br: 0.00031 },   // 2021
    { kind: 'galaxy', home: [0.8, 0.5], pal: ['#ffffff', '#b9b7b1', '#6e6c67'], light: 'core', depth: 1, br: 0.00022 },     // 2022
    { kind: 'comet', home: [0.56, 0.18], pal: ['#f4f3ef', '#c9c7c1', '#7c7a75'], light: 'core', depth: 0.8, br: 0.0006 },   // 2023
    { kind: 'nebula', home: [0.9, 0.16], pal: ['#a9a7a1', '#6f6d68', '#3f3e3b'], light: -0.6, depth: 0.58, br: 0.00026 },  // 2024
    { kind: 'saturn', home: [0.72, 0.8], pal: ['#e9e7e1', '#8a8883', '#c4c2bc'], light: -2.3, depth: 0.9, br: 0.00018 },   // 2025
    { kind: 'star', home: [0.95, 0.72], pal: ['#ffffff', '#d7d5cf', '#8d8b86'], light: 'core', depth: 0.95, br: 0.0011 }];  // 2026

  let W = 0, H = 0, CELL = 11, dpr = 1;
  const fit = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight; CELL = W < 700 ? 8 : 11;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  };
  let avoid = null;
  const head = sky.querySelector('.sky-head');
  const measure = () => { if (!head) return; const a = head.getBoundingClientRect(), b = cv.getBoundingClientRect(); avoid = { l: a.left - b.left - 20, r: a.left - b.left + Math.min(a.width, W * 0.62), t: a.top - b.top - 20, b: a.bottom - b.top + 20 }; };
  fit(); addEventListener('resize', () => { fit(); measure(); }); setTimeout(measure, 300);

  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  const small = innerWidth < 700;                         // al mòbil, tres cossos (galàxia, Saturn, estrella), més tènues i a la part de dalt
  const pick = small ? [1, 4, 5] : [0, 1, 2, 3, 4, 5];
  const TRAIL = 120;                                      // el rastre guarda un punt cada 2 px
  const bodies = pick.filter(i => songs[i]).map(i => {
    const s = songs[i], r = rng(s.year * 97 + i), K = KINDS[i];
    const b = {
      song: s, kind: K.kind, pal: K.pal.slice(), light: K.light, depth: K.depth, br: K.br, home: small ? [[0.24, 0.14], [0.74, 0.12], [0.55, 0.21]][pick.indexOf(i)] : K.home,
      x: 0, y: 0,
      a: r() * Math.PI * 2, sp: 0.3 + r() * 0.22, ph: r() * 100,
      R: (K.kind === 'star' ? 8 : K.kind === 'saturn' ? 12 : K.kind === 'comet' ? 3.6 : K.kind === 'galaxy' ? 13 : 10 + r() * 2) * (small ? 0.75 : 1),
      trail: []
    };
    b.x = b.home[0] * W + (r() - 0.5) * 60; b.y = b.home[1] * H + (r() - 0.5) * 60;
    for (let k = 0; k < TRAIL; k++) b.trail.push([b.x - Math.cos(b.a) * k * 2, b.y - Math.sin(b.a) * k * 2]);
    return b;
  });

  /* cursor: els cossos fan lloc */
  let mx = -1e4, my = -1e4;
  sky.addEventListener('pointermove', e => { const R = cv.getBoundingClientRect(); mx = e.clientX - R.left; my = e.clientY - R.top; });
  sky.addEventListener('pointerleave', () => { mx = my = -1e4; });

  /* moviment: igual que els peixos */
  const turn = (b, to, k) => { b.a += Math.atan2(Math.sin(to - b.a), Math.cos(to - b.a)) * k; };
  const step = (b, t) => {
    b.a += Math.sin(t * 0.00031 + b.ph) * 0.012 + Math.sin(t * 0.00087 + b.ph * 2) * 0.008;
    // cada cos té el seu racó del cel: hi torna suau, com els peixos que no surten de l'estany
    const hx = b.home[0] * W, hy = b.home[1] * H, hd = Math.hypot(hx - b.x, hy - b.y);
    if (hd > 60) turn(b, Math.atan2(hy - b.y, hx - b.x), 0.014 * Math.min(1, hd / 220));
    const m = b.R * CELL * 0.8 + 20, top = 80 + b.R * CELL * 0.6;
    if (b.x < m || b.x > W - m || b.y < top || b.y > H * 0.86 - b.R * CELL * 0.5) turn(b, Math.atan2(H * 0.45 - b.y, W / 2 - b.x), 0.04);
    const pad = b.R * CELL * 0.75;
    if (avoid && b.x > avoid.l - pad && b.x < avoid.r + pad && b.y > avoid.t - pad && b.y < avoid.b + pad) turn(b, Math.atan2(b.y - (avoid.t + avoid.b) / 2, b.x - avoid.l + 40), 0.08);
    bodies.forEach(o => { if (o === b) return; const d = Math.hypot(b.x - o.x, b.y - o.y); const sep = (b.R + o.R) * CELL * 0.9; if (d < sep) turn(b, Math.atan2(b.y - o.y, b.x - o.x), 0.03 * (1 - d / sep)); });
    const dist = Math.hypot(b.x - mx, b.y - my);
    let boost = 1;
    if (dist < 190) { turn(b, Math.atan2(b.y - my, b.x - mx), 0.09 * (1 - dist / 190)); boost = 1 + 1.6 * (1 - dist / 190); }
    b.x += Math.cos(b.a) * b.sp * boost; b.y += Math.sin(b.a) * b.sp * boost;
    const h = b.trail[0];
    if (Math.hypot(b.x - h[0], b.y - h[1]) >= 2) { b.trail.unshift([b.x, b.y]); if (b.trail.length > TRAIL) b.trail.pop(); }
  };

  /* soroll suau per a les nebuloses */
  const noise = (x, y, s, t) => 0.5 + 0.25 * (Math.sin(x * 0.9 + t * 0.0004 + s) * Math.cos(y * 1.1 - s) + Math.sin((x - y) * 0.55 + s * 2 + t * 0.0003)) + 0.12 * Math.sin(x * 2.3 + y * 1.7 - t * 0.0006 + s * 3);

  /* forma de cada cos en coordenades pròpies: u endavant (cap al rumb), w de costat, en caselles.
     Torna [intensitat 0–1, to 0|1] o null */
  const SHAPES = {
    nebula(u, w, b, t) {
      const r = Math.hypot(u, w * 1.25) / b.R; if (r > 1) return null;
      const n = noise(u, w, b.ph, t), n2 = noise(u * 0.6 + 7, w * 0.6 - 3, b.ph * 1.7, t);
      const v = (0.6 * n + 0.4 * n2) * (1 - r * r) * 1.9 - 0.12;
      return v > 0.08 ? [Math.min(1, v), n2 > 0.6 ? 1 : n < 0.42 ? 2 : 0] : null;
    },
    galaxy(u, w, b, t) {
      const sp = t * 0.00025 + b.ph, cu = Math.cos(sp), su = Math.sin(sp);
      const x = u * cu - w * su, y = (u * su + w * cu) / 0.8;            // disc inclinat
      const r = Math.hypot(x, y); if (r > b.R) return null;
      const th = Math.atan2(y, x), arm = 0.5 + 0.5 * Math.cos(2 * th - r * 6.5 / b.R);
      const v = Math.exp(-r / 1.3) + arm ** 1.8 * Math.exp(-r / (b.R * 0.6)) * 1.0 + 0.3 * Math.exp(-r / (b.R * 0.35));
      return v > 0.12 ? [Math.min(1, v), r < 2 ? 0 : r < b.R * 0.5 ? 1 : 2] : null;
    },
    star(u, w, b, t) {
      const sp = Math.sin(t * 0.0004 + b.ph) * 0.25, cu = Math.cos(sp), su = Math.sin(sp);
      const x = u * cu - w * su, y = u * su + w * cu, r = Math.hypot(x, y); if (r > b.R) return null;
      const pulse = 0.85 + 0.15 * Math.sin(t * 0.002 + b.ph);
      const ray = Math.max(Math.exp(-Math.abs(y) * 1.7) * (1 - Math.abs(x) / b.R), Math.exp(-Math.abs(x) * 1.7) * (1 - Math.abs(y) / b.R));
      const diag = 0.55 * Math.max(Math.exp(-Math.abs(x - y) * 1.9), Math.exp(-Math.abs(x + y) * 1.9)) * Math.max(0, 1 - r / (b.R * 0.55));
      const v = (Math.max(ray, diag) + Math.exp(-r * 0.9)) * pulse;
      return v > 0.14 ? [Math.min(1, v), r < 1.4 ? 0 : (Math.abs(x) < 0.8 || Math.abs(y) < 0.8) ? 1 : 2] : null;
    },
    saturn(u, w, b) {
      const tl = -0.22, x = u * Math.cos(tl) - w * Math.sin(tl), y = u * Math.sin(tl) + w * Math.cos(tl);   // anell inclinat
      const r = Math.hypot(u, w), PR = b.R * 0.38;
      const rr = Math.hypot(x, y * 3.6), ring = rr > b.R * 0.6 && rr < b.R * 1.12 && Math.abs(rr - b.R * 0.92) > 0.06 * b.R;   // dos anells amb la divisió de Cassini
      if (r < PR) {
        if (ring && y > 0) return [0.7, 2];                                 // l'anell passa per davant del planeta
        const band = Math.sin((w - u * 0.33) * 1.6);                          // bandes
        return [0.5 + 0.5 * (1 - r / PR), band > 0.2 ? 0 : 1];
      }
      return ring ? [0.5 + 0.35 * (1 - Math.abs(rr - b.R * 0.78) / (b.R * 0.34)), 2] : null;
    },
    comet(u, w, b) {
      const r = Math.hypot(u, w);
      if (u >= 0 || r < b.R * 0.62) return r < b.R * 0.62 ? [1 - r / (b.R * 0.9), 1] : null;
      const L = 15, wid = 0.9 + (-u) * 0.17; if (-u > L || Math.abs(w) > wid) return null;
      const v = (1 + u / L) * (1 - Math.abs(w) / wid) * 0.95;
      return v > 0.08 ? [v, -u > 7 ? 2 : -u > 3 ? 0 : 1] : null;
    }
  };
  const RIGID = { galaxy: 1, star: 1, saturn: 1 };          // aquests conserven la forma; la nebulosa i l'estel es corben
  const EXT = { nebula: [-1, 1], galaxy: [-1, 1], star: [-1, 1], saturn: [-1.15, 1.15], comet: [-5.6, 0.4] };  // abast de u (×R)

  /* el cos segueix el camí: un punt a u caselles enrere es col·loca sobre el rastre, així es corba com un peix */
  const frameAt = (b, back) => {
    const i = Math.min(b.trail.length - 4, Math.max(0, Math.round(back / 2)));
    const p = b.trail[i], q = b.trail[i + 3];
    const ta = Math.atan2(p[1] - q[1], p[0] - q[0]);
    return [p[0], p[1], ta];
  };
  const raster = (b, t) => {
    const cells = new Map(), f = SHAPES[b.kind], [e0, e1] = EXT[b.kind];
    const wob = Math.sin(t * 0.005 + b.ph);
    for (let u = e0 * b.R; u <= e1 * b.R; u += 0.5) {
      const rigid = RIGID[b.kind];
      const back = rigid ? 0 : Math.max(0, -u) * CELL;
      let [px, py, ta] = frameAt(b, back), ext = Math.max(0, u) * CELL;
      if (rigid) { px = b.x + u * CELL; py = b.y; ta = 0; ext = 0; }
      const nx = -Math.sin(ta), ny = Math.cos(ta);
      const sway = rigid ? 0 : wob * Math.max(0, -u) / b.R * 0.35;                   // ondulació suau, com la cua
      for (let w = -b.R; w <= b.R; w += 0.5) {
        const hit = f(u, w, b, t); if (!hit) continue;
        const X = rigid ? px : px + Math.cos(ta) * ext + nx * (w + sway) * CELL, Y = rigid ? py + w * CELL : py + Math.sin(ta) * ext + ny * (w + sway) * CELL;
        const gx = Math.round(X / CELL), gy = Math.round(Y / CELL), key = gx + ',' + gy;
        const old = cells.get(key);
        if (!old || old.v < hit[0]) cells.set(key, { x: gx, y: gy, v: hit[0], tone: hit[1] });
      }
    }
    return cells;
  };

  let last = 0;
  const FONT = () => `500 ${Math.round(CELL * 0.82)}px "DM Mono", ui-monospace, monospace`;
  const draw = t => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    bodies.forEach((b, i) => {
      ctx.font = FONT(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      // halo suau darrere de cada cos
      const gr = b.R * CELL * (b.kind === 'galaxy' ? 0.6 : 0.8), gg = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, gr);
      const op = b.depth * (0.72 + 0.28 * Math.sin(t * b.br * 6.283 + b.ph));                 // respira: apareix i s'esvaeix
      gg.addColorStop(0, '#ffffff22'); gg.addColorStop(1, '#ffffff00');
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = op * (b.light === 'core' ? 0.45 : 0.25);
      ctx.fillStyle = gg; ctx.fillRect(b.x - gr, b.y - gr, gr * 2, gr * 2);
      const cells = raster(b, t), glyphs = b.song.name.toUpperCase().replace(/[^A-Z0-9]/g, '');
      cells.forEach(c => {
        const v = Math.max(0, Math.min(1, c.v + Math.sin(t * 0.004 + c.x * 1.7 + c.y * 2.3) * 0.08));
        const X = c.x * CELL, Y = c.y * CELL;
        // il·luminació: des del centre, o d'un costat (un terminador suau, com un planeta)
        const dx = X - b.x, dy = Y - b.y, dd = Math.hypot(dx, dy), Rp = b.R * CELL;
        let sh = b.light === 'core' ? 1.35 - 0.7 * Math.min(1, dd / Rp)
          : 0.3 + 1.0 * Math.max(0, 0.5 + 0.5 * (dx * Math.cos(b.light) + dy * Math.sin(b.light)) / Math.max(1, Rp * 0.7));
        // el cursor és una llanterna: il·lumina el que té a prop
        sh += 0.8 * Math.exp(-((X - mx) ** 2 + (Y - my) ** 2) / (150 * 150));
        sh *= op;
        ctx.fillStyle = b.pal[c.tone];
        ctx.globalAlpha = Math.min(1, (0.05 + v * 0.26) * sh);
        ctx.fillRect(X - CELL / 2 + 0.5, Y - CELL / 2 + 0.5, CELL - 1, CELL - 1);
        // cada cos té els seus signes: la galàxia, pols d'estrelles; l'anell de Saturn, ratlles; la resta, la rampa
        const ramp = b.kind === 'galaxy' ? ' .·:+*✶' : (b.kind === 'saturn' && c.tone === 2) ? ' -─=═' : RAMP;
        const ch = v > 0.9 && glyphs && b.kind !== 'galaxy' && !(b.kind === 'saturn' && c.tone === 2) ? glyphs[(c.x * 7 + c.y * 3 + i) % glyphs.length] : ramp[Math.max(1, Math.round(v * (ramp.length - 1)))];
        ctx.globalAlpha = Math.min(1, (0.28 + v * 0.85) * sh);
        ctx.fillText(ch, X, Y + 0.5);
      });
      ctx.globalCompositeOperation = 'source-over';
      // etiqueta discreta (any i cançó) quan el cursor s'hi acosta
      const near = Math.max(0, 1 - Math.hypot(b.x - mx, b.y - my) / 280);
      if (near > 0) {
        ctx.globalAlpha = 0.75 * near; ctx.fillStyle = '#ebe6da';
        ctx.font = '400 10px "DM Mono", ui-monospace, monospace'; ctx.textAlign = 'left';
        ctx.fillText(`${b.song.year} · ${b.song.name}`, b.x + b.R * CELL * 0.8, b.y - b.R * CELL * 0.8);
      }
    });
    ctx.globalAlpha = 1;
  };
  if (small) cv.style.opacity = '.55';

  if (reduce) { setTimeout(() => draw(0), 350); return; }
  const loop = t => {
    if (sky.getBoundingClientRect().bottom > 0) { bodies.forEach(b => step(b, t)); if (t - last > 33) { draw(t); last = t; } }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
