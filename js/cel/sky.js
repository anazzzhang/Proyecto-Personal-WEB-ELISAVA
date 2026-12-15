/* El cielo — portada de Remor d’estels (v4.0)
   Idea: la luz de una estrella tarda años en llegar; cuando la miramos, vemos su pasado.
   Cada estrella es una de las 60 canciones que más escuché (spotify.stars, datos agregados).
   · Posición: por año (2021 a la izquierda → 2026 a la derecha), estable para cada canción.
   · Tamaño: horas escuchadas. Las más antiguas, más pequeñas y azuladas (más lejanas).
   · Al cargar se encienden en orden cronológico. Cursor encima: crece, muestra su dato y dibuja la
     constelación de su año. Clic: zoom hacia la estrella y su portada.
   · Memoria: las estrellas solo existen en el DOM mientras la sección del cielo está en pantalla.
     Al salir se vacían; al volver se construyen de nuevo, como en una carga nueva. */
(() => {
  const D = window.ECHOES_DATA, C = window.EchoesCovers;
  const sky = document.getElementById('top');
  if (!D || !sky || !sky.classList.contains('sky')) return;
  const sp = D.spotify, stars = (sp.stars || []).slice(0, 60);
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

  const HIT_PAD = 16;                                             // px de margen invisible alrededor de cada estrella: área de acierto más grande
  const maxH = Math.max(...stars.map(s => s.hours));
  const yl = document.getElementById('sky-years');
  if (yl) yl.innerHTML = years.map(y => `<span data-y="${y}">${y}</span>`).join('');
  const count = document.getElementById('sky-count');
  const legend = document.getElementById('sky-legend');
  const lit = n => { if (count) count.textContent = `${n} ${n === 1 ? 'cançó encesa' : 'cançons enceses'}`; };

  /* las estrellas vivas (se llenan en build() y se vacían en teardown()) */
  let items = [], timers = [], built = false;

  /* ------------------------------------------------ constelación de un año */
  const NS = 'http://www.w3.org/2000/svg';
  const AREA_PAD = 60;                  // px de margen alrededor de la constelación (su área de acierto)
  let drawn = null, area = null;        // año dibujado ahora mismo y su área [x0, y0, x1, y1]
  function constellation(year) {
    if (year === drawn) return;         // misma constelación: no se redibuja ni se vuelve a animar
    lines.innerHTML = '';
    yl && yl.querySelectorAll('span').forEach(s => s.classList.toggle('on', +s.dataset.y === year));
    drawn = year; area = null;
    if (year == null) return;
    const W = field.clientWidth, H = field.clientHeight;
    lines.setAttribute('viewBox', `0 0 ${W} ${H}`);
    // constelación: árbol de expansión mínimo (Prim) sobre las estrellas del año.
    // El árbol mínimo euclídeo es un subgrafo de la triangulación de Delaunay: sus líneas nunca se cruzan.
    const pts = items.filter(it => it.s.year === year).sort((a, b) => b.s.hours - a.s.hours).slice(0, 12)
      .map(it => [it.x / 100 * W, it.y / 100 * H]);
    const n = pts.length;
    if (!n) return;
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    area = [Math.min(...xs) - AREA_PAD, Math.min(...ys) - AREA_PAD, Math.max(...xs) + AREA_PAD, Math.max(...ys) + AREA_PAD];
    if (n < 2) return;
    const inT = new Array(n).fill(false), best = new Array(n).fill(Infinity), par = new Array(n).fill(-1);
    best[0] = 0;
    const edges = [];                   // aristas en el orden en que crece la constelación
    for (let k = 0; k < n; k++) {
      let u = -1;
      for (let i = 0; i < n; i++) if (!inT[i] && (u < 0 || best[i] < best[u])) u = i;
      inT[u] = true;
      if (par[u] >= 0) edges.push([par[u], u]);
      for (let v = 0; v < n; v++) if (!inT[v]) {
        const d = Math.hypot(pts[v][0] - pts[u][0], pts[v][1] - pts[u][1]);
        if (d < best[v]) { best[v] = d; par[v] = u; }
      }
    }
    // orden en anchura (BFS) desde la estrella más escuchada: primero sus vecinas, luego las siguientes
    const adj = pts.map(() => []);
    edges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
    const bfs = [], seen = [true, ...new Array(n - 1).fill(false)], queue = [0];
    for (let h = 0; h < queue.length; h++) for (const v of adj[queue[h]]) if (!seen[v]) {
      seen[v] = true; queue.push(v); bfs.push([queue[h], v]);
    }
    // crecimiento en árbol: arranca en la raíz (la estrella más escuchada) y, nivel a nivel,
    // todas las líneas de un mismo nivel crecen a la vez, con la misma duración (LEVEL), desde su padre.
    // Cada nivel se enciende al terminar de crecer las líneas que lo alcanzan.
    const LEVEL = 0.3, depth = new Array(n).fill(0);
    bfs.forEach(([a, b]) => { depth[b] = depth[a] + 1; });
    const levelT = d => 0.25 + d * LEVEL;           // hora en que se enciende el nivel d
    // líneas: la arista que llega al nivel d empieza a crecer cuando se enciende el nivel d-1
    // y dura exactamente un nivel, así que todo el árbol avanza en el mismo compás
    bfs.forEach(([a, b]) => {
      const [p, q] = [pts[a], pts[b]];
      const pl = document.createElementNS(NS, 'polyline');
      pl.setAttribute('points', `${p[0].toFixed(1)},${p[1].toFixed(1)} ${q[0].toFixed(1)},${q[1].toFixed(1)}`);
      const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
      pl.style.strokeDasharray = len; pl.style.strokeDashoffset = len;
      pl.style.transition = `stroke-dashoffset ${LEVEL}s ease-out ${levelT(depth[b] - 1).toFixed(2)}s`;
      lines.appendChild(pl);
      requestAnimationFrame(() => { pl.style.strokeDashoffset = 0; });
    });
    // nodos: pequeños círculos huecos; los de un mismo nivel aparecen a la vez
    pts.forEach((p, i) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', p[0].toFixed(1)); c.setAttribute('cy', p[1].toFixed(1)); c.setAttribute('r', i === 0 ? 4 : 2.4); c.style.animationDelay = levelT(depth[i]).toFixed(2) + 's'; lines.appendChild(c); });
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
  function unhover() {                  // oculta la tarjeta; la constelación se queda hasta salir de su área
    current && current.b.classList.remove('hover'); current = null;
    card.classList.remove('on'); sky.classList.remove('hovering');
  }
  function hide() {
    unhover(); constellation(null);
  }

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
    zoom.hidden = true;
    current && current.b.focus({ preventScroll: true });
  }
  addEventListener('keydown', e => { if (e.key === 'Escape' && sky.classList.contains('zoomed')) close(); });

  /* ------------------------------------------------ construir / vaciar las estrellas (memoria) */
  /* v6.10 · repartir bien: cada estrella sale de su punto de siempre (hash) dentro de la franja de su año
     y después se separa de las vecinas hasta que entre dos estrellas hay al menos MIN px.
     Así ninguna queda pegada a otra y todas se pueden abrir. Siempre da el mismo cielo. */
  function place() {
    const W = field.clientWidth || innerWidth, H = field.clientHeight || innerHeight;
    const narrow = innerWidth < 800, n = years.length;
    const yTop = 6, ySpan = narrow ? 40 : 62;                       // % de alto del cielo (en móvil, por encima del título)
    const MIN = narrow ? 34 : Math.max(52, Math.min(78, W / 22));    // separación mínima en px
    const P = stars.map(s => {
      const col = years.indexOf(s.year);
      const hx = hash(s.name + s.artist), hy = hash(s.artist + s.name + '·');
      const x0 = (col + 0.08) / n * W, x1 = (col + 0.92) / n * W;   // franja de su año
      return { x: x0 + hx * (x1 - x0), y: (yTop + Math.pow(hy, 0.85) * ySpan) / 100 * H, x0, x1 };
    });
    const y0 = yTop / 100 * H, y1 = (yTop + ySpan) / 100 * H;
    for (let it = 0; it < 220; it++) {
      let moved = 0;
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const a = P[i], b = P[j];
        let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (d >= MIN) continue;
        if (d < 0.01) { dx = Math.cos(i + j); dy = Math.sin(i + j); d = 1; }   // dirección fija si coinciden
        const push = (MIN - d) / 2 * 0.6;
        a.x -= dx / d * push; a.y -= dy / d * push; b.x += dx / d * push; b.y += dy / d * push;
        moved++;
      }
      P.forEach(p => { p.x = Math.max(p.x0, Math.min(p.x1, p.x)); p.y = Math.max(y0, Math.min(y1, p.y)); });
      if (!moved) break;
    }
    return P.map(p => ({ x: p.x / W * 100, y: p.y / H * 100 }));
  }

  function build() {
    if (built) return;
    built = true;
    box.innerHTML = '';
    const pos = place();
    items = stars.map((s, i) => {
      const { x, y } = pos[i];                                      // % ya repartidos (v6.10)
      const age = (yN - s.year) / Math.max(1, yN - y0);            // 0 = este año, 1 = el más antiguo
      const r = (1.4 + Math.sqrt(s.hours / maxH) * 4.6) * (1 - age * 0.3);
      const kind = kindOf(s), rays = s.plays > 120 ? 12 : 8;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'star k-' + kind;
      b.innerHTML = svgFor(kind, rays);
      const hit = document.createElement('span');                     // área de acierto invisible, más grande que la estrella
      hit.className = 'hit'; hit.setAttribute('aria-hidden', 'true');
      hit.style.cssText = `position:absolute;inset:-${HIT_PAD}px;border-radius:50%;`;
      b.appendChild(hit);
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

    /* encendido cronológico, como en una carga nueva: primero lo más antiguo */
    const order = [...items].sort((a, b) => a.s.first.localeCompare(b.s.first));
    if (reduce) { items.forEach(it => it.b.classList.add('on')); lit(items.length); }
    else order.forEach((it, k) => timers.push(setTimeout(() => { it.b.classList.add('on'); lit(k + 1); }, 500 + k * (5200 / order.length))));

    items.forEach(it => {
      it.b.addEventListener('pointerenter', () => { show(it); window.EchoesSound && EchoesSound.ding(it.y / 70, it.x / 100, it.kind === 'gone'); });   // v6.3: ding celestial
      it.b.addEventListener('pointerleave', e => {
        // si pasa a otra estrella, show() de esa estrella se encarga de la tarjeta
        if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.star')) return;
        if (current === it) unhover();
      });
      it.b.addEventListener('focus', () => show(it));
      it.b.addEventListener('click', () => open(it));
    });

    /* leyenda de formas */
    if (legend) {
      const names = { lit: 'encara sona', night: 'de matinada', gone: 'ja no sona', new: 'nova d’aquest any' };
      const n = k => items.filter(it => it.kind === k).length;
      legend.innerHTML = ['lit', 'night', 'gone', 'new'].map(k => `<span class="lg k-${k}">${svgFor(k, 8)}<b>${names[k]}</b><i>${n(k)}</i></span>`).join('');
    }
  }

  function teardown() {
    if (!built) return;
    built = false;
    timers.forEach(clearTimeout); timers = [];
    if (sky.classList.contains('zoomed')) { sky.classList.remove('zoomed'); zoom.classList.remove('on'); zoom.hidden = true; }
    unhover(); constellation(null);
    box.innerHTML = '';
    items = [];
    lit(0);
    if (legend) legend.innerHTML = '';
  }

  /* la sección del cielo entra o sale de la pantalla: se construye o se vacía */
  new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? build() : teardown()), { threshold: 0 }).observe(sky);

  sky.addEventListener('pointermove', e => {
    if (drawn == null) return;
    const F = field.getBoundingClientRect(), x = e.clientX - F.left, y = e.clientY - F.top;
    if (!area || x < area[0] || x > area[2] || y < area[1] || y > area[3]) constellation(null);
  });
  sky.addEventListener('pointerleave', hide);
  sky.addEventListener('pointerdown', e => { if (!e.target.closest('.star, .sky-card, .sky-zoom')) hide(); });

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

  /* leyenda de formas: se rellena en build() */

  /* ------------------------------------------------ al bajar: el cielo sube despacio; el header se vuelve noche */
  const head = document.documentElement;
  new IntersectionObserver(es => es.forEach(e => head.classList.toggle('over-sky', e.isIntersecting && e.intersectionRatio > 0.12)), { threshold: [0, 0.12, 0.5] }).observe(sky);
  if (!reduce) addEventListener('scroll', () => {
    const y = Math.min(innerHeight, scrollY);
    sky.style.setProperty('--sy', (y * 0.35).toFixed(1) + 'px');
  }, { passive: true });
})();
