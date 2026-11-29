import { useRef } from 'react';
import SponsorCard from './SponsorCard';
import { TITLE_SPONSORS, OTHER_SPONSORS } from './sponsorsData';
import { useDecryptOnView } from '../events/useDecrypt';

// Sponsors page (sponsors.html), opened by the homepage's Sponsors button.
// Same shell as the Events and Schedule pages (src/team/team.css).
const CrownIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 7 4.5 4L12 4l4.5 7L21 7l-2 11H5L3 7Z" /><path d="M5 21h14" /></svg>
);
const AwardIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6" /><path d="m8.5 13.5-1.5 8 5-3 5 3-1.5-8" /></svg>
);

function TierHeading({ icon, children, id }) {
  return (
    <header className="sp-tier-head">
      <div className="sp-tier-title">
        {icon}
        <h3 id={id}>{children}</h3>
        {icon}
      </div>
      <span className="tm-divider tm-divider--sm" aria-hidden="true"><i /></span>
    </header>
  );
}

export default function SponsorsPage() {
  const heroRef = useRef(null);
  useDecryptOnView(heroRef, [
    ['.tm-title', { variant: 'title', duration: 900 }],
    ['.sp-intro', { variant: 'body', delay: 250, duration: 900 }],
  ]);
  const tiersRef = useRef(null);
  useDecryptOnView(tiersRef, [
    ['.sp-tier-title h3', { variant: 'title', step: 160, duration: 600 }],
    ['.sp-name', { delay: 200, step: 90, duration: 520 }],
  ]);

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

      <main className="tp-page sp-page">
        <header className="tm-hero" ref={heroRef}>
          <h1 className="tm-title">Our Sponsors</h1>
          <p className="sp-intro">Thank you to our amazing partners who make PRAGYAA possible</p>
          <span className="tm-divider" aria-hidden="true"><i /></span>
        </header>

        <div ref={tiersRef}>
          <section className="sp-tier" aria-labelledby="sp-title-heading">
            <TierHeading icon={<CrownIcon />} id="sp-title-heading">Title Sponsor</TierHeading>
            <div className="sp-title-row">
              {TITLE_SPONSORS.map((s) => <SponsorCard key={s.id} sponsor={s} featured />)}
            </div>
          </section>

          <section className="sp-tier" aria-labelledby="sp-other-heading">
            <TierHeading icon={<AwardIcon />} id="sp-other-heading">Our Sponsors</TierHeading>
            <div className="sp-grid">
              {OTHER_SPONSORS.map((s) => <SponsorCard key={s.id} sponsor={s} />)}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
