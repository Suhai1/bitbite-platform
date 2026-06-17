// components/Gallery.jsx
// ─────────────────────────────────────────────────────
// Full-width photo gallery strip section.
//
// PROPS:
//   business → the full business config object
//
// READS FROM CONFIG:
//   business.gallery → array of { src, alt, tall }
//   tall: true makes the image take up more vertical space
//
// Server Component — CSS handles hover animations,
// no JavaScript interactivity needed.
// ─────────────────────────────────────────────────────

export default function Gallery({ business }) {
  const { gallery } = business;

  return (
    <section id="gallery">

      <div className="gallery-header reveal-up">
        <p className="section-label">The Real Thing</p>
        <h2 className="section-title">
          Golden, gooey, &amp; gorgeous.
        </h2>
      </div>

      <div className="gallery-strip">
        {gallery.map((photo, index) => (
          <div
            key={photo.alt}
            // 'tall' makes the image taller in the CSS grid
            className={`gallery-item${photo.tall ? ' tall' : ''} reveal-up`}
            // Stagger the reveal animation per photo
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
            />
          </div>
        ))}
      </div>

    </section>
  );
}
