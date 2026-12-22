import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { usePageMeta } from '../utils/usePageMeta';
import { JOURNAL_CATEGORIES, JOURNAL_POSTS, MEDIA } from '../data/spaData';
import './Pages.css';

export default function JournalPage() {
  usePageMeta(
    'Journal — SERENITY Spa & Wellness',
    'Essays and quiet notes on unhurried mornings, botanical oils, thermal contrast bathing, restorative nutrition, and forest stillness.'
  );

  const [category, setCategory] = useState('All');
  const featured = JOURNAL_POSTS.find((p) => p.featured) || JOURNAL_POSTS[0];
  const filtered = JOURNAL_POSTS.filter((p) =>
    category === 'All' ? p.slug !== featured.slug : p.category === category
  );

  return (
    <PageTransition>
      <div className="inner-page">
        <PageHeader
          eyebrow="The Serenity Journal"
          title={
            <>
              Stories Of <em>Stillness &amp; Craft.</em>
            </>
          }
          description="Seasonal notes from our wellness director, botanists, sound guides, and kitchen on bringing quiet rituals home."
          image={MEDIA.experienceTea}
          alt="Ceramic teapot pouring amber herbal tea overlooking a misty lake"
        />

        <section className="inner-sec">
          <div className="container">
            {category === 'All' && (
              <ScrollReveal className="journal-featured">
                <Link
                  to={`/journal/${featured.slug}`}
                  className="media-frame journal-featured__media"
                >
                  <img src={featured.image} alt={featured.alt} loading="lazy" />
                </Link>
                <div className="tdetail__content">
                  <span className="home-eyebrow">Featured · {featured.category}</span>
                  <h2 className="display-serif home-heading" style={{ marginTop: 0 }}>
                    <Link to={`/journal/${featured.slug}`}>{featured.title}</Link>
                  </h2>
                  <p className="home-body">{featured.excerpt}</p>
                  <p style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#6b6e60' }}>
                    {featured.date} · {featured.readTime}
                  </p>
                  <div>
                    <Link to={`/journal/${featured.slug}`} className="btn-pill btn-pill--olive">
                      <span>Read Feature</span>
                      <ArrowRight size={14} strokeWidth={1.6} />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            )}

            <div className="filter-row" role="tablist" aria-label="Filter journal articles">
              {JOURNAL_CATEGORIES.map((cat) => (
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
              {filtered.map((post, idx) => (
                <ScrollReveal key={post.slug} delay={(idx % 3) * 0.06}>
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
      </div>
    </PageTransition>
  );
}
