/* So de la web (v6.3) — ECHOES OF WHO I WAS
   Música ambient generada en directe amb Web Audio (no és cap cançó ni cap arxiu: són acords lents,
   notes soltes i aire, sintetitzats al navegador) i un «ding» celestial quan el cursor passa per una estrella.
   · Els navegadors no deixen sonar res fins que la persona toca la pàgina: el so s'activa al primer clic o tecla.
   · Controls a la cantonada (capçalera): música sí/no, volum i silenci. Es recorda a localStorage.
   · Quan el tocadiscos sona (Spotify), la música ambient baixa fins a callar, i torna quan s'atura.
   · L'altura del ding depèn de l'altura de l'estrella al cel; el panorama, de la seva posició. */
(() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  const $ = id => document.getElementById(id);
  const ui = { box: $('snd'), play: $('snd-play'), vol: $('snd-vol'), mute: $('snd-mute'), hint: $('snd-hint') };
  if (!AC || !ui.box) { ui.box && (ui.box.hidden = true); return; }

  const store = { get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
                  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  let musicOn = store.get('echoes-music', 'on') !== 'off';
  let muted = store.get('echoes-mute', 'off') === 'on';
  let volume = +store.get('echoes-vol', '0.6');
  ui.vol.value = volume;

  let ctx = null, master, musicBus, fxBus, reverb, started = false, duck = 1;

  /* reverberació: resposta d'impuls de soroll que s'apaga (un espai gran, fosc) */
  const makeReverb = (sec = 5.5) => {
    const len = ctx.sampleRate * sec, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    const cv = ctx.createConvolver(); cv.buffer = buf; return cv;
  };

  const init = () => {
    if (ctx) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    reverb = makeReverb(); const wet = ctx.createGain(); wet.gain.value = 0.55; reverb.connect(wet).connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; lp.Q.value = 0.3;
    musicBus.connect(lp); lp.connect(master); lp.connect(reverb);
    fxBus = ctx.createGain(); fxBus.gain.value = 0.9; fxBus.connect(master); fxBus.connect(reverb);
  };

  /* ------------------------------------------------ música ambient */
  // progressió lenta en Re: Dmaj9 · Bm11 · Gmaj7 · A6sus (freqüències en MIDI)
  const CHORDS = [[50, 57, 62, 66, 69, 76], [47, 54, 62, 64, 69, 74], [43, 50, 59, 62, 66, 74], [45, 52, 59, 62, 64, 71]];
  const PENTA = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86];          // Re major pentatònica
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  let chordI = 0, chordTimer = null, noteTimer = null, voices = [];

  const pad = (notes, t0, dur) => {
    notes.forEach((m, k) => {
      [-6, 6].forEach(det => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = k < 2 ? 'sine' : 'triangle'; o.frequency.value = hz(m); o.detune.value = det + (Math.random() * 4 - 2);
        const peak = (k < 2 ? 0.05 : 0.026) / (1 + k * 0.15);
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(peak, t0 + dur * 0.35);
        g.gain.linearRampToValueAtTime(peak * 0.8, t0 + dur * 0.75); g.gain.linearRampToValueAtTime(0, t0 + dur + 3);
        o.connect(g).connect(musicBus); o.start(t0); o.stop(t0 + dur + 3.2);
      });
    });
  };
  const pluck = (m, t0, vol = 0.05, bus = musicBus) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.5);
    o.connect(g).connect(bus); o.start(t0); o.stop(t0 + 3.6);
  };
  const nextChord = () => {
    const dur = 9;
    pad(CHORDS[chordI % CHORDS.length], ctx.currentTime + 0.05, dur);
    chordI++;
    chordTimer = setTimeout(nextChord, dur * 1000);
  };
  const nextNote = () => {
    pluck(PENTA[Math.floor(Math.random() * PENTA.length)], ctx.currentTime + 0.05, 0.03 + Math.random() * 0.03);
    noteTimer = setTimeout(nextNote, 1800 + Math.random() * 4200);
  };
  const startMusic = () => { if (chordTimer) return; nextChord(); noteTimer = setTimeout(nextNote, 2500); };
  const stopMusic = () => { clearTimeout(chordTimer); clearTimeout(noteTimer); chordTimer = noteTimer = null; };

  /* ------------------------------------------------ nivells */
  const apply = (fast) => {
    if (!ctx) return;
    const t = ctx.currentTime, tc = fast ? 0.15 : 1.2;
    master.gain.setTargetAtTime(muted ? 0 : volume * 0.9, t, tc);
    musicBus.gain.setTargetAtTime(musicOn ? 0.9 * duck : 0, t, fast ? 0.3 : 1.6);
    if (musicOn && duck > 0.05) startMusic();
    else if (!musicOn) setTimeout(() => { if (!musicOn) stopMusic(); }, 4000);
    paint();
  };

  const paint = () => {
    ui.play.setAttribute('aria-pressed', String(musicOn));
    ui.play.querySelector('span').textContent = musicOn ? 'MÚSICA' : 'MÚSICA · OFF';
    ui.mute.setAttribute('aria-pressed', String(muted));
    ui.mute.setAttribute('aria-label', muted ? 'Activa el so' : 'Silencia el so');
    ui.box.classList.toggle('muted', muted);
    ui.box.classList.toggle('live', started && !muted);
    ui.vol.style.setProperty('--v', (volume * 100).toFixed(0) + '%');
  };

  /* ------------------------------------------------ primer contacte: el navegador ja deixa sonar */
  const start = () => {
    if (started) return;
    init(); ctx.resume(); started = true;
    apply(); hint(null);
    ['pointerdown', 'keydown', 'touchstart'].forEach(ev => removeEventListener(ev, start, true));
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, start, { capture: true, passive: true }));

  ui.play.addEventListener('click', () => { musicOn = !musicOn; store.set('echoes-music', musicOn ? 'on' : 'off'); if (musicOn && muted) { muted = false; store.set('echoes-mute', 'off'); } start(); apply(); });
  ui.mute.addEventListener('click', () => { muted = !muted; store.set('echoes-mute', muted ? 'on' : 'off'); start(); apply(true); });
  ui.vol.addEventListener('input', () => { volume = +ui.vol.value; store.set('echoes-vol', String(volume)); if (muted && volume > 0) { muted = false; store.set('echoes-mute', 'off'); } start(); apply(true); });

  /* quan la pestanya s'amaga, silenci */
  document.addEventListener('visibilitychange', () => { if (!ctx) return; document.hidden ? ctx.suspend() : ctx.resume(); });

  /* el tocadiscos té prioritat: quan sona, la música ambient baixa */
  const deck = $('deck');
  if (deck) new MutationObserver(() => {
    const d = deck.classList.contains('is-playing') ? 0 : 1;
    if (d !== duck) { duck = d; apply(); if (d === 0) hint('LA MÚSICA CALLA MENTRE SONA EL TOCADISCOS', 4500); }
  }).observe(deck, { attributes: true, attributeFilter: ['class'] });

  /* ------------------------------------------------ ding celestial */
  let lastDing = 0;
  const ding = (yFrac = 0.5, xFrac = 0.5, soft = false) => {
    if (!started || muted || !ctx) return;
    const now = performance.now(); if (now - lastDing < 60) return; lastDing = now;
    const idx = Math.max(0, Math.min(PENTA.length - 1, Math.round((1 - yFrac) * (PENTA.length - 1))));
    const f0 = hz(PENTA[idx] + 12), t0 = ctx.currentTime + 0.01;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const out = ctx.createGain(); out.gain.value = soft ? 0.5 : 1;
    if (pan) { pan.pan.value = (xFrac - 0.5) * 1.4; out.connect(pan).connect(fxBus); } else out.connect(fxBus);
    // campana: parcials inharmònics, cada un s'apaga al seu ritme
    [[1, 0.09, 2.6], [2.01, 0.04, 1.8], [2.76, 0.03, 1.3], [5.4, 0.012, 0.7], [8.93, 0.006, 0.4]].forEach(([r, a, d]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f0 * r;
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(a, t0 + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(g).connect(out); o.start(t0); o.stop(t0 + d + 0.05);
    });
  };

  /* ------------------------------------------------ indicacions petites */
  let hintTimer = null;
  const hint = (txt, ms = 5000) => {
    clearTimeout(hintTimer);
    if (!txt) { ui.hint.classList.remove('on'); return; }
    ui.hint.textContent = txt; ui.hint.classList.add('on');
    if (ms) hintTimer = setTimeout(() => ui.hint.classList.remove('on'), ms);
  };
  // abans del primer clic: com activar el so
  setTimeout(() => { if (!started) hint('CLICA ON VULGUIS PER ACTIVAR EL SO ♪', 0); }, 1800);
  // al cel: passa el cursor per les estrelles (un cop)
  let skyHinted = false;
  const sky = $('top');
  if (sky) sky.addEventListener('pointerenter', () => { if (started && !skyHinted) { skyHinted = true; hint('PASSA EL CURSOR PER LES ESTRELLES ✶', 4500); } });

  window.EchoesSound = { ding, start, get on() { return started && !muted; } };
  paint();
})();
