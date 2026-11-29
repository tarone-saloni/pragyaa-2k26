import { useCallback, useEffect, useRef, useState } from 'react';
import teamData from './teamData.json';
import { useDecryptOnView } from '../events/useDecrypt';

// Team page (team.html): committee tabs and a vertical 3D carousel of members.
// The current member is large and in colour, two neighbours above/below fade to
// grayscale. Auto-advances every 2 s (paused on hover/focus, when the tab is hidden
// and for reduced motion); arrows, dots, ↑/↓ keys and clicking a card also move it.
// Data: teamData.json ({ key: { name, members: [{ name, role, image }] } }).
const AUTO_MS = 2000;
const COMMITTEES = Object.entries(teamData);
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function positionOf(index, current, total) {
  const offset = (index - current + total) % total;
  if (offset === 0) return 'center';
  if (offset === 1) return 'down-1';
  if (offset === 2 && total > 3) return 'down-2';
  if (offset === total - 1) return 'up-1';
  if (offset === total - 2 && total > 3) return 'up-2';
  return 'hidden';
}

function MemberPhoto({ member }) {
  const [failed, setFailed] = useState(!member.image);
  if (failed) {
    return (
      <div className="tc-photo-ph">
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="24" r="11" />
          <path d="M12 56c2-11 10-18 20-18s18 7 20 18" />
        </svg>
        <span>Photo coming soon</span>
      </div>
    );
  }
  return <img className="tc-photo" src={member.image} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

const Arrow = ({ dir }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={dir === 'up' ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} />
  </svg>
);

export default function TeamPage() {
  const [committeeKey, setCommitteeKey] = useState(COMMITTEES[0][0]);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [nameVisible, setNameVisible] = useState(true);
  const fadeTimer = useRef(0);

  const committee = teamData[committeeKey];
  const members = committee.members;
  const total = members.length;

  const heroRef = useRef(null);
  useDecryptOnView(heroRef, [
    ['.tm-title', { variant: 'title', duration: 900 }],
    ['.tc-subtitle', { variant: 'body', delay: 250, duration: 900 }],
  ]);

  const go = useCallback((index) => {
    if (total <= 1) return;
    const next = (index + total) % total;
    // fade the name/role out, swap, fade back in
    setNameVisible(false);
    clearTimeout(fadeTimer.current);
    fadeTimer.current = setTimeout(() => setNameVisible(true), 200);
    setCurrent(next);
  }, [total]);

  const pickCommittee = (key) => {
    setCommitteeKey(key);
    setCurrent(0);
    setNameVisible(true);
  };

  // auto-advance
  useEffect(() => {
    if (paused || total <= 1 || reducedMotion()) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) setCurrent((c) => (c + 1) % total);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [paused, total, committeeKey]);

  // ↑ / ↓ keys
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest && e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowUp') { e.preventDefault(); go(current - 1); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); go(current + 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, go]);

  useEffect(() => () => clearTimeout(fadeTimer.current), []);

  const member = members[current] || members[0];
  const pauseProps = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
  };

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

      <main className="tp-page tc-page">
        <header className="tm-hero" ref={heroRef}>
          <h1 className="tm-title">Our Team</h1>
          <p className="tc-subtitle">Meet the minds behind the magic</p>
          <span className="tm-divider" aria-hidden="true"><i /></span>
        </header>

        <nav className="tc-tabs" aria-label="Committees">
          {COMMITTEES.map(([key, c]) => (
            <button
              key={key}
              type="button"
              className={`tc-tab${key === committeeKey ? ' is-active' : ''}`}
              aria-pressed={key === committeeKey}
              onClick={() => pickCommittee(key)}
            >
              {c.name}
            </button>
          ))}
        </nav>

        <section className="tc-stage" aria-label={`${committee.name}: ${total} ${total === 1 ? 'member' : 'members'}`} {...pauseProps}>
          {/* the carousel */}
          <div className={`tc-carousel${total === 1 ? ' tc-carousel--single' : ''}`}>
            {total > 1 && (
              <button type="button" className="tc-arrow tc-arrow--up tc-mobile-only" onClick={() => go(current - 1)} aria-label="Previous member">
                <Arrow dir="up" />
              </button>
            )}
            <div className="tc-track">
              {members.map((m, i) => {
                const pos = positionOf(i, current, total);
                return (
                  <button
                    type="button"
                    key={`${committeeKey}-${m.name}`}
                    className={`tc-card tc-card--${pos}`}
                    onClick={() => go(i)}
                    tabIndex={pos === 'hidden' ? -1 : 0}
                    aria-label={`${m.name}, ${m.role}`}
                    aria-current={pos === 'center' ? 'true' : undefined}
                  >
                    <MemberPhoto member={m} />
                  </button>
                );
              })}
            </div>
            {total > 1 && (
              <button type="button" className="tc-arrow tc-arrow--down tc-mobile-only" onClick={() => go(current + 1)} aria-label="Next member">
                <Arrow dir="down" />
              </button>
            )}
          </div>

          {/* committee, controls and the current member */}
          <div className="tc-info">
            <div className="tc-committee">
              <h2>{committee.name}</h2>
              <span className="tm-divider tm-divider--sm" aria-hidden="true"><i /></span>
            </div>

            {total > 1 && (
              <div className="tc-arrows tc-desktop-only">
                <button type="button" className="tc-arrow" onClick={() => go(current - 1)} aria-label="Previous member"><Arrow dir="up" /></button>
                <button type="button" className="tc-arrow" onClick={() => go(current + 1)} aria-label="Next member"><Arrow dir="down" /></button>
              </div>
            )}

            <div className={`tc-member${nameVisible ? '' : ' is-fading'}`}>
              <h3 className="tc-name">{member.name}</h3>
              <p className="tc-role">{member.role}</p>
            </div>

            {total > 1 && (
              <div className="tc-dots">
                {members.map((m, i) => (
                  <button
                    type="button"
                    key={m.name}
                    className={`tc-dot${i === current ? ' is-active' : ''}`}
                    onClick={() => go(i)}
                    aria-label={`Show ${m.name}`}
                    aria-current={i === current ? 'true' : undefined}
                  />
                ))}
              </div>
            )}

            {total > 1 && <p className="tc-hint">Auto-slides every 2 s · hover to pause · ↑ ↓ to browse</p>}
          </div>
        </section>
      </main>
    </>
  );
}
