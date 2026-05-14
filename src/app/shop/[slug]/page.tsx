import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductCard from "@/components/ProductCard/ProductCard";
import { products, getProduct } from "@/lib/products";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product Not Found | HIM Prakriti" };
  return {
    title: `${product.title} | HIM Prakriti`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="pdp-section">
        <div className="container">
          <nav className="pdp-crumbs">
            <Link href="/">Home</Link>
            <span>·</span>
            <Link href="/shop">Shop</Link>
            <span>·</span>
            <span className="pdp-current">{product.title}</span>
          </nav>

          <div className="pdp-layout">
            <div className="pdp-image-side">
              <div className="pdp-image-frame">
                <div className="pdp-arch">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="pdp-arch-border" aria-hidden="true">
                  <svg viewBox="0 0 400 460" fill="none" preserveAspectRatio="none">
                    <path d="M6 460 L6 150 Q6 6 200 6 Q394 6 394 150 L394 460" stroke="currentColor" strokeWidth="1.2" fill="none"/>
                  </svg>
                </div>
              </div>
              {product.badge && <span className="pdp-badge">{product.badge}</span>}
            </div>

            <div className="pdp-text-side">
              <span className="pdp-eyebrow">{product.subtitle}</span>
              <h1 className="pdp-title">{product.title}</h1>

              <div className="pdp-divider" aria-hidden="true">
                <span></span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="2.4" fill="#C8933A"/>
                  <circle cx="8" cy="2" r="1" fill="#C8933A"/>
                  <circle cx="8" cy="14" r="1" fill="#C8933A"/>
                  <circle cx="2" cy="8" r="1" fill="#C8933A"/>
                  <circle cx="14" cy="8" r="1" fill="#C8933A"/>
                </svg>
                <span></span>
              </div>

              <p className="pdp-description">{product.description}</p>

              <div className="pdp-meta">
                <div>
                  <span className="pdp-meta-label">Origin</span>
                  <span className="pdp-meta-value">{product.origin}</span>
                </div>
                <div>
                  <span className="pdp-meta-label">Weight</span>
                  <span className="pdp-meta-value">{product.weight}</span>
                </div>
                <div>
                  <span className="pdp-meta-label">Composition</span>
                  <span className="pdp-meta-value">{product.ingredients}</span>
                </div>
              </div>

              <div className="pdp-notes">
                <span className="pdp-notes-label">Tasting Notes</span>
                <ul>
                  {product.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              <div className="pdp-buy">
                <span className="pdp-price">{product.price}</span>
                <button className="btn-primary" type="button">
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pdp-related">
        <div className="container">
          <div className="pdp-related-header">
            <span className="pdp-related-eyebrow">You may also enjoy</span>
            <h2 className="pdp-related-title">From the same hands</h2>
          </div>
          <div className="pdp-related-grid">
            {related.map((p) => (
              <ProductCard key={p.slug} {...p} />
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .pdp-section {
          padding: calc(110px + 4rem) 0 6rem;
          background-color: var(--ivory);
          position: relative;
          overflow: hidden;
        }
        .pdp-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C8933A' stroke-width='0.4' opacity='0.07'%3E%3Ccircle cx='40' cy='40' r='12'/%3E%3Cellipse cx='40' cy='22' rx='5' ry='17'/%3E%3Cellipse cx='40' cy='58' rx='5' ry='17'/%3E%3Cellipse cx='22' cy='40' rx='17' ry='5'/%3E%3Cellipse cx='58' cy='40' rx='17' ry='5'/%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }
        .pdp-crumbs {
          display: flex;
          gap: 0.65rem;
          font-family: var(--font-cinzel), serif;
          font-size: 0.6rem;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(26, 14, 10, 0.5);
          margin-bottom: 3rem;
          position: relative;
          z-index: 1;
        }
        .pdp-crumbs a { transition: color 0.3s; }
        .pdp-crumbs a:hover { color: var(--crimson); }
        .pdp-crumbs .pdp-current { color: var(--crimson); }

        .pdp-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          position: relative;
          z-index: 1;
        }
        @media (max-width: 900px) {
          .pdp-layout { grid-template-columns: 1fr; gap: 3rem; }
        }

        .pdp-image-side { position: relative; }
        .pdp-image-frame {
          position: relative;
          padding: 1.5rem;
        }
        .pdp-arch {
          width: 100%;
          padding-top: 120%;
          position: relative;
          border-radius: 50% 50% 0 0 / 30% 30% 0 0;
          overflow: hidden;
          background: linear-gradient(170deg, var(--ivory-dark) 0%, var(--sandstone) 100%);
        }
        .pdp-arch img {
          position: absolute;
          inset: 0;
          width: 100%; height: 100%;
          object-fit: cover;
          object-position: center 55%;
          transform: scale(1.1);
          transition: transform 0.7s ease;
        }
        .pdp-arch:hover img { transform: scale(1.15); }
        .pdp-arch-border {
          position: absolute;
          inset: 1rem;
          color: var(--gold);
          opacity: 0.45;
          pointer-events: none;
        }
        .pdp-arch-border svg { width: 100%; height: 100%; }
        .pdp-badge {
          position: absolute;
          top: 1.5rem; left: 1.5rem;
          font-family: var(--font-cinzel), serif;
          font-size: 0.55rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          background: var(--crimson);
          color: var(--gold-pale);
          padding: 0.32rem 0.8rem;
          clip-path: polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%);
        }

        .pdp-text-side {
          padding-top: 2rem;
        }
        .pdp-eyebrow {
          font-family: var(--font-cinzel), serif;
          font-size: 0.6rem;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--saffron);
          display: block;
          margin-bottom: 1rem;
        }
        .pdp-title {
          font-family: var(--font-cormorant), serif;
          font-size: clamp(2.25rem, 4vw, 3.5rem);
          font-style: italic;
          color: var(--crimson);
          line-height: 1.1;
          margin-bottom: 1rem;
        }
        .pdp-divider {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin: 1.5rem 0 2rem;
        }
        .pdp-divider span {
          height: 1px;
          background: rgba(200, 147, 58, 0.35);
        }
        .pdp-divider span:first-child { width: 60px; }
        .pdp-divider span:last-child { flex: 1; }
        .pdp-description {
          font-size: 1rem;
          line-height: 1.85;
          color: rgba(26, 14, 10, 0.78);
          margin-bottom: 2.5rem;
        }
        .pdp-meta {
          display: grid;
          gap: 1.25rem;
          padding: 1.5rem 0;
          border-top: 1px solid rgba(200, 147, 58, 0.25);
          border-bottom: 1px solid rgba(200, 147, 58, 0.25);
          margin-bottom: 2rem;
        }
        .pdp-meta > div {
          display: grid;
          grid-template-columns: 130px 1fr;
          gap: 1rem;
          align-items: baseline;
        }
        .pdp-meta-label {
          font-family: var(--font-cinzel), serif;
          font-size: 0.55rem;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--saffron);
        }
        .pdp-meta-value {
          font-family: var(--font-cormorant), serif;
          font-size: 1.05rem;
          font-style: italic;
          color: var(--ink);
        }
        .pdp-notes { margin-bottom: 2.5rem; }
        .pdp-notes-label {
          font-family: var(--font-cinzel), serif;
          font-size: 0.55rem;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--saffron);
          display: block;
          margin-bottom: 0.85rem;
        }
        .pdp-notes ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .pdp-notes li {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: 1.05rem;
          color: var(--ink);
          padding-left: 1.25rem;
          position: relative;
        }
        .pdp-notes li::before {
          content: '✦';
          color: var(--gold);
          position: absolute;
          left: 0;
          font-size: 0.7rem;
          top: 0.35rem;
        }
        .pdp-buy {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        .pdp-price {
          font-family: var(--font-cormorant), serif;
          font-size: 1.85rem;
          color: var(--crimson);
          font-weight: 600;
        }

        .pdp-related {
          padding: 5rem 0 7rem;
          background-color: var(--ivory-dark);
        }
        .pdp-related-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }
        .pdp-related-eyebrow {
          font-family: var(--font-cinzel), serif;
          font-size: 0.6rem;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: var(--saffron);
          display: block;
          margin-bottom: 0.85rem;
        }
        .pdp-related-title {
          font-family: var(--font-cormorant), serif;
          font-size: clamp(2rem, 3vw, 2.75rem);
          font-style: italic;
          color: var(--crimson);
        }
        .pdp-related-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
        }
        @media (min-width: 1024px) {
          .pdp-related-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </>
  );
}
