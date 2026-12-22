import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { PROGRAMS, PROGRAM_MEDIA } from '../data/resortData';
import './ProgramsSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function ProgramsSection({ onOpenBooking }) {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const detailRef = useRef(null);
  const [selectedId, setSelectedId] = useState(PROGRAMS[2].id); // Default to 7-Day flagship

  const active = PROGRAMS.find((p) => p.id === selectedId) || PROGRAMS[0];

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.12, yPercent: -4 },
        {
          scale: 1.02,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.prog__reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelect = (id) => {
    if (id === selectedId) return;
    setSelectedId(id);
    if (detailRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        detailRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
      );
    }
  };

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="prog"
      aria-label="Holistic Wellness Programs"
    >
      <div className="container">
        <div className="prog__header prog__reveal">
          <div>
            <span className="eyebrow eyebrow--light">04 / Holistic Wellness Programs</span>
            <h2 className="section-heading prog__title">
              Multi-Day Journeys Into <em>Equilibrium.</em>
            </h2>
          </div>
          <p className="body-copy body-copy--light">
            Each residency pairs quiet private accommodation with a dedicated practitioner,
            bespoke botanical therapies, and restorative seasonal dining.
          </p>
        </div>

        <div className="prog__grid">
          <div className="prog__media-col prog__reveal">
            <div className="prog__media media-frame media-frame--dark">
              <img
                ref={imgRef}
                src={PROGRAM_MEDIA}
                alt="Guest in flowing ivory linen robe walking calmly along a sunlit forest garden pathway in morning mist"
                loading="lazy"
              />
              <div className="prog__media-caption">
                <span className="prog__media-label">Guided Residency</span>
                <span className="prog__media-days display-serif">{active.days}</span>
              </div>
            </div>
          </div>

          <div className="prog__content prog__reveal">
            {/* Editorial Selector Tabs */}
            <div className="prog__tabs" role="tablist" aria-label="Program duration">
              {PROGRAMS.map((program) => {
                const isActive = program.id === selectedId;
                return (
                  <button
                    key={program.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`prog__tab ${isActive ? 'prog__tab--active' : ''}`}
                    onClick={() => handleSelect(program.id)}
                  >
                    <span className="prog__tab-days">{program.days}</span>
                    <span className="prog__tab-name">{program.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Program Detail */}
            <div ref={detailRef} className="prog__detail" role="tabpanel">
              <div className="prog__detail-top">
                <div>
                  <h3 className="display-serif prog__name">{active.name}</h3>
                  <p className="prog__sub">{active.subtitle}</p>
                </div>
                <span className="prog__price">{active.investment}</span>
              </div>

              <p className="body-copy body-copy--light">{active.description}</p>

              <div className="prog__columns">
                <div>
                  <h4 className="prog__label">Inclusions</h4>
                  <ul className="prog__list">
                    {active.inclusions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="prog__label">Daily Rhythm</h4>
                  <ul className="prog__rhythm">
                    {active.rhythm.map((slot) => (
                      <li key={slot.time}>
                        <span className="prog__time">{slot.time}</span>
                        <span>{slot.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="prog__cta">
                <button
                  type="button"
                  className="btn-pill btn-pill--gold"
                  onClick={() =>
                    onOpenBooking({
                      type: 'Holistic Wellness Program',
                      selection: `${active.days} — ${active.name}`,
                    })
                  }
                >
                  <span>Inquire About {active.days}</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
