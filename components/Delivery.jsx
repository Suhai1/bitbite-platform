// components/Delivery.jsx
// ─────────────────────────────────────────────────────
// A short, centred call to order on WhatsApp.
// Sits on the page itself, no coloured banner.
// ─────────────────────────────────────────────────────

import Ornament from './Ornament';

export default function Delivery({ business }) {
  const { delivery, whatsapp } = business;
  const waMessage = encodeURIComponent(`Hi, I would like to place an order from ${business.name}.`);
  const waUrl = `https://wa.me/${whatsapp}?text=${waMessage}`;

  return (
    <section id="cta-banner">
      <div className="cta-inner reveal-up">
        <Ornament />
        <h2 className="section-title">{delivery.heading}</h2>
        <p className="body-text">{delivery.body}</p>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
          {delivery.cta}
        </a>
      </div>
    </section>
  );
}
