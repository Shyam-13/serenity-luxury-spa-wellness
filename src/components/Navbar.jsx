import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Wellness Programs', to: '/programs' },
  { label: 'Our Spaces', to: '/spaces' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      const threshold = isHome ? Math.max(240, window.innerHeight * 0.72) : 20;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome, pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (window.__serenityLenis) {
      if (menuOpen) window.__serenityLenis.stop();
      else window.__serenityLenis.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Solid ivory bar when scrolled OR on inner pages that start on light backgrounds
  const useSolid = scrolled || !isHome;

  return (
    <>
      <header className={`site-nav ${useSolid ? 'site-nav--solid' : 'site-nav--transparent'}`}>
        <div className="site-nav__inner">
          <Link to="/" className="site-nav__brand" aria-label="SERENITY Home">
            <span className="site-nav__monogram" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.1" />
                <circle cx="16" cy="16" r="3" fill="currentColor" />
              </svg>
            </span>
            <span className="site-nav__wordmark">SERENITY</span>
          </Link>

          <nav className="site-nav__links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-nav__actions">
            <button
              type="button"
              className="site-nav__cta"
              onClick={() => onOpenBooking({ type: 'Appointment Inquiry' })}
            >
              <span>Book an Appointment</span>
              <ArrowUpRight size={13} strokeWidth={1.7} />
            </button>

            <button
              type="button"
              className="site-nav__hamburger"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Animated Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="site-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="site-drawer__inner">
              <div className="site-drawer__eyebrow">Sanctuary Directory</div>
              <ul className="site-drawer__list">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.04, duration: 0.4 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `site-drawer__link ${isActive ? 'is-active' : ''}`
                      }
                    >
                      <span className="site-drawer__num">0{idx + 1}</span>
                      <span>{item.label}</span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              <div className="site-drawer__footer">
                <button
                  type="button"
                  className="btn-pill btn-pill--gold"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenBooking({ type: 'Appointment Inquiry' });
                  }}
                >
                  <span>Book an Appointment</span>
                  <ArrowUpRight size={14} strokeWidth={1.6} />
                </button>
                <p className="site-drawer__meta">Ubud Highlands · 07:00 – 21:00 Daily</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
