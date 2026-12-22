import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DINING_DATA } from '../data/resortData';
import './DiningSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function DiningSection() {
  const sectionRef = useRef(null);
  const imgARef = useRef(null);
  const imgBRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgARef.current,
        { y: 24 },
        {
          y: -28,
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
        imgBRef.current,
        { y: -24 },
        {
          y: 28,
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
        '.dining__anim',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.09,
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

  return (
    <section
      id="dining"
      ref={sectionRef}
      className="dining"
      aria-label="Fine Dining and Healthy Cuisine"
    >
      <div className="container">
        <div className="dining__grid">
          <div className="dining__content">
            <span className="eyebrow dining__anim">07 / Botanical Gastronomy</span>
            <h2 className="section-heading dining__title dining__anim">
              Harvested At Dawn,
              <br />
              Plated With <em>Quiet Craft.</em>
            </h2>
            <p className="body-copy dining__anim">
              Our kitchen follows the highland soil calendar rather than rigid menus.
              Heirloom greens, wild herbs, coastal line-caught fish, and warm digestive
              elixirs come together in refined dishes designed to leave you light,
              nourished, and deeply satisfied.
            </p>

            <div className="dining__menu">
              {DINING_DATA.courses.map((course) => (
                <div key={course.name} className="dining__course dining__anim">
                  <div className="dining__course-top">
                    <h3 className="display-serif dining__course-name">{course.name}</h3>
                    <span className="dining__course-tag">{course.tag}</span>
                  </div>
                  <p className="dining__course-note">{course.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="dining__media-grid">
            <div ref={imgARef} className="dining__frame dining__frame--main media-frame">
              <img
                src={DINING_DATA.cuisineImage}
                alt="Fresh organic botanical harvest bowl with heirloom vegetables, microgreens, avocado, and golden dressing"
                className="dining__img-grade"
                loading="lazy"
              />
            </div>
            <div ref={imgBRef} className="dining__frame dining__frame--sub media-frame">
              <img
                src={DINING_DATA.terraceImage}
                alt="Intimate candlelit fine dining dish plated cleanly on a warm wood table"
                className="dining__img-grade"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
