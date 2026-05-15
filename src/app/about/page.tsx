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
          <div className="prologue-layout" data-gsap="fade-up">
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
          <div className="values-header" data-gsap="section-header">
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

          <div className="values-grid" data-gsap="stagger">
            {values.map((v) => (
              <article key={v.title} className="value-card">
                <div className="value-glow" aria-hidden="true"></div>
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
          <div className="timeline-header" data-gsap="section-header">
            <span className="timeline-eyebrow">A Brief Chronicle</span>
            <h2 className="timeline-title">Nine winters of work.</h2>
          </div>
          <ol className="timeline-list">
            {milestones.map((m, i) => (
              <li key={m.year} className="timeline-item" data-gsap="slide-left">
                <div className="timeline-marker" aria-hidden="true">
                  <span className="timeline-dot"></span>
                  {i < milestones.length - 1 && <span className="timeline-line"></span>}
                </div>
                <div className="timeline-content">
                  <span className="timeline-year">{m.year}</span>
                  <p className="timeline-text">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-closing">
        <div className="container">
          <p className="closing-text" data-gsap="fade-up">
            We are not the largest house on the mountain.<br />
            We do not intend to be.<br />
            <em>We intend, simply, to be true.</em>
          </p>
        </div>
      </section>

      <style>{`
        /* ── Prologue ── */
        .about-prologue {
          padding: 6rem 0;
          background-color: var(--ivory);
          position: relative;
        }
        .prologue-layout {
          display: grid;
          grid-template-columns: 160px 1fr;
          gap: 3rem;
          align-items: start;
          max-width: 900px;
          margin: 0 auto;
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
          font-size: clamp(1.3rem, 2vw, 1.85rem);
          line-height: 1.5;
          color: var(--crimson);
          margin-bottom: 2rem;
          font-weight: 400;
        }
        .prologue-intro em { color: var(--saffron); font-style: italic; }
        .prologue-text p:last-child {
          font-size: 1rem;
          line-height: 1.95;
          color: rgba(26, 14, 10, 0.75);
        }

        /* ── Values ── */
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
          background:
            radial-gradient(circle at 10% 20%, rgba(200, 147, 58, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 90% 80%, rgba(200, 147, 58, 0.1) 0%, transparent 50%),
            url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='1' fill='%23C8933A' opacity='0.1'/%3E%3C/svg%3E");
          background-size: auto, auto, 40px 40px;
          z-index: 0;
        }
        .values-header { text-align: center; margin-bottom: 4rem; position: relative; z-index: 1; }
        .values-eyebrow {
          font-family: var(--font-cinzel), serif;
          font-size: 0.65rem;
          letter-spacing: 6px;
          text-transform: uppercase;
          color: var(--saffron);
          display: block;
          margin-bottom: 1.2rem;
        }
        .values-title {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: clamp(2.25rem, 4vw, 3.75rem);
          color: var(--gold-bright);
          margin-bottom: 1.5rem;
          text-shadow: 0 4px 20px rgba(200, 147, 58, 0.2);
        }
        .values-divider {
          display: flex; align-items: center; justify-content: center; gap: 1rem;
        }
        .values-divider span {
          display: block; width: 80px; height: 1px;
          background: linear-gradient(to right, transparent, var(--gold));
        }
        .values-divider span:last-child { background: linear-gradient(to left, transparent, var(--gold)); }
        .values-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          position: relative;
          z-index: 1;
          max-width: 1000px;
          margin: 0 auto;
        }
        .value-card {
          padding: 2.5rem 2rem;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 20px;
          position: relative;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1), inset 0 0 20px rgba(255, 255, 255, 0.02);
        }
        .value-card::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg, transparent, rgba(200, 147, 58, 0.6), transparent);
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        .value-card:hover {
          border-color: rgba(200, 147, 58, 0.4);
          background: rgba(255, 255, 255, 0.06);
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 40px rgba(200, 147, 58, 0.15), inset 0 0 20px rgba(200, 147, 58, 0.05);
        }
        .value-card:hover::before { opacity: 1; }
        .value-glow {
          position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
          background: radial-gradient(circle at 50% 50%, rgba(200, 147, 58, 0.15), transparent 60%);
          opacity: 0; transform: scale(0.5);
          transition: all 0.7s ease;
          pointer-events: none; z-index: -1;
        }
        .value-card:hover .value-glow { opacity: 1; transform: scale(1); }
        .value-numeral {
          font-family: var(--font-cormorant), serif;
          font-style: italic; font-size: 2.75rem;
          color: var(--gold); display: block;
          margin-bottom: 0.75rem; line-height: 1; opacity: 0.9;
        }
        .value-title {
          font-family: var(--font-cormorant), serif;
          font-style: italic; font-size: 1.75rem;
          color: var(--gold-bright); margin-bottom: 0.85rem;
        }
        .value-text { font-size: 0.97rem; line-height: 1.85; color: rgba(250, 246, 237, 0.75); }

        /* ── Timeline ── */
        .about-timeline {
          padding: 7rem 0;
          background-color: var(--ivory);
          position: relative;
        }
        .about-timeline::before {
          content: ''; position: absolute; inset: 0;
          background-image: radial-gradient(rgba(200, 147, 58, 0.1) 1px, transparent 1px);
          background-size: 40px 40px; z-index: 0;
        }
        .timeline-header { text-align: center; margin-bottom: 4rem; position: relative; z-index: 1; }
        .timeline-eyebrow {
          font-family: var(--font-cinzel), serif;
          font-size: 0.65rem; letter-spacing: 6px;
          text-transform: uppercase; color: var(--saffron);
          display: block; margin-bottom: 1.2rem;
        }
        .timeline-title {
          font-family: var(--font-cormorant), serif;
          font-style: italic; font-size: clamp(2.25rem, 4vw, 3.75rem);
          color: var(--crimson);
        }
        .timeline-list {
          list-style: none; max-width: 800px;
          margin: 0 auto; padding: 0; position: relative; z-index: 1;
        }
        .timeline-item {
          display: flex; gap: 2.5rem;
          margin-bottom: 2.5rem; position: relative;
        }
        .timeline-item:last-child { margin-bottom: 0; }
        .timeline-marker {
          position: relative; display: flex; flex-direction: column;
          align-items: center; width: 28px; flex-shrink: 0;
        }
        .timeline-dot {
          width: 16px; height: 16px; border-radius: 50%;
          background: var(--gold);
          box-shadow: 0 0 0 8px rgba(200, 147, 58, 0.15), 0 0 20px rgba(200, 147, 58, 0.4);
          position: relative; z-index: 2;
          animation: pulse-glow 3s infinite alternate;
        }
        .timeline-line {
          position: absolute; top: 16px; bottom: -3rem; width: 2px;
          background: linear-gradient(to bottom, rgba(200, 147, 58, 0.5), rgba(200, 147, 58, 0.1) 60%, transparent);
          z-index: 1;
        }
        .timeline-content {
          background: #ffffff; padding: 2rem 2.25rem;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.04);
          border: 1px solid rgba(0, 0, 0, 0.04);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          flex-grow: 1; margin-top: -1.5rem;
        }
        .timeline-content:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);
          border-color: rgba(200, 147, 58, 0.2);
        }
        .timeline-year {
          font-family: var(--font-cormorant), serif;
          font-style: italic; font-size: 2.25rem;
          color: var(--crimson); display: block;
          margin-bottom: 0.6rem; line-height: 1;
        }
        .timeline-text { font-size: 1rem; line-height: 1.85; color: rgba(26, 14, 10, 0.75); margin: 0; }
        @keyframes pulse-glow {
          0% { box-shadow: 0 0 0 6px rgba(200, 147, 58, 0.1), 0 0 15px rgba(200, 147, 58, 0.2); }
          100% { box-shadow: 0 0 0 10px rgba(200, 147, 58, 0.25), 0 0 30px rgba(200, 147, 58, 0.6); }
        }

        /* ── Closing ── */
        .about-closing {
          padding: 6rem 0 8rem;
          background-color: var(--ink); color: var(--ivory); text-align: center;
        }
        .closing-text {
          font-family: var(--font-cormorant), serif;
          font-size: clamp(1.4rem, 2.5vw, 2.25rem); font-style: italic;
          line-height: 1.7; color: rgba(250, 246, 237, 0.72);
          max-width: 600px; margin: 0 auto;
        }
        .closing-text em { color: var(--gold-bright); font-style: italic; }

        /* ── Mobile ── */
        @media (max-width: 768px) {
          .about-prologue { padding: 4rem 0; }
          .prologue-layout { grid-template-columns: 1fr; gap: 0; }
          .prologue-quote { display: none; }
          .about-values { padding: 4.5rem 0; }
          .values-header { margin-bottom: 3rem; }
          .values-grid { grid-template-columns: 1fr; gap: 1.5rem; }
          .value-card { padding: 2rem 1.75rem; }
          .about-timeline { padding: 4.5rem 0; }
          .timeline-header { margin-bottom: 3rem; }
          .timeline-item { gap: 1.5rem; }
          .timeline-content { padding: 1.5rem 1.75rem; }
          .timeline-year { font-size: 1.9rem; }
          .about-closing { padding: 4rem 0 5rem; }
        }
        @media (max-width: 480px) {
          .about-prologue { padding: 3rem 0; }
          .prologue-intro { font-size: 1.25rem; }
          .about-values { padding: 3.5rem 0; }
          .values-eyebrow { font-size: 0.6rem; letter-spacing: 4px; }
          .value-numeral { font-size: 2.25rem; }
          .value-title { font-size: 1.5rem; }
          .value-text { font-size: 0.93rem; }
          .about-timeline { padding: 3.5rem 0; }
          .timeline-eyebrow { font-size: 0.6rem; letter-spacing: 4px; }
          .timeline-item { gap: 1.1rem; }
          .timeline-content { padding: 1.25rem; margin-top: -1rem; }
          .timeline-year { font-size: 1.75rem; }
          .timeline-text { font-size: 0.93rem; }
          .timeline-dot { width: 12px; height: 12px; }
          .timeline-line { top: 12px; }
          .about-closing { padding: 3rem 0 4rem; }
          .closing-text { font-size: 1.3rem; }
        }
      `}</style>
    </>
  );
}
