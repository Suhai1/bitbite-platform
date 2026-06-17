// components/Footer.jsx
// ─────────────────────────────────────────────────────
// Three-column footer at the bottom of every page.
//
// PROPS:
//   business → the full business config object
//
// READS FROM CONFIG:
//   business.name            → business name for logo
//   business.footer.tagline  → short brand description
//   business.footer.navLinks → array of { href, label }
//   business.whatsapp        → WhatsApp number
//   business.phone           → display phone number
//   business.location        → city/area text
//
// Server Component — no interactivity needed.
// ─────────────────────────────────────────────────────

export default function Footer({ business }) {
  const { footer, name, whatsapp, phone, location } = business;

  // Extract logo parts from the business name.
  // Same logic as Navbar.jsx.
  const logoMain = name.replace(/^the\s/i, '').split(' ')[0].toUpperCase();
  const logoSub  = name.replace(/^the\s/i, '').split(' ').slice(1).join(' ').toUpperCase();

  // Get the current year for the copyright notice
  const year = new Date().getFullYear();

  // Pre-filled WhatsApp order message
  const waMessage = encodeURIComponent(
    `Hi, I would like to place an order from ${name}!`
  );
  const waUrl = `https://wa.me/${whatsapp}?text=${waMessage}`;

  return (
    <footer id="footer">
      <div className="footer-grid">

        {/* ── Column 1 — Brand ── */}
        <div className="footer-col footer-brand">
          <div className="footer-logo">
            <span className="logo-the">THE</span>
            <span className="logo-main">{logoMain}</span>
            <span className="logo-sub">{logoSub}</span>
          </div>
          <p className="footer-tagline">{footer.tagline}</p>
          <p className="footer-copy">
            &copy; {year} {name}.<br />All rights reserved.
          </p>
        </div>

        {/* ── Column 2 — Navigation ── */}
        <div className="footer-col">
          <h4>Navigate</h4>
          <ul>
            {footer.navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Column 3 — Contact ── */}
        <div className="footer-col">
          <h4>Get in Touch</h4>
          <ul>
            <li>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: {phone}
              </a>
            </li>
            <li>
              <a href={`tel:${phone.replace(/\s/g, '')}`}>
                Call: {phone}
              </a>
            </li>
            <li>
              <span>{location}, South Africa</span>
            </li>
          </ul>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary footer-wa-btn"
          >
            Order on WhatsApp
          </a>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="footer-bottom-bar">
        <p>Made with ✦ for lovers of fine food</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.7rem', opacity: '0.4', letterSpacing: '0.1em' }}>
          Powered by{' '}
          <a
            href="https://bitbite.co.za"
            style={{ color: 'inherit', textDecoration: 'none' }}
          >
            BitBite
          </a>
        </p>
      </div>
    </footer>
  );
}
