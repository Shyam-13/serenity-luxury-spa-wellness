import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  EXPERIENCES,
  EXPERIENCE_CATEGORIES,
  EXTRA_ACTIVITIES,
} from '../data/resortData';
import './ExperiencesSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function ExperiencesSection() {
  const sectionRef = useRef(null);
  const [activeCat, setActiveCat] = useState('All');

  const filteredActivities =
    activeCat === 'All'
      ? EXTRA_ACTIVITIES
      : EXTRA_ACTIVITIES.filter((a) => a.category === activeCat);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp__anim',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.utils.toArray('.exp-card img').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.1 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="exp"
      aria-label="Resort Experiences and Activities"
    >
      <div className="container">
        <div className="exp__header exp__anim">
          <div>
            <span className="eyebrow">08 / Resort Experiences</span>
            <h2 className="section-heading exp__title">
              Quiet Encounters With <em>The Highland World.</em>
            </h2>
          </div>
          <p className="body-copy">
            Beyond the treatment pavilions, every morning unfolds gently—through mossy
            bamboo paths, artisanal tea rituals, and restorative stillness under open sky.
          </p>
        </div>

        {/* Two Featured Editorial Photography Cards */}
        <div className="exp__featured">
          {EXPERIENCES.map((item) => (
            <article key={item.id} className="exp-card exp__anim">
              <div className="exp-card__media media-frame">
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>
              <div className="exp-card__meta">
                <span>{item.category}</span>
                <span>{item.duration}</span>
              </div>
              <h3 className="display-serif exp-card__title">{item.title}</h3>
              <p className="body-copy">{item.description}</p>
            </article>
          ))}
        </div>

        {/* Curated Itinerary Filter */}
        <div className="exp__directory exp__anim">
          <div className="exp__filters" role="tablist" aria-label="Filter activities">
            {EXPERIENCE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCat === cat}
                className={`exp__filter-btn ${
                  activeCat === cat ? 'exp__filter-btn--active' : ''
                }`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="exp__list">
            {filteredActivities.map((activity) => (
              <div key={activity.title} className="exp__item">
                <span className="exp__item-cat">{activity.category}</span>
                <h4 className="display-serif exp__item-title">{activity.title}</h4>
                <p className="exp__item-detail">{activity.detail}</p>
                <span className="exp__item-dur">{activity.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
