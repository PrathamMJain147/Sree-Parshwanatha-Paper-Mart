import { SHOP } from './shop.js';
import { toOpeningHoursSpec } from '../utils/hours.js';

/** schema.org Store data — injected into index.html at build time (see vite.config.js). */
export function buildJsonLd(shop = SHOP) {
  const a = shop.address;
  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: shop.name,
    alternateName: shop.alternateName,
    description: shop.description,
    url: shop.siteUrl,
    telephone: shop.phone.tel,
    priceRange: '₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${a.building}, ${a.street}`,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.pincode,
      addressCountry: a.country,
    },
    openingHoursSpecification: toOpeningHoursSpec(shop.hours),
    paymentAccepted: shop.payments.join(', '),
  };
}

/** <head> tags generated from shop config. */
export function buildHeadTags(shop = SHOP) {
  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' });
  return [
    { tag: 'link', attrs: { rel: 'canonical', href: shop.siteUrl }, injectTo: 'head' },
    meta({ name: 'description', content: shop.description }),
    meta({ property: 'og:type', content: 'website' }),
    meta({ property: 'og:title', content: `${shop.name} – Packing Materials, Hassan` }),
    meta({ property: 'og:description', content: shop.description }),
    meta({ property: 'og:url', content: shop.siteUrl }),
    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(buildJsonLd(shop), null, 2),
      injectTo: 'head',
    },
  ];
}
