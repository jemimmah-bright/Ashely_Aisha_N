import React from 'react';
import { PROFILE } from '../data/portfolioData';
import { Icon } from './Icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="brand">
              <span className="brand__monogram">{PROFILE.initials}</span>
              <span className="brand__text">
                <span className="brand__name" style={{ color: 'var(--ivory-50)' }}>
                  {PROFILE.fullName}
                </span>
                <span className="brand__sub">
                  Operations · Banking · Consultancy
                </span>
              </span>
            </div>
            <p className="footer__bio">
              Seasoned financial services executive and strategic consultant helping
              enterprises achieve operational excellence, commercial growth, and
              unwavering client trust across Uganda and East Africa.
            </p>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li><a href="#about">Executive Profile</a></li>
              <li><a href="#experience">Career Experience</a></li>
              <li><a href="#services">Consultancy Services</a></li>
              <li><a href="#portfolio">Professional Portfolio</a></li>
              <li><a href="#credentials">Credentials &amp; Referees</a></li>
              <li><a href="#contact">Private Consultation</a></li>
            </ul>
          </div>

          <div>
            <h4>Direct Contact</h4>
            <ul className="footer-links">
              <li>
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </li>
              <li>
                <a href={`tel:+${PROFILE.phoneRaw}`}>{PROFILE.phoneDisplay}</a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${PROFILE.phoneRaw}?text=${encodeURIComponent(
                    PROFILE.whatsappPrefill
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Chat ({PROFILE.phoneDisplay})
                </a>
              </li>
              <li>
                <span style={{ fontSize: '0.86rem', color: 'rgba(253,251,248,0.62)' }}>
                  {PROFILE.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {PROFILE.fullName}. All rights reserved.
          </span>
          <button
            type="button"
            className="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            Back to Top
            <Icon name="arrow-up" size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
