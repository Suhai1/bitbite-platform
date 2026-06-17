// components/Story.jsx
// ─────────────────────────────────────────────────────
// The About / Our Story section.
//
// PROPS:
//   business → the full business config object
//
// READS FROM CONFIG:
//   business.about.heading  → section headline
//   business.about.body1    → first paragraph
//   business.about.body2    → second paragraph
//   business.about.stats    → array of { num, label }
//   business.hero.mainImage → main photo (reused here)
//   business.hero.mainAlt   → alt text for main photo
//   business.gallery[1]     → second photo for the pip
//
// Server Component — no interactivity needed.
// ─────────────────────────────────────────────────────

export default function Story({ business }) {
  const { about, hero, gallery } = business;

  // Use the second gallery photo for the pip image,
  // falling back to the hero pip image if no gallery exists.
  const pipPhoto = gallery?.[1] || { src: hero.pipImage, alt: hero.pipAlt };

  return (
    <section id="about">
      <div className="about-grid">

        {/* ── Left column — text + stats ── */}
        <div className="about-left reveal-left">
          <p className="section-label">Our Story</p>
          <h2 className="section-title">{about.heading}</h2>

          <p className="body-text">{about.body1}</p>
          <p className="body-text">{about.body2}</p>

          {/*
            Stats grid — loops over the stats array from config.
            Each stat has a num (the big number) and a label.
            e.g. { num: '100%', label: 'Handmade' }
          */}
          <div className="stats-grid">
            {about.stats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <span className="stat-num">{stat.num}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right column — photos ── */}
        <div className="about-right reveal-right">
          <div className="about-image-block">

            {/* Main large photo */}
            <div className="about-img-frame">
              <img
                src={hero.mainImage}
                alt={hero.mainAlt}
                loading="lazy"
              />
              <div className="about-img-overlay">
                <p className="about-img-caption">
                  {business.location}
                </p>
              </div>
            </div>

            {/* Bottom row — small pip photo + quote block */}
            <div className="about-pip-row">
              <div className="about-pip">
                <img
                  src={pipPhoto.src}
                  alt={pipPhoto.alt}
                  loading="lazy"
                />
              </div>
              <div className="about-accent-block">
                <p>
                  &quot;Every bite carries a<br />
                  <em>lifetime of tradition.&quot;</em>
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
