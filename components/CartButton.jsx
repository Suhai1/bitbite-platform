'use client';

// components/CartButton.jsx
// ─────────────────────────────────────────────────────
// A slim bar pinned to the bottom of the screen once
// something is in the order. Shows count and total.
// Hidden while the order is empty.
// ─────────────────────────────────────────────────────

export default function CartButton({ totalQty, totalPrice, onOpen }) {
  if (totalQty === 0) return null;
  return (
    <button className="cart-float" aria-label="View your order" onClick={onOpen}>
      <span>Your order · {totalQty} {totalQty === 1 ? 'item' : 'items'}</span>
      <span>R{totalPrice} <span aria-hidden="true">→</span></span>
    </button>
  );
}
