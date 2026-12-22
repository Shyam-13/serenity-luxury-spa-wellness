import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { YOGA_MEDIA, YOGA_SCHEDULE } from '../data/resortData';
import './YogaSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function YogaSection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.14, yPercent: -6 },
        {
          scale: 1.02,
          yPercent: 6,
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
        '.yoga__anim',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="yoga"
      ref={sectionRef}
      className="yoga"
      aria-label="Yoga and Meditation Experiences"
    >
      <div className="yoga__bg-wrap" aria-hidden="true">
        <img
          ref={bgRef}
          src={YOGA_MEDIA}
          alt="Curved open-air bamboo yoga shala overlooking misty emerald mountain valley at sunrise"
          className="yoga__bg"
          loading="lazy"
        />
        <div className="yoga__scrim" />
      </div>

      <div className="container yoga__inner">
        <div className="yoga__top">
          <span className="eyebrow eyebrow--light yoga__anim">
            06 / Yoga &amp; Meditation
          </span>
          <h2 className="section-heading yoga__title yoga__anim">
            Breath Held Between
            <br />
            <em>Mist &amp; Timber.</em>
          </h2>
          <p className="body-copy body-copy--light yoga__anim">
            Suspended high above the valley canopy beneath hand-bound bamboo arches, our
            open-air shala welcomes sunrise pranayama, slow alignment practice, and
            twilight sound baths guided by longtime teachers.
          </p>
        </div>

        <div className="yoga__schedule">
          {YOGA_SCHEDULE.map((session) => (
            <article key={session.time} className="yoga__slot yoga__anim">
              <span className="yoga__time">{session.time}</span>
              <h3 className="yoga__slot-title display-serif">{session.title}</h3>
              <p className="yoga__slot-detail">{session.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
