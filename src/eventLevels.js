// Event levels shown when the "Events" button is clicked.
// `category` is the group in src/events/EventData.jsx whose events appear as tabs in
// that level's popup. `sections` (titles from ITEMS in doomsday-app.js) is the sphere
// card the popup opens from, and the fallback if a category is missing.
// No imports here on purpose: both doomsday-app.js and dossier.js read this file.

export const EVENT_LEVELS = {
  department: {
    label: 'Department Level',
    hint: 'Competitions organised by each department',
    desc: 'Every department of SGGS IE&T runs its own competitions, technical challenges and showcases. Pick an event to see its details and register.',
    category: 'Departmental',
    sections: ['Departmental Events'],
  },
  institute: {
    label: 'Institute Level',
    hint: 'Flagship, creative and E-Venture events for everyone',
    desc: 'Institute-wide events open to everyone: coding, E-Venture, poster presentation, project exhibition, treasure hunt, chess and the PRAGYAA Movie Night.',
    category: 'creative',
    sections: ['Flagship Events', 'Creative Events'],
  },
};

// Extra link at the bottom of the Events dropdown: the full Events page.
export const ALL_EVENTS_LINK = { label: 'All Events', hint: 'Every event with venue, prize and contacts', href: '/events.html' };

export const EVENT_LEVEL_ORDER = ['department', 'institute'];
