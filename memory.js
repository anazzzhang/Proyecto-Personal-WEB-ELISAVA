/* Calendario de discos y Ruleta de la memoria — ECHOES OF WHO I WAS
   Datos: data/echoes-data.js → spotify.calendar y spotify.wheel (herramientas/procesar_datos.py).
   Portadas: se piden a Spotify (oEmbed) desde el navegador de quien visita; no se guardan en el repositorio.
   Si Spotify no responde, cada disco se dibuja como una etiqueta monocroma con sus iniciales.
   Luz: las portadas están en penumbra y en blanco y negro; la luz (cursor o foco de la ruleta) les devuelve el color. */
(() => {
  const D = window.ECHOES_DATA;
  if (!D || !D.spotify.calendar) return;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nf = new Intl.NumberFormat('es-ES', { useGrouping: 'always' });
  const nf1 = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1, useGrouping: 'always' });
  const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const WDAYS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábados', 'domingos'];
  const WD_SHORT = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'];
  const fmtDate = iso => iso.split('-').reverse().join('.');
  const monthName = ym => `${MONTHS[+ym.slice(5, 7) - 1]} ${ym.slice(0, 4)}`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover: hover)').matches;
  const initials = s => s.replace(/[^\p{L}\p{N} ]/gu, ' ').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const trackUrl = uri => uri ? `https://open.spotify.com/track/${uri.split(':').pop()}` : null;

  /* ------------------------------------------------------------ portadas (oEmbed de Spotify) */
  const CACHE_KEY = 'echoes-covers-v1';
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); } catch (e) {}
  const saveCache = () => { try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (e) {} };
  const pending = new Map(); const queue = []; let active = 0; let coversDown = false;
  function cover(uri) {
    if (!uri) return Promise.resolve(null);
    if (cache[uri] !== undefined) return Promise.resolve(cache[uri]);
    if (coversDown) return Promise.resolve(null);
    if (pending.has(uri)) return pending.get(uri);
    const p = new Promise(res => queue.push({ uri, res }));
    pending.set(uri, p); pump(); return p;
  }
  function pump() {
    while (active < 4 && queue.length) {
      const { uri, res } = queue.shift(); active++;
      fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(trackUrl(uri))}`)
        .then(r => r.ok ? r.json() : Promise.reject(r.status))
        .then(j => { cache[uri] = j.thumbnail_url || null; saveCache(); res(cache[uri]); })
        .catch(() => { coversDown = true; res(null); })
        .finally(() => { active--; pump(); });
    }
  }
  // Pinta una portada (o la etiqueta de respaldo) dentro de un contenedor.
  function paintCover(box, item) {
    box.innerHTML = `<span class="cv-fallback"><b>${esc(initials(item.album))}</b><i>${esc(item.album)}</i></span>`;
    cover(item.uri).then(url => {
      if (!url) return;
      const img = new Image();
      img.alt = ''; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
      img.onload = () => { box.innerHTML = ''; box.appendChild(img); box.classList.add('has-img'); };
      img.src = url;
    });
  }

  /* ------------------------------------------------------------ luz que sigue al cursor */
  function lightField(container, items, radius) {
    let x = -9999, y = -9999, raf = 0;
    const update = () => {
      raf = 0;
      const r = container.getBoundingClientRect();
      container.style.setProperty('--lx', (x - r.left) + 'px');
      container.style.setProperty('--ly', (y - r.top) + 'px');
      items().forEach(el => {
        const b = el.getBoundingClientRect();
        const d = Math.hypot(b.left + b.width / 2 - x, b.top + b.height / 2 - y);
        el.style.setProperty('--lit', Math.max(0, 1 - d / radius()).toFixed(3));
      });
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(update); };
    container.addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; container.classList.add('lit-on'); req(); });
    container.addEventListener('pointerleave', () => { x = y = -9999; container.classList.remove('lit-on'); req(); });
    addEventListener('scroll', req, { passive: true });
    return { at(el) { const b = el.getBoundingClientRect(); x = b.left + b.width / 2; y = b.top + b.height / 2; container.classList.add('lit-on'); req(); } };
  }

  /* ================================================================ CALENDARIO */
  const cal = D.spotify.calendar;
  const months = Object.keys(cal).sort();
  let mi = months.length - 1;                  // mes más reciente con datos
  const grid = $('#cal-grid'), detail = $('#cal-detail'), calBox = $('#cal');
  const light = lightField(calBox, () => grid.querySelectorAll('.cal-day'), () => Math.max(160, calBox.clientWidth * 0.28));

  function renderMonth() {
    const ym = months[mi], days = cal[ym];
    const [Y, M] = ym.split('-').map(Number);
    const first = new Date(Y, M - 1, 1), nDays = new Date(Y, M, 0).getDate();
    const offset = (first.getDay() + 6) % 7;   // lunes = 0
    $('#cal-year').textContent = Y;
    $('#cal-month').textContent = MONTHS[M - 1];
    $('#cal-prev').disabled = mi === 0; $('#cal-next').disabled = mi === months.length - 1;
    // resumen: cuántos álbumes distintos ganaron un día y cuál ganó más días
    const wins = {}; Object.values(days).forEach(d => { const k = d.album + '||' + d.artist; wins[k] = (wins[k] || 0) + 1; });
    const top = Object.entries(wins).sort((a, b) => b[1] - a[1])[0];
    const lastDay = Math.max(...Object.keys(days).map(Number));
    $('#cal-summary').innerHTML = top
      ? `${Object.keys(wins).length} discos distintos fueron el más escuchado de algún día. El que más días ganó: <b>«${esc(top[0].split('||')[0])}»</b>, ${top[1]} ${top[1] === 1 ? 'día' : 'días'}.${lastDay < nDays && mi === months.length - 1 ? ` <span>La exportación termina el ${lastDay}.</span>` : ''}`
      : '';
    grid.innerHTML = '';
    for (let i = 0; i < offset; i++) grid.appendChild(Object.assign(document.createElement('span'), { className: 'cal-pad' }));
    for (let d = 1; d <= nDays; d++) {
      const key = String(d).padStart(2, '0'), item = days[key];
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'cal-day' + (item ? '' : ' cal-empty');
      cell.disabled = !item;
      cell.style.setProperty('--rot', ((Math.sin(d * 12.9898 + M) * 43758.5453 % 1) * 10 - 5).toFixed(1) + 'deg');
      cell.innerHTML = `<span class="cal-num">${d}</span><span class="cal-cover"></span>`;
      if (item) {
        cell.setAttribute('aria-label', `${d} de ${MONTHS[M - 1]}: «${item.album}», de ${item.artist}`);
        paintCover(cell.querySelector('.cal-cover'), item);
        cell.addEventListener('click', () => select(cell, ym, key, item));
        cell.addEventListener('focus', () => light.at(cell));
      }
      grid.appendChild(cell);
    }
    detail.innerHTML = '<p class="cal-hint">Pulsa un día para ver qué sonaba.</p>';
  }
  function select(cell, ym, key, it) {
    grid.querySelectorAll('.cal-day.on').forEach(c => c.classList.remove('on'));
    cell.classList.add('on'); light.at(cell);
    const date = new Date(+ym.slice(0, 4), +ym.slice(5, 7) - 1, +key);
    const h = Math.floor(it.dayMin / 60), m = it.dayMin % 60;
    detail.innerHTML = `
      <span class="cd-date">${WD_SHORT[(date.getDay() + 6) % 7]} · ${+key} ${MONTHS[date.getMonth()].toUpperCase()} ${date.getFullYear()}</span>
      <div class="cd-row"><span class="cd-cover"></span><div>
        <strong>«${esc(it.album)}»</strong><p>${esc(it.artist)}</p>
        <p class="cd-meta">${it.albumMin} min de este disco · ${h ? h + ' h ' : ''}${m} min de música ese día</p>
        <p class="cd-meta">La que más sonó: «${esc(it.track)}»</p>
        ${it.uri ? `<a class="cd-link" href="${trackUrl(it.uri)}" target="_blank" rel="noopener">ESCUCHAR EN SPOTIFY ↗</a>` : ''}
      </div></div>`;
    paintCover(detail.querySelector('.cd-cover'), it);
  }
  $('#cal-prev').addEventListener('click', () => { if (mi > 0) { mi--; renderMonth(); } });
  $('#cal-next').addEventListener('click', () => { if (mi < months.length - 1) { mi++; renderMonth(); } });
  renderMonth();

  /* ================================================================ RULETA */
  const W = D.spotify.wheel || [];
  const disc = $('#wheel-disc'), stage = $('#wheel-stage'), card = $('#wheel-card'), spinBtn = $('#wheel-spin');
  if (!W.length || !disc) return;
  const N = W.length, STEP = 360 / N;
  const slots = W.map((a, i) => {
    const s = document.createElement('div');
    s.className = 'wslot';
    s.style.setProperty('--a', (i * STEP) + 'deg');
    s.innerHTML = `<span class="wslot-win"><span class="wslot-cover"></span></span><span class="wslot-n">${i + 1}</span>`;
    paintCover(s.querySelector('.wslot-cover'), a);
    disc.appendChild(s);
    return s;
  });
  const yrs = D.spotify.years.map(y => y.year);
  disc.insertAdjacentHTML('beforeend', `<div class="wheel-label"><i>${yrs[0]}—${yrs[yrs.length - 1]}</i></div>`);

  let angle = 0, vel = 0, spinning = false, raf = 0, last = 0, dragging = false, winner = -1;
  const norm = a => ((a % 360) + 360) % 360;
  const indexAtTop = () => Math.round(norm(-angle) / STEP) % N;   // la ranura bajo el puntero
  function paint() {
    disc.style.transform = `rotate(${angle}deg)`;
    const top = norm(-angle);
    slots.forEach((s, i) => {
      let d = Math.abs(norm(i * STEP - top)); d = Math.min(d, 360 - d);
      s.style.setProperty('--lit', Math.max(0, 1 - d / (STEP * 1.6)).toFixed(3));
    });
  }
  function loop(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (!dragging) {
      angle += vel * dt;
      vel *= Math.pow(0.42, dt);                // fricción
      if (Math.abs(vel) < 18) {                 // asentar en la ranura más cercana
        const target = -indexAtTop() * STEP;
        let diff = norm(target - angle); if (diff > 180) diff -= 360;
        angle += diff * Math.min(1, dt * 6); vel = 0;
        if (Math.abs(diff) < .15) { angle = target; paint(); finish(); return; }
      }
    }
    paint();
    raf = requestAnimationFrame(loop);
  }
  function start(v) {
    cancelAnimationFrame(raf);
    vel = v; spinning = true; winner = -1;
    stage.classList.add('is-spinning'); stage.classList.remove('has-winner');
    slots.forEach(s => s.classList.remove('win'));
    card.classList.remove('on');
    last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function finish() {
    spinning = false; stage.classList.remove('is-spinning');
    winner = indexAtTop();
    slots[winner].classList.add('win'); stage.classList.add('has-winner');
    showCard(W[winner]);
  }
  spinBtn.addEventListener('click', () => {
    if (spinning && Math.abs(vel) > 60) return;
    const v = (reduce ? 260 : 620) + Math.random() * (reduce ? 120 : 520);
    start(Math.random() < .5 ? v : -v);
  });
  // arrastrar para girar (con impulso al soltar)
  let px = 0, py = 0, pa = 0, lastA = 0, lastT = 0, flick = 0;
  const angAt = e => { const r = disc.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
  disc.addEventListener('pointerdown', e => {
    if (e.target.closest('.wheel-spin')) return;
    e.preventDefault(); disc.setPointerCapture(e.pointerId);
    dragging = true; cancelAnimationFrame(raf); stage.classList.add('is-spinning'); card.classList.remove('on');
    slots.forEach(s => s.classList.remove('win')); stage.classList.remove('has-winner');
    pa = angAt(e); lastA = angle; lastT = performance.now(); flick = 0;
  });
  disc.addEventListener('pointermove', e => {
    if (!dragging) return;
    const a = angAt(e); let d = a - pa; if (d > 180) d -= 360; if (d < -180) d += 360;
    pa = a; angle += d;
    const t = performance.now(); flick = (angle - lastA) / Math.max(.008, (t - lastT) / 1000); lastA = angle; lastT = t;
    paint();
  });
  const release = () => {
    if (!dragging) return; dragging = false;
    const v = Math.max(-1400, Math.min(1400, flick));
    start(Math.abs(v) < 40 ? 0.01 : v);
  };
  disc.addEventListener('pointerup', release); disc.addEventListener('pointercancel', release);

  function showCard(a) {
    const facts = [
      `La primera vez que sonó fue el ${fmtDate(a.first)}; la última, el ${fmtDate(a.last)}.`,
      `Su canción es «${esc(a.track)}»: sonó ${nf.format(a.trackPlays)} veces.`,
      `Lo escuché ${a.streak} días seguidos en mi racha más larga.`,
      `Mi mes de obsesión fue ${monthName(a.peakMonth)}, con ${nf1.format(a.peakHours)} h.`,
      `Casi siempre sonaba hacia las ${String(a.topHour).padStart(2, '0')}:00, y sobre todo los ${WDAYS[a.topWeekday]}.`,
      a.night >= .08 ? `El ${Math.round(a.night * 100)} % de las veces sonó de madrugada, entre las 00 y las 05.` : null,
      a.skip >= .05 ? `Lo salté el ${Math.round(a.skip * 100)} % de las veces: lo quería, pero no siempre.` : null,
      `Ha sonado ${a.days} días distintos.`,
    ].filter(Boolean);
    const curious = facts[Math.floor(Math.random() * facts.length)];
    card.innerHTML = `
      <span class="wc-top">GANA · Nº ${String(winner + 1).padStart(2, '0')}</span>
      <div class="wc-head"><span class="wc-cover"></span><div><strong>«${esc(a.album)}»</strong><p>${esc(a.artist)}</p></div></div>
      <p class="wc-curious">${curious}</p>
      <dl class="wc-stats">
        <div><dt>HORAS</dt><dd>${nf1.format(a.hours)}</dd></div>
        <div><dt>REPRODUCCIONES</dt><dd>${nf.format(a.plays)}</dd></div>
        <div><dt>CANCIONES</dt><dd>${a.tracks}</dd></div>
        <div><dt>DÍAS</dt><dd>${a.days}</dd></div>
      </dl>
      <ul class="wc-facts">${facts.filter(f => f !== curious).slice(0, 4).map(f => `<li>${f}</li>`).join('')}</ul>
      <div class="wc-actions"><button type="button" class="wc-again">OTRA VUELTA ↻</button>${a.uri ? `<a href="${trackUrl(a.uri)}" target="_blank" rel="noopener">ESCUCHAR EN SPOTIFY ↗</a>` : ''}</div>`;
    paintCover(card.querySelector('.wc-cover'), a);
    card.querySelector('.wc-again').addEventListener('click', () => spinBtn.click());
    requestAnimationFrame(() => card.classList.add('on'));
  }
  card.innerHTML = '<span class="wc-top">ESPERANDO UNA VUELTA</span><p class="wc-curious">La luz caerá sobre un disco. Lo que sepa el archivo de él aparecerá aquí.</p>';
  paint();
})();
