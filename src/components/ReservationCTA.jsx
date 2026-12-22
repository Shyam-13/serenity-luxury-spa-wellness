import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import './ReservationCTA.css';

gsap.registerPlugin(ScrollTrigger);

export default function ReservationCTA({ onOpenBooking }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.res-cta__anim',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.res-cta__arch',
        { scale: 0.94, opacity: 0.4 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'center center',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="reserve"
      ref={sectionRef}
      className="res-cta"
      aria-label="Private Reservation Invitation"
    >
      <div className="res-cta__glow" aria-hidden="true" />
      <div className="res-cta__arch" aria-hidden="true" />

      <div className="container res-cta__inner">
        <span className="eyebrow eyebrow--light eyebrow--plain res-cta__anim">
          11 / Begin Your Stay
        </span>
        <h2 className="res-cta__title display-serif res-cta__anim">
          Leave The Noise Behind.
          <br />
          <em>Arrive In Stillness.</em>
        </h2>
        <p className="res-cta__copy res-cta__anim">
          Every reservation is personally arranged by our sanctuary concierge—from
          private transfers and dietary rhythms to your preferred villa orientation.
        </p>
        <div className="res-cta__actions res-cta__anim">
          <button
            type="button"
            className="btn-pill btn-pill--gold"
            onClick={() => onOpenBooking({ type: 'Private Sanctuary Stay' })}
          >
            <span>Request A Reservation</span>
            <ArrowUpRight size={15} strokeWidth={1.6} />
          </button>
          <a href="mailto:concierge@serenitysanctuary.com" className="btn-link btn-link--on-dark">
            <span>concierge@serenitysanctuary.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}
