import { useRef } from 'react';
import { useDecryptOnView } from '../events/useDecrypt';

// Placeholder for the day-by-day schedule until timings are final.
const DAYS = ['Day 1', 'Day 2', 'Day 3'];

export default function ComingSoon() {
  const ref = useRef(null);
  useDecryptOnView(ref, [
    ['.sc-soon-title', { variant: 'title', duration: 800 }],
    ['.sc-soon-text', { variant: 'body', delay: 250, duration: 900 }],
    ['.sc-day-name', { delay: 400, step: 90, duration: 380 }],
  ]);

  return (
    <section className="sc-soon" ref={ref} aria-labelledby="sc-soon-title">
      <div className="sc-soon-badge" aria-hidden="true">
        <span className="sc-soon-ring" />
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
      </div>

      <h2 className="sc-soon-title" id="sc-soon-title">Coming soon</h2>
      <p className="sc-soon-text">
        The full day-by-day schedule, with timings and venues for every event, will be published here once it is final.
      </p>

      <ul className="sc-days" aria-label="Festival days">
        {DAYS.map((day) => (
          <li className="sc-day" key={day}>
            <span className="sc-day-name">{day}</span>
            <span className="sc-day-status">Timings to be announced</span>
          </li>
        ))}
      </ul>

      <div className="sc-actions">
        <a className="sc-btn sc-btn--primary" href="/events.html">
          Explore all events
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
        </a>
        <a className="sc-btn" href="/eventure.html">eVenture</a>
      </div>
    </section>
  );
}
