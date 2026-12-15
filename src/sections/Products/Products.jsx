import SectionHead from '../../components/SectionHead/SectionHead.jsx';
import ProductTile from './ProductTile.jsx';
import { PRODUCTS } from '../../data/catalog.js';
import './Products.css';

export default function Products({ onEnquire }) {
  return (
    <section className="block" id="products">
      <div className="wrap">
        <SectionHead
          eyebrow="What we supply"
          title="Everything you need to pack, serve & sell."
          text="Bulk quantities for shops, businesses and online sellers — and small quantities for everyday needs."
        />
        <div className="bento">
          {PRODUCTS.map((product, i) => (
            <ProductTile key={product.id} product={product} delay={(i % 2) * 0.05} onEnquire={onEnquire} />
          ))}
        </div>
      </div>
    </section>
  );
}
