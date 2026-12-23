// data/businesses/sizzlersflamegrills.js
// ─────────────────────────────────────────────────────
// Complete configuration for Sizzlers Flame Grills.
//
// Menu and prices come from the printed menu (Dec 2026).
// The bottled milkshakes on that menu are left out on
// purpose: they are not sold through this site.
// ─────────────────────────────────────────────────────

const IMG = '/images/sizzlersflamegrills';

// The five sides, also offered as picks in the family meals.
const SIDES = ['Pasta salad', 'Potato salad', 'Crunchy green salad', 'Chips', 'Pap and chutney'];

const sidePicks = (count, label = 'Side') =>
  Array.from({ length: count }, (_, i) => ({ label: `${label} ${i + 1}`, options: SIDES }));

const sideSizes = [
  { id: 'regular', label: 'Regular', price: 30 },
  { id: 'large',   label: 'Large',   price: 70 },
];

export const business = {

  // ── Identity ──────────────────────────────────────
  id:       'sizzlersflamegrills',
  name:     'Sizzlers Flame Grills',
  theme:    'grill', // black board and wood, see app/themes/grill.css
  icon:     `${IMG}/flame.svg`,
  description:
    'Flame-grilled rolls, meat plates and family packs. ' +
    'Pick your food here and send the order on WhatsApp.',

  // ── Contact ───────────────────────────────────────
  // Orders go to `whatsapp`. `phones` lists every number
  // on the printed menu.
  whatsapp: '27845823687',
  phone:    '084 582 3687',
  phones:   ['084 582 3687', '071 485 5297', '072 463 9305'],

  // ── Colours ───────────────────────────────────────
  // Black from the printed menu, gold from the wood in the logo.
  colors: {
    primary:      '#E6C98A',
    primaryLight: '#F3DFB0',
    primaryPale:  '#E6C98A',
    background:   '#0C0B09',
    backgroundAlt:'#1A1712',
    dark:         '#0C0B09',
    darkAlt:      '#1A1712',
    text:         '#F6F1E7',
    textMuted:    '#B9B0A0',
    accent:       '#E6C98A',
    accentLight:  '#F3DFB0',
    white:        '#0C0B09', // text on gold buttons
  },

  // ── Typography ────────────────────────────────────
  // Tall capitals and brush script, as on the printed menu.
  fonts: {
    display: 'Bebas+Neue',
    body:    'Jost:wght@400;500;600&family=Knewave',
    displayName: "'Bebas Neue', Impact, sans-serif",
    bodyName:    "'Jost', sans-serif",
  },

  // ── Sections ──────────────────────────────────────
  // About and gallery are off until there are food photos.
  sections: {
    hero:     true,
    about:    false,
    menu:     true,
    delivery: false,
    gallery:  false,
    visit:    true,
    footer:   true,
  },

  // ── Hero ──────────────────────────────────────────
  // logoImage replaces the typed name and photo with the real logo.
  hero: {
    logoImage:  `${IMG}/logo-banner.jpg`,
    ctaPrimary: 'See the menu',
  },

  // ── Menu ──────────────────────────────────────────
  // layout: 'left' | 'right' column, or 'band' (full width on wood)
  menu: {
    tabs: [
      { id: 'rolls',  label: 'Rolls',        layout: 'left',  tagline: 'Served with salted crisps' },
      { id: 'plates', label: 'Meat plates',  layout: 'right', tagline: 'Served with pasta salad and garlic pita' },
      { id: 'family', label: 'Family meals', layout: 'band' },
      { id: 'sides',  label: 'Sides',        layout: 'left',  tagline: 'Regular or large' },
      { id: 'snacks', label: 'Snacks',       layout: 'right' },
    ],
    items: {
      rolls: [
        { id: 'roll-tikka',        name: 'Chicken tikka burger', price: 100 },
        { id: 'roll-steak',        name: 'Steak roll',           price: 140 },
        { id: 'roll-wors',         name: 'Wors roll',            price: 70  },
        { id: 'roll-kids-sausage', name: 'Kids sausage roll',    price: 50  },
        { id: 'roll-kids-chicken', name: 'Kids chicken burger',  price: 70  },
      ],
      plates: [
        {
          id: 'plate-quarter', name: '1/4 chicken',
          sizes: [
            { id: 'leg',    label: 'Leg',    price: 80 },
            { id: 'breast', label: 'Breast', price: 80 },
          ],
        },
        { id: 'plate-fillet', name: 'Chicken fillet box', serves: '2 pcs', price: 140 },
        { id: 'plate-tbone',  name: 'T-bone steak box',   serves: '2 pcs', price: 250 },
        { id: 'plate-chop',   name: 'Chop box',           serves: '5 pcs', price: 250 },
        { id: 'plate-sheesh', name: 'Sheesh kebab box',   serves: '3 pcs', price: 100, group: 'With their own sides', desc: 'Served with tzatziki and garlic pita' },
        { id: 'plate-chicken-skewers', name: 'Chicken skewers', price: 120, group: 'With their own sides', desc: 'Served with chips' },
        { id: 'plate-steak-skewers',   name: 'Steak skewers',   price: 160, group: 'With their own sides', desc: 'Served with chips' },
      ],
      family: [
        {
          id: 'family-braaipack', name: 'Braaipack', price: 320,
          desc: 'Chicken fillet, T-bone steak, 2 chops, 2 sausages, 2 sides, 2 garlic pitas',
          choices: sidePicks(2),
        },
        {
          id: 'family-pack', name: 'Family pack', price: 1200,
          desc: '4 chicken fillets, 2 T-bones, 4 rump steaks, 6 chops, 4 sheesh kebabs, 6 sausages, 1 wors, 2 large sides, 6 garlic pitas',
          choices: sidePicks(2, 'Large side'),
        },
        {
          id: 'family-chops', name: '1kg chops', price: 450,
          desc: '4 sides, 4 garlic pitas',
          choices: sidePicks(4),
        },
        {
          id: 'family-chicken', name: 'Full chicken', price: 300,
          desc: '4 sides, 4 garlic pitas',
          choices: sidePicks(4),
        },
      ],
      sides: SIDES.map(name => ({
        id: `side-${name.toLowerCase().replace(/\s+/g, '-')}`,
        name,
        sizes: sideSizes,
      })),
      snacks: [
        { id: 'snack-sausages', name: 'Sausages',        price: 20  },
        { id: 'snack-ribs',     name: 'Beef short ribs', price: 100 },
      ],
    },
  },

  // ── Order drawer ──────────────────────────────────
  cart: {
    notesPlaceholder: 'Any notes? e.g. steak well done, allergies…',
  },

  // ── How to order ──────────────────────────────────
  // Add `hours` and `location` here once the owner confirms them.
  visit: {
    heading: 'How to order',
    steps: [
      { title: 'Pick your food',      body: 'Tap Add next to anything on the menu. Family meals let you choose your sides.' },
      { title: 'Send it on WhatsApp', body: 'Open your order and tap send. WhatsApp opens with everything written out for you.' },
      { title: 'Wait for the reply',  body: 'Sizzlers will confirm your order and tell you when it will be ready.' },
    ],
  },

  delivery: {
    // Closing line of the WhatsApp order message
    orderClosing: 'Please confirm my order and when it will be ready. Thank you!',
  },

  // ── Footer ────────────────────────────────────────
  footer: {
    navLinks: [
      { href: '#menu',  label: 'Menu'         },
      { href: '#visit', label: 'How to order' },
    ],
  },

  // ── SEO ───────────────────────────────────────────
  // No `url` yet: layout.jsx uses the Vercel address until there is a domain.
  seo: {
    title:       'Sizzlers Flame Grills | Order on WhatsApp',
    description: 'Flame-grilled rolls, meat plates, family packs and sides. See the menu and send your order on WhatsApp.',
    keywords:    'Sizzlers Flame Grills, flame grill, braai, steak roll, wors roll, meat plates, family meals',
    themeColor:  '#0C0B09',
    ogImage:     `${IMG}/share.jpg`,
  },
};
