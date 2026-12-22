import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { PACKAGES, PACKAGE_IMAGE } from '../data/resortData';
import './PackagesSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function PackagesSection({ onOpenBooking }) {
  const sectionRef = useRef(null);
  const bannerImgRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bannerImgRef.current,
        { scale: 1.12, yPercent: -5 },
        {
          scale: 1.02,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: '.pkg__banner',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.pkg-card',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pkg__grid',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="packages"
      ref={sectionRef}
      className="pkg"
      aria-label="Special Wellness Packages"
    >
      <div className="pkg__banner">
        <img
          ref={bannerImgRef}
          src={PACKAGE_IMAGE}
          alt="Cliffside infinity pool framed by palm trees overlooking calm ocean horizon"
          className="pkg__banner-img"
          loading="lazy"
        />
        <div className="pkg__banner-scrim" aria-hidden="true" />
        <div className="container pkg__banner-content">
          <span className="eyebrow eyebrow--light">10 / Seasonal Offerings</span>
          <h2 className="section-heading pkg__banner-title">
            Curated Sanctuary <em>Packages.</em>
          </h2>
          <p className="body-copy body-copy--light">
            Thoughtfully composed residencies uniting villa stays, private transfers,
            daily botanical dining, and signature treatments.
          </p>
        </div>
      </div>

      <div className="container pkg__grid-wrap">
        <div className="pkg__grid">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`pkg-card ${pkg.featured ? 'pkg-card--featured' : ''}`}
            >
              <span className="pkg-card__label">{pkg.label}</span>
              <h3 className="display-serif pkg-card__title">{pkg.title}</h3>
              <p className="pkg-card__nights">{pkg.nights}</p>

              <div className="pkg-card__pricing">
                <span className="display-serif pkg-card__price">{pkg.price}</span>
                <span className="pkg-card__per">{pkg.per}</span>
              </div>

              <ul className="pkg-card__list">
                {pkg.includes.map((inc) => (
                  <li key={inc}>{inc}</li>
                ))}
              </ul>

              <div className="pkg-card__cta">
                <button
                  type="button"
                  className={`btn-pill ${
                    pkg.featured ? 'btn-pill--gold' : 'btn-pill--outline-dark'
                  }`}
                  onClick={() =>
                    onOpenBooking({ type: 'Wellness Package', selection: pkg.title })
                  }
                >
                  <span>Reserve Package</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
