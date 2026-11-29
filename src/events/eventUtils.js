// Helpers shared by the Events page (src/events) and the homepage (doomsday-app.js,
// dossier.js) so both read EventData.jsx the same way.
import eventData from './EventData.jsx';
import { registrationUrl } from '../registration/eventMap';

/** The categories, in display order, with a stable key used for anchors (#departmental). */
export const EVENT_CATEGORIES = Object.entries(eventData).map(([key, cat]) => ({
  key,
  anchor: key.toLowerCase(),
  name: cat.name,
  events: cat.events,
}));

/** Trim and collapse the stray spaces the data contains ("Vision Edge ", "Maths  Club"). */
export const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

export const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

/** "Individual" for 1, "Team of N" otherwise; '' when the data has no team size. */
export function teamLabel(members) {
  if (!members) return '';
  return Number(members) === 1 ? 'Individual' : `Team of ${members}`;
}

// Events that already had a one-to-one registration slug on the site keep it, so
// anything set up in the registration backend under that slug keeps working.
const SLUG_OVERRIDES = {
  'HACKIT': 'hackit',
  'Vision Edge': 'vision-edge',
  'Inno Verse': 'innovers',
  'PRAGYAA Movie Night': 'pragya-movie-night',
  'E-Venture- IPL Auction': 'ipl-auction',
  'E-Venture- Startup Expo': 'startup-expo',
  'E-Venture': 'lightning-pitch',
  'ITSA': 'itza',
};

/** Registration slug for an event: an override above, or one made from its unique id. */
export function eventSlug(ev) {
  const id = clean(ev.id);
  if (SLUG_OVERRIDES[id]) return SLUG_OVERRIDES[id];
  return id.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

/** "/home" (or empty) in the data means "not set": use the site's registration page. */
export const isPlaceholderLink = (link) => !clean(link) || /^\/?(home)?\/?$/i.test(clean(link)) || clean(link) === '#';

export function eventRegisterUrl(ev) {
  return isPlaceholderLink(ev.registerLink) ? registrationUrl(eventSlug(ev)) : clean(ev.registerLink);
}

/** All events across categories. */
export const ALL_EVENTS = EVENT_CATEGORIES.flatMap((c) => c.events);

/** Events of a category in data order, or a chosen subset by id (in the given order). */
export function pickEvents(categoryKey, ids) {
  const list = (eventData[categoryKey] && eventData[categoryKey].events) || [];
  if (!ids) return list;
  return ids.map((id) => list.find((ev) => clean(ev.id) === clean(id))).filter(Boolean);
}

/**
 * An event in the format the homepage popup (dossier.js) uses for a tab:
 * { name, tag, timeOrSpecs, details, actionText } plus tab labels, info cards
 * and the registration slug/URL.
 */
export function eventToSiteSub(ev, categoryLabel = 'EVENT') {
  const title = clean(ev.title);
  const tagline = clean(ev.tagline);
  const venue = clean(ev.venue);
  const team = teamLabel(ev.members);
  const placeholder = isPlaceholderLink(ev.registerLink);

  const facts = [
    ev.prizePool ? `Prize pool: ${formatINR(ev.prizePool)}` : '',
    ev.entryFee ? `Entry fee: ${formatINR(ev.entryFee)}` : '',
    team ? `Team size: ${team}` : '',
  ].filter(Boolean);
  const contacts = [
    ...(ev.coordinators || []).map((c) => `${clean(c.name)}: ${clean(c.phone)}`),
    ev.faculty ? `Faculty coordinator: ${clean(ev.faculty)}` : '',
  ].filter(Boolean);

  const blocks = [
    {
      featured: true,
      badge: `// ${(venue || 'Venue to be announced').toUpperCase()}`,
      tagChip: team ? team.toUpperCase() : '',
      meta: '',
      title: tagline || title,
      desc: clean(ev.description),
      access: categoryLabel,
      status: 'CONFIRMED',
    },
  ];
  if (facts.length) {
    blocks.push({ badge: '// PRIZE & ENTRY', meta: '', title: 'Prize & Entry', desc: facts.join(' · '), access: '', status: 'DETAILS' });
  }
  if (contacts.length) {
    blocks.push({ badge: '// CONTACT', meta: '', title: 'Coordinators', desc: contacts.join(' · '), access: '', status: 'CONTACT' });
  }

  return {
    name: title,
    tag: categoryLabel,
    tabTitle: title,
    tabSub: tagline,
    timeOrSpecs: [venue, ev.prizePool ? `PRIZE ${formatINR(ev.prizePool)}` : ''].filter(Boolean).join(' — ').toUpperCase() || 'DETAILS TO BE ANNOUNCED',
    secSpec: tagline.toUpperCase(),
    details: clean(ev.description),
    actionText: 'REGISTER NOW',
    regSlug: placeholder ? eventSlug(ev) : '',
    regUrl: placeholder ? '' : clean(ev.registerLink),
    blocks,
  };
}

/** The E-Venture track (eventure.html): its three events from the "creative" group. */
export const EVENTURE_CATEGORIES = [{
  key: 'eventure',
  anchor: 'eventure-events',
  name: 'E-Venture Events',
  events: pickEvents('creative', ['E-Venture- Startup Expo', 'E-Venture', 'E-Venture- IPL Auction']),
}];
