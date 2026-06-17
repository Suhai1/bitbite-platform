'use client';

// components/MenuCard.jsx
// ─────────────────────────────────────────────────────
// A single menu item card in the grid.
//
// PROPS:
//   item        → menu item object from business config
//                 { id, name, desc, price, serves,
//                   badge, badgeClass, img, imgAlt }
//   index       → position in the list (for animation delay)
//   onAddToCart → function to call when "Add to Order" clicked
//
// VANILLA → REACT MIGRATION:
//   Vanilla: built HTML strings with template literals,
//            then used innerHTML to inject them,
//            then re-attached click listeners manually.
//
//   React:   JSX describes the card structure directly.
//            onClick is declared right on the button.
//            No innerHTML, no querySelector, no manual listeners.
//
// WHY NO data-id ATTRIBUTE:
//   In vanilla JS, we stored the item id in data-id so we
//   could look it up when the button was clicked.
//   In React, we already have the item object in scope,
//   so we just pass it directly to onAddToCart(item).
// ─────────────────────────────────────────────────────

export default function MenuCard({ item, index, onAddToCart }) {
  return (
    <article
      className="menu-card"
      // Stagger the fade-up animation based on card position.
      // Card 0 animates at 0.05s, card 1 at 0.10s, etc.
      style={{ animationDelay: `${index * 0.06}s` }}
    >

      {/* Card image with badge overlaid in top-right corner */}
      <div className="card-img-wrap">
        <img
          src={item.img}
          alt={item.imgAlt}
          loading="lazy"
        />
        {/* Badge class comes from config: 'badge-popular',
            'badge-signature', or 'badge-premium' */}
        <span className={`card-badge ${item.badgeClass}`}>
          {item.badge}
        </span>
      </div>

      {/* Card text content */}
      <div className="card-body">
        <h3 className="card-name">{item.name}</h3>
        <p className="card-desc">{item.desc}</p>

        <div className="card-footer">
          <div>
            {/* Price in Rands */}
            <div className="card-price">R{item.price}</div>
            <div className="card-serves">{item.serves}</div>
          </div>

          {/*
            Add to Order button.
            onClick passes the entire item object to
            onAddToCart, which calls addToCart in page.jsx,
            which calls setCart, which triggers a re-render.
            No DOM manipulation needed — React handles it.
          */}
          <button
            className="add-btn"
            onClick={() => onAddToCart(item)}
            aria-label={`Add ${item.name} to order`}
          >
            Add to Order
          </button>
        </div>
      </div>

    </article>
  );
}
