import { useRef } from 'react';
import EventCard from './EventCard';
import { useDecryptOnView } from './useDecrypt';
import { clean } from './eventUtils';

// One category (e.g. "Departmental Events") with its events as a card grid.
export default function EventSection({ category, events }) {
  const headingId = `ev-${category.anchor}-title`;
  const headRef = useRef(null);
  useDecryptOnView(headRef, [['.ev-section-title', { variant: 'title', duration: 700 }]]);
  return (
    <section className="ev-section" id={category.anchor} aria-labelledby={headingId}>
      <header className="ev-section-head" ref={headRef}>
        <h2 className="ev-section-title" id={headingId}>{category.name}</h2>
        <span className="ev-section-count">{events.length} {events.length === 1 ? 'event' : 'events'}</span>
      </header>
      <div className="ev-grid">
        {events.map((ev) => <EventCard key={clean(ev.id)} event={ev} />)}
      </div>
    </section>
  );
}
