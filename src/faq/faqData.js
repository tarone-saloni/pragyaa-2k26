// Questions shown on the FAQ page (faq.html). Each item: question, answer, and an
// optional link { href, label } shown under the answer.
export const FAQS = [
  {
    question: 'What are the accommodation arrangements?',
    answer: 'For boys, accommodation is available at the Gurdwara for free. For girls, accommodation is available at the SGGS girls hostel.',
  },
  {
    question: 'What is the exact location of the event?',
    answer: 'The event will be held at SGGSIE&T Vishnupuri, Nanded, Maharashtra. The campus is easily accessible from the Nanded railway station and bus stand.',
  },
  {
    question: 'Is the registration fee refundable?',
    answer: 'No, the registration fee is non-refundable. However, it can be transferred to another participant from the same institution with prior approval.',
  },
  {
    question: 'Is there any on-the-spot registration available?',
    answer: 'Yes, on-the-spot registration is available for select events, subject to availability. However, pre-registration is highly recommended to make sure you get a place.',
  },
  {
    question: 'What are the food arrangements?',
    answer: 'Food will be available on campus throughout the event. Food stalls and canteens will serve breakfast, lunch, dinner and snacks at reasonable prices.',
  },
  {
    question: 'How can I register for events?',
    answer: 'Register through this website: open the Events page, choose your event and press Register now to fill in the registration form. You will receive a confirmation email with further details.',
    link: { href: '/events.html', label: 'Go to the Events page' },
  },
  {
    question: 'What are the event dates?',
    answer: 'The dates for PRAGYAA 2027 will be announced soon. Events will be spread across three days; the Schedule page will have the detailed timings once they are final.',
    link: { href: '/schedule.html', label: 'Go to the Schedule page' },
  },
  {
    question: 'Are there any prizes for winners?',
    answer: 'Yes! There are prizes and certificates for winners and runners-up in all events. Prize details vary by event and are listed with each event on the Events page.',
    link: { href: '/events.html', label: 'See prizes on the Events page' },
  },
  {
    question: 'Can students from other colleges participate?',
    answer: 'Absolutely! PRAGYAA is a national-level technical fest open to students from all colleges and universities across India.',
  },
  {
    question: 'What documents do I need to bring?',
    answer: 'Bring a valid college ID card and a government-issued photo ID (Aadhaar card, PAN card or passport). If you registered online, carry a printed or digital copy of your registration confirmation.',
  },
];

// "Still have questions?" contact buttons. Leave phone empty to hide the Call button.
export const CONTACT = {
  email: 'pragyaa@sggs.ac.in',
  phone: '', // e.g. '+919876543210'
};
