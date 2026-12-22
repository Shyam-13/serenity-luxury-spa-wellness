import { useState } from 'react';
import { X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { usePageMeta } from '../utils/usePageMeta';
import { MEDIA, SPACE_CATEGORIES, SPACES } from '../data/spaData';
import './Pages.css';

export default function SpacesPage() {
  usePageMeta(
    'Our Spaces — SERENITY Spa & Wellness',
    'Explore the architecture, private treatment rooms, mineral springs, relaxation lounges, and yoga shala at SERENITY.'
  );

  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered =
    category === 'All' ? SPACES : SPACES.filter((s) => s.category === category);

  return (
    <PageTransition>
      <div className="inner-page">
        <PageHeader
          eyebrow="Our Spaces"
          title={
            <>
              Architecture Held In <em>Quiet Harmony.</em>
            </>
          }
          description="Natural travertine, weathered teak, spring-fed water, and soft daylight shape every suite, lounge, and courtyard across our sanctuary."
          image={MEDIA.yogaPavilion}
          alt="Open-air bamboo yoga pavilion overlooking misty green hills at dawn"
        />

        <section className="inner-sec">
          <div className="container">
            <div className="filter-row" role="tablist" aria-label="Filter spaces">
              {SPACE_CATEGORIES.map((cat) => (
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

            <div className="spaces-grid">
              {filtered.map((sp, idx) => (
                <ScrollReveal key={sp.id} delay={(idx % 2) * 0.06}>
                  <figure className="space-card" onClick={() => setSelected(sp)}>
                    <div className="media-frame space-card__media">
                      <img src={sp.image} alt={sp.title} loading="lazy" />
                    </div>
                    <div className="space-card__meta">
                      <span>{sp.category}</span>
                      <span>{sp.meta}</span>
                    </div>
                    <figcaption>
                      <h2 className="display-serif" style={{ fontSize: '1.85rem', color: '#292a26' }}>
                        {sp.title}
                      </h2>
                      <p className="home-body home-body--sm" style={{ marginTop: '0.25rem' }}>
                        {sp.description}
                      </p>
                    </figcaption>
                  </figure>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {selected && (
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={() => setSelected(null)}
          >
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close gallery viewer"
              onClick={() => setSelected(null)}
            >
              <X size={20} strokeWidth={1.5} />
            </button>
            <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
              <img src={selected.image} alt={selected.title} />
              <div className="lightbox__caption">
                <div>
                  <h3 className="display-serif" style={{ fontSize: '1.9rem' }}>
                    {selected.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(247,244,238,0.75)' }}>
                    {selected.description}
                  </p>
                </div>
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#a7aa91' }}>
                  {selected.meta}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
