/* Capa visual — ECHOES OF WHO I WAS (v2.0)
   1. Anillo de portadas en la portada: gira con el scroll (y muy despacio solo).
   2. Archivo tipográfico (02): filas de nombres reales con portadas que se deslizan con el scroll.
   3. Desfile de discos (04A): un disco por año que pasa y gira mientras bajas; al pulsarlo va al tocadiscos.
   Portadas: Spotify oEmbed desde el navegador (covers.js). Pinterest e Instagram no exportan imágenes,
   así que aparecen solo como tipografía. */
(() => {
  const D = window.ECHOES_DATA, C = window.EchoesCovers;
  if (!D) return;
  const sp = D.spotify;  // v4: solo Spotify
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- reserva de portadas: un elemento por álbum distinto */
  const pool = new Map();
  const add = a => { if (a && a.uri && a.album && !pool.has(a.album)) pool.set(a.album, a); };
  (sp.wheel || []).forEach(add); (sp.albums || []).forEach(add);
  Object.values(sp.calendar || {}).forEach(m => Object.values(m).forEach(add));
  const covers = [...pool.values()];

  /* reparto sin repetir: cada portada se usa una sola vez en la página; primero un álbum por artista;
     el orden cambia en cada visita para que no siempre salgan los mismos */
  const used = new Set();
  const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  const take = n => {
    const free = shuffle(covers.filter(a => !used.has(a.album))), out = [], artists = new Set();
    for (const a of free) { if (out.length >= n) break; if (artists.has(a.artist)) continue; artists.add(a.artist); out.push(a); used.add(a.album); }
    for (const a of free) { if (out.length >= n) break; if (!used.has(a.album)) { out.push(a); used.add(a.album); } }
    return out;
  };
  window.EchoesPick = take;
  // los discos del desfile (uno por año) quedan reservados para el desfile
  const seenY = new Set();
  const yearRecs = (window.EchoesDeck && window.EchoesDeck.records) || sp.albums.filter(a => !seenY.has(a.year) && seenY.add(a.year));
  yearRecs.forEach(r => used.add(r.album));
  // una portada propia para cada artista del archivo tipográfico (se reserva antes que el anillo)
  const artistPick = {};
  sp.allTime.slice(0, 10).forEach(t => {
    const mine = shuffle(covers.filter(c => c.artist === t.name || (c.artist && c.artist.includes(t.name))));
    const pick = mine.find(c => !used.has(c.album)) || mine[0];
    if (pick) { used.add(pick.album); artistPick[t.name] = pick; }
  });
  const paint = (box, a) => C ? C.paint(box, a) : (box.textContent = a.album);

  /* tareas por fotograma compartidas */
  const tasks = [];
  let ticking = false, t0 = performance.now();
  const frame = t => { tasks.forEach(f => f(t)); requestAnimationFrame(frame); };
  if (!reduce) requestAnimationFrame(frame);
  const scrollY = () => window.scrollY;

  /* =============================================================== 1. anillo */
  const ring = document.getElementById('cover-ring');
  if (ring && covers.length) {
    const N = Math.min(18, covers.length - used.size);
    const tiles = take(N).map(a => {
      const t = document.createElement('span');
      t.className = 'cr-tile';
      paint(t, a);
      ring.appendChild(t);
      return t;
    });
    const hero = ring.closest('.hero');
    let lastT = 0;
    const draw = time => {
      lastT = time || lastT;
      const W = ring.clientWidth || 600;
      // hp: cuánto has bajado por la portada (0 arriba, 1 al salir). El anillo se abre, sube y gira más deprisa.
      const hp = hero ? Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight))) : 0;
      const R = W * 0.5 * (1 + hp * 0.9), P = W * 2.4, tilt = -0.55 + hp * 0.4;
      const base = lastT * 0.00006 + scrollY() * 0.004;
      ring.style.transform = `translateY(${(-hp * 140).toFixed(1)}px)`;
      tiles.forEach((t, i) => {
        const th = base + i * (Math.PI * 2 / N);
        const x = R * Math.cos(th), y = R * Math.sin(th) * 0.92;
        const xr = x * Math.cos(tilt), z = x * Math.sin(tilt);
        const s = P / (P - z);
        const spin = (scrollY() * 0.6 + lastT * 0.012 + i * 37) % 360;   // cada disco gira sobre sí mismo
        t.style.transform = `translate(-50%,-50%) translate(${(xr * s).toFixed(1)}px,${(y * s).toFixed(1)}px) scale(${s.toFixed(3)}) rotateY(${(tilt * 57).toFixed(0)}deg) rotate(${spin.toFixed(1)}deg)`;
        t.style.zIndex = z > 0 ? 3 : 1;
        t.style.opacity = ((0.55 + 0.45 * ((z / R) + 1) / 2) * (1 - hp * 0.5)).toFixed(2);
      });
    };
    draw(0);
    if (!reduce) tasks.push(draw);
  }

  /* =============================================================== 2b. archivo horizontal (v2.9)
     Al bajar, la pista avanza hacia la derecha: intro → Escuché → Guardé → Miré.
     En cada panel los elementos entran escalonados según su progreso. */
  const hsStage = document.getElementById('hs-archive'), hsTrack = document.getElementById('hs-track');
  if (hsStage && hsTrack) {
    const nf = new Intl.NumberFormat('ca-ES', { useGrouping: 'always' });
    const set = (k, val) => document.querySelectorAll(`[data-bind="${k}"]`).forEach(n => { n.textContent = val; });
    set('hs-hours', nf.format(Math.round(sp.totalHours)));
    const A = document.getElementById('hs-artists');
    sp.allTime.slice(0, 8).forEach((t, i) => {
      const it = document.createElement('span'); it.className = 'hs-it hs-artist'; it.style.setProperty('--k', i);
      it.innerHTML = `<span class="hs-disc"></span><b>${esc(t.name)}</b><em>${nf.format(Math.round(t.hours))} h</em>`;
      const c = artistPick[t.name]; if (c) (window.EchoesAscii ? EchoesAscii.attach : paint)(it.querySelector('.hs-disc'), c);
      A.appendChild(it);
    });
    // De noche: de cada 100 canciones, cuántas sonaron entre las 0 y las 5 (un punto por canción)
    const ys = sp.years, pct = x => Math.round(x * 100);
    const nn = document.getElementById('hs-night-num');
    if (nn) nn.innerHTML = `de <b>${pct(ys[0].nightShare)}</b> a <b>${pct(ys.at(-1).nightShare)}</b> de cada 100 cançons`;
    const N = document.getElementById('hs-nights');
    ys.forEach((y, i) => {
      const it = document.createElement('span'); it.className = 'hs-it hs-row'; it.style.setProperty('--k', i);
      it.innerHTML = `<b>${y.year}</b><span class="hs-dots">${'<i></i>'.repeat(Math.max(1, pct(y.nightShare)))}</span><em>${pct(y.nightShare)}</em>`;
      N.appendChild(it);
    });
    // Volví: el artista que está en mi top 5 todos los años, y sus horas cada año
    const always = ys[0].topArtists.map(a => a.name).filter(n => ys.every(y => y.topArtists.some(a => a.name === n)));
    const bn = document.getElementById('hs-back-num'), B = document.getElementById('hs-backs');
    if (always.length && B) {
      const who = always[0];
      bn.innerHTML = `a <b>${esc(who)}</b>, els ${ys.length} anys`;
      const hs = ys.map(y => y.topArtists.find(a => a.name === who).hours), mx = Math.max(...hs);
      ys.forEach((y, i) => {
        const it = document.createElement('span'); it.className = 'hs-it hs-row'; it.style.setProperty('--k', i);
        it.innerHTML = `<b>${y.year}</b><span class="hs-bar"><i style="width:${(hs[i] / mx * 100).toFixed(1)}%"></i></span><em>${nf.format(Math.round(hs[i]))} h</em>`;
        B.appendChild(it);
      });
    } else if (B) B.closest('.hs-panel').remove();
    const panels = [...hsTrack.children], bar = document.getElementById('hs-bar');
    const discs = [...A.querySelectorAll('.hs-disc')];
    const move = () => {
      const r = hsStage.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      const max = hsTrack.scrollWidth - innerWidth;
      hsTrack.style.transform = `translate3d(${(-p * max).toFixed(1)}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${p.toFixed(3)})`;
      panels.forEach((pn, i) => {
        // progreso local del panel: 0 cuando entra por la derecha, 1 cuando está centrado
        const local = Math.min(1, Math.max(0, 1 - Math.abs((pn.getBoundingClientRect().left) / innerWidth)));
        pn.style.setProperty('--in', local.toFixed(3));
      });
      discs.forEach((d, i) => { d.style.transform = `rotate(${(p * 720 + i * 45).toFixed(1)}deg)`; });
    };
    move();
    if (!reduce) tasks.push(move); else hsStage.classList.add('static');
  }

  /* frases de narradora: entran de lado y se enfocan con el scroll */
  const lines = [...document.querySelectorAll('.story-line')];
  if (lines.length) {
    const move = () => lines.forEach((l, i) => {
      const r = l.getBoundingClientRect(); if (r.bottom < -100 || r.top > innerHeight + 100) return;
      const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;  // 0 en el centro de la pantalla
      const dir = i % 2 ? 1 : -1, k = Math.min(1, Math.abs(c) * 1.6);
      l.style.setProperty('--x', (dir * c * 40).toFixed(1) + 'vw');
      l.style.setProperty('--o', (1 - k).toFixed(2));
      l.style.setProperty('--b', (k * 10).toFixed(1) + 'px');
      l.style.setProperty('--draw', Math.min(1, Math.max(0, 1 - c * 1.5)).toFixed(2));
    });
    move(); if (!reduce) tasks.push(move);
  }

  /* =============================================================== 3. desfile de discos */
  const parade = document.getElementById('parade'), track = document.getElementById('pd-track'), yearEl = document.getElementById('pd-year');
  if (parade && track) {
    const recs = yearRecs;
    const yInfo = Object.fromEntries(sp.years.map(y => [y.year, y]));
    const dots = (n, cls) => `<span class="pd-dots ${cls}">${'<i></i>'.repeat(Math.max(1, Math.min(48, n)))}</span>`;
    const discs = recs.map((r, i) => {
      const Y = yInfo[r.year] || {};
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pd-item';
      b.setAttribute('aria-label', `${r.year}: «${r.album}», de ${r.artist}. Posa’l al tocadiscos.`);
      b.innerHTML = `<span class="pd-disc"><span class="pd-art"></span><span class="pd-shine"></span><span class="pd-hole"></span></span>
        <span class="pd-side">
          <span class="pd-l"><i>EL DISC</i><b>${esc(r.album)}</b><em>${esc(r.artist)}</em></span>
          <span class="pd-l"><i>LA CANÇÓ DE L’ANY</i><b>${Y.topTrack ? esc(Y.topTrack.name) : '—'}</b><em>${Y.topTrack ? esc(Y.topTrack.artist) : ''}</em></span>
          <span class="pd-l"><i>HORES DE MÚSICA</i><b>${(Y.hours || 0).toLocaleString('ca-ES')} h</b>${dots(Math.round((Y.hours || 0) / 25), 'pin')}</span>
        </span>`;
      (window.EchoesAscii ? EchoesAscii.attach : paint)(b.querySelector('.pd-art'), r);
      b.addEventListener('click', () => {
        document.getElementById('listening')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        setTimeout(() => window.EchoesDeck && window.EchoesDeck.load(i), reduce ? 0 : 700);
      });
      track.appendChild(b);
      return b;
    });
    let lastYear = null;
    const move = () => {
      const r = parade.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      const w0 = discs[0].offsetWidth, wl = discs[discs.length - 1].offsetWidth;
      const start = (innerWidth - w0) / 2, span = track.scrollWidth - w0 / 2 - wl / 2;
      track.style.transform = `translate3d(${(start - p * span).toFixed(1)}px,0,0)`;
      const mid = innerWidth / 2;
      let best = null, bd = 1e9;
      discs.forEach((d, i) => {
        const dr = d.getBoundingClientRect(), c = dr.left + dr.width / 2, dist = (c - mid) / innerWidth;
        d.querySelector('.pd-disc').style.transform = `rotate(${(p * 540 + i * 40).toFixed(1)}deg) rotateY(${(dist * -38).toFixed(1)}deg)`;
        d.style.setProperty('--near', Math.max(0, 1 - Math.abs(dist) * 2.2).toFixed(2));
        if (Math.abs(dist) < bd) { bd = Math.abs(dist); best = recs[i]; }
      });
      if (best && best.year !== lastYear && yearEl) { lastYear = best.year; yearEl.textContent = best.year; }
    };
    move();
    if (!reduce) tasks.push(move); else parade.classList.add('static');
  }
})();

/* =============================================================== 4. scroll que manda (v2.1) */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = window.ECHOES_DATA, C = window.EchoesCovers;
  const prog = el => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); };
  const loop = [];
  const tick = () => { loop.forEach(f => f()); requestAnimationFrame(tick); };

  /* 01 · la pregunta se ilumina palabra a palabra; las portadas se alejan y se desenfocan (se olvidan) */
  const stage = document.getElementById('sq-stage'), text = document.getElementById('sq-text'), box = document.getElementById('sq-covers');
  if (stage && text) {
    const words = [];
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; } const sp = document.createElement('span'); sp.className = 'sqw'; sp.textContent = w; words.push(sp); frag.appendChild(sp); });
        n.replaceWith(frag);
      } else walk(n);
    });
    walk(text);
    const list = [];  // v5.6: en lugar de portadas sueltas, el anillo de canciones olvidadas (sq-ring)
    const spots = [[8, 14], [80, 10], [16, 72], [86, 66], [44, 6], [62, 82], [4, 42], [92, 38], [30, 88], [70, 30]];
    const tiles = box ? list.slice(0, spots.length).map((a, i) => {
      const t = document.createElement('span'); t.className = 'sq-tile';
      t.style.left = spots[i][0] + '%'; t.style.top = spots[i][1] + '%';
      box.appendChild(t); if (window.EchoesAscii) EchoesAscii.attach(t, a); else if (C) C.paint(t, a); return t;
    }) : [];
    const draw = () => {
      const r = stage.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const p = prog(stage);
      const lit = p * 1.25 * words.length;
      words.forEach((w, i) => w.style.opacity = Math.min(1, Math.max(0.1, lit - i)).toFixed(2));
      tiles.forEach((t, i) => {
        const [x, y] = spots[i], dx = (x - 50) / 50, dy = (y - 50) / 50;
        t.style.transform = `translate(-50%,-50%) translate(${(dx * p * 30).toFixed(1)}vw,${(dy * p * 24).toFixed(1)}vh) scale(${(1 - p * .35).toFixed(3)}) rotate(${((i % 2 ? 1 : -1) * p * 14).toFixed(1)}deg)`;
        t.style.filter = `blur(${(p * 14).toFixed(1)}px) grayscale(${p.toFixed(2)})`;
        t.style.opacity = (1 - p * 0.75).toFixed(2);
      });
    };
    draw(); if (reduce) words.forEach(w => w.style.opacity = 1); else loop.push(draw);

    /* v5.7 · recuerdos: las canciones que dejé de escuchar flotan alrededor de la pregunta
       y se desvanecen (desenfoque, se separan las letras, suben) a medida que la pregunta se enciende */
    const memBox = document.getElementById('sq-mems'), glow = document.getElementById('sq-glow'), whisper = document.getElementById('sq-whisper');
    const gone = (D && D.spotify.forgotten) || [];
    const MES = ['gener', 'febrer', 'març', 'abril', 'maig', 'juny', 'juliol', 'agost', 'setembre', 'octubre', 'novembre', 'desembre'];
    const dia = iso => { const [y, m, d] = iso.split('-').map(Number), n = MES[m - 1]; return `${d} ${/^[aeiou]/.test(n) ? 'd’' : 'de '}${n} de ${y}`; };
    const hores = h => (h >= 1 ? `${String(Math.round(h * 10) / 10).replace('.', ',')} h` : `${Math.round(h * 60)} min`);
    // posiciones alrededor del texto (x, y en %; anchor: c centro, l izquierda, r derecha)
    const SPOTS = [[14, 11, 'c'], [41, 7, 'c'], [66, 12, 'c'], [88, 8, 'c'], [4, 38, 'l'], [96, 46, 'r'],
                   [4, 62, 'l'], [96, 70, 'r'], [16, 90, 'c'], [41, 94, 'c'], [64, 89, 'c'], [86, 93, 'c']];
    const SPOTS_M = [[6, 12, 'l'], [94, 22, 'r'], [6, 80, 'l'], [94, 90, 'r']];   // móvil: dos arriba, dos abajo
    const mspots = innerWidth < 800 ? SPOTS_M : SPOTS;
    const mems = memBox ? gone.slice(0, mspots.length).map((g, i) => {
      const [x, y, an] = mspots[i];
      const el = document.createElement('span'); el.className = 'sq-mem sq-mem-' + an + (i % 2 ? ' odd' : '');
      el.style.left = x + '%'; el.style.top = y + '%';
      el.innerHTML = `<i></i><small></small>`;
      el.querySelector('i').textContent = g.name;
      el.querySelector('small').innerHTML = `<b></b> <span></span>`;
      el.querySelector('small b').textContent = `${g.artist} · ${hores(g.hours)} ·`;
      el.querySelector('small span').textContent = `l’últim cop, ${dia(g.last)}`;
      memBox.appendChild(el);
      return { el, th: 0.12 + ((i * 7) % mspots.length) / mspots.length * 0.7, ph: i * 1.7 };
    }) : [];
    const t0 = performance.now();
    const drift = () => {
      const r0 = stage.getBoundingClientRect(); if (r0.bottom < 0 || r0.top > innerHeight) return;
      const p = prog(stage), t = (performance.now() - t0) / 1000;
      mems.forEach(m => {
        const f = Math.min(1, Math.max(0, (p - m.th) / 0.18));        // 0 = recuerdo nítido · 1 = olvidado
        const fy = Math.sin(t * 0.35 + m.ph) * 6 - f * 46, fx = Math.cos(t * 0.27 + m.ph) * 4;
        m.el.style.transform = `translate(${fx.toFixed(1)}px,${fy.toFixed(1)}px)`;
        m.el.style.opacity = ((0.82 + Math.sin(t * 0.6 + m.ph) * 0.12) * (1 - f)).toFixed(3);
        m.el.style.filter = f > 0.01 ? `blur(${(f * 9).toFixed(1)}px)` : 'none';
        m.el.style.letterSpacing = (f * 0.35).toFixed(3) + 'em';
      });
      if (glow) glow.style.opacity = (0.35 + p * 0.65 + Math.sin(t * 0.5) * 0.08).toFixed(3);   // una luz que respira
      if (whisper) whisper.style.opacity = Math.min(1, Math.max(0, (p - 0.86) / 0.1)).toFixed(2);
    };
    drift();
    if (reduce) { mems.forEach(m => { m.el.style.transform = 'none'; }); if (whisper) whisper.style.opacity = 1; }
    else loop.push(drift);

    /* grano de película: una baldosa de ruido generada una vez; el CSS la hace temblar */
    const grain = document.getElementById('sq-grain');
    if (grain) {
      const c = document.createElement('canvas'); c.width = c.height = 160;
      const g = c.getContext('2d'), im = g.createImageData(160, 160);
      for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
      g.putImageData(im, 0, 0);
      grain.style.backgroundImage = `url(${c.toDataURL()})`;
    }
  }

  /* 03A · los 72.000 minutos se cuentan y los días se encienden al ritmo del scroll */
  const scrub = document.getElementById('wr-scrub'), count = document.getElementById('wr-count'), wr = document.getElementById('wrapped');
  if (scrub && count && wr) {
    const total = +wr.dataset.minutes, nf = new Intl.NumberFormat('ca-ES', { useGrouping: 'always' });
    const draw = () => {
      const r = scrub.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const p = reduce ? 1 : Math.min(1, prog(scrub) * 1.15);
      count.textContent = nf.format(Math.round(total * p / 100) * 100);
      const rows = wr.querySelectorAll('.wr-row');
      rows.forEach((row, ri) => {
        const cells = row.querySelectorAll('.wr-cells i');
        const share = ri === rows.length - 1 ? p : Math.min(1, p * 6);  // 2021 se llena enseguida; 2026, con todo el scroll
        cells.forEach((c, i) => c.classList.toggle('on', i < share * cells.length));
      });
    };
    draw(); if (!reduce) loop.push(draw);
  }
  if (!reduce) requestAnimationFrame(tick);
})();
