import Icon from '../../components/Icon/Icon.jsx';
import SectionHead from '../../components/SectionHead/SectionHead.jsx';
import { SHOP, addressLines } from '../../config/shop.js';
import { formatHours } from '../../utils/hours.js';
import { directionsLink, mapEmbedLink, telLink } from '../../utils/whatsapp.js';
import './Contact.css';

export default function Contact() {
  const [line1, line2] = addressLines();
  return (
    <section className="block block--flush-top" id="contact">
      <div className="wrap">
        <SectionHead eyebrow="Visit us" title="Find the shop." />
        <div className="contact">
          <div className="contact__card reveal">
            <InfoRow icon="pin" title="Address">
              <span>
                {line1}
                <br />
                {line2}
              </span>
            </InfoRow>
            <InfoRow icon="phone" title="Phone / WhatsApp">
              <a href={telLink()}>{SHOP.phone.display}</a>
            </InfoRow>
            <InfoRow icon="clock" title="Shop hours">
              <span className="contact__hours">
                {formatHours(SHOP.hours).map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
            </InfoRow>
            <div className="contact__actions">
              <a className="btn btn--kraft" href={directionsLink()} target="_blank" rel="noopener">
                Get directions
              </a>
              <a className="btn btn--outline" href={telLink()}>
                Call
              </a>
            </div>
          </div>
          <div className="contact__map reveal" style={{ '--delay': '0.1s' }}>
            <iframe
              title={`${SHOP.name} on Google Maps`}
              src={mapEmbedLink()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, title, children }) {
  return (
    <div className="contact__row">
      <Icon name={icon} size={22} />
      <div>
        <b>{title}</b>
        {children}
      </div>
    </div>
  );
}
