import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader/PageHeader";

export const metadata: Metadata = {
  title: "Your Cart | HIM Prakriti",
  description: "Review your selected Himalayan goods.",
};

const cartItems = [
  {
    id: 1,
    title: "Wild Spiti Honey",
    subtitle: "Raw & Unfiltered • 500g",
    price: "₹1,250",
    image: "/images/raw_honey_jar_1778229062162.png",
    quantity: 1,
  },
  {
    id: 2,
    title: "Slow-Press Dates Syrup",
    subtitle: "Cold Extracted • 250ml",
    price: "₹1,850",
    image: "/images/dates_syrup_jar_1778229076302.png",
    quantity: 2,
  }
];

export default function CartPage() {
  return (
    <>
      <PageHeader
        eyebrow="Your Selection"
        title="The Cart"
        description="A quiet assembly of nature's finest, waiting to journey to your home."
      />

      <section className="cart-section">
        <div className="container">
          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-image-wrap">
                    <img src={item.image} alt={item.title} className="item-image" />
                  </div>
                  <div className="item-details">
                    <h3 className="item-title">{item.title}</h3>
                    <p className="item-subtitle">{item.subtitle}</p>
                    <div className="item-bottom">
                      <div className="item-actions">
                        <div className="quantity-selector">
                          <button aria-label="Decrease quantity">−</button>
                          <span>{item.quantity}</span>
                          <button aria-label="Increase quantity">+</button>
                        </div>
                        <button className="remove-btn">Remove</button>
                      </div>
                      <div className="item-price">{item.price}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary-wrap">
              <div className="cart-summary">
                <h3 className="summary-title">Order Summary</h3>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹4,950</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-row total-row">
                  <span>Total</span>
                  <span>₹4,950</span>
                </div>
                <button className="checkout-btn">
                  Proceed to Checkout
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
                <div className="secure-checkout">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0110 0v4"></path>
                  </svg>
                  <span>Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .cart-section {
          padding: 6rem 0 10rem;
          background-color: var(--ivory);
          min-height: 50vh;
        }
        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 4rem;
          align-items: start;
        }
        .cart-items {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .cart-item {
          display: flex;
          gap: 1.75rem;
          padding-bottom: 2rem;
          border-bottom: 1px solid rgba(26, 14, 10, 0.08);
          align-items: flex-start;
        }
        .item-image-wrap {
          width: 110px;
          min-width: 110px;
          aspect-ratio: 4/5;
          border-radius: 100px 100px 10px 10px;
          overflow: hidden;
          background: rgba(26, 14, 10, 0.05);
          flex-shrink: 0;
        }
        .item-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .cart-item:hover .item-image { transform: scale(1.05); }
        .item-details {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-width: 0;
        }
        .item-title {
          font-family: var(--font-cormorant), serif;
          font-size: 1.65rem;
          color: var(--crimson);
          margin: 0 0 0.3rem 0;
          line-height: 1.15;
        }
        .item-subtitle {
          font-size: 0.88rem;
          color: rgba(26, 14, 10, 0.6);
          margin: 0 0 1rem 0;
        }
        .item-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .item-actions {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }
        .quantity-selector {
          display: flex;
          align-items: center;
          border: 1px solid rgba(26, 14, 10, 0.15);
          border-radius: 30px;
          overflow: hidden;
          background: #ffffff;
        }
        .quantity-selector button {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: var(--crimson);
          font-size: 1.2rem;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .quantity-selector button:hover { background: rgba(26, 14, 10, 0.05); }
        .quantity-selector span {
          width: 32px;
          text-align: center;
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--ink);
        }
        .remove-btn {
          background: transparent;
          border: none;
          color: rgba(26, 14, 10, 0.5);
          font-size: 0.82rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          cursor: pointer;
          transition: color 0.2s ease;
          position: relative;
          padding: 0.25rem 0;
          font-family: var(--font-cinzel), serif;
        }
        .remove-btn::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; width: 100%; height: 1px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.3s ease;
        }
        .remove-btn:hover { color: var(--crimson); }
        .remove-btn:hover::after { transform: scaleX(1); transform-origin: left; }
        .item-price {
          font-family: var(--font-cormorant), serif;
          font-size: 1.35rem;
          color: var(--ink);
          font-weight: 600;
          white-space: nowrap;
        }

        /* ── Summary ── */
        .cart-summary-wrap {
          position: sticky;
          top: 120px;
        }
        .cart-summary {
          background: #ffffff;
          border-radius: 20px;
          padding: 2.25rem;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.04);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }
        .summary-title {
          font-family: var(--font-cormorant), serif;
          font-size: 1.85rem;
          color: var(--crimson);
          margin: 0 0 1.75rem 0;
          font-style: italic;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.1rem;
          font-size: 0.97rem;
          color: rgba(26, 14, 10, 0.75);
          gap: 1rem;
        }
        .summary-row span:last-child {
          text-align: right;
          font-size: 0.9rem;
        }
        .summary-divider {
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(200, 147, 58, 0.3), transparent);
          margin: 1.5rem 0;
        }
        .total-row {
          font-size: 1.2rem;
          color: var(--ink);
          font-weight: 600;
          margin-bottom: 2rem;
        }
        .total-row span:last-child { font-size: 1.2rem; }
        .checkout-btn {
          width: 100%;
          background: var(--crimson-deep);
          color: var(--ivory);
          border: none;
          padding: 1.1rem;
          border-radius: 40px;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
          min-height: 52px;
          font-family: var(--font-cinzel), serif;
        }
        .checkout-btn::before {
          content: '';
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
        }
        .checkout-btn:hover {
          background: var(--crimson);
          box-shadow: 0 10px 25px rgba(92, 18, 48, 0.35);
          transform: translateY(-2px);
        }
        .checkout-btn:hover::before { transform: translateX(100%); }
        .checkout-btn svg { transition: transform 0.3s ease; }
        .checkout-btn:hover svg { transform: translateX(4px); }
        .secure-checkout {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 1.25rem;
          color: rgba(26, 14, 10, 0.45);
          font-size: 0.82rem;
        }

        /* ── Mobile ── */
        @media (max-width: 900px) {
          .cart-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .cart-summary-wrap { position: static; }
        }

        @media (max-width: 768px) {
          .cart-section { padding: 4rem 0 6rem; }
        }

        @media (max-width: 480px) {
          .cart-section { padding: 3rem 0 5rem; }
          .cart-item {
            gap: 1.25rem;
            padding-bottom: 1.5rem;
          }
          .item-image-wrap {
            width: 88px;
            min-width: 88px;
          }
          .item-title { font-size: 1.4rem; }
          .item-bottom { flex-direction: column; align-items: flex-start; gap: 0.75rem; }
          .cart-summary { padding: 1.75rem; }
          .summary-title { font-size: 1.6rem; margin-bottom: 1.5rem; }
          .checkout-btn { font-size: 0.75rem; letter-spacing: 1.5px; }
        }
      `}</style>
    </>
  );
}
