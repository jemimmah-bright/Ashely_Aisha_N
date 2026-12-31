import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { Icon } from './Icons';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--top'}`}>
        <div className="container navbar__inner">
          <a href="#top" className="brand" aria-label={`${PROFILE.fullName} — Home`}>
            <span className="brand__monogram">{PROFILE.initials}</span>
            <span className="brand__text">
              <span className="brand__name">Ashley Aisha</span>
              <span className="brand__sub">Executive Advisory</span>
            </span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeSection === item.id ? 'is-active' : ''}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <a
              href="#contact"
              className={`btn btn--sm ${scrolled ? 'btn--wine' : 'btn--gold'}`}
            >
              Inquire
            </a>
            <button
              type="button"
              className="nav-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Icon name="menu" size={20} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      >
        <div
          className="mobile-drawer__panel"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div>
            <div className="mobile-drawer__header">
              <span className="brand__monogram">{PROFILE.initials}</span>
              <button
                type="button"
                className="mobile-drawer__close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <ul className="mobile-drawer__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mobile-drawer__footer">
            <a href={`tel:+${PROFILE.phoneRaw}`}>{PROFILE.phoneDisplay}</a>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a
              href="#contact"
              className="btn btn--gold btn--sm"
              onClick={() => setMenuOpen(false)}
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
