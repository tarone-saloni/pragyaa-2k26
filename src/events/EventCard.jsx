import { useRef } from 'react';
import { clean, eventRegisterUrl, eventSlug, formatINR, teamLabel } from './eventUtils';
import { useDecryptOnView } from './useDecrypt';
import { eventIcon } from './eventIcons';

const DECRYPT = [
  ['.ev-card-title', { variant: 'title', duration: 600 }],
  ['.ev-card-tagline', { delay: 120, duration: 420 }],
  ['.ev-card-desc', { variant: 'body', delay: 200, duration: 900 }],
  ['.ev-facts b', { delay: 320, step: 60, duration: 380 }],
];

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
        <span className="ev-card-icon">{eventIcon(event)}</span>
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
