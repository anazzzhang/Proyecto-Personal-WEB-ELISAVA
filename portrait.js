/* 06B · Lo que el archivo ve de mí — ECHOES OF WHO I WAS (v1.7)
   Seis rasgos deducidos de los datos agregados (window.ECHOES_DATA). Cada rasgo separa
   LA PRUEBA (cifras calculadas aquí, nada escrito a mano) de MI LECTURA (interpretación de Ana).
   Los puntos marcan qué plataformas lo confirman (Spotify, Pinterest, Instagram); los hilos SVG los unen. */
(() => {
  const D = window.ECHOES_DATA, list = document.getElementById('pt-list');
  if (!D || !list) return;
  const sp = D.spotify, pt = D.pinterest, ig = D.instagram;
  const nf = new Intl.NumberFormat('es-ES', { useGrouping: 'always' });
  const pct = x => Math.round(x * 100);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const bind = (k, v) => document.querySelectorAll(`[data-bind="${k}"]`).forEach(n => { n.textContent = v; });
  const first = sp.years[0], last = sp.years[sp.years.length - 1];

  bind('pr-hours', nf.format(Math.round(sp.totalHours)));
  bind('pr-pins', nf.format(pt.totalPins));
  bind('pr-likes', nf.format(ig.liked));

  /* --- cálculos --- */
  const always = first.topArtists.map(a => a.name).filter(n => sp.years.every(y => y.topArtists.some(a => a.name === n)));
  const lastYr = String(last.year);
  const named = pt.boards.filter(b => !b.numbered);
  const numbered = pt.boards.filter(b => b.numbered);
  const longBoard = named.filter(b => b.last.startsWith(lastYr)).sort((a, b) => a.first.localeCompare(b.first))[0];
  const numberedUntil = numbered.length ? Math.max(...numbered.map(b => +b.first.slice(0, 4))) : null;
  const bigBoards = named.filter(b => !numberedUntil || +b.first.slice(0, 4) > numberedUntil).sort((a, b) => b.pins - a.pins).slice(0, 3).map(b => b.name);
  const constInIG = always.length && ig.topHashtags.some(t => t.toLowerCase() === always[0].toLowerCase().replace(/\s+/g, ''));
  const topTag = (sp.daylistTags || [])[0];
  const pinkTag = (sp.daylistTags || []).find(t => /princess|core|softie/.test(t.tag));

  const traits = [
    {
      t: 'Alguien que pasó de una sola escena a muchas lenguas.', p: [1, 0, 0],
      proof: `${nf.format(first.artists)} artistas distintos en ${first.year}; ${nf.format(last.artists)} en ${last.year}. En ${first.year} mandaban ${esc(first.topArtists.slice(0, 2).map(a => a.name).join(' y '))}; en ${last.year}, ${esc(last.topArtists.slice(0, 3).map(a => a.name).join(', '))}.`,
      read: 'El gusto se abrió. No dejé de querer lo de antes, pero dejó de ser lo único.',
    },
    always.length && {
      t: 'Alguien que cambia casi todo, pero vuelve siempre a los mismos sitios.', p: [1, longBoard ? 1 : 0, constInIG ? 1 : 0],
      proof: `${esc(always[0])} es el único artista que aparece en mi top 5 los ${sp.years.length} años.` +
        (longBoard ? ` El tablero ${esc(longBoard.name)} sigue abierto desde ${longBoard.first.slice(0, 4)}.` : '') +
        (constInIG ? ' Y su nombre está entre los hashtags que más guardo en Instagram.' : ''),
      read: 'Lo constante no es lo que más suena, sino lo que nunca se va.',
    },
    {
      t: 'Alguien a quien la noche se le volvió propia.', p: [1, 0, 0],
      proof: `En ${first.year}, ${pct(first.nightShare)} de cada 100 canciones sonaban entre las 0 y las 5 de la madrugada. En ${last.year}, ${pct(last.nightShare)}.`,
      read: 'La madrugada es la hora en que nadie mira. Quizá por eso es cuando más me escucho.',
    },
    {
      t: 'Alguien que dejó de acumular y empezó a construir.', p: [0, 1, 1],
      proof: (numbered.length ? `Hasta ${numberedUntil}, los tableros que abría se llamaban ${esc(numbered.slice(0, 4).map(b => b.name).join(', '))}. ` : '') +
        `Los que abrí después: ${esc(bigBoards.join(', '))}. En Instagram, ${nf.format(ig.designSaved)} de mis ${nf.format(ig.saved)} guardados llevan etiquetas de diseño, tipografía o ilustración.`,
      read: 'Guardar ya no es coleccionar: es reunir material para hacer algo mío.',
    },
    {
      t: 'Alguien que mira mucho más de lo que muestra.', p: [1, 1, 1],
      proof: (() => {
        const lk = Object.keys((ig.monthly || {}).liked || {}).sort();
        const mes = k => ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][+k.slice(5) - 1] + ' de ' + k.slice(0, 4);
        const per = lk.length ? ` solo entre ${mes(lk[0])} y ${mes(lk.at(-1))}` : '';
        return `${nf.format(ig.posts)} publicaciones en mi perfil frente a ${nf.format(ig.liked)} me gusta y ${nf.format(ig.saved)} guardados${per}. ${nf.format(pt.totalPins)} imágenes en Pinterest. ${nf.format(Math.round(sp.totalHours))} horas escuchando.`;
      })(),
      read: 'Más espectadora que protagonista: casi todo lo que el archivo sabe de mí es lo que miré, no lo que dije.',
    },
    topTag && {
      t: 'Alguien a quien el algoritmo intenta poner nombre.', p: [1, 0, 1],
      proof: `Spotify me ha llamado «${esc(topTag.tag)}» ${topTag.n} veces` + (pinkTag ? ` y «${esc(pinkTag.tag)}» ${pinkTag.n}` : '') +
        `. En Instagram, ${nf.format(ig.advertisers)} anunciantes tienen mis datos.`,
      read: 'Las plataformas me resumen en etiquetas. Algunas aciertan; ninguna me reconoce del todo.',
    },
  ].filter(Boolean);

  const names = ['Spotify', 'Pinterest', 'Instagram'];
  traits.forEach((tr, i) => {
    const li = document.createElement('li');
    li.className = 'pt-row';
    li.innerHTML = `<button type="button" class="pt-btn" aria-expanded="${i === 0}">
        <span class="pt-n">${String(i + 1).padStart(2, '0')}</span>
        <span class="pt-t">${tr.t}</span>
        ${tr.p.map((on, k) => `<span class="pt-dot${on ? ' on' : ''}" data-k="${k}" title="${on ? 'Lo confirma ' : 'No aparece en '}${names[k]}"></span>`).join('')}
      </button>
      <div class="pt-more"><div><p><b>LA PRUEBA</b>${tr.proof}</p><p class="pt-read"><b>MI LECTURA</b>${tr.read}</p></div></div>`;
    li.querySelector('.pt-btn').addEventListener('click', e => {
      const b = e.currentTarget; b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'));
      settle();
    });
    list.appendChild(li);
  });

  document.getElementById('pt-sum-text').textContent =
    'Alguien que empezó escuchando una sola escena y acabó escuchando el mundo; que escucha de noche, guarda para construir y mira mucho más de lo que enseña. Alguien que cambia casi todo, pero vuelve siempre a los mismos sitios. Es un retrato posible, no el único: está hecho de lo que hice, no de lo que sentí.';

  /* --- hilos: tres líneas verticales (una por plataforma) y, en cada rasgo, una línea que une sus puntos --- */
  const svg = document.getElementById('pt-threads'), board = svg.parentElement;
  const NS = 'http://www.w3.org/2000/svg';
  function draw() {
    const B = board.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`);
    svg.innerHTML = '';
    const line = (x1, y1, x2, y2, cls) => { const l = document.createElementNS(NS, 'line'); Object.entries({ x1, y1, x2, y2, class: cls }).forEach(([k, v]) => l.setAttribute(k, v)); svg.appendChild(l); return l; };
    const cols = [0, 1, 2].map(k => [...list.querySelectorAll(`.pt-dot[data-k="${k}"]`)].map(d => { const r = d.getBoundingClientRect(); return { x: r.left + r.width / 2 - B.left, y: r.top + r.height / 2 - B.top, on: d.classList.contains('on') }; }));
    cols.forEach(c => { if (c.length) line(c[0].x, c[0].y, c[c.length - 1].x, c[c.length - 1].y, 'th-col'); });
    [...list.children].forEach((row, i) => {
      const on = cols.map(c => c[i]).filter(p => p && p.on);
      if (on.length > 1) line(on[0].x, on[0].y, on[on.length - 1].x, on[on.length - 1].y, 'th-row' + (row.matches(':hover') ? ' hi' : ''));
    });
  }
  let raf = 0;
  const settle = () => { const t0 = performance.now(); cancelAnimationFrame(raf); const loop = () => { draw(); if (performance.now() - t0 < 700) raf = requestAnimationFrame(loop); }; loop(); };
  list.addEventListener('pointerover', () => draw());
  list.addEventListener('pointerleave', () => draw());
  addEventListener('resize', settle);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(settle);
  new IntersectionObserver(es => es.forEach(e => e.isIntersecting && settle())).observe(board);
  settle();
})();
