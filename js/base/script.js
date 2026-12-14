document.documentElement.dataset.theme = 'dark'; // v5: la web es siempre de noche (sin selector de tema)
const progress = document.querySelector('#progress');

function updateReadingProgress() {
  if (!progress) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const amount = max > 0 ? (window.scrollY / max) * 100 : 0;
  progress.style.width = Math.min(100, Math.max(0, amount)) + '%';
}
window.addEventListener('scroll', updateReadingProgress, { passive: true });
window.addEventListener('resize', updateReadingProgress);
updateReadingProgress();

/* v6.8 · Capçalera màgica: s'amaga quan baixes i torna quan puges (o quan arribes a dalt).
   No s'amaga si hi ha el focus a dins (navegació amb teclat). */
(() => {
  const hdr = document.querySelector('.site-header');
  if (!hdr) return;
  let lastY = scrollY, acc = 0, ticking = false;
  const update = () => {
    ticking = false;
    const y = scrollY, dy = y - lastY; lastY = y;
    // s'acumula el desplaçament en una direcció perquè un petit tremolor no la faci parpellejar
    acc = (Math.sign(dy) === Math.sign(acc) ? acc : 0) + dy;
    const keep = y < 90 || hdr.contains(document.activeElement);
    if (keep || acc < -24) hdr.classList.remove('hdr-hidden');
    else if (acc > 36) hdr.classList.add('hdr-hidden');
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  hdr.addEventListener('focusin', () => hdr.classList.remove('hdr-hidden'));
  // a dalt de tot de la pantalla, si el ratolí s'hi acosta, la capçalera torna
  addEventListener('pointermove', e => { if (e.clientY < 24 && e.pointerType === 'mouse') hdr.classList.remove('hdr-hidden'); }, { passive: true });
})();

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

/* v5 · ?grid en la URL muestra la retícula de 12 columnas (para documentar el proceso) */
if (/[?&]grid\b/.test(location.search)) {
  const g = document.createElement('div'); g.className = 'grid-overlay'; g.setAttribute('aria-hidden', 'true');
  g.innerHTML = '<i></i>'.repeat(12); document.body.appendChild(g);
}
