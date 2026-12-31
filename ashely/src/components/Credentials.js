import React from 'react';
import {
  EDUCATION,
  PROFESSIONAL_DEVELOPMENT,
  REFEREES,
} from '../data/portfolioData';
import { Icon } from './Icons';

export default function Credentials() {
  return (
    <section id="credentials" className="section section--cream">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <div className="eyebrow">Academic &amp; Professional Standing</div>
          <h2 className="section-title">
            Credentials &amp; <em>Distinguished Referees</em>
          </h2>
          <p className="section-lead">
            Grounded in rigorous accounting education, continuous global professional
            certification, and endorsements from respected national leaders.
          </p>
        </div>

        <div className="credentials-layout">
          <div className="reveal">
            <h3 className="cred-column-title">
              <Icon name="graduation" size={26} />
              Education
            </h3>
            {EDUCATION.map((edu) => (
              <article key={edu.degree} className="edu-card">
                <div className="edu-period">{edu.period}</div>
                <h4>{edu.degree}</h4>
                <p className="edu-inst">{edu.institution}</p>
                <p className="edu-note">{edu.note}</p>
              </article>
            ))}
          </div>

          <div className="reveal">
            <h3 className="cred-column-title">
              <Icon name="award" size={26} />
              Professional Development
            </h3>
            <div className="cert-grid">
              {PROFESSIONAL_DEVELOPMENT.map((cert) => {
                const isDone =
                  cert.status === 'Completed' || cert.status === 'Attended';
                return (
                  <article key={cert.title} className="cert-card">
                    <span
                      className={`cert-status ${isDone ? 'cert-status--done' : ''}`}
                    >
                      {cert.status}
                    </span>
                    <h4>{cert.title}</h4>
                    <p>{cert.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="referees-bar reveal">
          <div className="section-header" style={{ marginBottom: '26px' }}>
            <div className="eyebrow">Executive References</div>
            <h3 className="cred-column-title" style={{ marginBottom: 0 }}>
              <Icon name="briefcase" size={24} />
              Professional Referees
            </h3>
          </div>

          <div className="referees-grid">
            {REFEREES.map((ref) => (
              <div key={ref.name} className="referee-card">
                <div>
                  <h4>{ref.name}</h4>
                  <p>
                    <strong>{ref.role}</strong> — {ref.organization}
                  </p>
                  <span>{ref.address}</span>
                </div>
                <a
                  href={`tel:+${ref.phoneRaw}`}
                  className="referee-phone"
                  aria-label={`Call referee ${ref.name} at ${ref.phone}`}
                >
                  <Icon name="phone" size={14} />
                  {ref.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
