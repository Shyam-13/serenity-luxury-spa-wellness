import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { usePageMeta } from '../utils/usePageMeta';
import { TREATMENTS } from '../data/spaData';
import './Pages.css';

export default function TreatmentDetailPage({ onOpenBooking }) {
  const { slug } = useParams();
  const treatment = TREATMENTS.find((t) => t.slug === slug) || TREATMENTS[0];
  const related = TREATMENTS.filter((t) => t.slug !== treatment.slug).slice(0, 3);

  usePageMeta(
    `${treatment.title} — SERENITY Spa & Wellness`,
    treatment.shortDescription
  );

  return (
    <PageTransition>
      <div className="inner-page">
        <PageHeader
          eyebrow={treatment.category}
          title={treatment.title}
          description={treatment.shortDescription}
          image={treatment.image}
          alt={treatment.alt}
        />

        <section className="inner-sec">
          <div className="container">
            <Link to="/treatments" className="home-text-link" style={{ marginBottom: '2.5rem' }}>
              <ArrowLeft size={13} strokeWidth={1.6} />
              <span>Back To All Treatments</span>
            </Link>

            <div className="tdetail__grid">
              <ScrollReveal className="tdetail__content">
                <h2 className="display-serif tdetail__subtitle">About This Ritual</h2>
                <p className="home-body" style={{ maxWidth: '62ch' }}>
                  {treatment.fullDescription}
                </p>

                <h2 className="display-serif tdetail__subtitle">Restorative Benefits</h2>
                <ul className="tdetail__list">
                  {treatment.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <h2 className="display-serif tdetail__subtitle">Step-By-Step Sequence</h2>
                <ol className="tdetail__steps">
                  {treatment.steps.map((step, i) => (
                    <li key={step}>
                      <span className="tdetail__step-num">0{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </ScrollReveal>

              <aside className="tdetail__sidebar">
                <span className="home-eyebrow">Booking Summary</span>
                <div className="display-serif tdetail__price">${treatment.price}</div>
                <div className="tdetail__meta-row">
                  <span>Duration</span>
                  <strong>
                    <Clock size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
                    {treatment.duration}
                  </strong>
                </div>
                <div className="tdetail__meta-row">
                  <span>Category</span>
                  <strong>{treatment.category}</strong>
                </div>
                <div className="tdetail__meta-row">
                  <span>Setting</span>
                  <strong>Private Garden Suite</strong>
                </div>

                <div className="tdetail__note">
                  <strong>Therapist Note:</strong> {treatment.therapistNote}
                </div>

                <button
                  type="button"
                  className="btn-pill btn-pill--olive"
                  style={{ width: '100%' }}
                  onClick={() =>
                    onOpenBooking({
                      type: 'Treatment Booking',
                      selection: `${treatment.title} (${treatment.duration})`,
                    })
                  }
                >
                  <span>Book Now</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </button>
              </aside>
            </div>
          </div>
        </section>

        <section className="inner-sec inner-sec--beige">
          <div className="container">
            <h2 className="display-serif home-heading" style={{ marginBottom: '2.5rem' }}>
              Related <em>Rituals</em>
            </h2>
            <div className="home-card-grid">
              {related.map((item) => (
                <article key={item.slug} className="home-tcard">
                  <Link to={`/treatments/${item.slug}`} className="home-tcard__media media-frame">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </Link>
                  <div className="home-tcard__meta">
                    <span>{item.category}</span>
                    <strong>${item.price}</strong>
                  </div>
                  <h3 className="display-serif home-tcard__title">
                    <Link to={`/treatments/${item.slug}`}>{item.title}</Link>
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
