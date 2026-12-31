{
const $ = id => document.getElementById(id);

// Client strip: arrows move one logo at a time
const strip = $('strip'), prev = $('prev'), next = $('next');
const step = () => strip.children[1].offsetLeft - strip.children[0].offsetLeft;
const smooth = () => matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';
const ends = () => {
  prev.disabled = strip.scrollLeft < 8;
  next.disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 8;
};
prev.addEventListener('click', () => strip.scrollBy({ left: -step(), behavior: smooth() }));
next.addEventListener('click', () => strip.scrollBy({ left: step(), behavior: smooth() }));
strip.addEventListener('scroll', ends, { passive: true });
new ResizeObserver(ends).observe(strip);

// Free setup offer: opens once, after someone has read what BitBite is and how
// it works. Someone who has seen it isn't shown it again for a week.
const offer = $('offer'), KEY = 'bitbite-offer', WEEK = 7 * 864e5;
const seen = () => { try { return Date.now() - Number(localStorage.getItem(KEY)) < WEEK; } catch { return false; } };
const show = () => {
  if (offer.open) return;
  offer.showModal();
  try { localStorage.setItem(KEY, Date.now()); } catch {}
};
let wait;
const watch = new IntersectionObserver(([e]) => {
  clearTimeout(wait);
  // half a second in view, so jumping past it from the menu doesn't set it off
  if (e.isIntersecting && !seen()) wait = setTimeout(() => { watch.disconnect(); show(); }, 500);
}, { rootMargin: '0px 0px -25% 0px' });
watch.observe($('learned'));
offer.addEventListener('click', e => { if (e.target === offer || e.target.closest('[data-close]')) offer.close(); });
for (const b of document.querySelectorAll('[data-offer]')) b.addEventListener('click', show);
}
