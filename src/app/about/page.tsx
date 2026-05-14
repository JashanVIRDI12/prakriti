import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader/PageHeader";

export const metadata: Metadata = {
  title: "Our Story | HIM Prakriti",
  description: "From the Himalayas to your home — the people, places, and principles behind HIM Prakriti.",
};

const values = [
  {
    numeral: "I.",
    title: "Slowness",
    text: "We harvest at the pace of the bee, not the pace of the calendar. Some of our jars take eighteen months from blossom to label. We keep them anyway.",
  },
  {
    numeral: "II.",
    title: "Truth",
    text: "Nothing in our jars is added, removed, or replaced. If a label says raw, it is raw. If it says single-origin, you can ask which valley.",
  },
  {
    numeral: "III.",
    title: "Reciprocity",
    text: "We pay our beekeepers and growers above market, on time, every season. Their thriving is our supply chain.",
  },
  {
    numeral: "IV.",
    title: "Restraint",
    text: "We refuse a hundred shortcuts a year — heat treatment, blending, marketing claims we can't substantiate. The list of what we don't do is the longest part of our process.",
  },
];

const milestones = [
  { year: "2017", text: "First crate of wildflower honey hand-carried from a Spiti apiary." },
  { year: "2019", text: "Direct partnerships with seven beekeeping families across Himachal." },
  { year: "2021", text: "Founded the HIM Prakriti Pollinator Trust." },
  { year: "2023", text: "Opened the first slow-press dates facility in Kashmir." },
  { year: "2026", text: "Twenty-eight families. Six valleys. One promise." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Born of the Mountain"
        description="A small house of single-origin Himalayan goods — built slowly, kept honestly, carried by hand from valley to home."
      />

      <section className="about-prologue">
        <div className="container">
          <div className="prologue-layout">
            <div className="prologue-quote" aria-hidden="true">
              <span>"</span>
            </div>
            <div className="prologue-text">
              <p className="prologue-intro">
                Prakriti — <em>प्रकृति</em> — is the Sanskrit word for nature in its most original sense:
                the unmade, the un-tampered-with, the way of things before our hand passes over them.
              </p>
              <p>
                HIM Prakriti began on a frostbitten morning in 2017, on a ridge above the Spiti river,
                with a single crate of wild honey carried down on a porter's back. Since then, our work
                has been to keep faith with that crate — to bring the mountain's bounty to your table
                without losing what made it the mountain's in the first place.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="values-header">
            <span className="values-eyebrow">The Four Vows</span>
            <h2 className="values-title">What we promise the jar.</h2>
            <div className="values-divider" aria-hidden="true">
              <span></span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="2.8" fill="#C8933A"/>
                <circle cx="9" cy="2.5" r="1.2" fill="#C8933A"/>
                <circle cx="9" cy="15.5" r="1.2" fill="#C8933A"/>
                <circle cx="2.5" cy="9" r="1.2" fill="#C8933A"/>
                <circle cx="15.5" cy="9" r="1.2" fill="#C8933A"/>
              </svg>
              <span></span>
            </div>
          </div>

          <div className="values-grid">
            {values.map((v) => (
              <article key={v.title} className="value-card">
                <span className="value-numeral">{v.numeral}</span>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-text">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-timeline">
        <div className="container">
          <div className="timeline-header">
            <span className="timeline-eyebrow">A Brief Chronicle</span>
            <h2 className="timeline-title">Nine winters of work.</h2>
          </div>
          <ol className="timeline-list">
            {milestones.map((m, i) => (
              <li key={m.year} className="timeline-item">
                <span className="timeline-year">{m.year}</span>
                <span className="timeline-dot" aria-hidden="true"></span>
                <p className="timeline-text">{m.text}</p>
                {i < milestones.length - 1 && <span className="timeline-line" aria-hidden="true"></span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-closing">
        <div className="container">
          <p className="closing-text">
            We are not the largest house on the mountain.<br />
            We do not intend to be.<br />
            <em>We intend, simply, to be true.</em>
          </p>
        </div>
      </section>

      <style>{`
        .about-prologue {
          padding: 6rem 0;
          background-color: var(--ivory);
          position: relative;
        }
        .prologue-layout {
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 3rem;
          align-items: start;
          max-width: 900px;
          margin: 0 auto;
        }
        @media (max-width: 700px) {
          .prologue-layout { grid-template-columns: 1fr; }
        }
        .prologue-quote {
          font-family: var(--font-cormorant), serif;
          font-size: 12rem;
          line-height: 0.7;
          color: var(--gold);
          opacity: 0.4;
          font-style: italic;
        }
        .prologue-intro {
          font-family: var(--font-cormorant), serif;
          font-size: clamp(1.4rem, 2vw, 1.85rem);
          line-height: 1.5;
          color: var(--crimson);
          margin-bottom: 2rem;
          font-weight: 400;
        }
        .prologue-intro em {
          color: var(--saffron);
          font-style: italic;
        }
        .prologue-text p:last-child {
          font-size: 1rem;
          line-height: 1.95;
          color: rgba(26, 14, 10, 0.75);
        }

        .about-values {
          padding: 7rem 0;
          background-color: var(--crimson-deep);
          color: var(--ivory);
          position: relative;
          overflow: hidden;
        }
        .about-values::before {
          content: '';
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='1' fill='%23C8933A' opacity='0.1'/%3E%3C/svg%3E");
          background-size: 40px 40px;
        }
        .values-header { text-align: center; margin-bottom: 4rem; position: relative; z-index: 1; }
        .values-eyebrow {
          font-family: var(--font-cinzel), serif;
          font-size: 0.6rem;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: var(--saffron);
          display: block;
          margin-bottom: 1rem;
        }
        .values-title {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: clamp(2.2rem, 3.5vw, 3.25rem);
          color: var(--gold-bright);
          margin-bottom: 1.25rem;
        }
        .values-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
        }
        .values-divider span {
          display: block;
          width: 65px;
          height: 1px;
          background: linear-gradient(to right, transparent, var(--gold));
        }
        .values-divider span:last-child {
          background: linear-gradient(to left, transparent, var(--gold));
        }
        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 2.5rem;
          position: relative;
          z-index: 1;
        }
        .value-card {
          padding: 2.25rem 1.75rem;
          border: 1px solid rgba(200, 147, 58, 0.22);
          background: rgba(26, 14, 10, 0.18);
          position: relative;
          transition: all 0.4s ease;
        }
        .value-card:hover {
          border-color: rgba(200, 147, 58, 0.55);
          background: rgba(26, 14, 10, 0.32);
          transform: translateY(-4px);
        }
        .value-numeral {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: 2.5rem;
          color: var(--gold);
          display: block;
          margin-bottom: 0.5rem;
          line-height: 1;
        }
        .value-title {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: 1.6rem;
          color: var(--gold-bright);
          margin-bottom: 0.85rem;
        }
        .value-text {
          font-size: 0.92rem;
          line-height: 1.8;
          color: rgba(250, 246, 237, 0.65);
        }

        .about-timeline {
          padding: 7rem 0;
          background-color: var(--ivory);
        }
        .timeline-header { text-align: center; margin-bottom: 4rem; }
        .timeline-eyebrow {
          font-family: var(--font-cinzel), serif;
          font-size: 0.6rem;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: var(--saffron);
          display: block;
          margin-bottom: 1rem;
        }
        .timeline-title {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: clamp(2.2rem, 3.5vw, 3.25rem);
          color: var(--crimson);
        }
        .timeline-list {
          list-style: none;
          max-width: 700px;
          margin: 0 auto;
          padding-left: 4rem;
          position: relative;
        }
        .timeline-item {
          padding: 1.25rem 0 1.5rem;
          position: relative;
        }
        .timeline-year {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: 1.5rem;
          color: var(--crimson);
          display: block;
          margin-bottom: 0.4rem;
        }
        .timeline-dot {
          position: absolute;
          left: -2.65rem;
          top: 1.85rem;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--gold);
          box-shadow: 0 0 0 6px rgba(200, 147, 58, 0.18);
        }
        .timeline-line {
          position: absolute;
          left: -2.2rem;
          top: 2.5rem;
          width: 1px;
          height: calc(100% - 1.5rem);
          background: rgba(200, 147, 58, 0.3);
        }
        .timeline-text {
          font-size: 0.95rem;
          line-height: 1.75;
          color: rgba(26, 14, 10, 0.7);
        }

        .about-closing {
          padding: 6rem 0 8rem;
          background-color: var(--ink);
          color: var(--ivory);
          text-align: center;
        }
        .closing-text {
          font-family: var(--font-cormorant), serif;
          font-size: clamp(1.5rem, 2.5vw, 2.25rem);
          font-style: italic;
          line-height: 1.7;
          color: rgba(250, 246, 237, 0.72);
          max-width: 600px;
          margin: 0 auto;
        }
        .closing-text em {
          color: var(--gold-bright);
          font-style: italic;
        }
      `}</style>
    </>
  );
}
