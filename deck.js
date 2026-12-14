/* Sala de escucha — tocadiscos vintage (v1.2) — ECHOES OF WHO I WAS
   - Un disco por año: el álbum que más escuché (data/echoes-data.js → spotify.albums).
   - Caja de fundas con portada (covers.js). Saca un disco arrastrándolo al plato o pulsándolo.
   - Brazo en S: bájalo sobre el disco para reproducir, súbelo para parar. START/STOP hace lo mismo.
   - Estroboscopio: los puntos del borde parecen quietos a 33⅓ exactas; con el pitch, derivan.
   - Música real: reproductor oficial de Spotify (Embed iFrame API), canción más escuchada del disco.
     Notas (foro de Spotify for Developers): play() justo después de loadUri() falla si la canción no ha
     cargado, y un play() fuera del gesto del usuario puede bloquearse; por eso se precarga, se espera a
     'ready' y, si el navegador bloquea el sonido, se pide pulsar ▶ en el reproductor una vez.
   - Crujido de vinilo sintetizado (Web Audio) con botón ON/OFF.
   - El disco gigante de la portada gira más rápido mientras suena. */
(() => {
  const D = window.ECHOES_DATA;
  const deck = document.getElementById('deck');
  if (!D || !deck) return;
  const C = window.EchoesCovers;
  const $ = id => document.getElementById(id);
  const platter = $('platter'), spin = $('tt-spin'), strobe = $('tt-strobe'), crate = $('crate');
  const arm = $('tonearm'), armSvg = arm.ownerSVGElement, now = $('deck-now');
  const startBtn = $('tt-start'), pitch = $('tt-pitch'), pitchV = $('tt-pitch-v'), soundBtn = $('deck-sound');
  const needle = $('vu-needle'), peak = $('vu-peak'), heroRec = $('hero-record');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nf1 = new Intl.NumberFormat('ca-ES', { maximumFractionDigits: 1 });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const seen = new Set();
  const records = D.spotify.albums.filter(a => !seen.has(a.year) && seen.add(a.year));
  window.EchoesDeck = { records, load: i => load(i) };

  /* ---------------------------------------------------------- vúmetro: marcas */
  const ticks = $('vu-ticks');
  if (ticks) for (let i = 0; i <= 10; i++) {
    const a = (-60 + i * 12) * Math.PI / 180, r1 = 80, r2 = i % 5 === 0 ? 68 : 73;
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    l.setAttribute('x1', 100 + r1 * Math.sin(a)); l.setAttribute('y1', 104 - r1 * Math.cos(a));
    l.setAttribute('x2', 100 + r2 * Math.sin(a)); l.setAttribute('y2', 104 - r2 * Math.cos(a));
    if (i >= 8) l.setAttribute('class', 'hot');
    ticks.appendChild(l);
  }

  /* ---------------------------------------------------------- disco del plato */
  const vinyl = document.createElement('div');
  vinyl.className = 'tt-record';
  vinyl.innerHTML = '<span class="v-grooves"></span><span class="v-label"><span class="v-art"></span><b></b></span><span class="v-hole"></span>';
  const vArt = vinyl.querySelector('.v-art'), vYear = vinyl.querySelector('.v-label b');

  /* ---------------------------------------------------------- caja de fundas */
  const sleeves = records.map((r, i) => {
    const s = document.createElement('button');
    s.type = 'button'; s.className = 'sleeve'; s.dataset.i = i;
    s.setAttribute('role', 'listitem');
    s.setAttribute('aria-label', `${r.year}: «${r.album}», de ${r.artist}. Posa’l al plat.`);
    s.innerHTML = `<span class="sl-disc"><span class="v-grooves"></span></span><span class="sl-slab"><span class="sl-vinyl"><span class="sl-spin"><span class="v-grooves"></span><span class="sl-cover"></span><span class="sl-hole"></span></span><span class="sl-sheen"></span></span></span><span class="sl-meta"><span><b>${esc(r.album)}</b> ${esc(r.artist)}</span><u>${r.year}</u></span>`;
    C && C.paint(s.querySelector('.sl-cover'), r);
    crate.appendChild(s);
    bindDrag(s, i);
    return s;
  });

  /* ---------------------------------------------------------- v6.3 · la col·lecció: discos apilats en perspectiva.
     Els de dalt pengen cap avall i els de baix s'aixequen, com si els miressis des del mig de la pila. */
  function layoutStack() {
    if (!crate.classList.contains('stack')) return;
    // v6.5: tots els vinils amb la mateixa inclinació i la barra just a sobre del seu disc: es llegeix com una pila
    const n = sleeves.length, plinth = deck.querySelector('.tt-plinth'), A = 76, BAR = 24, GAP = 10;
    const avail = innerWidth < 900 ? Math.min(760, innerWidth * 1.7) : Math.max(360, (plinth ? plinth.getBoundingClientRect().height : 600) * 1.18);
    const c = Math.cos(A * Math.PI / 180);
    const W = Math.max(170, Math.min(crate.clientWidth * 0.92, innerWidth < 900 ? 300 : 420, (avail - n * (BAR + GAP)) / (n * c)));
    crate.style.setProperty('--w', W.toFixed(0) + 'px');
    sleeves.forEach(s => {
      s.classList.remove('down');
      s.style.setProperty('--a', A + 'deg');
      s.style.setProperty('--h', (c * W).toFixed(1) + 'px');
      s.style.zIndex = '';
    });
  }
  layoutStack(); addEventListener('resize', layoutStack); setTimeout(layoutStack, 400);

  let current = -1;
  function load(i) {
    if (i === current) return;
    if (playing) setArm(0);
    current = i;
    sleeves.forEach((s, k) => s.classList.toggle('out', k === i));
    const r = records[i];
    vYear.textContent = r.year;
    if (C) C.paint(vArt, r, `<span class="v-fallback">${esc(r.album)}</span>`);
    if (!vinyl.isConnected) spin.appendChild(vinyl);
    vinyl.classList.remove('drop'); void vinyl.offsetWidth; vinyl.classList.add('drop');
    deck.classList.add('has-disc');
    spotifyLoad(r);
    describe();
  }
  function unload() {
    if (current < 0) return;
    if (playing) setArm(0);
    sleeves[current].classList.remove('out');
    current = -1; vinyl.remove(); deck.classList.remove('has-disc'); describe();
  }
  // v6.5: sense repetir el que ja diu la barra de la col·lecció ni el reproductor de Spotify
  const yInfo = Object.fromEntries((D.spotify.years || []).map(y => [y.year, y]));
  function describe() {
    if (current < 0) { now.innerHTML = '<b>EL PLAT ÉS BUIT</b>'; return; }
    const r = records[current], Y = yInfo[r.year] || {};
    const facts = `${Y.hours ? `${Math.round(Y.hours).toLocaleString('ca-ES')} H DE MÚSICA` : ''}${Y.topTrack ? ` · LA CANÇÓ DE L’ANY: «${esc(Y.topTrack.name)}»` : ''}`;
    now.innerHTML = `${playing ? '<span class="now-dot"></span><b>SONA</b> ' : ''}<b>${r.year}</b> ${facts}`;
  }

  /* ---------------------------------------------------------- arrastrar fundas (con disco fantasma) */
  function overPlatter(x, y) {
    const r = platter.getBoundingClientRect();
    return Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)) < r.width / 2;
  }
  function bindDrag(s, i) {
    let ghost = null, sx = 0, sy = 0, moved = false, down = false;
    s.addEventListener('pointerdown', e => {
      if (e.button !== 0 || i === current) return;
      e.preventDefault(); s.setPointerCapture(e.pointerId);
      sx = e.clientX; sy = e.clientY; moved = false; down = true;
    });
    s.addEventListener('pointermove', e => {
      if (!down) return;
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 6) {
        moved = true;
        const d = s.querySelector('.sl-disc').getBoundingClientRect();
        ghost = document.createElement('div');
        ghost.className = 'tt-ghost';
        ghost.style.width = ghost.style.height = Math.max(d.width, 120) + 'px';
        ghost.innerHTML = '<span class="v-grooves"></span><span class="v-label"><span class="v-art"></span></span>';
        const art = s.querySelector('.sl-cover img'); if (art) ghost.querySelector('.v-art').appendChild(art.cloneNode());
        document.body.appendChild(ghost);
        s.classList.add('lifting');
      }
      if (ghost) {
        ghost.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%) rotate(${(e.clientX - sx) / 6}deg)`;
        platter.classList.toggle('drop-hint', overPlatter(e.clientX, e.clientY));
      }
    });
    const finish = (e, cancelled) => {
      if (!down) return; down = false;
      platter.classList.remove('drop-hint'); s.classList.remove('lifting');
      if (ghost) { ghost.remove(); ghost = null; }
      if (!cancelled && (!moved || overPlatter(e.clientX, e.clientY))) load(i);
    };
    s.addEventListener('pointerup', e => finish(e, false));
    s.addEventListener('pointercancel', e => finish(e, true));
    s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); load(i); } });
  }
  // Sacar el disco del plato arrastrándolo fuera (solo parado)
  vinyl.addEventListener('pointerdown', e => {
    if (playing) return;
    e.preventDefault(); vinyl.setPointerCapture(e.pointerId);
    const sx = e.clientX, sy = e.clientY;
    const move = ev => { vinyl.style.translate = `${ev.clientX - sx}px ${ev.clientY - sy}px`; };
    const up = ev => {
      vinyl.removeEventListener('pointermove', move); vinyl.removeEventListener('pointerup', up);
      vinyl.style.translate = '';
      if (!overPlatter(ev.clientX, ev.clientY)) unload();
    };
    vinyl.addEventListener('pointermove', move); vinyl.addEventListener('pointerup', up);
  });

  /* ---------------------------------------------------------- brazo */
  const PIVOT = { x: 112, y: 18 }, PLAY_MIN = 27, PLAY_AT = 31, PLAY_MAX = 42;
  let angle = 0, playing = false;
  function setArm(a, fromDrag) {
    angle = Math.max(0, Math.min(PLAY_MAX, a));
    arm.setAttribute('transform', `rotate(${angle} ${PIVOT.x} ${PIVOT.y})`);
    const should = angle >= PLAY_MIN && current >= 0;
    if (should !== playing) {
      playing = should;
      arm.setAttribute('aria-pressed', String(playing));
      startBtn.setAttribute('aria-pressed', String(playing));
      deck.classList.toggle('is-playing', playing);
      heroRec && heroRec.classList.toggle('is-playing', playing);
      playing ? startSound() : stopSound();
      playing ? spotifyPlay() : spotifyPause();
      describe();
    }
    if (!fromDrag && angle >= PLAY_MIN && current < 0) { hint(); setTimeout(() => setArm(0), 260); }
  }
  function hint() {
    now.innerHTML = '<b>PRIMER, UN DISC</b><em>ARROSSEGA’L DES DE LA CAIXA O PREM-LO</em>';
    crate.classList.remove('nudge'); void crate.offsetWidth; crate.classList.add('nudge');
  }
  const svgPoint = e => { const r = armSvg.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * 142, y: (e.clientY - r.top) / r.height * 100 }; };
  let dragArm = false, armMoved = false;
  arm.addEventListener('pointerdown', e => { e.preventDefault(); dragArm = true; armMoved = false; arm.setPointerCapture(e.pointerId); deck.classList.add('arm-drag'); });
  arm.addEventListener('pointermove', e => {
    if (!dragArm) return;
    const p = svgPoint(e); armMoved = true;
    setArm(Math.atan2(PIVOT.x - p.x, p.y - PIVOT.y) * 180 / Math.PI, true);
  });
  const armEnd = () => {
    if (!dragArm) return;
    dragArm = false; deck.classList.remove('arm-drag');
    if (!armMoved) { toggle(); return; }
    if (angle >= PLAY_MIN && current < 0) { hint(); setArm(0); }
    else if (angle < PLAY_MIN) setArm(0);
  };
  arm.addEventListener('pointerup', armEnd);
  arm.addEventListener('pointercancel', armEnd);
  arm.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  function toggle() { setArm(playing || angle >= PLAY_MIN ? 0 : PLAY_AT); }
  startBtn.addEventListener('click', toggle);

  /* ---------------------------------------------------------- pitch */
  let pitchPct = 0;
  pitch.addEventListener('input', () => { pitchPct = +pitch.value; pitchV.textContent = (pitchPct > 0 ? '+' : '') + pitchPct.toFixed(1); deck.classList.toggle('pitch-off', Math.abs(pitchPct) > .05); });
  pitch.addEventListener('dblclick', () => { pitch.value = 0; pitch.dispatchEvent(new Event('input')); });

  /* ---------------------------------------------------------- giro, estroboscopio y vúmetro */
  let rot = 0, omega = 0, strobeRot = 0, last = performance.now(), vu = 0, vuT = 0, heroRot = 0, vuCur = 0;
  const RPM_DEG = 200; // 33⅓ rpm = 200 grados por segundo
  (function tick(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    const target = playing ? (reduce ? 40 : RPM_DEG * (1 + pitchPct / 100)) : 0;
    omega += (target - omega) * Math.min(1, dt * (playing ? 1.6 : 0.9));
    if (Math.abs(omega) < .3 && !playing) omega = 0;
    rot = (rot + omega * dt) % 360;
    spin.style.transform = `rotate(${rot}deg)`;
    // Estroboscopio: a velocidad exacta los puntos «se congelan»; si no, derivan en proporción.
    const drift = playing ? (omega - RPM_DEG) * 0.35 : omega;
    strobeRot = (strobeRot + drift * dt) % 360;
    strobe.style.transform = `rotate(${strobeRot}deg)`;
    // Vúmetro con la inercia de un medidor analógico
    vuT -= dt;
    if (vuT <= 0) { vuT = .08 + Math.random() * .12; vu = playing ? .45 + Math.random() * .5 : 0; }
    vuCur += (vu - vuCur) * Math.min(1, dt * (playing ? 9 : 3));
    if (needle) needle.setAttribute('transform', `rotate(${-60 + vuCur * 120} 100 104)`);
    if (peak) peak.classList.toggle('on', vuCur > .86);
    // v6.3: la col·lecció «respira» amb la música: el disc que sona brilla
    if (crate) crate.style.setProperty('--vu', vuCur.toFixed(3));
    // Disco gigante de la portada
    if (heroRec && !reduce) { heroRot = (heroRot + (playing ? 60 : 5) * dt) % 360; heroRec.style.setProperty('--hr', heroRot + 'deg'); }
    requestAnimationFrame(tick);
  })(last);

  /* ---------------------------------------------------------- reflejo del disco de la portada */
  if (heroRec) {
    heroRec.addEventListener('pointermove', e => {
      const r = heroRec.querySelector('.hr-disc').getBoundingClientRect();
      const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI + 90;
      heroRec.style.setProperty('--sheen', a + 'deg');
    });
  }

  /* ---------------------------------------------------------- crujido sintetizado */
  let ctx, src, gain, soundOn = true;
  try { soundOn = localStorage.getItem('echoes-crackle') !== 'off'; } catch (e) {}
  const paintSound = () => { soundBtn.setAttribute('aria-pressed', String(soundOn)); soundBtn.textContent = `CRUIXIT · ${soundOn ? 'ON' : 'OFF'}`; };
  paintSound();
  soundBtn.addEventListener('click', () => {
    soundOn = !soundOn; paintSound();
    try { localStorage.setItem('echoes-crackle', soundOn ? 'on' : 'off'); } catch (e) {}
    soundOn && playing ? startSound() : stopSound();
  });
  deck.addEventListener('pointerdown', () => {
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) {}
  }, { passive: true });
  function startSound() {
    if (!soundOn) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        let v = (Math.random() * 2 - 1) * 0.015;
        if (Math.random() < 0.0009) v += (Math.random() * 2 - 1) * 0.7;
        ch[i] = v;
      }
      stopSound();
      src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
      gain = ctx.createGain(); gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(.18, ctx.currentTime + .6); gain.gain.linearRampToValueAtTime(.05, ctx.currentTime + 2.5);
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
  const listen = deck.closest('.listen');
  const embedBox = $('deck-embed'), embedSlot = $('deck-embed-slot');
  const DEBUG = /[?&]debug/.test(location.search);
  const log = (...a) => { if (DEBUG) console.info('[deck]', ...a); };
  let ctrl = null, ctrlUri = null, fresh = true, spReady = false, spPaused = true, spPos = 0, wantPlay = false, apiRequested = false, watchdog;
  function requestApi() {
    if (apiRequested) return; apiRequested = true;
    log('cargando iFrame API');
    window.onSpotifyIframeApiReady = IFrameAPI => {
      const r = current >= 0 ? records[current] : records[records.length - 1];
      IFrameAPI.createController(embedSlot, { uri: r.uri, width: '100%', height: 80 }, c => {
        ctrl = c; ctrlUri = r.uri;
        listen.classList.add('has-embed');
        const ifr = embedBox.querySelector('iframe');
        if (ifr && !/autoplay/.test(ifr.getAttribute('allow') || '')) ifr.setAttribute('allow', 'autoplay; encrypted-media; clipboard-write');
        c.addListener('ready', () => {
          spReady = true; log('ready', ctrlUri);
          if (current >= 0 && records[current].uri !== ctrlUri) spotifyLoad(records[current]);
          else if (wantPlay) spotifyPlay();
        });
        c.addListener('playback_update', e => {
          const paused = e.data.isPaused; spPos = e.data.position || 0;
          if (paused === spPaused) return;
          spPaused = paused; log('playback_update', paused ? 'pausa' : 'suena', spPos);
          if (!paused) { clearTimeout(watchdog); embedBox.classList.remove('needs-tap'); }
          if (paused && playing && spPos > 0) setArm(0);
          else if (!paused && !playing && current >= 0) setArm(PLAY_AT);
        });
      });
    };
    const sc = document.createElement('script');
    sc.src = 'https://open.spotify.com/embed/iframe-api/v1'; sc.async = true;
    sc.onerror = () => { deck.classList.add('no-embed'); log('no se pudo cargar Spotify'); };
    document.head.appendChild(sc);
  }
  // Precarga cuando la sala de escucha se acerca a la pantalla (o al tocar el tocadiscos).
  if ('IntersectionObserver' in window) {
    const preIo = new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { requestApi(); o.disconnect(); } }, { rootMargin: '400px 0px' });
    preIo.observe(listen);
  }
  ['pointerenter', 'focusin', 'touchstart'].forEach(ev => deck.addEventListener(ev, requestApi, { once: true, passive: true }));
  heroRec && heroRec.addEventListener('click', requestApi);

  function spotifyLoad(r) {
    if (!ctrl || !r.uri || r.uri === ctrlUri) return;
    ctrlUri = r.uri; spReady = false; spPaused = true; spPos = 0; fresh = true;
    log('loadUri', r.uri);
    ctrl.loadUri(r.uri);
  }
  function spotifyPlay() {
    wantPlay = true;
    if (!ctrl) { requestApi(); return; }
    if (!spReady) { log('esperando ready'); return; }
    wantPlay = false;
    log(fresh ? 'play' : 'resume');
    fresh ? ctrl.play() : ctrl.resume();
    fresh = false;
    clearTimeout(watchdog);
    watchdog = setTimeout(() => {
      if (playing && spPaused) {
        embedBox.classList.add('needs-tap');
        now.innerHTML = '<b>PREM ▶ AL REPRODUCTOR</b><em>EL NAVEGADOR DEMANA UN CLIC DIRECTE LA PRIMERA VEGADA</em>';
        log('bloqueado por el navegador: se pide clic en el reproductor');
      }
    }, 2500);
  }
  function spotifyPause() {
    wantPlay = false; clearTimeout(watchdog); embedBox.classList.remove('needs-tap');
    if (ctrl && !spPaused) ctrl.pause();
  }

  // Estado inicial: el disco más reciente en el plato, parado.
  load(records.length - 1);
})();
