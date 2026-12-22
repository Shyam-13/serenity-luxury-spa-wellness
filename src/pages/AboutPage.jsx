import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { usePageMeta } from '../utils/usePageMeta';
import { MEDIA, SPACES, TEAM, WHY_CHOOSE_US } from '../data/spaData';
import './Pages.css';

export default function AboutPage({ onOpenBooking }) {
  usePageMeta(
    'About Us — SERENITY Spa & Wellness',
    'Discover the brand story, holistic philosophy, serene spaces, and expert practitioners behind SERENITY Spa & Wellness.'
  );

  return (
    <PageTransition>
      <div className="inner-page">
        <PageHeader
          eyebrow="About Serenity"
          title={
            <>
              A Sanctuary Built Around <em>Unhurried Time.</em>
            </>
          }
          description="Founded quietly in the misty highlands of Ubud, Serenity unites restorative architecture, small-batch botanical apothecary craft, and compassionate human care."
          image={MEDIA.heroSplit}
          alt="Sandstone stepping stones across a dark reflecting pond leading to a serene spa courtyard"
        />

        {/* Brand Story */}
        <section className="inner-sec">
          <div className="container about-story__grid">
            <ScrollReveal className="media-frame about-story__media">
              <img
                src={MEDIA.programHolistic}
                alt="Guest walking peacefully along a sunlit stone garden pathway"
                loading="lazy"
              />
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="tdetail__content">
              <span className="home-eyebrow">Our Brand Story</span>
              <h2 className="display-serif home-heading">
                Born From A Desire To <em>Slow Down.</em>
              </h2>
              <p className="home-lead">
                When Dr. Ariani Kusuma sketched the first courtyard pavilion in 2019, her
                only rule was that no room should ever remind guests of a clock.
              </p>
              <p className="home-body">
                Over three careful years, local stonemasons, bamboo artisans, and herbalists
                shaped thirty-eight forested acres into fourteen private sanctuaries. We
                harvest spring water through natural limestone cascades, press botanical oils
                each dawn, and welcome a limited number of guests daily so quiet remains
                unmistakable.
              </p>
              <p className="home-body">
                Whether you step in for a single ninety-minute restoration or a week-long
                residency, our promise remains unchanged: gentle attention, honest natural
                materials, and space enough to breathe deeply again.
              </p>
              <div>
                <Link to="/treatments" className="btn-pill btn-pill--olive">
                  <span>Explore Treatments</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Holistic Approach */}
        <section className="inner-sec inner-sec--beige">
          <div className="container">
            <ScrollReveal className="home-sec-head">
              <div>
                <span className="home-eyebrow">Our Holistic Approach</span>
                <h2 className="display-serif home-heading">
                  Four Pillars Of <em>Lasting Balance.</em>
                </h2>
              </div>
              <p className="home-body">
                Every visit blends ancient bodywork lineages with calm contemporary sleep
                and nervous system care.
              </p>
            </ScrollReveal>

            <div className="home-why__grid">
              {WHY_CHOOSE_US.map((item, idx) => (
                <ScrollReveal key={item.index} delay={idx * 0.06} className="home-why__item">
                  <span className="home-why__idx">{item.index}</span>
                  <h3 className="display-serif home-why__title">{item.title}</h3>
                  <p className="home-body home-body--sm">{item.text}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Experts & Therapists */}
        <section className="inner-sec">
          <div className="container">
            <ScrollReveal className="home-sec-head">
              <div>
                <span className="home-eyebrow">Our Experts &amp; Therapists</span>
                <h2 className="display-serif home-heading">
                  Guided By <em>Practiced Hands.</em>
                </h2>
              </div>
            </ScrollReveal>

            <div className="about-team__grid">
              {TEAM.map((person, idx) => (
                <ScrollReveal key={person.name} delay={idx * 0.07} className="team-card">
                  <div className="media-frame team-card__media">
                    <img src={person.image} alt={person.name} loading="lazy" />
                  </div>
                  <span className="team-card__role">{person.role}</span>
                  <h3 className="display-serif team-card__name">{person.name}</h3>
                  <p className="team-card__spec">{person.specialty}</p>
                  <p className="team-card__bio">{person.bio}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Atmosphere Strip */}
        <section className="inner-sec inner-sec--beige">
          <div className="container">
            <ScrollReveal className="home-sec-head">
              <div>
                <span className="home-eyebrow">Environment &amp; Atmosphere</span>
                <h2 className="display-serif home-heading">
                  Crafted With <em>Nature In Mind.</em>
                </h2>
              </div>
              <Link to="/spaces" className="home-text-link">
                <span>View All Spaces</span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </Link>
            </ScrollReveal>

            <div className="home-spaces__grid">
              {SPACES.slice(1, 3).map((sp) => (
                <Link key={sp.id} to="/spaces" className="home-space-tile">
                  <div className="media-frame home-space-tile__media">
                    <img src={sp.image} alt={sp.title} loading="lazy" />
                    <div className="home-space-tile__overlay">
                      <span>{sp.meta}</span>
                      <h3 className="display-serif">{sp.title}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div style={{ marginTop: '3.5rem', textAlign: 'center' }}>
              <button
                type="button"
                className="btn-pill btn-pill--olive"
                onClick={() => onOpenBooking({ type: 'Private Spa Consultation' })}
              >
                <span>Reserve Your Visit</span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
