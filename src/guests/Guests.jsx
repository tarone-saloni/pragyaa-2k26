import { useRef, useState } from 'react';
import { FEATURED_GUEST, PREVIOUS_GUESTS, UPCOMING_NOTE } from './guestsData';
import { useDecryptOnView } from '../events/useDecrypt';

// Guests page (guests.html), opened by the homepage's Guests button.
// Same shell as the other pages (src/team/team.css).
const AwardIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6" /><path d="m8.5 13.5-1.5 8 5-3 5 3-1.5-8" /></svg>
);
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
);

function GuestPhoto({ guest, className }) {
  const [failed, setFailed] = useState(!guest.image);
  return (
    <div className={className}>
      {failed ? (
        <div className="gs-photo-ph">
          <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="24" r="11" /><path d="M12 56c2-11 10-18 20-18s18 7 20 18" /></svg>
          <span>Photo coming soon</span>
        </div>
      ) : (
        <img src={guest.image} alt={guest.name} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function Guests() {
  const heroRef = useRef(null);
  useDecryptOnView(heroRef, [
    ['.tm-title', { variant: 'title', duration: 1000 }],
    ['.gs-intro', { variant: 'body', delay: 250, duration: 900 }],
  ]);
  const featuredRef = useRef(null);
  useDecryptOnView(featuredRef, [
    ['.gs-featured-head h2', { duration: 520 }],
    ['.gs-featured-name', { variant: 'title', delay: 150, duration: 700 }],
    ['.gs-featured-designation', { delay: 300, duration: 600 }],
    ['.gs-featured-desc', { variant: 'body', delay: 380, duration: 1000 }],
  ]);
  const prevRef = useRef(null);
  useDecryptOnView(prevRef, [
    ['.gs-prev-head h2', { variant: 'title', duration: 700 }],
    ['.gs-card-name', { delay: 200, step: 110, duration: 520 }],
  ]);

  const g = FEATURED_GUEST;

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

      <main className="tp-page gs-page">
        <header className="tm-hero" ref={heroRef}>
          <h1 className="tm-title">Our Distinguished Guests</h1>
          <p className="gs-intro">Meet the esteemed guests who have graced PRAGYAA over the years with their wisdom and inspiration</p>
          <span className="tm-divider" aria-hidden="true"><i /></span>
          {UPCOMING_NOTE && <p className="gs-upcoming"><span aria-hidden="true" />{UPCOMING_NOTE}</p>}
        </header>

        {/* featured guest */}
        <section className="gs-featured" ref={featuredRef} aria-labelledby="gs-featured-title">
          <header className="gs-featured-head">
            <AwardIcon />
            <h2 id="gs-featured-title">{g.title} · PRAGYAA {g.year}</h2>
          </header>
          <div className="gs-featured-body">
            <div className="gs-featured-media">
              <GuestPhoto guest={g} className="gs-featured-photo" />
              <div className="gs-year-badge"><small>Year</small><b>{g.year}</b></div>
            </div>
            <div className="gs-featured-info">
              <p className="gs-featured-title">{g.title}</p>
              <h3 className="gs-featured-name">{g.name}</h3>
              <p className="gs-featured-designation">{g.designation}</p>
              <p className="gs-featured-desc">{g.description}</p>
              <div className="gs-facts">
                <div><small>Year</small><b>{g.year}</b></div>
                <div><small>Event</small><b>PRAGYAA</b></div>
              </div>
            </div>
          </div>
        </section>

        {/* previous guests */}
        <section className="gs-prev" ref={prevRef} aria-labelledby="gs-prev-title">
          <header className="gs-prev-head">
            <h2 id="gs-prev-title">Previous Distinguished Guests</h2>
            <p>Honouring those who have inspired us in past years</p>
          </header>
          <div className="gs-grid">
            {PREVIOUS_GUESTS.map((guest) => (
              <article className="gs-card" key={guest.id}>
                <div className="gs-card-media">
                  <GuestPhoto guest={guest} className="gs-card-photo" />
                  <span className="gs-card-year"><CalendarIcon />{guest.year}</span>
                </div>
                <div className="gs-card-info">
                  <h3 className="gs-card-name">{guest.name}</h3>
                  <p>{guest.designation}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
