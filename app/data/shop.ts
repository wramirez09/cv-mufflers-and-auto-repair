/**
 * Every fact about the shop lives here. Change it once and both languages update.
 * `confirmed: false` means the owner has not approved it yet.
 * `npm run check:launch` fails until everything is confirmed.
 */
export const shop = {
  // Must match the Google Business Profile exactly.
  name: 'CV Auto Repair',
  legalName: 'CV Auto Repair Inc.',
  // The name on the shop's sign. Search engines read it as another name for the same business.
  alternateName: 'CV Mufflers',
  phoneDisplay: '(872) 267-7100',
  phoneHref: 'tel:+18722677100',
  street: '5300 S Western Ave',
  city: 'Chicago',
  region: 'IL',
  zip: '60609',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=5300+S+Western+Ave+Chicago+IL+60609',
  googleListing:
    'https://www.google.com/maps/search/?api=1&query=CV+Auto+Repair+5300+S+Western+Ave+Chicago',
  instagram: 'https://www.instagram.com/cv_autorepair/',
} as const;

/** 24-hour times. Days use JavaScript numbering: 0 is Sunday. */
export const hours = [
  { id: 'weekdays', days: [1, 2, 3, 4, 5], opens: '08:00', closes: '18:00' },
  { id: 'saturday', days: [6], opens: '08:00', closes: '15:00' },
  { id: 'sunday', days: [0], opens: null, closes: null },
] as const;

/** Counted on the Google listing in December 2026. Recount at launch. */
export const reviews = { average: '5.0', total: 325, fiveStar: 321, confirmed: false };

/** Read from an undated photo of the fence banners. */
export const prices = {
  muffler: { dollars: '179', cents: '', confirmed: false },
  flexPipe: { dollars: '99', cents: '.99', confirmed: false },
  brakes: { dollars: '249', cents: '.99', confirmed: false },
  brakesLarge: { dollars: '269', cents: '.99', confirmed: false },
  convertersFederal: { from: '80', to: '220', confirmed: false },
  convertersDirectFit: { from: '450', to: '650', confirmed: false },
};

/** Promises printed on the same banners. The wording is in copy.ts. The owner must stand behind each one. */
export const claims = {
  emissionTest100PercentGuaranteed: { confirmed: false },
};

/**
 * Real Google reviews, quoted word for word. Each quote is one line from a longer review.
 * Add some written in Spanish when the owner picks them. An empty list hides the carousel.
 */
interface Review { quote: string; lang: 'en' | 'es'; author: string; job: { en: string; es: string }; confirmed: boolean }
export const featuredReviews: Review[] = [
  {
    quote: '“They got us right in and repaired us in 45 minutes, in the rain!”',
    lang: 'en',
    author: 'Mark Honold',
    job: { en: 'stolen catalytic converter', es: 'catalizador robado' },
    confirmed: false,
  },
  {
    quote: '“I was in and out within 1 hour”',
    lang: 'en',
    author: 'Alixi Johnson',
    job: { en: 'flex joint replacement', es: 'cambio de tubo flexible' },
    confirmed: false,
  },
  {
    quote: '“They installed the whole exhaust system on my vehicle from front to back”',
    lang: 'en',
    author: 'Hector Avila',
    job: { en: 'full exhaust system', es: 'sistema de escape completo' },
    confirmed: false,
  },
  {
    quote: '“They walked me through everything that was wrong with my car”',
    lang: 'en',
    author: 'Aaron Ortiz',
    job: { en: 'truck repair', es: 'reparación de camioneta' },
    confirmed: false,
  },
];
