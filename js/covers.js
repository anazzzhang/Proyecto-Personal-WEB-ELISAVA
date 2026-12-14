/* Portadas de Spotify compartidas (tocadiscos, calendario, ruleta) — ECHOES OF WHO I WAS
   Se piden a Spotify (oEmbed) desde el navegador de quien visita y se guardan en su localStorage.
   No se suben al repositorio. Si Spotify no responde, se dibuja una etiqueta monocroma con iniciales. */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const initials = s => s.replace(/[^\p{L}\p{N} ]/gu, ' ').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const trackUrl = uri => uri ? `https://open.spotify.com/track/${uri.split(':').pop()}` : null;
  const CACHE_KEY = 'echoes-covers-v1';
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); } catch (e) {}
  const save = () => { try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (e) {} };
  const pending = new Map(), queue = []; let active = 0, down = false;
  function cover(uri) {
    if (!uri) return Promise.resolve(null);
    if (cache[uri] !== undefined) return Promise.resolve(cache[uri]);
    if (down) return Promise.resolve(null);
    if (pending.has(uri)) return pending.get(uri);
    const p = new Promise(res => queue.push({ uri, res }));
    pending.set(uri, p); pump(); return p;
  }
  function pump() {
    while (active < 4 && queue.length) {
      const { uri, res } = queue.shift(); active++;
      fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(trackUrl(uri))}`)
        .then(r => r.ok ? r.json() : Promise.reject(r.status))
        .then(j => { cache[uri] = j.thumbnail_url || null; save(); res(cache[uri]); })
        .catch(() => { down = true; res(null); })
        .finally(() => { active--; pump(); });
    }
  }
  function paint(box, item, fallbackHtml) {
    box.innerHTML = fallbackHtml || `<span class="cv-fallback"><b>${esc(initials(item.album))}</b><i>${esc(item.album)}</i></span>`;
    return cover(item.uri).then(url => {
      if (!url) return null;
      const img = new Image();
      img.alt = ''; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
      img.onload = () => { box.innerHTML = ''; box.appendChild(img); box.classList.add('has-img'); };
      img.src = url;
      return url;
    });
  }
  window.EchoesCovers = { cover, paint, trackUrl, initials, esc };
})();
