import { useRef } from 'react';
import { clean, eventRegisterUrl, eventSlug, formatINR, teamLabel } from './eventUtils';
import { useDecryptOnView } from './useDecrypt';

const DECRYPT = [
  ['.ev-card-title', { variant: 'title', duration: 600 }],
  ['.ev-card-tagline', { delay: 120, duration: 420 }],
  ['.ev-card-desc', { variant: 'body', delay: 200, duration: 900 }],
  ['.ev-facts b', { delay: 320, step: 60, duration: 380 }],
];

// Small inline icons for the data's `icon` field ("Users" | "Trophy" | "Star").
const ICONS = {
  Users: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
  Trophy: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /></svg>
  ),
  Star: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" /></svg>
  ),
};

export default function EventCard({ event }) {
  const title = clean(event.title);
  const tagline = clean(event.tagline);
  const venue = clean(event.venue);
  const team = teamLabel(event.members);
  const coordinators = (event.coordinators || []).filter((c) => clean(c.name) || clean(c.phone));
  const ref = useRef(null);
  useDecryptOnView(ref, DECRYPT);

  return (
    <article className="ev-card" id={eventSlug(event)} ref={ref}>
      <header className="ev-card-head">
        <span className="ev-card-icon">{ICONS[event.icon] || ICONS.Users}</span>
        <div>
          <h3 className="ev-card-title">{title}</h3>
          {tagline && <p className="ev-card-tagline">{tagline}</p>}
        </div>
      </header>

      <p className="ev-card-desc">{clean(event.description)}</p>

      <ul className="ev-facts" aria-label="Event details">
        <li><span>Venue</span><b>{venue || 'To be announced'}</b></li>
        {team && <li><span>Team</span><b>{team}</b></li>}
        {event.prizePool ? <li className="ev-fact--prize"><span>Prize pool</span><b>{formatINR(event.prizePool)}</b></li> : null}
        {event.entryFee ? <li><span>Entry fee</span><b>{formatINR(event.entryFee)}</b></li> : null}
      </ul>

      {(coordinators.length > 0 || event.faculty) && (
        <div className="ev-contacts">
          <span className="ev-contacts-label">Coordinators</span>
          <ul>
            {coordinators.map((c) => (
              <li key={`${c.name}-${c.phone}`}>
                <span>{clean(c.name)}</span>
                {clean(c.phone) && <a href={`tel:+91${clean(c.phone).replace(/\D/g, '')}`}>{clean(c.phone)}</a>}
              </li>
            ))}
            {event.faculty && (
              <li className="ev-contacts-faculty"><span>Faculty</span><b>{clean(event.faculty)}</b></li>
            )}
          </ul>
        </div>
      )}

      <a className="ev-register" href={eventRegisterUrl(event)} target="_blank" rel="noopener noreferrer">
        Register now
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
      </a>
    </article>
  );
}
