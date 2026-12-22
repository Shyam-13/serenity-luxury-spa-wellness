import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { usePageMeta } from '../utils/usePageMeta';
import { MEDIA, TREATMENT_CATEGORIES, TREATMENTS } from '../data/spaData';
import './Pages.css';

export default function TreatmentsPage({ onOpenBooking }) {
  usePageMeta(
    'Spa Treatments — SERENITY Spa & Wellness',
    'Browse our complete menu of massage therapy, volcanic body treatments, botanical facials, aromatherapy, and thermal relaxation therapies.'
  );

  const [category, setCategory] = useState('All');

  const filtered =
    category === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === category);

  return (
    <PageTransition>
      <div className="inner-page">
        <PageHeader
          eyebrow="Treatment Menu"
          title={
            <>
              Botanical <em>Therapies &amp; Rituals.</em>
            </>
          }
          description="Unrushed bodywork, warm mineral immersion, and small-batch botanical facials tailored quietly to your rhythm upon arrival."
          image={MEDIA.treatmentMassage}
          alt="Luxury couples massage room framed by sheer ivory linen curtains"
        />

        <section className="inner-sec">
          <div className="container">
            <div className="filter-row" role="tablist" aria-label="Filter treatments">
              {TREATMENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  className={`filter-pill ${category === cat ? 'filter-pill--active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="treatments-grid">
              {filtered.map((item, idx) => (
                <ScrollReveal key={item.slug} delay={(idx % 3) * 0.06}>
                  <article className="home-tcard">
                    <Link to={`/treatments/${item.slug}`} className="home-tcard__media media-frame">
                      <img src={item.image} alt={item.alt} loading="lazy" />
                      <span className="home-tcard__badge">{item.duration}</span>
                    </Link>
                    <div className="home-tcard__meta">
                      <span>{item.category}</span>
                      <strong>${item.price}</strong>
                    </div>
                    <h2 className="display-serif home-tcard__title">
                      <Link to={`/treatments/${item.slug}`}>{item.title}</Link>
                    </h2>
                    <p className="home-body home-body--sm">{item.shortDescription}</p>
                    <div className="home-tcard__actions">
                      <Link to={`/treatments/${item.slug}`} className="home-text-link">
                        <span>View Details</span>
                        <ArrowRight size={13} strokeWidth={1.6} />
                      </Link>
                      <button
                        type="button"
                        className="home-book-mini"
                        onClick={() =>
                          onOpenBooking({ type: 'Treatment Booking', selection: item.title })
                        }
                      >
                        Book Now
                      </button>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
