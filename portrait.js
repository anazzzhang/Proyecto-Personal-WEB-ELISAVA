/* 06 · Lo que el archivo ve de mí — ECHOES OF WHO I WAS (v4.0, solo Spotify)
   Seis rasgos deducidos de los datos agregados (window.ECHOES_DATA.spotify). Cada rasgo separa
   LA PRUEBA (cifras calculadas aquí, nada escrito a mano) de MI LECTURA (interpretación de Ana, borrador). */
(() => {
  const D = window.ECHOES_DATA, list = document.getElementById('pt-list');
  if (!D || !list) return;
  const sp = D.spotify;
  const nf = new Intl.NumberFormat('es-ES', { useGrouping: 'always', maximumFractionDigits: 1 });
  const pct = x => Math.round(x * 100);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const first = sp.years[0], last = sp.years[sp.years.length - 1];
  const always = first.topArtists.map(a => a.name).filter(n => sp.years.every(y => y.topArtists.some(a => a.name === n)));
  const byPlays = [...(sp.stars || [])].sort((a, b) => b.plays - a.plays);
  const gone = sp.forgotten || [];
  const topTag = (sp.daylistTags || [])[0];
  const pinkTag = (sp.daylistTags || []).find(t => /princess|core|softie/.test(t.tag));

  const traits = [
    {
      t: 'Alguien que pasó de una sola escena a muchas lenguas.',
      proof: `${nf.format(first.artists)} artistas distintos en ${first.year}; ${nf.format(last.artists)} en ${last.year}. En ${first.year} mandaban ${esc(first.topArtists.slice(0, 2).map(a => a.name).join(' y '))}; en ${last.year}, ${esc(last.topArtists.slice(0, 3).map(a => a.name).join(', '))}.`,
      read: 'El gusto se abrió. No dejé de querer lo de antes, pero dejó de ser lo único.',
    },
    always.length && {
      t: 'Alguien que cambia casi todo, pero vuelve siempre a los mismos sitios.',
      proof: `${esc(always[0])} es el único artista que aparece en mi top 5 los ${sp.years.length} años.`,
      read: 'Lo constante no es lo que más suena, sino lo que nunca se va.',
    },
    {
      t: 'Alguien a quien la noche se le volvió propia.',
      proof: `En ${first.year}, ${pct(first.nightShare)} de cada 100 canciones sonaban entre las 0 y las 5 de la madrugada. En ${last.year}, ${pct(last.nightShare)}.`,
      read: 'La madrugada es la hora en que nadie mira. Quizá por eso es cuando más me escucho.',
    },
    byPlays.length > 1 && {
      t: 'Alguien que repite una canción hasta gastarla.',
      proof: `«${esc(byPlays[0].name)}» sonó ${nf.format(byPlays[0].plays)} veces; «${esc(byPlays[1].name)}», ${nf.format(byPlays[1].plays)}.`,
      read: 'Cuando algo me llega, lo escucho hasta saberme cada respiración.',
    },
    gone.length && {
      t: 'Alguien que deja canciones atrás sin despedirse.',
      proof: `${gone.length} canciones que escuché durante horas no han vuelto a sonar desde antes de mediados de 2024. La que más: «${esc(gone[0].name)}», ${nf.format(gone[0].hours)} h.`,
      read: 'No las olvidé: dejé de necesitarlas. O eso creo.',
    },
    topTag && {
      t: 'Alguien a quien el algoritmo intenta poner nombre.',
      proof: `Spotify me ha llamado «${esc(topTag.tag)}» ${topTag.n} veces` + (pinkTag ? ` y «${esc(pinkTag.tag)}» ${pinkTag.n}` : '') + '.',
      read: 'Me resume en etiquetas. Algunas aciertan; ninguna me reconoce del todo.',
    },
  ].filter(Boolean);

  traits.forEach((tr, i) => {
    const li = document.createElement('li');
    li.className = 'pt-row';
    li.innerHTML = `<button type="button" class="pt-btn" aria-expanded="${i === 0}">
        <span class="pt-n">${String(i + 1).padStart(2, '0')}</span>
        <span class="pt-t">${tr.t}</span>
      </button>
      <div class="pt-more"><div><p><b>LA PRUEBA</b>${tr.proof}</p><p class="pt-read"><b>MI LECTURA</b>${tr.read}</p></div></div>`;
    li.querySelector('.pt-btn').addEventListener('click', e => {
      const b = e.currentTarget; b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'));
    });
    list.appendChild(li);
  });

  const sum = document.getElementById('pt-sum-text');
  if (sum) sum.textContent = 'Alguien que empezó escuchando una sola escena y acabó escuchando el mundo; que escucha de noche y repite las canciones hasta gastarlas. Alguien que cambia casi todo, pero vuelve siempre a los mismos sitios. Es un retrato posible, no el único: está hecho de lo que escuché, no de lo que sentí.';
})();
