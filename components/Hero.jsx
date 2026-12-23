// components/Hero.jsx
// ─────────────────────────────────────────────────────
// Opens like the printed menu: the name set large in
// spaced serif capitals, the phone number between two
// rules, then one wide photo. No overlapping images,
// badges or floating frames.
// ─────────────────────────────────────────────────────

import Wordmark from './Wordmark';

export default function Hero({ business }) {
  const { hero, description, whatsapp, phone, name } = business;
  const waUrl = `https://wa.me/${whatsapp}`;

  // With a logo image, the logo is the masthead.
  if (hero.logoImage) {
    return (
      <section id="hero" className="hero-logo">
        <h1><img src={hero.logoImage} alt={name} /></h1>
        <div className="hero-below">
          <p className="hero-sub">{description}</p>
          <a href="#menu" className="btn-primary">{hero.ctaPrimary}</a>
        </div>
      </section>
    );
  }

  return (
    <section id="hero">
      <div className="hero-masthead reveal-up">
        <Wordmark name={name} as="h1" className="wordmark-hero" />
        <p className="hero-phone">
          <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
        </p>
        <p className="hero-sub">{description}</p>
        <div className="hero-actions">
          <a href="#menu" className="btn-primary">{hero.ctaPrimary}</a>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-link">
            {hero.ctaSecondary}
          </a>
        </div>
      </div>

      <figure className="hero-photo reveal-up">
        <img src={hero.mainImage} alt={hero.mainAlt} loading="eager" />
        {hero.eyebrow && <figcaption>{hero.eyebrow}</figcaption>}
      </figure>
    </section>
  );
}
