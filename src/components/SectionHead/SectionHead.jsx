import './SectionHead.css';

export default function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="section-head reveal">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}
