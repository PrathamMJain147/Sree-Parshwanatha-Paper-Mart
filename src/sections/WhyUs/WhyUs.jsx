import SectionHead from '../../components/SectionHead/SectionHead.jsx';
import { HIGHLIGHTS, AUDIENCES } from '../../data/catalog.js';
import './WhyUs.css';

export default function WhyUs() {
  return (
    <section className="block block--flush-top" id="why">
      <div className="wrap">
        <SectionHead
          eyebrow="Why choose us"
          title="Hassan's paper & packing store."
        />
        <div className="why reveal">
          {HIGHLIGHTS.map((item, i) => (
            <div key={item.title} className="why__item">
              <b>{String(i + 1).padStart(2, '0')}</b>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
        <div className="chips reveal">
          {AUDIENCES.map((audience) => (
            <span key={audience} className="chip">
              {audience}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
