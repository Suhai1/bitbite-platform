'use client';

// components/Navbar.jsx
// ─────────────────────────────────────────────────────
// Fixed navigation bar at the top of every page.
//
// PROPS:
//   business → the full business config object
//
// WHAT IT DOES:
//   - Shows the business name as a styled text logo
//   - Goes dark and blurred when the user scrolls down
//   - Has a hamburger menu for mobile screens
//   - Closes the mobile menu when scrolling or
//     clicking outside the navbar
//
// VANILLA → REACT MIGRATION:
//   Vanilla: navbar.classList.toggle('scrolled', scrollY > 40)
//   React:   const [isScrolled, setIsScrolled] = useState(false)
//            → className={isScrolled ? 'scrolled' : ''}
//
//   Vanilla: navLinks.classList.toggle('open')
//   React:   const [isMobileOpen, setIsMobileOpen] = useState(false)
//            → className={isMobileOpen ? 'nav-links open' : 'nav-links'}
// ─────────────────────────────────────────────────────

import { useState, useEffect } from 'react';

export default function Navbar({ business }) {

  // true when the page has scrolled past 40px
  const [isScrolled,    setIsScrolled]    = useState(false);

  // true when the mobile hamburger menu is open
  const [isMobileOpen,  setIsMobileOpen]  = useState(false);

  // ── Scroll + outside click listeners ──────────────
  useEffect(() => {

    // Darken navbar on scroll, close mobile menu
    function handleScroll() {
      setIsScrolled(window.scrollY > 40);
      setIsMobileOpen(false);
    }

    // Close mobile menu when clicking outside the navbar
    function handleClickOutside(e) {
      if (!e.target.closest('#navbar')) {
        setIsMobileOpen(false);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('click', handleClickOutside);

    // Cleanup: remove listeners when component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  // ── Smooth scroll to section ───────────────────────
  // Intercepts anchor clicks and scrolls smoothly
  // instead of jumping, accounting for the navbar height.
  function handleNavClick(e, href) {
    e.preventDefault();
    setIsMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  }

  // The nav links — built from the footer navLinks in the
  // business config so they stay in sync.
  const navLinks = business.footer.navLinks;

  return (
    <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
      <div className="nav-inner">

        {/* Logo — business name as styled text */}
        <a
          href="#hero"
          className="nav-logo"
          onClick={(e) => handleNavClick(e, '#hero')}
        >
          <span className="logo-the">THE</span>
          <span className="logo-main">
            {/* Show just the main business name word.
                e.g. "The Kunafe Connoisseur" → "KUNAFE" */}
            {business.name.replace(/^the\s/i, '').split(' ')[0].toUpperCase()}
          </span>
          <span className="logo-sub">
            {/* Show everything after the first word */}
            {business.name.replace(/^the\s/i, '').split(' ').slice(1).join(' ').toUpperCase()}
          </span>
        </a>

        {/* Hamburger button — only visible on mobile */}
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={isMobileOpen}
          onClick={() => setIsMobileOpen(prev => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation links */}
        <ul className={`nav-links${isMobileOpen ? ' open' : ''}`}>
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#menu"
              className="nav-cta"
              onClick={(e) => handleNavClick(e, '#menu')}
            >
              Order Now
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}
