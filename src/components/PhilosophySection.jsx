import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PHILOSOPHY_DATA } from '../data/resortData';
import './PhilosophySection.css';

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophySection() {
  const sectionRef = useRef(null);
  const imgWrapRef = useRef(null);
  const imgRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Soft clip-path reveal on portrait still-life
      gsap.fromTo(
        imgWrapRef.current,
        { clipPath: 'inset(14% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imgWrapRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Gentle scrub parallax inside image frame
      gsap.fromTo(
        imgRef.current,
        { scale: 1.14, yPercent: -4 },
        {
          scale: 1.04,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: imgWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Staggered typography reveal
      gsap.fromTo(
        '.phil__reveal',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.phil__copy',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.phil__pillar',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.phil__pillars',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="phil" aria-label="Our Wellness Philosophy">
      <div className="container">
        <div className="phil__grid">
          <div className="phil__media-col">
            <div ref={imgWrapRef} className="phil__media media-frame">
              <img
                ref={imgRef}
                src={PHILOSOPHY_DATA.image}
                alt="Smooth travertine river stones, botanical oil in handmade ceramic bowl, eucalyptus sprig, and raw linen in dappled sunlight"
                loading="lazy"
              />
            </div>
            <p className="phil__caption">
              Morning apothecary preparation · Warm limestone courtyard
            </p>
          </div>

          <div className="phil__copy">
            <span className="eyebrow phil__reveal">02 / Wellness Philosophy</span>
            <h2 className="section-heading phil__heading phil__reveal">
              Rest Is Not An Escape.
              <br />
              It Is A <em>Return.</em>
            </h2>
            <p className="lead-copy phil__reveal">
              We believe true restoration begins when the nervous system no longer feels
              rushed by sound, glare, or expectation.
            </p>
            <p className="body-copy phil__reveal">
              Rooted in tropical highland traditions and informed by quiet contemporary
              rest science, Serenity pairs raw tactile materials—sun-warmed limestone,
              aged teak, unbleached linen—with deeply unhurried human care. Nothing here
              is hurried; nothing is performative.
            </p>

            <blockquote className="phil__quote display-serif phil__reveal">
              “When you give the body silence, it remembers how to heal itself.”
              <cite>— Dr. Ariani Kusuma, Resident Wellness Director</cite>
            </blockquote>

            <div className="phil__pillars">
              {PHILOSOPHY_DATA.pillars.map((pillar) => (
                <article key={pillar.index} className="phil__pillar">
                  <span className="phil__pillar-idx">{pillar.index}</span>
                  <div>
                    <h3 className="phil__pillar-title">{pillar.title}</h3>
                    <p className="phil__pillar-desc">{pillar.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
