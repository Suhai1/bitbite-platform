// components/Gallery.jsx
// ─────────────────────────────────────────────────────
// A plain row of photos with small captions.
// ─────────────────────────────────────────────────────

export default function Gallery({ business }) {
  const { gallery } = business;
  return (
    <section id="gallery">
      <div className="gallery-row">
        {gallery.map(photo => (
          <figure key={photo.src} className="gallery-item reveal-up">
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
