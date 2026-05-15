import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.ornamentTop} aria-hidden="true">
        <svg width="100%" height="18" preserveAspectRatio="none" viewBox="0 0 1200 18">
          <path d="M0,9 Q100,1 200,9 Q300,17 400,9 Q500,1 600,9 Q700,17 800,9 Q900,1 1000,9 Q1100,17 1200,9" fill="none" stroke="#C8933A" strokeWidth="0.8" opacity="0.45"/>
          {[100, 300, 500, 700, 900, 1100].map((x) => (
            <polygon key={x} points={`${x},5 ${x + 4},9 ${x},13 ${x - 4},9`} fill="#C8933A" opacity="0.55"/>
          ))}
        </svg>
      </div>

      <div className="container">
        <div className={styles.grid} data-gsap="stagger">
          <div className={styles.logoSection}>
            <Link href="/" className={styles.logoWrap}>
              <span className={styles.logoHim}>HIM</span>
              <span className={styles.logoMain}>Prakriti</span>
            </Link>
            <p className={styles.tagline}>
              Rooted in nature.<br />Guided by honesty.<br />Crafted with purpose.
            </p>
            <div className={styles.social}>
              <a href="#" className={styles.socialIcon} aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className={styles.columnTitle}>Explore</h4>
            <ul className={styles.links}>
              <li><Link href="/shop" className={styles.link}>Shop All</Link></li>
              <li><Link href="/about" className={styles.link}>Our Story</Link></li>
              <li><Link href="/journal" className={styles.link}>Journal</Link></li>
              <li><Link href="#" className={styles.link}>Wholesale</Link></li>
            </ul>
          </div>

          <div>
            <h4 className={styles.columnTitle}>Support</h4>
            <ul className={styles.links}>
              <li><Link href="#" className={styles.link}>FAQ</Link></li>
              <li><Link href="#" className={styles.link}>Shipping & Returns</Link></li>
              <li><Link href="/contact" className={styles.link}>Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className={styles.columnTitle}>Stay Connected</h4>
            <p className={styles.newsletterText}>Receive stories from the mountains.</p>
            <div className={styles.newsletter}>
              <input type="email" placeholder="Your email" className={styles.input} />
              <button type="submit" className={styles.submitBtn}>→</button>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.bottomDivider}>
            <span></span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <polygon points="7,1 8.5,5.5 13,5.5 9.5,8.5 11,13 7,10 3,13 4.5,8.5 1,5.5 5.5,5.5" fill="#C8933A" opacity="0.55"/>
            </svg>
            <span></span>
          </div>
          <p className={styles.copyright}>&copy; {new Date().getFullYear()} HIM Prakriti. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
