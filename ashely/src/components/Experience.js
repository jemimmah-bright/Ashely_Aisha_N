import React, { useState } from 'react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import { Icon } from './Icons';

export default function Experience() {
  const [openIds, setOpenIds] = useState(() => new Set(['black-opal', 'clayton-cpa']));

  const toggleRole = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => {
    if (openIds.size === EXPERIENCE_TIMELINE.length) {
      setOpenIds(new Set(['black-opal']));
    } else {
      setOpenIds(new Set(EXPERIENCE_TIMELINE.map((e) => e.id)));
    }
  };

  const allExpanded = openIds.size === EXPERIENCE_TIMELINE.length;

  return (
    <section id="experience" className="section section--cream">
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '48px',
          }}
          className="reveal"
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="eyebrow">Career Trajectory</div>
            <h2 className="section-title">
              A Decade of <em>Proven Stewardship</em>
            </h2>
            <p className="section-lead">
              Progressive leadership spanning executive operations, CPA firm management,
              life assurance, and high-net-worth private banking across Uganda.
            </p>
          </div>

          <button
            type="button"
            className="btn btn--outline-dark btn--sm"
            onClick={expandAll}
          >
            {allExpanded ? 'Collapse Timeline' : 'Expand All Roles'}
          </button>
        </div>

        <div className="timeline">
          {EXPERIENCE_TIMELINE.map((item) => {
            const isOpen = openIds.has(item.id);
            return (
              <article
                key={item.id}
                className={`exp-card reveal ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="exp-card__header"
                  onClick={() => toggleRole(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`exp-body-${item.id}`}
                >
                  <div>
                    <div className="exp-card__meta">
                      <span className="exp-period">{item.period}</span>
                      <span className="exp-badge">{item.highlightBadge}</span>
                    </div>
                    <h3 className="exp-role">{item.role}</h3>
                    <p className="exp-company">
                      {item.company}{' '}
                      <span className="exp-report">
                        · Reports to {item.reportsTo}
                      </span>
                    </p>
                    <div className="exp-metrics">
                      {item.metrics.map((metric) => (
                        <span key={metric} className="exp-metric-pill">
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="exp-toggle-icon" aria-hidden="true">
                    <Icon name="chevron-down" size={18} />
                  </span>
                </button>

                {isOpen && (
                  <div id={`exp-body-${item.id}`} className="exp-card__body">
                    <p className="exp-about">
                      <strong>About {item.company}:</strong> {item.aboutCompany}
                    </p>
                    <ul className="exp-list">
                      {item.responsibilities.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
