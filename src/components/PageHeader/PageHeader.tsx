import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

function PageHeaderMandala() {
  return (
    <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={`a${i}`} cx="300" cy="155" rx="9" ry="40"
          fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.32"
          transform={`rotate(${i * 30}, 300, 300)`} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={`b${i}`} cx="300" cy="210" rx="7" ry="25"
          fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.45"
          transform={`rotate(${i * 45}, 300, 300)`} />
      ))}
      {[235, 175, 120, 75, 38, 15].map((r, i) => (
        <circle key={`r${i}`} cx="300" cy="300" r={r}
          fill="none" stroke="currentColor"
          strokeWidth={0.3 + i * 0.1} opacity={0.2 + i * 0.05} />
      ))}
      <circle cx="300" cy="300" r="3" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className={styles.header}>
      <div className={styles.bgImage}></div>
      <div className={styles.bgGradient}></div>

      <div className={styles.mandala} aria-hidden="true">
        <PageHeaderMandala />
      </div>

      <div className={`${styles.corner} ${styles.cornerTL}`} aria-hidden="true">
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <path d="M2 54 L2 2 L54 2" stroke="currentColor" strokeWidth="1.2"/>
          <circle cx="2" cy="2" r="2.5" fill="currentColor"/>
        </svg>
      </div>
      <div className={`${styles.corner} ${styles.cornerTR}`} aria-hidden="true">
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <path d="M54 54 L54 2 L2 2" stroke="currentColor" strokeWidth="1.2"/>
          <circle cx="54" cy="2" r="2.5" fill="currentColor"/>
        </svg>
      </div>
      <div className={`${styles.corner} ${styles.cornerBL}`} aria-hidden="true">
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <path d="M2 2 L2 54 L54 54" stroke="currentColor" strokeWidth="1.2"/>
          <circle cx="2" cy="54" r="2.5" fill="currentColor"/>
        </svg>
      </div>
      <div className={`${styles.corner} ${styles.cornerBR}`} aria-hidden="true">
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <path d="M54 2 L54 54 L2 54" stroke="currentColor" strokeWidth="1.2"/>
          <circle cx="54" cy="54" r="2.5" fill="currentColor"/>
        </svg>
      </div>

      <div className={styles.content}>
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowLine}></span>
          {eyebrow}
          <span className={styles.eyebrowLine} style={{ transform: "scaleX(-1)" }}></span>
        </span>

        <h1 className={styles.title}>{title}</h1>

        <div className={styles.divider} aria-hidden="true">
          <span className={styles.dividerLine}></span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="2.8" fill="currentColor"/>
            <circle cx="9" cy="2.5" r="1.2" fill="currentColor"/>
            <circle cx="9" cy="15.5" r="1.2" fill="currentColor"/>
            <circle cx="2.5" cy="9" r="1.2" fill="currentColor"/>
            <circle cx="15.5" cy="9" r="1.2" fill="currentColor"/>
          </svg>
          <span className={styles.dividerLine} style={{ transform: "scaleX(-1)" }}></span>
        </div>

        {description && <p className={styles.description}>{description}</p>}
      </div>
    </section>
  );
}
