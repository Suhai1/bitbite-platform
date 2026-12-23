'use client';

// components/CartDrawer.jsx
// ─────────────────────────────────────────────────────
// The slide-out cart drawer — the most complex component.
//
// PROPS:
//   isOpen      → boolean: whether the drawer is visible
//   onClose     → function to close the drawer
//   cart        → array of cart items [{ id, name, price, qty }]
//   totalPrice  → number: sum of all items × quantities
//   onChangeQty → function(id, delta) for +/- buttons
//   onRemove    → function(id) for remove button
//   business    → the full business config object
//
// OWN STATE (local to this component):
//   instructions → text in the special instructions textarea
//   cooldown     → seconds remaining on WhatsApp resend cooldown
//
// THE COOLDOWN TIMER:
//   When the user clicks "Send Order via WhatsApp", we set
//   cooldown to 30. A useEffect watches cooldown and runs a
//   setInterval that decrements it every second.
//   When it hits 0 the interval stops and the button re-enables.
//   The cleanup function clears the interval if the component
//   unmounts mid-countdown to prevent memory leaks.
// ─────────────────────────────────────────────────────

import { useState, useEffect } from 'react';
import CartItem                from './CartItem';
import { supabase }            from '@/lib/supabase';

const WA_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  totalPrice,
  onChangeQty,
  onRemove,
  business,
}) {

  // Special instructions textarea value
  const [instructions, setInstructions] = useState('');

  // Countdown timer — 0 means no cooldown active
  const [cooldown, setCooldown] = useState(0);

  // ── Lock body scroll when drawer is open ───────────
  // Prevents the background page from scrolling
  // while the cart drawer is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // ── Countdown timer ────────────────────────────────
  // Runs whenever cooldown changes.
  // If cooldown > 0, start a 1-second interval.
  // Each tick decrements cooldown by 1.
  // When it hits 0, the interval stops automatically.
  //
  // We use the functional form `prev => prev - 1` inside
  // setInterval because the interval closes over the
  // initial value of cooldown (stale closure) — using
  // the function form always gets the latest value.
  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setInterval(() => {
      setCooldown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Cleanup: clear interval if component unmounts
    // or if cooldown resets before reaching 0.
    return () => clearInterval(timer);
  }, [cooldown]);

  // ── WhatsApp order handler ─────────────────────────
  // Builds the order message and opens WhatsApp.
  // Also logs the order click to Supabase for analytics.
  async function handleWhatsAppOrder() {
    if (cart.length === 0) {
      alert('Please add at least one item to your order.');
      return;
    }
    if (cooldown > 0) return;

    // Build the order message
    const lines = cart.map(
      c => `• ${c.name} x${c.qty} — R${c.price * c.qty}`
    );
    let message = `Hello! I'd like to place an order from ${business.name}:\n\n`;
    message += lines.join('\n');
    message += `\n\n*Total: R${totalPrice}*`;
    if (instructions.trim()) {
      message += `\n\nSpecial instructions: ${instructions.trim()}`;
    }
    message += `\n\n${business.delivery?.orderClosing || 'Please confirm availability and arrange delivery/collection. Thank you!'}`;

    // Open WhatsApp with the pre-filled message
    const url = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');

    // ── Log to Supabase analytics ──────────────────
    // Logs which business got an order, what was ordered,
    // and the total value. Used for the analytics dashboard.
    // We check supabase is not null first (it's null if
    // the env vars are missing).
    if (supabase) {
      try {
        await supabase.from('order_clicks').insert({
          business_id:   business.id,
          business_name: business.name,
          items: cart.map(c => ({
            name:  c.name,
            qty:   c.qty,
            price: c.price,
          })),
          total: totalPrice,
        });
      } catch (err) {
        // Log the error but don't interrupt the user's
        // experience — analytics failure is silent.
        console.error('Analytics error:', err);
      }
    }

    // Start the 30-second cooldown to prevent spam.
    // Setting this triggers the useEffect above.
    setCooldown(30);
  }

  return (
    <>
      {/*
        Backdrop overlay — clicking it closes the drawer.
        The 'open' class makes it visible (opacity: 1).
        The CSS transition handles the fade animation.
      */}
      <div
        className={`cart-overlay${isOpen ? ' open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* The drawer — slides in from the right */}
      <aside className={`cart-drawer${isOpen ? ' open' : ''}`}>

        {/* Header */}
        <div className="cart-header">
          <h3>Your Order</h3>
          <button
            className="cart-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            Close
          </button>
        </div>

        {/* Items list */}
        <div className="cart-items">
          {/*
            Conditional rendering with ternary operator:
            If cart is empty → show empty message.
            If cart has items → map over them and render CartItem.
          */}
          {cart.length === 0 ? (
            <div className="cart-empty">
              Your order is empty.<br />
              Add something delicious from the menu.
            </div>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onChangeQty={onChangeQty}
                onRemove={onRemove}
              />
            ))
          )}
        </div>

        {/* Footer — instructions, total, send button */}
        <div className="cart-footer">

          {/*
            Controlled textarea:
            value={instructions} makes React own the value.
            onChange updates the instructions state on every keystroke.
            This replaces document.getElementById('specialInstructions').value
          */}
          <div className="cart-instructions">
            <label htmlFor="specialInstructions">
              Special Instructions
            </label>
            <textarea
              id="specialInstructions"
              rows={3}
              placeholder={business.cart?.notesPlaceholder || 'Any notes? e.g. extra syrup, allergen info…'}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </div>

          {/* Estimated total */}
          <div className="cart-total">
            <span>Estimated Total</span>
            <span className="cart-total-amount">R{totalPrice}</span>
          </div>

          {/*
            Send button.
            Disabled and faded during the cooldown period.
            React handles disabled state via the `disabled` prop —
            no manual DOM manipulation needed.
          */}
          <button
            className="btn-primary btn-wa"
            onClick={handleWhatsAppOrder}
            disabled={cooldown > 0}
            style={{ opacity: cooldown > 0 ? 0.5 : 1 }}
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d={WA_PATH} />
            </svg>
            Send Order via WhatsApp
          </button>

          {/*
            Cooldown countdown message.
            Only rendered when cooldown > 0.
            Vanilla equivalent: waCooldownEl.style.display = 'block'
          */}
          {cooldown > 0 && (
            <p className="wa-cooldown">
              You can send another message in {cooldown}s
            </p>
          )}

        </div>
      </aside>
    </>
  );
}
