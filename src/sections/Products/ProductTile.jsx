import Icon from '../../components/Icon/Icon.jsx';

/** Cursor-following spotlight: sets CSS vars read by .tile::before */
const trackSpotlight = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

export default function ProductTile({ product, delay = 0, onEnquire }) {
  const isBig = product.size === 'big';
  const cta = product.cta ?? (isBig ? 'Get a quote' : 'Enquire');

  return (
    <article
      className={`tile reveal ${isBig ? 'tile--big' : ''}`}
      style={{ '--delay': `${delay}s` }}
      onPointerMove={trackSpotlight}
    >
      {product.tag && <span className="tile__tag">{product.tag}</span>}
      <div className="tile__icon">
        <Icon name={product.icon} />
      </div>
      <div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <a className="tile__cta" href="#enquiry" onClick={() => onEnquire(product.name)}>
          {cta} →
        </a>
      </div>
      {isBig && <BigTileArt />}
    </article>
  );
}

function BigTileArt() {
  return (
    <svg className="tile__art" viewBox="0 0 400 400" aria-hidden="true">
      <path d="M60 170l140-70 140 70v140l-140 70-140-70z" fill="#c99a5e" opacity=".25" />
      <path d="M60 170l140 70 140-70" stroke="#d4a56a" strokeOpacity=".5" fill="none" strokeWidth="2" />
      <path d="M200 240v140" stroke="#d4a56a" strokeOpacity=".5" strokeWidth="2" />
      <path d="M130 135l140 70" stroke="#f2c14e" strokeOpacity=".5" strokeWidth="14" />
    </svg>
  );
}
