// Mobile menu
const menu = document.getElementById('menu'), links = document.getElementById('links');
menu?.addEventListener('click', () => { const open = links.classList.toggle('hidden'); menu.setAttribute('aria-expanded', String(!open)); });

// Gallery masonry: fills columns left to right in numeric order (newest first)
const mason = document.querySelector('[data-masonry]');
if (mason) {
  const lis = [...mason.children], wrap = document.createElement('div');
  wrap.className = 'flex items-start gap-8'; mason.replaceWith(wrap);
  lis.forEach((li) => li.classList.remove('mb-8', 'break-inside-avoid'));
  const build = () => {
    const n = innerWidth >= 1024 ? 3 : innerWidth >= 640 ? 2 : 1; if (build.n === n) return; build.n = n;
    const cols = Array.from({ length: n }, () => { const u = document.createElement('ul'); u.className = 'flex flex-1 flex-col gap-8'; return u; }), h = Array(n).fill(0);
    lis.forEach((li) => { const k = h.indexOf(Math.min(...h)); cols[k].append(li); h[k] += +li.dataset.r; });
    wrap.replaceChildren(...cols);
  };
  build(); addEventListener('resize', build);
}

// Lightbox (any [data-lb] button: data-full for images, data-video for videos)
const order = (el) => +(el.closest('li')?.dataset.i || 0);
const items = [...document.querySelectorAll('[data-lb]')].sort((a, b) => order(a) - order(b));
if (items.length) {
  const box = document.createElement('div');
  box.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-ink/95 p-4';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<button data-x class="absolute right-4 top-4 rounded-full border-[3px] border-ink bg-rose px-4 py-2 font-heading font-extrabold text-ink" aria-label="Close">✕</button><button data-p class="absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border-[3px] border-ink bg-mint font-bold text-ink" aria-label="Previous">←</button><button data-n class="absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border-[3px] border-ink bg-mint font-bold text-ink" aria-label="Next">→</button><div data-s class="flex max-h-full max-w-full items-center justify-center"></div>';
  document.body.append(box);
  let i = 0, last = null;
  const show = (n) => {
    i = (n + items.length) % items.length; const el = items[i], s = box.querySelector('[data-s]');
    s.innerHTML = el.dataset.video
      ? `<video src="${el.dataset.video}" class="max-h-[90vh] max-w-full rounded-2xl border-[3px] border-ink" controls autoplay loop playsinline></video>`
      : `<img src="${el.dataset.full}" alt="${el.querySelector('img')?.alt || ''}" class="max-h-[90vh] max-w-full rounded-2xl border-[3px] border-ink object-contain">`;
  };
  const open = (n) => { last = document.activeElement; box.classList.replace('hidden', 'flex'); show(n); box.querySelector('[data-x]').focus(); document.body.style.overflow = 'hidden'; };
  const close = () => { box.classList.replace('flex', 'hidden'); box.querySelector('[data-s]').innerHTML = ''; document.body.style.overflow = ''; last?.focus(); };
  items.forEach((el, n) => el.addEventListener('click', () => open(n)));
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('[data-x]')) close(); if (e.target.closest('[data-p]')) show(i - 1); if (e.target.closest('[data-n]')) show(i + 1); });
  document.addEventListener('keydown', (e) => { if (box.classList.contains('hidden')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
}

// Banner carousel
document.querySelectorAll('[data-carousel]').forEach((c) => {
  const track = c.querySelector('[data-track]'), n = track.children.length, dots = [...c.querySelectorAll('[data-dot]')];
  let i = 0, timer;
  const go = (k) => { i = (k + n) % n; track.style.transform = `translateX(-${i * 100}%)`; dots.forEach((d, j) => d.setAttribute('aria-current', String(j === i))); };
  const play = () => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches && n > 1) timer = setInterval(() => go(i + 1), 6000); };
  const stop = () => clearInterval(timer);
  c.querySelector('[data-prev]')?.addEventListener('click', () => go(i - 1));
  c.querySelector('[data-next]')?.addEventListener('click', () => go(i + 1));
  dots.forEach((d, j) => d.addEventListener('click', () => go(j)));
  c.addEventListener('mouseenter', stop); c.addEventListener('mouseleave', play); c.addEventListener('focusin', stop); c.addEventListener('focusout', play);
  go(0); play();
});

// uwu easter egg: uwu → owo → //OwO// with more blush every click
const uwu = document.getElementById('uwu');
if (uwu) { let k = 0; uwu.addEventListener('click', () => { k = Math.min(k + 1, 12); uwu.textContent = k === 1 ? 'owo' : '/'.repeat(k - 1) + 'OwO' + '/'.repeat(k - 1); }); }

// Twitch live indicator (DecAPI): red outline + LIVE label while streaming
const tw = [...document.querySelectorAll('[data-twitch]')];
if (tw.length) {
  const setLive = (live) => tw.forEach((a) => {
    a.querySelector('[data-live]')?.remove();
    const chip = a.classList.contains('chip');
    if (chip) { a.classList.toggle('relative', live); a.classList.toggle('!border-[#d9363e]', live); a.classList.toggle('!shadow-[3px_3px_0_#d9363e]', live); }
    live ? a.setAttribute('aria-label', 'Twitch, live now') : a.removeAttribute('aria-label');
    if (live) {
      const s = document.createElement('span'); s.dataset.live = '';
      s.innerHTML = '<span aria-hidden="true" class="motion-safe:animate-pulse">●</span> LIVE';
      s.className = chip ? 'absolute left-0 right-0 top-full mt-1.5 text-center font-mono text-[11px] font-bold tracking-widest text-[#c0272d]' : 'ml-2 font-mono text-xs font-bold text-[#ff8a8a]';
      a.append(s);
    }
  });
  const check = async () => {
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 6000);
      const r = await fetch('https://decapi.me/twitch/uptime/arizonevibes', { signal: ctl.signal, cache: 'no-store' }); clearTimeout(t);
      setLive(/\d+\s*(second|minute|hour|day)/i.test(await r.text())); // live = it answers with an uptime like "1 hour, 5 minutes"
    } catch { /* keep the button as it is */ }
  };
  check(); setInterval(() => { if (!document.hidden) check(); }, 180000);
}

// Friends' Shops: category filter, ships-to filter, sorting and shop counter
const list = document.getElementById('shops');
if (list) {
  const cards = [...list.children], st = { cat: 'all', ship: 'anywhere', sort: 'newest', rand: null };
  const catBtns = [...document.querySelectorAll('[data-cat]')], count = document.getElementById('count'), empty = document.getElementById('empty');
  const colors = ['#cba6f7', '#94e2d5', '#e8689a'], name = (c) => c.querySelector('h2').textContent.trim().toLowerCase();
  const render = () => {
    let order = [...cards];
    if (st.sort === 'az') order.sort((a, b) => name(a).localeCompare(name(b)));
    if (st.sort === 'newest') order.sort((a, b) => b.dataset.added.localeCompare(a.dataset.added));
    if (st.sort === 'random') order = [...(st.rand ||= cards.map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1]))];
    order.sort((a, b) => ('pinned' in b.dataset) - ('pinned' in a.dataset)); // my own shop always first
    let shown = 0;
    order.forEach((c) => {
      const ok = (st.cat === 'all' || c.dataset.cats.split(' ').includes(st.cat)) && (st.ship === 'anywhere' || ['worldwide', st.ship].some((s) => c.dataset.ships.split(' ').includes(s)));
      c.classList.toggle('hidden', !ok); list.append(c);
      if (ok) c.firstElementChild.style.boxShadow = `7px 7px 0 ${colors[shown++ % 3]}`;
    });
    const n = (k) => `${k} shop${k === 1 ? '' : 's'}`;
    count.textContent = shown === cards.length ? `${n(cards.length)} and counting` : `Showing ${shown} of ${n(cards.length)}`;
    empty.classList.toggle('hidden', shown > 0);
    catBtns.forEach((b) => { const on = b.dataset.cat === st.cat; b.setAttribute('aria-pressed', on); b.classList.toggle('bg-rose', on); b.classList.toggle('bg-white', !on); b.classList.toggle('!shadow-none', !on); });
  };
  const ship = document.getElementById('ship'), sort = document.getElementById('sort');
  catBtns.forEach((b) => b.addEventListener('click', () => { st.cat = b.dataset.cat; render(); }));
  ship.addEventListener('change', () => { st.ship = ship.value; render(); });
  sort.addEventListener('change', () => { st.sort = sort.value; st.rand = null; render(); });
  document.getElementById('clear').addEventListener('click', () => { st.cat = 'all'; st.ship = 'anywhere'; ship.value = 'anywhere'; render(); });
  render();
}
