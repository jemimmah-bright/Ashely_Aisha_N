import React from 'react';
import { CONSULTANCY_SERVICES } from '../data/portfolioData';
import { Icon } from './Icons';

export default function Services({ onOpenModal, onInquire }) {
  return (
    <section id="services" className="section section--wine">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <div className="eyebrow eyebrow--light">Bespoke Consultancy</div>
          <h2 className="section-title section-title--light">
            Elevate Your Business With <em>Signature Advisory</em>
          </h2>
          <p className="section-lead section-lead--light">
            Tailored corporate training, commercial growth blueprints, and value-creation
            frameworks designed for high-ambition organizations and leadership teams.
          </p>
        </div>

        <div className="services-grid">
          {CONSULTANCY_SERVICES.map((service, index) => {
            const isFeatured = index === 0;
            return (
              <article
                key={service.code}
                className={`service-card reveal ${isFeatured ? 'service-card--featured' : ''}`}
              >
                <div className="service-card__top">
                  <span className="service-card__icon">
                    <Icon name={service.icon} size={22} />
                  </span>
                  <span className="service-card__code">
                    {service.number} · {service.code}
                  </span>
                </div>

                <h3>{service.title}</h3>
                <p className="service-card__tagline">{service.tagline}</p>
                <p>{service.summary}</p>

                <div className="service-card__preview">
                  {service.highlights.slice(0, isFeatured ? 5 : 3).map((item) => {
                    const shortLabel = item.split('—')[0].trim();
                    return (
                      <span key={shortLabel} className="service-tag">
                        {shortLabel}
                      </span>
                    );
                  })}
                  {service.highlights.length > (isFeatured ? 5 : 3) && (
                    <span className="service-tag">
                      +{service.highlights.length - (isFeatured ? 5 : 3)} more
                    </span>
                  )}
                </div>

                <div className="service-card__footer">
                  <button
                    type="button"
                    className="service-link-btn"
                    onClick={() =>
                      onOpenModal({
                        kind: 'Consultancy Service',
                        code: service.code,
                        title: service.title,
                        subtitle: service.tagline,
                        summary: service.summary,
                        itemsLabel: 'Core Focus & Training Areas',
                        items: service.highlights,
                        note: service.closingNote,
                        inquiryLabel: service.shortTitle,
                      })
                    }
                  >
                    View Full Scope
                    <Icon name="arrow-right" size={15} />
                  </button>

                  <button
                    type="button"
                    className="btn btn--outline-light btn--sm"
                    onClick={() => onInquire(service.shortTitle)}
                  >
                    Request
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
