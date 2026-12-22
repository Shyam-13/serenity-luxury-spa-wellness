import { useEffect, useState } from 'react';
import './Preloader.css';

function getInitialPhase() {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'done';
  }
  return 'enter';
}

export default function Preloader({ onComplete }) {
  const [phase, setPhase] = useState(getInitialPhase);

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
      onComplete?.();
    }, 950);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1750);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`preloader ${phase === 'exit' ? 'preloader--exit' : ''}`}
      aria-hidden="true"
    >
      <div className="preloader__inner">
        <svg className="preloader__ring" width="44" height="44" viewBox="0 0 44 44" fill="none">
          <circle
            cx="22"
            cy="22"
            r="18"
            stroke="rgba(203,179,134,0.22)"
            strokeWidth="1"
          />
          <circle
            className="preloader__arc"
            cx="22"
            cy="22"
            r="18"
            stroke="#CBB386"
            strokeWidth="1"
            strokeDasharray="113"
            strokeDashoffset="113"
          />
          <circle cx="22" cy="22" r="3" fill="#CBB386" />
        </svg>
        <div className="preloader__wordmark">SERENITY</div>
        <div className="preloader__sub">Luxury Spa &amp; Wellness Sanctuary</div>
      </div>
    </div>
  );
}
