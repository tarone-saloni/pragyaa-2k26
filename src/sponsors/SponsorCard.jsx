import { useState } from 'react';

// Initials for the placeholder shown until a sponsor's logo file exists.
const initials = (name) =>
  name
    .replace(/&/g, ' ')
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w) && !/^(pvt|ltd|and|of)\.?$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

export default function SponsorCard({ sponsor, featured = false }) {
  const [logoFailed, setLogoFailed] = useState(!sponsor.logo);

  return (
    <article className={`sp-card${featured ? ' sp-card--title' : ''}`}>
      <div className="sp-logo">
        {logoFailed ? (
          <span className="sp-monogram" aria-hidden="true">{initials(sponsor.name)}</span>
        ) : (
          <img src={sponsor.logo} alt={sponsor.name} loading="lazy" onError={() => setLogoFailed(true)} />
        )}
      </div>
      <h4 className="sp-name">{sponsor.name}</h4>
    </article>
  );
}
