// data/businesses/kunafeconnoisseur.js
// ─────────────────────────────────────────────────────
// Complete configuration for The Kunafe Connoisseur.
//
// This file is the ONLY place you need to edit when
// making content changes for this business.
// No component files need to change — they all read
// their data from this config.
//
// TO ADD A NEW BUSINESS:
// Copy this entire file, rename it to the new
// business ID, and fill in their details.
// ─────────────────────────────────────────────────────

export const business = {

  // ── Identity ──────────────────────────────────────
  // Core business information shown throughout the site.
  id:       'kunafeconnoisseur',
  name:     'The Kunafe Connoisseur',
  tagline:  'Crafted for those who truly taste.',
  description:
    'Authentic kunafe & baklava, handmade with creamy cheese filling ' +
    'and crowned with crushed pistachios. A tradition you can order today.',
  location: 'Port Elizabeth & Uitenhage',
  about: {
    // Short paragraph shown in the About/Story section
    heading: 'A dessert with centuries of soul.',
    body1:
      'The Kunafe Connoisseur was born from a deep love of Middle Eastern ' +
      'pastry craftsmanship. We believe kunafe isn\'t just a sweet — ' +
      'it\'s a centrepiece, a conversation, a memory shared around a table.',
    body2:
      'Every tray we prepare follows time-honoured technique: fine kataifi ' +
      'pastry layered over a luscious cheese filling, soaked in fragrant ' +
      'syrup, and finished with a generous crown of crushed pistachios.',
    // Stats shown in the About section grid
    stats: [
      { num: '100%', label: 'Handmade'         },
      { num: '2',    label: 'Cities Served'     },
      { num: 'Family', label: 'Sized Trays'     },
      { num: '∞',    label: 'Smiles Guaranteed' },
    ],
  },

  // ── Contact ───────────────────────────────────────
  // WhatsApp number in international format (no + or spaces).
  // This is the number all orders are sent to.
  whatsapp: '27837212463',
  phone:    '083 721 2463',

  // ── Colours ───────────────────────────────────────
  // These are injected as CSS variables in layout.jsx.
  // Every component uses var(--clr-primary) etc.
  // Change these to completely retheme the site.
  colors: {
    primary:      '#8B7340', // Gold — main brand colour
    primaryLight: '#B09A5E', // Lighter gold — hover states
    primaryPale:  '#D4C08A', // Pale gold — text on dark bg
    background:   '#F5F0E4', // Cream — page background
    backgroundAlt:'#EDE7D4', // Slightly darker cream — card bg
    dark:         '#141210', // Near black — hero, menu section
    darkAlt:      '#1E1A15', // Slightly lighter dark — card bg
    text:         '#2C2418', // Dark brown — body text
    textMuted:    '#6B5E44', // Muted brown — secondary text
    accent:       '#6B8C4E', // Pistachio green — badges
    accentLight:  '#A8C47A', // Light pistachio — badge text
    white:        '#FDFAF5', // Off white
  },

  // ── Typography ────────────────────────────────────
  // Google Fonts loaded in layout.jsx.
  // display = headings, body = paragraphs and UI text.
  fonts: {
    display: 'Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600',
    body:    'Jost:wght@300;400;500;600',
    // How to reference them in CSS:
    displayName: "'Cormorant Garamond', Georgia, serif",
    bodyName:    "'Jost', sans-serif",
  },

  // ── Sections ──────────────────────────────────────
  // Set any section to false to hide it on this site.
  // The component still exists — it just won't render.
  sections: {
    hero:        true,
    ticker:      true,
    about:       true,
    menu:        true,
    delivery:    true,  // The "Ready to order?" CTA banner
    gallery:     true,
    ingredients: true,  // The tag cloud section
    visit:       true,  // Hours + ordering info
    footer:      true,
  },

  // ── Hero ──────────────────────────────────────────
  // Images shown in the full-height hero section.
  hero: {
    mainImage:    '/images/kunafeconnoisseur/kunafe-unbaked-large.jpg',
    mainAlt:      'Two large unbaked kunafe trays on wooden board',
    pipImage:     '/images/kunafeconnoisseur/kunafe-baked-slice.jpg',
    pipAlt:       'Sliced baked kunafe with rose petals',
    badgeText:    'Handmade\nDaily',
    eyebrow:      'Port Elizabeth & Uitenhage',
    ctaPrimary:   'Explore the Menu',
    ctaSecondary: 'WhatsApp Us',
  },

  // ── Ticker ────────────────────────────────────────
  // Words that scroll across the ticker strip.
  ticker: [
    'Authentic Kunafe',
    'Handmade Daily',
    'Creamy Cheese Filling',
    'Crushed Pistachios',
    'Baked or Unbaked',
    'Family Trays Available',
    'Same Day on Request',
    'PE & Uitenhage',
  ],

  // ── Menu ──────────────────────────────────────────
  // Menu tabs and items.
  // Each tab has an id, label, and array of items.
  // Items have: id, name, desc, price, serves,
  //             badge, badgeClass, img, imgAlt
  menu: {
    tabs: [
      { id: 'kunafe',  label: 'Kunafe'  },
      { id: 'baklava', label: 'Baklava' },
    ],
    items: {
      kunafe: [
        {
          id:         'ku-med-unbaked',
          name:       'Medium Kunafe — Unbaked',
          desc:       'Our classic kunafe ready to bake at home. Creamy cheese filling layered in golden kataifi pastry, finished with crushed pistachios.',
          price:      140,
          serves:     'Serves 4–6',
          badge:      'Popular',
          badgeClass: 'badge-popular',
          img:        '/images/kunafeconnoisseur/kunafe-unbaked-medium.jpg',
          imgAlt:     'Medium unbaked kunafe trays with branded card',
        },
        {
          id:         'ku-med-baked',
          name:       'Medium Kunafe — Baked',
          desc:       'Freshly baked to perfection. Same irresistible cheese filling and pistachio crown, served ready to enjoy.',
          price:      160,
          serves:     'Serves 4–6',
          badge:      'Ready to Eat',
          badgeClass: 'badge-signature',
          img:        '/images/kunafeconnoisseur/kunafe-baked-slice.jpg',
          imgAlt:     'Sliced baked kunafe with rose petals and pistachios',
        },
        {
          id:         'ku-large-unbaked',
          name:       'Large Kunafe — Unbaked',
          desc:       'The showstopper for gatherings. A generous family-sized tray you finish in your own oven. Serves 12–16.',
          price:      300,
          serves:     'Serves 12–16',
          badge:      'Family Tray',
          badgeClass: 'badge-premium',
          img:        '/images/kunafeconnoisseur/kunafe-unbaked-large.jpg',
          imgAlt:     'Two large unbaked kunafe trays on wooden board',
        },
        {
          id:         'ku-large-baked',
          name:       'Large Kunafe — Baked',
          desc:       'Our largest tray, baked golden and ready for your table. The centrepiece every celebration deserves. Serves 12–16.',
          price:      320,
          serves:     'Serves 12–16',
          badge:      'Signature',
          badgeClass: 'badge-signature',
          img:        '/images/kunafeconnoisseur/kunafe-baked-large.jpg',
          imgAlt:     'Golden baked kunafe with rose petals and pistachios',
        },
      ],
      baklava: [
        {
          id:         'bak-full',
          name:       'Baklava Full Tray',
          desc:       'A complete tray of our handcrafted baklava. Layers of delicate filo pastry, premium nuts, and fragrant honey syrup.',
          price:      700,
          serves:     'Full Tray',
          badge:      'Premium',
          badgeClass: 'badge-premium',
          img:        '/images/kunafeconnoisseur/baklava-tray.jpg',
          imgAlt:     'Full baklava tray with syrup being poured',
        },
        {
          id:         'bak-dozen',
          name:       'Baklava — 1 Dozen',
          desc:       'Twelve pieces of our golden, nut-filled baklava. A sweet gift or the perfect addition to your dessert spread.',
          price:      70,
          serves:     '12 Pieces',
          badge:      'Popular',
          badgeClass: 'badge-popular',
          img:        '/images/kunafeconnoisseur/baklava-dozen.jpg',
          imgAlt:     'Baklava dozen pieces in delivery boxes',
        },
        {
          id:         'bak-block',
          name:       'Baklava Big Blocks',
          desc:       'Our generously cut baklava blocks — thick, rich, and indulgent. Available individually.',
          price:      25,
          serves:     'Per Block',
          badge:      'Individual',
          badgeClass: 'badge-signature',
          img:        '/images/kunafeconnoisseur/baklava-block.jpg',
          imgAlt:     'Individual baklava block on plate with fork',
        },
      ],
    },
  },

  // ── Gallery ───────────────────────────────────────
  // Photos shown in the gallery strip section.
  // tall: true makes the image taller in the grid.
  gallery: [
    { src: '/images/kunafeconnoisseur/kunafe-unbaked-large.jpg', alt: 'Two large unbaked kunafe trays', tall: true  },
    { src: '/images/kunafeconnoisseur/kunafe-baked-large.jpg',   alt: 'Golden baked kunafe',            tall: false },
    { src: '/images/kunafeconnoisseur/baklava-tray.jpg',         alt: 'Syrup poured over baklava',      tall: false },
    { src: '/images/kunafeconnoisseur/kunafe-unbaked-medium.jpg',alt: 'Medium kunafe trays',             tall: true  },
    { src: '/images/kunafeconnoisseur/baklava-block.jpg',        alt: 'Baklava block on plate',         tall: false },
  ],

  // ── Ingredients / Tag Cloud ───────────────────────
  // Tags shown in the ingredients section.
  // size: 'large' makes the tag bigger.
  // style: 'accent' gives it the brand accent colour.
  ingredients: [
    { text: 'Kataifi Pastry',  size: 'large'  },
    { text: 'Pistachios',      size: 'normal' },
    { text: 'Rose Syrup',      size: 'normal', style: 'accent' },
    { text: 'Creamy Cheese',   size: 'large'  },
    { text: 'Orange Blossom',  size: 'normal' },
    { text: 'Golden Butter',   size: 'normal', style: 'accent' },
    { text: 'Walnuts',         size: 'normal' },
    { text: 'Flaky Filo',      size: 'large'  },
    { text: 'Honey',           size: 'normal', style: 'accent' },
    { text: 'Pure Cane Sugar', size: 'normal' },
    { text: 'Cardamom',        size: 'normal' },
    { text: 'Love & Craft',    size: 'large'  },
  ],

  // ── Visit / Hours ─────────────────────────────────
  // Ordering steps and hours shown in the Visit section.
  visit: {
    heading: 'How it works.',
    steps: [
      {
        icon:  '📱',
        title: 'WhatsApp First',
        body:  'Message us on WhatsApp or call 083 721 2463 to place your order.',
      },
      {
        icon:  '🕐',
        title: 'Order in Advance',
        body:  'We recommend ordering a day ahead. Same-day requests considered based on availability.',
      },
      {
        icon:  '🚗',
        title: 'Delivery & Collection',
        body:  'We serve PE and Uitenhage. Arrange delivery or collection when you order.',
      },
      {
        icon:  '🍽️',
        title: 'Baked or Unbaked',
        body:  'Prefer to bake it yourself? We offer unbaked trays for a fresh-from-the-oven experience.',
      },
    ],
    hours: [
      { day: 'Monday – Thursday', time: '9:00 – 20:00' },
      { day: 'Friday',            time: '9:00 – 18:00' },
      { day: 'Saturday',          time: '9:00 – 20:00' },
      { day: 'Sunday',            time: 'By Request'   },
    ],
  },

  // ── Delivery CTA Banner ───────────────────────────
  // The "Ready to order?" banner section.
  delivery: {
    eyebrow: 'Ready to order?',
    heading: 'Your table deserves the finest.',
    body:
      'We deliver across Port Elizabeth and Uitenhage. Place your order ' +
      'via WhatsApp and we\'ll confirm availability and arrange delivery or collection.',
    cta: 'Order on WhatsApp',
  },

  // ── Footer ────────────────────────────────────────
  // Links shown in the footer navigation column.
  footer: {
    tagline: 'Authentic Middle Eastern desserts, handcrafted with love in Port Elizabeth.',
    navLinks: [
      { href: '#about',    label: 'Our Story'    },
      { href: '#menu',     label: 'Menu'         },
      { href: '#features', label: 'Ingredients'  },
      { href: '#visit',    label: 'How to Order' },
    ],
  },

  // ── SEO ───────────────────────────────────────────
  // Meta tags for search engines and social sharing.
  seo: {
    title:       'The Kunafe Connoisseur — Artisan Middle Eastern Desserts | PE & Uitenhage',
    description: 'Authentic handmade kunafe and baklava in Port Elizabeth and Uitenhage. Family-sized trays, creamy cheese filling, baked or unbaked. Order via WhatsApp.',
    keywords:    'kunafe, kunafa, baklava, Middle Eastern desserts, Port Elizabeth, halaal, handmade',
    themeColor:  '#8B7340',
    ogImage:     'https://kunafeconnoisseur.vercel.app/images/kunafeconnoisseur/kunafe-unbaked-large.jpg',
    url:         'https://kunafeconnoisseur.vercel.app',
  },
};