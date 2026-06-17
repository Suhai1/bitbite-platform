'use client';

// components/CartItem.jsx
// ─────────────────────────────────────────────────────
// A single item row inside the cart drawer.
//
// PROPS:
//   item        → { id, name, price, qty }
//   onChangeQty → function(id, delta) — +1 or -1
//   onRemove    → function(id) — removes item entirely
//
// VANILLA EQUIVALENT:
//   Built as an HTML string inside updateCartUI(),
//   injected with innerHTML, then listeners added via
//   querySelectorAll('.qty-dec').forEach(btn => ...)
//
// REACT EQUIVALENT:
//   JSX describes the row structure directly.
//   onClick is declared right on each button.
//   When qty changes in page.jsx, React re-renders
//   this component automatically with the new qty.
// ─────────────────────────────────────────────────────

export default function CartItem({ item, onChangeQty, onRemove }) {
  return (
    <div className="cart-item">

      {/* Item name and unit price */}
      <div>
        <div className="cart-item-name">{item.name}</div>
        <div className="cart-item-price">R{item.price} each</div>
      </div>

      <div className="cart-item-controls">

        {/* Quantity controls */}
        <div className="qty-controls">

          {/* Decrease quantity — if qty reaches 0 the item
              is removed entirely (handled in page.jsx changeQty) */}
          <button
            className="qty-btn"
            onClick={() => onChangeQty(item.id, -1)}
            aria-label="Decrease quantity"
          >
            −
          </button>

          <span className="qty-num">{item.qty}</span>

          {/* Increase quantity */}
          <button
            className="qty-btn"
            onClick={() => onChangeQty(item.id, +1)}
            aria-label="Increase quantity"
          >
            +
          </button>

        </div>

        {/* Remove item entirely */}
        <button
          className="remove-item"
          onClick={() => onRemove(item.id)}
          aria-label="Remove item"
        >
          Remove
        </button>

      </div>
    </div>
  );
}
