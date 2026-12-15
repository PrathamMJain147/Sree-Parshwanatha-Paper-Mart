import { SHOP } from '../config/shop.js';

export const DEFAULT_WHATSAPP_TEXT = 'Hi, I would like to enquire about packing materials.';

export const whatsappLink = (text = DEFAULT_WHATSAPP_TEXT) =>
  `https://wa.me/${SHOP.phone.whatsapp}?text=${encodeURIComponent(text)}`;

export const telLink = () => `tel:${SHOP.phone.tel}`;

export const directionsLink = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SHOP.mapsQuery)}`;

export const mapEmbedLink = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(SHOP.mapsQuery)}&output=embed`;

/** Builds the enquiry message sent from the bulk-order form. */
export function buildEnquiryMessage({ name, business, product, details }) {
  const lines = [`Hi, I'm ${name}${business ? ` from ${business}` : ''}.`, `Enquiry for: ${product}`];
  if (details) lines.push(`Details: ${details}`);
  return lines.join('\n');
}
