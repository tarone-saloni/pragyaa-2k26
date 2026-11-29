import { useEffect, useMemo, useRef, useState } from 'react';
import EventSection from './EventSection';
import { EVENT_CATEGORIES, clean } from './eventUtils';
import { useDecryptOnView } from './useDecrypt';

// An events listing page built from EventData.jsx: hero title, category jump links,
// a quick search and the event cards. Used by events.html (every event) and
// eventure.html (the E-Venture events). Shares the Team page's shell styles.
const matches = (ev, q) =>
  [ev.title, ev.tagline, ev.description, ev.venue, ev.faculty, ...(ev.coordinators || []).map((c) => c.name)]
    .some((field) => clean(field).toLowerCase().includes(q));

const DEFAULT_SUBTITLE = 'Every competition at PRAGYAA 2027: venue, prizes, entry fee, team size and who to contact.';

export default function EventPage({
  title = 'Events',
  subtitle = DEFAULT_SUBTITLE,
  categories = EVENT_CATEGORIES,
}) {
  const [query, setQuery] = useState('');
  const heroRef = useRef(null);
  useDecryptOnView(heroRef, [
    ['.tm-title', { variant: 'title', duration: 900 }],
    ['.tm-subtitle', { variant: 'body', delay: 250, duration: 1100 }],
  ]);
  const q = clean(query).toLowerCase();

  // only offer jump links / search when there is enough to navigate
  const eventCount = categories.reduce((n, c) => n + c.events.length, 0);
  const showJump = categories.length > 1;
  const showSearch = eventCount > 6;

  const sections = useMemo(
    () => categories.map((cat) => ({ cat, events: q ? cat.events.filter((ev) => matches(ev, q)) : cat.events })),
    [q, categories],
  );
  const total = sections.reduce((n, s) => n + s.events.length, 0);

  // links like eventure.html#ipl-auction: the cards render after load, so scroll to them here
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }, []);

  return (
    <>
      <header className="tp-topbar">
        <a className="tp-back" href="/">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7" /></svg>
          Back
        </a>
        <a className="tp-logo" href="/" aria-label="PRAGYAA 2027 home">
          <small>SGGS IE&amp;T Nanded presents</small>
          <strong>PRAGYAA<span>&rsquo;27</span></strong>
        </a>
        <span className="tp-topbar-spacer" aria-hidden="true" />
      </header>

      <main className="tp-page ev-page">
        <header className="tm-hero" ref={heroRef}>
          <h1 className="tm-title">{title}</h1>
          <p className="tm-subtitle">{subtitle}</p>
        </header>

        {(showJump || showSearch) && (
          <div className="ev-toolbar">
            {showJump && (
              <nav className="ev-jump" aria-label="Event categories">
                {categories.map((cat) => (
                  <a key={cat.key} href={`#${cat.anchor}`}>
                    {cat.name} <span>{cat.events.length}</span>
                  </a>
                ))}
              </nav>
            )}
            {showSearch && (
              <label className="ev-search">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                <span className="ev-sr">Search events</span>
                <input
                  type="search"
                  placeholder="Search events, venues, coordinators…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
            )}
          </div>
        )}

        {q && <p className="ev-results" role="status">{total} {total === 1 ? 'event matches' : 'events match'} “{clean(query)}”</p>}

        {sections.map(({ cat, events }) => (events.length ? <EventSection key={cat.key} category={cat} events={events} /> : null))}

        {q && total === 0 && <p className="ev-empty">No events match your search. Try a different word.</p>}
      </main>
    </>
  );
}
