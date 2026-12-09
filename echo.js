/* Tu eco — ECHOES OF WHO I WAS (v1.4)
   La web pasa el turno al visitante: elige el año en que empieza su archivo y responde a tres fragmentos.
   Con eso se dibuja su propio disco (canvas), que puede guardar como imagen o convertir en una cápsula
   del tiempo (.ics) para releer dentro de un año. Nada sale de su navegador: se guarda solo en su
   localStorage y puede borrarse. */
(() => {
  const box = document.getElementById('my-echo');
  if (!box) return;
  const KEY = 'echoes-tu-eco';
  const canvas = document.getElementById('echo-canvas');
  const ctx = canvas.getContext('2d');
  const chips = document.getElementById('yy-chips');
  const inputs = [...document.querySelectorAll('.q-input')];
  const copy = document.getElementById('me-copy');
  const now = new Date().getFullYear();
  let state = { year: null, cancion: '', imagen: '', algoritmo: '' };
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  /* ------------------------------------------------ años */
  for (let y = 2006; y <= now; y++) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = y; b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(state.year === y));
    b.addEventListener('click', () => { state.year = state.year === y ? null : y; save(); paintChips(); draw(); });
    chips.appendChild(b);
  }
  function paintChips() {
    [...chips.children].forEach(b => b.setAttribute('aria-checked', String(+b.textContent === state.year)));
    const on = chips.querySelector('[aria-checked="true"]');
    if (on) on.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }

  /* ------------------------------------------------ respuestas: de desenfocadas a nítidas */
  inputs.forEach(inp => {
    const key = inp.closest('.q-card').dataset.key;
    inp.value = state[key] || '';
    const focus = () => {
      // Cuanto más escribes, más vuelve el recuerdo: el texto se enfoca hasta quedar nítido.
      const f = Math.min(1, inp.value.length / 14);
      inp.style.setProperty('--f', f.toFixed(2));
      inp.closest('.q-card').classList.toggle('answered', inp.value.trim().length > 0);
    };
    focus();
    inp.addEventListener('input', () => { state[key] = inp.value; save(); focus(); draw(); });
  });

  /* ------------------------------------------------ el disco */
  const W = 1080, C = W / 2;
  const dark = () => document.documentElement.dataset.theme === 'dark';
  function wrap(text, maxW, font) {
    ctx.font = font;
    const words = text.split(/\s+/); const lines = []; let cur = '';
    words.forEach(w => { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
    if (cur) lines.push(cur);
    return lines;
  }
  function draw() {
    const answers = [['LO QUE ESCUCHO', state.cancion], ['LO QUE GUARDO', state.imagen], ['LO QUE ME MUESTRAN', state.algoritmo]];
    const filled = answers.filter(a => a[1].trim()).length + (state.year ? 1 : 0);
    const bg = dark() ? '#141414' : '#F2F1EC', ink = dark() ? '#F1F1ED' : '#111111';
    ctx.clearRect(0, 0, W, W);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, W);
    // funda: marco fino y título
    ctx.strokeStyle = ink; ctx.globalAlpha = .35; ctx.lineWidth = 1.5; ctx.strokeRect(40, 40, W - 80, W - 80); ctx.globalAlpha = 1;
    ctx.fillStyle = ink; ctx.font = '500 20px "DM Mono", monospace'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('MI ECO', 76, 96);
    ctx.textAlign = 'right'; ctx.fillText(`${state.year || '····'} — ${now}`, W - 76, 96); ctx.textAlign = 'left';
    // vinilo
    const R = 360, cy = C + 30;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    ctx.beginPath(); ctx.arc(C, cy, R, 0, Math.PI * 2); ctx.fillStyle = '#0c0c0c'; ctx.fill(); ctx.restore();
    for (let r = R * .38; r < R * .97; r += 5) { ctx.beginPath(); ctx.arc(C, cy, r, 0, Math.PI * 2); ctx.strokeStyle = r % 2 ? '#1d1d1d' : '#151515'; ctx.lineWidth = 2; ctx.stroke(); }
    // luz: reflejo blanco que crece con cada respuesta
    const glow = ctx.createConicGradient ? ctx.createConicGradient(-0.6, C, cy) : null;
    if (glow) {
      const a = .05 + filled * .035;
      glow.addColorStop(0, 'rgba(255,255,255,0)'); glow.addColorStop(.06, `rgba(255,255,255,${a})`); glow.addColorStop(.14, 'rgba(255,255,255,0)');
      glow.addColorStop(.5, 'rgba(255,255,255,0)'); glow.addColorStop(.56, `rgba(255,255,255,${a * .8})`); glow.addColorStop(.64, 'rgba(255,255,255,0)');
      ctx.beginPath(); ctx.arc(C, cy, R * .97, 0, Math.PI * 2); ctx.fillStyle = glow; ctx.fill();
    }
    // respuestas grabadas en los surcos (texto en arco)
    answers.forEach(([label, txt], i) => {
      const t = (txt.trim() || '· · ·').toUpperCase();
      const rr = R * (.9 - i * .14);
      arcText(`${label}: ${t}`, C, cy, rr, -Math.PI / 2 - 1.15, txt.trim() ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.25)', '500 19px "DM Mono", monospace');
    });
    // etiqueta
    ctx.beginPath(); ctx.arc(C, cy, R * .33, 0, Math.PI * 2); ctx.fillStyle = '#E9E8E3'; ctx.fill();
    ctx.fillStyle = '#111'; ctx.textAlign = 'center';
    ctx.font = 'italic 500 64px "Playfair Display", serif'; ctx.fillText(state.year ? String(state.year) : '¿?', C, cy - 6);
    ctx.font = '500 15px "DM Mono", monospace'; ctx.fillText('SIDE A · QUIEN FUI', C, cy + 34);
    ctx.font = '500 13px "DM Mono", monospace'; ctx.fillText(`SIDE B · QUIEN SOY · ${now}`, C, cy + 58);
    ctx.beginPath(); ctx.arc(C, cy, 7, 0, Math.PI * 2); ctx.fillStyle = bg; ctx.fill();
    // pie
    ctx.fillStyle = ink; ctx.globalAlpha = .6; ctx.font = '500 16px "DM Mono", monospace';
    ctx.fillText('ECHOES OF WHO I WAS · ANAZZZHANG.GITHUB.IO/PROYECTO-PERSONAL-WEB-ELISAVA', C, W - 64);
    ctx.globalAlpha = 1; ctx.textAlign = 'left';
    // texto lateral
    copy.textContent = filled === 0
      ? 'Responde a los fragmentos y tu disco irá apareciendo: el año en que empieza tu archivo en la etiqueta y tus respuestas grabadas en los surcos.'
      : filled < 4 ? `Tu disco va apareciendo: ${filled} de 4 huellas. Cada respuesta enciende un poco más la luz.`
      : 'Tu disco está completo. Guárdalo, o envíatelo al futuro: dentro de un año quizá ya no te reconozcas del todo en él.';
    box.classList.toggle('complete', filled === 4);
  }
  function arcText(str, cx, cy, r, start, color, font) {
    ctx.save(); ctx.font = font; ctx.fillStyle = color; ctx.textAlign = 'center';
    let a = start;
    for (const ch of str) {
      const w = ctx.measureText(ch).width + 1.5;
      a += (w / 2) / r;
      ctx.save(); ctx.translate(cx + r * Math.cos(a), cy + r * Math.sin(a)); ctx.rotate(a + Math.PI / 2); ctx.fillText(ch, 0, 0); ctx.restore();
      a += (w / 2) / r;
      if (a > start + Math.PI * 1.9) break;
    }
    ctx.restore();
  }

  /* ------------------------------------------------ guardar imagen */
  document.getElementById('me-download').addEventListener('click', () => {
    canvas.toBlob(b => {
      if (!b) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = `mi-eco-${state.year || 'archivo'}.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, 'image/png');
  });

  /* ------------------------------------------------ cápsula del tiempo (.ics) */
  document.getElementById('me-capsule').addEventListener('click', () => {
    const d = new Date(); d.setFullYear(d.getFullYear() + 1);
    const ymd = x => `${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, '0')}${String(x.getDate()).padStart(2, '0')}`;
    const end = new Date(d); end.setDate(end.getDate() + 1);
    const esc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const body = [
      `Hace un año escribiste esto en ECHOES OF WHO I WAS:`,
      `Tu archivo empezaba en: ${state.year || '—'}`,
      `Lo que escuchabas: ${state.cancion || '—'}`,
      `Lo que guardabas: ${state.imagen || '—'}`,
      `Lo que creías que el algoritmo pensaba de ti: ${state.algoritmo || '—'}`,
      ``, `¿Sigues reconociéndote?`, location.href.split('#')[0],
    ].join('\n');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Echoes of who I was//ES', 'BEGIN:VEVENT',
      `UID:${Date.now()}@echoes`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART;VALUE=DATE:${ymd(d)}`, `DTEND;VALUE=DATE:${ymd(end)}`,
      'SUMMARY:Relee tu eco · Echoes of who I was', `DESCRIPTION:${esc(body)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'capsula-mi-eco.ics';
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ------------------------------------------------ borrar */
  document.getElementById('me-clear').addEventListener('click', () => {
    state = { year: null, cancion: '', imagen: '', algoritmo: '' };
    try { localStorage.removeItem(KEY); } catch (e) {}
    inputs.forEach(i => { i.value = ''; i.dispatchEvent(new Event('input')); });
    paintChips(); draw();
  });

  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { paintChips(); draw(); });
  draw();
})();
