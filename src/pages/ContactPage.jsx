import { useState } from 'react';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { usePageMeta } from '../utils/usePageMeta';
import { CONTACT_INFO, MEDIA, TREATMENTS } from '../data/spaData';
import './Pages.css';

export default function ContactPage() {
  usePageMeta(
    'Contact & Booking — SERENITY Spa & Wellness',
    'Book a spa treatment, wellness retreat, or reach our concierge team directly at SERENITY Spa & Wellness.'
  );

  const [mode, setMode] = useState('booking'); // 'booking' | 'contact'
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    treatment: TREATMENTS[0].title,
    date: '',
    time: '10:00',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <div className="inner-page">
        <PageHeader
          eyebrow="Contact & Booking"
          title={
            <>
              Begin Your <em>Appointment.</em>
            </>
          }
          description="Reserve a private treatment, request a personalized retreat itinerary, or reach our concierge desk with any questions."
          image={MEDIA.treatmentHydro}
          alt="Warm sunlit limestone thermal pool surrounded by lush tropical ferns"
        />

        <section className="inner-sec">
          <div className="container contact-grid">
            <ScrollReveal className="contact-info">
              <span className="home-eyebrow">Sanctuary Concierge</span>
              <h2 className="display-serif home-heading" style={{ marginTop: 0 }}>
                We Reply With <em>Personal Care.</em>
              </h2>
              <p className="home-body">
                Every inquiry is read personally by our highland sanctuary host—never
                automated call centers. Expect a calm, detailed reply within twelve hours.
              </p>

              <div className="contact-block">
                <h3>Location</h3>
                <p className="home-body home-body--sm">{CONTACT_INFO.address}</p>
                <p className="home-body home-body--sm" style={{ color: '#6b725e' }}>
                  {CONTACT_INFO.coordinates}
                </p>
              </div>

              <div className="contact-block">
                <h3>Direct Contact</h3>
                <p className="home-body home-body--sm">{CONTACT_INFO.phone}</p>
                <p className="home-body home-body--sm">{CONTACT_INFO.email}</p>
              </div>

              <div className="contact-block">
                <h3>Sanctuary Hours</h3>
                {CONTACT_INFO.hours.map((h) => (
                  <p key={h.label} className="home-body home-body--sm">
                    <strong>{h.label}:</strong> {h.value}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="contact-form-card">
              <div className="contact-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'booking'}
                  className={`contact-tab ${mode === 'booking' ? 'contact-tab--active' : ''}`}
                  onClick={() => {
                    setMode('booking');
                    setSubmitted(false);
                  }}
                >
                  Book Appointment
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'contact'}
                  className={`contact-tab ${mode === 'contact' ? 'contact-tab--active' : ''}`}
                  onClick={() => {
                    setMode('contact');
                    setSubmitted(false);
                  }}
                >
                  Send A Message
                </button>
              </div>

              {submitted ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', paddingBlock: '1.5rem' }}>
                  <span style={{ width: 52, height: 52, borderRadius: 999, border: '1px solid #444b3a', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#444b3a' }}>
                    <Check size={22} strokeWidth={1.6} />
                  </span>
                  <h3 className="display-serif" style={{ fontSize: '2.2rem', color: '#292a26' }}>
                    Thank You, <em>{form.name.split(' ')[0]}.</em>
                  </h3>
                  <p className="home-body">
                    {mode === 'booking'
                      ? `Your request for ${form.treatment} has been received. Our concierge will confirm availability to ${form.email}.`
                      : `Your message has been delivered. Our concierge will reply personally to ${form.email}.`}
                  </p>
                  <div>
                    <button
                      type="button"
                      className="btn-pill btn-pill--outline-olive"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="contact-row">
                    <div className="contact-field">
                      <label htmlFor="cf-name">Full Name *</label>
                      <input
                        id="cf-name"
                        type="text"
                        required
                        placeholder="Elena Lindqvist"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="cf-email">Email Address *</label>
                      <input
                        id="cf-email"
                        type="email"
                        required
                        placeholder="elena@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>

                  {mode === 'booking' && (
                    <>
                      <div className="contact-field">
                        <label htmlFor="cf-treatment">Select Treatment or Ritual</label>
                        <select
                          id="cf-treatment"
                          value={form.treatment}
                          onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                        >
                          {TREATMENTS.map((t) => (
                            <option key={t.slug} value={t.title}>
                              {t.title} — {t.duration} (${t.price})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="contact-row">
                        <div className="contact-field">
                          <label htmlFor="cf-date">Preferred Date</label>
                          <input
                            id="cf-date"
                            type="date"
                            value={form.date}
                            onChange={(e) => setForm({ ...form, date: e.target.value })}
                          />
                        </div>
                        <div className="contact-field">
                          <label htmlFor="cf-time">Preferred Time</label>
                          <select
                            id="cf-time"
                            value={form.time}
                            onChange={(e) => setForm({ ...form, time: e.target.value })}
                          >
                            <option value="09:00">09:00 — Morning</option>
                            <option value="11:00">11:00 — Midday</option>
                            <option value="14:00">14:00 — Afternoon</option>
                            <option value="16:30">16:30 — Golden Hour</option>
                            <option value="18:30">18:30 — Dusk</option>
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="contact-field">
                    <label htmlFor="cf-phone">Phone (Optional)</label>
                    <input
                      id="cf-phone"
                      type="tel"
                      placeholder="+62 361 000 0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="cf-message">
                      {mode === 'booking'
                        ? 'Pressure Preference, Sensitivities, or Notes'
                        : 'How Can We Assist You?'}
                    </label>
                    <textarea
                      id="cf-message"
                      rows="4"
                      placeholder="Share anything that will help us prepare your visit..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  {error && <p style={{ fontSize: '0.84rem', color: '#8f3b28' }}>{error}</p>}

                  <button type="submit" className="btn-pill btn-pill--olive" style={{ width: '100%' }}>
                    <span>
                      {mode === 'booking' ? 'Request Appointment' : 'Send Message'}
                    </span>
                    <ArrowRight size={14} strokeWidth={1.6} />
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>
        </section>

        {/* Styled Google Maps Integration Placeholder */}
        <section className="map-placeholder" aria-label="Sanctuary location map">
          <div className="map-placeholder__grid" aria-hidden="true" />
          <div className="map-placeholder__pin">
            <MapPin size={30} strokeWidth={1.4} color="#dcdcc9" />
            <span className="home-eyebrow home-eyebrow--light home-eyebrow--plain">
              Interactive Map Location
            </span>
            <h3 className="display-serif" style={{ fontSize: '2.2rem', color: '#f7f4ee' }}>
              Banjar Keliki, Ubud Highlands
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'rgba(247,244,238,0.75)', lineHeight: 1.65 }}>
              45 minutes north of Ngurah Rai International Airport. Private chauffeur
              transfers can be arranged seamlessly alongside your booking.
            </p>
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', color: '#a7aa91' }}>
              {CONTACT_INFO.coordinates}
            </span>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
