import { useId, useRef, useState } from 'react';
import { FAQS, CONTACT } from './faqData';
import { useDecryptOnView } from '../events/useDecrypt';

// FAQ page (faq.html), opened by the homepage's FAQ button. One answer open at a
// time; same shell as the other pages (src/team/team.css).
const HelpIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" /><path d="M9.3 9.2a2.8 2.8 0 0 1 5.4 1c0 1.9-2.7 2.5-2.7 4.1" /><path d="M12 17.6h.01" /></svg>
);
const Chevron = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.8 6.5 8.2 6.2 8.2-6.2" /></svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
);

function FaqItem({ faq, open, onToggle }) {
  const id = useId();
  return (
    <div className={`fq-item${open ? ' is-open' : ''}`}>
      <h3 className="fq-q-wrap">
        <button type="button" className="fq-q" aria-expanded={open} aria-controls={`${id}-a`} id={`${id}-q`} onClick={onToggle}>
          <span className="fq-q-text">{faq.question}</span>
          <Chevron />
        </button>
      </h3>
      <div className="fq-a" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`}>
        <div className="fq-a-inner">
          <p>{faq.answer}</p>
          {faq.link && <a className="fq-link" href={faq.link.href}>{faq.link.label} →</a>}
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const heroRef = useRef(null);
  useDecryptOnView(heroRef, [
    ['.tm-title', { variant: 'title', duration: 1000 }],
    ['.fq-intro', { variant: 'body', delay: 250, duration: 900 }],
  ]);
  const listRef = useRef(null);
  useDecryptOnView(listRef, [['.fq-q-text', { step: 60, duration: 480 }]]);
  const contactRef = useRef(null);
  useDecryptOnView(contactRef, [['.fq-contact h2', { variant: 'title', duration: 700 }]]);

  return (
    <>
      <header className="tp-topbar">
        <a className="tp-back" href="/">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7" /></svg>
          Home
        </a>
        <a className="tp-logo" href="/" aria-label="PRAGYAA 2027 home">
          <small>SGGS IE&amp;T Nanded presents</small>
          <strong>PRAGYAA<span>&rsquo;27</span></strong>
        </a>
        <span className="tp-topbar-spacer" aria-hidden="true" />
      </header>

      <main className="tp-page fq-page">
        <header className="tm-hero" ref={heroRef}>
          <div className="fq-title-row">
            <span className="fq-title-icon"><HelpIcon /></span>
            <h1 className="tm-title">Frequently Asked Questions</h1>
          </div>
          <p className="fq-intro">Find answers to the most commonly asked questions about PRAGYAA 2027</p>
          <span className="tm-divider" aria-hidden="true"><i /></span>
        </header>

        <section className="fq-list" ref={listRef} aria-label="Questions">
          {FAQS.map((faq, i) => (
            <FaqItem key={faq.question} faq={faq} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
          ))}
        </section>

        <section className="fq-contact" ref={contactRef} aria-labelledby="fq-contact-title">
          <h2 id="fq-contact-title">Still have questions?</h2>
          <p>Feel free to reach out to us for any additional queries</p>
          <div className="fq-actions">
            {CONTACT.email && (
              <a className="fq-btn fq-btn--primary" href={`mailto:${CONTACT.email}`}><MailIcon />Email us</a>
            )}
            {CONTACT.phone && (
              <a className="fq-btn" href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`}><PhoneIcon />Call us</a>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
