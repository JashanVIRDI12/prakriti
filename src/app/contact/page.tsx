import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader/PageHeader";

export const metadata: Metadata = {
  title: "Contact | HIM Prakriti",
  description: "Get in touch with the HIM Prakriti team — queries, partnerships, and slow correspondence welcome.",
};

const channels = [
  {
    eyebrow: "By Letter",
    label: "hello@himprakriti.in",
    detail: "We answer within two working days, in the order received.",
    href: "mailto:hello@himprakriti.in",
  },
  {
    eyebrow: "By Voice",
    label: "+91 11 4096 1117",
    detail: "Mon–Fri, 10:00 to 18:00 IST. We promise no hold music.",
    href: "tel:+911140961117",
  },
  {
    eyebrow: "By Foot",
    label: "Studio 04, Lavasna",
    detail: "Old Manali Road, Manali, Himachal Pradesh — 175131",
    href: "#",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Write to Us"
        description="A small inbox attended by real people. Whether the matter is a missing jar, a wholesale enquiry, or a thought worth sharing — we welcome the post."
      />

      <section className="contact-section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-channels">
              {channels.map((c) => (
                <a key={c.label} href={c.href} className="contact-channel">
                  <span className="contact-eyebrow">{c.eyebrow}</span>
                  <span className="contact-label">{c.label}</span>
                  <span className="contact-detail">{c.detail}</span>
                </a>
              ))}

              <div className="contact-hours">
                <span className="contact-eyebrow">Hours of Reply</span>
                <p>
                  Monday — Friday<br />
                  10:00 — 18:00 IST<br />
                  <span className="contact-note">Closed on local festival days.</span>
                </p>
              </div>
            </div>

            <form className="contact-form" action="#" method="post">
              <div className="form-header">
                <span className="form-eyebrow">A Letter to Us</span>
                <h2 className="form-title">Tell us, slowly.</h2>
                <div className="form-divider" aria-hidden="true">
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
              </div>

              <div className="field">
                <label htmlFor="name">Your Name</label>
                <input id="name" name="name" type="text" placeholder="As you wish to be addressed" />
              </div>

              <div className="field">
                <label htmlFor="email">Postal (Email) Address</label>
                <input id="email" name="email" type="email" placeholder="you@yourhouse.com" />
              </div>

              <div className="field">
                <label htmlFor="subject">Subject</label>
                <select id="subject" name="subject" defaultValue="general">
                  <option value="general">A general enquiry</option>
                  <option value="order">An order question</option>
                  <option value="wholesale">A wholesale partnership</option>
                  <option value="press">A press or editorial query</option>
                  <option value="hello">A simple hello</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="message">The Letter Itself</label>
                <textarea id="message" name="message" rows={5} placeholder="Take your time."></textarea>
              </div>

              <button type="submit" className="btn-primary">
                <span>Send Letter</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        .contact-section {
          padding: 6rem 0 8rem;
          background-color: var(--ivory);
          position: relative;
          overflow: hidden;
        }
        .contact-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C8933A' stroke-width='0.4' opacity='0.07'%3E%3Ccircle cx='40' cy='40' r='12'/%3E%3Cellipse cx='40' cy='22' rx='5' ry='17'/%3E%3Cellipse cx='40' cy='58' rx='5' ry='17'/%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }
        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 4rem;
          position: relative;
          z-index: 1;
        }
        .contact-channels {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .contact-channel {
          display: block;
          padding: 1.4rem 1.5rem;
          border: 1px solid rgba(200, 147, 58, 0.22);
          background: rgba(255, 255, 255, 0.5);
          transition: all 0.3s ease;
          text-decoration: none;
        }
        .contact-channel:hover {
          border-color: var(--gold);
          background: rgba(255, 255, 255, 0.9);
          transform: translateX(4px);
        }
        .contact-eyebrow {
          font-family: var(--font-cinzel), serif;
          font-size: 0.55rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--saffron);
          display: block;
          margin-bottom: 0.5rem;
        }
        .contact-label {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: 1.4rem;
          color: var(--crimson);
          display: block;
          margin-bottom: 0.4rem;
          word-break: break-all;
        }
        .contact-detail {
          font-size: 0.85rem;
          line-height: 1.7;
          color: rgba(26, 14, 10, 0.6);
          display: block;
        }
        .contact-hours {
          padding: 1.4rem 1.5rem;
          border: 1px dashed rgba(200, 147, 58, 0.35);
        }
        .contact-hours p {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: 1.1rem;
          color: var(--ink);
          line-height: 1.8;
        }
        .contact-note {
          font-size: 0.82rem;
          color: rgba(26, 14, 10, 0.45);
          font-style: normal;
          font-family: var(--font-dm-sans), sans-serif;
        }

        /* ── Form ── */
        .contact-form {
          padding: 2.5rem;
          background: #fff;
          border: 1px solid rgba(200, 147, 58, 0.22);
          position: relative;
        }
        .contact-form::before {
          content: '';
          position: absolute;
          inset: 8px;
          border: 1px solid rgba(200, 147, 58, 0.15);
          pointer-events: none;
        }
        .form-header { margin-bottom: 2rem; }
        .form-eyebrow {
          font-family: var(--font-cinzel), serif;
          font-size: 0.55rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--saffron);
          display: block;
          margin-bottom: 0.75rem;
        }
        .form-title {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: 2rem;
          color: var(--crimson);
          margin-bottom: 1rem;
        }
        .form-divider { display: flex; align-items: center; gap: 0.5rem; }
        .form-divider span { height: 1px; background: rgba(200, 147, 58, 0.35); }
        .form-divider span:first-child { width: 50px; }
        .form-divider span:last-child { flex: 1; }

        .field {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }
        .field label {
          font-family: var(--font-cinzel), serif;
          font-size: 0.55rem;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--saffron);
        }
        .field input,
        .field select,
        .field textarea {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(200, 147, 58, 0.35);
          padding: 0.7rem 0;
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-size: 1.1rem;
          color: var(--ink);
          outline: none;
          transition: border-color 0.3s ease;
          font-weight: 400;
          min-height: 44px;
          width: 100%;
        }
        .field textarea {
          resize: vertical;
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 0.95rem;
          font-style: normal;
          line-height: 1.7;
          min-height: 120px;
        }
        .field select {
          appearance: none;
          cursor: pointer;
          background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23C8933A' stroke-width='1.5' fill='none'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.5rem center;
          padding-right: 2rem;
        }
        .field input::placeholder,
        .field textarea::placeholder {
          color: rgba(26, 14, 10, 0.3);
          font-style: italic;
        }
        .field input:focus,
        .field select:focus,
        .field textarea:focus {
          border-bottom-color: var(--gold);
        }
        .contact-form .btn-primary {
          margin-top: 1rem;
        }

        /* ── Mobile ── */
        @media (max-width: 900px) {
          .contact-layout { grid-template-columns: 1fr; gap: 3rem; }
        }

        @media (max-width: 768px) {
          .contact-section { padding: 4rem 0 5.5rem; }
          .contact-form { padding: 2rem; }
          .contact-form::before { inset: 6px; }
        }

        @media (max-width: 480px) {
          .contact-section { padding: 3rem 0 4.5rem; }
          .contact-channel { padding: 1.25rem; }
          .contact-channel:hover { transform: none; }
          .contact-label { font-size: 1.25rem; word-break: break-word; }
          .contact-hours { padding: 1.25rem; }
          .contact-form { padding: 1.5rem; }
          .contact-form::before { display: none; }
          .form-title { font-size: 1.75rem; }
          .field input,
          .field select,
          .field textarea { font-size: 1rem; }
          .contact-channels { gap: 1.1rem; }
        }
      `}</style>
    </>
  );
}
