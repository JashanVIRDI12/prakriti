import Link from "next/link";
import styles from "./ProductGrid.module.css";
import ProductCard from "../ProductCard/ProductCard";
import { products } from "@/lib/products";

export default function ProductGrid() {
  const featured = products.slice(0, 3);
  return (
    <section id="shop" className={styles.section}>
      <div className="container">
        <div className={styles.header} data-gsap="section-header">
          <span className={styles.headerLabel}>Our Collection</span>
          <h2 className={styles.headerTitle}>Pure By Nature</h2>
          <div className={styles.headerDivider}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="3" fill="#C8933A"/>
              <circle cx="10" cy="3" r="1.5" fill="#C8933A"/>
              <circle cx="10" cy="17" r="1.5" fill="#C8933A"/>
              <circle cx="3" cy="10" r="1.5" fill="#C8933A"/>
              <circle cx="17" cy="10" r="1.5" fill="#C8933A"/>
            </svg>
          </div>
        </div>
        <div className={styles.grid} data-gsap="stagger">
          {featured.map((product) => (
            <ProductCard key={product.slug} {...product} />
          ))}
        </div>
        <div className={styles.viewAll} data-gsap="fade-up">
          <Link href="/shop" className="btn-outline" style={{ color: "var(--crimson)", borderColor: "var(--crimson)" }}>
            View Full Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
