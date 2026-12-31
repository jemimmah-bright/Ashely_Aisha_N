import React from 'react';
import { PROFILE } from '../data/portfolioData';
import { Icon } from './Icons';

export default function Hero() {
  const handlePrintCV = () => {
    window.print();
  };

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__dot" />
            <span>{PROFILE.heroEyebrow}</span>
          </div>

          <h1 className="hero__name">
            Ashley Aisha
            <em>Nalukwago</em>
          </h1>

          <p className="hero__role">{PROFILE.title}</p>

          <p className="hero__tagline">
            Over a decade of progressive executive leadership across private banking,
            audit &amp; taxation, corporate governance, and revenue strategy — partnering
            with ambitious boards and founders to unlock sustainable, measurable growth.
          </p>

          <div className="hero__ctas">
            <a href="#contact" className="btn btn--gold">
              Schedule Consultation
              <Icon name="arrow-right" size={16} />
            </a>
            <a href="#services" className="btn btn--outline-light">
              Explore Services
            </a>
            <button
              type="button"
              onClick={handlePrintCV}
              className="btn btn--ghost-light"
              aria-label="Print or save executive CV as PDF"
            >
              <Icon name="download" size={16} />
              Save Executive CV
            </button>
          </div>

          <div className="hero__trust">
            <div className="hero__trust-item">
              <strong>10+ Years</strong>
              <span>Financial Leadership</span>
            </div>
            <div className="hero__trust-item">
              <strong>UGX 11B–15B</strong>
              <span>Portfolio Steered</span>
            </div>
            <div className="hero__trust-item">
              <strong>Black Opal · Stanbic</strong>
              <span>Trusted Institutions</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="portrait-arch">
            <div className="portrait-arch__frame">
              <img
                src={PROFILE.heroImage}
                alt={`${PROFILE.fullName} — Executive Portrait`}
                loading="eager"
              />
            </div>
          </div>

          <div className="hero-badge">
            <div className="hero-badge__kicker">Current Mandate</div>
            <div className="hero-badge__title">Business Operations Manager</div>
            <div className="hero-badge__meta">Black Opal Limited · 2025–Present</div>
          </div>
        </div>
      </div>
    </section>
  );
}
