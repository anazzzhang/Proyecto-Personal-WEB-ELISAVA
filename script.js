const root = document.documentElement;
document.documentElement.dataset.theme = 'dark'; // v5: la web es siempre de noche (sin selector de tema)
const themeToggle = document.querySelector('#theme-toggle');
const themeLabel = themeToggle?.querySelector('.theme-label');
const themeIcon = themeToggle?.querySelector('.theme-icon');
const progress = document.querySelector('#progress');

function applyTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeToggle?.setAttribute('aria-pressed', String(dark));
  themeToggle?.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
  if (themeLabel) themeLabel.textContent = dark ? 'MODO CLARO' : 'MODO OSCURO';
  if (themeIcon) themeIcon.textContent = dark ? '☼' : '◐';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#111111' : '#f4f4f1');
}

let savedTheme = null;
try { savedTheme = localStorage.getItem('echoes-theme'); } catch {}
applyTheme('dark');

themeToggle?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('echoes-theme', next); } catch {}
});

function updateReadingProgress() {
  if (!progress) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const amount = max > 0 ? (window.scrollY / max) * 100 : 0;
  progress.style.width = Math.min(100, Math.max(0, amount)) + '%';
}
window.addEventListener('scroll', updateReadingProgress, { passive: true });
window.addEventListener('resize', updateReadingProgress);
updateReadingProgress();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

document.querySelectorAll('.fragment-card').forEach(card => {
  card.addEventListener('click', () => {
    const expanded = card.getAttribute('aria-expanded') === 'true';
    card.setAttribute('aria-expanded', String(!expanded));
    const symbol = card.querySelector('.fragment-top b');
    if (symbol) symbol.textContent = expanded ? '+' : '−';
  });
});

const navLinks = [...document.querySelectorAll('.site-header nav a')];
const navSections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window && navSections.length) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  navSections.forEach(section => sectionObserver.observe(section));
}

/* Inline word interactions: hover/focus on desktop, tap on touch screens. */
/* v0.8.4 — La nota se coloca al lado si allí no hay texto; si no, arriba (o abajo si no cabe). */
const NOTE_W = 260, NOTE_GAP = 16;
function noteSize(word) {
  const w = Math.min(NOTE_W, window.innerWidth * 0.75);
  const charsPerLine = Math.max(10, Math.floor((w - 30) / 6.1));
  const lines = Math.ceil((word.dataset.note || '').length / charsPerLine);
  return { w, h: lines * 15.5 + 28 };
}
function textRectsNear(word) {
  const scope = word.closest('section') || document.body;
  const rects = [];
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (!n.nodeValue.trim() || word.contains(n)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const range = document.createRange();
  while (walker.nextNode()) {
    range.selectNodeContents(walker.currentNode);
    for (const r of range.getClientRects()) if (r.width && r.height) rects.push(r);
  }
  // Elementos visuales que tampoco se deben tapar (tocadiscos, gráficos, imágenes, tarjetas).
  scope.querySelectorAll('.deck, svg, img, iframe, canvas, .orbit-mark, .fragment-card, .q-card, .my-echo, .platform-card').forEach(el => {
    if (!el.contains(word) && !word.contains(el)) { const r = el.getBoundingClientRect(); if (r.width && r.height) rects.push(r); }
  });
  return rects;
}
function placeNote(word) {
  const r = word.getBoundingClientRect();
  const { w, h } = noteSize(word);
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const midY = r.top + r.height / 2 - h / 2;
  const candidates = [
    ['right', { left: r.right + NOTE_GAP, top: midY, right: r.right + NOTE_GAP + w, bottom: midY + h }],
    ['left', { left: r.left - NOTE_GAP - w, top: midY, right: r.left - NOTE_GAP, bottom: midY + h }],
    ['top', { left: r.left, top: r.top - 14 - h, right: r.left + w, bottom: r.top - 14 }],
    ['bottom', { left: r.left, top: r.bottom + 14, right: r.left + w, bottom: r.bottom + 14 + h }],
  ];
  const texts = textRectsNear(word);
  const hits = c => texts.some(t => !(t.right < c.left - 6 || t.left > c.right + 6 || t.bottom < c.top - 6 || t.top > c.bottom + 6));
  const fits = c => c.left >= 12 && c.right <= vw - 12 && c.top >= 76 && c.bottom <= vh - 12;
  let pos = 'top';
  for (const [name, c] of candidates) { if (fits(c) && !hits(c)) { pos = name; break; } }
  if (pos === 'top' && r.top - NOTE_GAP - h < 76) pos = 'bottom';
  word.dataset.pos = pos;
  word.style.setProperty('--note-h', h + 'px');
}
document.querySelectorAll('.word-trigger').forEach(word => {
  ['pointerenter', 'focus'].forEach(ev => word.addEventListener(ev, () => placeNote(word)));
  word.setAttribute('aria-label', word.textContent.trim() + '. ' + word.dataset.note);
  word.setAttribute('aria-expanded', 'false');
  word.addEventListener('click', event => {
    event.stopPropagation();
    const willOpen = !word.classList.contains('is-open');
    document.querySelectorAll('.word-trigger.is-open').forEach(openWord => {
      openWord.classList.remove('is-open');
      openWord.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      placeNote(word);
      word.classList.add('is-open');
      word.setAttribute('aria-expanded', 'true');
    }
  });
  word.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      word.classList.remove('is-open');
      word.setAttribute('aria-expanded', 'false');
      word.blur();
    }
  });
});
document.addEventListener('click', event => {
  if (!event.target.closest('.word-trigger')) {
    document.querySelectorAll('.word-trigger.is-open').forEach(word => {
      word.classList.remove('is-open');
      word.setAttribute('aria-expanded', 'false');
    });
  }
});

/* A subtle magnetic response on the oversized title; no font or layout changes. */
const heroTitle = document.querySelector('.hero-title');
if (heroTitle && window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroTitle.addEventListener('pointermove', event => {
    const bounds = heroTitle.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    heroTitle.style.setProperty('--mag-x', (x * 5).toFixed(2) + 'px');
    heroTitle.style.setProperty('--mag-y', (y * 4).toFixed(2) + 'px');
  });
  heroTitle.addEventListener('pointerleave', () => {
    heroTitle.style.setProperty('--mag-x', '0px');
    heroTitle.style.setProperty('--mag-y', '0px');
  });
}


/* A soft spotlight follows the pointer, like searching through digital memories. */
const cursorLight = document.querySelector('#cursor-light');
const finePointer = window.matchMedia('(pointer:fine)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (cursorLight && finePointer && !reduceMotion) {
  let lightFrame = 0;
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  const moveLight = event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!lightFrame) {
      lightFrame = window.requestAnimationFrame(() => {
        cursorLight.style.transform = `translate3d(${pointerX}px,${pointerY}px,0) translate3d(-50%,-50%,0)`;
        lightFrame = 0;
      });
    }
    document.body.classList.add('cursor-active');
  };
  window.addEventListener('pointermove', moveLight, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-active');
  });
  document.documentElement.addEventListener('mouseenter', () => {
    document.body.classList.add('cursor-active');
  });
}

/* v1.6 · Etiqueta fija con la plataforma del capítulo que se está recorriendo */
(() => {
  const secs = [...document.querySelectorAll('.blk[data-plat]')];
  if (!secs.length) return;
  const info = { spotify: ['', 'SPOTIFY'], pinterest: ['', 'PINTEREST'], instagram: ['', 'INSTAGRAM'] };
  const tag = document.createElement('div');
  tag.className = 'plat-tag'; tag.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tag);
  let cur = null;
  const update = () => {
    const mid = innerHeight * .5;
    const sec = secs.find(s => { const r = s.getBoundingClientRect(); return r.top < mid && r.bottom > mid; });
    const show = !!sec;
    if (sec && sec !== cur) { cur = sec; const [sym, name] = info[sec.dataset.plat] || ['', '']; tag.innerHTML = `<span>${name}</span>`; }
    tag.classList.toggle('show', show);
  };
  addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  addEventListener('resize', update); update();
})();

/* v1.7 · Hilo entre capítulos: al final de cada uno, una línea que se dibuja y lleva al siguiente */
(() => {
  const chapters = [...document.querySelectorAll('section[id]')].filter(s => s.querySelector(':scope > .section-top'));
  const symbols = {};
  if (true) return; // v2.9: sustituidos por las frases de narradora (.story-line)
  chapters.forEach((sec, i) => {
    const next = chapters[i + 1];
    if (!next) return;
    const [num, ...rest] = next.querySelector('.section-top span').textContent.split('/');
    const a = document.createElement('a');
    a.className = 'next-ch'; a.href = '#' + next.id;
    a.innerHTML = `<span class="nc-line" aria-hidden="true"></span><span class="nc-k">SIGUE</span><span class="nc-t"><b>${num.trim()}</b> ${rest.join('/').trim()}</span><span class="nc-arrow" aria-hidden="true">↓</span>`;
    sec.appendChild(a);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { a.classList.add('drawn'); io.disconnect(); } }), { threshold: .6 });
      io.observe(a);
    } else a.classList.add('drawn');
  });
})();

/* v5 · ?grid en la URL muestra la retícula de 12 columnas (para documentar el proceso) */
if (/[?&]grid\b/.test(location.search)) {
  const g = document.createElement('div'); g.className = 'grid-overlay'; g.setAttribute('aria-hidden', 'true');
  g.innerHTML = '<i></i>'.repeat(12); document.body.appendChild(g);
}
