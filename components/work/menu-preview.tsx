import { ArrowUpRight, Leaf, ShoppingBag } from "lucide-react";

const menuItems = [
  { name: "Paneer tikka", detail: "Smoky, spiced cottage cheese", price: "₹240", mark: "P" },
  { name: "Dal makhani", detail: "Slow-cooked black lentils", price: "₹220", mark: "D" },
];

export function MenuPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`menu-preview${compact ? " menu-preview--compact" : ""}`}
      aria-label="Illustrative preview of a mobile digital restaurant menu"
    >
      <div className="menu-preview__topline">
        <span className="menu-preview__brand">
          <span className="menu-preview__brand-mark">G</span>
          <span>MENU PREVIEW</span>
        </span>
        <span className="menu-preview__open">
          <span /> OPEN
        </span>
      </div>
      <div className="menu-preview__intro">
        <span className="menu-preview__tag">TODAY&apos;S MENU</span>
        <h3>A good meal<br />starts here.</h3>
        <p>Explore the menu, at your pace.</p>
      </div>
      <div className="menu-preview__tabs" aria-hidden="true">
        <span className="is-selected">Popular</span>
        <span>Starters</span>
        <span>Mains</span>
      </div>
      <div className="menu-preview__items">
        {menuItems.map((item) => (
          <div className="menu-preview__item" key={item.name}>
            <div className={`menu-preview__dish menu-preview__dish--${item.mark.toLowerCase()}`}>
              <Leaf size={17} strokeWidth={1.6} aria-hidden="true" />
            </div>
            <div className="menu-preview__item-copy">
              <strong>{item.name}</strong>
              <span>{item.detail}</span>
              <b>{item.price}</b>
            </div>
            <span className="menu-preview__add" aria-hidden="true">+</span>
          </div>
        ))}
      </div>
      <div className="menu-preview__cart">
        <span className="menu-preview__cart-icon">
          <ShoppingBag size={16} aria-hidden="true" />
        </span>
        <span><strong>Your order</strong><small>Review your selections</small></span>
        <ArrowUpRight size={17} aria-hidden="true" />
      </div>
      {!compact ? (
        <div className="menu-preview__caption">
          <span>AN IDEA, MADE PRACTICAL</span>
          <span>01 / 04</span>
        </div>
      ) : null}
    </div>
  );
}
