import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import './BookingModal.css';

function BookingDialogContent({ context, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    experience: context?.selection || context?.type || 'Private Sanctuary Stay',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    if (window.__serenityLenis) window.__serenityLenis.stop();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      if (window.__serenityLenis) window.__serenityLenis.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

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
    <div
      className="booking-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      onClick={onClose}
    >
      <div className="booking-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="booking-close"
          aria-label="Close reservation drawer"
          onClick={onClose}
        >
          <X size={20} strokeWidth={1.4} />
        </button>

        {submitted ? (
          <div className="booking-success">
            <span className="booking-success__icon">
              <Check size={24} strokeWidth={1.5} />
            </span>
            <span className="eyebrow eyebrow--plain">Request Received</span>
            <h3 id="booking-title" className="display-serif booking-title">
              We Look Forward To Welcoming <em>{form.name.split(' ')[0]}.</em>
            </h3>
            <p className="body-copy">
              Our sanctuary concierge has received your inquiry regarding{' '}
              <strong>{form.experience}</strong> and will reply personally to{' '}
              <strong>{form.email}</strong> within twelve hours.
            </p>
            <button type="button" className="btn-pill btn-pill--dark" onClick={onClose}>
              <span>Return To Sanctuary</span>
            </button>
          </div>
        ) : (
          <div className="booking-body">
            <span className="eyebrow">Concierge Desk</span>
            <h3 id="booking-title" className="display-serif booking-title">
              Begin Your <em>Reservation.</em>
            </h3>
            <p className="booking-intro">
              Share your preferred dates and intentions. No payment is required today.
            </p>

            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              <div className="booking-field">
                <label htmlFor="bk-exp">Inquiry Selection</label>
                <input
                  id="bk-exp"
                  type="text"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                />
              </div>

              <div className="booking-row">
                <div className="booking-field">
                  <label htmlFor="bk-name">Full Name *</label>
                  <input
                    id="bk-name"
                    type="text"
                    required
                    placeholder="Elena Lindqvist"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="booking-field">
                  <label htmlFor="bk-email">Email Address *</label>
                  <input
                    id="bk-email"
                    type="email"
                    required
                    placeholder="elena@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="booking-row booking-row--3">
                <div className="booking-field">
                  <label htmlFor="bk-in">Check-In</label>
                  <input
                    id="bk-in"
                    type="date"
                    value={form.checkIn}
                    onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                  />
                </div>
                <div className="booking-field">
                  <label htmlFor="bk-out">Check-Out</label>
                  <input
                    id="bk-out"
                    type="date"
                    value={form.checkOut}
                    onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                  />
                </div>
                <div className="booking-field">
                  <label htmlFor="bk-guests">Guests</label>
                  <select
                    id="bk-guests"
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              <div className="booking-field">
                <label htmlFor="bk-notes">Intentions or Dietary Notes</label>
                <textarea
                  id="bk-notes"
                  rows="3"
                  placeholder="Preferred villa orientation, wellness focus, or arrival details..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>

              {error && <p className="booking-error">{error}</p>}

              <button type="submit" className="btn-pill btn-pill--dark booking-submit">
                <span>Send Reservation Inquiry</span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookingModal({ isOpen, context, onClose }) {
  if (!isOpen) return null;
  const key = `${context?.type || ''}-${context?.selection || ''}`;
  return <BookingDialogContent key={key} context={context} onClose={onClose} />;
}
