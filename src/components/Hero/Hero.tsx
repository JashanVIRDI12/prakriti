import styles from "./Hero.module.css";
import Link from "next/link";

function Mandala() {
  return (
    <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={`a${i}`} cx="300" cy="140" rx="11" ry="42"
          fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.28"
          transform={`rotate(${i * 22.5}, 300, 300)`} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={`b${i}`} cx="300" cy="178" rx="9" ry="30"
          fill="none" stroke="currentColor" strokeWidth="0.65" opacity="0.35"
          transform={`rotate(${i * 30}, 300, 300)`} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={`c${i}`} cx="300" cy="215" rx="7" ry="20"
          fill="none" stroke="currentColor" strokeWidth="0.85" opacity="0.45"
          transform={`rotate(${i * 45}, 300, 300)`} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={`d${i}`} cx="300" cy="248" rx="5" ry="12"
          fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55"
          transform={`rotate(${i * 45 + 22.5}, 300, 300)`} />
      ))}
      {[245, 195, 148, 102, 60, 28, 12].map((r, i) => (
        <circle key={`r${i}`} cx="300" cy="300" r={r}
          fill="none" stroke="currentColor"
          strokeWidth={0.25 + i * 0.1} opacity={0.18 + i * 0.04} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <line key={`s${i}`} x1="300" y1="55" x2="300" y2="115"
          stroke="currentColor" strokeWidth="0.8" opacity="0.22"
          transform={`rotate(${i * 45}, 300, 300)`} />
      ))}
      <circle cx="300" cy="300" r="4" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgImage}></div>
      <div className={styles.bgGradient}></div>

      <div className={styles.mandala} aria-hidden="true">
        <Mandala />
      </div>

      <div className={`${styles.corner} ${styles.cornerTL}`} aria-hidden="true">
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
          <path d="M2 70 L2 2 L70 2" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="2" cy="2" r="3" fill="currentColor"/>
          <path d="M14 2 Q2 2 2 14" stroke="currentColor" strokeWidth="0.7" opacity="0.5"/>
        </svg>
      </div>
      <div className={`${styles.corner} ${styles.cornerTR}`} aria-hidden="true">
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
          <path d="M70 70 L70 2 L2 2" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="70" cy="2" r="3" fill="currentColor"/>
          <path d="M58 2 Q70 2 70 14" stroke="currentColor" strokeWidth="0.7" opacity="0.5"/>
        </svg>
      </div>
      <div className={`${styles.corner} ${styles.cornerBL}`} aria-hidden="true">
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
          <path d="M2 2 L2 70 L70 70" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="2" cy="70" r="3" fill="currentColor"/>
        </svg>
      </div>
      <div className={`${styles.corner} ${styles.cornerBR}`} aria-hidden="true">
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
          <path d="M70 2 L70 70 L2 70" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="70" cy="70" r="3" fill="currentColor"/>
        </svg>
      </div>

      <div className={styles.content}>
        <span className={styles.eyebrow}>
          <span className={styles.eyebrowLine}></span>
          HIM Prakriti
          <span className={styles.eyebrowLine} style={{ transform: "scaleX(-1)" }}></span>
        </span>

        <h1 className={styles.title}>
          <span className={styles.titleSmall}>Born in the</span>
          <span className={styles.titleBig}>Himalayas.</span>
          <span className={styles.titleSub}>Raised on Truth.</span>
        </h1>

        <div className={styles.divider} aria-hidden="true">
          <span className={styles.dividerLine}></span>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="11" cy="11" r="3.5" fill="currentColor"/>
            <circle cx="11" cy="3" r="1.5" fill="currentColor"/>
            <circle cx="11" cy="19" r="1.5" fill="currentColor"/>
            <circle cx="3" cy="11" r="1.5" fill="currentColor"/>
            <circle cx="19" cy="11" r="1.5" fill="currentColor"/>
          </svg>
          <span className={styles.dividerLine} style={{ transform: "scaleX(-1)" }}></span>
        </div>

        <p className={styles.description}>
          Experience the pure, natural essence of the Himalayas. Crafted slowly,
          sustainably sourced, with nothing added and nothing hidden.
        </p>

        <div className={styles.cta}>
          <Link href="/shop" className="btn-primary">
            <span>Explore Collection</span>
          </Link>
          <Link href="/about" className="btn-outline">
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
