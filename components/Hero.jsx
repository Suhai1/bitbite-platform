// components/Hero.jsx
// ─────────────────────────────────────────────────────
// Full-height hero section — the first thing visitors see.
//
// PROPS:
//   business → the full business config object
//
// READS FROM CONFIG:
//   business.hero.eyebrow      → small text above the headline
//   business.hero.mainImage    → large product photo
//   business.hero.pipImage     → small corner photo
//   business.hero.badgeText    → text on the gold circle badge
//   business.tagline           → main headline
//   business.description       → subheading paragraph
//   business.whatsapp          → WhatsApp number for the ghost button
//
// Server Component — no interactivity needed here,
// so no "use client" directive required.
// ─────────────────────────────────────────────────────

export default function Hero({ business }) {
  const { hero, tagline, description, whatsapp } = business;

  // Build the WhatsApp URL for the ghost button
  const waUrl = `https://wa.me/${whatsapp}`;

  return (
    <section id="hero">
      {/* Background gradient — colours come from CSS vars */}
      <div className="hero-bg-pattern"></div>

      <div className="hero-inner">

        {/* ── Left column — text content ── */}
        <div className="hero-content">

          <p className="hero-eyebrow reveal-up">
            {hero.eyebrow}
          </p>

          {/*
            The tagline is split into two parts:
            The italic first word and the rest of the text.
            e.g. "Crafted for those who truly taste."
            → <em>Crafted</em> for those who truly taste.
          */}
          <h1 className="hero-title reveal-up">
            <em>{tagline.split(' ')[0]}</em>{' '}
            {tagline.split(' ').slice(1).join(' ')}
          </h1>

          <p className="hero-sub reveal-up">
            {description}
          </p>

          <div className="hero-actions reveal-up">
            <a href="#menu" className="btn-primary">
              {hero.ctaPrimary}
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              {hero.ctaSecondary}
            </a>
          </div>

        </div>

        {/* ── Right column — stacked images ── */}
        <div className="hero-image-col reveal-right">
          <div className="hero-img-stack">

            {/* Main large product photo */}
            <div className="hero-img-main">
              <img
                src={hero.mainImage}
                alt={hero.mainAlt}
                loading="eager"
              />
            </div>

            {/* Small corner pip photo */}
            <div className="hero-img-pip">
              <img
                src={hero.pipImage}
                alt={hero.pipAlt}
                loading="eager"
              />
            </div>

            {/* Gold circle badge */}
            <div className="hero-img-badge">
              <span className="badge-ring">
                {/*
                  badgeText uses \n for line breaks.
                  We split on \n and join with <br /> tags.
                */}
                {hero.badgeText.split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < hero.badgeText.split('\n').length - 1 && <br />}
                  </span>
                ))}
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* Scroll hint at bottom left */}
      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}
