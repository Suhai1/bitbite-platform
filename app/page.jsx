'use client';

// app/page.jsx
// ─────────────────────────────────────────────────────
// The home page of the business site.
//
// This file does three jobs:
//
// 1. READS THE BUSINESS CONFIG
//    Gets the config for whichever business this
//    Vercel project is deployed for.
//
// 2. OWNS ALL SHARED STATE
//    Cart items and drawer open/closed.
//    These live here because multiple components need
//    them. Passing them down as props is called
//    "lifting state up" — a core React pattern.
//
// 3. RENDERS ONLY ENABLED SECTIONS
//    Each business config has a `sections` object that
//    specifies which sections to show. A burger vendor
//    might not need an ingredients tag cloud. A bakery
//    might not need a gallery. We check each section
//    before rendering it.
//
// WHY "use client"?
//    This file uses useState and useEffect which are
//    browser-only React features. Any file using hooks
//    must be marked as a Client Component.
// ─────────────────────────────────────────────────────

import { useState, useEffect }  from 'react';
import { getBusinessConfig }    from '@/data/businesses';

// Import all section components.
// Each one receives the business config as a prop
// so they can display the right content.
import Navbar      from '@/components/Navbar';
import Hero        from '@/components/Hero';
import Story       from '@/components/Story';
import MenuSection from '@/components/MenuSection';
import Delivery    from '@/components/Delivery';
import Gallery     from '@/components/Gallery';
import Visit       from '@/components/Visit';
import Footer      from '@/components/Footer';
import CartButton  from '@/components/CartButton';
import CartDrawer  from '@/components/CartDrawer';

export default function HomePage() {

  // Get the business config for this deployment.
  // This is the same config that layout.jsx used
  // to set the colours and fonts.
  const business = getBusinessConfig();

  // ── CART STATE ──────────────────────────────────────
  // The cart is an array of objects:
  // [{ id, name, price, qty }, ...]
  //
  // It starts empty on the server and on the first
  // browser render (so both match), then the saved cart
  // is loaded from localStorage straight after.
  const [cart, setCart] = useState([]);
  const [cartLoaded, setCartLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(`${business.id}-cart`) || '[]');
      // Refresh names and prices from the current menu, and
      // drop anything no longer on it, so a cart saved before
      // a price change never shows the old price.
      const allItems = Object.values(business.menu.items).flat();
      const fresh = saved
        .map(c => {
          const item = allItems.find(i => i.id === c.id);
          return item ? { id: item.id, name: item.name, price: item.price, qty: c.qty } : null;
        })
        .filter(Boolean);
      setCart(fresh);
    } catch {
      setCart([]);
    }
    setCartLoaded(true);
  }, [business]);

  // ── DRAWER STATE ────────────────────────────────────
  // Controls whether the cart slide-out drawer is open.
  // true = visible, false = hidden off-screen.
  const [isCartOpen, setIsCartOpen] = useState(false);

  // ── PERSIST CART TO LOCALSTORAGE ────────────────────
  // Every time the cart changes, save it to localStorage.
  // The key includes the business ID so different
  // businesses on the same browser don't share carts.
  useEffect(() => {
    if (!cartLoaded) return; // don't overwrite the saved cart before it loads
    localStorage.setItem(`${business.id}-cart`, JSON.stringify(cart));
  }, [cart, cartLoaded, business.id]);

  // ── SCROLL REVEAL ANIMATIONS ────────────────────────
  // Watches for elements with the .reveal-up class. When they scroll into view,
  // adds the .revealed class which triggers the CSS
  // transition defined in globals.css.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Stop watching after it's revealed —
            // no need to keep observing.
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const targets = document.querySelectorAll(
      '.reveal-up'
    );
    targets.forEach((el) => observer.observe(el));

    // Cleanup: disconnect the observer when the
    // component unmounts to prevent memory leaks.
    return () => observer.disconnect();
  }, []);

  // ── CART FUNCTIONS ──────────────────────────────────
  // These replace the DOM-manipulation functions from
  // the original vanilla JS app.js. Instead of manually
  // updating the DOM, we call setCart() with a new array
  // and React re-renders everything automatically.

  // Add an item to the cart, or increment its quantity
  // if it's already there.
  function addToCart(item) {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) {
        // Item already in cart — increment quantity.
        // We use .map() to return a new array with the
        // updated item (never mutate state directly).
        return prev.map(c =>
          c.id === item.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      // New item — append to end of cart array.
      return [...prev, {
        id:    item.id,
        name:  item.name,
        price: item.price,
        qty:   1,
      }];
    });
  }

  // Remove an item from the cart entirely.
  function removeFromCart(id) {
    setCart(prev => prev.filter(c => c.id !== id));
  }

  // Change an item's quantity by delta (+1 or -1).
  // If quantity drops to 0, remove the item.
  function changeQty(id, delta) {
    setCart(prev => {
      const item = prev.find(c => c.id === id);
      if (!item) return prev;
      if (item.qty + delta <= 0) return prev.filter(c => c.id !== id);
      return prev.map(c =>
        c.id === id ? { ...c, qty: c.qty + delta } : c
      );
    });
  }

  // ── DERIVED VALUES ──────────────────────────────────
  // Calculated from cart state — not stored separately.
  // React recalculates these on every render.
  const totalQty   = cart.reduce((sum, c) => sum + c.qty, 0);
  const totalPrice = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  // Shorthand for the sections config — cleaner to read below.
  const sections = business.sections;

  // ── RENDER ──────────────────────────────────────────
  // Each section is only rendered if it's enabled in
  // the business config's sections object.
  // e.g. if sections.gallery is false, the Gallery
  // component never renders for that business.
  return (
    <>
      {/* Navbar is always shown — every site needs it */}
      <Navbar business={business} />

      <main>

        {/* Hero — full height landing section */}
        {sections.hero && (
          <Hero business={business} />
        )}

        {/* About / Story section */}
        {sections.about && (
          <Story business={business} />
        )}

        {/*
          Menu section — printed-style price list.
          Receives cart functions as props so
          MenuCard can trigger addToCart.
        */}
        {sections.menu && (
          <MenuSection
            business={business}
            onAddToCart={addToCart}
            cart={cart}
          />
        )}

        {/* Delivery / "Ready to order?" CTA banner */}
        {sections.delivery && (
          <Delivery business={business} />
        )}

        {/* Photo gallery strip */}
        {sections.gallery && (
          <Gallery business={business} />
        )}

        {/* Visit / hours + ordering info */}
        {sections.visit && (
          <Visit business={business} />
        )}

        {/* Footer */}
        {sections.footer && (
          <Footer business={business} />
        )}

      </main>

      {/*
        Cart UI — sits outside <main> so it floats
        over the page content.

        CartButton only appears when totalQty > 0.
        CartDrawer slides in from the right.
      */}
      <CartButton
        totalQty={totalQty}
        totalPrice={totalPrice}
        onOpen={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        totalPrice={totalPrice}
        onChangeQty={changeQty}
        onRemove={removeFromCart}
        business={business}
      />
    </>
  );
}