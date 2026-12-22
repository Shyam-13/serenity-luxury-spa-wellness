import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Clock, X } from 'lucide-react';
import { TREATMENTS } from '../data/resortData';
import './TreatmentsSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function TreatmentsSection({ onOpenBooking }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const [activeTreatment, setActiveTreatment] = useState(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 64);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          track,
          {
            x: () => -getScrollDistance(),
            ease: 'none',
          },
          0
        ).fromTo(
          progressRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, ease: 'none' },
          0
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="treatments"
      ref={sectionRef}
      className="treatments"
      aria-label="Signature Spa Treatments"
    >
      <div className="treatments__header container--wide">
        <div className="treatments__heading-group">
          <span className="eyebrow">03 / Signature Spa Treatments</span>
          <h2 className="section-heading treatments__title">
            Curated <em>Rituals</em>
          </h2>
        </div>
        <p className="treatments__hint">
          Scroll to glide through our treatment gallery
        </p>
      </div>

      <div className="treatments__viewport">
        <div ref={trackRef} className="treatments__track">
          {TREATMENTS.map((treatment) => (
            <article key={treatment.id} className="treatment-card">
              <button
                type="button"
                className="treatment-card__media media-frame"
                onClick={() => setActiveTreatment(treatment)}
                aria-label={`Explore ${treatment.title}`}
              >
                <img src={treatment.image} alt={treatment.alt} loading="lazy" />
                <span className="treatment-card__badge">{treatment.duration}</span>
              </button>

              <div className="treatment-card__body">
                <div className="treatment-card__meta">
                  <span className="treatment-card__idx">{treatment.index}</span>
                  <span className="treatment-card__cat">{treatment.category}</span>
                  <span className="treatment-card__price">{treatment.price}</span>
                </div>
                <h3 className="treatment-card__title display-serif">{treatment.title}</h3>
                <p className="treatment-card__desc">{treatment.summary}</p>
                <div className="treatment-card__actions">
                  <button
                    type="button"
                    className="btn-link"
                    onClick={() => setActiveTreatment(treatment)}
                  >
                    <span>Explore Ritual</span>
                    <ArrowRight size={13} strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Sculptural Deep-Forest Closing Invitation Card */}
          <article className="treatment-card treatment-card--invite">
            <div className="treatment-invite__inner">
              <span className="eyebrow eyebrow--light">Bespoke Care</span>
              <h3 className="treatment-invite__title display-serif">
                Compose Your Own <em>Private Ritual.</em>
              </h3>
              <p className="treatment-invite__copy">
                Meet quietly with our head therapist upon arrival to blend custom oils,
                temperature sequences, and restorative durations tailored solely to you.
              </p>
              <button
                type="button"
                className="btn-pill btn-pill--gold"
                onClick={() =>
                  onOpenBooking({ type: 'Bespoke Spa Ritual', selection: 'Custom Consultation' })
                }
              >
                <span>Reserve Consultation</span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </button>
            </div>
          </article>
        </div>
      </div>

      <div className="treatments__footer container--wide" aria-hidden="true">
        <div className="treatments__track-bar">
          <div ref={progressRef} className="treatments__track-fill" />
        </div>
        <span className="treatments__count">01 — 04</span>
      </div>

      {/* Interactive Treatment Detail Modal */}
      {activeTreatment && (
        <div
          className="treatment-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
          onClick={() => setActiveTreatment(null)}
        >
          <div
            className="treatment-modal__panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="treatment-modal__close"
              aria-label="Close ritual details"
              onClick={() => setActiveTreatment(null)}
            >
              <X size={20} strokeWidth={1.4} />
            </button>

            <div className="treatment-modal__media">
              <img src={activeTreatment.image} alt={activeTreatment.alt} />
            </div>

            <div className="treatment-modal__content">
              <span className="eyebrow">{activeTreatment.category}</span>
              <h3 id="treatment-modal-title" className="display-serif treatment-modal__title">
                {activeTreatment.title}
              </h3>

              <div className="treatment-modal__stats">
                <span>
                  <Clock size={14} strokeWidth={1.5} />
                  {activeTreatment.duration}
                </span>
                <span>{activeTreatment.price}</span>
              </div>

              <p className="body-copy">{activeTreatment.summary}</p>

              <ul className="treatment-modal__list">
                {activeTreatment.details.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>

              <button
                type="button"
                className="btn-pill btn-pill--dark"
                onClick={() => {
                  const chosen = activeTreatment.title;
                  setActiveTreatment(null);
                  onOpenBooking({ type: 'Signature Spa Treatment', selection: chosen });
                }}
              >
                <span>Reserve This Ritual</span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
