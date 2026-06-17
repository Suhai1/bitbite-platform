// components/Ticker.jsx
// ─────────────────────────────────────────────────────
// Scrolling marquee strip between Hero and Story.
//
// PROPS:
//   items → array of strings from business.ticker
//           e.g. ['Authentic Kunafe', 'Handmade Daily', ...]
//
// HOW THE SEAMLESS LOOP WORKS:
//   We render the items array TWICE side by side.
//   The CSS animation slides the track left by 50%.
//   When it reaches the halfway point (end of first set),
//   it loops back to 0 — which looks identical because
//   the second set is the same as the first.
//   This creates a perfectly seamless infinite scroll.
//
// Server Component — pure CSS animation, no interactivity.
// ─────────────────────────────────────────────────────

export default function Ticker({ items }) {

  // Double the items for the seamless loop effect
  const doubled = [...items, ...items];

  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {doubled.map((item, index) => (
          // We use index as the key here because the list
          // is static and never reorders — safe to do so.
          <span key={index}>
            {item}
            {/* Decorative separator dot between items */}
            <span className="ticker-dot"> ✦ </span>
          </span>
        ))}
      </div>
    </div>
  );
}
