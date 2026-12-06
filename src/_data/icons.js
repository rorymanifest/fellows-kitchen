// Icon artwork used across the site (not editable content).
const svg = (inner) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;

const gift = svg('<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8S10.5 4 8 4a2 2 0 0 0 0 4h4Zm0 0s1.5-4 4-4a2 2 0 0 1 0 4h-4Z"/>');
const toque = svg('<path d="M7 17.5h10V21H7zM7 17.5V14a4 4 0 0 1-1.5-7.5A4.2 4.2 0 0 1 12 4a4.2 4.2 0 0 1 6.5 2.5A4 4 0 0 1 17 14v3.5"/>');
const calendar = svg('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>');
const mail = svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>');

export default {
  arrow: svg('<path d="M7 17 17 7M8 7h9v9"/>'),
  arrowRight: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  spark: svg('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>'),
  tick: svg('<path d="m5 12.5 4.5 4.5L19 7"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  tag: svg('<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0Z"/><path d="M8 8h.01"/>'),
  mail,
  phone: svg('<path d="M5 4h3.5l2 5-2.5 1.5a11 11 0 0 0 5.5 5.5L15 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>'),
  pin: svg('<path d="M12 21s-7-6.2-7-11.2a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.5"/>'),

  // "What you'll bake" cards, in order (repeats if more cards are added)
  categories: [
    svg('<path d="M5 19V12.8A4 4 0 0 1 7 5h10a4 4 0 0 1 2 7.8V19a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z"/><path d="m9.5 12 2-2.5M13 13l2-2.5"/>'),
    svg('<path d="M3 15.5C4 9 8 5.5 12 5.5s8 3.5 9 10"/><path d="M3 15.5 7 17l2-5M21 15.5 17 17l-2-5M9 12c1-2.5 4.5-2.5 6 0M12 5.5V10"/>'),
    svg('<rect x="4" y="11" width="16" height="9" rx="1.5"/><path d="M4 15c2 1.3 4 1.3 6 0s4-1.3 6 0 3 1.3 4 0M8 11V8M12 11V8M16 11V8M8 5v.5M12 5v.5M16 5v.5"/>'),
    toque,
    svg('<path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 9V7.5M10.5 7.5h3"/>'),
    gift,
  ],

  // "Why choose us" features, in order
  why: [
    svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>'),
    toque,
    svg('<path d="M12 21V9"/><path d="M12 9C9.5 9 8.5 6.5 8.5 4.5 11 4.5 12 6.5 12 9Zm0 0c2.5 0 3.5-2.5 3.5-4.5C13 4.5 12 6.5 12 9ZM12 15c-2.5 0-3.5-2.5-3.5-4.5 2.5 0 3.5 2 3.5 4.5Zm0 0c2.5 0 3.5-2.5 3.5-4.5-2.5 0-3.5 2-3.5 4.5Z"/>'),
  ],

  // "Booking a class is simple" steps, in order
  steps: [
    svg('<rect x="3.5" y="4" width="13" height="11" rx="1.5"/><path d="M7 19h3M14.5 16.5a2.5 2.5 0 1 0 0-.01M16.3 18.3 19 21"/>'),
    calendar,
    toque,
    svg('<path d="M5 8h14l-1.2 12.5H6.2Z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>'),
  ],

  // Gift voucher steps, in order
  voucherSteps: [gift, mail, calendar, toque],
};
