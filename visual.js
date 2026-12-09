/* Capa visual — ECHOES OF WHO I WAS (v2.0)
   1. Anillo de portadas en la portada: gira con el scroll (y muy despacio solo).
   2. Archivo tipográfico (02): filas de nombres reales con portadas que se deslizan con el scroll.
   3. Desfile de discos (04A): un disco por año que pasa y gira mientras bajas; al pulsarlo va al tocadiscos.
   Portadas: Spotify oEmbed desde el navegador (covers.js). Pinterest e Instagram no exportan imágenes,
   así que aparecen como tipografía con su símbolo (▦, ∞). */
(() => {
  const D = window.ECHOES_DATA, C = window.EchoesCovers;
  if (!D) return;
  const sp = D.spotify, pt = D.pinterest, ig = D.instagram;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- reserva de portadas: un elemento por álbum distinto */
  const pool = new Map();
  const add = a => { if (a && a.uri && a.album && !pool.has(a.album)) pool.set(a.album, a); };
  (sp.wheel || []).forEach(add); (sp.albums || []).forEach(add);
  Object.values(sp.calendar || {}).forEach(m => Object.values(m).forEach(add));
  const covers = [...pool.values()];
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
    const N = Math.min(18, covers.length);
    const tiles = covers.slice(0, N).map(a => {
      const t = document.createElement('span');
      t.className = 'cr-tile';
      paint(t, a);
      ring.appendChild(t);
      return t;
    });
    const draw = time => {
      const W = ring.clientWidth || 600;
      const R = W * 0.6, P = W * 2.2, tilt = -0.62;
      const base = (time || 0) * 0.00005 + scrollY() * 0.0022;
      tiles.forEach((t, i) => {
        const th = base + i * (Math.PI * 2 / N);
        const x = R * Math.cos(th), y = R * Math.sin(th) * 0.92;
        const xr = x * Math.cos(tilt), z = x * Math.sin(tilt);
        const s = P / (P - z);
        t.style.transform = `translate(-50%,-50%) translate(${(xr * s).toFixed(1)}px,${(y * s).toFixed(1)}px) scale(${s.toFixed(3)}) rotateY(${(tilt * 57).toFixed(0)}deg)`;
        t.style.zIndex = z > 0 ? 3 : 1;
        t.style.opacity = (0.55 + 0.45 * ((z / R) + 1) / 2).toFixed(2);
      });
    };
    draw(0);
    if (!reduce) tasks.push(draw);
  }

  /* =============================================================== 2. archivo tipográfico */
  const ta = document.getElementById('type-archive');
  if (ta) {
    const byArtist = name => covers.find(a => a.artist === name) || covers.find(a => a.artist && a.artist.includes(name));
    const silence = /jeonjungkook|^jk$|정국|방탄|bangtan|taehyung|jimin|army/i;
    const rows = [
      { sym: '◉', plat: 'SPOTIFY', items: sp.allTime.slice(0, 10).map(a => ({ w: a.name, cover: byArtist(a.name) })) },
      { sym: '▦', plat: 'PINTEREST', items: pt.boards.filter(b => !b.numbered).sort((a, b) => b.pins - a.pins).slice(0, 14).map(b => ({ w: b.name, note: `${b.pins} pines` })) },
      { sym: '∞', plat: 'INSTAGRAM', items: ig.topHashtags.filter(t => !silence.test(t)).slice(0, 14).map(t => ({ w: '#' + t })) },
      { sym: '◉', plat: 'SPOTIFY · DAYLISTS', items: (sp.daylistTags || []).slice(0, 12).map(t => ({ w: t.tag, note: `${t.n} veces` })) },
    ];
    const peek = document.createElement('div');
    peek.className = 'ta-peek'; peek.setAttribute('aria-hidden', 'true');
    document.body.appendChild(peek);
    const lines = rows.map((r, ri) => {
      const row = document.createElement('div');
      row.className = 'ta-row'; row.dataset.dir = ri % 2 ? '1' : '-1';
      const one = r.items.map(it => `<span class="ta-item" tabindex="-1"${it.cover ? ` data-album="${esc(it.cover.album)}"` : ''}${it.note ? ` data-note="${esc(it.note)}"` : ''}><span class="ta-w">${esc(it.w)}</span><span class="ta-thumb${it.cover ? ' has-cover' : ''}" data-sym="${r.sym}"></span>,</span>`).join(' ');
      row.innerHTML = `<span class="ta-plat">${r.sym} ${r.plat}</span><span class="ta-line">${one} ${one} ${one}</span>`;
      ta.appendChild(row);
      row.querySelectorAll('.ta-thumb.has-cover').forEach(th => { const a = pool.get(th.parentElement.dataset.album); if (a) paint(th, a); });
      return row.querySelector('.ta-line');
    });
    ta.addEventListener('pointermove', e => {
      const it = e.target.closest('.ta-item');
      if (!it) { peek.classList.remove('on'); return; }
      const a = it.dataset.album && pool.get(it.dataset.album);
      const th = it.querySelector('.ta-thumb');
      peek.innerHTML = a && th.querySelector('img') ? `<img src="${th.querySelector('img').src}" alt=""><span>${esc(a.album)} · ${esc(a.artist)}</span>`
        : `<b>${esc(th.dataset.sym)}</b><span>${esc(it.dataset.note || it.textContent.replace(/,$/, ''))}</span>`;
      peek.style.transform = `translate(${e.clientX + 18}px,${e.clientY + 18}px)`;
      peek.classList.add('on');
    });
    ta.addEventListener('pointerleave', () => peek.classList.remove('on'));
    let vel = 0, lastY = scrollY();
    const move = () => {
      const r = ta.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const y = scrollY(); vel += ((y - lastY) - vel) * 0.15; lastY = y;
      const p = (innerHeight - r.top) / (innerHeight + r.height);
      lines.forEach((l, i) => {
        const dir = i % 2 ? 1 : -1, third = l.scrollWidth / 3;
        const x = -third * 0.5 + dir * p * third * 0.9;
        l.style.transform = `translate3d(${x.toFixed(1)}px,0,0) skewX(${Math.max(-8, Math.min(8, -vel * 0.25)).toFixed(2)}deg)`;
      });
    };
    move();
    if (!reduce) tasks.push(move);
  }

  /* =============================================================== 3. desfile de discos */
  const parade = document.getElementById('parade'), track = document.getElementById('pd-track'), yearEl = document.getElementById('pd-year');
  if (parade && track) {
    const seen = new Set();
    const recs = (window.EchoesDeck && window.EchoesDeck.records) || sp.albums.filter(a => !seen.has(a.year) && seen.add(a.year));
    const discs = recs.map((r, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pd-item';
      b.setAttribute('aria-label', `${r.year}: «${r.album}», de ${r.artist}. Ponerlo en el tocadiscos.`);
      b.innerHTML = `<span class="pd-disc"><span class="pd-art"></span><span class="pd-shine"></span><span class="pd-hole"></span></span>
        <span class="pd-cap"><b>${r.year}</b><i>${esc(r.album)}</i><span>${esc(r.artist)}</span></span>`;
      paint(b.querySelector('.pd-art'), r);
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
      const span = track.scrollWidth - innerWidth * 0.5;
      track.style.transform = `translate3d(${(innerWidth * 0.25 - p * span).toFixed(1)}px,0,0)`;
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
