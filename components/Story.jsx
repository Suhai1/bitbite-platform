// components/Story.jsx
// ─────────────────────────────────────────────────────
// A short note about the business beside one photo.
// Plain text on the page, no stat tiles or quote boxes.
// ─────────────────────────────────────────────────────

export default function Story({ business }) {
  const { about, hero } = business;
  const photo = about.image
    ? { src: about.image, alt: about.imageAlt }
    : { src: hero.pipImage, alt: hero.pipAlt };

  return (
    <section id="about">
      <div className="about-grid">
        <div className="about-text reveal-up">
          <h2 className="section-title">{about.heading}</h2>
          <p className="body-text">{about.body1}</p>
          {about.body2 && <p className="body-text">{about.body2}</p>}
          {about.signoff && <p className="about-signoff">{about.signoff}</p>}
        </div>
        <figure className="about-photo reveal-up">
          <img src={photo.src} alt={photo.alt} loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
