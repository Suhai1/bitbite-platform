'use client';

// components/MenuSection.jsx
// ─────────────────────────────────────────────────────
// The menu, laid out like a printed price list.
//
// Every category from business.menu.tabs is shown on
// the page at once (no tabs), each with one photo
// beside its list. Items render as
//   "Unbaked ............ R160   Add"
//
// Items can be grouped by size: give items the same
// `group` (e.g. 'Medium') and an optional `groupNote`
// (e.g. 'Serves 4–6'). `label` is the short line text
// shown under the group; `name` is still what goes in
// the cart and the WhatsApp message.
//
// A category without `img` shows as a plain list.
// `tagline` is a short line under its title, and
// `layout` is a class for themes to place it with.
// ─────────────────────────────────────────────────────

import Ornament from './Ornament';
import MenuLine from './MenuLine';

// Turns a flat item list into [{ group, note, items }].
// Consecutive items without a group share one untitled group.
function groupItems(items) {
  const groups = [];
  items.forEach(item => {
    const last = groups[groups.length - 1];
    if (last && last.group === (item.group || null)) {
      last.items.push(item);
    } else {
      groups.push({ group: item.group || null, note: item.groupNote || null, items: [item] });
    }
  });
  return groups;
}

export default function MenuSection({ business, onAddToCart, cart = [] }) {
  const { tabs, items, intro, note } = business.menu;

  return (
    <section id="menu">
      <header className="menu-header reveal-up">
        <h2 className="section-title section-title-caps">The Menu</h2>
        <Ornament />
        {intro && <p className="menu-intro">{intro}</p>}
      </header>

      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          className={`menu-category reveal-up${i % 2 ? ' flip' : ''}${tab.layout ? ` layout-${tab.layout}` : ''}`}
          id={`menu-${tab.id}`}
        >
          {tab.img && (
            <figure className="menu-category-photo">
              <img src={tab.img} alt={tab.imgAlt || tab.label} loading="lazy" />
            </figure>
          )}

          <div className="menu-category-list">
            <h3 className="menu-category-title">{tab.label}</h3>
            {tab.tagline && <p className="menu-category-tagline">{tab.tagline}</p>}
            {tab.intro && <p className="menu-category-intro">{tab.intro}</p>}

            {groupItems(items[tab.id] || []).map(g => (
              <div className="menu-group" key={g.group || g.items[0].id}>
                {g.group && (
                  <p className="menu-group-title">
                    {g.group}
                    {g.note && <span> ({g.note})</span>}
                  </p>
                )}
                <ul>
                  {g.items.map(item => (
                    <MenuLine
                      key={item.id}
                      item={item}
                      cart={cart}
                      onAddToCart={onAddToCart}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}

      {note && <p className="menu-note reveal-up">{note}</p>}
    </section>
  );
}
