import { SHOP } from '../../config/shop.js';
import { telLink } from '../../utils/whatsapp.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__bigname" aria-hidden="true">
          {SHOP.name}
        </div>
        <div className="footer__row">
          <span>
            © {new Date().getFullYear()} {SHOP.name}
          </span>
          <span>
            <a href={telLink()}>{SHOP.phone.display}</a> · {SHOP.area} {SHOP.address.pincode}
          </span>
        </div>
      </div>
    </footer>
  );
}
