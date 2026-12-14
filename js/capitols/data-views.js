/* Vistes de dades — ECHOES OF WHO I WAS
   Llegeix window.ECHOES_DATA (data/echoes-data.js), generat per herramientas/procesar_datos.py.
   · 03 · El ritme: els minuts del Wrapped d'aquest any comparats amb el primer any (en dies).
   · 04B · Cançons que es van quedar enrere: la data de l'última vegada que van sonar. */
(() => {
  const D = window.ECHOES_DATA;
  if (!D) return;
  const sp = D.spotify;
  const $ = s => document.querySelector(s);
  const nf = new Intl.NumberFormat('ca-ES', { useGrouping: 'always' });
  const nf1 = new Intl.NumberFormat('ca-ES', { maximumFractionDigits: 1, useGrouping: 'always' });
  const fmtDate = iso => iso.split('-').reverse().join('.');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* --- Spotify Wrapped de l'any (dada de l'autora) davant de l'exportació --- */
  const wrEl = document.getElementById('wrapped');
  if (wrEl) {
    const min = +wrEl.dataset.minutes, wy = +wrEl.dataset.year, days = min / 60 / 24;
    const y0 = sp.years[0], yW = sp.years.find(y => y.year === wy);
    const rows = [[y0.year, y0.hours / 24], [wy, days]];
    $('#wr-days').style.setProperty('--cols', Math.ceil(Math.max(...rows.map(r => r[1]))));
    $('#wr-days').innerHTML = rows.map(([y, n], r) => `<div class="wr-row"><span class="wr-y">${y}</span><span class="wr-cells">${Array.from({ length: Math.ceil(n) }, (_, i) => `<i style="--i:${i + r * 4};--fill:${Math.min(1, n - i).toFixed(2)}"></i>`).join('')}</span><span class="wr-d">${nf.format(Math.round(n))} dies</span></div>`).join('');
    $('#wr-copy').textContent = `${nf.format(Math.round(days))} dies sencers de música.`;
    if (yW) $('#wr-note').textContent = `Spotify Wrapped ${wy}. La meva exportació (fins al ${fmtDate(sp.range[1])}) suma ${nf.format(Math.round(yW.hours))} h d’aquell any.`;
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { wrEl.classList.add('lit'); o.disconnect(); } }), { threshold: .4 }).observe(wrEl);
  }

  /* --- Cançons oblidades: es poden «recordar» (clic o tecla) --- */
  const fl = $('#forgotten-list');
  if (fl) sp.forgotten.slice(0, 10).forEach((t, i) => {
    const li = document.createElement('li');
    li.className = 'fg-item'; li.tabIndex = 0;
    li.innerHTML = `<span class="fg-n">${String(i + 1).padStart(2, '0')}</span><span class="fg-name memory-blur">${esc(t.name)}<i>${esc(t.artist)} · ${nf1.format(t.hours)} h</i></span><span class="fg-date">${fmtDate(t.last)}</span>`;
    const tog = () => li.classList.toggle('is-recalled');
    li.addEventListener('click', tog);
    li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
    fl.appendChild(li);
  });
})();
