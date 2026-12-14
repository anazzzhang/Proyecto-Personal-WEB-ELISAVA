/* Scroll con luz y tipografía — ECHOES OF WHO I WAS (v1.0)
   1. Titulares que se enfocan palabra a palabra al entrar (como un recuerdo que vuelve).
   2. Barrido de luz sobre la parte en cursiva de cada titular.
   3. Bandas tipográficas en movimiento: letras huecas que se rellenan bajo un foco; reaccionan a la velocidad.
   4. Números de sección gigantes en el fondo, con parallax, que solo se encienden bajo la luz del cursor.
   Todo se desactiva si el sistema pide reducir el movimiento. En reposo, el texto queda al 100 %. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  /* ------------------------------------------------ luz del cursor (coordenadas globales) */
  let px = -9999, py = -9999, req = null;   // req: es defineix al bucle de scroll (pot no existir si es redueix el moviment)
  addEventListener('pointermove', e => {
    px = e.clientX; py = e.clientY;
    root.style.setProperty('--mx', px + 'px');
    root.style.setProperty('--my', py + 'px');
    if (req) req();
  }, { passive: true });
  // La luz se calcula en coordenadas del propio elemento (los fondos «fixed» no funcionan con transform).
  const touch = matchMedia('(hover: none)').matches;
  const lightLocal = (el, fx, fy) => {
    const r = el.getBoundingClientRect();
    const x = (touch || px < -9000) && fx != null ? fx : px, y = (touch || py < -9000) && fy != null ? fy : py;
    el.style.setProperty('--lx', (x - r.left) + 'px'); el.style.setProperty('--ly', (y - r.top) + 'px');
  };


  /* ------------------------------------------------ 5. mapa del recorrido (índice lateral) */
  (() => {
    const secs = [...document.querySelectorAll('section')].map(sec => {
      const top = sec.querySelector(':scope > .section-top span, :scope .section-top span');
      if (!top || !sec.id) return null;
      const [num, ...rest] = top.textContent.split('/');
      return { sec, num: num.trim(), title: rest.join('/').trim().toLowerCase() };
    }).filter(Boolean);
    if (secs.length < 3) return;
    const nav = document.createElement('nav');
    nav.className = 'route'; nav.setAttribute('aria-label', 'Mapa del recorregut');
    nav.innerHTML = '<span class="route-title">RECORREGUT</span><ol>' + secs.map(s =>
      `<li class="${s.num.includes('.') ? 'sub' : 'main'}"><a href="#${s.sec.id}"><b>${s.num}</b><span>${s.title}</span></a></li>`).join('') + '</ol>';
    document.body.appendChild(nav);
    const links = [...nav.querySelectorAll('a')];
    const hero = document.querySelector('.hero');
    const update = () => {
      const mid = innerHeight * 0.4;
      let idx = -1;
      secs.forEach((s, i) => { if (s.sec.getBoundingClientRect().top <= mid) idx = i; });
      links.forEach((a, i) => { a.classList.toggle('on', i === idx); a.classList.toggle('past', i < idx); });
      const heroGone = !hero || hero.getBoundingClientRect().bottom < innerHeight * 0.5;
      const endNear = document.querySelector('.ending')?.getBoundingClientRect().top < innerHeight * 0.6;
      nav.classList.toggle('show', heroGone && !endNear);
    };
    addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    addEventListener('resize', update); update();
  })();

  if (reduce) { document.body.classList.add('scroll-static'); return; }

  /* ------------------------------------------------ 1 + 2. titulares */
  const heads = [...document.querySelectorAll('main h2, section h2')].filter(h => !h.closest('.deck, .wheel-card, .cal, .scrolly, .hscroll'));
  const headData = heads.map(h => {
    const units = [];
    const wrapText = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          if (!n.nodeValue.trim()) return;
          const frag = document.createDocumentFragment();
          n.nodeValue.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'fw'; w.textContent = part; frag.appendChild(w); units.push(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) {
          // botones con nota, contadores y saltos de línea se tratan como una sola pieza
          if (n.matches('button, .count, br, .title-star')) { if (!n.matches('br')) { n.classList.add('fw'); units.push(n); } }
          else wrapText(n);
        }
      });
    };
    wrapText(h);
    h.classList.add('focus-head');
    return { h, units, ems: [...h.querySelectorAll('em')] };
  });
  // Color real del texto de cada titular (las secciones oscuras/claras no siempre siguen el tema).
  const inkOf = em => getComputedStyle(em.closest('h2')).color;
  const isLight = rgb => { const m = rgb.match(/\d+/g) || [0, 0, 0]; return (m[0] * .299 + m[1] * .587 + m[2] * .114) > 140; };
  const paintInk = () => headData.forEach(d => d.ems.forEach(em => {
    em.classList.remove('sweep');                 // medir sin el color transparente
    const ink = inkOf(em);
    em.style.setProperty('--sw-ink', ink);
    // brillo blanco; sobre texto claro, un blanco puro con halo; sobre texto oscuro, el blanco destaca como reflejo
    em.style.setProperty('--sw-hi', isLight(ink) ? '#ffffff' : `color-mix(in srgb, ${ink} 40%, #ffffff)`);
    em.classList.add('sweep');
  }));
  paintInk();
  // Los colores del tema tienen transición: se vuelve a medir cuando han terminado.
  setTimeout(paintInk, 900);
  let inkT;
  new MutationObserver(() => { clearTimeout(inkT); paintInk(); inkT = setTimeout(paintInk, 900); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  /* ------------------------------------------------ 3. bandas tipográficas */
  const bands = [...document.querySelectorAll('.kinetic')];

  /* ------------------------------------------------ 4. números de sección */
  const ghosts = [];
  document.querySelectorAll('section .section-top').forEach(top => {
    const sec = top.closest('section');
    const label = (top.querySelector('span')?.textContent || '').split('/')[0].trim();
    if (!label || sec.querySelector(':scope > .ghost-num') || sec.querySelector('.reflection-number, .question-index, .big-index, .plat-banner')) return;
    const g = document.createElement('span');
    g.className = 'ghost-num'; g.setAttribute('aria-hidden', 'true'); g.textContent = label;
    sec.classList.add('ghost-host');
    sec.prepend(g);
    ghosts.push({ g, sec });
  });

  /* ------------------------------------------------ bucle de scroll */
  let lastY = scrollY, vel = 0, raf = 0;
  const visible = new Set();
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)), { rootMargin: '20% 0px 20% 0px' });
  headData.forEach(d => io.observe(d.h)); bands.forEach(b => io.observe(b)); ghosts.forEach(o => io.observe(o.sec));
  const byEl = new Map(headData.map(d => [d.h, d]));

  function frame() {
    raf = 0;
    const vh = innerHeight, y = scrollY;
    vel += ((y - lastY) - vel) * 0.12; lastY = y;
    root.style.setProperty('--scroll-v', clamp(Math.abs(vel) / 60).toFixed(3));

    visible.forEach(el => {
      const r = el.getBoundingClientRect();
      const d = byEl.get(el);
      if (d) {
        // p: 0 cuando el titular asoma por abajo, 1 cuando llega a ~40 % de la pantalla
        const p = clamp((vh * 0.95 - r.top) / (vh * 0.55));
        const n = d.units.length;
        d.units.forEach((u, i) => {
          const f = clamp(p * 1.5 - (i / Math.max(1, n)) * 0.5);
          u.style.setProperty('--f', f.toFixed(3));
          u.classList.toggle('fw-in', f >= 0.995);
        });
        // barrido de luz: empieza cuando el titular ya está enfocado y lo cruza una vez
        const s = clamp((vh * 0.75 - r.top) / (vh * 0.6));
        d.ems.forEach(em => { em.style.setProperty('--sw', s.toFixed(3)); em.style.setProperty('--gl', (Math.sin(s * Math.PI)).toFixed(3)); });
        return;
      }
      if (el.classList.contains('kinetic')) {
        const t = (vh - r.top) / (vh + r.height);            // 0 → 1 mientras cruza la pantalla
        el.style.setProperty('--t', t.toFixed(4));
        el.style.setProperty('--skew', clamp(vel / 60, -1, 1).toFixed(3));
        // sin cursor, el foco recorre la banda de izquierda a derecha con el scroll
        el.querySelectorAll('.k-a span').forEach(s => lightLocal(s, innerWidth * (0.1 + 0.8 * clamp(t)), r.top + r.height * 0.35));
        return;
      }
      if (el.classList.contains('ghost-host')) {
        const g = el.querySelector(':scope > .ghost-num');
        g.style.setProperty('--par', Math.max(0, -r.top * 0.18).toFixed(1) + 'px');
        lightLocal(g);
      }
    });
    if (Math.abs(vel) > 0.2) req();
  }
  req = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  req(); setTimeout(req, 300);
})();
