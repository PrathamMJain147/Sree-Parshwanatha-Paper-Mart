import { useState } from 'react';
import { SHOP } from '../../config/shop.js';
import { PRODUCTS } from '../../data/catalog.js';
import { buildEnquiryMessage, telLink, whatsappLink } from '../../utils/whatsapp.js';
import './Enquiry.css';

const PRODUCT_OPTIONS = PRODUCTS.map((p) => (p.id === 'other' ? 'Other' : p.name));

/** Bulk-order form — opens WhatsApp with the enquiry pre-filled (no backend needed). */
export default function Enquiry({ product, onProductChange }) {
  const [form, setForm] = useState({ name: '', business: '', details: '' });
  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const selected = PRODUCT_OPTIONS.includes(product) ? product : 'Other';

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = buildEnquiryMessage({ ...form, product: selected });
    window.open(whatsappLink(message), '_blank', 'noopener');
  };

  return (
    <section className="block block--flush-top" id="enquiry">
      <div className="wrap">
        <div className="enquiry reveal">
          <div>
            <span className="eyebrow">Bulk orders</span>
            <h2>Get a quote on WhatsApp.</h2>
            <p>
              Tell us what you need — your enquiry opens in WhatsApp with all the details filled in, and we reply with
              prices and availability.
            </p>
            <ul>
              <li>Quick reply during shop hours</li>
              <li>Bulk pricing for regular buyers</li>
              <li>
                Or call: <a href={telLink()}>{SHOP.phone.display}</a>
              </li>
            </ul>
          </div>

          <form className="enquiry__form" onSubmit={handleSubmit}>
            <Field label="Your name" id="name">
              <input id="name" required autoComplete="name" placeholder="e.g. Ramesh" value={form.name} onChange={update('name')} />
            </Field>
            <Field label="Business / shop (optional)" id="business">
              <input id="business" autoComplete="organization" placeholder="e.g. Sri Ganesh Sweets" value={form.business} onChange={update('business')} />
            </Field>
            <Field label="Product" id="product">
              <select id="product" value={selected} onChange={(e) => onProductChange(e.target.value)}>
                {PRODUCT_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </Field>
            <Field label="Quantity / details" id="details">
              <textarea id="details" rows="3" placeholder="Size, quantity, when you need it…" value={form.details} onChange={update('details')} />
            </Field>
            <button className="btn btn--whatsapp" type="submit">
              Send enquiry on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, children }) {
  return (
    <div className="enquiry__field">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}
