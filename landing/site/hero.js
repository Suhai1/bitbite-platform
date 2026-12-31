// Hero: the letters slide in from the left, the headline follows, then something
// takes one bite out of the "e". Click the logo to see the bite again.
{
const hero = document.getElementById('hero'), word = document.getElementById('word');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const GLIDE = 'cubic-bezier(.16,1,.3,1)';
const NS = 'http://www.w3.org/2000/svg';
const wait = ms => new Promise(r => setTimeout(r, ms));
let busy = false;

// The jaw is a background-coloured shape with the teeth marks along its edge.
// It closes over the "e" from the top right, then the letter is swapped for the bitten one.
async function bite(svg) {
  const e = svg.querySelector('.e'), now = svg.querySelector('.now'), jaw = svg.querySelector('.jaw');
  const box = now.getBBox();
  const T = 190, far = box.height * .62;
  e.style.transformBox = 'fill-box'; e.style.transformOrigin = '30% 100%';
  jaw.setAttribute('visibility', 'visible');
  const start = performance.now();
  await new Promise(done => {
    const step = t => {
      const k = Math.min(1, (t - start) / T), d = far * (1 - k * k * (3 - 2 * k));
      jaw.setAttribute('transform', `translate(${d * .82} ${-d * .57})`);
      k < 1 ? requestAnimationFrame(step) : done();
    };
    jaw.setAttribute('transform', `translate(${far * .82} ${-far * .57})`); requestAnimationFrame(step);
  });
  now.setAttribute('d', now.dataset.bitten); jaw.setAttribute('visibility', 'hidden');
  // the letter is tugged towards the bite, then settles
  e.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(3.2deg)', offset: .22, easing: 'ease-out' }, { transform: 'rotate(-.8deg)', offset: .6, easing: 'ease-in-out' }, { transform: 'rotate(0)' }], { duration: 520 });
  crumbs(svg, box);
}

// A few crumbs drop from the bitten edge
function crumbs(svg, box) {
  const at = [[.62, .10, 6], [.67, .22, 9], [.75, .30, 5], [.82, .34, 8], [.92, .36, 5.5], [.70, .26, 4]];
  at.forEach(([x, y, r], i) => {
    const c = document.createElementNS(NS, 'path'), n = 6;
    c.setAttribute('d', 'M' + Array.from({ length: n }, (_, k) => { const a = k / n * 6.283 + i, q = r * (.72 + .28 * Math.abs(Math.sin(i * 7 + k * 3))); return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q * .8).toFixed(1)}`; }).join('L') + 'Z');
    svg.querySelector('.jaw').parentNode.append(c);
    const X = box.x + box.width * x, Y = box.y + box.height * y, drift = (i % 2 ? 1 : -1) * (5 + i * 2), fall = box.height * (1 - y) + 34;
    const life = 620 + i * 45, start = performance.now() + i * 28;
    const step = t => {
      const k = Math.max(0, (t - start) / life);
      if (k >= 1) return c.remove();
      c.setAttribute('transform', `translate(${X + drift * k} ${Y + fall * k * k}) rotate(${k * 150 * (i % 2 ? 1 : -1)})`);
      c.setAttribute('opacity', k > .75 ? (1 - k) * 4 : 1);
      requestAnimationFrame(step);
    };
    c.setAttribute('transform', `translate(${X} ${Y})`); requestAnimationFrame(step);
  });
}

const shown = () => [...word.children].find(s => s.getBoundingClientRect().width > 0);
const whole = () => word.querySelectorAll('.now').forEach(p => p.setAttribute('d', p.dataset.whole));
const done = () => word.querySelectorAll('.now').forEach(p => p.setAttribute('d', p.dataset.bitten));

async function enter() {
  busy = true; whole();
  await Promise.race([document.fonts.ready, wait(1200)]);
  hero.classList.remove('wait');
  const svg = shown(), letters = [...svg.querySelectorAll('g.l')], unit = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
  const from = -(innerWidth / unit + 60), n = letters.length;
  // the last letter leads, so the word closes up from the right and nothing crosses
  letters.forEach((l, i) => l.animate([{ transform: `translateX(${from}px)` }, { transform: 'none' }], { duration: 1150, delay: (n - 1 - i) * 55, easing: GLIDE, fill: 'backwards' }));
  [...hero.querySelectorAll('.intro > *')].forEach((x, i) => x.animate([{ opacity: 0, transform: 'translateX(-56px)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 620 + i * 110, easing: GLIDE, fill: 'backwards' }));
  await wait(2050);
  await bite(shown()); done(); busy = false;
}

if (calm) done(); else enter();
word.addEventListener('click', async () => {
  if (busy || calm) return;
  busy = true; const svg = shown(), e = svg.querySelector('.e');
  whole(); e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
  await wait(650); await bite(svg); done(); busy = false;
});
}
