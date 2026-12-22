import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { SHOWCASE_ITEMS } from '../data/spaData';
import './HorizontalShowcase.css';

gsap.registerPlugin(ScrollTrigger);

// Special Project Display Animation:
// Cards animate horizontally from LEFT TO RIGHT as the user scrolls downward!
export default function HorizontalShowcase() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const track = trackRef.current;
        if (!track) return;

        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

        // Start shifted left so scrolling DOWN glides the gallery smoothly LEFT -> RIGHT
        gsap.set(track, { x: () => -getDistance() });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${getDistance() + 180}`,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          track,
          {
            x: 0,
            ease: 'none',
          },
          0
        ).fromTo(
          progressRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, ease: 'none' },
          0
        );

        // Subtle opposing parallax zoom on inner images while gliding horizontally
        gsap.utils.toArray('.showcase-card__img').forEach((img) => {
          tl.fromTo(
            img,
            { scale: 1.14, xPercent: 4 },
            { scale: 1.02, xPercent: -4, ease: 'none' },
            0
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hshowcase"
      aria-label="Signature Wellness Experiences Horizontal Showcase"
    >
      <div className="container--wide hshowcase__header">
        <div>
          <span className="hshowcase__eyebrow">Signature Experiences</span>
          <h2 className="display-serif hshowcase__title">
            Journeys Moving <em>With Stillness.</em>
          </h2>
        </div>
        <div className="hshowcase__aside">
          <p className="hshowcase__hint">Scroll to glide left to right</p>
          <Link to="/treatments" className="btn-link btn-link--on-dark">
            <span>View All Treatments</span>
            <ArrowRight size={13} strokeWidth={1.6} />
          </Link>
        </div>
      </div>

      <div className="hshowcase__viewport">
        <div ref={trackRef} className="hshowcase__track">
          {SHOWCASE_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={`/treatments/${item.slug}`}
              className="showcase-card"
            >
              <div className="showcase-card__media">
                <img
                  src={item.image}
                  alt={item.title}
                  className="showcase-card__img"
                  loading="lazy"
                />
                <div className="showcase-card__scrim" aria-hidden="true" />
                <span className="showcase-card__idx">{item.index}</span>
                <div className="showcase-card__overlay">
                  <span className="showcase-card__tag">{item.tag}</span>
                  <h3 className="display-serif showcase-card__title">{item.title}</h3>
                  <div className="showcase-card__bottom">
                    <span>{item.subtitle}</span>
                    <span className="showcase-card__explore">
                      Explore <ArrowRight size={13} strokeWidth={1.6} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="container--wide hshowcase__footer" aria-hidden="true">
        <div className="hshowcase__bar">
          <div ref={progressRef} className="hshowcase__fill" />
        </div>
        <span className="hshowcase__dir">Left → Right</span>
      </div>
    </section>
  );
}
