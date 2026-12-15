import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon/Icon.jsx';
import CartonFallback from './CartonFallback.jsx';
import { emblemUrl } from '../../components/JainLogo/JainLogo.jsx';
import { SHOP } from '../../config/shop.js';
import { useOpenStatus } from '../../hooks/useOpenStatus.js';
import { formatTime, lunchEnd } from '../../utils/hours.js';
import { whatsappLink } from '../../utils/whatsapp.js';
import './Hero.css';

const HEADLINE = [
  { text: 'Packing' },
  { text: 'that' },
  { text: 'protects', accent: true },
  { text: 'what' },
  { text: 'you' },
  { text: 'sell.' },
];
const STEPS = ['Pack', 'Protect', 'Seal & ship'];
const STEP_AT = [0, 0.3, 0.62]; // scroll progress where each step lights up

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(undefined); // carton still renders without it
    img.src = src;
  });

function statusLabel(status) {
  if (status === 'open') return 'Open now';
  if (status === 'lunch') return `Lunch break · back at ${formatTime(lunchEnd(SHOP.hours))}`;
  return 'Closed now';
}

export default function Hero() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const progressRef = useRef(0); // read every frame by the 3D scene — kept out of React state
  const [step, setStep] = useState(0);
  const [sceneReady, setSceneReady] = useState(false);
  const status = useOpenStatus();

  // Scroll progress through the pinned hero (0 → 1)
  useEffect(() => {
    const onScroll = () => {
      const rect = sectionRef.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
      progressRef.current = p;
      setStep(STEP_AT.filter((at) => p >= at).length - 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lazy-load three.js so the page text paints first
  useEffect(() => {
    let scene;
    let cancelled = false;
    import('../../three/CartonScene.js')
      .then(async ({ CartonScene }) => {
        // carton print uses the web font + emblem image
        const [emblem] = await Promise.all([
          loadImage(emblemUrl),
          document.fonts.load('300 64px "Space Grotesk"'), // light weight is only used on the carton
          document.fonts.ready,
        ]);
        if (cancelled) return;
        scene = new CartonScene(stageRef.current, () => progressRef.current, { emblem });
        setSceneReady(true);
      })
      .catch((err) => console.warn('3D disabled, showing fallback:', err));
    return () => {
      cancelled = true;
      scene?.dispose();
    };
  }, []);

  return (
    <section className="hero" id="home" ref={sectionRef}>
      <div className="hero__pin">
        <div className="hero__bg" />
        <div ref={stageRef} className={`hero__stage ${sceneReady ? 'is-ready' : ''}`}>
          <CartonFallback />
        </div>

        <div className="hero__grid">
          <div>
            <span className={`hero__status hero__status--${status}`}>
              <i />
              {statusLabel(status)} · {SHOP.area}
            </span>

            <h1 className="hero__title">
              {HEADLINE.map((word, i) => (
                <span key={word.text}>
                  <span
                    className={`hero__word ${word.accent ? 'hero__word--accent' : ''}`}
                    style={{ animationDelay: `${0.15 + i * 0.08}s` }}
                  >
                    {word.text}
                  </span>{' '}
                </span>
              ))}
            </h1>

            <p className="hero__lead">
              Boxes, EPE foam, envelopes, paper plates, billing rolls, table rolls and paper cups — everything to pack,
              serve and run your business, from one shop in Hassan.
            </p>

            <div className="hero__cta">
              <a className="btn btn--whatsapp" href={whatsappLink()} target="_blank" rel="noopener">
                <Icon name="whatsapp" size={18} /> WhatsApp us
              </a>
              <a className="btn btn--outline" href="#products">
                Explore products →
              </a>
            </div>

            <div className="hero__steps">
              {STEPS.map((label, i) => (
                <span key={label} className={i <= step ? 'is-on' : ''}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div aria-hidden="true" />
        </div>

        <div className="hero__hint" style={{ opacity: step === 0 ? 1 : 0 }}>
          Scroll to pack
          <i />
        </div>
      </div>
    </section>
  );
}
