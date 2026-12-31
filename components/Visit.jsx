// components/Visit.jsx
// ─────────────────────────────────────────────────────
// How to order (a numbered list) and order hours
// (a dotted price-list style table), side by side.
// Without hours in the config, only contacts show.
// ─────────────────────────────────────────────────────

export default function Visit({ business }) {
  const { visit, whatsapp, phone, location } = business;
  const phones = business.phones || [phone];

  return (
    <section id="visit">
      <div className="visit-grid">
        <div className="visit-col reveal-up">
          <h2 className="section-title">{visit.heading}</h2>
          <ol className="steps">
            {visit.steps.map(step => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="visit-col reveal-up">
          {visit.hours ? (
            <>
              <h2 className="section-title">Order hours</h2>
              <ul className="hours-list">
                {visit.hours.map(h => (
                  <li className="menu-line" key={h.day}>
                    <span className="menu-line-name">{h.day}</span>
                    <span className="menu-line-leader" aria-hidden="true" />
                    <span className="menu-line-price">{h.time}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <h2 className="section-title">Contact</h2>
          )}
          <p className="contact-lines">
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-link">
              WhatsApp {phone}
            </a>
            {phones.map(p => (
              <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="text-link">Call {p}</a>
            ))}
          </p>
          {location && <p className="area-note">Serving {location}</p>}
        </div>
      </div>
    </section>
  );
}
