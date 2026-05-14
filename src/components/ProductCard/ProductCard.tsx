import Link from "next/link";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  slug: string;
  title: string;
  subtitle: string;
  price: string;
  image: string;
  badge?: string;
}

export default function ProductCard({ slug, title, subtitle, price, image, badge }: ProductCardProps) {
  return (
    <article className={styles.card}>
      {badge && <span className={styles.badge}>{badge}</span>}

      <Link href={`/shop/${slug}`} className={styles.imageWrap}>
        <div className={styles.archClip}>
          <img src={image} alt={title} className={styles.image} />
        </div>
        <div className={styles.archBorder} aria-hidden="true">
          <svg viewBox="0 0 300 320" fill="none" preserveAspectRatio="none">
            <path d="M4 320 L4 110 Q4 4 150 4 Q296 4 296 110 L296 320" stroke="currentColor" strokeWidth="1.2" fill="none"/>
          </svg>
        </div>
      </Link>

      <div className={styles.content}>
        <span className={styles.subtitle}>{subtitle}</span>
        <h3 className={styles.title}>
          <Link href={`/shop/${slug}`}>{title}</Link>
        </h3>
        <span className={styles.price}>{price}</span>
        <Link href={`/shop/${slug}`} className={styles.button}>
          <span>View Details</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </Link>
      </div>
    </article>
  );
}
