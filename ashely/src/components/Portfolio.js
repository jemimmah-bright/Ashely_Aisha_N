import React, { useState } from 'react';
import {
  KEY_ACHIEVEMENTS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
} from '../data/portfolioData';
import { Icon } from './Icons';

export default function Portfolio({ onOpenModal, onInquire }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="section section--ivory">
      <div className="container">
        <div className="section-header reveal">
          <div className="eyebrow">Professional Portfolio</div>
          <h2 className="section-title">
            Executive Deliverables &amp; <em>Advisory Mandates</em>
          </h2>
          <p className="section-lead">
            From board governance documentation and HR/Finance policy manuals to
            donor-ready fundraising proposals and talent acquisition — every mandate is
            executed with discretion and precision.
          </p>
        </div>

        <div className="filter-tabs reveal" role="tablist" aria-label="Filter portfolio offerings">
          {PORTFOLIO_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-tab ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {visibleItems.map((item) => (
            <article key={item.code} className="portfolio-card">
              <div className="portfolio-card__head">
                <span className="portfolio-card__icon">
                  <Icon name={item.icon} size={20} />
                </span>
                <div className="portfolio-card__badges">
                  <span className="cat-badge">{item.category}</span>
                  <span className="code-badge">{item.code}</span>
                </div>
              </div>

              <h3>{item.title}</h3>
              <p>{item.summary}</p>

              <div className="portfolio-card__action">
                <button
                  type="button"
                  className="text-action-btn"
                  onClick={() =>
                    onOpenModal({
                      kind: `Professional Portfolio · ${item.category}`,
                      code: item.code,
                      title: item.title,
                      subtitle: 'Tailored Executive Deliverable',
                      summary: item.summary,
                      itemsLabel: 'Typical Deliverable Scope',
                      items: item.scope,
                      note: 'Every engagement is custom-scoped around your industry, regulatory environment, and executive timeline.',
                      inquiryLabel: item.title,
                    })
                  }
                >
                  Explore Scope
                  <Icon name="arrow-right" size={14} />
                </button>

                <button
                  type="button"
                  className="text-action-btn"
                  onClick={() => onInquire(item.title)}
                  style={{ color: 'var(--gold-600)' }}
                >
                  Inquire
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="achievements-panel reveal">
          <div className="achievements-panel__head">
            <div>
              <div className="eyebrow">Selected Track Record</div>
              <h3>Key Consultancy Achievements</h3>
            </div>
            <span className="code-badge">10 Verified Highlights</span>
          </div>

          <div className="achievements-grid">
            {KEY_ACHIEVEMENTS.map((achievement, index) => (
              <div key={index} className="achievement-row">
                <span className="achievement-num">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p>{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
