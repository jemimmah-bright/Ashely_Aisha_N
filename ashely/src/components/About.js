import React from 'react';
import { CORE_COMPETENCIES, PROFILE, SKILL_PILLARS } from '../data/portfolioData';
import { Icon } from './Icons';

export default function About() {
  return (
    <section id="about" className="section section--ivory">
      <div className="container">
        <div className="about-grid">
          <div className="about-media reveal">
            <div className="about-frame">
              <div className="about-frame__img">
                <img
                  src={PROFILE.aboutImage}
                  alt={`${PROFILE.fullName} — Strategic Consultant`}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="about-quote-card">
              <p>“Excellence is never accidental — it is engineered through trust, rigor, and purpose.”</p>
              <span>Executive Philosophy</span>
            </div>
          </div>

          <div className="about-content reveal">
            <div className="eyebrow">Executive Profile</div>
            <h2 className="section-title">
              Precision in Finance. <em>Grace in Leadership.</em>
            </h2>

            <p>{PROFILE.careerProfile}</p>
            <p>{PROFILE.consultancyManifesto}</p>

            <div className="about-facts">
              <div className="about-fact">
                <span>Full Name</span>
                <strong>{PROFILE.fullName}</strong>
              </div>
              <div className="about-fact">
                <span>Base &amp; Nationality</span>
                <strong>{PROFILE.location} ({PROFILE.nationality})</strong>
              </div>
              <div className="about-fact">
                <span>Direct Line</span>
                <strong>
                  <a href={`tel:+${PROFILE.phoneRaw}`}>{PROFILE.phoneDisplay}</a>
                </strong>
              </div>
              <div className="about-fact">
                <span>Academic Foundation</span>
                <strong>BBA (Accounting Major), MUBS</strong>
              </div>
            </div>

            <div className="competency-chips" aria-label="Core Competencies">
              {CORE_COMPETENCIES.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="section-header section-header--center reveal">
          <div className="eyebrow">Strategic Capabilities</div>
          <h2 className="section-title">
            Pillars of <em>Executive Mastery</em>
          </h2>
          <p className="section-lead">
            Six interconnected disciplines forged across premier banking institutions,
            certified public accounting, insurance advisory, and corporate operations.
          </p>
        </div>

        <div className="pillars-grid">
          {SKILL_PILLARS.map((pillar) => (
            <article key={pillar.code} className="pillar-card reveal">
              <div className="pillar-card__top">
                <span className="pillar-card__icon">
                  <Icon name={pillar.icon} size={22} />
                </span>
                <span className="pillar-card__code">{pillar.code}</span>
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
