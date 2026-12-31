{
  // BitBite's number, digits only, starting with 27.
  // It fills in every WhatsApp button and the number in the contact section.
  const WHATSAPP = '27717865296';
  const GREETING = "Hi BitBite, I'd like an ordering website for my food business.";
  // Where opted-in numbers are saved: the Supabase project's URL and its publishable key,
  // which is meant to be public: with it, the page can add a number but never read one (see leads.sql).
  const LEADS = { url: 'https://bxqbxqbaiisjocxlcwyv.supabase.co', key: 'sb_publishable_YLE8ClpeQ5U18AU2IP91Hw_yAb-jWpS' };
  const $ = id => document.getElementById(id);

  if (WHATSAPP) {
    for (const a of document.querySelectorAll('[data-whatsapp]'))
      a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(a.dataset.whatsapp || GREETING)}`;
    $('number').textContent = WHATSAPP.replace(/^27(\d\d)(\d{3})(\d{4})$/, '0$1 $2 $3');
  }

  // The demo's made-up restaurant
  const SHOP = 'Eat Is What It Is';
  const menu = [
    { name: 'The Great Gatsby',   note: 'feeds two',       price: 120, qty: 1 },
    { name: 'Wors Case Scenario', note: 'boerewors roll',  price: 65,  qty: 2 },
    { name: 'Bunny Chow Down',    note: 'quarter mutton',  price: 85,  qty: 0 },
  ];
  $('items').innerHTML = menu.map((m, i) => `
    <div class="item"><div>${m.name}<small>R${m.price}, ${m.note}</small></div>
    <div class="qty"><button type="button" data-i="${i}" data-d="-1" aria-label="Remove one ${m.name}">−</button><span></span><button type="button" data-i="${i}" data-d="1" aria-label="Add one ${m.name}">+</button></div></div>`).join('');
  let text = '';

  // "Send it to me": opens WhatsApp on a chat with the visitor's own number and
  // the order typed in. The number is saved only if they tick the box.
  const note = $('note'), hint = note.textContent;
  const number = () => {
    let n = $('cell').value.replace(/[^\d+]/g, '');
    if (/^0\d{9}$/.test(n)) return '27' + n.slice(1);        // 082 123 4567
    n = n.replace(/^(\+|00)/, '');
    return /^27\d{9}$/.test(n) || (/^[1-9]\d{9,14}$/.test(n) && !/^27/.test(n)) ? n : '';
  };
  const aim = () => { $('go').href = number() && text ? `https://wa.me/${number()}?text=${encodeURIComponent(text)}` : '#demo'; };
  const say = (msg, bad) => { note.textContent = msg; note.classList.toggle('bad', !!bad); };
  let saved = '';
  const save = phone => {
    if (!$('ok').checked || !LEADS.url || phone === saved) return;
    saved = phone;
    fetch(`${LEADS.url}/rest/v1/leads`, {
      method: 'POST', keepalive: true,
      headers: { apikey: LEADS.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ phone, consent: $('ok').parentNode.textContent.trim() }),
    }).then(r => { if (!r.ok) saved = ''; }, () => { saved = ''; });
  };
  $('cell').addEventListener('input', () => { aim(); say(hint); });
  $('go').addEventListener('click', e => {
    aim();
    if (number() && text) return save(number());
    e.preventDefault();
    if (!text) return say('Add something from the menu first.', true);
    say('Enter a full cell number, like 082 123 4567.', true); $('cell').focus();
  });
  $('send').addEventListener('submit', e => { e.preventDefault(); $('go').click(); });

  const show = () => {
    const picked = menu.filter(m => m.qty), total = picked.reduce((t, m) => t + m.qty * m.price, 0);
    $('items').querySelectorAll('.qty span').forEach((s, i) => { s.textContent = menu[i].qty; });
    $('total').textContent = 'R' + total;
    const items = picked.map(m => `• ${m.name} x${m.qty} — R${m.qty * m.price}`).join('\n');
    $('chat').innerHTML = picked.length
      ? `Hello! I'd like to place an order from ${SHOP}:<b>${items}</b><b>Total: R${total}</b>Please confirm my order and when it will be ready. Thank you!`
      : 'Tap + on the menu to start an order.';
    text = picked.length ? `Hello! I'd like to place an order from ${SHOP}:\n\n${items}\n\nTotal: R${total}\n\nPlease confirm my order and when it will be ready. Thank you!\n\n(Sample order from bitbite.co.za)` : '';
    aim();
  };
  $('items').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const m = menu[b.dataset.i];
    m.qty = Math.max(0, Math.min(20, m.qty + Number(b.dataset.d)));
    show();
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
      $('chat').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.035)' }, { transform: 'scale(1)' }], { duration: 220, easing: 'ease-out' });
  });
  show();
}
