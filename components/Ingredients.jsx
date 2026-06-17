// components/Ingredients.jsx
// ─────────────────────────────────────────────────────
// The ingredients / features tag cloud section.
//
// PROPS:
//   business → the full business config object
//
// READS FROM CONFIG:
//   business.ingredients → array of { text, size, style }
//   size:  'large'  → bigger tag with display font
//   size:  'normal' → standard tag size (default)
//   style: 'accent' → uses the brand accent colour
//   style: undefined → standard tag style (default)
//
// HOW CLASSNAMES ARE BUILT:
//   Each tag gets the base class 'tag'.
//   If size is 'large', we add 'tag-large'.
//   If style is 'accent', we add 'tag-accent'.
//   Result: 'tag tag-large tag-accent' etc.
//
// Server Component — no interactivity needed.
// ─────────────────────────────────────────────────────

export default function Ingredients({ business }) {
  const { ingredients } = business;

  return (
    <section id="features">

      <div className="features-header reveal-up">
        <p className="section-label">What goes in</p>
        <h2 className="section-title">
          Every ingredient tells a story.
        </h2>
      </div>

      <div className="tag-cloud reveal-up">
        {ingredients.map((tag) => {
          // Build the className string dynamically
          // based on the tag's size and style config.
          const classes = [
            'tag',
            tag.size === 'large'  ? 'tag-large'  : '',
            tag.style === 'accent' ? 'tag-accent' : '',
          ]
            .filter(Boolean)   // remove empty strings
            .join(' ');        // join into one class string

          return (
            <span key={tag.text} className={classes}>
              {tag.text}
            </span>
          );
        })}
      </div>

    </section>
  );
}
