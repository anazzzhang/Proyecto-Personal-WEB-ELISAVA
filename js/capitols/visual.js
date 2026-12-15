/* Capa visual — Remor d’estels
   · Archivo horizontal (02): artistas, noche y los artistas a los que vuelvo, con portadas que entran escalonadas con el scroll.
   · Pregunta (01): se ilumina palabra a palabra; anillo de canciones olvidadas.
   · Ritme (03): los minutos del año se cuentan con el scroll.
   Portadas: Spotify oEmbed desde el navegador de quien visita (covers.js). */
(() => {
  const D = window.ECHOES_DATA, C = window.EchoesCovers;
  if (!D) return;
  const sp = D.spotify;  // v4: solo Spotify
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- reserva de portadas: un elemento por álbum distinto */
  const pool = new Map();
  const add = a => { if (a && a.uri && a.album && !pool.has(a.album)) pool.set(a.album, a); };
  (sp.wheel || []).forEach(add); (sp.albums || []).forEach(add); (sp.artistCovers || []).forEach(add);
  const covers = [...pool.values()];

  /* reparto sin repetir: cada portada se usa una sola vez en la página; primero un álbum por artista;
     el orden cambia en cada visita para que no siempre salgan los mismos */
  const used = new Set();
  const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  // una portada propia para cada artista del archivo horizontal
  const artistPick = {};
  sp.allTime.slice(0, 10).forEach(t => {
    const mine = shuffle(covers.filter(c => c.artist === t.name || (c.artist && c.artist.includes(t.name))));
    const pick = mine.find(c => !used.has(c.album)) || mine[0];
    if (pick) { used.add(pick.album); artistPick[t.name] = pick; }
  });
  const paint = (box, a) => C ? C.paint(box, a) : (box.textContent = a.album);

  /* tareas por fotograma compartidas */
  const tasks = [];

  const frame = t => { tasks.forEach(f => f(t)); requestAnimationFrame(frame); };
  if (!reduce) requestAnimationFrame(frame);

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
    // Tornar (v6.13): els artistes que van tornar al meu top 5 en més d'un any. Un punt per any:
    // ple si aquell any hi eren. Així es veu que no torno a un sol lloc, sinó a uns quants.
    const back = {};
    ys.forEach((y, yi) => y.topArtists.forEach(a => { (back[a.name] = back[a.name] || new Set()).add(yi); }));
    const ret = Object.entries(back).filter(([, s]) => s.size > 1)
      .sort((a, b) => b[1].size - a[1].size || Math.min(...a[1]) - Math.min(...b[1]));
    const bn = document.getElementById('hs-back-num'), B = document.getElementById('hs-backs');
    if (ret.length && B) {
      bn.innerHTML = `<b>${ret.length}</b> artistes que van tornar al meu top 5`;
      ret.forEach(([name, s], i) => {
        const it = document.createElement('span'); it.className = 'hs-it hs-row hs-ret'; it.style.setProperty('--k', i);
        it.innerHTML = `<b>${esc(name)}</b><span class="hs-yrs">${ys.map((y, yi) => `<i class="${s.has(yi) ? 'on' : ''}" title="${y.year}"></i>`).join('')}</span><em>${s.size}</em>`;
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

})();

/* =============================================================== 4. scroll que manda (v2.1) */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = window.ECHOES_DATA, C = window.EchoesCovers;
  const prog = el => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); };
  const loop = [];
  const tick = () => { loop.forEach(f => f()); requestAnimationFrame(tick); };

  /* 01 · la pregunta se ilumina palabra a palabra; las portadas se alejan y se desenfocan (se olvidan) */
  const stage = document.getElementById('sq-stage'), text = document.getElementById('sq-text');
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
    const draw = () => {
      const r = stage.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const p = prog(stage);
      const lit = p * 1.25 * words.length;
      words.forEach((w, i) => w.style.opacity = Math.min(1, Math.max(0.1, lit - i)).toFixed(2));
    };
    draw(); if (reduce) words.forEach(w => w.style.opacity = 1); else loop.push(draw);

    /* anillo de canciones olvidadas: gira con el scroll y sus letras se van borrando hasta quedar en puntos */
    const ring = document.getElementById('sq-ring'), glow = document.getElementById('sq-glow');
    const gone = (D && D.spotify.forgotten) || [];
    if (ring && gone.length) {
      const fecha = iso => iso.split('-').reverse().join('.');
      const outer = (gone.map(g => g.name.toUpperCase()).join('   ·   ') + '   ·   ').split('');
      const inner = (gone.map(g => `${g.artist.toUpperCase()}  ${g.last.slice(0, 4)}`).join('    ·    ') + '    ·    ').split('');
      const rnd = n => Array.from({ length: n }, (_, i) => { const x = Math.sin(i * 12.9898 + n) * 43758.5453; return x - Math.floor(x); });
      const thO = rnd(outer.length), thI = rnd(inner.length);
      const ctx = ring.getContext('2d');
      const INK = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#ebe6da';
      let t0 = performance.now();
      const paintRing = () => {
        const r0 = stage.getBoundingClientRect(); if (r0.bottom < 0 || r0.top > innerHeight) return;
        const p = prog(stage), dpr = Math.min(2, devicePixelRatio || 1);
        const S = Math.round(ring.clientWidth * dpr);
        if (ring.width !== S) { ring.width = ring.height = S; }
        ctx.clearRect(0, 0, S, S);
        const c = S / 2, t = (performance.now() - t0) / 1000;
        const beam = (t * 0.35 + p * 2) % (Math.PI * 2);           // destello que recorre el anillo
        const ringOf = (chars, th, R, size, rot, alpha) => {
          ctx.font = `${size * dpr}px "DM Mono", ui-monospace, monospace`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          const step = (Math.PI * 2) / chars.length;
          chars.forEach((ch, i) => {
            const a = i * step + rot;
            const forgot = p * 1.15 > th[i] * 0.95 + 0.05;           // con el scroll, cada letra se olvida
            const shown = forgot ? (ch === ' ' ? ' ' : '·') : ch;
            if (shown === ' ') return;
            let d = Math.abs(((a - beam) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
            const lit = Math.max(0, 1 - d / 0.5);
            ctx.globalAlpha = (forgot ? 0.22 : alpha) + lit * 0.6;
            ctx.fillStyle = INK;
            ctx.save(); ctx.translate(c + Math.cos(a) * R, c + Math.sin(a) * R); ctx.rotate(a + Math.PI / 2);
            ctx.fillText(shown, 0, 0); ctx.restore();
          });
        };
        ringOf(outer, thO, S * 0.47, Math.max(10, ring.clientWidth / 64), -Math.PI / 2 + p * 1.4 + t * 0.03, 0.75);
        ringOf(inner, thI, S * 0.40, Math.max(8, ring.clientWidth / 84), -Math.PI / 2 - p * 1.0 - t * 0.02, 0.38);
        ctx.globalAlpha = 1;
        if (glow) glow.style.opacity = (0.35 + p * 0.65 + Math.sin(t * 0.5) * 0.08).toFixed(3);   // luz cálida que respira
      };
      paintRing();
      if (!reduce) loop.push(paintRing);
      addEventListener('resize', paintRing);
    }
  }

  /* 03A · los 72.898 minutos se cuentan y los días se encienden al ritmo del scroll */
  const scrub = document.getElementById('wr-scrub'), count = document.getElementById('wr-count'), wr = document.getElementById('wrapped');
  if (scrub && count && wr) {
    const total = +wr.dataset.minutes, nf = new Intl.NumberFormat('ca-ES', { useGrouping: 'always' });
    const draw = () => {
      const r = scrub.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const p = reduce ? 1 : Math.min(1, prog(scrub) * 1.15);
      count.textContent = nf.format(p >= 1 ? total : Math.round(total * p / 100) * 100);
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
