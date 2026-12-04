// components/Ornament.jsx
// ─────────────────────────────────────────────────────
// A thin gold rule with a small diamond in the middle,
// borrowed from the printed menu. Used between
// sections instead of boxes or background changes.
// ─────────────────────────────────────────────────────

export default function Ornament({ className = '' }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <span className="ornament-mark">✦</span>
    </div>
  );
}
