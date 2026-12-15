/**
 * Single source of truth for all shop details.
 * Edit here — the website, Google structured data and WhatsApp links all read from this file.
 */
export const SHOP = {
  name: 'Sree Parshwanatha Paper Mart',
  // Spelling used on the current Google listing — keeps Google matching the two.
  alternateName: 'Sri Parswanatha Paper Mart',
  description:
    'Wholesale & retail supplier of packing materials, paper boxes, EPE foam, envelopes, paper plates, billing rolls, table rolls and paper cups in Hassan, Karnataka.',

  // Your live site address (GitHub Pages or custom domain). Used for SEO tags.
  siteUrl: 'https://prathammjain147.github.io/Sree-Parshwanatha-Paper-Mart/',

  phone: {
    display: '+91 98443 94296',
    tel: '+919844394296',
    whatsapp: '919844394296',
  },

  area: 'Dodda Garadi Road, Hassan',
  address: {
    building: 'Sanmathi Building',
    street: 'Dodda Garadi Street',
    city: 'Hassan',
    state: 'Karnataka',
    pincode: '573201',
    country: 'IN',
  },
  mapsQuery: 'Sri Parswanatha Paper Mart, Hassan, Karnataka 573201',

  // Days: 0 = Sunday … 6 = Saturday. Times in 24h "HH:MM".
  hours: [
    {
      days: [1, 2, 3, 4, 5, 6],
      label: 'Mon – Sat',
      open: '10:00',
      close: '21:00',
      lunch: { from: '15:30', to: '17:00' },
    },
    { days: [0], label: 'Sun', open: '10:00', close: '15:00' },
  ],

  payments: ['Cash', 'UPI', 'NEFT / RTGS'],
};

export const addressLines = (a = SHOP.address) => [
  `${a.building}, ${a.street},`,
  `${a.city}, ${a.state} ${a.pincode}`,
];
