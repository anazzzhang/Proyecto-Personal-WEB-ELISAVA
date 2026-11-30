/* Tocadiscos de la portada — ECHOES OF WHO I WAS
   Un disco por año: el álbum que más escuché (data/echoes-data.js → spotify.albums).
   Arrastra un disco al plato (o púlsalo) y baja el brazo para que gire; súbelo para parar.
   Música real: reproductor oficial de Spotify (Embed iFrame API) con la canción más escuchada de cada disco.
   Se carga solo cuando alguien se acerca al tocadiscos, para no meter cookies de Spotify a quien no lo usa.
   Sin sesión de Spotify suenan fragmentos de 30 s; con sesión, canciones completas. */
(() => {
  const D = window.ECHOES_DATA;
  const deck = document.getElementById('deck');
  if (!D || !deck) return;

  const platter = document.getElementById('platter');
  const crate = document.getElementById('crate');
  const arm = document.getElementById('tonearm');
  const armSvg = arm.ownerSVGElement;
  const now = document.getElementById('deck-now');
  const soundBtn = document.getElementById('deck-sound');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nf1 = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Un disco por año (el primero de cada año en los datos).
  const seen = new Set();
  const records = D.spotify.albums.filter(a => !seen.has(a.year) && seen.add(a.year));
  const PATTERNS = ['p-rings', 'p-solid', 'p-stripes', 'p-dots', 'p-half', 'p-cross'];

  /* ---------------------------------------------------------- discos */
  const slots = [];
  const makeDisc = (r, i) => {
    const d = document.createElement('div');
    d.className = 'vinyl';
    d.setAttribute('role', 'listitem');
    d.tabIndex = 0;
    d.dataset.i = i;
    d.setAttribute('aria-label', `${r.year}: ${r.album}, de ${r.artist}. Pulsa Intro para ponerlo en el plato.`);
    d.innerHTML = `<span class="v-grooves"></span><span class="v-label ${PATTERNS[i % PATTERNS.length]}"><b>${r.year}</b><i>${esc(r.album)}</i></span><span class="v-hole"></span>`;
    return d;
  };
  records.forEach((r, i) => {
    const slot = document.createElement('div');
    slot.className = 'crate-slot';
    slot.innerHTML = `<span class="slot-year">${r.year}</span>`;
    const disc = makeDisc(r, i);
    slot.prepend(disc);
    crate.appendChild(slot);
    slots.push(slot);
    bindDrag(disc);
    disc.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); load(disc); } });
  });

  let current = null;          // disco en el plato
  function load(disc) {
    if (current === disc) return;
    const wasPlaying = playing;
    if (wasPlaying) setArm(0);
    if (current) { slots[current.dataset.i].prepend(current); current.classList.remove('on-platter'); current.style.transform = ''; }
    current = disc;
    platter.appendChild(disc);
    disc.classList.add('on-platter');
    disc.style.transform = '';
    rot = 0;
    deck.classList.add('has-disc');
    spotifyLoad(records[disc.dataset.i]);
    describe();
  }

  function describe() {
    if (!current) { now.innerHTML = '<span>ARRASTRA UN DISCO AL PLATO</span>'; return; }
    const r = records[current.dataset.i];
    now.innerHTML = playing
      ? `<span class="now-dot"></span><b>SUENA · ${r.year}</b> «${esc(r.track)}» — ${esc(r.artist)}<em>del álbum «${esc(r.album)}» · ${nf1.format(r.hours)} h ese año</em>`
      : `<b>${r.year}</b> «${esc(r.album)}» — ${esc(r.artist)}<em>BAJA EL BRAZO PARA ESCUCHAR</em>`;
  }

  /* ---------------------------------------------------------- arrastrar */
  function bindDrag(disc) {
    let sx, sy, moved = false, ghostRect;
    disc.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      if (disc === current && playing) return;   // no se arranca un disco que suena
      e.preventDefault();
      disc.setPointerCapture(e.pointerId);
      sx = e.clientX; sy = e.clientY; moved = false;
      ghostRect = disc.getBoundingClientRect();
      disc.classList.add('dragging');
    });
    disc.addEventListener('pointermove', e => {
      if (!disc.classList.contains('dragging')) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      disc.style.transform = `translate(${dx}px,${dy}px)${disc === current ? '' : ' scale(1.08)'}`;
      platter.classList.toggle('drop-hint', overPlatter(e) && disc !== current);
    });
    const end = e => {
      if (!disc.classList.contains('dragging')) return;
      disc.classList.remove('dragging');
      platter.classList.remove('drop-hint');
      if (!moved) { disc.style.transform = ''; if (disc !== current) load(disc); return; }
      if (disc !== current && overPlatter(e)) { load(disc); return; }
      if (disc === current && !overPlatter(e)) {          // sacar el disco del plato
        current = null; deck.classList.remove('has-disc');
        slots[disc.dataset.i].prepend(disc); disc.classList.remove('on-platter'); describe();
      }
      disc.style.transition = 'transform .35s cubic-bezier(.2,.8,.2,1)';
      disc.style.transform = '';
      setTimeout(() => { disc.style.transition = ''; }, 360);
    };
    disc.addEventListener('pointerup', end);
    disc.addEventListener('pointercancel', end);
  }
  function overPlatter(e) {
    const r = platter.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    return Math.hypot(e.clientX - cx, e.clientY - cy) < r.width / 2;
  }

  /* ---------------------------------------------------------- brazo */
  const PIVOT = { x: 86, y: 14 }, PLAY_MIN = 14, PLAY_MAX = 30, PLAY_AT = 22;
  let angle = 0, playing = false;
  function setArm(a, fromDrag) {
    angle = Math.max(0, Math.min(PLAY_MAX, a));
    arm.setAttribute('transform', `rotate(${angle} ${PIVOT.x} ${PIVOT.y})`);
    const should = angle >= PLAY_MIN && !!current;
    if (should !== playing) {
      playing = should;
      arm.setAttribute('aria-pressed', String(playing));
      deck.classList.toggle('is-playing', playing);
      playing ? startSound() : stopSound();
      playing ? spotifyPlay() : spotifyPause();
      describe();
    }
    if (!fromDrag && angle >= PLAY_MIN && !current) { flashHint(); setTimeout(() => setArm(0), 250); }
  }
  function flashHint() {
    now.innerHTML = '<b>PRIMERO PON UN DISCO</b><em>ARRÁSTRALO DESDE LA CAJA</em>';
    deck.classList.add('nudge'); setTimeout(() => deck.classList.remove('nudge'), 600);
  }
  const svgPoint = e => {
    const r = armSvg.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100 };
  };
  let dragArm = false, armMoved = false;
  arm.addEventListener('pointerdown', e => { e.preventDefault(); dragArm = true; armMoved = false; arm.setPointerCapture(e.pointerId); deck.classList.add('arm-drag'); });
  arm.addEventListener('pointermove', e => {
    if (!dragArm) return;
    const p = svgPoint(e);
    // ángulo respecto a la vertical, sentido horario = hacia el plato
    const a = Math.atan2(PIVOT.x - p.x, p.y - PIVOT.y) * 180 / Math.PI;
    armMoved = true;
    setArm(a, true);
  });
  const armEnd = () => {
    if (!dragArm) return;
    dragArm = false; deck.classList.remove('arm-drag');
    if (!armMoved) { toggle(); return; }
    if (angle >= PLAY_MIN && !current) { flashHint(); setArm(0); }
    else if (angle < PLAY_MIN) setArm(0);
  };
  arm.addEventListener('pointerup', armEnd);
  arm.addEventListener('pointercancel', armEnd);
  arm.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  function toggle() { setArm(playing || angle >= PLAY_MIN ? 0 : PLAY_AT); }

  /* ---------------------------------------------------------- giro con inercia */
  let rot = 0, omega = 0, last = performance.now();
  const RPM_DEG = 200; // 33⅓ rpm = 200 grados por segundo
  (function tick(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    const target = playing ? (reduce ? 40 : RPM_DEG) : 0;
    omega += (target - omega) * Math.min(1, dt * (playing ? 2.2 : 1.4));
    if (Math.abs(omega) < .5 && !playing) omega = 0;
    rot = (rot + omega * dt) % 360;
    if (current && !current.classList.contains('dragging')) current.style.transform = `rotate(${rot}deg)`;
    requestAnimationFrame(tick);
  })(last);

  /* ---------------------------------------------------------- crujido sintetizado */
  let ctx, src, gain, soundOn = true;
  try { soundOn = localStorage.getItem('echoes-crackle') !== 'off'; } catch (e) {}
  const paintSound = () => { soundBtn.setAttribute('aria-pressed', String(soundOn)); soundBtn.textContent = `CRUJIDO · ${soundOn ? 'ON' : 'OFF'}`; };
  paintSound();
  soundBtn.addEventListener('click', () => {
    soundOn = !soundOn; paintSound();
    try { localStorage.setItem('echoes-crackle', soundOn ? 'on' : 'off'); } catch (e) {}
    soundOn && playing ? startSound() : stopSound();
  });
  function startSound() {
    if (!soundOn) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        let v = (Math.random() * 2 - 1) * 0.015;                     // siseo
        if (Math.random() < 0.0009) v += (Math.random() * 2 - 1) * 0.7; // chasquidos
        ch[i] = v;
      }
      stopSound();
      src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
      gain = ctx.createGain(); gain.gain.setValueAtTime(0, ctx.currentTime); gain.gain.linearRampToValueAtTime(.18, ctx.currentTime + .6); gain.gain.linearRampToValueAtTime(.05, ctx.currentTime + 2.5);
      src.connect(lp).connect(gain).connect(ctx.destination); src.start();
    } catch (e) { /* sin audio: la interacción sigue funcionando */ }
  }
  function stopSound() {
    if (!src || !ctx) return;
    const s = src, g = gain;
    try { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setValueAtTime(g.gain.value, ctx.currentTime); g.gain.linearRampToValueAtTime(0, ctx.currentTime + .35); s.stop(ctx.currentTime + .4); } catch (e) {}
    src = null;
  }

  /* ---------------------------------------------------------- Spotify */
  const embedSlot = document.getElementById('deck-embed-slot');
  let api = null, ctrl = null, ctrlUri = null, wantPlay = false, apiRequested = false, spPaused = true;
  function requestApi() {
    if (apiRequested) return; apiRequested = true;
    window.onSpotifyIframeApiReady = IFrameAPI => {
      api = IFrameAPI;
      const r = current ? records[current.dataset.i] : records[records.length - 1];
      api.createController(embedSlot, { uri: r.uri, width: '100%', height: 80 }, c => {
        ctrl = c; ctrlUri = r.uri;
        deck.classList.add('has-embed');
        c.addListener('playback_update', e => {
          const paused = e.data.isPaused;
          if (paused === spPaused) return;
          spPaused = paused;
          // Si se pausa o reproduce desde el propio reproductor, el brazo le sigue.
          if (paused && playing && e.data.position > 0) setArm(0);
          else if (!paused && !playing && current) setArm(PLAY_AT);
        });
        if (current && records[current.dataset.i].uri !== ctrlUri) spotifyLoad(records[current.dataset.i]);
        if (wantPlay) spotifyPlay();
      });
    };
    const sc = document.createElement('script');
    sc.src = 'https://open.spotify.com/embed/iframe-api/v1'; sc.async = true;
    sc.onerror = () => deck.classList.add('no-embed');
    document.head.appendChild(sc);
  }
  ['pointerenter', 'focusin', 'touchstart'].forEach(ev => deck.addEventListener(ev, requestApi, { once: true, passive: true }));
  function spotifyLoad(r) {
    if (!ctrl || !r.uri || r.uri === ctrlUri) return;
    ctrlUri = r.uri; spPaused = true;
    ctrl.loadUri(r.uri);
  }
  function spotifyPlay() {
    wantPlay = true;
    if (!ctrl) { requestApi(); return; }
    ctrl.play();
  }
  function spotifyPause() {
    wantPlay = false;
    if (ctrl && !spPaused) ctrl.pause();
  }

  // Estado inicial: el disco más reciente en el plato, parado.
  load(crate.querySelectorAll('.vinyl')[records.length - 1]);
})();
