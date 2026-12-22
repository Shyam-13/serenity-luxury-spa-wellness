import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { CONTACT_INFO } from '../data/spaData';
import './Footer.css';

export default function Footer({ onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer" aria-label="Sanctuary Footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand-lockup">
              <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="16" cy="16" r="12" stroke="#CBB386" strokeWidth="1" />
                <circle cx="16" cy="16" r="3" fill="#CBB386" />
              </svg>
              <span>SERENITY</span>
            </Link>
            <p className="footer__about">
              A boutique wellness sanctuary tucked into the misty highlands of Ubud,
              dedicated to slow architecture, botanical healing, and unhurried rest.
            </p>
            <p className="footer__coords">
              {CONTACT_INFO.address}
              <br />
              {CONTACT_INFO.coordinates} · {CONTACT_INFO.phone}
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Sanctuary</h3>
            <ul className="footer__list">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/treatments">Treatments</Link></li>
              <li><Link to="/programs">Wellness Programs</Link></li>
              <li><Link to="/spaces">Our Spaces</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list">
              <li><Link to="/journal">Journal</Link></li>
              <li><Link to="/contact">Contact &amp; Booking</Link></li>
              <li><Link to="/treatments/highland-deep-restoration">Signature Massage</Link></li>
              <li><Link to="/treatments/canopy-couples-retreat">Couples Sanctuary</Link></li>
            </ul>
          </div>

          <div className="footer__newsletter">
            <h3 className="footer__heading">Seasonal Journal</h3>
            <p className="footer__news-copy">
              Quiet dispatches from the sanctuary—seasonal rituals, botanical recipes,
              and private retreat invitations.
            </p>

            {subscribed ? (
              <div className="footer__success">
                <Check size={15} strokeWidth={1.8} />
                <span>Thank you. You are now subscribed.</span>
              </div>
            ) : (
              <form className="footer__form" onSubmit={handleSubmit} noValidate>
                <div className="footer__input-row">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="footer__input"
                  />
                  <button type="submit" className="footer__submit" aria-label="Subscribe">
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </button>
                </div>
                {error && <p className="footer__error">{error}</p>}
              </form>
            )}

            <button
              type="button"
              className="btn-link btn-link--on-dark footer__book-link"
              onClick={() => onOpenBooking({ type: 'Private Concierge Inquiry' })}
            >
              <span>Book an Appointment</span>
              <ArrowRight size={13} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div className="footer__monument display-serif" aria-hidden="true">
          SERENITY
        </div>

        <div className="footer__bottom">
          <span>© 2026 SERENITY Spa &amp; Wellness. All rights reserved.</span>
          <div className="footer__legal">
            <Link to="/contact">Concierge</Link>
            <Link to="/journal">Stories</Link>
            <span>Crafted for quiet living</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
