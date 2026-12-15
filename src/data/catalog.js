/**
 * Website content: products, highlights and customer types.
 * `icon` keys map to components/Icon/Icon.jsx.
 * `size`: 'big' (2×2 tile) or omit for a normal tile.
 */
export const PRODUCTS = [
  {
    id: 'packing',
    name: 'Packing Materials',
    description:
      'Everything for safe packing and shipping — for retail counters, godowns, courier dispatch and online orders.',
    icon: 'carton',
    size: 'big',
    tag: 'Bestseller',
  },
  { id: 'boxes', name: 'Paper Boxes', description: 'Boxes in many sizes for products, gifts, sweets and shipments.', icon: 'box' },
  { id: 'foam', name: 'EPE & PU Foam', description: 'Cushioning for electronics, glassware and fragile items.', icon: 'foam' },
  { id: 'envelopes', name: 'Envelopes', description: 'Office, courier and document envelopes.', icon: 'envelope' },
  { id: 'plates', name: 'Paper Plates', description: 'For functions, hotels, caterers and events.', icon: 'plate' },
  { id: 'billing-rolls', name: 'Billing Rolls', description: 'Thermal billing rolls for POS machines and billing counters.', icon: 'billingRoll' },
  { id: 'table-rolls', name: 'Table Rolls', description: 'Table cover rolls for weddings, functions, hotels and caterers.', icon: 'tableRoll' },
  { id: 'cups', name: 'Paper Cups', description: 'For tea and coffee shops, juice stalls, offices and events.', icon: 'cup' },
  { id: 'other', name: 'Something else?', description: "Ask us — we'll help you source it.", icon: 'plus', cta: 'Ask us' },
];

export const MARQUEE_ITEMS = ['Paper Boxes', 'EPE Foam', 'Envelopes', 'Paper Plates', 'Billing Rolls', 'Table Rolls', 'Paper Cups', 'Packing Materials'];

export const HIGHLIGHTS = [
  { title: 'Wholesale & retail', text: 'Bulk rates for businesses, small quantities for walk-ins.' },
  { title: 'All in one place', text: 'Boxes, foam, envelopes, plates, rolls and cups — no running around.' },
  { title: 'Central location', text: 'On Dodda Garadi Road, Hassan — easy to reach from anywhere in town.' },
  { title: 'Easy payments', text: 'Cash, UPI and bank transfers (NEFT / RTGS).' },
];

export const AUDIENCES = [
  'Retail shops',
  'Online sellers',
  'Sweet & bakery shops',
  'Hotels & caterers',
  'Tea & juice stalls',
  'Supermarkets & billing counters',
];
