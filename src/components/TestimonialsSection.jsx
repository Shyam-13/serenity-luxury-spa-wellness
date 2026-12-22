import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/resortData';
import './TestimonialsSection.css';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const quoteRef = useRef(null);

  const current = TESTIMONIALS[index];

  const transitionTo = (nextIdx) => {
    const normalized = (nextIdx + TESTIMONIALS.length) % TESTIMONIALS.length;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIndex(normalized);
      return;
    }

    gsap.to(quoteRef.current, {
      opacity: 0,
      y: -14,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        setIndex(normalized);
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
        );
      },
    });
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      transitionTo(index + 1);
    }, 8500);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <section
      id="testimonials"
      className="testi"
      aria-label="Guest Testimonials"
    >
      <div className="container testi__inner">
        <span className="eyebrow eyebrow--plain">09 / Reflections</span>

        <div ref={quoteRef} className="testi__stage">
          <blockquote className="testi__quote display-serif">
            “{current.quote}”
          </blockquote>

          <div className="testi__meta">
            <span className="testi__author">{current.author}</span>
            <span className="testi__dot" aria-hidden="true">·</span>
            <span className="testi__origin">{current.origin}</span>
            <span className="testi__dot" aria-hidden="true">·</span>
            <span className="testi__stay">{current.stay}</span>
          </div>
        </div>

        <div className="testi__controls">
          <button
            type="button"
            className="testi__arrow"
            aria-label="Previous guest reflection"
            onClick={() => transitionTo(index - 1)}
          >
            <ArrowLeft size={16} strokeWidth={1.4} />
          </button>

          <div className="testi__dots" role="tablist" aria-label="Select testimonial">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.author}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Reflection from ${item.author}`}
                className={`testi__bar ${i === index ? 'testi__bar--active' : ''}`}
                onClick={() => transitionTo(i)}
              />
            ))}
          </div>

          <button
            type="button"
            className="testi__arrow"
            aria-label="Next guest reflection"
            onClick={() => transitionTo(index + 1)}
          >
            <ArrowRight size={16} strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </section>
  );
}
