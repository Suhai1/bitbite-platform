'use client';

// components/MenuLine.jsx
// ─────────────────────────────────────────────────────
// One line of the price list. Three kinds:
//
//   plain    "Steak roll ........ R140   Add"
//   sizes    "Chips ....  Regular R30   Large R70"
//   choices  "Braaipack ........ R320   Choose"
//            opens dropdowns, e.g. Side 1 and Side 2
//
// See lib/menu.js for the `sizes` and `choices` fields.
// ─────────────────────────────────────────────────────

import { useState } from 'react';
import { buildOrderLine } from '@/lib/menu';

export default function MenuLine({ item, cart, onAddToCart }) {
  const [isOpen, setIsOpen] = useState(false);
  const [picks,  setPicks]  = useState([]);

  const qty = cart
    .filter(c => c.itemId === item.id)
    .reduce((sum, c) => sum + c.qty, 0);

  function submitChoices(e) {
    e.preventDefault();
    const line = buildOrderLine(item, { picks });
    if (!line) return;
    onAddToCart(line);
    setPicks([]);
    setIsOpen(false);
  }

  const panelId = `choices-${item.id}`;

  return (
    <li className="menu-line">
      <span className="menu-line-name">
        {item.label || item.name}
        {item.serves && !item.groupNote && <small> {item.serves}</small>}
      </span>
      <span className="menu-line-leader" aria-hidden="true" />

      {item.sizes ? (
        item.sizes.map(size => {
          const line = buildOrderLine(item, { sizeId: size.id });
          const sizeQty = cart.find(c => c.id === line.id)?.qty || 0;
          return (
            <button
              key={size.id}
              className={`menu-line-size${sizeQty ? ' in-cart' : ''}`}
              onClick={() => onAddToCart(line)}
              aria-label={`Add ${line.name}, R${size.price}, to order`}
            >
              <span>{sizeQty ? `Added ${sizeQty}` : size.label}</span>
              <b>R{size.price}</b>
            </button>
          );
        })
      ) : (
        <>
          <span className="menu-line-price">R{item.price}</span>
          {item.choices ? (
            <button
              className={`menu-line-add${qty && !isOpen ? ' in-cart' : ''}`}
              onClick={() => setIsOpen(open => !open)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              aria-label={isOpen ? `Close ${item.name} options` : `Choose options for ${item.name}`}
            >
              {isOpen ? 'Close' : qty ? `Added ${qty}` : 'Choose'}
            </button>
          ) : (
            <button
              className={`menu-line-add${qty ? ' in-cart' : ''}`}
              onClick={() => onAddToCart(buildOrderLine(item))}
              aria-label={`Add ${item.name} to order`}
            >
              {qty ? `Added ${qty}` : 'Add'}
            </button>
          )}
        </>
      )}

      {item.desc && <p className="menu-line-desc">{item.desc}</p>}

      {item.choices && isOpen && (
        <form className="menu-line-choices" id={panelId} onSubmit={submitChoices}>
          {item.choices.map((choice, i) => (
            <label key={choice.label}>
              <span>{choice.label}</span>
              <select
                required
                value={picks[i] || ''}
                onChange={e => {
                  const next = item.choices.map((_, n) => picks[n] || '');
                  next[i] = e.target.value;
                  setPicks(next);
                }}
              >
                <option value="" disabled>Choose…</option>
                {choice.options.map(o => <option key={o}>{o}</option>)}
              </select>
            </label>
          ))}
          <button type="submit" className="btn-primary">Add to order</button>
        </form>
      )}
    </li>
  );
}
