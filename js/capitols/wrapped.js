/* 03B · El meu Wrapped — Remor d’estels (v6.15)
   Les dades del Spotify Wrapped 2026 de l'autora (data/wrapped-2026.js), amb el llenguatge de la web:
   xifres que compten quan entren a la pantalla, dos rànquings amb barres, «el meu jo musical» i un moment per any. */
(() => {
  const W = window.WRAPPED_2026, box = document.getElementById('wr-more');
  if (!W || !box) return;
  const nf = new Intl.NumberFormat('ca-ES', { useGrouping: 'always', maximumFractionDigits: 1 });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const C = W.counts, maxA = W.topArtists[0].streams, maxS = W.topSongs[0].plays;
  const rank = (items, val, max, sub) => items.map((x, i) => `<li style="--k:${i}"><span class="wm-n">${i + 1}</span><span class="wm-name"><b>${esc(x.name)}</b>${sub ? `<i>${esc(sub(x))}</i>` : ''}</span><span class="wm-bar"><i style="--w:${(val(x) / max).toFixed(3)}"></i></span><span class="wm-v">${nf.format(val(x))}</span></li>`).join('');

  box.innerHTML = `
    <div class="wm-head"><p class="micro-label">03B · EL MEU WRAPPED 2026</p><span>1 DE GENER – 15 DE NOVEMBRE</span></div>
    <p class="wm-top">Al <b>${W.topPercent} %</b> d’oients que més escolten: <em>més que ${nf.format(W.outplayed)} milions de persones.</em></p>
    <div class="wm-counts">
      <div><b data-n="${C.artists}">0</b><span>artistes</span></div>
      <div><b data-n="${C.songs}">0</b><span>cançons</span></div>
      <div><b data-n="${C.genres}">0</b><span>gèneres</span></div>
      <div><b data-n="${C.playlists}">0</b><span>playlists</span></div>
    </div>
    <div class="wm-ranks">
      <div><p class="micro-label">ELS MEUS 5 ARTISTES</p><ol class="wm-rank">${rank(W.topArtists, x => x.streams, maxA)}</ol><p class="wm-foot">Reproduccions ponderades. Tate McRae: estic al ${nf.format(W.topArtistFan)} % dels seus fans.</p></div>
      <div><p class="micro-label">LES MEVES 5 CANÇONS</p><ol class="wm-rank">${rank(W.topSongs, x => x.plays, maxS, x => x.artist)}</ol><p class="wm-foot">Vegades que les vaig escoltar.</p></div>
    </div>
    <div class="wm-self">
      <p class="micro-label">EL MEU JO MUSICAL, SEGONS SPOTIFY</p>
      <dl>
        <div><dt>Edat d’escolta</dt><dd>${W.musicalSelf.age}</dd></div>
        <div><dt>Estat sonor</dt><dd>${esc(W.musicalSelf.status)}</dd></div>
        <div><dt>Lloc d’escolta</dt><dd>${esc(W.musicalSelf.place)}</dd></div>
        <div><dt>Gènere</dt><dd>${esc(W.topGenre)}</dd></div>
        <div><dt>Disc</dt><dd>${esc(W.topAlbum.name)}<small>${nf.format(W.topAlbum.minutes)} minuts</small></dd></div>
      </dl>
    </div>
    <div class="wm-moments"><p class="micro-label">I ELS ANYS D’ABANS</p>
      ${W.moments.map((m, i) => `<p style="--k:${i}"><b>${m.year}</b><span>${esc(m.text)}</span></p>`).join('')}
    </div>
    <p class="data-note">Dades del meu Spotify Wrapped 2026, copiades de les captures de l’app. Les playlists amb noms personals no es mostren.</p>`;

  // les xifres compten quan entren a la pantalla
  const nums = [...box.querySelectorAll('[data-n]')];
  const run = () => {
    if (reduce) { nums.forEach(n => { n.textContent = nf.format(+n.dataset.n); }); return; }
    const t0 = performance.now(), D = 1400;
    const step = t => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3);
      nums.forEach(n => { n.textContent = nf.format(Math.round(+n.dataset.n * e)); }); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { box.classList.add('in'); run(); o.disconnect(); } }), { threshold: .25 }).observe(box);
})();
