import styles from "./BrandStory.module.css";

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="m8 3 4 8 5-5 5 15H2L8 3z"/>
      </svg>
    ),
    title: "100% Natural",
    text: "Sourced from pristine Himalayan ecosystems",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "No Additives",
    text: "Pure as nature intended — nothing added, nothing hidden",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 2v20M8 6l4-4 4 4M8 18l4 4 4-4"/>
      </svg>
    ),
    title: "Raw & Unprocessed",
    text: "Retaining every enzyme, vitamin, and mineral",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
      </svg>
    ),
    title: "Sustainably Sourced",
    text: "In harmony with nature and local communities",
  },
];

function DecorMandala() {
  return (
    <svg viewBox="0 0 500 500" fill="none">
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={`p${i}`} cx="250" cy="80" rx="9" ry="48"
          fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5"
          transform={`rotate(${i * 30}, 250, 250)`} />
      ))}
      {[180, 135, 92, 55, 28].map((r, i) => (
        <circle key={`c${i}`} cx="250" cy="250" r={r}
          fill="none" stroke="currentColor"
          strokeWidth={0.4 + i * 0.15} opacity={0.3 + i * 0.06} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <line key={`s${i}`} x1="250" y1="70" x2="250" y2="118"
          stroke="currentColor" strokeWidth="0.7" opacity="0.3"
          transform={`rotate(${i * 60}, 250, 250)`} />
      ))}
      <circle cx="250" cy="250" r="5" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export default function BrandStory() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.bgPattern} aria-hidden="true"></div>

      <div className={styles.decorMandala} aria-hidden="true">
        <DecorMandala />
      </div>

      <div className="container">
        <div className={styles.layout}>
          <div className={styles.textSide} data-gsap="fade-up">
            <span className={styles.eyebrow}>True to Our Roots</span>
            <h2 className={styles.title}>
              From the Himalayas<br />
              <em>to your home.</em>
            </h2>
            <div className={styles.divider}>
              <span className={styles.dividerLine}></span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="3" fill="currentColor"/>
                <circle cx="10" cy="3" r="1.5" fill="currentColor"/>
                <circle cx="10" cy="17" r="1.5" fill="currentColor"/>
                <circle cx="3" cy="10" r="1.5" fill="currentColor"/>
                <circle cx="17" cy="10" r="1.5" fill="currentColor"/>
              </svg>
              <span className={styles.dividerLine}></span>
            </div>
            <p className={styles.text}>
              We believe in the purity of nature. Our products are sourced directly from the pristine environments of the Himalayas, ensuring that every drop and every spoonful is as natural as the earth intended.
            </p>
            <p className={styles.text}>
              Nothing added. Nothing hidden. Just the honest bounty of the mountains.
            </p>
          </div>

          <div className={styles.featuresSide} data-gsap="stagger">
            {features.map((f, i) => (
              <div key={i} className={styles.feature}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <div>
                  <h4 className={styles.featureTitle}>{f.title}</h4>
                  <p className={styles.featureText}>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
