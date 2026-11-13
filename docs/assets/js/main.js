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
