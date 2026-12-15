import emblemUrl from '../../assets/jain-emblem.svg';
import './JainLogo.css';

/** Official Jain emblem (Jain Prateek). `height` in px; width follows the emblem's 100:166 ratio. */
export default function JainLogo({ height = 44, className = '' }) {
  return (
    <img
      className={`jain-logo ${className}`}
      src={emblemUrl}
      height={height}
      width={Math.round((height * 100) / 166)}
      alt="Jain emblem"
    />
  );
}

export { emblemUrl };
