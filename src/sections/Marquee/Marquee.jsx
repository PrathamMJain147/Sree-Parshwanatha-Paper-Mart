import { Fragment } from 'react';
import { MARQUEE_ITEMS } from '../../data/catalog.js';
import './Marquee.css';

export default function Marquee() {
  // Rendered twice so the -50% translate loops seamlessly.
  const run = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {run.map((item, i) => (
          <Fragment key={i}>
            <span className="marquee__item">{item}</span>
            <span className="marquee__sep">✦</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
