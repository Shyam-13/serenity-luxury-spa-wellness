import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';

import CinematicHero from '../components/hero3d/CinematicHero';
import HorizontalShowcase from '../components/HorizontalShowcase';
import ScrollReveal from '../components/ScrollReveal';
import { usePageMeta } from '../utils/usePageMeta';
import {
  JOURNAL_POSTS,
  JOURNEY_STEPS,
  MEDIA,
  OFFERS,
  SPACES,
  TESTIMONIALS,
  TREATMENTS,
  WHY_CHOOSE_US,
} from '../data/spaData';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage({ onOpenBooking }) {
  usePageMeta(
    'SERENITY — Luxury Spa & Wellness Sanctuary',
    'Rediscover the art of living at SERENITY. Bespoke massages, botanical facials, thermal mineral pools, and holistic wellness retreats.'
  );

  const pageRef = useRef(null);
  const [testiIdx, setTestiIdx] = useState(0);
  const [newsEmail, setNewsEmail] = useState('');
  const [newsDone, setNewsDone] = useState(false);
  const [newsError, setNewsError] = useState('');

  // Subtle clip-path & parallax GSAP choreography for Home sections
  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.home-clip-media').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(12% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray('.home-parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.12, yPercent: -4 },
          {
            scale: 1.02,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, pageRef);

    // Ensure HeroExperience pin (#1) and HorizontalShowcase pin (#2) compute in strict top-to-bottom order
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    const timer = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 320);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  const featuredTreatments = TREATMENTS.filter((t) => t.featured);
  const previewSpaces = SPACES.slice(0, 4);
  const latestArticles = JOURNAL_POSTS.slice(0, 3);
  const currentQuote = TESTIMONIALS[testiIdx];

  const handleNewsSubmit = (e) => {
    e.preventDefault();
    if (!newsEmail.trim() || !newsEmail.includes('@') || !newsEmail.includes('.')) {
      setNewsError('Please enter a valid email address.');
      return;
    }
    setNewsError('');
    setNewsDone(true);
    setNewsEmail('');
  };

  return (
    <div ref={pageRef} className="home">
        {/* ============================================================
            CINEMATIC 3D PHOTOREALISTIC LUXURY RESORT HERO
           ============================================================ */}
        <CinematicHero />

        {/* 1. Welcome to Our Wellness Philosophy */}
        <section id="philosophy" className="home-sec home-phil">
          <div className="container home-phil__grid">
            <div className="home-phil__media-wrap">
              <div className="home-clip-media media-frame home-phil__media">
                <img
                  src={MEDIA.philosophyStone}
                  alt="Smooth travertine river stones, botanical oil vessel, eucalyptus sprig, and raw ivory linen"
                  className="home-parallax-img"
                  loading="lazy"
                />
              </div>
              <p className="home-caption">Morning Apothecary · Limestone Courtyard</p>
            </div>

            <ScrollReveal className="home-phil__content">
              <span className="home-eyebrow">Welcome To Our Wellness Philosophy</span>
              <h2 className="display-serif home-heading">
                Rest Is Not An Escape.
                <br />
                It Is A <em>Return.</em>
              </h2>
              <p className="home-lead">
                True restoration begins the moment your nervous system no longer feels
                rushed by noise, glare, or hurried schedules.
              </p>
              <p className="home-body">
                At Serenity, raw natural limestone, warm aged teak, and spring-fed
                mineral waters shape an unhurried boutique sanctuary. Every treatment,
                aroma, and cup of herbal tea is crafted slowly to bring body and breath
                back into quiet equilibrium.
              </p>
              <div className="home-phil__actions">
                <Link to="/about" className="btn-pill btn-pill--olive">
                  <span>Our Story &amp; Team</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </Link>
                <Link to="/programs" className="home-text-link">
                  <span>Explore Programs</span>
                  <ArrowRight size={13} strokeWidth={1.6} />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 2. Featured Spa Treatments */}
        <section id="treatments" className="home-sec home-treatments">
          <div className="container">
            <ScrollReveal className="home-sec-head">
              <div>
                <span className="home-eyebrow">Featured Spa Treatments</span>
                <h2 className="display-serif home-heading">
                  Tailored <em>Restorative Rituals</em>
                </h2>
              </div>
              <Link to="/treatments" className="home-text-link">
                <span>View Full Menu</span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </Link>
            </ScrollReveal>

            <div className="home-card-grid">
              {featuredTreatments.map((item, idx) => (
                <ScrollReveal key={item.slug} delay={idx * 0.08}>
                  <article className="home-tcard">
                    <Link to={`/treatments/${item.slug}`} className="home-tcard__media media-frame">
                      <img src={item.image} alt={item.alt} loading="lazy" />
                      <span className="home-tcard__badge">{item.duration}</span>
                    </Link>
                    <div className="home-tcard__meta">
                      <span>{item.category}</span>
                      <strong>${item.price}</strong>
                    </div>
                    <h3 className="display-serif home-tcard__title">
                      <Link to={`/treatments/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p className="home-body home-body--sm">{item.shortDescription}</p>
                    <div className="home-tcard__actions">
                      <Link to={`/treatments/${item.slug}`} className="home-text-link">
                        <span>Ritual Details</span>
                        <ArrowRight size={13} strokeWidth={1.6} />
                      </Link>
                      <button
                        type="button"
                        className="home-book-mini"
                        onClick={() =>
                          onOpenBooking({ type: 'Treatment Booking', selection: item.title })
                        }
                      >
                        Book
                      </button>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Special Project Display Animation — LEFT TO RIGHT Pinned Horizontal Showcase */}
        <HorizontalShowcase />

        {/* 4. Why Choose Us */}
        <section className="home-sec home-why">
          <div className="container">
            <ScrollReveal className="home-sec-head">
              <div>
                <span className="home-eyebrow">Why Choose Serenity</span>
                <h2 className="display-serif home-heading">
                  Designed For <em>Unforced Calm.</em>
                </h2>
              </div>
              <p className="home-body">
                Every detail—from freshly pressed organic botanicals to acoustic courtyard
                spacing—exists solely to honor your time and stillness.
              </p>
            </ScrollReveal>

            <div className="home-why__grid">
              {WHY_CHOOSE_US.map((item, idx) => (
                <ScrollReveal key={item.index} delay={idx * 0.07} className="home-why__item">
                  <span className="home-why__idx">{item.index}</span>
                  <h3 className="display-serif home-why__title">{item.title}</h3>
                  <p className="home-body home-body--sm">{item.text}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Our Spa Spaces / Gallery Preview */}
        <section className="home-sec home-spaces">
          <div className="container">
            <ScrollReveal className="home-sec-head">
              <div>
                <span className="home-eyebrow">Our Spa Spaces</span>
                <h2 className="display-serif home-heading">
                  Interiors Shaped By <em>Light &amp; Stone.</em>
                </h2>
              </div>
              <Link to="/spaces" className="home-text-link">
                <span>Explore Full Gallery</span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </Link>
            </ScrollReveal>

            <div className="home-spaces__grid">
              {previewSpaces.map((space, idx) => (
                <ScrollReveal key={space.id} delay={idx * 0.07}>
                  <Link to="/spaces" className="home-space-tile">
                    <div className="home-clip-media media-frame home-space-tile__media">
                      <img src={space.image} alt={space.title} loading="lazy" />
                      <div className="home-space-tile__overlay">
                        <span>{space.category}</span>
                        <h3 className="display-serif">{space.title}</h3>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Wellness Journey – Step-by-Step Experience */}
        <section className="home-sec home-journey">
          <div className="container">
            <ScrollReveal className="home-sec-head home-sec-head--center">
              <span className="home-eyebrow">The Wellness Journey</span>
              <h2 className="display-serif home-heading">
                Four Quiet <em>Chapters Of Care.</em>
              </h2>
            </ScrollReveal>

            <div className="home-journey__grid">
              {JOURNEY_STEPS.map((item, idx) => (
                <ScrollReveal key={item.step} delay={idx * 0.08} className="home-journey__step">
                  <div className="home-journey__num display-serif">{item.step}</div>
                  <h3 className="display-serif home-journey__title">{item.title}</h3>
                  <p className="home-body home-body--sm">{item.description}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Customer Testimonials */}
        <section className="home-sec home-testi">
          <div className="container home-testi__inner">
            <span className="home-eyebrow home-eyebrow--plain">Guest Reflections</span>
            <blockquote key={testiIdx} className="display-serif home-testi__quote">
              “{currentQuote.quote}”
            </blockquote>
            <div className="home-testi__meta">
              <strong>{currentQuote.author}</strong>
              <span>·</span>
              <span>{currentQuote.origin}</span>
              <span>·</span>
              <span>{currentQuote.stay}</span>
            </div>
            <div className="home-testi__controls">
              <button
                type="button"
                className="home-testi__btn"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestiIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="home-testi__btn"
                aria-label="Next testimonial"
                onClick={() => setTestiIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </section>

        {/* 8. Special Offers / Packages */}
        <section className="home-sec home-offers">
          <div className="container">
            <ScrollReveal className="home-sec-head">
              <div>
                <span className="home-eyebrow">Special Offers &amp; Packages</span>
                <h2 className="display-serif home-heading">
                  Curated Seasonal <em>Invitations.</em>
                </h2>
              </div>
              <Link to="/programs" className="home-text-link">
                <span>All Wellness Programs</span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </Link>
            </ScrollReveal>

            <div className="home-offers__grid">
              {OFFERS.map((offer, idx) => (
                <ScrollReveal key={offer.id} delay={idx * 0.08}>
                  <article className={`home-offer ${offer.featured ? 'home-offer--featured' : ''}`}>
                    <span className="home-offer__tag">{offer.tag}</span>
                    <h3 className="display-serif home-offer__title">{offer.title}</h3>
                    <p className="home-offer__detail">{offer.detail}</p>
                    <div className="home-offer__price">
                      <span className="display-serif">{offer.price}</span>
                      <small>{offer.per}</small>
                    </div>
                    <button
                      type="button"
                      className={`btn-pill ${
                        offer.featured ? 'btn-pill--gold' : 'btn-pill--outline-olive'
                      }`}
                      onClick={() =>
                        onOpenBooking({ type: 'Special Package', selection: offer.title })
                      }
                    >
                      <span>Reserve Offer</span>
                      <ArrowRight size={14} strokeWidth={1.6} />
                    </button>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Latest Journal Articles */}
        <section className="home-sec home-journal">
          <div className="container">
            <ScrollReveal className="home-sec-head">
              <div>
                <span className="home-eyebrow">The Serenity Journal</span>
                <h2 className="display-serif home-heading">
                  Notes On <em>Slow Living.</em>
                </h2>
              </div>
              <Link to="/journal" className="home-text-link">
                <span>Read All Articles</span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </Link>
            </ScrollReveal>

            <div className="home-card-grid">
              {latestArticles.map((post, idx) => (
                <ScrollReveal key={post.slug} delay={idx * 0.08}>
                  <article className="home-jcard">
                    <Link to={`/journal/${post.slug}`} className="home-jcard__media media-frame">
                      <img src={post.image} alt={post.alt} loading="lazy" />
                    </Link>
                    <div className="home-tcard__meta">
                      <span>{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="display-serif home-jcard__title">
                      <Link to={`/journal/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="home-body home-body--sm">{post.excerpt}</p>
                    <Link to={`/journal/${post.slug}`} className="home-text-link">
                      <span>Read Article</span>
                      <ArrowRight size={13} strokeWidth={1.6} />
                    </Link>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Newsletter Subscription */}
        <section className="home-news">
          <div className="container home-news__inner">
            <ScrollReveal>
              <span className="home-eyebrow">Quiet Correspondence</span>
              <h2 className="display-serif home-news__title">
                Receive Seasonal Rituals <em>&amp; Private Invitations.</em>
              </h2>
            </ScrollReveal>

            {newsDone ? (
              <div className="home-news__done">
                <Check size={18} strokeWidth={1.8} />
                <span>Thank you for joining the Serenity seasonal journal.</span>
              </div>
            ) : (
              <form className="home-news__form" onSubmit={handleNewsSubmit} noValidate>
                <div className="home-news__row">
                  <label htmlFor="home-news-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="home-news-email"
                    type="email"
                    placeholder="Enter your email address"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                  />
                  <button type="submit" className="btn-pill btn-pill--olive">
                    <span>Subscribe</span>
                    <ArrowRight size={14} strokeWidth={1.6} />
                  </button>
                </div>
                {newsError && <p className="home-news__error">{newsError}</p>}
              </form>
            )}
          </div>
        </section>

        {/* 11. Final Booking CTA */}
        <section className="home-cta">
          <div className="home-cta__arch" aria-hidden="true" />
          <div className="container home-cta__inner">
            <span className="home-eyebrow home-eyebrow--light home-eyebrow--plain">
              Begin Your Sanctuary Stay
            </span>
            <h2 className="display-serif home-cta__title">
              Leave The Noise Behind.
              <br />
              <em>Arrive In Stillness.</em>
            </h2>
            <p className="home-cta__copy">
              Our concierge tailors every appointment, treatment pressure, dietary rhythm,
              and private transfer personally around your arrival.
            </p>
            <div className="home-cta__actions">
              <button
                type="button"
                className="btn-pill btn-pill--gold"
                onClick={() => onOpenBooking({ type: 'Private Sanctuary Booking' })}
              >
                <span>Book an Appointment</span>
                <ArrowUpRight size={15} strokeWidth={1.6} />
              </button>
              <Link to="/contact" className="btn-link btn-link--on-dark">
                <span>Contact Concierge</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
  );
}
