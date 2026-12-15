import { useState } from 'react';
import JainLogo from '../JainLogo/JainLogo.jsx';
import Icon from '../Icon/Icon.jsx';
import { SHOP } from '../../config/shop.js';
import { telLink } from '../../utils/whatsapp.js';
import { useScrollValue } from '../../hooks/useScrollValue.js';
import './Header.css';

const NAV = [
  { href: '#products', label: 'Products' },
  { href: '#why', label: 'Why us' },
  { href: '#enquiry', label: 'Bulk enquiry' },
  { href: '#contact', label: 'Contact' },
];

const isScrolled = (y) => y > 40;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrollValue(isScrolled);

  return (
    <header className={`header ${scrolled ? 'header--solid' : ''}`}>
      <nav className="wrap header__nav">
        <a href="#home" className="header__brand" aria-label={`${SHOP.name} home`}>
          <JainLogo height={44} />
          <span>{SHOP.name}</span>
        </a>

        <ul className={`header__links ${menuOpen ? 'is-open' : ''}`}>
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a className="btn btn--kraft header__call" href={telLink()} aria-label="Call now">
          <Icon name="phone" size={16} strokeWidth={2.2} />
          <span>Call now</span>
        </a>
        <button
          className="header__menu-btn"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>
      </nav>
    </header>
  );
}
