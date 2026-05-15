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

          {/* ── Breadcrumb ── */}
          <nav className="pdp-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M3 2l4 3-4 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <Link href="/shop">Shop</Link>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M3 2l4 3-4 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="pdp-current">{product.title}</span>
          </nav>

          {/* ── Main layout ── */}
          <div className="pdp-layout">

            {/* Image column */}
            <div className="pdp-image-col" data-gsap="scale-in">
              <div className="pdp-image-sticky">
                {product.badge && (
                  <span className="pdp-badge">{product.badge}</span>
                )}
                <div className="pdp-image-frame">
                  <div className="pdp-arch">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div className="pdp-arch-border" aria-hidden="true">
                    <svg viewBox="0 0 400 460" fill="none" preserveAspectRatio="none">
                      <path d="M6 460 L6 150 Q6 6 200 6 Q394 6 394 150 L394 460" stroke="currentColor" strokeWidth="1" fill="none"/>
                    </svg>
                  </div>
                </div>

                {/* Thumbnail strip */}
                <div className="pdp-thumbs" aria-label="Product views">
                  <button className="pdp-thumb pdp-thumb-active" aria-label="View 1">
                    <img src={product.image} alt="" />
                  </button>
                  <button className="pdp-thumb" aria-label="View 2">
                    <img src={product.image} alt="" style={{ filter: "sepia(0.3) saturate(0.8)" }} />
                  </button>
                  <button className="pdp-thumb" aria-label="View 3">
                    <img src={product.image} alt="" style={{ filter: "brightness(1.1) contrast(0.9)" }} />
                  </button>
                </div>
              </div>
            </div>

            {/* Info column */}
            <div className="pdp-info-col" data-gsap="fade-up">

              {/* Origin tag */}
              <div className="pdp-origin-tag">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="m8 3 4 8 5-5 5 15H2L8 3z"/>
                </svg>
                {product.origin}
              </div>

              <span className="pdp-eyebrow">{product.subtitle}</span>
              <h1 className="pdp-title">{product.title}</h1>

              {/* Rating row */}
              <div className="pdp-rating">
                {[1,2,3,4,5].map((s) => (
                  <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill={s <= 4 ? "var(--gold)" : "none"} stroke="var(--gold)" strokeWidth="1.5">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
                <span className="pdp-rating-text">4.8 · 124 reviews</span>
              </div>

              {/* Price + add to cart */}
              <div className="pdp-buy-bar">
                <span className="pdp-price">{product.price}</span>
                <button className="pdp-add-btn" type="button">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <path d="M16 10a4 4 0 0 1-8 0"/>
                  </svg>
                  Add to Cart
                </button>
              </div>

              {/* Divider */}
              <div className="pdp-divider">
                <span></span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="2.2" fill="#C8933A"/>
                  <circle cx="7" cy="2" r="1" fill="#C8933A"/>
                  <circle cx="7" cy="12" r="1" fill="#C8933A"/>
                  <circle cx="2" cy="7" r="1" fill="#C8933A"/>
                  <circle cx="12" cy="7" r="1" fill="#C8933A"/>
                </svg>
                <span></span>
              </div>

              <p className="pdp-description">{product.description}</p>

              {/* Meta grid */}
              <div className="pdp-meta">
                <div className="pdp-meta-row">
                  <span className="pdp-meta-label">Origin</span>
                  <span className="pdp-meta-value">{product.origin}</span>
                </div>
                <div className="pdp-meta-row">
                  <span className="pdp-meta-label">Weight</span>
                  <span className="pdp-meta-value">{product.weight}</span>
                </div>
                <div className="pdp-meta-row">
                  <span className="pdp-meta-label">Composition</span>
                  <span className="pdp-meta-value">{product.ingredients}</span>
                </div>
              </div>

              {/* Tasting notes */}
              <div className="pdp-notes">
                <span className="pdp-notes-label">Tasting Notes</span>
                <ul className="pdp-notes-list">
                  {product.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              {/* Trust badges */}
              <div className="pdp-trust">
                <div className="pdp-trust-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  <span>100% Pure</span>
                </div>
                <div className="pdp-trust-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  <span>Secure Checkout</span>
                </div>
                <div className="pdp-trust-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                  <span>Free Shipping ₹1500+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related ── */}
      <section className="pdp-related">
        <div className="container">
          <div className="pdp-related-header" data-gsap="section-header">
            <span className="pdp-related-eyebrow">You may also enjoy</span>
            <h2 className="pdp-related-title">From the same hands</h2>
          </div>
          <div className="pdp-related-grid" data-gsap="stagger">
            {related.map((p) => (
              <ProductCard key={p.slug} {...p} />
            ))}
          </div>
        </div>
      </section>

      <style>{`
        /* ── Section ── */
        .pdp-section {
          padding-top: calc(72px + 1.5rem);
          padding-bottom: 6rem;
          background-color: var(--ivory);
          position: relative;
          overflow: hidden;
        }
        .pdp-section::before {
          content: ''; position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C8933A' stroke-width='0.4' opacity='0.06'%3E%3Ccircle cx='40' cy='40' r='12'/%3E%3Cellipse cx='40' cy='22' rx='5' ry='17'/%3E%3Cellipse cx='40' cy='58' rx='5' ry='17'/%3E%3Cellipse cx='22' cy='40' rx='17' ry='5'/%3E%3Cellipse cx='58' cy='40' rx='17' ry='5'/%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }

        /* ── Breadcrumb ── */
        .pdp-crumbs {
          display: flex; align-items: center; gap: 0.5rem;
          font-family: var(--font-cinzel), serif;
          font-size: 0.58rem; letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(26, 14, 10, 0.45);
          margin-bottom: 2.5rem;
          position: relative; z-index: 1;
        }
        .pdp-crumbs a { transition: color 0.3s; }
        .pdp-crumbs a:hover { color: var(--crimson); }
        .pdp-crumbs svg { opacity: 0.35; flex-shrink: 0; }
        .pdp-current { color: var(--crimson); }

        /* ── Layout ── */
        .pdp-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: start;
          position: relative; z-index: 1;
        }

        /* ── Image column ── */
        .pdp-image-col { position: relative; }
        .pdp-image-sticky {
          position: sticky;
          top: calc(72px + 1.5rem);
        }
        .pdp-badge {
          display: inline-block;
          font-family: var(--font-cinzel), serif;
          font-size: 0.55rem; letter-spacing: 2px;
          text-transform: uppercase;
          background: var(--crimson); color: var(--gold-pale);
          padding: 0.32rem 0.85rem;
          clip-path: polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%);
          margin-bottom: 1rem;
        }
        .pdp-image-frame {
          position: relative;
          background: linear-gradient(145deg, var(--ivory-dark) 0%, var(--sandstone) 100%);
          border-radius: 8px;
          overflow: hidden;
        }
        .pdp-arch {
          width: 100%; padding-top: 110%;
          position: relative;
          border-radius: 50% 50% 0 0 / 26% 26% 0 0;
          overflow: hidden;
        }
        .pdp-arch img {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          object-fit: cover; object-position: center 50%;
          transform: scale(1.08);
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .pdp-image-frame:hover .pdp-arch img { transform: scale(1.13); }
        .pdp-arch-border {
          position: absolute; inset: 1rem;
          color: var(--gold); opacity: 0.35;
          pointer-events: none;
        }
        .pdp-arch-border svg { width: 100%; height: 100%; }

        /* Thumbnails */
        .pdp-thumbs {
          display: flex; gap: 0.75rem;
          margin-top: 1rem; justify-content: center;
        }
        .pdp-thumb {
          width: 64px; height: 72px;
          border: 1.5px solid rgba(200, 147, 58, 0.2);
          border-radius: 40px 40px 6px 6px;
          overflow: hidden; cursor: pointer;
          background: var(--ivory-dark);
          padding: 0; transition: border-color 0.3s, transform 0.3s;
        }
        .pdp-thumb:hover { border-color: var(--gold); transform: translateY(-2px); }
        .pdp-thumb-active { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(200, 147, 58, 0.18); }
        .pdp-thumb img { width: 100%; height: 100%; object-fit: cover; }

        /* ── Info column ── */
        .pdp-info-col { padding-top: 0.5rem; }

        .pdp-origin-tag {
          display: inline-flex; align-items: center; gap: 0.4rem;
          font-family: var(--font-cinzel), serif;
          font-size: 0.55rem; letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--teal);
          background: rgba(28, 107, 120, 0.08);
          padding: 0.35rem 0.8rem;
          border-radius: 20px;
          margin-bottom: 1.25rem;
        }
        .pdp-eyebrow {
          font-family: var(--font-cinzel), serif;
          font-size: 0.6rem; letter-spacing: 4px;
          text-transform: uppercase; color: var(--saffron);
          display: block; margin-bottom: 0.65rem;
        }
        .pdp-title {
          font-family: var(--font-cormorant), serif;
          font-size: clamp(2.25rem, 3.5vw, 3.25rem);
          font-style: italic; color: var(--crimson);
          line-height: 1.1; margin-bottom: 1rem;
        }

        /* Rating */
        .pdp-rating {
          display: flex; align-items: center; gap: 0.3rem;
          margin-bottom: 1.75rem;
        }
        .pdp-rating-text {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 0.82rem; color: rgba(26, 14, 10, 0.55);
          margin-left: 0.35rem;
        }

        /* Buy bar */
        .pdp-buy-bar {
          display: flex; align-items: center; gap: 1.5rem;
          margin-bottom: 2rem; flex-wrap: wrap;
        }
        .pdp-price {
          font-family: var(--font-cormorant), serif;
          font-size: 2.1rem; color: var(--crimson); font-weight: 600;
        }
        .pdp-add-btn {
          display: inline-flex; align-items: center; gap: 0.6rem;
          background: var(--crimson-deep); color: var(--ivory);
          border: none; padding: 0.95rem 2rem;
          font-family: var(--font-cinzel), serif;
          font-size: 0.62rem; letter-spacing: 2px;
          text-transform: uppercase; cursor: pointer;
          border-radius: 4px;
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          position: relative; overflow: hidden;
          min-height: 52px;
        }
        .pdp-add-btn::before {
          content: '';
          position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent);
          transition: left 0.5s ease;
        }
        .pdp-add-btn:hover {
          background: var(--crimson);
          box-shadow: 0 12px 28px rgba(92, 18, 48, 0.35);
          transform: translateY(-2px);
        }
        .pdp-add-btn:hover::before { left: 100%; }

        /* Divider */
        .pdp-divider {
          display: flex; align-items: center; gap: 0.85rem;
          margin: 0 0 2rem;
        }
        .pdp-divider span { height: 1px; background: rgba(200, 147, 58, 0.3); }
        .pdp-divider span:first-child { width: 40px; }
        .pdp-divider span:last-child { flex: 1; }

        .pdp-description {
          font-size: 1rem; line-height: 1.85;
          color: rgba(26, 14, 10, 0.75); margin-bottom: 2rem;
        }

        /* Meta table */
        .pdp-meta {
          border-top: 1px solid rgba(200, 147, 58, 0.2);
          border-bottom: 1px solid rgba(200, 147, 58, 0.2);
          padding: 1.25rem 0; margin-bottom: 2rem;
          display: flex; flex-direction: column; gap: 0.85rem;
        }
        .pdp-meta-row {
          display: grid; grid-template-columns: 110px 1fr;
          gap: 0.75rem; align-items: baseline;
        }
        .pdp-meta-label {
          font-family: var(--font-cinzel), serif;
          font-size: 0.52rem; letter-spacing: 2px;
          text-transform: uppercase; color: var(--saffron);
        }
        .pdp-meta-value {
          font-family: var(--font-cormorant), serif;
          font-size: 1rem; font-style: italic; color: var(--ink);
        }

        /* Notes */
        .pdp-notes { margin-bottom: 2rem; }
        .pdp-notes-label {
          font-family: var(--font-cinzel), serif;
          font-size: 0.52rem; letter-spacing: 2px;
          text-transform: uppercase; color: var(--saffron);
          display: block; margin-bottom: 0.75rem;
        }
        .pdp-notes-list { list-style: none; display: flex; flex-direction: column; gap: 0.35rem; }
        .pdp-notes-list li {
          font-family: var(--font-cormorant), serif;
          font-style: italic; font-size: 1.02rem;
          color: var(--ink); padding-left: 1.25rem; position: relative;
        }
        .pdp-notes-list li::before {
          content: '✦'; color: var(--gold);
          position: absolute; left: 0; font-size: 0.65rem; top: 0.38rem;
        }

        /* Trust */
        .pdp-trust {
          display: flex; gap: 1.25rem; flex-wrap: wrap;
          padding: 1.25rem;
          background: rgba(200, 147, 58, 0.06);
          border: 1px solid rgba(200, 147, 58, 0.15);
          border-radius: 6px;
        }
        .pdp-trust-item {
          display: flex; align-items: center; gap: 0.45rem;
          font-family: var(--font-cinzel), serif;
          font-size: 0.52rem; letter-spacing: 1.5px;
          text-transform: uppercase; color: rgba(26, 14, 10, 0.6);
        }
        .pdp-trust-item svg { color: var(--gold); flex-shrink: 0; }

        /* ── Related ── */
        .pdp-related {
          padding: 5rem 0 7rem;
          background-color: var(--ivory-dark);
        }
        .pdp-related-header { text-align: center; margin-bottom: 3.5rem; }
        .pdp-related-eyebrow {
          font-family: var(--font-cinzel), serif;
          font-size: 0.6rem; letter-spacing: 5px;
          text-transform: uppercase; color: var(--saffron);
          display: block; margin-bottom: 0.85rem;
        }
        .pdp-related-title {
          font-family: var(--font-cormorant), serif;
          font-size: clamp(2rem, 3vw, 2.75rem);
          font-style: italic; color: var(--crimson);
        }
        .pdp-related-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        /* ── Tablet ── */
        @media (max-width: 960px) {
          .pdp-layout { grid-template-columns: 1fr 1fr; gap: 3rem; }
          .pdp-image-sticky { position: static; }
        }

        @media (max-width: 768px) {
          .pdp-section { padding-top: calc(68px + 1.25rem); padding-bottom: 4rem; }
          .pdp-layout { grid-template-columns: 1fr; gap: 2.5rem; }
          .pdp-image-sticky { position: static; }
          .pdp-thumbs { justify-content: flex-start; }
          .pdp-related { padding: 4rem 0 5rem; }
          .pdp-related-grid { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
          .pdp-crumbs { margin-bottom: 1.75rem; }
        }

        @media (max-width: 480px) {
          .pdp-section { padding-top: calc(64px + 1rem); padding-bottom: 3rem; }
          .pdp-crumbs { font-size: 0.52rem; gap: 0.35rem; margin-bottom: 1.25rem; }
          .pdp-title { font-size: 2rem; }
          .pdp-buy-bar { gap: 1rem; }
          .pdp-price { font-size: 1.85rem; }
          .pdp-add-btn { padding: 0.9rem 1.5rem; font-size: 0.58rem; }
          .pdp-meta-row { grid-template-columns: 90px 1fr; }
          .pdp-trust { gap: 0.85rem; }
          .pdp-related { padding: 3rem 0 4rem; }
          .pdp-related-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
          .pdp-related-header { margin-bottom: 2.5rem; }
          .pdp-thumbs { gap: 0.5rem; }
          .pdp-thumb { width: 52px; height: 58px; }
        }
      `}</style>
    </>
  );
}
