import Icon from '../Icon/Icon.jsx';
import { whatsappLink } from '../../utils/whatsapp.js';
import './WhatsAppFloat.css';

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <Icon name="whatsapp" size={30} />
    </a>
  );
}
