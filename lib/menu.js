// lib/menu.js
// ─────────────────────────────────────────────────────
// Turns a menu item plus the customer's picks into one
// line in the order.
//
// Most items have no options and are added as they are.
// Two optional fields on a menu item add options:
//
//   sizes:   [{ id, label, price }]
//            Buttons on the line, e.g. Regular / Large.
//
//   choices: [{ label, options: ['Chips', ...] }]
//            Dropdowns the customer must fill in before
//            adding, e.g. the two sides in a family pack.
//
// Different picks become separate lines in the order, so
// two Braaipacks with different sides stay apart.
// ─────────────────────────────────────────────────────

// Returns { id, itemId, sizeId, picks, name, price },
// or null if the size or a pick is not on the menu.
export function buildOrderLine(item, { sizeId = null, picks = [] } = {}) {
  let { id, name, price } = item;

  if (item.sizes) {
    const size = item.sizes.find(s => s.id === sizeId);
    if (!size) return null;
    id    = `${id}|${size.id}`;
    name  = `${name}, ${size.label}`;
    price = size.price;
  }

  if (item.choices) {
    const valid = item.choices.every((c, i) => c.options.includes(picks[i]));
    if (!valid) return null;
    id   = `${id}|${picks.join('|')}`;
    name = `${name} (${picks.join(', ')})`;
  }

  return { id, itemId: item.id, sizeId, picks, name, price };
}

// Rebuilds a saved cart from the current menu, so old
// prices never show and removed items drop out.
export function refreshCart(saved, menu) {
  const allItems = Object.values(menu.items).flat();
  return saved
    .map(line => {
      const item = allItems.find(i => i.id === (line.itemId || line.id));
      const fresh = item && buildOrderLine(item, line);
      return fresh ? { ...fresh, qty: line.qty } : null;
    })
    .filter(Boolean);
}
