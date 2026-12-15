/* 06 · Lo que el archivo ve de mí — Remor d’estels (v4.0, solo Spotify)
   Seis rasgos deducidos de los datos agregados (window.ECHOES_DATA.spotify). Cada rasgo separa
   LA PRUEBA (cifras calculadas aquí, nada escrito a mano) de MI LECTURA (interpretación de Ana, borrador). */
(() => {
  const D = window.ECHOES_DATA, list = document.getElementById('pt-list');
  if (!D || !list) return;
  const sp = D.spotify;
  const nf = new Intl.NumberFormat('ca-ES', { useGrouping: 'always', maximumFractionDigits: 1 });
  const pct = x => Math.round(x * 100);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const first = sp.years[0], last = sp.years[sp.years.length - 1];
  // artistes que tornen al top 5 en més d'un any (v6.13: el retrat ja no gira al voltant d'un sol nom)
  const returning = (() => { const c = {}; sp.years.forEach(y => y.topArtists.forEach(a => { c[a.name] = (c[a.name] || 0) + 1; })); return Object.keys(c).filter(k => c[k] > 1).sort((a, b) => c[b] - c[a]); })();
  const always = first.topArtists.map(a => a.name).filter(n => sp.years.every(y => y.topArtists.some(a => a.name === n)));
  const byPlays = [...(sp.stars || [])].sort((a, b) => b.plays - a.plays);
  const gone = sp.forgotten || [];
  const topTag = (sp.daylistTags || [])[0];
  const pinkTag = (sp.daylistTags || []).find(t => /princess|core|softie/.test(t.tag));

  const traits = [
    {
      t: 'Algú que va passar d’una sola escena a moltes llengües.',
      proof: `${nf.format(first.artists)} artistes diferents el ${first.year}; ${nf.format(last.artists)} el ${last.year}. El ${first.year}, el més escoltat era ${esc(first.topArtists[0].name)}; el ${last.year}, ${esc(last.topArtists[0].name)}.`,
      read: 'El gust es va obrir. No vaig deixar d’estimar el d’abans, però va deixar de ser l’únic.',
    },
    always.length && {
      t: 'Algú que ho canvia gairebé tot, però sempre torna als mateixos llocs.',
      proof: `${returning.length} artistes han tornat al meu top 5 en més d’un any (${esc(returning.slice(1, 5).join(', '))}…). Només un hi és els ${sp.years.length} anys.`,
      read: 'El que és constant no és el que més sona, sinó el que no se’n va mai.',
    },
    {
      t: 'Algú per a qui la nit es va tornar pròpia.',
      proof: `El ${first.year}, ${pct(first.nightShare)} de cada 100 cançons sonaven entre les 0 i les 5 de la matinada. El ${last.year}, ${pct(last.nightShare)}.`,
      read: 'La matinada és l’hora en què ningú no mira. Potser per això és quan més m’escolto.',
    },
    byPlays.length > 1 && {
      t: 'Algú que repeteix una cançó fins a gastar-la.',
      proof: `«${esc(byPlays[0].name)}» va sonar ${nf.format(byPlays[0].plays)} vegades; «${esc(byPlays[1].name)}», ${nf.format(byPlays[1].plays)}.`,
      read: 'Quan una cosa m’arriba, l’escolto fins que me’n sé cada respiració.',
    },
    gone.length && {
      t: 'Algú que deixa cançons enrere sense acomiadar-se’n.',
      proof: `${gone.length} cançons que vaig escoltar durant hores no han tornat a sonar des d’abans de mitjan 2024. La que més: «${esc(gone[0].name)}», ${nf.format(gone[0].hours)} h.`,
      read: 'No les vaig oblidar: vaig deixar de necessitar-les. O això crec.',
    },
    topTag && {
      t: 'Algú a qui l’algoritme intenta posar nom.',
      proof: `Spotify m’ha anomenat «${esc(topTag.tag)}» ${topTag.n} vegades` + (pinkTag ? ` i «${esc(pinkTag.tag)}» ${pinkTag.n}` : '') + '.',
      read: 'Em resumeix en etiquetes. Algunes encerten; cap no em reconeix del tot.',
    },
  ].filter(Boolean);

  traits.forEach((tr, i) => {
    const li = document.createElement('li');
    li.className = 'pt-row';
    li.innerHTML = `<button type="button" class="pt-btn" aria-expanded="${i === 0}">
        <span class="pt-n">${String(i + 1).padStart(2, '0')}</span>
        <span class="pt-t">${tr.t}</span>
      </button>
      <div class="pt-more"><div><p><b>LA PROVA</b>${tr.proof}</p><p class="pt-read"><b>LA MEVA LECTURA</b>${tr.read}</p></div></div>`;
    li.querySelector('.pt-btn').addEventListener('click', e => {
      const b = e.currentTarget; b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'));
    });
    list.appendChild(li);
  });

  const sum = document.getElementById('pt-sum-text');
  if (sum) sum.textContent = 'Algú que va començar escoltant una sola escena i ha acabat escoltant el món; que escolta de nit i repeteix les cançons fins a gastar-les. Algú que ho canvia gairebé tot, però sempre torna als mateixos llocs. És un retrat possible, no l’únic: està fet del que vaig escoltar, no del que vaig sentir.';
})();
