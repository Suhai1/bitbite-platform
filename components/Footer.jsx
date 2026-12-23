// components/Footer.jsx
// ─────────────────────────────────────────────────────
// A quiet sign-off: the wordmark, contact details,
// and the brand promise line from the printed menu.
// ─────────────────────────────────────────────────────

import Wordmark from './Wordmark';

export default function Footer({ business }) {
  const { footer, name, whatsapp, phone, location } = business;
  const year = new Date().getFullYear();

  return (
    <footer id="footer">
      <Wordmark name={name} className="wordmark-footer" />
      <p className="footer-contact">
        <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">{phone}</a>
        {location && <><span aria-hidden="true"> · </span>{location}</>}
      </p>
      {footer.promise && (
        <p className="footer-promise">
          {footer.promise.map((p, i) => (
            <span key={p}>{i > 0 && <span aria-hidden="true"> | </span>}{p}</span>
          ))}
        </p>
      )}
      <p className="footer-copy">
        &copy; {year} {name}
        <span aria-hidden="true"> · </span>
        Ordering by <a href="https://bitbite.co.za">BitBite</a>
      </p>
    </footer>
  );
}
