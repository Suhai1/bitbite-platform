'use client';

// components/Navbar.jsx
// ─────────────────────────────────────────────────────
// A plain top bar: small wordmark on the left, text
// links on the right. Gets a hairline border once the
// page is scrolled. Collapses to a toggle on mobile.
// ─────────────────────────────────────────────────────

import { useState, useEffect } from 'react';
import { splitName } from './Wordmark';

export default function Navbar({ business }) {
  const [isScrolled,   setIsScrolled]   = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 40);
      setIsMobileOpen(false);
    }
    function handleClickOutside(e) {
      if (!e.target.closest('#navbar')) setIsMobileOpen(false);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('click', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  // Smooth-scroll to a section, leaving room for the fixed bar.
  function handleNavClick(e, href) {
    e.preventDefault();
    setIsMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  }

  const { the, main, sub } = splitName(business.name);

  return (
    <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
      <div className="nav-inner">
        <a href="#hero" className="nav-logo" onClick={(e) => handleNavClick(e, '#hero')}>
          {the && <span>{the} </span>}{main} <span>{sub}</span>
        </a>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={isMobileOpen}
          onClick={() => setIsMobileOpen(prev => !prev)}
        >
          {isMobileOpen ? 'Close' : 'Menu'}
        </button>

        <ul className={`nav-links${isMobileOpen ? ' open' : ''}`}>
          {business.footer.navLinks.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#menu" className="nav-cta" onClick={(e) => handleNavClick(e, '#menu')}>
              Order
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
