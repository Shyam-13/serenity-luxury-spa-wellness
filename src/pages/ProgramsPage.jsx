import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { usePageMeta } from '../utils/usePageMeta';
import { MEDIA, WELLNESS_PROGRAMS } from '../data/spaData';
import './Pages.css';

export default function ProgramsPage({ onOpenBooking }) {
  usePageMeta(
    'Wellness Programs — SERENITY Spa & Wellness',
    'Personalized wellness retreats, relaxation packages, couples spa experiences, and full-day stillness immersions.'
  );

  return (
    <PageTransition>
      <div className="inner-page">
        <PageHeader
          eyebrow="Wellness Programs"
          title={
            <>
              Extended Journeys Into <em>Balance.</em>
            </>
          }
          description="From single-day thermal sanctuaries to five-day personalized residencies, every program is composed quietly around your sleep, energy, and restoration goals."
          image={MEDIA.villaCanopy}
          alt="Cliffside jungle pool villa overlooking misty emerald valleys"
        />

        <section className="inner-sec">
          <div className="container programs-list">
            {WELLNESS_PROGRAMS.map((prog, idx) => (
              <ScrollReveal key={prog.id}>
                <article
                  className={`program-row ${idx % 2 === 1 ? 'program-row--reverse' : ''}`}
                >
                  <div className="media-frame program-row__media">
                    <img src={prog.image} alt={prog.title} loading="lazy" />
                  </div>

                  <div className="program-row__body">
                    <span className="home-eyebrow">{prog.label}</span>
                    <h2 className="display-serif home-heading" style={{ marginTop: 0 }}>
                      {prog.title}
                    </h2>
                    <p className="home-lead" style={{ fontSize: '0.96rem', color: '#444b3a' }}>
                      {prog.duration}
                    </p>
                    <p className="home-body">{prog.summary}</p>

                    <ul className="tdetail__list">
                      {prog.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>

                    <div className="program-row__price">
                      <span className="display-serif">{prog.price}</span>
                      <small>{prog.per}</small>
                    </div>

                    <button
                      type="button"
                      className="btn-pill btn-pill--olive"
                      onClick={() =>
                        onOpenBooking({
                          type: 'Wellness Program',
                          selection: `${prog.title} (${prog.duration})`,
                        })
                      }
                    >
                      <span>Reserve Program</span>
                      <ArrowRight size={14} strokeWidth={1.6} />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
