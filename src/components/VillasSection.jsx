import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { VILLAS } from '../data/resortData';
import './VillasSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function VillasSection({ onOpenBooking }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.villa-row').forEach((row) => {
        const frame = row.querySelector('.villa-row__media');
        const img = row.querySelector('img');
        const textItems = row.querySelectorAll('.villa-row__anim');

        gsap.fromTo(
          frame,
          { clipPath: 'inset(12% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 80%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          img,
          { scale: 1.12, yPercent: -3 },
          {
            scale: 1.02,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: row,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          textItems,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 74%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="villas"
      ref={sectionRef}
      className="villas"
      aria-label="Luxury Accommodation and Villas"
    >
      <div className="container">
        <div className="villas__header">
          <div>
            <span className="eyebrow">05 / Accommodation &amp; Villas</span>
            <h2 className="section-heading villas__title">
              Private Architectural <em>Sanctuaries.</em>
            </h2>
          </div>
          <p className="body-copy">
            Only fourteen residences dot our thirty-eight acres—each oriented toward
            misty valley light, spring water, and absolute acoustic privacy.
          </p>
        </div>

        <div className="villas__list">
          {VILLAS.map((villa, idx) => (
            <article
              key={villa.id}
              className={`villa-row ${idx % 2 === 1 ? 'villa-row--reverse' : ''}`}
            >
              <div className="villa-row__media media-frame">
                <img src={villa.image} alt={villa.alt} loading="lazy" />
                <span className="villa-row__num display-serif">{villa.index}</span>
              </div>

              <div className="villa-row__content">
                <span className="eyebrow villa-row__anim">{villa.rate}</span>
                <h3 className="display-serif villa-row__name villa-row__anim">
                  {villa.name}
                </h3>
                <p className="lead-copy villa-row__anim">{villa.tagline}</p>
                <p className="body-copy villa-row__anim">{villa.description}</p>

                <div className="villa-row__specs villa-row__anim">
                  <div>
                    <span className="villa-row__spec-label">Residence Size</span>
                    <span className="villa-row__spec-val">{villa.size}</span>
                  </div>
                  <div>
                    <span className="villa-row__spec-label">Occupancy</span>
                    <span className="villa-row__spec-val">{villa.guests}</span>
                  </div>
                </div>

                <ul className="villa-row__features villa-row__anim">
                  {villa.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>

                <div className="villa-row__cta villa-row__anim">
                  <button
                    type="button"
                    className="btn-pill btn-pill--outline-dark"
                    onClick={() =>
                      onOpenBooking({ type: 'Private Villa Stay', selection: villa.name })
                    }
                  >
                    <span>Reserve {villa.name.split(' ')[0]} Villa</span>
                    <ArrowRight size={14} strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
