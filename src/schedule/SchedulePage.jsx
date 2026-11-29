import { useRef } from 'react';
import ComingSoon from './ComingSoon';
import { useDecryptOnView } from '../events/useDecrypt';

// Schedule page (schedule.html), opened by the homepage's Schedule button.
// Same shell as the Events page (src/team/team.css); the timetable itself shows
// "Coming soon" until the dates and timings are final.
const SCHEDULE_DATES = 'Dates will be announced soon';

export default function SchedulePage() {
  const heroRef = useRef(null);
  useDecryptOnView(heroRef, [
    ['.tm-title', { variant: 'title', duration: 900 }],
    ['.sc-dates', { delay: 300, duration: 700 }],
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

      <main className="tp-page sc-page">
        <header className="tm-hero" ref={heroRef}>
          <h1 className="tm-title">Event Schedule</h1>
          <p className="sc-dates">{SCHEDULE_DATES}</p>
          <span className="tm-divider" aria-hidden="true"><i /></span>
        </header>

        <ComingSoon />
      </main>
    </>
  );
}
