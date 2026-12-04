// components/Wordmark.jsx
// ─────────────────────────────────────────────────────
// The business name set like the printed menu:
// a small "THE", the main word large, the rest spaced.
// e.g. "The Kunafe Connoisseur" → THE / KUNAFE / CONNOISSEUR
// ─────────────────────────────────────────────────────

export function splitName(name) {
  const hasThe = /^the\s/i.test(name);
  const words  = name.replace(/^the\s/i, '').split(' ');
  return {
    the:  hasThe ? 'The' : '',
    main: words[0],
    sub:  words.slice(1).join(' '),
  };
}

export default function Wordmark({ name, as: Tag = 'div', className = '' }) {
  const { the, main, sub } = splitName(name);
  return (
    <Tag className={`wordmark ${className}`}>
      {the && <span className="wordmark-the">{the}</span>}
      <span className="wordmark-main">{main}</span>
      {sub && <span className="wordmark-sub">{sub}</span>}
    </Tag>
  );
}
