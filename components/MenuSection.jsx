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
// ─────────────────────────────────────────────────────

import Ornament from './Ornament';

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

function MenuLine({ item, label, onAddToCart, qty }) {
  return (
    <li className="menu-line">
      <span className="menu-line-name">
        {label}
        {item.serves && !item.group && <small> {item.serves}</small>}
      </span>
      <span className="menu-line-leader" aria-hidden="true" />
      <span className="menu-line-price">R{item.price}</span>
      <button
        className={`menu-line-add${qty ? ' in-cart' : ''}`}
        onClick={() => onAddToCart(item)}
        aria-label={`Add ${item.name} to order`}
      >
        {qty ? `Added ${qty}` : 'Add'}
      </button>
    </li>
  );
}

export default function MenuSection({ business, onAddToCart, cart = [] }) {
  const { tabs, items, intro, note } = business.menu;
  const qtyFor = (id) => cart.find(c => c.id === id)?.qty || 0;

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
          className={`menu-category reveal-up${i % 2 ? ' flip' : ''}`}
          id={`menu-${tab.id}`}
        >
          {tab.img && (
            <figure className="menu-category-photo">
              <img src={tab.img} alt={tab.imgAlt || tab.label} loading="lazy" />
            </figure>
          )}

          <div className="menu-category-list">
            <h3 className="menu-category-title">{tab.label}</h3>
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
                      label={item.label || item.name}
                      onAddToCart={onAddToCart}
                      qty={qtyFor(item.id)}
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
