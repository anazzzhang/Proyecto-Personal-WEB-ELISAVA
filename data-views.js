/* Vistas de datos reales — ECHOES OF WHO I WAS
   Lee window.ECHOES_DATA (data/echoes-data.js), generado por herramientas/procesar_datos.py.
   Gráficos en SVG sin dependencias. Monocromo: la identidad se marca con tono + etiqueta + leyenda,
   nunca solo con el color. Todos los gráficos tienen tooltip y funcionan con teclado o toque. */
(() => {
  const D = window.ECHOES_DATA;
  if (!D) return;

  /* ------------------------------------------------------------ utilidades */
  const $ = s => document.querySelector(s);
  const nf = new Intl.NumberFormat('ca-ES', { useGrouping: 'always' });
  const nf1 = new Intl.NumberFormat('ca-ES', { maximumFractionDigits: 1, useGrouping: 'always' });
  const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const monthLabel = ym => { const [y, m] = ym.split('-'); return `${MONTHS[+m - 1]} ${y}`; };
  const fmtDate = iso => iso.split('-').reverse().join('.');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const bind = (key, html) => document.querySelectorAll(`[data-bind="${key}"]`).forEach(n => { n.innerHTML = html; });
  const SVG = 'http://www.w3.org/2000/svg';
  const sv = (tag, attrs = {}, parent) => { const n = document.createElementNS(SVG, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; };
  /* 2026-11-30: la autora pide no silenciar tanto: los nombres de artistas se muestran con normalidad. */
  const an = name => esc(name);
  const at = name => name;
  const monthRange = (from, to) => { const out = []; let [y, m] = from.split('-').map(Number); const [ty, tm] = to.split('-').map(Number); while (y < ty || (y === ty && m <= tm)) { out.push(`${y}-${String(m).padStart(2, '0')}`); m++; if (m > 12) { m = 1; y++; } } return out; };

  /* Tooltip único */
  const tip = $('#tip');
  const showTip = (html, x, y) => {
    tip.innerHTML = html; tip.classList.add('on'); tip.setAttribute('aria-hidden', 'false');
    const r = tip.getBoundingClientRect();
    let left = x + 16, top = y + 16;
    if (left + r.width > innerWidth - 8) left = x - r.width - 16;
    if (top + r.height > innerHeight - 8) top = y - r.height - 16;
    tip.style.transform = `translate(${Math.max(8, left)}px,${Math.max(8, top)}px)`;
  };
  const hideTip = () => { tip.classList.remove('on'); tip.setAttribute('aria-hidden', 'true'); };
  const tipAt = (node, html) => { const r = node.getBoundingClientRect(); showTip(html, r.left + r.width / 2, r.top); };
  const hoverTip = (node, html) => {
    node.addEventListener('pointerenter', e => showTip(html, e.clientX, e.clientY));
    node.addEventListener('pointermove', e => showTip(html, e.clientX, e.clientY));
    node.addEventListener('pointerleave', hideTip);
    node.addEventListener('focus', () => tipAt(node, html));
    node.addEventListener('blur', hideTip);
  };

  /* Redibujado al cambiar de ancho */
  const renderers = [];
  const register = (node, fn) => { if (!node) return; renderers.push(() => fn(node)); fn(node); };
  let rT, lastW = innerWidth;
  addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { if (innerWidth !== lastW) { lastW = innerWidth; renderers.forEach(f => f()); } }, 150); });

  /* Contadores */
  const wrEl = document.getElementById('wrapped');
  const counts = { 'sp-hours': D.spotify.totalHours, 'wr-min': wrEl ? +wrEl.dataset.minutes : 0 };
  const countEls = document.querySelectorAll('[data-count]');
  countEls.forEach(n => { n.textContent = nf.format(counts[n.dataset.count]); });
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, o) => entries.forEach(e => {
      if (!e.isIntersecting) return; o.unobserve(e.target);
      const n = e.target, target = counts[n.dataset.count], t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 2400); n.textContent = nf.format(Math.round(target * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: .6 });
    countEls.forEach(n => io.observe(n));
  }

  /* ================================================================ SPOTIFY */
  const sp = D.spotify;
  const firstYear = sp.years[0], lastYear = sp.years[sp.years.length - 1];
  bind('sp-range', `${sp.range[0].slice(0, 4)}—${sp.range[1].slice(0, 4)}`);
  bind('sp-first', `«${esc(sp.firstTrack.name)}», el ${fmtDate(sp.firstTrack.date)}`);
  bind('sp-plays', nf.format(sp.totalPlays));

  /* --- Spotify Wrapped del año (dato de la autora) frente a la exportación --- */
  if (wrEl) {
    const min = +wrEl.dataset.minutes, wy = +wrEl.dataset.year, hrs = min / 60, days = hrs / 24;
    const y0 = sp.years[0], yW = sp.years.find(y => y.year === wy);
    const d0 = y0.hours / 24;
    const rows = [[y0.year, d0], [wy, days]];
    $('#wr-days').style.setProperty('--cols', Math.ceil(Math.max(...rows.map(r => r[1]))));
    $('#wr-days').innerHTML = rows.map(([y, n], r) => `<div class="wr-row"><span class="wr-y">${y}</span><span class="wr-cells">${Array.from({ length: Math.ceil(n) }, (_, i) => `<i style="--i:${i + r * 4};--fill:${Math.min(1, n - i).toFixed(2)}"></i>`).join('')}</span><span class="wr-d">${nf.format(Math.round(n))} dies</span></div>`).join('');
    $('#wr-copy').textContent = `${nf.format(Math.round(days))} dies sencers de música.`;
    if (yW) $('#wr-note').textContent = `Spotify Wrapped ${wy}. La meva exportació (fins al ${fmtDate(sp.range[1])}) suma ${nf.format(Math.round(yW.hours))} h d’aquell any.`;
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { wrEl.classList.add('lit'); o.disconnect(); } }), { threshold: .4 }).observe(wrEl);
  }
  bind('sp-partial', `${firstYear.year} empieza el ${fmtDate(sp.range[0])} y ${lastYear.year} termina el ${fmtDate(sp.range[1])}, fecha de la exportación: son años incompletos.`);

  /* --- FIG 03B · Río de artistas (áreas apiladas, horas/mes) --- */
  const riverSeries = sp.river.filter(s => s.name !== 'Otros');
  // Tono fijo por entidad (nunca por rango); alterna claro/oscuro para separar vecinos.
  const TONES = [.92, .34, .74, .2, .58, .44, .84, .27];
  let riverFocus = null, riverPaths = [], riverMode = 'hours';
  const otherSeries = sp.river.find(s => s.name === 'Otros');
  const monthTotal = sp.months.map((_, j) => sp.river.reduce((a, s) => a + s.hours[j], 0));
  const rv = (s, j) => riverMode === 'share' ? (monthTotal[j] ? s.hours[j] / monthTotal[j] * 100 : 0) : s.hours[j];
  const rfmt = v => riverMode === 'share' ? nf1.format(v) + ' %' : nf1.format(v) + ' h';
  const legend = $('#river-legend');
  function applyRiverFocus(hover) {
    const f = hover != null ? hover : riverFocus;
    riverPaths.forEach((p, i) => { p.classList.toggle('dim', f != null && i !== f); p.classList.toggle('hi', f === i); });
  }
  if (legend) riverSeries.forEach((s, i) => {
    const b = el('button', 'legend-item', `<i style="--o:${TONES[i]}"></i>${an(s.name)}`);
    b.type = 'button'; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => { riverFocus = riverFocus === i ? null : i; legend.querySelectorAll('button').forEach((x, j) => x.setAttribute('aria-pressed', String(j === riverFocus))); applyRiverFocus(); });
    b.addEventListener('mouseenter', () => applyRiverFocus(i));
    b.addEventListener('mouseleave', () => applyRiverFocus());
    legend.appendChild(b);
  });
  const riverNode = $('#river-chart');
  document.querySelectorAll('.seg [data-mode]').forEach(b => b.addEventListener('click', () => {
    riverMode = b.dataset.mode;
    document.querySelectorAll('.seg [data-mode]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    drawRiver(riverNode);
  }));
  function drawRiver(node) {
    node.innerHTML = '';
    const W = node.clientWidth, H = W < 600 ? 300 : 420, m = { t: 12, r: 8, b: 30, l: 44 };
    const svg = sv('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}` }, node);
    const months = sp.months, n = months.length;
    const stack = months.map((_, j) => { let acc = 0; return riverSeries.map(s => { const y0 = acc; acc += rv(s, j); return [y0, acc]; }); });
    const maxY = riverMode === 'share' ? 100 : Math.max(...stack.map(c => c[c.length - 1][1]));
    const x = j => m.l + (j / (n - 1)) * (W - m.l - m.r);
    const y = v => H - m.b - (v / maxY) * (H - m.t - m.b);
    const g = sv('g', { class: 'axis' }, svg);
    const step = riverMode === 'share' ? 25 : 20;
    for (let v = 0; v <= maxY; v += step) { sv('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), class: 'grid' }, g); sv('text', { x: m.l - 8, y: y(v) + 3, 'text-anchor': 'end' }, g).textContent = v + (riverMode === 'share' ? ' %' : ' h'); }
    months.forEach((ym, j) => { if (ym.endsWith('-01')) { sv('line', { x1: x(j), x2: x(j), y1: m.t, y2: H - m.b, class: 'grid grid-v' }, g); sv('text', { x: x(j) + 4, y: H - m.b + 18 }, g).textContent = ym.slice(0, 4); } });
    riverPaths = riverSeries.map((s, i) => {
      let d = `M${x(0)},${y(stack[0][i][1])}`;
      for (let j = 1; j < n; j++) d += `L${x(j)},${y(stack[j][i][1])}`;
      for (let j = n - 1; j >= 0; j--) d += `L${x(j)},${y(stack[j][i][0])}`;
      return sv('path', { d: d + 'Z', class: 'band', style: `--o:${TONES[i]}` }, svg);
    });
    // Etiquetas directas en el pico de las 4 franjas mayores.
    if (W >= 600) riverSeries.forEach((s, i) => {
      let jm = 0; stack.forEach((c, j) => { if (c[i][1] - c[i][0] > stack[jm][i][1] - stack[jm][i][0]) jm = j; });
      if (y(stack[jm][i][0]) - y(stack[jm][i][1]) < 16) return;
      const yy = (y(stack[jm][i][0]) + y(stack[jm][i][1])) / 2;
      const t = sv('text', { x: Math.min(W - 70, Math.max(m.l + 40, x(jm))), y: yy + 4, class: 'band-label', 'text-anchor': 'middle' }, svg); t.textContent = s.name;
    });
    const cross = sv('line', { class: 'cross', y1: m.t, y2: H - m.b }, svg);
    applyRiverFocus();
    const hit = sv('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: 'transparent' }, svg);
    hit.addEventListener('pointermove', ev => {
      const r = svg.getBoundingClientRect(), px = ev.clientX - r.left, py = ev.clientY - r.top;
      const j = Math.max(0, Math.min(n - 1, Math.round((px - m.l) / (W - m.l - m.r) * (n - 1))));
      const v = (H - m.b - py) / (H - m.t - m.b) * maxY;
      const i = stack[j].findIndex(([a, b]) => v >= a && v <= b);
      cross.setAttribute('x1', x(j)); cross.setAttribute('x2', x(j)); cross.classList.add('on');
      if (riverFocus == null) applyRiverFocus(i >= 0 ? i : undefined);
      const rows = riverSeries.map((s, k) => ({ k, name: s.name, h: rv(s, j) })).filter(o => o.h >= .1).sort((a, b) => b.h - a.h);
      showTip(`<b>${monthLabel(months[j])}</b>${rows.map(o => `<span class="${o.k === i ? 'tip-hi' : ''}">${esc(at(o.name))}<em>${rfmt(o.h)}</em></span>`).join('') || '<span>—</span>'}<span class="tip-muted">resto de artistas<em>${rfmt(rv(otherSeries, j))}</em></span><span class="tip-muted">total del mes<em>${nf1.format(monthTotal[j])} h</em></span>`, ev.clientX, ev.clientY);
    });
    hit.addEventListener('pointerleave', () => { hideTip(); cross.classList.remove('on'); applyRiverFocus(); });
  }
  register(riverNode, drawRiver);

  /* --- FIG 03C · Tira de años + detalle --- */
  const strip = $('#year-strip'), detail = $('#year-detail');
  const maxH = Math.max(...sp.years.map(y => y.hours));
  const showYear = (y, btn) => {
    strip.querySelectorAll('button').forEach(b => { const on = b === btn; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    const isNow = y.year === lastYear.year;
    detail.innerHTML = `
      <div class="yd-main"><span class="yd-year">${y.year}</span><p class="yd-track">«${esc(y.topTrack.name)}»<span>${an(y.topTrack.artist)} · canción más escuchada</span></p></div>
      <ol class="yd-artists">${y.topArtists.map((a, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><b>${an(a.name)}</b><i style="--w:${(a.hours / y.topArtists[0].hours * 100).toFixed(1)}"></i><em>${nf.format(Math.round(a.hours))} h</em><small class="${isNow || a.nowHours >= 5 ? 'stay' : 'gone'}">${isNow ? 'AHORA' : a.nowHours >= 5 ? `SIGUE · ${nf.format(Math.round(a.nowHours))} H EN ${lastYear.year}` : 'EN SILENCIO'}</small></li>`).join('')}</ol>
      <dl class="yd-facts"><div><dt>HORAS</dt><dd>${nf.format(y.hours)}</dd></div><div><dt>ARTISTAS DISTINTOS</dt><dd>${nf.format(y.artists)}</dd></div><div><dt>CANCIONES SALTADAS</dt><dd>${y.skipShare ? Math.round(y.skipShare * 100) + '%' : '—'}</dd></div></dl>`;
  };
  if (strip) sp.years.forEach((y, i) => {
    const b = el('button', 'year-col');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'year-detail');
    b.style.setProperty('--h', (y.hours / maxH * 100).toFixed(1) + '%');
    b.innerHTML = `<span class="yc-bar"><span class="yc-hours">${nf.format(y.hours)} h</span></span><span class="yc-artist">${an(y.topArtists[0].name)}</span><span class="yc-year">${y.year}</span>`;
    b.addEventListener('click', () => showYear(y, b));
    b.addEventListener('keydown', e => {
      const btns = [...strip.querySelectorAll('button')], cur = btns.indexOf(b);
      const k = cur + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0);
      if (k !== cur && btns[k]) { e.preventDefault(); btns[k].focus(); btns[k].click(); }
    });
    strip.appendChild(b);
    if (i === 0) showYear(y, b);
  });

  /* --- FIG 03E · Mapa de calor hora × año --- */
  register($('#heat-chart'), node => {
    node.innerHTML = '';
    const W = node.clientWidth, rows = sp.hourMatrix, m = { t: 28, r: 4, b: 30, l: 48 };
    const cw = (W - m.l - m.r) / 24, ch = Math.max(26, Math.min(64, cw * 1.1)), H = m.t + rows.length * ch + m.b;
    const svg = sv('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}` }, node);
    const maxS = Math.max(...rows.flatMap(r => r.share));
    sv('rect', { x: m.l - 3, y: m.t - 4, width: cw * 5 + 6, height: rows.length * ch + 8, class: 'heat-night' }, svg);
    sv('text', { x: m.l, y: m.t - 10, class: 'heat-note' }, svg).textContent = '00—05 H';
    rows.forEach((r, ri) => {
      sv('text', { x: m.l - 8, y: m.t + ri * ch + ch / 2 + 3, 'text-anchor': 'end', class: 'axis-t' }, svg).textContent = r.year;
      r.share.forEach((v, h) => {
        const c = sv('rect', { x: m.l + h * cw + 1, y: m.t + ri * ch + 1, width: Math.max(1, cw - 2), height: ch - 2, rx: 2, class: 'cell', style: `--o:${(0.04 + 0.96 * v / maxS).toFixed(3)}`, tabindex: 0 }, svg);
        hoverTip(c, `<b>${r.year} · ${String(h).padStart(2, '0')}:00</b><span>${nf1.format(v * 100)} % de las escuchas del año</span>`);
      });
    });
    [0, 6, 12, 18, 23].forEach(h => { sv('text', { x: m.l + h * cw + cw / 2, y: H - 8, 'text-anchor': 'middle', class: 'axis-t' }, svg).textContent = String(h).padStart(2, '0') + 'h'; });
  });
  bind('sp-night', `En ${firstYear.year}, ${Math.round(firstYear.nightShare * 100)} de cada 100 canciones sonaban de madrugada. En ${lastYear.year}, ya eran ${Math.round(lastYear.nightShare * 100)}.`);

  /* --- El número uno (calculado) --- */
  const ones = sp.years.map(y => y.topArtists[0].name);
  const distinct = new Set(ones).size;
  bind('sp-constant', String(distinct));
  bind('sp-constant-copy', `números uno distintos en ${sp.years.length} años. Casi cada año cambia la voz que más escucho; ninguna se queda mucho tiempo en lo más alto.`);

  /* --- Canciones olvidadas --- */
  const fl = $('#forgotten-list');
  sp.forgotten.slice(0, 10).forEach((t, i) => {
    const li = el('li', 'fg-item');
    li.tabIndex = 0;
    li.innerHTML = `<span class="fg-n">${String(i + 1).padStart(2, '0')}</span><span class="fg-name memory-blur">${esc(t.name)}<i>${an(t.artist)} · ${nf1.format(t.hours)} h</i></span><span class="fg-date">${fmtDate(t.last)}</span>`;
    const tog = () => li.classList.toggle('is-recalled');
    li.addEventListener('click', tog);
    li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
    fl.appendChild(li);
  });

  /* --- Daylists con filtro por palabra --- */
  const dl = sp.daylists || [];
  const dlTitle = $('#daylist-title'), dlBtn = $('#daylist-btn'), dlTags = $('#daylist-tags');
  if (dl.length && dlTitle) {
    let pool = dl, idx = Math.floor(Math.random() * dl.length), active = null;
    const setCount = () => bind('sp-daylists', active ? `${pool.length} DAYLISTS CON «${esc(active.toUpperCase())}» · PULSA DE NUEVO PARA VER TODAS` : `${dl.length} NOMBRES DISTINTOS · ${fmtDate(sp.daylistRange[0])} — ${fmtDate(sp.daylistRange[1])}`);
    const show = () => {
      const t = pool[idx % pool.length];
      dlTitle.classList.remove('is-in'); void dlTitle.offsetWidth;
      dlTitle.innerHTML = active ? esc(t).replace(new RegExp(`(${active.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'i'), '<u>$1</u>') : esc(t);
      dlTitle.classList.add('is-in');
    };
    const maxT = Math.max(...sp.daylistTags.map(t => t.n));
    sp.daylistTags.forEach(t => {
      const matches = dl.filter(x => x.toLowerCase().includes(t.tag.toLowerCase()));
      if (!matches.length) return;
      const b = el('button', 'dl-tag', `${esc(t.tag)}<sup>${t.n}</sup>`);
      b.type = 'button'; b.style.setProperty('--s', (0.8 + 0.8 * Math.sqrt(t.n / maxT)).toFixed(2)); b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        if (active === t.tag) { active = null; pool = dl; } else { active = t.tag; pool = matches; }
        dlTags.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b && active === t.tag)));
        idx = 0; setCount(); show();
      });
      dlTags.appendChild(b);
    });
    setCount(); show();
    dlBtn.addEventListener('click', () => { idx = pool.length > 1 ? (idx + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length : 0; show(); });
  } else $('.daylist')?.remove();

  /* v4: Pinterest, Instagram, Reconstrucción y Ecos retirados: la web usa solo Spotify. */
})();
