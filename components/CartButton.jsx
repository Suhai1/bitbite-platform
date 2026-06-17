'use client';

// components/CartButton.jsx
// ─────────────────────────────────────────────────────
// The floating cart button in the bottom-right corner.
// Only visible when there are items in the cart.
//
// PROPS:
//   totalQty → total number of items across all cart entries
//   onOpen   → function to open the cart drawer
//
// CONDITIONAL RENDERING:
//   If totalQty is 0, we return null — the button
//   simply doesn't exist in the DOM.
//   When items are added, totalQty becomes > 0,
//   React re-renders, and the button appears with
//   a pop animation defined in globals.css.
//
// VANILLA EQUIVALENT:
//   if (qty > 0) cartBtn.style.display = 'flex';
//   else cartBtn.style.display = 'none';
// ─────────────────────────────────────────────────────

export default function CartButton({ totalQty, onOpen }) {

  // Return nothing if cart is empty.
  // This is cleaner than toggling display:none via CSS.
  if (totalQty === 0) return null;

  return (
    <button
      className="cart-float"
      aria-label="Open cart"
      onClick={onOpen}
    >
      {/* Cart emoji */}
      🛒{' '}
      {/*
        totalQty re-renders automatically whenever
        the cart state changes in page.jsx.
        No manual DOM update needed.
      */}
      <span>{totalQty}</span>
    </button>
  );
}
