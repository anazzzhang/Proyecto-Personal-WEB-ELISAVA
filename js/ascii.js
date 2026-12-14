/* Portadas en ASCII — ECHOES OF WHO I WAS (v5.5)
   Cada portada se lee en un canvas pequeño y se vuelve a dibujar con caracteres dentro de un disco
   (círculo con agujero central). Los caracteres titilan y un anillo de luz recorre el disco del
   centro hacia fuera. Al pasar el cursor se ve la portada normal (CSS: .ascii-on:hover).
   Si el navegador no deja leer los píxeles de la imagen (CORS), se queda la portada normal. */
(() => {
  const C = window.EchoesCovers;
  if (!C) return;
  const RAMP = ' .·:-=+*#%@';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INK = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#ebe6da';
  const all = new Set();

  function build(box, img, tries = 0) {
    // la portada normal tiene que estar ya colocada (covers.js vacía la caja al ponerla)
    if (!box.classList.contains('has-img')) { if (tries < 60) setTimeout(() => build(box, img, tries + 1), 120); return; }
    if (box.querySelector('canvas.ascii')) return;
    const W0 = box.clientWidth || 200;
    const cols = Math.max(22, Math.min(56, Math.round(W0 / 9)));
    const off = document.createElement('canvas'); off.width = off.height = cols;
    const o = off.getContext('2d', { willReadFrequently: true });
    const s = Math.min(img.naturalWidth, img.naturalHeight);
    o.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, cols, cols);
    let px;
    try { px = o.getImageData(0, 0, cols, cols).data; } catch (e) { return; }   // imagen sin permiso CORS: se queda la portada
    const lum = new Float32Array(cols * cols);
    let lo = 1, hi = 0;
    for (let k = 0; k < lum.length; k++) {
      const v = (0.2126 * px[k * 4] + 0.7152 * px[k * 4 + 1] + 0.0722 * px[k * 4 + 2]) / 255;
      lum[k] = v; lo = Math.min(lo, v); hi = Math.max(hi, v);
    }
    const span = Math.max(0.15, hi - lo);
    for (let k = 0; k < lum.length; k++) lum[k] = Math.pow((lum[k] - lo) / span, 0.9);   // contraste normalizado
    const cv = document.createElement('canvas'); cv.className = 'ascii'; cv.setAttribute('aria-hidden', 'true');
    box.appendChild(cv); box.classList.add('ascii-on');
    const inst = { box, cv, ctx: cv.getContext('2d'), cols, lum, noise: new Float32Array(lum.length), seen: false, phase: Math.random() * 3000 };
    all.add(inst);
    new IntersectionObserver(es => es.forEach(e => { inst.seen = e.isIntersecting; })).observe(box);
    draw(inst, performance.now());
  }

  function draw(inst, t) {
    const { box, cv, ctx, cols, lum, noise } = inst;
    const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round((box.clientWidth || 200) * dpr);
    if (cv.width !== W) { cv.width = cv.height = W; }
    const cell = W / cols;
    ctx.clearRect(0, 0, W, W);
    ctx.font = `${(cell * 1.08).toFixed(1)}px "DM Mono", ui-monospace, monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = INK;
    const sweep = ((t + inst.phase) / 2600) % 1 * 0.62;   // anillo de luz que va del centro al borde
    for (let j = 0; j < cols; j++) for (let i = 0; i < cols; i++) {
      const dx = (i + 0.5) / cols - 0.5, dy = (j + 0.5) / cols - 0.5, r = Math.hypot(dx, dy);
      if (r > 0.5 || r < 0.085) continue;               // fuera del disco o en el agujero
      const k = j * cols + i;
      let b = lum[k] + noise[k];
      const d = Math.abs(r - sweep); if (d < 0.035) b += (0.035 - d) * 14;
      b = Math.max(0, Math.min(1, b));
      const ch = RAMP[Math.round(b * (RAMP.length - 1))];
      if (ch === ' ') continue;
      ctx.globalAlpha = 0.28 + b * 0.72;
      ctx.fillText(ch, (i + 0.5) * cell, (j + 0.5) * cell);
    }
    ctx.globalAlpha = 1;
  }

  // un solo bucle para todos los discos visibles, a ~12 fotogramas por segundo
  let last = 0;
  const loop = t => {
    if (t - last > 85) {
      last = t;
      all.forEach(inst => {
        if (!inst.seen || inst.box.matches(':hover')) return;
        const n = inst.noise;
        for (let k = 0; k < n.length; k++) n[k] *= 0.82;
        for (let m = 0; m < n.length * 0.025; m++) n[(Math.random() * n.length) | 0] = (Math.random() - 0.5) * 0.5;
        draw(inst, t);
      });
    }
    requestAnimationFrame(loop);
  };
  if (!reduce) requestAnimationFrame(loop);
  addEventListener('resize', () => all.forEach(inst => draw(inst, performance.now())));

  function attach(box, item) {
    const p = C.paint(box, item);
    p.then(url => {
      if (!url) return;
      const im = new Image();
      im.crossOrigin = 'anonymous'; im.referrerPolicy = 'no-referrer';
      im.onload = () => requestAnimationFrame(() => build(box, im));
      im.src = url;
    });
    return p;
  }
  window.EchoesAscii = { attach };
})();
