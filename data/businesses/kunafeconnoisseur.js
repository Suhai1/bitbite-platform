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
    'Kunafe and baklava, made by hand and to order. ' +
    'Kunafe comes baked, or unbaked for you to finish in your own oven.',
  location: 'Port Elizabeth & Uitenhage',
  about: {
    // Short note shown beside a photo in the About section
    heading: 'Made by hand, one tray at a time.',
    body1:
      'The Kunafe Connoisseur makes kunafe and baklava to order in ' +
      'Port Elizabeth and Uitenhage. We cater for any event and supply ' +
      'eateries and restaurants.',
    body2:
      'Live kunafe stations at your event can also be arranged.',
    image:    '/images/kunafeconnoisseur/kunafe-unbaked-large.jpg',
    imageAlt: 'Two large unbaked kunafe trays on a wooden board',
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
    primary:      '#8A6A2C', // Gold — rules, headings, buttons (matches the printed menu)
    primaryLight: '#B09A5E', // Lighter gold — hover states
    primaryPale:  '#D4C08A', // Pale gold — text on dark bg
    background:   '#F4EEE1', // Cream — page background
    backgroundAlt:'#EBE3D0', // Slightly darker cream — photo placeholders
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
    about:       true,
    menu:        true,
    delivery:    true,  // The "Ready to order?" CTA banner
    gallery:     true,
    visit:       true,  // Hours + ordering info
    footer:      true,
  },

  // ── Hero ──────────────────────────────────────────
  // Images shown in the full-height hero section.
  hero: {
    mainImage:    '/images/kunafeconnoisseur/kunafe-baked-slice.jpg',
    mainAlt:      'Baked kunafe cut into slices, with rose petals and pistachios',
    pipImage:     '/images/kunafeconnoisseur/kunafe-baked-slice.jpg',
    pipAlt:       'Sliced baked kunafe with rose petals',
    eyebrow:      'Handmade in Port Elizabeth & Uitenhage', // photo caption
    ctaPrimary:   'See the menu',
    ctaSecondary: 'Or message us on WhatsApp',
  },

  // ── Menu ──────────────────────────────────────────
  // Shown as a printed-style price list. Each tab is a
  // category with its own photo and short intro.
  // Items: id, name (used in the cart + WhatsApp message),
  //        price, and optionally:
  //        group + groupNote — e.g. 'Medium', 'Serves 4–6'
  //        label — short text shown under the group, e.g. 'Unbaked'
  //        serves — shown beside ungrouped items
  // Prices match the printed menu card.
  menu: {
    intro: 'Everything is made to order. We recommend ordering at least a week or two in advance. Same-day requests are considered, but availability is not guaranteed.',
    note:
      'Tip: remove the top phyllo, fill with ice cream of your choice and replace the top. ' +
      'Serve immediately, or freeze until needed.',
    tabs: [
      {
        id:     'kunafe',
        label:  'Kunafe',
        intro:  'Fine kataifi pastry over a creamy cheese filling made with loads of mozzarella, soaked in rose and citrus syrup and finished with a generous crown of crushed pistachios. Take it unbaked and bake it at home, or have it baked for you.',
        img:    '/images/kunafeconnoisseur/kunafe-baked-large.jpg',
        imgAlt: 'Golden baked kunafe with rose petals and pistachios',
      },
      {
        id:     'baklava',
        label:  'Baklava',
        intro:  'Pure pistachios and ground almonds between crisp layers of phyllo pastry. Each sheet is smothered in pure ghee and baked to perfection.',
        img:    '/images/kunafeconnoisseur/baklava-tray.jpg',
        imgAlt: 'Full baklava tray with syrup being poured',
      },
    ],
    items: {
      kunafe: [
        { id: 'ku-med-unbaked',   name: 'Medium Kunafe — Unbaked', group: 'Medium', groupNote: 'serves 4–6',   label: 'Unbaked', price: 160 },
        { id: 'ku-med-baked',     name: 'Medium Kunafe — Baked',   group: 'Medium', groupNote: 'serves 4–6',   label: 'Baked',   price: 200 },
        { id: 'ku-large-unbaked', name: 'Large Kunafe — Unbaked',  group: 'Large',  groupNote: 'serves 12–16', label: 'Unbaked', price: 320 },
        { id: 'ku-large-baked',   name: 'Large Kunafe — Baked',    group: 'Large',  groupNote: 'serves 12–16', label: 'Baked',   price: 340 },
      ],
      baklava: [
        { id: 'bak-full',  name: 'Baklava Full Tray',   label: 'Full tray',   price: 1000 },
        { id: 'bak-block', name: 'Baklava Large Piece', label: 'Large piece', price: 30  },
      ],
    },
  },

  // ── Gallery ───────────────────────────────────────
  // A plain row of photos with optional captions.
  gallery: [
    { src: '/images/kunafeconnoisseur/kunafe-unbaked-medium.jpg', alt: 'Medium unbaked kunafe trays', caption: 'Medium, unbaked' },
    { src: '/images/kunafeconnoisseur/baklava-block.jpg',         alt: 'A large piece of baklava on a plate', caption: 'Baklava, large piece' },
    { src: '/images/kunafeconnoisseur/baklava-dozen.jpg',         alt: 'Baklava boxed for collection', caption: 'Boxed for collection' },
  ],

  // ── Visit / Hours ─────────────────────────────────
  // Ordering steps and hours shown in the Visit section.
  visit: {
    heading: 'How to order',
    steps: [
      {
        title: 'Message us',
        body:  'Message us on WhatsApp or call 083 721 2463 to place your order.',
      },
      {
        title: 'Order ahead',
        body:  'We recommend ordering at least a week or two in advance. Same-day requests are considered, but availability is not guaranteed.',
      },
      {
        title: 'Collection',
        body:  'Orders are collected in Summerstrand. We\'ll confirm the collection time when you order.',
      },
      {
        title: 'Events and restaurants',
        body:  'We cater for any event and supply eateries and restaurants. Live kunafe stations can be arranged.',
      },
      {
        title: 'Baked or unbaked',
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
    // Closing line of the WhatsApp order message (collection only, no delivery)
    orderClosing: 'Please confirm availability and a collection time. Thank you!',
    heading: 'Ready to order?',
    body:
      'Place your order via WhatsApp and we\'ll confirm availability ' +
      'and a collection time. Collection is in Summerstrand.',
    cta: 'Order on WhatsApp',
  },

  // ── Footer ────────────────────────────────────────
  // Links shown in the footer navigation column.
  footer: {
    // Shown under the wordmark, as on the printed menu card.
    promise: ['Handcrafted', 'Freshly prepared', 'Quality ingredients'],
    tagline: 'Authentic Middle Eastern desserts, handcrafted with love in Port Elizabeth.',
    navLinks: [
      { href: '#about',    label: 'About'        },
      { href: '#menu',     label: 'Menu'         },
      { href: '#visit',    label: 'How to Order' },
    ],
  },

  // ── SEO ───────────────────────────────────────────
  // Meta tags for search engines and social sharing.
  seo: {
    title:       'The Kunafe Connoisseur — Artisan Middle Eastern Desserts | PE & Uitenhage',
    description: 'Authentic handmade kunafe and baklava in Port Elizabeth and Uitenhage. Catering for events and restaurants, live kunafe stations, baked or unbaked trays. Order via WhatsApp.',
    keywords:    'kunafe, kunafa, baklava, Middle Eastern desserts, Port Elizabeth, halaal, handmade',
    themeColor:  '#F4EEE1',
    ogImage:     'https://kunafeconnoisseur.vercel.app/images/kunafeconnoisseur/kunafe-unbaked-large.jpg',
    url:         'https://kunafeconnoisseur.vercel.app',
  },
};