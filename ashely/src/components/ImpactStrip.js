import React from 'react';
import { IMPACT_METRICS } from '../data/portfolioData';

export default function ImpactStrip() {
  return (
    <section className="impact-strip" aria-label="Quantified Executive Impact">
      <div className="container">
        <div className="impact-grid">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="impact-item reveal">
              <div className="impact-item__value">{metric.value}</div>
              <div className="impact-item__label">{metric.label}</div>
              <div className="impact-item__detail">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
