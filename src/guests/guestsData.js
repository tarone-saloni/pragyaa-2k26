// Guests shown on guests.html. Put photos in public/Guests/ under the file names below;
// until a file exists, its card shows a placeholder.

// Shown when this year's guests are not confirmed yet (set to '' to hide the line).
export const UPCOMING_NOTE = 'The guests for PRAGYAA 2027 will be announced soon.';

// The featured (most recent) chief guest.
export const FEATURED_GUEST = {
  name: 'Dr. Tikle Sir',
  title: 'Chief Guest',
  year: '2026',
  designation: 'Distinguished Academic Leader & Visionary',
  image: '/Guests/Tiklesh_sir.jpeg',
  description:
    'An esteemed academician and visionary leader who has made remarkable contributions to technical education and research, inspiring countless students and faculty members.',
};

export const PREVIOUS_GUESTS = [
  {
    id: 1,
    name: 'Dr. Mukesh Sir',
    year: '2025',
    designation: 'Renowned Research Scholar & Industry Expert',
    image: '/Guests/Mukesh_sir.jpg',
  },
  {
    id: 2,
    name: 'Dr. Dinesh Sir',
    year: '2025',
    designation: 'Eminent Professor & Educational Innovator',
    image: '/Guests/Dinesh_Sir.jpg',
  },
  {
    id: 3,
    name: 'Dr. H.C. Verma Sir',
    year: '2023',
    designation: 'Legendary Physics Educator & Author',
    image: '/Guests/hc-verma-bw.jpg',
  },
];
