// Icons for the event cards (EventCard.jsx), one per event, matched to what the
// event is about. Stroke icons on a 24×24 grid, coloured by .ev-card-icon svg.
import { clean } from './eventUtils';

const P = {
  flask: <><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><path d="M7 15h10" /></>,
  quiz: <><circle cx="12" cy="12" r="9.5" /><path d="M9.3 9.2a2.8 2.8 0 0 1 5.4 1c0 1.9-2.7 2.4-2.7 4.1" /><path d="M12 17.6h.01" /></>,
  gears: <><circle cx="9" cy="9" r="2.4" /><path d="M9 3.5v2M9 12.5v2M3.5 9h2M12.5 9h2M5.1 5.1l1.4 1.4M11.5 11.5l1.4 1.4M5.1 12.9l1.4-1.4M11.5 6.5l1.4-1.4" /><circle cx="17" cy="17" r="1.8" /><path d="M17 13.2v1.4M17 19.4v1.4M13.2 17h1.4M19.4 17h1.4" /></>,
  cube: <><path d="M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9L12 2.8Z" /><path d="M3.5 7.5 12 12.2l8.5-4.7M12 12.2v9" /></>,
  puzzle: <path d="M10 3.5a2 2 0 0 1 4 0V5h4a1 1 0 0 1 1 1v4h-1.5a2 2 0 0 0 0 4H19v4a1 1 0 0 1-1 1h-4v-1.5a2 2 0 0 0-4 0V19H6a1 1 0 0 1-1-1v-4h1.5a2 2 0 0 0 0-4H5V6a1 1 0 0 1 1-1h4V3.5Z" />,
  shirt: <path d="M8.5 3 4 5.5 2.5 10l3 1.2V21h13v-9.8l3-1.2L20 5.5 15.5 3a3.5 3.5 0 0 1-7 0Z" />,
  pencil: <><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5Z" /><path d="M14.5 5.5l3 3" /><path d="M13 21h8" /></>,
  bridge: <><path d="M2 17h20M2 10h20" /><path d="M4 10v7M20 10v7" /><path d="M4 10c3 4 13 4 16 0" /><path d="M8 12.6V17M12 13.3V17M16 12.6V17" /></>,
  blind: <><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" /><path d="M4 4l16 16" /></>,
  boat: <><path d="M3 15h18l-2.5 4.5h-13L3 15Z" /><path d="M12 3v12" /><path d="M12 4.5 18 13h-6" /><path d="M2 21.5c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 3.3 1" /></>,
  city: <><path d="M3 21h18" /><path d="M5 21V9l5-3v15M10 21V4h6v17M16 21v-9h3v9" /><path d="M7 12h1M7 15h1M7 18h1M12.5 8h1M12.5 11h1M12.5 14h1M12.5 17h1" /></>,
  bolt: <path d="M13 2.5 4.5 13.5H12L11 21.5 19.5 10.5H12l1-8Z" />,
  chip: <><rect x="6" y="6" width="12" height="12" rx="1.5" /><rect x="9.5" y="9.5" width="5" height="5" /><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" /></>,
  code: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5" /><path d="m14 4-4 16" /></>,
  sigma: <><path d="M18 5V3.5H6l6.5 8.5L6 20.5h12V19" /></>,
  terminal: <><rect x="2.5" y="4" width="19" height="16" rx="2" /><path d="m6.5 9.5 3 2.5-3 2.5M12 15h5" /></>,
  gavel: <><path d="m13.5 4.5 6 6M11 7l6 6M15.8 3.2l5 5-2.3 2.3-5-5 2.3-2.3ZM9.7 9.3l5 5-2.3 2.3-5-5 2.3-2.3Z" /><path d="m10.5 13.5-7 7" /><path d="M14 21h7" /></>,
  rocket: <><path d="M12 15.5 8.5 12C10 7.5 13.5 3.5 20.5 3.5c0 7-4 10.5-8.5 12Z" /><path d="M8.5 12H5l2.5-4h4M12 15.5V19l4-2.5v-4" /><path d="M5.5 15.5c-1.5 1-2 3.5-2 5 1.5 0 4-.5 5-2" /></>,
  mic: <><rect x="9" y="2.5" width="6" height="11.5" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4M8.5 21.5h7" /></>,
  poster: <><rect x="4" y="2.5" width="16" height="19" rx="1.5" /><circle cx="9.5" cy="8" r="1.8" /><path d="m4 15 4.5-4 4 3.5 2.5-2 5 4" /><path d="M8 18.5h8" /></>,
  bulb: <><path d="M9 18h6M10 21.5h4" /><path d="M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.5.4.8 1 .8 1.7v.5h6V16c0-.7.3-1.3.8-1.7A6.5 6.5 0 0 0 12 2.5Z" /><path d="M12 7v3.5l-1.5 1.5" /></>,
  film: <><rect x="2.5" y="4" width="19" height="16" rx="2" /><path d="M7 4v16M17 4v16M2.5 8.5H7M2.5 12H7M2.5 15.5H7M17 8.5h4.5M17 12h4.5M17 15.5h4.5" /></>,
  map: <><path d="M9 4.5 3 6.5v13l6-2 6 2 6-2v-13l-6 2-6-2Z" /><path d="M9 4.5v13M15 6.5v13" /><path d="m16.5 10.5 2 2m0-2-2 2" /></>,
  chess: <><path d="M12 2.5v3M10.5 4h3" /><path d="M9 7.5h6l-1.2 7h-3.6L9 7.5Z" /><path d="M8.5 14.5h7l1 3.5h-9l1-3.5Z" /><path d="M6.5 21.5h11v-3.5h-11v3.5Z" /></>,
  trophy: <><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /></>,
};

// Event id (trimmed, as in EventData.jsx) → icon
const BY_ID = {
  'ChemTrek (IDP)': 'flask',
  'ChemTrek (Quiztillation)': 'quiz',
  'Mechaverse (Contraption Cascade)': 'gears',
  'Mechaverse (CAD-WAR)': 'cube',
  'Mechaverse (Marketing Mania)': 'puzzle',
  'TESA-Texplorer2': 'shirt',
  'TESA-Texplorer': 'pencil',
  'TESA-Texplorer1': 'quiz',
  'CESA-Cenfest': 'bridge',
  'CESA-Cenfest1': 'cube',
  'CESA-Cenfest3': 'blind',
  'CESA-Cenfest5': 'boat',
  'CESA-Cenfest6': 'city',
  'EESA - Electrospark1': 'bolt',
  'EESA - Electrospark2': 'chip',
  'ITSA': 'code',
  'Math-E-Magic': 'sigma',
  'HACKIT': 'terminal',
  'E-Venture- IPL Auction': 'gavel',
  'E-Venture- Startup Expo': 'rocket',
  'E-Venture': 'mic',
  'Vision Edge': 'poster',
  'Inno Verse': 'bulb',
  'PRAGYAA Movie Night': 'film',
  'FarOath6.0': 'map',
  'CheckMate': 'chess',
};

// For events added later: guess from the title/tagline
const KEYWORDS = [
  [/quiz/i, 'quiz'], [/chess/i, 'chess'], [/movie|film/i, 'film'], [/treasure|hunt/i, 'map'],
  [/hack|code|coding|dsa|program/i, 'code'], [/robot|bot/i, 'gears'], [/cad|design/i, 'cube'],
  [/bridge/i, 'bridge'], [/boat|float/i, 'boat'], [/circuit|electr/i, 'chip'], [/poster/i, 'poster'],
  [/pitch|speech|debate/i, 'mic'], [/startup|venture/i, 'rocket'], [/auction/i, 'gavel'],
  [/math/i, 'sigma'], [/chem/i, 'flask'], [/project|innov|idea/i, 'bulb'], [/town|city|plan/i, 'city'],
];

export function eventIcon(event) {
  let key = BY_ID[clean(event.id)];
  if (!key) {
    const text = `${clean(event.title)} ${clean(event.tagline)}`;
    key = (KEYWORDS.find(([re]) => re.test(text)) || [])[1] || 'trophy';
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">{P[key]}</svg>;
}
