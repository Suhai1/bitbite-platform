'use client';

// components/MenuSection.jsx
// ─────────────────────────────────────────────────────
// The full menu section — contains the tabs and card grid.
//
// PROPS:
//   business     → the full business config object
//   activeTab    → which tab is currently selected (string)
//   setActiveTab → function to change the active tab
//   onAddToCart  → function to add an item to the cart
//
// WHY "use client"?
//   This component receives onAddToCart which calls
//   setCart in page.jsx — a client-side state function.
//   Any component receiving interactive functions as
//   props must be a Client Component.
//
// HOW TABS WORK:
//   activeTab is a string matching a tab id in config.
//   e.g. 'kunafe' or 'baklava'
//   When a tab is clicked, setActiveTab updates the state
//   in page.jsx, which re-renders this component with the
//   new activeTab, which shows the right items.
// ─────────────────────────────────────────────────────

import MenuTabs from './MenuTabs';
import MenuCard from './MenuCard';

export default function MenuSection({
  business,
  activeTab,
  setActiveTab,
  onAddToCart,
}) {

  // Get the menu items for the currently active tab.
  // business.menu.items is an object keyed by tab id:
  // { kunafe: [...], baklava: [...] }
  const items = business.menu.items[activeTab] || [];

  return (
    <section id="menu">

      <div className="menu-header reveal-up">
        <p className="section-label">The Menu</p>
        <h2 className="section-title">Choose your indulgence.</h2>
        <p className="menu-intro">
          All items are made to order. Place your order in advance —
          same-day requests considered depending on availability.
        </p>
      </div>

      {/*
        MenuTabs renders the tab buttons.
        It receives the tabs array from the business config,
        the currently active tab, and a function to change it.
      */}
      <MenuTabs
        tabs={business.menu.tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/*
        The card grid — one MenuCard per item in the active tab.
        .map() loops over the items array and returns JSX for each.
        The `key` prop must be unique — we use item.id.
      */}
      <div className="menu-grid">
        {items.map((item, index) => (
          <MenuCard
            key={item.id}
            item={item}
            index={index}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

    </section>
  );
}
