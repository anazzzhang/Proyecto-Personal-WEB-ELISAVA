/* El cielo — portada de ECHOES OF WHO I WAS (v4.0)
   Idea: la luz de una estrella tarda años en llegar; cuando la miramos, vemos su pasado.
   Cada estrella es una de las 180 canciones que más escuché (spotify.stars, datos agregados).
   · Posición: por año (2021 a la izquierda → 2026 a la derecha), estable para cada canción.
   · Tamaño: horas escuchadas. Las más antiguas, más pequeñas y azuladas (más lejanas).
   · Al cargar se encienden en orden cronológico. Cursor encima: crece, muestra su dato y dibuja la
     constelación de su año. Clic: zoom hacia la estrella y su portada. */
(() => {
  const D = window.ECHOES_DATA, C = window.EchoesCovers;
  const sky = document.getElementById('top');
  if (!D || !sky || !sky.classList.contains('sky')) return;
  const sp = D.spotify, stars = sp.stars || [];
  const field = document.getElementById('sky-field'), box = document.getElementById('sky-stars'), lines = document.getElementById('sky-lines');
  const card = document.getElementById('sky-card'), zoom = document.getElementById('sky-zoom'), dust = document.getElementById('sky-dust');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nf = new Intl.NumberFormat('ca-ES', { useGrouping: 'always', maximumFractionDigits: 1 });
  const MES = ['de gener', 'de febrer', 'de març', 'd’abril', 'de maig', 'de juny', 'de juliol', 'd’agost', 'de setembre', 'd’octubre', 'de novembre', 'de desembre'];
  const fecha = iso => { const [y, m, d] = iso.split('-'); return `${+d} ${MES[+m - 1]} de ${y}`; };
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };
  const years = sp.years.map(y => y.year), y0 = years[0], yN = years[years.length - 1];

  /* tiempo que la luz ha tardado en llegar: desde la primera vez que sonó hasta hoy */
  const viaje = iso => {
    const a = new Date(iso + 'T12:00:00'), b = new Date();
    let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();
    const yy = Math.floor(m / 12), mm = m % 12;
    return [yy && `${yy} ${yy === 1 ? 'any' : 'anys'}`, mm && `${mm} ${mm === 1 ? 'mes' : 'mesos'}`].filter(Boolean).join(' i ') || 'uns dies';
  };

  /* ------------------------------------------------ formas de estrella (v5.3)
     Cada forma dice algo de la canción:
       lit   asterisco lleno: todavía suena
       night rayos con el centro vacío: sonaba de madrugada
       gone  rayitas sueltas en círculo: ya no suena (una luz que se apaga)
       new   anillo de puntos: nueva este año, todavía formándose */
  const lastDay = sp.range[1];
  const kindOf = s => s.night >= 0.2 ? 'night' : s.last < '2025-06-01' ? 'gone' : s.first >= `${yN}-01-01` ? 'new' : 'lit';
  const P = (a, r1, r2) => { const c = Math.cos(a), si = Math.sin(a); return `M${(c * r1).toFixed(2)} ${(si * r1).toFixed(2)}L${(c * r2).toFixed(2)} ${(si * r2).toFixed(2)}`; };
  const glyphs = {
    lit: n => Array.from({ length: n }, (_, k) => P(k * Math.PI * 2 / n, 0, k % 2 ? 13 : 19)).join(''),
    night: n => Array.from({ length: n }, (_, k) => P(k * Math.PI * 2 / n, 7, k % 2 ? 14 : 19)).join(''),
    gone: n => Array.from({ length: n }, (_, k) => P(k * Math.PI * 2 / n, 13, 18)).join(''),
  };
  const svgFor = (kind, n) => kind === 'new'
    ? `<svg class="glyph" viewBox="-20 -20 40 40" aria-hidden="true"><g>${Array.from({ length: 10 }, (_, k) => `<circle cx="${(Math.cos(k * Math.PI / 5) * 15).toFixed(2)}" cy="${(Math.sin(k * Math.PI / 5) * 15).toFixed(2)}" r="1.9"/>`).join('')}<circle r="2.2"/></g></svg>`
    : `<svg class="glyph" viewBox="-20 -20 40 40" aria-hidden="true"><path d="${glyphs[kind](n)}"/></svg>`;
  window.EchoesStarSVG = svgFor;

  /* ------------------------------------------------ colocar las estrellas */
  const maxH = Math.max(...stars.map(s => s.hours));
  const items = stars.map((s, i) => {
    const col = years.indexOf(s.year), n = years.length;
    const hx = hash(s.name + s.artist), hy = hash(s.artist + s.name + '·');
    const x = ((col + 0.08 + hx * 0.84) / n) * 100;             // % dentro de la franja de su año
    const narrow = innerWidth < 800;                              // en móvil, las estrellas quedan por encima del título
    const y = 6 + Math.pow(hy, 0.85) * (narrow ? 40 : 62);        // % de alto del cielo (encima del skyline)
    const age = (yN - s.year) / Math.max(1, yN - y0);            // 0 = este año, 1 = el más antiguo
    const r = (1.4 + Math.sqrt(s.hours / maxH) * 4.6) * (1 - age * 0.3);
    const kind = kindOf(s), rays = s.plays > 120 ? 12 : 8;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'star k-' + kind;
    b.innerHTML = svgFor(kind, rays);
    const vary = 0.55 + hash(s.name + 'v') * 0.9;                 // tamaños distintos, algunas diminutas
    b.style.setProperty('--size', ((3 + r * 2.3) * vary).toFixed(1) + 'px');
    if (i < 10) b.classList.add('bright');                          // las 10 más escuchadas: más luz
    b.style.setProperty('--spin', (40 + hash(s.artist) * 90).toFixed(0) + 's');
    b.style.setProperty('--dir', hash(s.name + 'd') > 0.5 ? 'normal' : 'reverse');
    b.style.setProperty('--br', (3.5 + hash(s.name + 'b') * 6).toFixed(2) + 's');
    b.style.left = x + '%'; b.style.top = y + '%';
    b.style.setProperty('--r', r.toFixed(2) + 'px');
    b.style.setProperty('--age', age.toFixed(2));
    b.style.setProperty('--tw', (2.4 + hash(s.name) * 4).toFixed(2) + 's');
    b.style.setProperty('--td', (-hash(s.album || s.name) * 6).toFixed(2) + 's');
    b.setAttribute('aria-label', `${s.name}, de ${s.artist}. ${nf.format(s.hours)} hores. Va sonar per primer cop el ${fecha(s.first)}.`);
    box.appendChild(b);
    return { s, b, x, y, i, kind };
  });

  /* encendido cronológico: primero lo más antiguo */
  const order = [...items].sort((a, b) => a.s.first.localeCompare(b.s.first));
  const count = document.getElementById('sky-count');
  const lit = n => { if (count) count.textContent = `${n} ${n === 1 ? 'cançó encesa' : 'cançons enceses'}`; };
  if (reduce) { items.forEach(it => it.b.classList.add('on')); lit(items.length); }
  else order.forEach((it, k) => setTimeout(() => { it.b.classList.add('on'); lit(k + 1); }, 500 + k * (5200 / order.length)));

  /* etiquetas de año sobre el horizonte */
  const yl = document.getElementById('sky-years');
  if (yl) yl.innerHTML = years.map(y => `<span data-y="${y}">${y}</span>`).join('');

  /* ------------------------------------------------ constelación de un año */
  const NS = 'http://www.w3.org/2000/svg';
  function constellation(year) {
    lines.innerHTML = '';
    yl && yl.querySelectorAll('span').forEach(s => s.classList.toggle('on', +s.dataset.y === year));
    if (year == null) return;
    const W = field.clientWidth, H = field.clientHeight;
    lines.setAttribute('viewBox', `0 0 ${W} ${H}`);
    // constelación: desde la primera canción del año, unir siempre con la estrella más cercana aún no unida
    const pool = items.filter(it => it.s.year === year).sort((a, b) => b.s.hours - a.s.hours).slice(0, 12)
      .map(it => ({ p: [it.x / 100 * W, it.y / 100 * H], f: it.s.first }));
    if (!pool.length) return;
    pool.sort((a, b) => a.f.localeCompare(b.f));
    const pts = [pool.shift().p];
    while (pool.length) {
      const [lx, ly] = pts[pts.length - 1];
      let bi = 0, bd = Infinity;
      pool.forEach((q, i) => { const d = Math.hypot(q.p[0] - lx, q.p[1] - ly); if (d < bd) { bd = d; bi = i; } });
      pts.push(pool.splice(bi, 1)[0].p);
    }
    if (pts.length < 2) return;
    const pl = document.createElementNS(NS, 'polyline');
    pl.setAttribute('points', pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '));
    const len = pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);
    pl.style.strokeDasharray = len; pl.style.strokeDashoffset = len;
    lines.appendChild(pl);
    // nodos: pequeños círculos huecos, como en un mapa de estrellas bordado
    pts.forEach((p, i) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', p[0].toFixed(1)); c.setAttribute('cy', p[1].toFixed(1)); c.setAttribute('r', i === 0 ? 4 : 2.4); c.style.animationDelay = (0.25 + i * 0.07).toFixed(2) + 's'; lines.appendChild(c); });
    requestAnimationFrame(() => { pl.style.strokeDashoffset = 0; });
  }

  /* ------------------------------------------------ tarjeta al pasar por encima */
  let current = null;
  function show(it) {
    if (current === it) return;
    current && current.b.classList.remove('hover');
    current = it; it.b.classList.add('hover'); sky.classList.add('hovering');
    const s = it.s;
    const code = `E${String(s.year).slice(2)}·${String(it.i + 1).padStart(3, '0')}`;
    card.innerHTML = `<p class="sc-k"><span class="sc-code">${code}</span> ${s.year} · ${it.s.night >= 0.2 ? 'SONAVA DE MATINADA' : `SONAVA CAP A LES ${s.topHour} H`}</p>
      <p class="sc-t">${esc(s.name)}</p><p class="sc-a">${esc(s.artist)}</p>
      <p class="sc-n"><b>${nf.format(s.hours)} h</b> · ${nf.format(s.plays)} vegades</p>
      <p class="sc-l">La seva llum va sortir el ${fecha(s.first)}.<br>Ha trigat ${viaje(s.first)} a arribar fins aquí.</p>
      <p class="sc-hint">PREM PER ACOSTAR-T’HI</p>`;
    const F = sky.getBoundingClientRect(), R = it.b.getBoundingClientRect();
    card.hidden = false;
    if (innerWidth < 800) { card.style.left = ''; card.style.top = ''; card.classList.add('on'); constellation(s.year); return; }
    const cw = card.offsetWidth, ch = card.offsetHeight;
    let left = R.left - F.left + R.width / 2 + 48, top = R.top - F.top - ch / 2;
    if (left + cw > F.width - 16) left = R.left - F.left + R.width / 2 - cw - 48;
    top = Math.max(76, Math.min(F.height - ch - 16, top));
    card.style.left = left + 'px'; card.style.top = top + 'px';
    card.classList.add('on');
    constellation(s.year);
  }
  function hide() {
    current && current.b.classList.remove('hover'); current = null;
    card.classList.remove('on'); constellation(null); sky.classList.remove('hovering');
  }
  items.forEach(it => {
    it.b.addEventListener('pointerenter', () => { show(it); window.EchoesSound && EchoesSound.ding(it.y / 70, it.x / 100, it.kind === 'gone'); });   // v6.3: ding celestial
    it.b.addEventListener('focus', () => show(it));
    it.b.addEventListener('click', () => open(it));
  });
  box.addEventListener('pointerleave', hide);
  sky.addEventListener('pointerdown', e => { if (!e.target.closest('.star, .sky-card, .sky-zoom')) hide(); });

  /* ------------------------------------------------ zoom hacia la estrella */
  function open(it) {
    show(it);
    const s = it.s, id = (s.uri || '').split(':').pop();
    field.style.transformOrigin = `${it.x}% ${it.y}%`;
    sky.classList.add('zoomed');
    zoom.innerHTML = `<div class="sz-disc"><span class="sz-art"></span><span class="sz-hole"></span></div>
      <div class="sz-text">
        <p class="sc-k">${s.year} · ESTRELLA ${String(it.i + 1).padStart(3, '0')} DE ${items.length}</p>
        <p class="sz-t">${esc(s.name)}</p><p class="sc-a">${esc(s.artist)}${s.album ? ` · <i>${esc(s.album)}</i>` : ''}</p>
        <ul class="sz-facts">
          <li><b>${nf.format(s.hours)} h</b>escoltant-la</li>
          <li><b>${nf.format(s.plays)}</b>vegades</li>
          <li><b>${fecha(s.first)}</b>la primera vegada</li>
          <li><b>${fecha(s.last)}</b>l’última vegada</li>
        </ul>
        <p class="sc-l">El que veus és la seva llum d’aleshores: va trigar ${viaje(s.first)} a arribar.</p>
        <div class="sz-actions">${id ? `<a class="sz-btn" href="https://open.spotify.com/track/${id}" target="_blank" rel="noopener">ESCOLTA-LA A SPOTIFY ↗</a>` : ''}<button type="button" class="sz-btn ghost" id="sz-close">TORNA AL CEL ×</button></div>
      </div>`;
    if (C && s.uri) (window.EchoesAscii ? EchoesAscii.attach : C.paint)(zoom.querySelector('.sz-art'), { uri: s.uri, album: s.album || s.name, artist: s.artist });
    zoom.hidden = false;
    requestAnimationFrame(() => zoom.classList.add('on'));
    zoom.querySelector('#sz-close').addEventListener('click', close);
    zoom.querySelector('#sz-close').focus({ preventScroll: true });
  }
  function close() {
    sky.classList.remove('zoomed'); zoom.classList.remove('on');
    setTimeout(() => { zoom.hidden = true; }, 500);
    current && current.b.focus({ preventScroll: true });
  }
  addEventListener('keydown', e => { if (e.key === 'Escape' && sky.classList.contains('zoomed')) close(); });

  /* ------------------------------------------------ polvo de estrellas (decorativo, no son datos) */
  if (dust) {
    const ctx = dust.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
    let pts = [];
    const size = () => {
      dust.width = dust.clientWidth * dpr; dust.height = dust.clientHeight * dpr;
      // generador pseudoaleatorio con semilla (mulberry32): mismo cielo en cada visita, sin patrones
      let seed = 1987;
      const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      pts = Array.from({ length: Math.round(dust.clientWidth * dust.clientHeight / 3200) }, () => ({
        x: rnd() * dust.width, y: Math.pow(rnd(), 1.3) * dust.height * 0.8,
        r: (0.3 + rnd() * 0.8) * dpr, a: 0.15 + rnd() * 0.45, p: rnd() * 6.28,
      }));
    };
    const draw = t => {
      ctx.clearRect(0, 0, dust.width, dust.height);
      for (const p of pts) {
        ctx.globalAlpha = p.a * (0.7 + 0.3 * Math.sin(t / 900 + p.p));
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = '#fff'; ctx.fill();
      }
    };
    size(); draw(0);
    addEventListener('resize', () => { size(); draw(0); });
    if (!reduce) { let last = 0; const loop = t => { if (t - last > 90 && sky.getBoundingClientRect().bottom > 0) { draw(t); last = t; } requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  }

  /* ------------------------------------------------ skyline con ventanas */
  const city = document.getElementById('skyline');
  if (city) {
    let x = 0, html = '', k = 0;
    while (x < 1440) {
      const w = 34 + hash('w' + k) * 70, h = 50 + Math.pow(hash('h' + k), 1.6) * 190, top = 260 - h;
      html += `<rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${(w + 1).toFixed(0)}" height="${h.toFixed(0)}"/>`;
      if (hash('t' + k) > 0.82) html += `<rect x="${(x + w / 2 - 1).toFixed(0)}" y="${(top - 26).toFixed(0)}" width="2" height="26"/>`;
      for (let wy = top + 10; wy < 250; wy += 11) for (let wx = x + 6; wx < x + w - 6; wx += 9) {
        const v = hash(`${k}-${wx | 0}-${wy | 0}`);
        if (v > 0.86) html += `<rect class="win${v > 0.975 ? ' blink' : ''}" x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="3" height="4" style="--d:${(-v * 9).toFixed(1)}s"/>`;
      }
      x += w; k++;
    }
    city.innerHTML = html;
  }

  /* ------------------------------------------------ el cielo sigue suavemente al cursor */
  if (!reduce && matchMedia('(pointer: fine)').matches) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    sky.addEventListener('pointermove', e => { const R = sky.getBoundingClientRect(); tx = ((e.clientX - R.left) / R.width - 0.5) * -18; ty = ((e.clientY - R.top) / R.height - 0.5) * -12; });
    const loop = () => { cx += (tx - cx) * 0.05; cy += (ty - cy) * 0.05; box.style.transform = `translate(${cx.toFixed(2)}px,${cy.toFixed(2)}px)`; lines.style.transform = box.style.transform; requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  /* leyenda de formas */
  const legend = document.getElementById('sky-legend');
  if (legend) {
    const names = { lit: 'encara sona', night: 'de matinada', gone: 'ja no sona', new: 'nova d’aquest any' };
    const n = k => items.filter(it => it.kind === k).length;
    legend.innerHTML = ['lit', 'night', 'gone', 'new'].map(k => `<span class="lg k-${k}">${svgFor(k, 8)}<b>${names[k]}</b><i>${n(k)}</i></span>`).join('');
  }

  /* ------------------------------------------------ al bajar: el cielo sube despacio; el header se vuelve noche */
  const head = document.documentElement;
  new IntersectionObserver(es => es.forEach(e => head.classList.toggle('over-sky', e.isIntersecting && e.intersectionRatio > 0.12)), { threshold: [0, 0.12, 0.5] }).observe(sky);
  if (!reduce) addEventListener('scroll', () => {
    const y = Math.min(innerHeight, scrollY);
    sky.style.setProperty('--sy', (y * 0.35).toFixed(1) + 'px');
  }, { passive: true });
})();
