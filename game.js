/* 05 · Juega: ¿en qué año lo escuchaba? — ECHOES OF WHO I WAS (v2.3)
   Seis rondas. Aparece una portada girando; quien visita elige un año. Los años correctos salen de los datos:
   el año en que el álbum estuvo entre mis más escuchados (spotify.albums) o su mes pico (spotify.wheel).
   Si un álbum fue importante en dos años, los dos valen. */
(() => {
  const D = window.ECHOES_DATA, C = window.EchoesCovers;
  const root = document.getElementById('gm');
  if (!D || !root) return;
  const sp = D.spotify, $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const years = sp.years.map(y => y.year);
  const ROUNDS = 6;

  /* banco de preguntas */
  const bank = new Map();
  const add = (a, y) => {
    if (!a || !a.uri || !a.album || !years.includes(y)) return;
    if (!bank.has(a.album)) bank.set(a.album, { a, ys: new Set() });
    bank.get(a.album).ys.add(y);
  };
  (sp.albums || []).forEach(a => add(a, a.year));
  (sp.wheel || []).forEach(a => a.peakMonth && add(a, +a.peakMonth.slice(0, 4)));
  const all = [...bank.values()].map(q => ({ ...q, type: 'album' }));
  // tableros de Pinterest con nombre: ¿en qué año lo abrí?
  const boards = ((D.pinterest && D.pinterest.boards) || []).filter(b => !b.numbered && b.pins >= 15 && years.includes(+b.first.slice(0, 4)))
    .map(b => ({ type: 'board', b, ys: new Set([+b.first.slice(0, 4)]) }));
  if (all.length < 4) return;

  const title = $('juego-title'), disc = $('gm-disc'), art = $('gm-art'), yearsBox = $('gm-years'), fb = $('gm-fb'), next = $('gm-next'), dots = $('gm-dots'), roundEl = $('gm-round'), flash = $('gm-flash');
  const btns = years.map(y => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'gm-y'; b.textContent = y;
    b.addEventListener('click', () => answer(y, b));
    yearsBox.appendChild(b);
    return b;
  });

  let deck = [], round = 0, score = 0, locked = false, results = [];
  const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  function pickDeck() {
    const nB = Math.min(2, boards.length), nA = ROUNDS - nB, out = [], artists = new Set();
    for (const q of shuffle([...all])) { if (out.length >= nA) break; if (artists.has(q.a.artist)) continue; artists.add(q.a.artist); out.push(q); }
    for (const q of all) { if (out.length >= nA) break; if (!out.includes(q)) out.push(q); }
    out.push(...shuffle([...boards]).slice(0, nB));
    return shuffle(out);
  }
  function paintDots() {
    dots.innerHTML = Array.from({ length: ROUNDS }, (_, i) => `<i class="${results[i] === true ? 'ok' : results[i] === false ? 'ko' : i === round ? 'now' : ''}"></i>`).join('');
  }
  function start() {
    deck = pickDeck(); round = 0; score = 0; results = [];
    root.classList.remove('done'); show();
  }
  function show() {
    locked = false;
    const q = deck[round];
    roundEl.textContent = `RONDA ${round + 1} / ${ROUNDS}`;
    title.innerHTML = q.type === 'board' ? 'En quin any<br><em>vaig obrir aquest tauler?</em>' : 'En quin any<br><em>l’escoltava?</em>';
    disc.classList.toggle('is-board', q.type === 'board');
    fb.innerHTML = ''; next.hidden = true;
    btns.forEach(b => { b.disabled = false; b.className = 'gm-y'; });
    disc.classList.remove('in', 'hit', 'miss'); void disc.offsetWidth; disc.classList.add('in');
    art.innerHTML = '';
    if (q.type === 'board') art.innerHTML = `<span class="gm-board"><i>TABLERO</i><b>${esc(q.b.name)}</b><em>${q.b.pins} pines</em></span>`;
    else if (window.EchoesAscii) EchoesAscii.attach(art, q.a); else if (C) C.paint(art, q.a); else art.textContent = q.a.album;
    paintDots();
  }
  function answer(y, b) {
    if (locked) return; locked = true;
    const q = deck[round], ok = q.ys.has(y);
    results[round] = ok; if (ok) score++;
    btns.forEach(x => { x.disabled = true; if (q.ys.has(+x.textContent)) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    disc.classList.add(ok ? 'hit' : 'miss');
    flash.classList.remove('go'); void flash.offsetWidth; if (ok) flash.classList.add('go');
    const when = [...q.ys].sort().join(' i el ');
    fb.innerHTML = `<b>${ok ? 'Sí.' : `Era el ${when}.`}</b> ` + (q.type === 'board' ? `Tablero «${esc(q.b.name)}» · Pinterest` : `«${esc(q.a.album)}» · ${esc(q.a.artist)}`);
    paintDots();
    next.hidden = false;
    next.textContent = round === ROUNDS - 1 ? 'MIRA EL RESULTAT →' : 'SEGÜENT →';
    next.focus({ preventScroll: true });
  }
  function finish() {
    root.classList.add('done');
    roundEl.textContent = 'RESULTAT';
    const line = score === ROUNDS ? 'Em coneixes millor que el meu propi arxiu.'
      : score >= 4 ? 'Reconeixes gairebé totes les meves versions.'
      : score >= 2 ? 'Algunes versions de mi ja no es reconeixen.'
      : 'Qui vaig ser també és una desconeguda.';
    fb.innerHTML = `<b class="gm-big">${score} / ${ROUNDS}</b>${line}`;
    btns.forEach(b => { b.disabled = true; });
    next.hidden = false; next.textContent = 'TORNA A JUGAR ↻';
  }
  next.addEventListener('click', () => {
    if (root.classList.contains('done')) return start();
    if (round === ROUNDS - 1) return finish();
    round++; show();
  });
  document.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    const r = root.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || locked) return;
    const k = +e.key; if (k >= 1 && k <= btns.length) btns[k - 1].click();
  });
  start();
})();
