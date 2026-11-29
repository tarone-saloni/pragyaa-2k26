import { useRef, useState } from 'react';
import {
  INTRO, MAIN_IMAGE, MISSION, STATS, VALUES, VISION, VISION_IMAGE, VISION_IMAGE_FALLBACK,
} from './aboutData';
import { useDecryptOnView } from '../events/useDecrypt';

// About page (about.html), opened by the homepage's About button.
// Same shell as the other pages (src/team/team.css).
const ICONS = {
  heart: <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  award: <><circle cx="12" cy="8" r="6" /><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1" /></>,
  target: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>,
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;

function MainImage() {
  const [failed, setFailed] = useState(!MAIN_IMAGE);
  if (failed) {
    return (
      <div className="ab-logo" aria-label="PRAGYAA 2027">
        <small>SGGS IE&amp;T Nanded</small>
        <strong>PRAGYAA<span>&rsquo;27</span></strong>
      </div>
    );
  }
  return <img className="ab-main-img" src={MAIN_IMAGE} alt="PRAGYAA 2027" onError={() => setFailed(true)} />;
}

function VisionImage() {
  const [src, setSrc] = useState(VISION_IMAGE);
  return (
    <div className="ab-vision-media">
      <img
        src={src}
        alt="Students working together"
        loading="lazy"
        onError={() => { if (src !== VISION_IMAGE_FALLBACK) setSrc(VISION_IMAGE_FALLBACK); }}
      />
    </div>
  );
}

export default function About() {
  const heroRef = useRef(null);
  useDecryptOnView(heroRef, [
    ['.tm-title', { variant: 'title', duration: 1000 }],
    ['.ab-intro', { variant: 'body', delay: 250, duration: 900 }],
  ]);
  const missionRef = useRef(null);
  useDecryptOnView(missionRef, [
    ['h2', { variant: 'title', duration: 700 }],
    ['.ab-mission-text', { variant: 'body', delay: 200, duration: 1100 }],
  ]);
  const statsRef = useRef(null);
  useDecryptOnView(statsRef, [['.ab-stat > p', { delay: 150, step: 110, duration: 500 }]]);
  const visionRef = useRef(null);
  useDecryptOnView(visionRef, [['h2', { variant: 'title', duration: 700 }]]);
  const valuesRef = useRef(null);
  useDecryptOnView(valuesRef, [
    ['.ab-section-head h2', { variant: 'title', duration: 700 }],
    ['.ab-value h3', { delay: 200, step: 120, duration: 520 }],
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

      <main className="tp-page ab-page">
        <div className="ab-main"><MainImage /></div>

        <header className="tm-hero" ref={heroRef}>
          <h1 className="tm-title">About Us</h1>
          <p className="ab-intro">{INTRO}</p>
          <span className="tm-divider" aria-hidden="true"><i /></span>
        </header>

        <section className="ab-section ab-mission" ref={missionRef} aria-labelledby="ab-mission-title">
          <div className="ab-section-head">
            <h2 id="ab-mission-title">Our Mission</h2>
          </div>
          <p className="ab-mission-text">{MISSION}</p>
        </section>

        <section className="ab-section" ref={statsRef} aria-label="PRAGYAA in numbers">
          <div className="ab-stats">
            {STATS.map((s) => (
              <div className="ab-stat ab-card" key={s.id}>
                <span className="ab-icon"><Icon name={s.icon} /></span>
                <b>{s.number}</b>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="ab-section" ref={visionRef} aria-labelledby="ab-vision-title">
          <div className="ab-vision ab-card">
            <h2 id="ab-vision-title">Our Vision</h2>
            <div className="ab-vision-body">
              <div className="ab-vision-text">
                {VISION.map((p) => <p key={p}>{p}</p>)}
              </div>
              <VisionImage />
            </div>
          </div>
        </section>

        <section className="ab-section" ref={valuesRef} aria-labelledby="ab-values-title">
          <div className="ab-section-head">
            <h2 id="ab-values-title">Our Values</h2>
          </div>
          <div className="ab-values">
            {VALUES.map((v) => (
              <article className="ab-value ab-card" key={v.title}>
                <span className="ab-icon ab-icon--round"><Icon name={v.icon} /></span>
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
