import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader/PageHeader";
import ProductCard from "@/components/ProductCard/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop | HIM Prakriti",
  description: "The full HIM Prakriti collection — raw honeys, syrups, and heritage preserves from the Himalayas.",
};

const categories = ["All", "Honey", "Syrups", "Preserves"];

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Collection"
        title="Pure By Nature"
        description="Each jar a small homage to the place it came from — slowly gathered, never adulterated, always traceable to a single Himalayan source."
      />

      <section className="shop-section">
        <div className="container">
          <div className="shop-toolbar">
            <ul className="shop-categories">
              {categories.map((c, i) => (
                <li key={c} className={i === 0 ? "active" : ""}>
                  {c}
                </li>
              ))}
            </ul>
            <span className="shop-count">{products.length} pieces</span>
          </div>

          <div className="shop-grid">
            {products.map((product) => (
              <ProductCard key={product.slug} {...product} />
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .shop-section {
          padding: 6rem 0 8rem;
          background-color: var(--ivory);
          position: relative;
          overflow: hidden;
        }
        .shop-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C8933A' stroke-width='0.4' opacity='0.08'%3E%3Ccircle cx='40' cy='40' r='12'/%3E%3Cellipse cx='40' cy='22' rx='5' ry='17'/%3E%3Cellipse cx='40' cy='58' rx='5' ry='17'/%3E%3Cellipse cx='22' cy='40' rx='17' ry='5'/%3E%3Cellipse cx='58' cy='40' rx='17' ry='5'/%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }
        .shop-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 2rem;
          margin-bottom: 4rem;
          border-bottom: 1px solid rgba(200, 147, 58, 0.25);
          position: relative;
          z-index: 1;
        }
        .shop-categories {
          display: flex;
          gap: 2rem;
          list-style: none;
        }
        .shop-categories li {
          font-family: var(--font-cinzel), serif;
          font-size: 0.62rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(26, 14, 10, 0.45);
          cursor: pointer;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid transparent;
          transition: all 0.3s ease;
        }
        .shop-categories li.active {
          color: var(--crimson);
          border-bottom-color: var(--gold);
        }
        .shop-categories li:hover {
          color: var(--crimson);
        }
        .shop-count {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: 0.95rem;
          color: var(--saffron);
        }
        .shop-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2.5rem;
          position: relative;
          z-index: 1;
        }
        @media (min-width: 1024px) {
          .shop-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 600px) {
          .shop-toolbar { flex-direction: column; gap: 1rem; align-items: flex-start; }
          .shop-categories { flex-wrap: wrap; gap: 1rem; }
        }
      `}</style>
    </>
  );
}
