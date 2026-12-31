// Lines the page up with the filmed box, and opens it on click.
{
// Positions are in pixels of each film: closed box, where the phone stands
// (centre, width, foot) and where the cut-out front edge of the box goes over it.
const FILMS = {
  d: { w: 1920, h: 1080, box: [575, 440, 1345, 960], phone: { x: 960, w: 420, y: 862 }, mid: 527, lip: [660, 800] },
  m: { w: 860, h: 1880, box: [45, 910, 815, 1430], phone: { x: 430, w: 580, y: 1332 }, foot: 1430, lip: [130, 1270] },
};
const RISE = 1.7; // seconds into the film when the phone starts to come up
const $ = id => document.getElementById(id);
const stage = $('stage'), film = $('film'), lid = $('lid'), slot = $('slot'), phone = $('phone'), hint = $('hint');
const px = (el, o) => { for (const k in o) el.style[k] = o[k] + 'px'; };
let key, opened = false;

function layout() {
  const w = stage.clientWidth, h = stage.clientHeight, k = w / h < .72 ? 'm' : 'd', F = FILMS[k];
  if (k !== key) {
    key = k;
    film.poster = `film/${k}-${opened ? 'last' : 'first'}.webp`;
    film.src = `film/${k}.mp4`;
  }
  const s = Math.max(w / F.w, h / F.h), W = F.w * s, H = F.h * s, x = (w - W) / 2;
  const want = k === 'm' ? h - 116 - F.foot * s : h / 2 - F.mid * s, y = Math.min(0, Math.max(h - H, want));
  px(film, { left: x, top: y, width: W, height: H });
  const [a, b, c, d] = F.box;
  px(lid, { left: x + a * s, top: y + b * s, width: (c - a) * s, height: (d - b) * s });
  px($('lip'), { left: x + F.lip[0] * s, top: y + F.lip[1] * s, width: 600 * s, height: 80 * s });
  const side = w - x - c * s > 250; // the hint goes beside the box if it fits, else under it
  Object.assign(hint.style, side
    ? { left: x + c * s + 26 + 'px', right: 'auto', top: y + (b + d) / 2 * s - 6 + 'px' }
    : { left: 0, right: 0, top: Math.min(h - 40, y + d * s + (h - y - d * s) / 2 - 13) + 'px' });
  // the phone is drawn 288 wide, then scaled to the film
  const z = F.phone.w * s / 288, foot = y + F.phone.y * s, tall = Math.min(512, (foot - 14) / z);
  px(slot, { left: x + F.phone.x * s - 204, top: foot - tall, width: 408, height: tall });
  slot.style.transformOrigin = '50% 100%'; slot.style.transform = `scale(${z})`;
}

function up() {
  if (stage.classList.contains('up')) return;
  stage.classList.add('up'); $('demo').classList.add('ready'); slot.inert = false;
}
function open() {
  if (opened) return;
  opened = true; stage.classList.add('open');
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { film.poster = `film/${key}-last.webp`; film.load(); return up(); }
  const watch = () => { if (film.currentTime >= RISE || film.ended) up(); else requestAnimationFrame(watch); };
  film.play().then(watch).catch(() => { film.poster = `film/${key}-last.webp`; film.load(); up(); });
  setTimeout(up, 5000); // never leave the box empty on a stalled connection
}
lid.addEventListener('click', open);
// Safari refuses a video when the host doesn't serve it in pieces. Download it whole instead.
film.addEventListener('error', async () => {
  const k = key;
  if (film.src.startsWith('blob:')) return;
  try {
    const r = await fetch(`film/${k}.mp4`);
    if (r.ok) { const whole = await r.blob(); if (k === key) film.src = URL.createObjectURL(whole); }
  } catch {} // the still pictures stay up, and the box still opens
});
new ResizeObserver(layout).observe(stage);
layout();
}
