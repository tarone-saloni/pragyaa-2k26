import { ALL_EVENTS } from '../events/eventUtils';

// About page (about.html) content. Numbers match what the rest of the site says;
// the event count comes from src/events/EventData.jsx.

// Put the main festival poster here; until it exists the page shows a text logo.
export const MAIN_IMAGE = '/Pragyaa_main_image.png';

export const INTRO =
  'Discover the story, mission and people behind PRAGYAA, the national technical festival of SGGS IE&T, Nanded.';

export const MISSION =
  'PRAGYAA brings students together to learn, build and compete. Through competitions, workshops and talks, we give every participant a place to try new ideas, meet people who share their interests, and leave with something they are proud of.';

export const STATS = [
  { id: 1, number: '40+', label: 'Years of Legacy', icon: 'target' },
  { id: 2, number: '40+', label: 'Colleges Taking Part', icon: 'users' },
  { id: 3, number: `${ALL_EVENTS.length}+`, label: 'Events This Year', icon: 'award' },
  { id: 4, number: '3', label: 'Days of Festival', icon: 'heart' },
];

export const VISION = [
  'We want every event at PRAGYAA to spark connection, learning and growth, turning a college festival into an experience students remember for years.',
  'By mixing new technology, creative ideas and careful planning, we aim to keep raising the standard of what a student-run technical festival can be.',
];
// Photo beside the vision text. Falls back to a local image if it cannot load.
export const VISION_IMAGE = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop';
export const VISION_IMAGE_FALLBACK = '/sphere/aboutUs.png';

export const VALUES = [
  {
    icon: 'heart',
    title: 'Passion',
    description: 'We put our heart into everything we do, so every event is planned with care and enthusiasm.',
  },
  {
    icon: 'users',
    title: 'Community',
    description: 'We build strong connections and a welcoming space where everyone feels they belong.',
  },
  {
    icon: 'award',
    title: 'Excellence',
    description: 'We keep raising the bar in how we plan, run and deliver every event.',
  },
];
