import React, { useEffect, useRef } from 'react';
import { Icon } from './Icons';

export default function ServiceModal({ data, onClose, onInquire }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!data) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    if (closeBtnRef.current) closeBtnRef.current.focus();
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close detail dialog"
          >
            <Icon name="close" size={18} />
          </button>
          <span className="modal-code">
            {data.kind} · {data.code}
          </span>
          <h3 id="service-modal-title">{data.title}</h3>
          {data.subtitle && <p>{data.subtitle}</p>}
        </div>

        <div className="modal-body">
          <p className="modal-summary">{data.summary}</p>

          <h4 className="modal-list-title">{data.itemsLabel}</h4>
          <ul className="modal-list">
            {data.items.map((item, index) => (
              <li key={index}>
                <Icon name="check" size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {data.note && <div className="modal-note">{data.note}</div>}

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn--wine"
              onClick={() => {
                const label = data.inquiryLabel;
                onClose();
                onInquire(label);
              }}
            >
              Inquire About This Service
              <Icon name="arrow-right" size={15} />
            </button>
            <button type="button" className="btn btn--outline-dark" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
