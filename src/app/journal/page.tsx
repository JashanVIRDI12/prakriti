import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader/PageHeader";
import { journal } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal | HIM Prakriti",
  description: "Field notes, philosophy, and slow stories from the HIM Prakriti team.",
};

export default function JournalPage() {
  const [feature, ...rest] = journal;
  return (
    <>
      <PageHeader
        eyebrow="The Journal"
        title="Field Notes"
        description="Dispatches from the apiaries, the orchards, the kitchens — written slowly, meant to be read the same way."
      />

      <section className="journal-section">
        <div className="container">
          <article className="journal-feature" data-gsap="fade-up">
            <div className="journal-feature-meta">
              <span className="journal-cat">{feature.category}</span>
              <span className="journal-date">{feature.date}</span>
              <span className="journal-read">· {feature.readTime}</span>
            </div>
            <h2 className="journal-feature-title">
              <Link href={`/journal/${feature.slug}`}>{feature.title}</Link>
            </h2>
            <p className="journal-feature-excerpt">{feature.excerpt}</p>
            <Link href={`/journal/${feature.slug}`} className="journal-feature-cta">
              Continue reading
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </article>

          <div className="journal-divider" aria-hidden="true">
            <span></span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3.5" fill="#C8933A"/>
              <circle cx="12" cy="3" r="1.5" fill="#C8933A"/>
              <circle cx="12" cy="21" r="1.5" fill="#C8933A"/>
              <circle cx="3" cy="12" r="1.5" fill="#C8933A"/>
              <circle cx="21" cy="12" r="1.5" fill="#C8933A"/>
            </svg>
            <span></span>
          </div>

          <div className="journal-grid" data-gsap="stagger">
            {rest.map((entry) => (
              <article key={entry.slug} className="journal-card">
                <div className="journal-card-meta">
                  <span className="journal-cat">{entry.category}</span>
                  <span className="journal-date">{entry.date}</span>
                </div>
                <h3 className="journal-card-title">
                  <Link href={`/journal/${entry.slug}`}>{entry.title}</Link>
                </h3>
                <p className="journal-card-excerpt">{entry.excerpt}</p>
                <span className="journal-read-more">{entry.readTime} read →</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .journal-section {
          padding: 6rem 0 8rem;
          background-color: var(--ivory);
          position: relative; overflow: hidden;
        }
        .journal-section::before {
          content: ''; position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C8933A' stroke-width='0.4' opacity='0.07'%3E%3Ccircle cx='40' cy='40' r='12'/%3E%3Cellipse cx='40' cy='22' rx='5' ry='17'/%3E%3Cellipse cx='40' cy='58' rx='5' ry='17'/%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }
        .journal-feature {
          max-width: 760px; margin: 0 auto 4rem;
          text-align: center; position: relative; z-index: 1;
        }
        .journal-feature-meta {
          font-family: var(--font-cinzel), serif;
          font-size: 0.6rem; letter-spacing: 3px;
          text-transform: uppercase; color: var(--saffron);
          margin-bottom: 1.5rem;
          display: flex; justify-content: center; gap: 0.65rem; flex-wrap: wrap;
        }
        .journal-cat { color: var(--saffron); }
        .journal-date { color: rgba(26, 14, 10, 0.45); }
        .journal-read { color: rgba(26, 14, 10, 0.45); }
        .journal-feature-title {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: clamp(2.25rem, 5vw, 4rem);
          color: var(--crimson); line-height: 1.1; margin-bottom: 1.5rem;
        }
        .journal-feature-title a { transition: color 0.3s ease; }
        .journal-feature-title a:hover { color: var(--saffron); }
        .journal-feature-excerpt {
          font-size: 1.05rem; line-height: 1.85;
          color: rgba(26, 14, 10, 0.72); margin-bottom: 1.75rem;
          max-width: 600px; margin-left: auto; margin-right: auto;
        }
        .journal-feature-cta {
          display: inline-flex; align-items: center; gap: 0.5rem;
          font-family: var(--font-cinzel), serif;
          font-size: 0.62rem; letter-spacing: 2.5px;
          text-transform: uppercase; color: var(--crimson);
          padding-bottom: 0.4rem; border-bottom: 1px solid var(--gold);
          transition: gap 0.3s ease; min-height: 44px;
        }
        .journal-feature-cta:hover { gap: 0.85rem; }
        .journal-divider {
          display: flex; align-items: center; justify-content: center;
          gap: 1rem; margin: 4rem 0 3.5rem; position: relative; z-index: 1;
        }
        .journal-divider span { height: 1px; width: 100px; }
        .journal-divider span:first-child { background: linear-gradient(to right, transparent, var(--gold)); }
        .journal-divider span:last-child { background: linear-gradient(to left, transparent, var(--gold)); }
        .journal-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2.5rem 2.5rem;
          position: relative; z-index: 1;
        }
        .journal-card { padding: 1.5rem 0; border-top: 1px solid rgba(200, 147, 58, 0.25); }
        .journal-card-meta {
          font-family: var(--font-cinzel), serif;
          font-size: 0.55rem; letter-spacing: 2.5px;
          text-transform: uppercase; margin-bottom: 0.9rem;
          display: flex; gap: 0.65rem; flex-wrap: wrap;
        }
        .journal-card-title {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: clamp(1.45rem, 2.5vw, 2rem);
          color: var(--ink); line-height: 1.2; margin-bottom: 0.75rem;
        }
        .journal-card-title a { transition: color 0.3s ease; }
        .journal-card-title a:hover { color: var(--crimson); }
        .journal-card-excerpt {
          font-size: 0.93rem; line-height: 1.8;
          color: rgba(26, 14, 10, 0.62); margin-bottom: 1rem;
        }
        .journal-read-more {
          font-family: var(--font-cinzel), serif;
          font-size: 0.55rem; letter-spacing: 2px;
          text-transform: uppercase; color: var(--saffron);
        }

        @media (max-width: 768px) {
          .journal-section { padding: 4rem 0 5.5rem; }
          .journal-feature { margin-bottom: 3rem; }
          .journal-divider { margin: 3rem 0 2.5rem; }
          .journal-grid { gap: 2rem; }
        }
        @media (max-width: 480px) {
          .journal-section { padding: 3rem 0 4.5rem; }
          .journal-feature { margin-bottom: 2.5rem; }
          .journal-feature-excerpt { font-size: 0.95rem; }
          .journal-divider { margin: 2.5rem 0 2rem; }
          .journal-divider span { width: 60px; }
          .journal-grid { grid-template-columns: 1fr; gap: 0; }
          .journal-card { padding: 1.25rem 0; }
        }
      `}</style>
    </>
  );
}
