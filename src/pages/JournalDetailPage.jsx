import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageTransition from '../components/PageTransition';
import { usePageMeta } from '../utils/usePageMeta';
import { JOURNAL_POSTS } from '../data/spaData';
import './Pages.css';

export default function JournalDetailPage() {
  const { slug } = useParams();
  const post = JOURNAL_POSTS.find((p) => p.slug === slug) || JOURNAL_POSTS[0];
  const related = JOURNAL_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  usePageMeta(`${post.title} — SERENITY Journal`, post.excerpt);

  return (
    <PageTransition>
      <div className="inner-page">
        <PageHeader
          eyebrow={`${post.category} · ${post.readTime}`}
          title={post.title}
          description={`${post.author} · ${post.date}`}
          image={post.image}
          alt={post.alt}
        />

        <section className="inner-sec">
          <div className="container">
            <div style={{ maxWidth: 720, marginInline: 'auto', marginBottom: '2.5rem' }}>
              <Link to="/journal" className="home-text-link">
                <ArrowLeft size={13} strokeWidth={1.6} />
                <span>Back To Journal</span>
              </Link>
            </div>

            <article className="journal-article__body">
              <p className="home-lead" style={{ maxWidth: 'none' }}>
                {post.excerpt}
              </p>

              {post.content.map((para, i) => (
                <div key={i}>
                  <p>{para}</p>
                  {i === 1 && post.quote && (
                    <blockquote className="display-serif journal-article__quote" style={{ marginTop: '2rem' }}>
                      “{post.quote}”
                    </blockquote>
                  )}
                </div>
              ))}
            </article>
          </div>
        </section>

        <section className="inner-sec inner-sec--beige">
          <div className="container">
            <h2 className="display-serif home-heading" style={{ marginBottom: '2.5rem' }}>
              Continue <em>Reading</em>
            </h2>
            <div className="home-card-grid">
              {related.map((item) => (
                <article key={item.slug} className="home-jcard">
                  <Link to={`/journal/${item.slug}`} className="home-jcard__media media-frame">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </Link>
                  <div className="home-tcard__meta">
                    <span>{item.category}</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="display-serif home-jcard__title">
                    <Link to={`/journal/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <Link to={`/journal/${item.slug}`} className="home-text-link">
                    <span>Read Article</span>
                    <ArrowRight size={13} strokeWidth={1.6} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
